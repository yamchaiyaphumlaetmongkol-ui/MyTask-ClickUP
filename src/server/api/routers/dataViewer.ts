import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

const inputSchema = z
  .object({
    take: z.number().int().min(1).max(500).default(100),
  })
  .default({});

const clearInputSchema = z.object({
  target: z.enum(["mstTeam", "mstUser", "mstSpace", "mstTask", "mstInt", "all"]),
});

export const dataViewerRouter = createTRPCRouter({
  getSnapshot: publicProcedure
    .input(inputSchema)
    .query(async ({ ctx, input }) => {
      const take = input.take;

      const [teams, users, spaces, tasks, ints] = await Promise.all([
        ctx.db.$queryRaw<Array<Record<string, unknown>>>`
          SELECT * FROM "MST_TEAM"
          ORDER BY "updatedAt" DESC
          LIMIT ${take}
        `,
        ctx.db.$queryRaw<Array<Record<string, unknown>>>`
          SELECT * FROM "MST_USER"
          ORDER BY "updatedAt" DESC
          LIMIT ${take}
        `,
        ctx.db.$queryRaw<Array<Record<string, unknown>>>`
          SELECT * FROM "MST_SPACE"
          ORDER BY "updatedAt" DESC
          LIMIT ${take}
        `,
        ctx.db.$queryRaw<Array<Record<string, unknown>>>`
          SELECT * FROM "MST_TASK"
          ORDER BY "updatedAt" DESC
          LIMIT ${take}
        `,
        ctx.db.$queryRaw<Array<Record<string, unknown>>>`
          SELECT * FROM "MST_INT"
          ORDER BY "pulledAt" DESC
          LIMIT ${take}
        `,
      ]);

      const [teamCount, userCount, spaceCount, taskCount, intCount] =
        await Promise.all([
          ctx.db.$queryRaw<Array<{ count: bigint }>>`SELECT COUNT(*)::bigint AS count FROM "MST_TEAM"`,
          ctx.db.$queryRaw<Array<{ count: bigint }>>`SELECT COUNT(*)::bigint AS count FROM "MST_USER"`,
          ctx.db.$queryRaw<Array<{ count: bigint }>>`SELECT COUNT(*)::bigint AS count FROM "MST_SPACE"`,
          ctx.db.$queryRaw<Array<{ count: bigint }>>`SELECT COUNT(*)::bigint AS count FROM "MST_TASK"`,
          ctx.db.$queryRaw<Array<{ count: bigint }>>`SELECT COUNT(*)::bigint AS count FROM "MST_INT"`,
        ]);

      return {
        take,
        counts: {
          mstTeam: Number(teamCount[0]?.count ?? 0),
          mstUser: Number(userCount[0]?.count ?? 0),
          mstSpace: Number(spaceCount[0]?.count ?? 0),
          mstTask: Number(taskCount[0]?.count ?? 0),
          mstInt: Number(intCount[0]?.count ?? 0),
        },
        rows: {
          mstTeam: teams,
          mstUser: users,
          mstSpace: spaces,
          mstTask: tasks,
          mstInt: ints,
        },
      };
    }),

  clearMstData: publicProcedure
    .input(clearInputSchema)
    .mutation(async ({ ctx, input }) => {
      const deleted = await ctx.db.$transaction(async (tx) => {
        if (input.target === "all") {
          await tx.mstTaskAssignee.deleteMany({});
          const taskRes = await tx.mstTask.deleteMany({});
          const intRes = await tx.mstInt.deleteMany({});
          const userRes = await tx.mstUser.deleteMany({});
          const spaceRes = await tx.mstSpace.deleteMany({});
          const teamRes = await tx.mstTeam.deleteMany({});
          return {
            mstTask: taskRes.count,
            mstInt: intRes.count,
            mstUser: userRes.count,
            mstSpace: spaceRes.count,
            mstTeam: teamRes.count,
          };
        }

        if (input.target === "mstTask") {
          await tx.mstTaskAssignee.deleteMany({});
          const res = await tx.mstTask.deleteMany({});
          return { mstTask: res.count };
        }
        if (input.target === "mstInt") {
          const res = await tx.mstInt.deleteMany({});
          return { mstInt: res.count };
        }
        if (input.target === "mstUser") {
          await tx.mstTaskAssignee.deleteMany({});
          const taskRes = await tx.mstTask.deleteMany({});
          const intRes = await tx.mstInt.deleteMany({});
          const userRes = await tx.mstUser.deleteMany({});
          return {
            mstTask: taskRes.count,
            mstInt: intRes.count,
            mstUser: userRes.count,
          };
        }
        if (input.target === "mstSpace") {
          await tx.mstTaskAssignee.deleteMany({});
          const taskRes = await tx.mstTask.deleteMany({});
          const intRes = await tx.mstInt.deleteMany({});
          const spaceRes = await tx.mstSpace.deleteMany({});
          return {
            mstTask: taskRes.count,
            mstInt: intRes.count,
            mstSpace: spaceRes.count,
          };
        }

        await tx.mstTaskAssignee.deleteMany({});
        const taskRes = await tx.mstTask.deleteMany({});
        const intRes = await tx.mstInt.deleteMany({});
        const userRes = await tx.mstUser.deleteMany({});
        const spaceRes = await tx.mstSpace.deleteMany({});
        const teamRes = await tx.mstTeam.deleteMany({});
        return {
          mstTask: taskRes.count,
          mstInt: intRes.count,
          mstUser: userRes.count,
          mstSpace: spaceRes.count,
          mstTeam: teamRes.count,
        };
      });

      return { target: input.target, deleted };
    }),
});
