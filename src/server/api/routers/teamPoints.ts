import { z } from "zod";

import { buildTeamPointsReport } from "~/server/api/lib/teamPointsReport";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const teamPointsRouter = createTRPCRouter({
  getReport: publicProcedure
    .input(
      z
        .object({
          team: z.string().default("all"),
          year: z.number().int().default(2026),
          month: z.union([z.number().int(), z.literal("all")]).default("all"),
        })
        .optional(),
    )
    .query(async ({ ctx, input }) => {
      const team = input?.team ?? "all";
      const year = input?.year ?? 2026;
      const month = input?.month ?? "all";

      const teams = await ctx.db.$queryRaw<Array<{ id: number; teamName: string }>>`
        SELECT "id", "teamName"
        FROM "MST_TEAM"
        ORDER BY "teamName" ASC
      `;
      const teamOptions = [
        { value: "all", label: "All" },
        ...teams.map((t) => ({ value: String(t.id), label: t.teamName })),
      ];

      const users =
        team === "all"
          ? await ctx.db.$queryRaw<Array<{ id: string; name: string }>>`
              SELECT "id", "name"
              FROM "MST_USER"
              ORDER BY "name" ASC
            `
          : await ctx.db.$queryRaw<Array<{ id: string; name: string }>>`
              SELECT "id", "name"
              FROM "MST_USER"
              WHERE "mstTeamId" = ${Number(team)}
              ORDER BY "name" ASC
            `;

      let startDate = new Date(Date.UTC(year, 0, 1, 0, 0, 0, 0));
      let endDate = new Date(Date.UTC(year + 1, 0, 1, 0, 0, 0, 0));
      if (month !== "all") {
        startDate = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0, 0));
        endDate = new Date(Date.UTC(year, month, 1, 0, 0, 0, 0));
      }
      // Adjust for Asia/Bangkok (UTC+7): 00:00 BKK is 17:00 Previous Day UTC
      startDate.setUTCHours(startDate.getUTCHours() - 7);
      endDate.setUTCHours(endDate.getUTCHours() - 7);

      const userIds = users.map((u) => u.id);

      const tasks = await ctx.db.$queryRawUnsafe<
        Array<{ assigneeId: string | null; startDate: Date | null; actualPoint: number }>
      >(
        `
        SELECT a."ASSIGNEE_ID" AS "assigneeId", t."startDate", t."actualPoint"
        FROM "MST_TASK" t
        INNER JOIN "MST_TASK_ASSIGNEE" a ON a."TASK_ID" = t."id"
        WHERE a."ASSIGNEE_ID" = ANY($1::text[])
          AND t."startDate" >= $2::timestamptz
          AND t."startDate" < $3::timestamptz
      `,
        userIds,
        startDate,
        endDate,
      );

      const distinctTasks = await ctx.db.$queryRawUnsafe<
        Array<{ id: string; startDate: Date | null; actualPoint: number }>
      >(
        `
        SELECT DISTINCT ON (t."id") t."id", t."startDate", t."actualPoint"
        FROM "MST_TASK" t
        INNER JOIN "MST_TASK_ASSIGNEE" a ON a."TASK_ID" = t."id"
        WHERE a."ASSIGNEE_ID" = ANY($1::text[])
          AND t."startDate" >= $2::timestamptz
          AND t."startDate" < $3::timestamptz
        ORDER BY t."id"
      `,
        userIds,
        startDate,
        endDate,
      );

      const byUserMonth = new Map<string, number[]>();
      for (const u of users) {
        byUserMonth.set(u.id, Array.from({ length: 12 }, () => 0));
      }
      for (const t of tasks) {
        if (!t.assigneeId || !t.startDate) continue;
        const periods = byUserMonth.get(t.assigneeId);
        if (!periods) continue;
        // Shift +7 hours to get the correct month in Asia/Bangkok
        const bkkTime = new Date(t.startDate.getTime() + 7 * 60 * 60 * 1000);
        const monthIndex = bkkTime.getUTCMonth();
        periods[monthIndex] = (periods[monthIndex] ?? 0) + t.actualPoint;
      }

      const members = users.map((u) => {
        const periods = byUserMonth.get(u.id) ?? Array.from({ length: 12 }, () => 0);
        return {
          name: u.name,
          periods: periods as [
            number,
            number,
            number,
            number,
            number,
            number,
            number,
            number,
            number,
            number,
            number,
            number,
          ],
        };
      });

      const report = buildTeamPointsReport(members);

      const periodSumsTeam = Array.from({ length: 12 }, () => 0);
      for (const t of distinctTasks) {
        if (!t.startDate) continue;
        const bkkTime = new Date(t.startDate.getTime() + 7 * 60 * 60 * 1000);
        const monthIndex = bkkTime.getUTCMonth();
        periodSumsTeam[monthIndex] =
          (periodSumsTeam[monthIndex] ?? 0) + t.actualPoint;
      }
      const totalTeamDistinct = periodSumsTeam.reduce((a, b) => a + b, 0);

      return {
        filters: { team, year, month },
        teamOptions,
        members: report.members,
        summary: {
          ...report.summary,
          totalPoint1To12: totalTeamDistinct,
        },
        footer: {
          ...report.footer,
          periodSums: periodSumsTeam,
          total: totalTeamDistinct,
        },
      };
    }),
});
