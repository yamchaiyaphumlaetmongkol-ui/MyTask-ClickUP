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
        })
        .optional(),
    )
    .query(async ({ ctx, input }) => {
      const team = input?.team ?? "all";
      const year = input?.year ?? 2026;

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

      const tasks = await ctx.db.$queryRawUnsafe<
        Array<{ assigneeId: string | null; dueDate: Date | null; actualPoint: number }>
      >(
        `
        SELECT "assigneeId", "dueDate", "actualPoint"
        FROM "MST_TASK"
        WHERE "assigneeId" = ANY($1::text[])
          AND "dueDate" >= $2::timestamptz
          AND "dueDate" < $3::timestamptz
      `,
        users.map((u) => u.id),
        new Date(Date.UTC(year, 0, 1, 0, 0, 0, 0)),
        new Date(Date.UTC(year + 1, 0, 1, 0, 0, 0, 0)),
      );

      const byUserMonth = new Map<string, number[]>();
      for (const u of users) {
        byUserMonth.set(u.id, Array.from({ length: 12 }, () => 0));
      }
      for (const t of tasks) {
        if (!t.assigneeId || !t.dueDate) continue;
        const periods = byUserMonth.get(t.assigneeId);
        if (!periods) continue;
        const month = t.dueDate.getUTCMonth();
        periods[month] = (periods[month] ?? 0) + t.actualPoint;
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

      return {
        filters: { team, year },
        teamOptions,
        ...report,
      };
    }),
});
