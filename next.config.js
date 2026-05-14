/**
 * ห้าม `import "./src/env.js"` ที่นี่ — ใช้โมดูลเดียวกับ `~/server/db` ทำให้ Turbopack/NFT รวม
 * `next.config.js` เข้ากับ dependency graph ของ App Route → trace ทั้งโปรเจกต์ (เตือน
 * "whole project was traced unintentionally") และบวม bundle Netlify ~250MB cap
 * การตรวจ env ยังทำงานเมื่อโค้ด import `~/env` ตอน build/runtime
 */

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
  ],

  /**
   * ตัดไฟล์ทดสอบออกจาก output tracing (ไม่ใช้ในรันไทม์)
   */
  outputFileTracingExcludes: {
    "*": [
      "./**/*.test.ts",
      "./**/*.test.tsx",
      // Prisma @ default output: ตัด edge/wasm ออกจาก server function (ใช้แค่ library engine)
      "./node_modules/.prisma/client/wasm.js",
      "./node_modules/.prisma/client/wasm.d.ts",
      "./node_modules/.prisma/client/wasm-worker-loader.mjs",
      "./node_modules/.prisma/client/wasm-edge-light-loader.mjs",
      "./node_modules/.prisma/client/edge.js",
      "./node_modules/.prisma/client/edge.d.ts",
      "./node_modules/.prisma/client/index-browser.js",
      "./node_modules/.prisma/client/query_engine_bg.js",
    ],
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
