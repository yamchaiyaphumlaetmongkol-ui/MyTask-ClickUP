import { z } from "zod";

import { MOCK_TEAM_POINTS_MEMBERS } from "~/server/api/data/teamPoints.mock";
import { buildTeamPointsReport } from "~/server/api/lib/teamPointsReport";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const teamPointsRouter = createTRPCRouter({
  /**
   * รายงานคะแนนรายคาบ — mock + คำนวณบนเซิร์ฟเวอร์
   * ภายหลังใช้ team/year กรองจาก DB ได้
   */
  getReport: publicProcedure
    .input(
      z
        .object({
          team: z.string().default("all"),
          year: z.number().int().default(2026),
        })
        .optional(),
    )
    .query(({ input }) => {
      const team = input?.team ?? "all";
      const year = input?.year ?? 2026;

      let members = MOCK_TEAM_POINTS_MEMBERS;
      if (team !== "all") {
        members = members.filter((m) => m.name === team);
      }

      const report = buildTeamPointsReport(members);

      return {
        filters: { team, year },
        ...report,
      };
    }),
});
