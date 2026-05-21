/** 1 point (estimate mds / sprint pt) = 8 ชม. — สอดคล้องกับ `computeEstimateMdsFromEstHours` เดิม (mds = hrs / 8) */
export const HOURS_PER_POINT = 8 as const;
export const MS_PER_HOUR = 3_600_000 as const;

export function parsePointInput(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === "") return null;
  const n = Number(trimmed);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

export function pointsToHours(points: number): number {
  return points * HOURS_PER_POINT;
}

export function pointsToTimeEstimateMs(points: number): number {
  return Math.round(pointsToHours(points) * MS_PER_HOUR);
}

/** แปลง ClickUp `time_estimate` (ms) กลับเป็น point สำหรับแสดงในฟอร์ม */
export function timeEstimateMsToPoints(ms: number): number | null {
  if (!Number.isFinite(ms) || ms <= 0) return null;
  const hours = ms / MS_PER_HOUR;
  const points = hours / HOURS_PER_POINT;
  return Number.isFinite(points) ? points : null;
}

/** ชั่วโมงที่แสดงใน Actual hrs จากค่า Sprint Pts */
export function formatHoursFromPointInput(ptsRaw: string): string {
  const p = parsePointInput(ptsRaw);
  if (p == null) return "";
  return formatHoursNumber(pointsToHours(p));
}

export function formatHoursNumber(hours: number): string {
  return Number.isInteger(hours) ? String(hours) : String(Math.round(hours * 1000) / 1000);
}

export function parseHoursInput(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === "") return null;
  const h = Number(trimmed);
  if (!Number.isFinite(h) || h < 0) return null;
  return h;
}

export function hoursToMs(hours: number): number {
  return Math.round(hours * MS_PER_HOUR);
}
