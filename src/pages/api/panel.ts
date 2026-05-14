import type { NextApiRequest, NextApiResponse } from "next";

/**
 * tRPC UI ดึง `trpc-ui` + `appRouter` ทั้งก้อน — ใหญ่เกินสำหรับ production bundle (เช่น Netlify 250MB cap)
 * ใน production build สาขานี้ถูกตัดออก (NODE_ENV ถูก inline) จึงไม่แพ็ก trpc-ui เข้า deploy
 */
export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse,
) {
  if (process.env.NODE_ENV === "production") {
    res.status(404).end("Not found");
    return;
  }

  const [{ renderTrpcPanel }, { appRouter }] = await Promise.all([
    import("trpc-ui"),
    import("~/server/api/root"),
  ]);

  res.status(200).send(
    renderTrpcPanel(appRouter as never, {
      url: "http://localhost:3000/api/trpc",
      transformer: "superjson",
    }),
  );
}
