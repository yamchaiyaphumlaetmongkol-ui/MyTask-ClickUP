import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { MOCK_TASK_DASHBOARD } from "~/server/api/data/taskDashboard.mock";

export const taskDashboardRouter = createTRPCRouter({
  /** Dashboard overview — ข้อมูลจาก mock (พร้อมแทนที่ด้วยแหล่งจริงภายหลัง) */
  getOverview: publicProcedure.query(() => {
    return MOCK_TASK_DASHBOARD;
  }),
});
