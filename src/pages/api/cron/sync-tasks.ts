import type { NextApiRequest, NextApiResponse } from "next";
import { executeClickupSyncToDb } from "~/server/lib/clickupTaskDbSync";
import { db } from "~/server/db";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const authHeader = req.headers.authorization;
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const result = await executeClickupSyncToDb(db, {
      dateFrom: "",
      dateTo: "",
      userId: "all",
      spaceId: "all",
      maxPagesPerUser: 10, // Adjust this as needed based on your task volume
    });

    return res.status(200).json({ success: true, result });
  } catch (error) {
    console.error("Cron sync failed", error);
    return res.status(500).json({ success: false, error: "Sync failed" });
  }
}
