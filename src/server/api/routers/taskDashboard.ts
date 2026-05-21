import { z } from "zod";

import {
  MST_TASK_ASSIGNEE_LATERAL_JOIN_SQL,
  parseAssigneePeopleJson,
} from "~/lib/mstTaskAssigneePeople";
import { mstTaskDueDateRangeFilter } from "~/server/api/lib/mstTaskDueDateWindow";
import { mstTaskPaginationInputSchema } from "~/server/api/schemas/mstTaskPagination";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { MST_TASK_ALL_ROWS_CAP } from "~/types/mstTaskTableRow";

/** Shared filter for overview aggregate + paginated task list (same bind order). */
const PERSON_TASK_OVERVIEW_WHERE = `
  WHERE a."ASSIGNEE_ID" = $1
    AND ($2::text = 'all' OR t."spaceId" = $2::text)
    AND (
      $3::timestamptz IS NULL
      OR (
        t."dueDate" IS NOT NULL
        AND t."dueDate" >= $3::timestamptz
        AND t."dueDate" < $4::timestamptz
      )
    )
    AND (cardinality($5::text[]) = 0 OR t."status" = ANY($5::text[]))
`;

const getFiltersInputSchema = z
  .object({
    /** `"all"` = ทุก status ใน MST_STATUS; ค่าอื่น = เฉพาะ space นั้น (Task overview) */
    spaceId: z.string().min(1).default("all"),
  })
  .optional();

