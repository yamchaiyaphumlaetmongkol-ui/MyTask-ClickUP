import { db } from "~/server/db";
import { env } from "~/env";
import {
  executeClickupSyncToDb,
  type ClickupSyncStats,
} from "~/server/lib/clickupTaskDbSync";

export interface SyncResult {
  success: boolean;
  deletedCount: number;
  insertedCount: number;
  updatedCount: number;
  errors: string[];
  stats?: ClickupSyncStats;
}

export class ClickupSyncService {
  /**
   * Cron / scheduler: ใช้ `executeClickupSyncToDb` เดียวกับ Data Viewer
   * MST_INT: ค่าเริ่มต้น `per-user` — ตั้ง `CRON_MST_INT_MODE=aggregate` ถ้าต้องการแถวเดียว
   */
  static async runFullSync(): Promise<SyncResult> {
    const result: SyncResult = {
      success: false,
      deletedCount: 0,
      insertedCount: 0,
      updatedCount: 0,
      errors: [],
    };

    const intLogMode =
      env.CRON_MST_INT_MODE === "aggregate" ? "aggregate" : "per-user";

    try {
      const payload = await executeClickupSyncToDb(
        db,
        {
          dateFrom: "",
          dateTo: "",
          userId: "all",
          spaceId: "all",
          maxPagesPerUser: 50,
        },
        { intLogMode },
      );

      if (payload.kind === "skipped") {
        result.errors.push(payload.message);
        return result;
      }
      if (payload.kind === "error") {
        result.errors.push(`${payload.status}: ${payload.body}`);
        return result;
      }

      result.success = true;
      result.deletedCount = payload.deletedTasks;
      result.insertedCount = payload.stats.insertedCount;
      result.updatedCount = payload.stats.updatedCount;
      result.stats = payload.stats;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      console.error("[SyncService] Critical Error:", error);
      result.errors.push(message);
    }

    return result;
  }
}
