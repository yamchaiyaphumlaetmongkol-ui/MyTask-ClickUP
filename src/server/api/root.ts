import { clickupRouter } from "~/server/api/routers/clickup";
import { dataViewerRouter } from "~/server/api/routers/dataViewer";
import { postRouter } from "~/server/api/routers/post";
import { taskDashboardRouter } from "~/server/api/routers/taskDashboard";
import { teamManagementRouter } from "~/server/api/routers/teamManagement";
import { spaceTeamPointsRouter } from "~/server/api/routers/spaceTeamPoints";
import { teamPointsRouter } from "~/server/api/routers/teamPoints";
import { userIdentityRouter } from "~/server/api/routers/userIdentity";
import { availabilityRouter } from "~/server/api/routers/availability";
import { createCallerFactory, createTRPCRouter } from "~/server/api/trpc";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  post: postRouter,
  taskDashboard: taskDashboardRouter,
  teamPoints: teamPointsRouter,
  spaceTeamPoints: spaceTeamPointsRouter,
  clickup: clickupRouter,
  dataViewer: dataViewerRouter,
  teamManagement: teamManagementRouter,
  userIdentity: userIdentityRouter,
  availability: availabilityRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;

/**
 * Create a server-side caller for the tRPC API.
 * @example
 * const trpc = createCaller(createContext);
 * const res = await trpc.post.all();
 *       ^? Post[]
 */
export const createCaller = createCallerFactory(appRouter);
