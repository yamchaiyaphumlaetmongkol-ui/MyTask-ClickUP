import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const teamManagementRouter = createTRPCRouter({
  getTeams: publicProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db.$queryRaw<Array<{
      id: number;
      teamName: string;
      ownerName: string | null;
      createdAt: Date;
      updatedAt: Date;
      usersCount: bigint;
      spacesCount: bigint;
    }>>`
      SELECT
        t."id",
        t."teamName",
        t."ownerName",
        t."createdAt",
        t."updatedAt",
        COUNT(DISTINCT u."id") AS "usersCount",
        COUNT(DISTINCT s."id") AS "spacesCount"
      FROM "MST_TEAM" t
      LEFT JOIN "MST_USER" u ON u."mstTeamId" = t."id"
      LEFT JOIN "MST_SPACE" s ON s."mstTeamId" = t."id"
      GROUP BY t."id", t."teamName", t."ownerName", t."createdAt", t."updatedAt"
      ORDER BY t."updatedAt" DESC
    `;

    return rows.map((r) => ({
      id: r.id,
      teamName: r.teamName,
      ownerName: r.ownerName,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      _count: {
        users: Number(r.usersCount),
        spaces: Number(r.spacesCount),
      },
    }));
  }),

  createTeam: publicProcedure
    .input(
      z.object({
        teamName: z.string().trim().min(1).max(120),
        ownerName: z.string().trim().max(120).optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const created = await ctx.db.mstTeam.create({
        data: {
          teamName: input.teamName,
          ownerName: input.ownerName && input.ownerName.length > 0 ? input.ownerName : null,
        },
      });
      return created;
    }),

  getUsers: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.$queryRaw<Array<{
      id: string;
      name: string;
      role: string | null;
      company: string | null;
      status: string;
      mstTeamId: number | null;
      profilePictureUrl: string | null;
    }>>`
      SELECT
        "id",
        "name",
        "role",
        "company",
        "status",
        "mstTeamId",
        "profilePictureUrl"
      FROM "MST_USER"
      ORDER BY "mstTeamId" ASC NULLS FIRST, "name" ASC
    `;
  }),

  assignUsersToTeam: publicProcedure
    .input(
      z.object({
        teamId: z.number().int().positive(),
        userIds: z.array(z.string().min(1)).min(1),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const result = await ctx.db.mstUser.updateMany({
        where: {
          id: { in: input.userIds },
        },
        data: {
          mstTeamId: input.teamId,
        },
      });

      return {
        assigned: result.count,
      };
    }),

  removeUsersFromTeam: publicProcedure
    .input(
      z.object({
        teamId: z.number().int().positive(),
        userIds: z.array(z.string().min(1)).min(1),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const result = await ctx.db.mstUser.updateMany({
        where: {
          id: { in: input.userIds },
          mstTeamId: input.teamId,
        },
        data: {
          mstTeamId: null,
        },
      });

      return {
        removed: result.count,
      };
    }),
});
