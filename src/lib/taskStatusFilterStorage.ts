/** คีย์เดียวทั้งแอป — สลับหน้า Team points / Task overview แล้วชุดเลือกเดิม */
export const TASK_STATUS_SELECTION_STORAGE_KEY =
  "ss-my-task:task-status-selection";

export type TaskStatusSelectionStored =
  | { v: 1; kind: "all" }
  | { v: 1; kind: "none" }
  | { v: 1; kind: "subset"; values: string[] };

function isStored(x: unknown): x is TaskStatusSelectionStored {
  if (!x || typeof x !== "object") return false;
  const o = x as Record<string, unknown>;
  if (o.v !== 1) return false;
  if (o.kind === "all" || o.kind === "none") return true;
  if (
    o.kind === "subset" &&
    Array.isArray(o.values) &&
    o.values.every((v) => typeof v === "string")
  ) {
    return true;
  }
  return false;
}

export function readTaskStatusSelection(): TaskStatusSelectionStored | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(TASK_STATUS_SELECTION_STORAGE_KEY);
    if (raw == null) return null;
    const parsed: unknown = JSON.parse(raw);
    return isStored(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function writeTaskStatusSelection(
  stored: TaskStatusSelectionStored,
): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      TASK_STATUS_SELECTION_STORAGE_KEY,
      JSON.stringify(stored),
    );
  } catch {
    /* ignore */
  }
}

export function taskStatusOptionsToSelectionSet(
  options: readonly string[],
  stored: TaskStatusSelectionStored | null,
): Set<string> {
  if (options.length === 0) return new Set();
  if (!stored) return new Set(options);
  if (stored.kind === "all") return new Set(options);
  if (stored.kind === "none") return new Set();
  const next = new Set(stored.values.filter((s) => options.includes(s)));
  if (next.size === 0) return new Set(options);
  return next;
}

export function selectionSetToStored(
  selected: ReadonlySet<string>,
  options: readonly string[],
): TaskStatusSelectionStored | null {
  if (options.length === 0) return null;
  if (selected.size === 0) return { v: 1, kind: "none" };
  if (options.every((s) => selected.has(s))) return { v: 1, kind: "all" };
  return { v: 1, kind: "subset", values: options.filter((s) => selected.has(s)) };
}
