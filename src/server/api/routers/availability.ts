import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const availabilityRouter = createTRPCRouter({
  getAvailability: publicProcedure
    .input(
      z.object({
        year: z.number(),
        month: z.number(), // 1-12
        teamId: z.union([z.number(), z.literal("all")]),
      })
    )
    .query(async ({ ctx, input }) => {
      // 1. Fetch Users
      const userWhere = input.teamId !== "all" ? { mstTeamId: input.teamId } : {};
      
      const users = await ctx.db.mstUser.findMany({
        where: { ...userWhere, status: "Active" },
        include: { mstTeam: true },
        orderBy: [{ mstTeamId: "asc" }, { name: "asc" }],
      });

      const userIds = users.map((u) => u.id);

      if (userIds.length === 0) {
        return { users: [], tasks: [] };
      }

      // Calculate start and end of the month in local timezone (Asia/Bangkok assumed from previous code)
      // Month is 1-12. Date uses 0-11 for months.
      const startOfMonth = new Date(input.year, input.month - 1, 1, 0, 0, 0);
      const endOfMonth = new Date(input.year, input.month, 0, 23, 59, 59, 999); // last day of month

      // 2. Fetch Tasks overlapping the month for these users
      const tasks = await ctx.db.mstTask.findMany({
        where: {
          assignees: {
            some: {
              assigneeId: { in: userIds },
            },
          },
          OR: [
            { dueDate: { gte: startOfMonth, lte: endOfMonth } },
            { startDate: { gte: startOfMonth, lte: endOfMonth } },
            {
              AND: [
                { startDate: { lt: startOfMonth } },
                { dueDate: { gt: endOfMonth } },
              ],
            },
          ],
        },
        include: {
          assignees: true,
          space: true,
        },
      });

      return {
        users,
        tasks,
      };
    }),
});
