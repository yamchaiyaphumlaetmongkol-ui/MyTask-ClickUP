import assert from "node:assert/strict";
import test from "node:test";

import { mstTaskDueDateRangeFilter } from "./mstTaskDueDateWindow";

test("year=all → no due-date window filter", () => {
  assert.deepEqual(mstTaskDueDateRangeFilter("all", 3), { kind: "none" });
});

test("numeric year + month → range with BKK shift (end after start)", () => {
  const r = mstTaskDueDateRangeFilter(2026, 3);
  assert.equal(r.kind, "range");
  if (r.kind !== "range") return;
  assert.ok(r.end.getTime() > r.start.getTime());
  assert.equal(r.start.toISOString(), "2026-02-28T17:00:00.000Z");
  assert.equal(r.end.toISOString(), "2026-03-31T17:00:00.000Z");
});

test("full year window when month is all", () => {
  const r = mstTaskDueDateRangeFilter(2025, "all");
  assert.equal(r.kind, "range");
  if (r.kind !== "range") return;
  assert.equal(r.start.toISOString(), "2024-12-31T17:00:00.000Z");
  assert.equal(r.end.toISOString(), "2025-12-31T17:00:00.000Z");
});
