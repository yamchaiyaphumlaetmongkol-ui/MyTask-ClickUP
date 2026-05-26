import { z } from "zod";
import { bkkMonthRangeUtcMs } from "~/lib/clickupCalendarDate";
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

      // ขอบเขตเดือนตามปฏิทิน Bangkok — ไม่ใช้ TZ ของ server (deploy มักเป็น UTC)
      const { startMs, endMs } = bkkMonthRangeUtcMs(input.year, input.month);
      const startOfMonth = new Date(startMs);
      const endOfMonth = new Date(endMs);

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
