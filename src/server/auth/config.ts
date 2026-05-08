import { PrismaAdapter } from "@auth/prisma-adapter";
import { type DefaultSession, type NextAuthConfig } from "next-auth";

import { db } from "~/server/db";

import { authConfig } from "./auth.config";

/**
 * Module augmentation สำหรับ TypeScript
 */
declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string;
    } & DefaultSession["user"];
    accessToken?: string;
  }
}

/** Full config — API routes / server เท่านั้น (มี PrismaAdapter) */
export const authOptions = {
  ...authConfig,
  adapter: PrismaAdapter(db),
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, account }) {
      try {
        if (account) {
          token.accessToken = account.access_token;
        }
        return token;
      } catch (error) {
        console.error("Auth JWT callback failed:", error);
        return token;
      }
    },
    async session({ session, token }) {
      try {
        return {
          ...session,
          user: {
            ...session.user,
            id: token.sub ?? "",
          },
          accessToken: token.accessToken as string | undefined,
        };
      } catch (error) {
        console.error("Auth session callback failed:", error);
        return {
          ...session,
          user: {
            ...session.user,
            id: token.sub ?? "",
          },
          accessToken: token.accessToken as string | undefined,
        };
      }
    },
  },
} satisfies NextAuthConfig;
