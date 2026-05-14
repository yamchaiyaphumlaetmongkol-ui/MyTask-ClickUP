/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

/** @type {import("next").NextConfig} */
const config = {
  reactStrictMode: true,

  /**
   * ลดขนาด Netlify/Vercel serverless bundle — ไม่แพ็กแพ็กเกจหนักเข้า webpack;
   * รันไทม์โหลดจาก node_modules แทน (file tracing ยังรวมไฟล์ที่จำเป็น)
   */
  serverExternalPackages: [
    "@prisma/client",
    "prisma",
    "exceljs",
    "file-saver",
    "trpc-ui",
  ],

  /**
   * ตัดไฟล์ทดสอบออกจาก output tracing (ไม่ใช้ในรันไทม์)
   */
  outputFileTracingExcludes: {
    "*": ["./**/*.test.ts", "./**/*.test.tsx"],
  },

  /**
   * next-auth มี import `next/server` — เมื่อ dev ใช้ Turbopack จะโหลด next-auth เป็น external
   * แล้ว Node resolve `next/server` ไม่เจอ (ERR_MODULE_NOT_FOUND) → transpile ให้ bundler จัดการแทน
   * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/transpilePackages
   */
  transpilePackages: ["next-auth"],

  /**
   * If you are using `appDir` then you must comment the below `i18n` config out.
   *
   * @see https://github.com/vercel/next.js/issues/41980
   */
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
  },
};

export default config;
