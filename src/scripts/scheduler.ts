import cron from "node-cron";
import { ClickupSyncService } from "../server/services/clickup-sync.service";

console.log(">>> [Scheduler] ClickUp Sync Scheduler (Production Version) Started.");
console.log(">>> [Config] Schedule: 00:00 Every Day");

/**
 * 1. Cron Job: ตั้งเวลาการทำงาน
 * 
 * ตัวอย่างการตั้งเวลา:
 * - ทุกเที่ยงคืน: "0 0 * * *"
 * - เวลา 10:50: "50 10 * * *"
 * - เวลา 11:00: "0 11 * * *"
 * - ทุกๆ 1 นาที (สำหรับทดสอบ): "* * * * *"
 */
const SCHEDULE_TIME = "0 0 * * *"; // <--- แก้ไขเวลาที่นี่

cron.schedule(SCHEDULE_TIME, async () => {
  const now = new Date().toLocaleString("th-TH", { timeZone: "Asia/Bangkok" });
  console.log(`>>> [${now}] Starting Daily Sync...`);

  try {
    const result = await ClickupSyncService.runFullSync();
    if (result.success) {
      console.log(
        `>>> [Success] Sync completed: ${result.insertedCount} inserted, ${result.updatedCount} updated (deleted ${result.deletedCount} in scope first).`,
      );
      if (result.stats) {
        console.log(">>> [Stats]", JSON.stringify(result.stats));
      }
    } else {
      console.warn(`>>> [Partial Success] Synced with errors:`, result.errors);
    }
  } catch (error) {
    console.error(">>> [Fatal Error] Scheduler crashed:", error);
  }
}, {
  timezone: "Asia/Bangkok"
});

/**
 * (Optional) รันทันทีเมื่อ Start สำหรับ Debugging ใน Dev environment
 */
if (process.env.NODE_ENV !== "production") {
  console.log(">>> [Dev] Running initial sync for verification...");
  ClickupSyncService.runFullSync().then(res => {
    console.log(">>> [Dev] Initial sync completed.", res.success ? "Success" : "Failed");
  });
}
