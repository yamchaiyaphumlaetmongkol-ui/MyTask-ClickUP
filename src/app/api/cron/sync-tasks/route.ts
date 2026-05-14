import { NextResponse } from "next/server";
import { ClickupSyncService } from "~/server/services/clickup-sync.service";

/**
 * API Endpoint สำหรับ Cron Job
 * URL: /api/cron/sync-tasks
 * Security: ตรวจสอบ Authorization Header (Bearer Token)
 */
export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");

  // ตรวจสอบ Secret Token จาก Environment Variable
  const cronSecret = process.env.CRON_SECRET;

  if (process.env.NODE_ENV === "production" && !cronSecret) {
    return new NextResponse("Cron not configured (set CRON_SECRET)", {
      status: 503,
    });
  }

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  console.log(">>> [Cron API] Starting scheduled sync...");

  try {
    const result = await ClickupSyncService.runFullSync();

    if (result.success) {
      return NextResponse.json({
        message: "Sync completed successfully",
        details: result,
      });
    } else {
      return NextResponse.json(
        { message: "Sync finished with errors", details: result },
        { status: 207 } // Multi-Status
      );
    }
  } catch (error: any) {
    console.error(">>> [Cron API] Fatal Error:", error);
    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
}
