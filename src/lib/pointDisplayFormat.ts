/** Inclusive bounds for point value display (UI only). */
export const POINT_DISPLAY_DECIMAL_MIN = 2 as const;
export const POINT_DISPLAY_DECIMAL_MAX = 10 as const;

export function clampPointFractionDigits(n: unknown): number {
  const x = typeof n === "number" ? n : Number(n);
  if (!Number.isInteger(x) || x < POINT_DISPLAY_DECIMAL_MIN || x > POINT_DISPLAY_DECIMAL_MAX) {
    return POINT_DISPLAY_DECIMAL_MIN;
  }
  return x;
}

/** Formats numeric points for tables/cards; does not mutate underlying values. */
export function formatPointsForDisplay(value: number, fractionDigits: number): string {
  const d = clampPointFractionDigits(fractionDigits);
  if (!Number.isFinite(value)) {
    return (0).toLocaleString("en-US", {
      minimumFractionDigits: d,
      maximumFractionDigits: d,
    });
  }
  return value.toLocaleString("en-US", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });
}
