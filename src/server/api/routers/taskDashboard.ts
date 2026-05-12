import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const taskDashboardRouter = createTRPCRouter({
  getFilters: publicProcedure.query(async ({ ctx }) => {
    const [members, spaces] = await Promise.all([
      ctx.db.$queryRaw<Array<{ id: string; name: string; role: string | null }>>`
        SELECT "id", "name", "role"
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
    ]);
    return { members, spaces };
  }),

  getPersonTaskOverview: publicProcedure
    .input(
      z.object({
        assigneeId: z.string().min(1),
        spaceId: z.string().min(1),
        month: z.union([z.literal("all"), z.number().int().min(1).max(12)]),
        year: z.union([z.literal("all"), z.number().int().min(2000).max(2100)]),
      }),
    )
    .query(async ({ ctx, input }) => {
      let start: Date | undefined;
      let end: Date | undefined;
      if (input.year !== "all") {
        if (input.month === "all") {
          start = new Date(Date.UTC(input.year, 0, 1, 0, 0, 0, 0));
          end = new Date(Date.UTC(input.year + 1, 0, 1, 0, 0, 0, 0));
        } else {
          start = new Date(Date.UTC(input.year, input.month - 1, 1, 0, 0, 0, 0));
          end = new Date(Date.UTC(input.year, input.month, 1, 0, 0, 0, 0));
        }
        // Adjust for Asia/Bangkok (UTC+7): 00:00 BKK is 17:00 Previous Day UTC
        start.setUTCHours(start.getUTCHours() - 7);
        end.setUTCHours(end.getUTCHours() - 7);
      }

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
          s."name" AS "spaceName"
        FROM "MST_TASK" t
        INNER JOIN "MST_TASK_ASSIGNEE" a ON a."TASK_ID" = t."id"
        LEFT JOIN "MST_SPACE" s ON s."id" = t."spaceId"
        WHERE a."ASSIGNEE_ID" = $1
          AND ($2::text = 'all' OR t."spaceId" = $2::text)
          AND ($3::timestamptz IS NULL OR t."startDate" >= $3::timestamptz)
          AND ($4::timestamptz IS NULL OR t."startDate" < $4::timestamptz)
        ORDER BY t."startDate" ASC NULLS LAST
      `,
        input.assigneeId,
        input.spaceId,
        start ?? null,
        end ?? null,
      );

      const mapped = tasks.map((t) => ({
        id: t.id,
        name: t.taskName,
        spaceName: t.spaceName ?? "-",
        status: t.status ?? "-",
        assignees: t.assignee ?? "-",
        estimatePoint: t.estimatePoint,
        actualPoint: t.actualPoint,
        startDate: t.startDate ? t.startDate.toISOString() : null,
        dueDate: t.dueDate ? t.dueDate.toISOString() : null,
        url: t.url ?? null,
      }));

      const totalEstimatePoint = mapped.reduce((sum, t) => sum + t.estimatePoint, 0);
      const totalActualPoint = mapped.reduce((sum, t) => sum + t.actualPoint, 0);

      return {
        filters: {
          assigneeId: input.assigneeId,
          spaceId: input.spaceId,
          month: input.month,
          year: input.year,
        },
        summary: {
          totalEstimatePoint,
          totalActualPoint,
          taskCount: mapped.length,
        },
        tasks: mapped,
      };
    }),
});
