import { type NextAuthConfig } from "next-auth";
import KeycloakProvider from "next-auth/providers/keycloak";

/**
 * Edge-safe base config — ใช้ใน middleware เท่านั้น
 * ห้าม import db / PrismaAdapter / โมดูล Node-only ไฟล์นี้เด็ดขาด
 */
export const authConfig = {
  providers: [
    KeycloakProvider({
      clientId: process.env.AUTH_KEYCLOAK_ID ?? "",
      clientSecret: process.env.AUTH_KEYCLOAK_SECRET ?? "",
      issuer: process.env.AUTH_KEYCLOAK_ISSUER,
    }),
  ],
  session: {
    strategy: "jwt",
  },
  trustHost: true,
} satisfies NextAuthConfig;
