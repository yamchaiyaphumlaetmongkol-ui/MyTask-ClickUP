import { z } from "zod";

import { buildTeamPointsReport } from "~/server/api/lib/teamPointsReport";
import { mstTaskDueDateRangeFilter } from "~/server/api/lib/mstTaskDueDateWindow";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const teamPointsRouter = createTRPCRouter({
  getReport: publicProcedure
    .input(
      z
        .object({
          team: z.string().default("all"),
          year: z.number().int().default(2026),
          month: z.union([z.number().int(), z.literal("all")]).default("all"),
          /** ว่าง = ไม่กรอง status ของงาน */
          statuses: z.array(z.string().max(200)).max(100).default([]),
        })
        .optional(),
    )
    .query(async ({ ctx, input }) => {
      const team = input?.team ?? "all";
      const year = input?.year ?? 2026;
      const month = input?.month ?? "all";
      const statuses = input?.statuses ?? [];

      const teams: Array<{ id: number; teamName: string }> = await ctx.db.$queryRaw`
        SELECT "id", "teamName"
        FROM "MST_TEAM"
        ORDER BY "teamName" ASC
      `;
      const teamOptions = [
        { value: "all", label: "All" },
        ...teams.map((t) => ({ value: String(t.id), label: t.teamName })),
      ];

      type UserRow = { id: string; name: string; profilePictureUrl: string | null };

      const users =
        team === "all"
          ? ((await ctx.db.$queryRaw`
              SELECT "id", "name", "profilePictureUrl"
              FROM "MST_USER"
              ORDER BY
                (
                  CASE
                    WHEN NULLIF(TRIM(COALESCE("seqTeamPoint", '')), '') IS NULL THEN 100::numeric
                    WHEN TRIM("seqTeamPoint") ~ '^[0-9]+(\\.[0-9]+)?$' THEN TRIM("seqTeamPoint")::numeric
                    ELSE 100::numeric
                  END
                ) ASC,
                "name" ASC
            `) as UserRow[])
          : ((await ctx.db.$queryRaw`
              SELECT "id", "name", "profilePictureUrl"
              FROM "MST_USER"
              WHERE "mstTeamId" = ${Number(team)}
              ORDER BY
                (
                  CASE
                    WHEN NULLIF(TRIM(COALESCE("seqTeamPoint", '')), '') IS NULL THEN 100::numeric
                    WHEN TRIM("seqTeamPoint") ~ '^[0-9]+(\\.[0-9]+)?$' THEN TRIM("seqTeamPoint")::numeric
                    ELSE 100::numeric
                  END
                ) ASC,
                "name" ASC
            `) as UserRow[]);

      const dueWin = mstTaskDueDateRangeFilter(year, month);
      if (dueWin.kind !== "range") {
        const emptyMembers = users.map((u) => ({
          id: u.id,
          name: u.name,
          profilePictureUrl: u.profilePictureUrl,
          periods: Array.from({ length: 12 }, () => 0) as [
            number, number, number, number, number, number,
            number, number, number, number, number, number,
          ],
        }));
        const report = buildTeamPointsReport(emptyMembers);
        return {
          filters: { team, year, month, statuses },
          teamOptions,
          members: report.members,
          summary: { ...report.summary, totalPoint1To12: 0 },
          footer: {
            ...report.footer,
            periodSums: Array.from({ length: 12 }, () => 0),
            total: 0,
          },
        };
      }
      const rangeStart = dueWin.start;
      const rangeEnd = dueWin.end;

      const userIds = users.map((u) => u.id);

      type TaskAggRow = {
        assigneeId: string | null;
        dueDate: Date | null;
        actualPoint: number;
      };
      type DistinctTaskRow = { id: string; dueDate: Date | null; actualPoint: number };

      const tasks = (await ctx.db.$queryRawUnsafe(
        `
        SELECT a."ASSIGNEE_ID" AS "assigneeId", t."dueDate", t."actualPoint"
        FROM "MST_TASK" t
        INNER JOIN "MST_TASK_ASSIGNEE" a ON a."TASK_ID" = t."id"
        WHERE a."ASSIGNEE_ID" = ANY($1::text[])
          AND t."dueDate" IS NOT NULL
          AND t."dueDate" >= $2::timestamptz
          AND t."dueDate" < $3::timestamptz
          AND (cardinality($4::text[]) = 0 OR t."status" = ANY($4::text[]))
      `,
        userIds,
        rangeStart,
        rangeEnd,
        statuses,
      )) as TaskAggRow[];

      const distinctTasks = (await ctx.db.$queryRawUnsafe(
        `
        SELECT DISTINCT ON (t."id") t."id", t."dueDate", t."actualPoint"
        FROM "MST_TASK" t
        INNER JOIN "MST_TASK_ASSIGNEE" a ON a."TASK_ID" = t."id"
        WHERE a."ASSIGNEE_ID" = ANY($1::text[])
          AND t."dueDate" IS NOT NULL
          AND t."dueDate" >= $2::timestamptz
          AND t."dueDate" < $3::timestamptz
          AND (cardinality($4::text[]) = 0 OR t."status" = ANY($4::text[]))
        ORDER BY t."id"
      `,
        userIds,
        rangeStart,
        rangeEnd,
        statuses,
      )) as DistinctTaskRow[];

      const byUserMonth = new Map<string, number[]>();
      for (const u of users) {
        byUserMonth.set(u.id, Array.from({ length: 12 }, () => 0));
      }
      for (const t of tasks) {
        if (!t.assigneeId || !t.dueDate) continue;
        const periods = byUserMonth.get(t.assigneeId);
        if (!periods) continue;
        // Shift +7 hours to get the correct month in Asia/Bangkok
        const bkkTime = new Date(t.dueDate.getTime() + 7 * 60 * 60 * 1000);
        const monthIndex = bkkTime.getUTCMonth();
        periods[monthIndex] = (periods[monthIndex] ?? 0) + t.actualPoint;
      }

      const members = users.map((u) => {
        const periods = byUserMonth.get(u.id) ?? Array.from({ length: 12 }, () => 0);
        return {
          id: u.id,
          name: u.name,
          profilePictureUrl: u.profilePictureUrl,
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
        if (!t.dueDate) continue;
        const bkkTime = new Date(t.dueDate.getTime() + 7 * 60 * 60 * 1000);
        const monthIndex = bkkTime.getUTCMonth();
        periodSumsTeam[monthIndex] =
          (periodSumsTeam[monthIndex] ?? 0) + t.actualPoint;
      }
      const totalTeamDistinct = periodSumsTeam.reduce((a, b) => a + b, 0);

      return {
        filters: { team, year, month, statuses },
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
