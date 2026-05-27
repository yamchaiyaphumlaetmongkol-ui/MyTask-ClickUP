/**
 * ClickUp date-only fields (start_date / due_date with *_time: false) use
 * calendar days in Asia/Bangkok (UTC+7, no DST). Use these helpers on both
 * client and server so load/save round-trips match ClickUp regardless of host TZ.
 */

export const BANGKOK_OFFSET_MS = 7 * 60 * 60 * 1000;

export function parseCalendarYmd(raw: string): { y: number; m: number; d: number } | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (!Number.isFinite(y) || !Number.isFinite(mo) || !Number.isFinite(d)) return null;
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return { y, m: mo, d };
}

/** UTC epoch ms → YYYY-MM-DD on the Bangkok calendar */
export function bkkYmdFromUtcMs(ms: number): string {
  const t = ms + BANGKOK_OFFSET_MS;
  const d = new Date(t);
  const y = d.getUTCFullYear();
  const month = d.getUTCMonth() + 1;
  const day = d.getUTCDate();
  return `${y}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/** YYYY-MM-DD on the Bangkok calendar → UTC epoch ms at 00:00:00 Bangkok */
export function bkkUtcMsFromYmd(ymd: string): number | null {
  const parsed = parseCalendarYmd(ymd);
  if (!parsed) return null;
  return Date.UTC(parsed.y, parsed.m - 1, parsed.d, 0, 0, 0, 0) - BANGKOK_OFFSET_MS;
}

/** สิ้นวัน 23:59:59.999 ตามปฏิทิน Bangkok → UTC epoch ms */
export function bkkEndOfCalendarDayUtcMs(y: number, month1: number, day: number): number {
  return Date.UTC(y, month1 - 1, day, 23, 59, 59, 999) - BANGKOK_OFFSET_MS;
}

/** จำนวนวันในเดือนปฏิทิน (ไม่ขึ้นกับ TZ ของ host) */
export function calendarDaysInMonth(year: number, month1: number): number {
  return new Date(Date.UTC(year, month1, 0)).getUTCDate();
}

/** UTC epoch ms → ส่วนประกอบปฏิทิน Bangkok */
export function bkkCalendarPartsFromUtcMs(ms: number): { y: number; m: number; d: number } {
  const parsed = parseCalendarYmd(bkkYmdFromUtcMs(ms));
  if (!parsed) {
    throw new Error("invalid epoch ms for calendar parts");
  }
  return parsed;
}

/** ช่วง due date สำหรับ sync ย้อนหลัง N วันปฏิทิน Bangkok ถึงวันนี้ (สิ้นวัน) */
export function bkkRollingDueDateRangeUtcMs(
  lookbackCalendarDays: number,
  nowMs = Date.now(),
): { startMs: number; endMs: number } {
  const today = bkkCalendarPartsFromUtcMs(nowMs);
  const endMs = bkkEndOfCalendarDayUtcMs(today.y, today.m, today.d);
  const anchor = new Date(Date.UTC(today.y, today.m - 1, today.d));
  anchor.setUTCDate(anchor.getUTCDate() - (lookbackCalendarDays - 1));
  const startMs =
    Date.UTC(
      anchor.getUTCFullYear(),
      anchor.getUTCMonth(),
      anchor.getUTCDate(),
      0,
      0,
      0,
      0,
    ) - BANGKOK_OFFSET_MS;
  return { startMs, endMs };
}

export function bkkMonthRangeUtcMs(
  year: number,
  month1: number,
): { startMs: number; endMs: number; daysInMonth: number } {
  const daysInMonth = calendarDaysInMonth(year, month1);
  const ymd = `${year}-${String(month1).padStart(2, "0")}-01`;
  const startMs = bkkUtcMsFromYmd(ymd);
  if (startMs == null) {
    throw new Error(`invalid month range: ${year}-${month1}`);
  }
  const endMs = bkkEndOfCalendarDayUtcMs(year, month1, daysInMonth);
  return { startMs, endMs, daysInMonth };
}