export const taskDashboardRouter = createTRPCRouter({
  getFilters: publicProcedure.input(getFiltersInputSchema).query(async ({ ctx, input }) => {
    const spaceId = input?.spaceId ?? "all";

    const [members, spaces, statusRows] = await Promise.all([
      ctx.db.$queryRaw<Array<{ id: string; name: string; role: string | null; profilePictureUrl: string | null }>>`
        SELECT "id", "name", "role", "profilePictureUrl"
        FROM "MST_USER"
        WHERE "status" = 'Active'
        ORDER BY "name" ASC
      `,
      ctx.db.$queryRaw<Array<{ id: string; name: string }>>`
        SELECT "id", "name"
        FROM "MST_SPACE"
        WHERE "status" = 'Active'
        ORDER BY "name" ASC
      `,
      ctx.db.$queryRawUnsafe<Array<{ status: string; groupName: string | null }>>(
        `
        SELECT DISTINCT s."name" AS "status", g."name" AS "groupName"
        FROM "MST_STATUS" s
        LEFT JOIN "MST_STATUS_GROUP" g ON s."groupId" = g."id"
        WHERE ($1::text = 'all' OR s."spaceId" = $1::text)
        ORDER BY "groupName" ASC NULLS LAST, "status" ASC
      `,
        spaceId,
      ),
    ]);

    const groupedStatuses = statusRows.reduce((acc, row) => {
      if (!row.status) return acc;
      const gName = row.groupName || "Ungrouped";
      if (!acc[gName]) acc[gName] = [];
      acc[gName].push(row.status);
      return acc;
    }, {} as Record<string, string[]>);
    
    const taskStatusesGrouped = Object.entries(groupedStatuses).map(([groupName, statuses]) => ({
      groupName,
      statuses,
    }));

    return { members, spaces, taskStatusesGrouped };
  }),

  /**
   * Task overview จาก MST_TASK + MST_TASK_ASSIGNEE
   * - กรอง t."status" เมื่อส่ง statuses ไม่ว่าง (เลือกจาก getFilters.taskStatuses)
   * - กรองตาม assignee, space, ช่วง dueDate (เดือน/ปี); งานไม่มี dueDate จะไม่เข้าเงื่อนไขเมื่อเลือกปี/เดือน
   * - รองรับ pagination; summary คำนวณจากชุดข้อมูลเต็มตาม filter
   */
  getPersonTaskOverview: publicProcedure
    .input(
      z.object({
        assigneeId: z.string().min(1),
        spaceId: z.string().min(1),
        month: z.union([z.literal("all"), z.number().int().min(1).max(12)]),
        year: z.union([z.literal("all"), z.number().int().min(2000).max(2100)]),
        /** ว่าง = ไม่กรอง status (รวมทุกสถานะรวม null/ว่าง) */
        statuses: z.array(z.string().max(200)).max(100).default([]),
        /** true = ไม่ดึง avatar assignee แบบ LATERAL (Overview เร็วขึ้น) */
        lightweight: z.boolean().optional().default(false),
      })
        .merge(mstTaskPaginationInputSchema),
    )
    .query(async ({ ctx, input }) => {
      const lightweight = input.lightweight === true;
      const dueWin = mstTaskDueDateRangeFilter(input.year, input.month);
      const start = dueWin.kind === "range" ? dueWin.start : undefined;
      const end = dueWin.kind === "range" ? dueWin.end : undefined;

      const bind = [
        input.assigneeId,
        input.spaceId,
        start ?? null,
        end ?? null,
        input.statuses,
      ] as const;

      // LIMIT ไม่ต้องรอ COUNT — Postgres หยุดเมื่อครบแถวที่ match
      const limit =
        input.pageSize === "all" ? MST_TASK_ALL_ROWS_CAP : input.pageSize;
      const offset =
        input.pageSize === "all" ? 0 : input.page * (input.pageSize as number);

      type AggRow = {
        totalCount: bigint;
        sumEst: number;
        sumAct: number;
      };

      type TaskRow = {
        id: string;
        taskName: string;
        assignees: string | null;
        assigneePeople: unknown;
        status: string | null;
        estimatePoint: number;
        actualPoint: number;
        startDate: Date | null;
        dueDate: Date | null;
        spaceName: string | null;
        url: string | null;
      };

      // Aggregate + page query ใน parallel (ลด latency รวม ~50% เมื่อ DB ตอบพร้อมกันได้)
      const assigneeSelect = lightweight
        ? `COALESCE(NULLIF(TRIM(COALESCE(t."assignee", '')), ''), '-') AS "assignees"`
        : `ap.assignees`;
      const assigneePeopleSelect = lightweight
        ? `'[]'::json AS "assigneePeople"`
        : `ap."assigneePeople"`;
      const assigneeJoin = lightweight ? "" : MST_TASK_ASSIGNEE_LATERAL_JOIN_SQL;

      const [aggRows, tasks] = await Promise.all([
        ctx.db.$queryRawUnsafe<AggRow[]>(
          `
        SELECT
          COUNT(*)::bigint AS "totalCount",
          COALESCE(SUM(t."estimatePoint"), 0)::double precision AS "sumEst",
          COALESCE(SUM(t."actualPoint"), 0)::double precision AS "sumAct"
        FROM "MST_TASK" t
        INNER JOIN "MST_TASK_ASSIGNEE" a ON a."TASK_ID" = t."id"
        ${PERSON_TASK_OVERVIEW_WHERE}
      `,
          ...bind,
        ),
        ctx.db.$queryRawUnsafe<TaskRow[]>(
          `
        SELECT
          t."id",
          t."taskName",
          t."status",
          t."estimatePoint",
          t."actualPoint",
          t."startDate",
          t."dueDate",
          t."url",
          s."name" AS "spaceName",
          ${assigneeSelect},
          ${assigneePeopleSelect}
        FROM "MST_TASK" t
        INNER JOIN "MST_TASK_ASSIGNEE" a ON a."TASK_ID" = t."id"
        LEFT JOIN "MST_SPACE" s ON s."id" = t."spaceId"
        ${assigneeJoin}
        ${PERSON_TASK_OVERVIEW_WHERE}
        ORDER BY t."dueDate" ASC NULLS LAST, t."id" ASC
        LIMIT $6::int
        OFFSET $7::int
      `,
          ...bind,
          Math.max(0, limit),
          Math.max(0, offset),
        ),
      ]);

      const [agg] = aggRows;
      const totalCount = Number(agg?.totalCount ?? 0n);
      const totalEstimatePoint = Number(agg?.sumEst ?? 0);
      const totalActualPoint = Number(agg?.sumAct ?? 0);

      const truncatedToMax =
        input.pageSize === "all" && totalCount > MST_TASK_ALL_ROWS_CAP;

      const totalPages =
        input.pageSize === "all"
          ? 1
          : Math.max(1, Math.ceil(totalCount / (input.pageSize as number)));

      const mapped = tasks.map((t) => ({
        id: t.id,
        name: t.taskName,
        spaceName: t.spaceName ?? "-",
        status: t.status ?? "-",
        assignees: t.assignees ?? "-",
        assigneePeople: lightweight
          ? []
          : parseAssigneePeopleJson(t.assigneePeople),
        estimatePoint: t.estimatePoint,
        actualPoint: t.actualPoint,
        startDate: t.startDate ? t.startDate.toISOString() : null,
        dueDate: t.dueDate ? t.dueDate.toISOString() : null,
        url: t.url ?? null,
      }));

      return {
        filters: {
          assigneeId: input.assigneeId,
          spaceId: input.spaceId,
          month: input.month,
          year: input.year,
          statuses: input.statuses,
        },
        summary: {
          totalEstimatePoint,
          totalActualPoint,
          taskCount: totalCount,
        },
        tasks: mapped,
        pagination: {
          page: input.page,
          pageSize: input.pageSize,
          totalCount,
          totalPages,
          truncatedToMax,
        },
      };
    }),
});
