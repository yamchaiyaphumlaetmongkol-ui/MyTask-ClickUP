/**
 * Calendar window for MST_TASK due-date filtering (Task overview, Team points).
 * Matches existing BKK convention: UTC instants shifted by -7h from calendar month boundaries.
 */
export type MstTaskDueDateFilter =
  | { kind: "none" }
  | { kind: "range"; start: Date; end: Date };

export function mstTaskDueDateRangeFilter(
  year: number | "all",
  month: number | "all",
): MstTaskDueDateFilter {
  if (year === "all") return { kind: "none" };

  let start = new Date(Date.UTC(year, 0, 1, 0, 0, 0, 0));
  let end = new Date(Date.UTC(year + 1, 0, 1, 0, 0, 0, 0));
  if (month !== "all") {
    start = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0, 0));
    end = new Date(Date.UTC(year, month, 1, 0, 0, 0, 0));
  }
  start.setUTCHours(start.getUTCHours() - 7);
  end.setUTCHours(end.getUTCHours() - 7);
  return { kind: "range", start, end };
}
