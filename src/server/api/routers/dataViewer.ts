import { z } from "zod";

import {
  MST_TASK_ASSIGNEE_PEOPLE_JSON_SQL,
  parseAssigneePeopleJson,
} from "~/lib/mstTaskAssigneePeople";
import { mstTaskPaginationInputSchema } from "~/server/api/schemas/mstTaskPagination";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { MST_TASK_ALL_ROWS_CAP } from "~/types/mstTaskTableRow";

const inputSchema = z
  .object({
    take: z.number().int().min(1).max(500).default(100),
  })
  .default({});

const clearInputSchema = z.object({
  target: z.enum(["mstTeam", "mstUser", "mstSpace", "mstTask", "mstInt", "mstStatus", "all"]),
});

const setSeqTeamPointInputSchema = z.object({
  /** ลำดับ id ตามที่แสดงบนจอ — จะได้เลข startAt, startAt+1, … */
  orderedUserIds: z.array(z.string().min(1).max(200)).max(500),
  startAt: z.number().int().min(0).max(999_999).default(1),
});

const updateMstUserSeqTeamPointSchema = z.object({
  userId: z.string().min(1).max(200),
  /** ว่าง = ล้างค่า (null) */
  seqTeamPoint: z.string().max(50).nullable(),
});

export const dataViewerRouter = createTRPCRouter({
  getSnapshot: publicProcedure
    .input(inputSchema)
    .query(async ({ ctx, input }) => {
      const take = input.take;

      const [teams, users, spaces, tasks, ints, statuses, statusGroups] = await Promise.all([
        ctx.db.$queryRaw<Array<Record<string, unknown>>>`
          SELECT * FROM "MST_TEAM"
          ORDER BY "updatedAt" DESC
          LIMIT ${take}
        `,
        ctx.db.$queryRaw<Array<Record<string, unknown>>>`
          SELECT * FROM "MST_USER"
          ORDER BY
            (
              CASE
                WHEN NULLIF(TRIM(COALESCE("seqTeamPoint", '')), '') IS NULL THEN 100::numeric
                WHEN TRIM("seqTeamPoint") ~ '^[0-9]+(\\.[0-9]+)?$' THEN TRIM("seqTeamPoint")::numeric
                ELSE 100::numeric
              END
            ) ASC,
            "name" ASC
          LIMIT ${take}
        `,
        ctx.db.$queryRaw<Array<Record<string, unknown>>>`
          SELECT * FROM "MST_SPACE"
          ORDER BY "updatedAt" DESC
          LIMIT ${take}
        `,
        ctx.db.$queryRaw<Array<Record<string, unknown>>>`
          SELECT * FROM "MST_TASK"
          ORDER BY "updatedAt" DESC
          LIMIT ${take}
        `,
        ctx.db.$queryRaw<Array<Record<string, unknown>>>`
          SELECT * FROM "MST_INT"
          ORDER BY "pulledAt" DESC
          LIMIT ${take}
        `,
        ctx.db.$queryRaw<Array<Record<string, unknown>>>`
          SELECT "id", "name", "spaceId", "groupId", "description", "color", "isDefault", "createdAt", "updatedAt"
          FROM "MST_STATUS"
          ORDER BY "updatedAt" DESC
          LIMIT ${take}
        `,
        ctx.db.$queryRaw<Array<Record<string, unknown>>>`
          SELECT * FROM "MST_STATUS_GROUP"
          ORDER BY "updatedAt" DESC
          LIMIT ${take}
        `,
      ]);

      const [teamCount, userCount, spaceCount, taskCount, intCount, statusCount, statusGroupCount] =
        await Promise.all([
          ctx.db.$queryRaw<Array<{ count: bigint }>>`SELECT COUNT(*)::bigint AS count FROM "MST_TEAM"`,
          ctx.db.$queryRaw<Array<{ count: bigint }>>`SELECT COUNT(*)::bigint AS count FROM "MST_USER"`,
          ctx.db.$queryRaw<Array<{ count: bigint }>>`SELECT COUNT(*)::bigint AS count FROM "MST_SPACE"`,
          ctx.db.$queryRaw<Array<{ count: bigint }>>`SELECT COUNT(*)::bigint AS count FROM "MST_TASK"`,
          ctx.db.$queryRaw<Array<{ count: bigint }>>`SELECT COUNT(*)::bigint AS count FROM "MST_INT"`,
          ctx.db.$queryRaw<Array<{ count: bigint }>>`SELECT COUNT(*)::bigint AS count FROM "MST_STATUS"`,
          ctx.db.$queryRaw<Array<{ count: bigint }>>`SELECT COUNT(*)::bigint AS count FROM "MST_STATUS_GROUP"`,
        ]);

      return {
        take,
        counts: {
          mstTeam: Number(teamCount[0]?.count ?? 0),
          mstUser: Number(userCount[0]?.count ?? 0),
          mstSpace: Number(spaceCount[0]?.count ?? 0),
          mstTask: Number(taskCount[0]?.count ?? 0),
          mstInt: Number(intCount[0]?.count ?? 0),
          mstStatus: Number(statusCount[0]?.count ?? 0),
          mstStatusGroup: Number(statusGroupCount[0]?.count ?? 0),
        },
        rows: {
          mstTeam: teams,
          mstUser: users,
          mstSpace: spaces,
          mstTask: tasks,
          mstInt: ints,
          mstStatus: statuses,
          mstStatusGroup: statusGroups,
        },
      };
    }),

  /** ตั้งค่า seqTeamPoint ตามลำดับแถวที่ส่งมา (ใช้จาก Data Viewer แท็บ MST_USER) */
  setMstUserSeqTeamPointByOrder: publicProcedure
    .input(setSeqTeamPointInputSchema)
    .mutation(async ({ ctx, input }) => {
      const { orderedUserIds, startAt } = input;
      await ctx.db.$transaction(
        orderedUserIds.map((id, i) =>
          ctx.db.$executeRaw`
            UPDATE "MST_USER"
            SET "seqTeamPoint" = ${String(startAt + i)}, "updatedAt" = NOW()
            WHERE "id" = ${id}
          `,
        ),
      );
      return { updated: orderedUserIds.length };
    }),

  /** แก้ seqTeamPoint ทีละคน (Data Viewer แท็บ MST_USER) */
  updateMstUserSeqTeamPoint: publicProcedure
    .input(updateMstUserSeqTeamPointSchema)
    .mutation(async ({ ctx, input }) => {
      const next =
        input.seqTeamPoint == null || input.seqTeamPoint.trim() === ""
          ? null
          : input.seqTeamPoint.trim();
      if (next === null) {
        await ctx.db.$executeRaw`
          UPDATE "MST_USER"
          SET "seqTeamPoint" = NULL, "updatedAt" = NOW()
          WHERE "id" = ${input.userId}
        `;
      } else {
        await ctx.db.$executeRaw`
          UPDATE "MST_USER"
          SET "seqTeamPoint" = ${next}, "updatedAt" = NOW()
          WHERE "id" = ${input.userId}
        `;
      }
      return { ok: true as const };
    }),

  /**
   * MST_TASK แบบแบ่งหน้า — ไม่กรองตาม workflow status (รวมทุกสถานะใน DB)
   * ใช้ร่วมกับ MstTaskDisplayTable ใน Data Viewer
   */
  getMstTasksPage: publicProcedure
    .input(mstTaskPaginationInputSchema)
    .query(async ({ ctx, input }) => {
      const [agg] = await ctx.db.$queryRaw<Array<{ totalCount: bigint }>>`
        SELECT COUNT(*)::bigint AS "totalCount" FROM "MST_TASK"
      `;

      const totalCount = Number(agg?.totalCount ?? 0n);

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

      const lim = Math.max(0, limit);
      const off = Math.max(0, offset);

      const tasks = await ctx.db.$queryRawUnsafe<
        Array<{
          id: string;
          taskName: string;
          assignee: string | null;
          status: string | null;
          estimatePoint: number;
          actualPoint: number;
          startDate: Date | null;
          dueDate: Date | null;
          spaceName: string | null;
          url: string | null;
          assignees: string | null;
          assigneePeople: unknown;
        }>
      >(
        `
        SELECT
          t."id",
          t."taskName",
          t."assignee",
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
                  SELECT DISTINCT TRIM(COALESCE(a."ASSIGNEE_NAME", '')) AS n
                  FROM "MST_TASK_ASSIGNEE" a
                  WHERE a."TASK_ID" = t."id"
                    AND TRIM(COALESCE(a."ASSIGNEE_NAME", '')) <> ''
                ) sub
              ),
              ''
            ),
            NULLIF(TRIM(COALESCE(t."assignee", '')), ''),
            '-'
          ) AS "assignees",
          ${MST_TASK_ASSIGNEE_PEOPLE_JSON_SQL} AS "assigneePeople"
        FROM "MST_TASK" t
        LEFT JOIN "MST_SPACE" s ON s."id" = t."spaceId"
        ORDER BY t."updatedAt" DESC NULLS LAST, t."id" ASC
        LIMIT $1::int
        OFFSET $2::int
      `,
        lim,
        off,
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

  clearMstData: publicProcedure
    .input(clearInputSchema)
    .mutation(async ({ ctx, input }) => {
      const deleted = await ctx.db.$transaction(async (tx) => {
        if (input.target === "all") {
          await tx.mstTaskAssignee.deleteMany({});
          const taskRes = await tx.mstTask.deleteMany({});
          const intRes = await tx.mstInt.deleteMany({});
          const userRes = await tx.mstUser.deleteMany({});
          const spaceRes = await tx.mstSpace.deleteMany({});
          const teamRes = await tx.mstTeam.deleteMany({});
          return {
            mstTask: taskRes.count,
            mstInt: intRes.count,
            mstUser: userRes.count,
            mstSpace: spaceRes.count,
            mstTeam: teamRes.count,
          };
        }

        if (input.target === "mstTask") {
          await tx.mstTaskAssignee.deleteMany({});
          const res = await tx.mstTask.deleteMany({});
          return { mstTask: res.count };
        }
        if (input.target === "mstInt") {
          const res = await tx.mstInt.deleteMany({});
          return { mstInt: res.count };
        }
        if (input.target === "mstUser") {
          await tx.mstTaskAssignee.deleteMany({});
          const taskRes = await tx.mstTask.deleteMany({});
          const intRes = await tx.mstInt.deleteMany({});
          const userRes = await tx.mstUser.deleteMany({});
          return {
            mstTask: taskRes.count,
            mstInt: intRes.count,
            mstUser: userRes.count,
          };
        }
        if (input.target === "mstSpace") {
          await tx.mstTaskAssignee.deleteMany({});
          const taskRes = await tx.mstTask.deleteMany({});
          const intRes = await tx.mstInt.deleteMany({});
          const spaceRes = await tx.mstSpace.deleteMany({});
          return {
            mstTask: taskRes.count,
            mstInt: intRes.count,
            mstSpace: spaceRes.count,
          };
        }

        if (input.target === "mstStatus") {
          const res = await tx.mstStatus.deleteMany({});
          return { mstStatus: res.count };
        }

        await tx.mstTaskAssignee.deleteMany({});
        const taskRes = await tx.mstTask.deleteMany({});
        const intRes = await tx.mstInt.deleteMany({});
        const userRes = await tx.mstUser.deleteMany({});
        const spaceRes = await tx.mstSpace.deleteMany({});
        const teamRes = await tx.mstTeam.deleteMany({});
        const statusRes = await tx.mstStatus.deleteMany({});
        return {
          mstTask: taskRes.count,
          mstInt: intRes.count,
          mstUser: userRes.count,
          mstSpace: spaceRes.count,
          mstTeam: teamRes.count,
          mstStatus: statusRes.count,
        };
      });

      return { target: input.target, deleted };
    }),

  // CRUD for MST_STATUS
  createMstStatus: publicProcedure
    .input(
      z.object({
        name: z.string().min(1).max(100),
        spaceId: z.string().nullable().optional(),
        groupId: z.string().nullable().optional(),
        description: z.string().nullable().optional(),
        color: z.string().nullable().optional(),
        isDefault: z.boolean().default(false),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const created = await ctx.db.mstStatus.create({
        data: {
          name: input.name,
          spaceId: input.spaceId,
          groupId: input.groupId,
          description: input.description,
          color: input.color,
          isDefault: input.isDefault,
        },
      });
      return created;
    }),

  updateMstStatus: publicProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(1).max(100),
        spaceId: z.string().nullable().optional(),
        groupId: z.string().nullable().optional(),
        description: z.string().nullable().optional(),
        color: z.string().nullable().optional(),
        isDefault: z.boolean().default(false),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const updated = await ctx.db.mstStatus.update({
        where: { id: input.id },
        data: {
          name: input.name,
          spaceId: input.spaceId,
          groupId: input.groupId,
          description: input.description,
          color: input.color,
          isDefault: input.isDefault,
        },
      });
      return updated;
    }),

  deleteMstStatus: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.mstStatus.delete({
        where: { id: input.id },
      });
      return { success: true };
    }),

  createMstStatusGroup: publicProcedure
    .input(z.object({ name: z.string().min(1).max(100) }))
    .mutation(async ({ ctx, input }) => {
      const created = await ctx.db.mstStatusGroup.create({
        data: { name: input.name },
      });
      return created;
    }),

  deleteMstStatusGroup: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.mstStatusGroup.delete({
        where: { id: input.id },
      });
      return { success: true };
    }),
});
