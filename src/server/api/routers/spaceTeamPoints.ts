import { z } from "zod";

import { mstTaskDueDateRangeFilter } from "~/server/api/lib/mstTaskDueDateWindow";
import {
  buildSpaceTeamPointsReport,
  type SpaceTeamPointsAggInput,
} from "~/server/api/lib/spaceTeamPointsReport";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const spaceTeamPointsRouter = createTRPCRouter({
  getReport: publicProcedure
    .input(
      z
        .object({
          year: z.number().int().default(2026),
          /** ว่าง = ทุกทีม */
          teamIds: z.array(z.number().int()).default([]),
          /** ว่าง = ทุก space */
          spaceIds: z.array(z.string().min(1)).default([]),
        })
        .optional(),
    )
    .query(async ({ ctx, input }) => {
      const year = input?.year ?? 2026;
      const teamIds = input?.teamIds ?? [];
      const spaceIds = input?.spaceIds ?? [];

      const [teams, activeSpaces] = await Promise.all([
        ctx.db.$queryRaw<Array<{ id: number; teamName: string }>>`
          SELECT "id", "teamName"
          FROM "MST_TEAM"
          ORDER BY "teamName" ASC
        `,
        ctx.db.$queryRaw<Array<{ id: string; name: string }>>`
          SELECT "id", "name"
          FROM "MST_SPACE"
          WHERE "status" = 'Active'
          ORDER BY "name" ASC
        `,
      ]);

      const teamOptions = teams.map((t) => ({
        value: String(t.id),
        label: t.teamName,
      }));
      const spaceOptions = activeSpaces.map((s) => ({
        value: s.id,
        label: s.name,
      }));

      const resolvedTeams =
        teamIds.length === 0
          ? teams
          : teams.filter((t) => teamIds.includes(t.id));
      const resolvedSpaces =
        spaceIds.length === 0
          ? activeSpaces
          : activeSpaces.filter((s) => spaceIds.includes(s.id));

      const scaffold = {
        spaces: resolvedSpaces.map((s) => ({
          spaceId: s.id,
          spaceName: s.name,
        })),
        teams: resolvedTeams.map((t) => ({
          teamId: t.id,
          teamName: t.teamName,
        })),
      };

      const dueWin = mstTaskDueDateRangeFilter(year, "all");
      if (dueWin.kind !== "range") {
        return {
          filters: { year, teamIds, spaceIds },
          teamOptions,
          spaceOptions,
          spaces: buildSpaceTeamPointsReport([], scaffold),
        };
      }

      type TaskRow = {
        spaceId: string;
        spaceName: string;
        teamId: number;
        teamName: string;
        dueDate: Date;
        actualPoint: number;
      };

      const taskRows = (await ctx.db.$queryRawUnsafe(
        `
        SELECT
          s."id" AS "spaceId",
          s."name" AS "spaceName",
          u."mstTeamId" AS "teamId",
          tm."teamName" AS "teamName",
          task."dueDate" AS "dueDate",
          task."actualPoint" AS "actualPoint"
        FROM "MST_TASK" task
        INNER JOIN "MST_TASK_ASSIGNEE" a ON a."TASK_ID" = task."id"
        INNER JOIN "MST_USER" u ON u."id" = a."ASSIGNEE_ID"
        INNER JOIN "MST_SPACE" s ON s."id" = task."spaceId"
        INNER JOIN "MST_TEAM" tm ON tm."id" = u."mstTeamId"
        WHERE s."status" = 'Active'
          AND task."dueDate" IS NOT NULL
          AND task."dueDate" >= $1::timestamptz
          AND task."dueDate" < $2::timestamptz
          AND u."mstTeamId" IS NOT NULL
          AND (cardinality($3::int[]) = 0 OR u."mstTeamId" = ANY($3::int[]))
          AND (cardinality($4::text[]) = 0 OR s."id" = ANY($4::text[]))
        `,
        dueWin.start,
        dueWin.end,
        teamIds,
        spaceIds,
      )) as TaskRow[];

      const aggInput: SpaceTeamPointsAggInput[] = taskRows.map((r) => ({
        spaceId: r.spaceId,
        spaceName: r.spaceName,
        teamId: r.teamId,
        teamName: r.teamName,
        dueDate: r.dueDate,
        actualPoint: r.actualPoint,
      }));

      const spaces = buildSpaceTeamPointsReport(aggInput, scaffold);

      return {
        filters: { year, teamIds, spaceIds },
        teamOptions,
        spaceOptions,
        spaces,
      };
    }),
});
