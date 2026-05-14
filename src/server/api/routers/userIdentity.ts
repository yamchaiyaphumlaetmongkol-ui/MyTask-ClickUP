import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { type Prisma } from "../../../../generated/prisma";
import {
  createTRPCRouter,
  protectedProcedure,
} from "~/server/api/trpc";

export const userIdentityRouter = createTRPCRouter({
  /**
   * สถานะการผูกบัญชี NextAuth กับ MST_USER ของผู้ใช้ปัจจุบัน
   */
  getMe: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    const row = await ctx.db.user.findUnique({
      where: { id: userId },
      select: {
        mstUserId: true,
        mstUserLinkSkippedAt: true,
        mstUser: {
          select: {
            id: true,
            name: true,
            role: true,
            mstTeamId: true,
            profilePictureUrl: true,
            mstTeam: { select: { id: true, teamName: true } },
          },
        },
      },
    });
    if (!row) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "ไม่พบบันทึกผู้ใช้ในระบบ",
      });
    }
    const mstTeam = row.mstUser?.mstTeam ?? null;
    return {
      mstUserId: row.mstUserId,
      mstTeamId: row.mstUser?.mstTeamId ?? null,
      linkSkipped: row.mstUserLinkSkippedAt !== null,
      mstUserPreview: row.mstUser
        ? {
            id: row.mstUser.id,
            name: row.mstUser.name,
            role: row.mstUser.role,
            profilePictureUrl: row.mstUser.profilePictureUrl,
          }
        : null,
      mstTeamPreview: mstTeam
        ? { id: mstTeam.id, teamName: mstTeam.teamName }
        : null,
    };
  }),

  /**
   * ค้นหา MST_USER (Active) สำหรับหน้า onboarding / profile
   */
  searchMstUsers: protectedProcedure
    .input(
      z.object({
        query: z.string().max(200).optional(),
        take: z.number().int().min(1).max(100).optional().default(50),
      }),
    )
    .query(async ({ ctx, input }) => {
      const q = input.query?.trim();
      const where: Prisma.MstUserWhereInput = {
        status: "Active",
        ...(q
          ? {
              OR: [
                { name: { contains: q, mode: "insensitive" } },
                { id: { contains: q, mode: "insensitive" } },
                { company: { contains: q, mode: "insensitive" } },
              ],
            }
          : {}),
      };
      return ctx.db.mstUser.findMany({
        where,
        take: input.take,
        orderBy: [{ name: "asc" }, { id: "asc" }],
        select: {
          id: true,
          name: true,
          role: true,
          company: true,
          mstTeamId: true,
          profilePictureUrl: true,
        },
      });
    }),

  /**
   * ผูก MST_USER เดียวกับบัญชี login ปัจจุบัน (ล้างสถานะ Skip)
   */
  linkMstUser: protectedProcedure
    .input(z.object({ mstUserId: z.string().min(1).max(200) }))
    .mutation(async ({ ctx, input }) => {
      const authId = ctx.session.user.id;
      const mst = await ctx.db.mstUser.findFirst({
        where: { id: input.mstUserId, status: "Active" },
        select: { id: true },
      });
      if (!mst) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "ไม่พบ MST_USER หรือสถานะไม่ใช่ Active",
        });
      }
      const taken = await ctx.db.user.findFirst({
        where: { mstUserId: input.mstUserId, NOT: { id: authId } },
        select: { id: true },
      });
      if (taken) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "ผู้ใช้โดเมนนี้ถูกผูกกับบัญชี login อื่นแล้ว",
        });
      }
      try {
        await ctx.db.user.update({
          where: { id: authId },
          data: {
            mstUserId: input.mstUserId,
            mstUserLinkSkippedAt: null,
          },
        });
      } catch (error) {
        console.error("userIdentity.linkMstUser update failed:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "บันทึกการผูกตัวตนไม่สำเร็จ กรุณาลองใหม่",
        });
      }
      return { ok: true as const };
    }),

  /**
   * ข้ามการผูกในขั้น onboarding — อนุญาตเข้า Dashboard แต่ยังไม่มี mstUserId
   */
  skipMstUserLink: protectedProcedure.mutation(async ({ ctx }) => {
    try {
      await ctx.db.user.update({
        where: { id: ctx.session.user.id },
        data: { mstUserLinkSkippedAt: new Date() },
      });
    } catch (error) {
      console.error("userIdentity.skipMstUserLink failed:", error);
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "บันทึกสถานะข้ามไม่สำเร็จ",
      });
    }
    return { ok: true as const };
  }),
});
