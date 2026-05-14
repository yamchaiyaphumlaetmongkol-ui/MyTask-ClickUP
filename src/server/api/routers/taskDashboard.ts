import { z } from "zod";

import {
  MST_TASK_ASSIGNEE_PEOPLE_JSON_SQL,
  parseAssigneePeopleJson,
} from "~/lib/mstTaskAssigneePeople";
import { mstTaskDueDateRangeFilter } from "~/server/api/lib/mstTaskDueDateWindow";
import { mstTaskPaginationInputSchema } from "~/server/api/schemas/mstTaskPagination";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { MST_TASK_ALL_ROWS_CAP } from "~/types/mstTaskTableRow";

export const taskDashboardRouter = createTRPCRouter({
  getFilters: publicProcedure.query(async ({ ctx }) => {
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
      ctx.db.$queryRaw<Array<{ status: string }>>`
        SELECT DISTINCT TRIM(COALESCE("status", '')) AS "status"
        FROM "MST_TASK"
        WHERE TRIM(COALESCE("status", '')) <> ''
        ORDER BY "status" ASC
      `,
    ]);
    const taskStatuses = statusRows.map((r) => r.status).filter(Boolean);
    return { members, spaces, taskStatuses };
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
      })
        .merge(mstTaskPaginationInputSchema),
    )
    .query(async ({ ctx, input }) => {
      const dueWin = mstTaskDueDateRangeFilter(input.year, input.month);
      const start = dueWin.kind === "range" ? dueWin.start : undefined;
      const end = dueWin.kind === "range" ? dueWin.end : undefined;

      const [agg] = await ctx.db.$queryRawUnsafe<
        Array<{
          totalCount: bigint;
          sumEst: number;
          sumAct: number;
        }>
      >(
        `
        SELECT
          COUNT(*)::bigint AS "totalCount",
          COALESCE(SUM(t."estimatePoint"), 0)::double precision AS "sumEst",
          COALESCE(SUM(t."actualPoint"), 0)::double precision AS "sumAct"
        FROM "MST_TASK" t
        INNER JOIN "MST_TASK_ASSIGNEE" a ON a."TASK_ID" = t."id"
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
      `,
        input.assigneeId,
        input.spaceId,
        start ?? null,
        end ?? null,
        input.statuses,
      );

      const totalCount = Number(agg?.totalCount ?? 0n);
      const totalEstimatePoint = Number(agg?.sumEst ?? 0);
      const totalActualPoint = Number(agg?.sumAct ?? 0);

      const truncatedToMax =
        input.pageSize === "all" && totalCount > MST_TASK_ALL_ROWS_CAP;

      const limit =
        input.pageSize === "all"
          ? Math.min(MST_TASK_ALL_ROWS_CAP, Math.max(totalCount, 0))
          : input.pageSize;

      const offset =
        input.pageSize === "all" ? 0 : input.page * (input.pageSize as number);

      const totalPages =
        input.pageSize === "all"
          ? 1
          : Math.max(1, Math.ceil(totalCount / (input.pageSize as number)));

      const tasks = await ctx.db.$queryRawUnsafe<
        Array<{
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
        }>
      >(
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
          COALESCE(
            NULLIF(
              (
                SELECT STRING_AGG(sub.n, ', ' ORDER BY sub.n)
                FROM (
                  SELECT DISTINCT TRIM(COALESCE(a2."ASSIGNEE_NAME", '')) AS n
                  FROM "MST_TASK_ASSIGNEE" a2
                  WHERE a2."TASK_ID" = t."id"
                    AND TRIM(COALESCE(a2."ASSIGNEE_NAME", '')) <> ''
                ) sub
              ),
              ''
            ),
            NULLIF(TRIM(COALESCE(t."assignee", '')), ''),
            '-'
          ) AS "assignees",
          ${MST_TASK_ASSIGNEE_PEOPLE_JSON_SQL} AS "assigneePeople"
        FROM "MST_TASK" t
        INNER JOIN "MST_TASK_ASSIGNEE" a ON a."TASK_ID" = t."id"
        LEFT JOIN "MST_SPACE" s ON s."id" = t."spaceId"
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
        ORDER BY t."dueDate" ASC NULLS LAST, t."id" ASC
        LIMIT $6::int
        OFFSET $7::int
      `,
        input.assigneeId,
        input.spaceId,
        start ?? null,
        end ?? null,
        input.statuses,
        Math.max(0, limit),
        Math.max(0, offset),
      );

      const mapped = tasks.map((t) => ({
        id: t.id,
        name: t.taskName,
        spaceName: t.spaceName ?? "-",
        status: t.status ?? "-",
        assignees: t.assignees ?? "-",
        assigneePeople: parseAssigneePeopleJson(t.assigneePeople),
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
