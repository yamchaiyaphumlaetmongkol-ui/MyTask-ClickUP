import type { NextApiRequest, NextApiResponse } from "next";
import { executeClickupSyncToDb } from "~/server/lib/clickupTaskDbSync";
import { db } from "~/server/db";

type CronBody = {
  action?: "list" | "sync";
  userId?: string;
  batchUserIndex?: number;
  batchTotalUsers?: number;
};

function verifyCronSecret(req: NextApiRequest): boolean {
  const authHeader = req.headers.authorization;
  return authHeader === `Bearer ${process.env.CRON_SECRET}`;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  if (!verifyCronSecret(req)) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const body = (typeof req.body === "object" && req.body !== null
    ? req.body
    : {}) as CronBody;
  const action = body.action ?? "sync";

  try {
    if (action === "list") {
      const users = await db.mstUser.findMany({
        where: { status: "Active" },
        select: { id: true, name: true },
        orderBy: { name: "asc" },
      });
      return res.status(200).json({
        success: true,
        userIds: users.map((u) => u.id),
        users: users.map((u) => ({ id: u.id, name: u.name })),
      });
    }

    if (action !== "sync") {
      return res.status(400).json({ message: "Invalid action" });
    }

    const userId = body.userId?.trim();
    if (!userId) {
      return res.status(400).json({ message: "userId required for sync" });
    }

    const result = await executeClickupSyncToDb(
      db,
      {
        dateFrom: "",
        dateTo: "",
        userId,
        spaceId: "all",
        maxPagesPerUser: 30,
        batchUserIndex: body.batchUserIndex,
        batchTotalUsers: body.batchTotalUsers,
      },
      { cronNightly: true, intLogMode: "per-user" },
    );

    return res.status(200).json({ success: true, userId, result });
  } catch (error) {
    console.error("Cron sync failed", error);
    return res.status(500).json({ success: false, error: "Sync failed" });
  }
}
