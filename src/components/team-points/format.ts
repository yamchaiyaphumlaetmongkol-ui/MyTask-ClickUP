import { formatPointsForDisplay } from "~/lib/pointDisplayFormat";

/** @deprecated Use formatPointsForDisplay from ~/lib/pointDisplayFormat with explicit fraction digits */
export function formatDecimal(value: number, fractionDigits = 2): string {
  return formatPointsForDisplay(value, fractionDigits);
}

export function formatPeriodCell(value: number, fractionDigits: number): string {
  return formatPointsForDisplay(value, fractionDigits);
}
