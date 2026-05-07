import { z } from "zod";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";

export const postRouter = createTRPCRouter({
  hello: publicProcedure
    .input(z.object({ text: z.string() }))
    .query(({ input }) => {
      return {
        greeting: `Hello ${input.text}`,
      };
    }),

  create: protectedProcedure
    .input(z.object({ name: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.post.create({
        data: {
          name: input.name,
          createdBy: { connect: { id: ctx.session.user.id } },
        },
      });
    }),

  getLatest: protectedProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db.$queryRaw<Array<{
      id: number;
      name: string;
      createdAt: Date;
      updatedAt: Date;
      createdById: string;
    }>>`
      SELECT "id", "name", "createdAt", "updatedAt", "createdById"
      FROM "Post"
      WHERE "createdById" = ${ctx.session.user.id}
      ORDER BY "createdAt" DESC
      LIMIT 1
    `;
    const post = rows[0] ?? null;

    return post ?? null;
  }),

  getSecretMessage: protectedProcedure.query(() => {
    return "you can now see this secret message!";
  }),
});
