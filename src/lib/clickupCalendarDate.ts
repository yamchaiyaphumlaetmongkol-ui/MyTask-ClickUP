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
