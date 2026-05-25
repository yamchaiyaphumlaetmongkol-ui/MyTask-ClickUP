export type ClickupSyncProgressPhase =
  | "scope"
  | "delete"
  | "fetch"
  | "save"
  | "done"
  | "error";

export type ClickupSyncProgressStatus = "running" | "done" | "error";

import type { ClickupSyncToDbPayload } from "~/server/lib/clickupTaskDbSync";

export type ClickupSyncProgressState = {
  syncRunId: string;
  status: ClickupSyncProgressStatus;
  phase: ClickupSyncProgressPhase;
  message: string;
  percent: number;
  currentUserIndex: number;
  totalUsers: number;
  currentUserName: string | null;
  currentChunkIndex: number;
  totalChunks: number;
  tasksSaved: number;
  deletedTasks: number;
  startedAt: number;
  updatedAt: number;
  /** ผลลัพธ์สุดท้ายหลัง sync จบ (ใช้เมื่อ poll แทนรอ mutation นาน) */
  finalResult?: ClickupSyncToDbPayload;
};

const TTL_MS = 10 * 60 * 1000;
const store = new Map<string, ClickupSyncProgressState>();

function pruneExpired(): void {
  const now = Date.now();
  for (const [id, state] of store) {
    if (now - state.updatedAt > TTL_MS) {
      store.delete(id);
    }
  }
}

function defaultState(syncRunId: string): ClickupSyncProgressState {
  const now = Date.now();
  return {
    syncRunId,
    status: "running",
    phase: "scope",
    message: "เริ่ม sync…",
    percent: 0,
    currentUserIndex: 0,
    totalUsers: 0,
    currentUserName: null,
    currentChunkIndex: 0,
    totalChunks: 0,
    tasksSaved: 0,
    deletedTasks: 0,
    startedAt: now,
    updatedAt: now,
  };
}

export function initSyncProgress(syncRunId: string, totalUsers: number): void {
  pruneExpired();
  const now = Date.now();
  store.set(syncRunId, {
    ...defaultState(syncRunId),
    totalUsers,
    message: "โหลดขอบเขต user/space จาก DB…",
    phase: "scope",
    percent: 2,
    updatedAt: now,
  });
}

export function setSyncProgress(
  syncRunId: string,
  partial: Partial<Omit<ClickupSyncProgressState, "syncRunId" | "startedAt">> & {
    syncRunId?: never;
  },
): void {
  const prev = store.get(syncRunId) ?? defaultState(syncRunId);
  store.set(syncRunId, {
    ...prev,
    ...partial,
    syncRunId,
    updatedAt: Date.now(),
  });
}

export function getSyncProgress(
  syncRunId: string,
): ClickupSyncProgressState | null {
  pruneExpired();
  return store.get(syncRunId) ?? null;
}

export function clearSyncProgress(syncRunId: string): void {
  store.delete(syncRunId);
}

/** scope 5% + delete 10% + per-user band 85% */
export function computeSyncPercent(args: {
  totalUsers: number;
  userIndex: number;
  phase: ClickupSyncProgressPhase;
  chunkIndex?: number;
  totalChunks?: number;
}): number {
  const { totalUsers, userIndex, phase, chunkIndex = 0, totalChunks = 1 } = args;
  const userBand = totalUsers > 0 ? 85 / totalUsers : 85;
  const base = 15 + userIndex * userBand;

  switch (phase) {
    case "scope":
      return 5;
    case "delete":
      return 15;
    case "fetch":
      return Math.min(99, Math.round(base + userBand * 0.35));
    case "save": {
      const chunkFrac =
        totalChunks > 0 ? (chunkIndex + 1) / totalChunks : 1;
      return Math.min(
        99,
        Math.round(base + userBand * (0.35 + 0.65 * chunkFrac)),
      );
    }
    case "done":
      return 100;
    case "error":
      return 0;
    default:
      return Math.round(base);
  }
}
