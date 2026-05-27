import { Buffer } from "node:buffer";

import {
  bkkRollingDueDateRangeUtcMs,
  bkkYmdFromUtcMs,
} from "~/lib/clickupCalendarDate";
import {
  extractTeamName,
  mapClickupTeamPayloadToMembers,
} from "~/server/api/lib/clickupMembers";
import { mapClickupSpacesPayload } from "~/server/api/lib/clickupSpaces";
import { env } from "~/env";
import {
  computeSyncPercent,
  initSyncProgress,
  setSyncProgress,
} from "~/server/lib/clickupSyncProgress";
import { runWithConcurrency } from "~/server/api/lib/runWithConcurrency";
import type { Prisma, PrismaClient } from "@prisma/client";

const CLICKUP_API = "https://api.clickup.com/api/v2";

/** แปลง body จาก ClickUp — ถ้าเป็น HTML คืนข้อความที่อ่านง่าย (ไม่ throw) */
export function parseClickupJsonText(
  text: string,
  status: number,
): { ok: true; data: unknown } | { ok: false; status: number; body: string } {
  const head = text.trimStart().slice(0, 48).toUpperCase();
  if (
    head.startsWith("<!DOCTYPE") ||
    head.startsWith("<HTML") ||
    head.startsWith("<")
  ) {
    return {
      ok: false,
      status,
      body:
        "ClickUp API ตอบเป็น HTML แทน JSON — ตรวจ CLICKUP_API_TOKEN / CLICKUP_TEAM_ID ใน env ของ server (Netlify) และว่า server ออกเน็ตถึง api.clickup.com ได้",
    };
  }
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return {
      ok: false,
      status,
      body: text.length > 800 ? `${text.slice(0, 800)}…` : text,
    };
  }
}

/** ดึงงานย้อนหลัง N วันเมื่อไม่ระบุ dateFrom / dateTo — อิง due date (ClickUp API + ลบใน DB) */
export const CLICKUP_SYNC_DEFAULT_LOOKBACK_DAYS = 190;

/** จำกัด space_ids[] ต่อคำขอเพื่อลดความเสี่ยง URL ยาวเกิน */
export const CLICKUP_SPACE_IDS_CHUNK = 25;

/** จำนวน task ต่อ Prisma transaction ตอนบันทึกลง DB */
export const CLICKUP_SYNC_DB_CHUNK_SIZE = 50;

/** ClickUp ใช้ due_date_gt / due_date_lt แบบ strict — ขยาย query ±1 วันแล้วกรองฝั่งแอปด้วย dueDateStartMs/dueDateEndMs */
export const CLICKUP_TASK_DUE_DATE_GT_LT_PAD_MS = 24 * 60 * 60 * 1000;

/** ช่วง sync จาก date input = วันที่ปฏิทินไทย (Asia/Bangkok ไม่มี DST) */
const BANGKOK_OFFSET_MS = 7 * 60 * 60 * 1000;

function parseCalendarYmd(raw: string): { y: number; m: number; d: number } | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(raw.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (!Number.isFinite(y) || !Number.isFinite(mo) || !Number.isFinite(d)) return null;
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return { y, m: mo, d };
}

/** เริ่มวัน 00:00:00 ตามปฏิทิน Bangkok → epoch UTC ms */
function bkkStartOfCalendarDayUtcMs(y: number, month1: number, day: number): number {
  return Date.UTC(y, month1 - 1, day, 0, 0, 0, 0) - BANGKOK_OFFSET_MS;
}

/** สิ้นวัน 23:59:59.999 ตามปฏิทิน Bangkok → epoch UTC ms */
function bkkEndOfCalendarDayUtcMs(y: number, month1: number, day: number): number {
  return Date.UTC(y, month1 - 1, day, 23, 59, 59, 999) - BANGKOK_OFFSET_MS;
}

export type ClickupSyncStats = {
  syncRunId: string;
  scopedUserCount: number;
  scopedSpaceCount: number;
  effectiveMemberCount: number;
  effectiveSpaceCount: number;
  rawFromApi: number;
  dedupeDropped: number;
  /** งานที่ตัดออกเพราะไม่มี due date หรือ due date นอกช่วงที่เลือก */
  dueDateFiltered: number;
  spaceFiltered: number;
  assigneeMismatchFiltered: number;
  /** รวม dueDateFiltered + spaceFiltered + assigneeMismatchFiltered */
  scopeFiltered: number;
  finalUpserts: number;
  mstIntRowsCreated: number;
  // เพิ่มฟิลด์ใหม่ตามต้องการ
  clickupTaskCount: number;
  duplicateCount: number;
  validatedCount: number;
  insertedCount: number;
  updatedCount: number;
  skippedCount: number;
};

function emptySyncStats(syncRunId: string): ClickupSyncStats {
  return {
    syncRunId,
    scopedUserCount: 0,
    scopedSpaceCount: 0,
    effectiveMemberCount: 0,
    effectiveSpaceCount: 0,
    rawFromApi: 0,
    dedupeDropped: 0,
    dueDateFiltered: 0,
    spaceFiltered: 0,
    assigneeMismatchFiltered: 0,
    scopeFiltered: 0,
    finalUpserts: 0,
    mstIntRowsCreated: 0,
    clickupTaskCount: 0,
    duplicateCount: 0,
    validatedCount: 0,
    insertedCount: 0,
    updatedCount: 0,
    skippedCount: 0,
  };
}

function chunkStringIds(ids: string[], chunkSize: number): string[][] {
  if (ids.length === 0) return [];
  const out: string[][] = [];
  for (let i = 0; i < ids.length; i += chunkSize) {
    out.push(ids.slice(i, i + chunkSize));
  }
  return out;
}

function chunkArray<T>(items: T[], chunkSize: number): T[][] {
  if (items.length === 0) return [];
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += chunkSize) {
    out.push(items.slice(i, i + chunkSize));
  }
  return out;
}

export type ValidatedClickupTask = {
  id: string;
  taskName: string;
  assignee?: string;
  assigneeId?: string;
  spaceId?: string;
  spaceName?: string | null;
  startDate?: Date;
  dueDate?: Date;
  priority?: string;
  status?: string;
  actualPoint: number;
  estimatePoint: number;
  timeTrackedMs: number;
  url?: string | null;
  assigneeRows: Array<{ id: string; name: string }>;
};

export type PersistValidatedTasksResult = {
  inserted: number;
  updated: number;
};

export type PersistValidatedTasksOptions = {
  onChunkProgress?: (info: {
    chunkIndex: number;
    totalChunks: number;
  }) => void;
};

/** บันทึก tasks แบบ chunk — batch assignee delete/create ต่อ chunk */
export async function persistValidatedTasks(
  db: PrismaClient,
  validatedTasks: ValidatedClickupTask[],
  existingIds: Set<string>,
  opts?: PersistValidatedTasksOptions,
): Promise<PersistValidatedTasksResult> {
  if (validatedTasks.length === 0) {
    return { inserted: 0, updated: 0 };
  }

  const chunks = chunkArray(validatedTasks, CLICKUP_SYNC_DB_CHUNK_SIZE);
  let inserted = 0;
  let updated = 0;

  for (let ci = 0; ci < chunks.length; ci += 1) {
    const chunk = chunks[ci]!;
    opts?.onChunkProgress?.({
      chunkIndex: ci + 1,
      totalChunks: chunks.length,
    });

    const uniqueSpaces = new Map<string, string>();
    for (const t of chunk) {
      if (t.spaceId && t.spaceName) {
        uniqueSpaces.set(t.spaceId, t.spaceName);
      }
    }

    await db.$transaction(
      async (tx) => {
        for (const [spaceId, spaceName] of uniqueSpaces) {
          await tx.mstSpace.upsert({
            where: { id: spaceId },
            create: {
              id: spaceId,
              name: spaceName,
              status: "Active",
            },
            update: { name: spaceName },
          });
        }

        for (const task of chunk) {
          const { spaceName: _sn, assigneeRows: _ar, ...taskData } = task;
          await tx.mstTask.upsert({
            where: { id: taskData.id },
            create: taskData,
            update: taskData,
          });
        }

        const taskIds = chunk.map((t) => t.id);
        await tx.mstTaskAssignee.deleteMany({
          where: { taskId: { in: taskIds } },
        });

        const assigneeData: Prisma.MstTaskAssigneeCreateManyInput[] = [];
        for (const task of chunk) {
          const sn = task.spaceName ?? null;
          for (const r of task.assigneeRows) {
            assigneeData.push({
              id: crypto.randomUUID(),
              taskId: task.id,
              assigneeId: r.id,
              assigneeName: r.name,
              spaceId: task.spaceId ?? null,
              spaceName: sn,
            });
          }
        }

        if (assigneeData.length > 0) {
          await tx.mstTaskAssignee.createMany({
            data: assigneeData,
            skipDuplicates: true,
          });
        }
      },
      { timeout: 30_000, maxWait: 10_000 },
    );

    for (const task of chunk) {
      if (existingIds.has(task.id)) {
        updated += 1;
      } else {
        inserted += 1;
      }
    }
  }

  return { inserted, updated };
}

/** แปลง JSON งานเดียวจาก ClickUp → รูปแบบบันทึก MST (ไม่กรอง assignee/due range) */
export function clickupTaskRecordToValidated(
  task: Record<string, unknown>,
): ValidatedClickupTask | null {
  const id = task.id != null ? String(task.id) : "";
  if (!id) return null;

  const spaceObj =
    task.space && typeof task.space === "object"
      ? (task.space as Record<string, unknown>)
      : null;
  const spaceId = spaceObj?.id != null ? String(spaceObj.id) : null;
  const spaceName =
    spaceObj && typeof spaceObj.name === "string" ? spaceObj.name : null;
  const taskName =
    typeof task.name === "string" && task.name.trim() ? task.name.trim() : "Untitled";
  const assigneeRows = extractClickupAssigneeRows(task);
  const primary = assigneeRows[0];

  return {
    id,
    taskName,
    assignee: primary?.name,
    assigneeId: primary?.id,
    spaceId: spaceId ?? undefined,
    spaceName,
    startDate: pickStartDate(task) ?? undefined,
    dueDate: pickDueDate(task) ?? undefined,
    priority: pickPriority(task) ?? undefined,
    status: pickClickupTaskStatus(task) ?? undefined,
    actualPoint: extractActualPoint(task),
    estimatePoint: extractEstimatePoint(task),
    timeTrackedMs: Math.trunc(toNum(task.time_spent)),
    url: typeof task.url === "string" ? task.url : null,
    assigneeRows,
  };
}

export type SyncClickupTasksByIdsResult =
  | { kind: "ok"; synced: number; failedTaskIds: string[] }
  | { kind: "skipped"; message: string };

/** ดึงเฉพาะ task id ที่ระบุจาก ClickUp แล้ว upsert MST — เร็วกว่า sync ทั้ง space */
export async function syncClickupTasksByIdsToDb(
  db: PrismaClient,
  taskIds: readonly string[],
): Promise<SyncClickupTasksByIdsResult> {
  const token = env.CLICKUP_API_TOKEN;
  if (!token?.trim()) {
    return { kind: "skipped", message: "ตั้งค่า CLICKUP_API_TOKEN ใน .env ก่อน" };
  }

  const ids = [...new Set(taskIds.map((id) => id.trim()).filter(Boolean))].slice(0, 20);
  if (ids.length === 0) {
    return { kind: "ok", synced: 0, failedTaskIds: [] };
  }

  const validated: ValidatedClickupTask[] = [];
  const failedTaskIds: string[] = [];

  await runWithConcurrency(ids, 4, async (taskId) => {
    const r = await fetchClickupTaskJson(taskId);
    if (!r.ok) {
      failedTaskIds.push(taskId);
      return;
    }
    const root =
      r.data && typeof r.data === "object"
        ? (r.data as Record<string, unknown>)
        : null;
    if (!root) {
      failedTaskIds.push(taskId);
      return;
    }
    const row = clickupTaskRecordToValidated(root);
    if (!row) {
      failedTaskIds.push(taskId);
      return;
    }
    validated.push(row);
  });

  if (validated.length === 0) {
    return { kind: "ok", synced: 0, failedTaskIds };
  }

  const existing = await db.mstTask.findMany({
    where: { id: { in: validated.map((t) => t.id) } },
    select: { id: true },
  });
  const existingIds = new Set(existing.map((e) => e.id));
  await persistValidatedTasks(db, validated, existingIds);

  return { kind: "ok", synced: validated.length, failedTaskIds };
}

function clickupTasksResponseIsLastPage(data: unknown): boolean {
  if (!data || typeof data !== "object") return true;
  const lastPage = (data as { last_page?: unknown }).last_page;
  return typeof lastPage === "boolean" ? lastPage : false;
}

/** งานใน MST ที่อยู่ในช่วง sync ของ user (assignee + space + due date) */
export function buildMstTaskSyncScopeWhereForUser(
  userId: string,
  spaceIds: string[],
  dueDateStartMs?: number,
  dueDateEndMs?: number,
): Prisma.MstTaskWhereInput {
  const where: Prisma.MstTaskWhereInput = {
    assignees: { some: { assigneeId: userId } },
  };
  if (spaceIds.length > 0) {
    where.spaceId = { in: spaceIds };
  }
  if (dueDateStartMs !== undefined || dueDateEndMs !== undefined) {
    where.dueDate = {};
    if (dueDateStartMs !== undefined) {
      where.dueDate.gte = new Date(dueDateStartMs);
    }
    if (dueDateEndMs !== undefined) {
      where.dueDate.lte = new Date(dueDateEndMs);
    }
  }
  return where;
}

/** เงื่อนไขลบงานใน DB ที่ไม่อยู่ในชุด sync ล่าสุดของ user นี้ */
export function buildOrphanDeleteWhereForUser(
  userId: string,
  syncedTaskIds: string[],
  spaceIdsForDelete: string[],
  dueDateStartMs?: number,
  dueDateEndMs?: number,
): Prisma.MstTaskWhereInput {
  const where = buildMstTaskSyncScopeWhereForUser(
    userId,
    spaceIdsForDelete,
    dueDateStartMs,
    dueDateEndMs,
  );
  if (syncedTaskIds.length > 0) {
    where.id = { notIn: syncedTaskIds };
  }
  return where;
}

/** fingerprint สำหรับเทียบว่าข้อมูล task เปลี่ยนหรือไม่ — ข้าม upsert ถ้าเหมือนเดิม */
export function validatedTaskFingerprint(task: ValidatedClickupTask): string {
  const assigneeKey = task.assigneeRows
    .map((r) => `${r.id}:${r.name}`)
    .sort()
    .join("|");
  return JSON.stringify({
    taskName: task.taskName,
    assigneeId: task.assigneeId ?? null,
    spaceId: task.spaceId ?? null,
    startDate: task.startDate?.getTime() ?? null,
    dueDate: task.dueDate?.getTime() ?? null,
    priority: task.priority ?? null,
    status: task.status ?? null,
    actualPoint: task.actualPoint,
    estimatePoint: task.estimatePoint,
    timeTrackedMs: task.timeTrackedMs,
    url: task.url ?? null,
    assignees: assigneeKey,
  });
}

export type TaskSyncPartition = {
  toInsert: ValidatedClickupTask[];
  toUpdate: ValidatedClickupTask[];
  unchangedCount: number;
};

/** เทียบ API กับ MST ในช่วง — insert เฉพาะใหม่, update เฉพาะที่เปลี่ยน */
export function partitionTasksForSync(
  apiTasks: ValidatedClickupTask[],
  dbFingerprints: Map<string, string>,
): TaskSyncPartition {
  const toInsert: ValidatedClickupTask[] = [];
  const toUpdate: ValidatedClickupTask[] = [];
  let unchangedCount = 0;

  for (const task of apiTasks) {
    const fp = validatedTaskFingerprint(task);
    const prev = dbFingerprints.get(task.id);
    if (prev === undefined) {
      toInsert.push(task);
    } else if (prev === fp) {
      unchangedCount += 1;
    } else {
      toUpdate.push(task);
    }
  }

  return { toInsert, toUpdate, unchangedCount };
}

/** โหลด task id + fingerprint ใน MST ตามช่วง sync ของ user */
export async function loadMstTaskFingerprintsInSyncScope(
  db: PrismaClient,
  userId: string,
  spaceIds: string[],
  dueDateStartMs?: number,
  dueDateEndMs?: number,
): Promise<Map<string, string>> {
  if (spaceIds.length === 0) return new Map();

  const rows = await db.mstTask.findMany({
    where: buildMstTaskSyncScopeWhereForUser(
      userId,
      spaceIds,
      dueDateStartMs,
      dueDateEndMs,
    ),
    select: {
      id: true,
      taskName: true,
      assigneeId: true,
      spaceId: true,
      startDate: true,
      dueDate: true,
      priority: true,
      status: true,
      actualPoint: true,
      estimatePoint: true,
      timeTrackedMs: true,
      url: true,
      assignees: { select: { assigneeId: true, assigneeName: true } },
    },
  });

  const out = new Map<string, string>();
  for (const row of rows) {
    const assigneeRows = row.assignees.map((a) => ({
      id: a.assigneeId,
      name: a.assigneeName ?? a.assigneeId,
    }));
    out.set(
      row.id,
      validatedTaskFingerprint({
        id: row.id,
        taskName: row.taskName,
        assigneeId: row.assigneeId ?? undefined,
        spaceId: row.spaceId ?? undefined,
        startDate: row.startDate ?? undefined,
        dueDate: row.dueDate ?? undefined,
        priority: row.priority ?? undefined,
        status: row.status ?? undefined,
        actualPoint: row.actualPoint,
        estimatePoint: row.estimatePoint,
        timeTrackedMs: row.timeTrackedMs,
        url: row.url,
        assigneeRows,
      }),
    );
  }
  return out;
}

const MST_TASK_DELETE_ID_CHUNK = 500;

/** ลบ task ตาม id (chunk) — ใช้หลังเทียบ DB กับ API แล้ว */
export async function deleteMstTasksByIds(
  db: PrismaClient,
  taskIds: string[],
): Promise<number> {
  if (taskIds.length === 0) return 0;
  let total = 0;
  for (const chunk of chunkArray(taskIds, MST_TASK_DELETE_ID_CHUNK)) {
    const del = await db.mstTask.deleteMany({
      where: { id: { in: chunk } },
    });
    total += del.count;
  }
  return total;
}

export type ValidateClickupRowsForUserResult = {
  validatedTasks: ValidatedClickupTask[];
  duplicateCount: number;
  dueDateFiltered: number;
  spaceFiltered: number;
  assigneeMismatchFiltered: number;
};

/** dedupe + กรอง assignee / due / space แล้วแปลงเป็น ValidatedClickupTask */
export function validateClickupRowsForUser(opts: {
  rows: Record<string, unknown>[];
  userId: string;
  scopedSpaceIds: Set<string>;
  dueDateStartMs?: number;
  dueDateEndMs?: number;
}): ValidateClickupRowsForUserResult {
  const unique = new Map<string, Record<string, unknown>>();
  for (const t of opts.rows) {
    const id = t.id != null ? String(t.id) : "";
    if (id) unique.set(id, t);
  }
  const duplicateCount = Math.max(0, opts.rows.length - unique.size);

  const validatedTasks: ValidatedClickupTask[] = [];
  let dueDateFiltered = 0;
  let spaceFiltered = 0;
  let assigneeMismatchFiltered = 0;

  for (const t of unique.values()) {
    if (!taskPayloadHasAssignee(t, opts.userId)) {
      assigneeMismatchFiltered += 1;
      continue;
    }

    const taskDueMs = pickDueDate(t)?.getTime();
    if (opts.dueDateStartMs !== undefined || opts.dueDateEndMs !== undefined) {
      if (taskDueMs == null) {
        dueDateFiltered += 1;
        continue;
      }
      if (
        (opts.dueDateStartMs !== undefined && taskDueMs < opts.dueDateStartMs) ||
        (opts.dueDateEndMs !== undefined && taskDueMs > opts.dueDateEndMs)
      ) {
        dueDateFiltered += 1;
        continue;
      }
    }

    const spaceObj =
      t.space && typeof t.space === "object"
        ? (t.space as Record<string, unknown>)
        : null;
    const spaceId =
      spaceObj && spaceObj.id != null ? String(spaceObj.id) : null;
    if (
      opts.scopedSpaceIds.size > 0 &&
      (!spaceId || !opts.scopedSpaceIds.has(spaceId))
    ) {
      spaceFiltered += 1;
      continue;
    }

    const row = clickupTaskRecordToValidated(t);
    if (row) validatedTasks.push(row);
  }

  return {
    validatedTasks,
    duplicateCount,
    dueDateFiltered,
    spaceFiltered,
    assigneeMismatchFiltered,
  };
}

export async function deleteOrphanMstTasksForUser(
  db: PrismaClient,
  userId: string,
  syncedTaskIds: string[],
  spaceIdsForDelete: string[],
  dueDateStartMs?: number,
  dueDateEndMs?: number,
): Promise<number> {
  if (spaceIdsForDelete.length === 0) return 0;
  const del = await db.mstTask.deleteMany({
    where: buildOrphanDeleteWhereForUser(
      userId,
      syncedTaskIds,
      spaceIdsForDelete,
      dueDateStartMs,
      dueDateEndMs,
    ),
  });
  return del.count;
}

export type FetchUserClickupTasksResult =
  | { ok: true; rows: Record<string, unknown>[]; truncated: boolean }
  | { ok: false; skipped?: string; status?: number; body?: string };

/** ดึง task จาก ClickUp จนหมดหน้า (ใช้ last_page) ภายใน safety cap ต่อ space chunk */
export async function fetchAllClickupTasksForUser(opts: {
  assigneeId: string;
  spaceChunks: string[][];
  dueDateStartMs?: number;
  dueDateEndMs?: number;
  maxPagesPerChunk: number;
}): Promise<FetchUserClickupTasksResult> {
  const allRows: Record<string, unknown>[] = [];
  let truncated = false;

  const dueStart =
    opts.dueDateStartMs !== undefined
      ? opts.dueDateStartMs - CLICKUP_TASK_DUE_DATE_GT_LT_PAD_MS
      : undefined;
  const dueEnd =
    opts.dueDateEndMs !== undefined
      ? opts.dueDateEndMs + CLICKUP_TASK_DUE_DATE_GT_LT_PAD_MS
      : undefined;

  for (const spaceIdChunk of opts.spaceChunks) {
    let page = 0;
    let chunkDone = false;
    while (!chunkDone) {
      if (page >= opts.maxPagesPerChunk) {
        truncated = true;
        chunkDone = true;
        break;
      }

      const r = await fetchClickupTeamTasksJson({
        assigneeId: opts.assigneeId,
        spaceIds: spaceIdChunk,
        dueDateStart: dueStart,
        dueDateEnd: dueEnd,
        page,
      });

      if (!r.ok) {
        return {
          ok: false,
          skipped: r.skipped,
          status: r.status,
          body: r.body,
        };
      }

      const data = r.data;
      if (!data || typeof data !== "object") {
        chunkDone = true;
        break;
      }

      const tasks = (data as { tasks?: unknown }).tasks;
      if (!Array.isArray(tasks) || tasks.length === 0) {
        chunkDone = true;
        break;
      }

      for (const t of tasks) {
        if (t && typeof t === "object") {
          allRows.push(t as Record<string, unknown>);
        }
      }

      if (clickupTasksResponseIsLastPage(data)) {
        chunkDone = true;
        break;
      }

      page += 1;
    }
  }

  return { ok: true, rows: allRows, truncated };
}

export type ClickupSyncToDbPayload =
  | {
      kind: "ok";
      teamName: string;
      synced: {
        users: number;
        spaces: number;
        tasks: number;
        logs: number;
      };
      filters: {
        dateFrom: string;
        dateTo: string;
      };
      deletedTasks: number;
      stats: ClickupSyncStats;
    }
  | { kind: "skipped"; message: string }
  | { kind: "error"; status: number; body: string };

export type ClickupSyncIntLogMode = "per-user" | "aggregate";

export type ExecuteClickupSyncToDbOptions = {
  intLogMode?: ClickupSyncIntLogMode;
  /** Client-provided id for in-memory progress polling */
  progressRunId?: string;
  /** client แบ่ง sync หลาย request (ลด Netlify timeout ~30s) */
  batchUserIndex?: number;
  batchTotalUsers?: number;
  /** บันทึก MST_INT.note ให้ระบุว่ามาจาก nightly cron (02:00 ไทย) */
  cronNightly?: boolean;
};

/** ข้อความสั้นๆ ใน Data Viewer → MST_INT */
function formatMstIntSyncNote(opts: {
  cronNightly: boolean;
  fromClickUp: number;
  inserted: number;
  updated: number;
  unchanged: number;
  filteredOut: number;
}): string {
  const head = opts.cronNightly ? "โหลดอัตโนมัติ 02:00 น." : "โหลดงาน (กด Load Task)";
  const saved = opts.inserted + opts.updated;

  if (saved > 0) {
    return `${head} · บันทึก ${saved} งาน (ใหม่ ${opts.inserted} · แก้ ${opts.updated}) · ClickUp ${opts.fromClickUp} งาน`;
  }

  if (opts.fromClickUp === 0) {
    return `${head} · ไม่พบงานใน ClickUp ช่วงที่เลือก`;
  }

  if (opts.unchanged > 0) {
    return `${head} · สำเร็จ — ข้อมูลตรง ClickUp แล้ว ${opts.unchanged} งาน (ไม่ต้องแก้ DB)`;
  }

  if (opts.filteredOut > 0) {
    return `${head} · ClickUp ${opts.fromClickUp} งาน · ไม่เข้าเงื่อนไข ${opts.filteredOut} งาน`;
  }

  return `${head} · เสร็จแล้ว · ClickUp ${opts.fromClickUp} งาน`;
}

export async function fetchClickupTeamJson(): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  const teamId = env.CLICKUP_TEAM_ID;
  if (!token?.trim() || !teamId?.trim()) {
    return {
      ok: false,
      skipped:
        "ตั้งค่า CLICKUP_API_TOKEN และ CLICKUP_TEAM_ID ใน .env ก่อนเรียก API",
    };
  }

  const res = await fetch(`${CLICKUP_API}/team/${encodeURIComponent(teamId)}`, {
    method: "GET",
    headers: {
      Authorization: token.trim(),
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  const text = await res.text();
  if (!res.ok) {
    return { ok: false, status: res.status, body: text };
  }
  const parsed = parseClickupJsonText(text, res.status);
  if (!parsed.ok) return parsed;
  return parsed;
}

export async function fetchClickupSpacesJson(): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  const teamId = env.CLICKUP_TEAM_ID;
  if (!token?.trim() || !teamId?.trim()) {
    return {
      ok: false,
      skipped:
        "ตั้งค่า CLICKUP_API_TOKEN และ CLICKUP_TEAM_ID ใน .env ก่อนเรียก API",
    };
  }

  const res = await fetch(
    `${CLICKUP_API}/team/${encodeURIComponent(teamId)}/space`,
    {
      method: "GET",
      headers: {
        Authorization: token.trim(),
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );

  const text = await res.text();
  if (!res.ok) {
    return { ok: false, status: res.status, body: text };
  }
  const parsed = parseClickupJsonText(text, res.status);
  if (!parsed.ok) return parsed;
  return parsed;
}

export async function fetchClickupSpaceFoldersJson(spaceId: string): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  if (!token?.trim()) {
    return {
      ok: false,
      skipped: "ตั้งค่า CLICKUP_API_TOKEN ใน .env ก่อนเรียก API",
    };
  }
  const res = await fetch(
    `${CLICKUP_API}/space/${encodeURIComponent(spaceId)}/folder?archived=false`,
    {
      method: "GET",
      headers: {
        Authorization: token.trim(),
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text };
  const parsed = parseClickupJsonText(text, res.status);
  if (!parsed.ok) return parsed;
  return parsed;
}

export async function fetchClickupFolderListsJson(folderId: string): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  if (!token?.trim()) {
    return {
      ok: false,
      skipped: "ตั้งค่า CLICKUP_API_TOKEN ใน .env ก่อนเรียก API",
    };
  }
  const res = await fetch(
    `${CLICKUP_API}/folder/${encodeURIComponent(folderId)}/list?archived=false`,
    {
      method: "GET",
      headers: {
        Authorization: token.trim(),
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text };
  const parsed = parseClickupJsonText(text, res.status);
  if (!parsed.ok) return parsed;
  return parsed;
}

export async function fetchClickupSpaceListsJson(spaceId: string): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  if (!token?.trim()) {
    return {
      ok: false,
      skipped: "ตั้งค่า CLICKUP_API_TOKEN ใน .env ก่อนเรียก API",
    };
  }
  const res = await fetch(
    `${CLICKUP_API}/space/${encodeURIComponent(spaceId)}/list?archived=false`,
    {
      method: "GET",
      headers: {
        Authorization: token.trim(),
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text };
  const parsed = parseClickupJsonText(text, res.status);
  if (!parsed.ok) return parsed;
  return parsed;
}

export async function fetchClickupListDetailsJson(listId: string): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  if (!token?.trim()) {
    return {
      ok: false,
      skipped: "ตั้งค่า CLICKUP_API_TOKEN ใน .env ก่อนเรียก API",
    };
  }
  const res = await fetch(`${CLICKUP_API}/list/${encodeURIComponent(listId)}`, {
    method: "GET",
    headers: {
      Authorization: token.trim(),
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });
  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text };
  const parsed = parseClickupJsonText(text, res.status);
  if (!parsed.ok) return parsed;
  return parsed;
}

export async function fetchClickupListFieldsJson(listId: string): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  if (!token?.trim()) {
    return {
      ok: false,
      skipped: "ตั้งค่า CLICKUP_API_TOKEN ใน .env ก่อนเรียก API",
    };
  }
  const res = await fetch(
    `${CLICKUP_API}/list/${encodeURIComponent(listId)}/field`,
    {
      method: "GET",
      headers: {
        Authorization: token.trim(),
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text };
  const parsed = parseClickupJsonText(text, res.status);
  if (!parsed.ok) return parsed;
  return parsed;
}

export async function fetchClickupListTasksJson(listId: string): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  if (!token?.trim()) {
    return {
      ok: false,
      skipped: "ตั้งค่า CLICKUP_API_TOKEN ใน .env ก่อนเรียก API",
    };
  }
  const res = await fetch(
    `${CLICKUP_API}/list/${encodeURIComponent(listId)}/task?archived=false&subtasks=false`,
    {
      method: "GET",
      headers: {
        Authorization: token.trim(),
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text };
  const parsed = parseClickupJsonText(text, res.status);
  if (!parsed.ok) return parsed;
  return parsed;
}

export async function createClickupTaskJson(opts: {
  listId: string;
  name: string;
  description?: string;
  markdownDescription?: string;
  assigneeIds?: string[];
  status?: string;
  startDateMs?: number;
  dueDateMs?: number;
  points?: number;
  timeEstimateMs?: number;
  parentTaskId?: string;
}): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  if (!token?.trim()) {
    return {
      ok: false,
      skipped: "ตั้งค่า CLICKUP_API_TOKEN ใน .env ก่อนเรียก API",
    };
  }

  const payload: Record<string, unknown> = {
    name: opts.name,
    priority: 3,
  };
  if (typeof opts.markdownDescription === "string" && opts.markdownDescription.trim()) {
    payload.markdown_description = opts.markdownDescription.trim();
  } else if (typeof opts.description === "string" && opts.description.trim()) {
    payload.description = opts.description.trim();
  }
  if (Array.isArray(opts.assigneeIds) && opts.assigneeIds.length > 0) {
    payload.assignees = opts.assigneeIds.map((x) => Number(x)).filter((n) => Number.isFinite(n));
  }
  if (typeof opts.status === "string" && opts.status.trim()) payload.status = opts.status.trim();
  if (typeof opts.startDateMs === "number" && Number.isFinite(opts.startDateMs)) {
    payload.start_date = Math.trunc(opts.startDateMs);
    payload.start_date_time = false;
  }
  if (typeof opts.dueDateMs === "number" && Number.isFinite(opts.dueDateMs)) {
    payload.due_date = Math.trunc(opts.dueDateMs);
    payload.due_date_time = false;
  }
  if (typeof opts.points === "number" && Number.isFinite(opts.points)) {
    payload.points = opts.points;
  }
  if (typeof opts.timeEstimateMs === "number" && Number.isFinite(opts.timeEstimateMs)) {
    payload.time_estimate = Math.trunc(opts.timeEstimateMs);
  }
  const parent = opts.parentTaskId?.trim();
  if (parent && !parent.includes("undefined")) {
    payload.parent = parent;
  }

  const res = await fetch(
    `${CLICKUP_API}/list/${encodeURIComponent(opts.listId)}/task`,
    {
      method: "POST",
      headers: {
        Authorization: token.trim(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    },
  );
  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text };
  const parsed = parseClickupJsonText(text, res.status);
  if (!parsed.ok) return parsed;
  return parsed;
}

export async function fetchClickupTaskJson(taskId: string): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  if (!token?.trim()) {
    return {
      ok: false,
      skipped: "ตั้งค่า CLICKUP_API_TOKEN ใน .env ก่อนเรียก API",
    };
  }
  const id = taskId.trim();
  if (!id) {
    return { ok: false, skipped: "missing task id" };
  }
  const res = await fetch(
    `${CLICKUP_API}/task/${encodeURIComponent(id)}?include_subtasks=false`,
    {
      method: "GET",
      headers: {
        Authorization: token.trim(),
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text };
  const parsed = parseClickupJsonText(text, res.status);
  if (!parsed.ok) return parsed;
  return parsed;
}

export type UpdateClickupTaskJsonOpts = {
  taskId: string;
  name: string;
  description?: string;
  markdownDescription?: string;
  assigneeIds?: string[];
  status?: string;
  /** ส่ง `null` เพื่อล้างวันที่ใน ClickUp */
  startDateMs?: number | null;
  dueDateMs?: number | null;
  points?: number;
  /** ส่ง `null` เพื่อล้าง time estimate */
  timeEstimateMs?: number | null;
};

export async function updateClickupTaskJson(
  opts: UpdateClickupTaskJsonOpts,
): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  if (!token?.trim()) {
    return {
      ok: false,
      skipped: "ตั้งค่า CLICKUP_API_TOKEN ใน .env ก่อนเรียก API",
    };
  }
  const taskId = opts.taskId.trim();
  if (!taskId) {
    return { ok: false, skipped: "missing task id" };
  }

  const payload: Record<string, unknown> = {
    name: opts.name,
  };

  if (typeof opts.markdownDescription === "string") {
    const md = opts.markdownDescription.trim();
    if (md) payload.markdown_description = md;
    else payload.markdown_description = "";
  } else if (typeof opts.description === "string") {
    const d = opts.description.trim();
    if (d) payload.description = d;
    else payload.description = "";
  }

  if (Array.isArray(opts.assigneeIds)) {
    payload.assignees = opts.assigneeIds
      .map((x) => Number(x))
      .filter((n) => Number.isFinite(n));
  }

  if (typeof opts.status === "string" && opts.status.trim()) {
    payload.status = opts.status.trim();
  }

  if (opts.startDateMs === null) {
    payload.start_date = null;
    payload.start_date_time = false;
  } else if (typeof opts.startDateMs === "number" && Number.isFinite(opts.startDateMs)) {
    payload.start_date = Math.trunc(opts.startDateMs);
    payload.start_date_time = false;
  }

  if (opts.dueDateMs === null) {
    payload.due_date = null;
    payload.due_date_time = false;
  } else if (typeof opts.dueDateMs === "number" && Number.isFinite(opts.dueDateMs)) {
    payload.due_date = Math.trunc(opts.dueDateMs);
    payload.due_date_time = false;
  }

  if (typeof opts.points === "number" && Number.isFinite(opts.points)) {
    payload.points = opts.points;
  }

  if (opts.timeEstimateMs === null) {
    payload.time_estimate = null;
  } else if (
    typeof opts.timeEstimateMs === "number" &&
    Number.isFinite(opts.timeEstimateMs)
  ) {
    payload.time_estimate = Math.trunc(opts.timeEstimateMs);
  }

  const res = await fetch(`${CLICKUP_API}/task/${encodeURIComponent(taskId)}`, {
    method: "PUT",
    headers: {
      Authorization: token.trim(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text };
  const parsed = parseClickupJsonText(text, res.status);
  if (!parsed.ok) return parsed;
  return parsed;
}

export async function clickupPostTaskCustomFieldValue(opts: {
  taskId: string;
  fieldId: string;
  value: unknown;
}): Promise<{ ok: true } | { ok: false; status: number; body: string }> {
  const token = env.CLICKUP_API_TOKEN;
  if (!token?.trim()) {
    return { ok: false, status: 0, body: "missing CLICKUP_API_TOKEN" };
  }
  const res = await fetch(
    `${CLICKUP_API}/task/${encodeURIComponent(opts.taskId)}/field/${encodeURIComponent(opts.fieldId)}`,
    {
      method: "POST",
      headers: {
        Authorization: token.trim(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ value: opts.value }),
      cache: "no-store",
    },
  );
  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text };
  return { ok: true };
}

export async function clickupPostTaskTime(opts: {
  taskId: string;
  durationMs: number;
}): Promise<{ ok: true; data: unknown } | { ok: false; status: number; body: string }> {
  const token = env.CLICKUP_API_TOKEN;
  if (!token?.trim()) {
    return { ok: false, status: 0, body: "missing CLICKUP_API_TOKEN" };
  }
  const now = Date.now();
  const dur = Math.trunc(opts.durationMs);
  const res = await fetch(
    `${CLICKUP_API}/task/${encodeURIComponent(opts.taskId)}/time`,
    {
      method: "POST",
      headers: {
        Authorization: token.trim(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        start: now - dur,
        end: now,
        time: dur,
      }),
      cache: "no-store",
    },
  );
  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text };
  const parsed = parseClickupJsonText(text, res.status);
  if (!parsed.ok) return parsed;
  return parsed;
}

export async function clickupPostTaskAttachment(opts: {
  taskId: string;
  filename: string;
  contentType: string;
  bytes: Uint8Array;
}): Promise<{ ok: true; data: unknown } | { ok: false; status: number; body: string }> {
  const token = env.CLICKUP_API_TOKEN;
  if (!token?.trim()) {
    return { ok: false, status: 0, body: "missing CLICKUP_API_TOKEN" };
  }
  const form = new FormData();
  const buf = Buffer.from(opts.bytes);
  form.append(
    "attachment",
    new Blob([buf], { type: opts.contentType || "application/octet-stream" }),
    opts.filename,
  );
  const res = await fetch(
    `${CLICKUP_API}/task/${encodeURIComponent(opts.taskId)}/attachment`,
    {
      method: "POST",
      headers: {
        Authorization: token.trim(),
      },
      body: form,
      cache: "no-store",
    },
  );
  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text };
  const parsed = parseClickupJsonText(text, res.status);
  if (!parsed.ok) return parsed;
  return parsed;
}

export async function fetchClickupTeamTasksJson(opts: {
  assigneeId: string;
  /** ส่ง space เดียว (overview / เลือก space เดียว) */
  spaceId?: string;
  /** ส่งหลาย space ตาม MST_SPACE — ถ้ามีค่าจะใช้แทน spaceId */
  spaceIds?: string[];
  /** กรองตาม due date (เช่น Person task overview / sync DB) */
  dueDateStart?: number;
  dueDateEnd?: number;
  /** กรองตาม start date — คงไว้เพื่อความเข้ากันได้กับผู้เรียกรายอื่น */
  startDateStart?: number;
  startDateEnd?: number;
  page: number;
}): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  const teamId = env.CLICKUP_TEAM_ID;
  if (!token?.trim() || !teamId?.trim()) {
    return {
      ok: false,
      skipped:
        "ตั้งค่า CLICKUP_API_TOKEN และ CLICKUP_TEAM_ID ใน .env ก่อนเรียก API",
    };
  }

  const qs = new URLSearchParams();
  // รวมงานปิดด้วย — ไม่ส่ง `statuses[]` เพื่อไม่จำกัดเฉพาะ workflow column ใด column หนึ่ง
  qs.set("include_closed", "true");
  qs.set("subtasks", "true");
  if (typeof opts.startDateStart === "number") {
    qs.set("start_date_gt", String(opts.startDateStart));
  }
  if (typeof opts.startDateEnd === "number") {
    qs.set("start_date_lt", String(opts.startDateEnd));
  }
  if (typeof opts.dueDateStart === "number") {
    qs.set("due_date_gt", String(opts.dueDateStart));
  }
  if (typeof opts.dueDateEnd === "number") {
    qs.set("due_date_lt", String(opts.dueDateEnd));
  }
  qs.set("page", String(opts.page));
  qs.append("assignees[]", opts.assigneeId);
  if (opts.spaceIds && opts.spaceIds.length > 0) {
    for (const sid of opts.spaceIds) {
      if (sid && sid !== "all") qs.append("space_ids[]", sid);
    }
  } else if (opts.spaceId && opts.spaceId !== "all") {
    qs.append("space_ids[]", opts.spaceId);
  }

  const res = await fetch(
    `${CLICKUP_API}/team/${encodeURIComponent(teamId)}/task?${qs.toString()}`,
    {
      method: "GET",
      headers: {
        Authorization: token.trim(),
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );

  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text };
  const parsed = parseClickupJsonText(text, res.status);
  if (!parsed.ok) return parsed;
  return parsed;
}

export function toNum(v: unknown): number {
  if (typeof v === "number") return Number.isFinite(v) ? v : 0;
  if (typeof v === "string") {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  }
  return 0;
}

export function extractEstimatePoint(task: Record<string, unknown>): number {
  const fields = task.custom_fields;
  if (!Array.isArray(fields)) return 0;
  for (const item of fields) {
    if (!item || typeof item !== "object") continue;
    const f = item as Record<string, unknown>;
    const name = typeof f.name === "string" ? f.name.trim().toLowerCase() : "";
    // Requirement: Estimate should probably be distinct from Actual (Sprint points)
    if (name === "estimate mds") {
      return toNum(f.value);
    }
  }
  return 0;
}

export function extractActualPoint(task: Record<string, unknown>): number {
  let customSprint: number | null = null;
  const fields = task.custom_fields;
  if (Array.isArray(fields)) {
    for (const item of fields) {
      if (!item || typeof item !== "object") continue;
      const f = item as Record<string, unknown>;
      const name = typeof f.name === "string" ? f.name.trim().toLowerCase() : "";
      // List-level custom field named "Sprint points" (if present on this task)
      if (name === "sprint points") {
        customSprint = toNum(f.value);
        break;
      }
    }
  }
  if (customSprint !== null) return customSprint;
  // ClickUp UI "Sprint points" for most workspaces = native `points` on task (not in custom_fields)
  return toNum(task.points);
}

function toDateOrNull(ms: unknown): Date | null {
  const n = toNum(ms);
  if (!n) return null;
  const d = new Date(n);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function pickStartDate(task: Record<string, unknown>): Date | null {
  return toDateOrNull(task.start_date);
}

export function pickDueDate(task: Record<string, unknown>): Date | null {
  return toDateOrNull(task.due_date);
}

export function pickPriority(task: Record<string, unknown>): string | null {
  const p = task.priority;
  if (p && typeof p === "object") {
    const o = p as Record<string, unknown>;
    if (typeof o.priority === "string" && o.priority.trim()) return o.priority;
    if (typeof o.name === "string" && o.name.trim()) return o.name;
  }
  if (typeof p === "string" && p.trim()) return p;
  return null;
}

/** ชื่อสถานะจาก payload ClickUp (custom / open / closed) — ไม่กรองตามสถานะใน API */
export function pickClickupTaskStatus(task: Record<string, unknown>): string | null {
  const raw = task.status;
  if (typeof raw === "string" && raw.trim()) return raw.trim();
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  if (typeof o.status === "string" && o.status.trim()) return o.status.trim();
  if (typeof o.type === "string" && o.type.trim()) return o.type.trim();
  return null;
}

/** ตรวจว่า payload งานมี assignee ตรงกับ user ที่กำลัง sync */
export function taskPayloadHasAssignee(
  task: Record<string, unknown>,
  userId: string,
): boolean {
  const assignees = task.assignees;
  if (!Array.isArray(assignees) || assignees.length === 0) {
    return true;
  }
  for (const a of assignees) {
    if (!a || typeof a !== "object") continue;
    const id = (a as Record<string, unknown>).id;
    if (id != null && String(id) === userId) return true;
  }
  return false;
}

/** ดึงรายการ assignee จาก payload งาน ClickUp (id + ชื่อแสดง) */
export function extractClickupAssigneeRows(
  task: Record<string, unknown>,
): Array<{ id: string; name: string }> {
  const assignees = task.assignees;
  if (!Array.isArray(assignees)) return [];
  const out: Array<{ id: string; name: string }> = [];
  for (const a of assignees) {
    if (!a || typeof a !== "object") continue;
    const x = a as Record<string, unknown>;
    const id = x.id != null ? String(x.id) : "";
    if (!id) continue;
    const name =
      typeof x.username === "string" && x.username.trim()
        ? x.username.trim()
        : typeof x.email === "string" && x.email.trim()
          ? x.email.trim()
          : id;
    out.push({ id, name });
  }
  return out;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function localYmdFromMs(ms: number): string {
  return bkkYmdFromUtcMs(ms);
}

/** สถานะที่เพิ่งบันทึกไป ClickUp — ใช้ poll GET จนกว่าจะสอดคล้องก่อน sync DB */
export type ClickupTaskExpectedSnapshot = {
  name: string;
  status: string;
  assigneeIds: string[];
  /** ไม่ส่ง = ไม่เช็คฟิลด์นี้ */
  startDateMs?: number | null;
  dueDateMs?: number | null;
  points?: number;
  timeEstimateMs?: number | null;
};

function clickupTaskMatchesExpected(
  task: Record<string, unknown>,
  exp: ClickupTaskExpectedSnapshot,
): { ok: true } | { ok: false; reason: string } {
  const gotName =
    typeof task.name === "string" ? task.name.trim() : String(task.name ?? "").trim();
  if (gotName !== exp.name.trim()) {
    return { ok: false, reason: `name: got "${gotName}" want "${exp.name.trim()}"` };
  }

  const gotStatus = pickClickupTaskStatus(task) ?? "";
  if (gotStatus !== exp.status.trim()) {
    return { ok: false, reason: `status: got "${gotStatus}" want "${exp.status.trim()}"` };
  }

  const gotIds = extractClickupAssigneeRows(task)
    .map((r) => r.id)
    .sort()
    .join(",");
  const wantIds = [...exp.assigneeIds].sort().join(",");
  if (gotIds !== wantIds) {
    return { ok: false, reason: `assignees: got [${gotIds}] want [${wantIds}]` };
  }

  if (exp.startDateMs !== undefined) {
    const a = pickStartDate(task);
    if (exp.startDateMs === null) {
      if (a !== null) return { ok: false, reason: "start_date: expected cleared" };
    } else {
      if (a === null) return { ok: false, reason: "start_date: expected set" };
      if (localYmdFromMs(a.getTime()) !== localYmdFromMs(exp.startDateMs)) {
        return {
          ok: false,
          reason: `start_date: got ${localYmdFromMs(a.getTime())} want ${localYmdFromMs(exp.startDateMs)}`,
        };
      }
    }
  }

  if (exp.dueDateMs !== undefined) {
    const a = pickDueDate(task);
    if (exp.dueDateMs === null) {
      if (a !== null) return { ok: false, reason: "due_date: expected cleared" };
    } else {
      if (a === null) return { ok: false, reason: "due_date: expected set" };
      if (localYmdFromMs(a.getTime()) !== localYmdFromMs(exp.dueDateMs)) {
        return {
          ok: false,
          reason: `due_date: got ${localYmdFromMs(a.getTime())} want ${localYmdFromMs(exp.dueDateMs)}`,
        };
      }
    }
  }

  if (typeof exp.points === "number" && Number.isFinite(exp.points)) {
    const got = toNum(task.points);
    if (got !== exp.points) {
      return { ok: false, reason: `points: got ${got} want ${exp.points}` };
    }
  }

  if (exp.timeEstimateMs !== undefined) {
    const got = toNum(task.time_estimate);
    if (exp.timeEstimateMs === null) {
      if (got !== 0) return { ok: false, reason: `time_estimate: got ${got} want cleared` };
    } else if (Math.trunc(got) !== Math.trunc(exp.timeEstimateMs)) {
      return {
        ok: false,
        reason: `time_estimate: got ${got} want ${exp.timeEstimateMs}`,
      };
    }
  }

  return { ok: true };
}

/**
 * Poll GET /task/{id} จน payload ตรงกับ expected หรือครบ maxAttempts
 * (กันปัญหา ClickUp eventual consistency หลัง PUT)
 */
export async function waitForClickupTaskToMatchExpected(opts: {
  taskId: string;
  expected: ClickupTaskExpectedSnapshot;
  maxAttempts?: number;
  delayMs?: number;
}): Promise<
  | { ok: true; attempts: number }
  | { ok: false; attempts: number; detail: string }
> {
  const maxAttempts = opts.maxAttempts ?? 10;
  const delayMs = opts.delayMs ?? 300;
  const id = opts.taskId.trim();
  let lastDetail = "no data";

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const r = await fetchClickupTaskJson(id);
    if (!r.ok) {
      lastDetail = r.skipped ?? r.body ?? `http ${r.status ?? 0}`;
      if (attempt < maxAttempts) await delay(delayMs);
      continue;
    }
    const root = r.data && typeof r.data === "object" ? (r.data as Record<string, unknown>) : null;
    if (!root) {
      lastDetail = "empty task json";
      if (attempt < maxAttempts) await delay(delayMs);
      continue;
    }
    const m = clickupTaskMatchesExpected(root, opts.expected);
    if (m.ok) {
      return { ok: true, attempts: attempt };
    }
    lastDetail = m.reason;
    if (attempt < maxAttempts) await delay(delayMs);
  }

  return { ok: false, attempts: maxAttempts, detail: lastDetail };
}

export async function executeClickupSyncToDb(
  db: PrismaClient,
  input: {
    dateFrom: string;
    dateTo: string;
    userId: string;
    spaceId: string;
    maxPagesPerUser: number;
    batchUserIndex?: number;
    batchTotalUsers?: number;
  },
  execOpts?: ExecuteClickupSyncToDbOptions,
): Promise<ClickupSyncToDbPayload> {
  const syncRunId = execOpts?.progressRunId ?? crypto.randomUUID();
  const progressRunId = execOpts?.progressRunId;
  const intLogMode = execOpts?.intLogMode ?? "per-user";
  const cronNightly = execOpts?.cronNightly === true;
  const batchUserIndex = input.batchUserIndex ?? execOpts?.batchUserIndex;
  const batchTotalUsers = input.batchTotalUsers ?? execOpts?.batchTotalUsers;
  const isBatched =
    batchTotalUsers != null &&
    batchUserIndex != null &&
    batchTotalUsers > 0;
  const isLastBatch =
    !isBatched || batchUserIndex >= batchTotalUsers - 1;

  const reportProgress = (
    partial: Parameters<typeof setSyncProgress>[1],
  ): void => {
    if (!progressRunId) return;
    setSyncProgress(progressRunId, partial);
  };

  const progressForUser = (userIndex: number, phase: Parameters<typeof computeSyncPercent>[0]["phase"], chunk?: { chunkIndex: number; totalChunks: number }) =>
    computeSyncPercent({
      totalUsers: batchTotalUsers ?? userIndex + 1,
      userIndex: (batchUserIndex ?? 0) + userIndex,
      phase,
      chunkIndex: chunk?.chunkIndex,
      totalChunks: chunk?.totalChunks,
    });

  const [teamR, spaceR] = await Promise.all([
    fetchClickupTeamJson(),
    fetchClickupSpacesJson(),
  ]);
  if (!teamR.ok) {
    if (teamR.skipped) return { kind: "skipped", message: teamR.skipped };
    return { kind: "error", status: teamR.status ?? 0, body: teamR.body ?? "" };
  }
  if (!spaceR.ok) {
    if (spaceR.skipped) return { kind: "skipped", message: spaceR.skipped };
    return { kind: "error", status: spaceR.status ?? 0, body: spaceR.body ?? "" };
  }

  const teamName = extractTeamName(teamR.data);
  const members = mapClickupTeamPayloadToMembers(teamR.data);
  const spaces = mapClickupSpacesPayload(spaceR.data);

  const activeDbUsers = await db.mstUser.findMany({
    where: { status: "Active" },
    select: { id: true, name: true },
  });
  const scopedUserIds = new Set(activeDbUsers.map((u) => u.id));

  const activeDbSpaces = await db.mstSpace.findMany({
    where: { status: "Active" },
    select: { id: true, name: true },
  });
  const scopedSpaceIds = new Set(activeDbSpaces.map((s) => s.id));

  console.log(
    "[ClickUpSync] MST scope loaded",
    JSON.stringify({
      syncRunId,
      users: activeDbUsers.map((u) => ({ id: u.id, name: u.name })),
      spaces: activeDbSpaces.map((s) => ({ id: s.id, name: s.name })),
    }),
  );

  if (scopedUserIds.size === 0 || scopedSpaceIds.size === 0) {
    const stats = emptySyncStats(syncRunId);
    stats.scopedUserCount = activeDbUsers.length;
    stats.scopedSpaceCount = activeDbSpaces.length;
    return {
      kind: "ok",
      teamName,
      filters: { dateFrom: input.dateFrom, dateTo: input.dateTo },
      synced: { users: 0, spaces: 0, tasks: 0, logs: 0 },
      deletedTasks: 0,
      stats,
    };
  }

  const effectiveMembers = members.filter(
    (m) =>
      scopedUserIds.has(m.id) &&
      (input.userId === "all" || m.id === input.userId),
  );

  const effectiveSpaces = spaces.filter(
    (s) =>
      scopedSpaceIds.has(s.id) &&
      (input.spaceId === "all" || s.id === input.spaceId),
  );

  const apiSpaceIds =
    input.spaceId === "all"
      ? [...scopedSpaceIds]
      : scopedSpaceIds.has(input.spaceId)
        ? [input.spaceId]
        : [];

  if (effectiveMembers.length === 0 || apiSpaceIds.length === 0) {
    const stats = emptySyncStats(syncRunId);
    stats.scopedUserCount = activeDbUsers.length;
    stats.scopedSpaceCount = activeDbSpaces.length;
    stats.effectiveMemberCount = effectiveMembers.length;
    stats.effectiveSpaceCount = effectiveSpaces.length;
    reportProgress({
      status: "done",
      phase: "done",
      message: "ไม่มี user/space ที่ต้อง sync",
      percent: 100,
    });
    return {
      kind: "ok",
      teamName,
      filters: { dateFrom: input.dateFrom, dateTo: input.dateTo },
      synced: {
        users: 0,
        spaces: effectiveSpaces.length,
        tasks: 0,
        logs: 0,
      },
      deletedTasks: 0,
      stats,
    };
  }

  const progressTotalUsers = batchTotalUsers ?? effectiveMembers.length;
  if (progressRunId && (!isBatched || batchUserIndex === 0)) {
    initSyncProgress(progressRunId, progressTotalUsers);
  }

  for (const u of effectiveMembers) {
    await db.mstUser.upsert({
      where: { id: u.id },
      create: {
        id: u.id,
        name: u.name,
        role: u.role,
        company: u.team,
        status: u.status,
        profilePictureUrl: u.profilePictureUrl,
      },
      update: {
        name: u.name,
        role: u.role,
        company: u.team,
        status: u.status,
        profilePictureUrl: u.profilePictureUrl,
      },
    });
  }

  for (const s of effectiveSpaces) {
    await db.mstSpace.upsert({
      where: { id: s.id },
      create: {
        id: s.id,
        name: s.name,
        key: s.key,
        owner: s.owner,
        status: s.status,
      },
      update: {
        name: s.name,
        key: s.key,
        owner: s.owner,
        status: s.status,
      },
    });
  }

  const hasCustomDateRange =
    Boolean(input.dateFrom?.trim()) || Boolean(input.dateTo?.trim());

  let dueDateStartMs: number | undefined;
  let dueDateEndMs: number | undefined;

  if (!hasCustomDateRange) {
    const range = bkkRollingDueDateRangeUtcMs(CLICKUP_SYNC_DEFAULT_LOOKBACK_DAYS);
    dueDateStartMs = range.startMs;
    dueDateEndMs = range.endMs;
  } else {
    if (input.dateFrom && input.dateFrom.trim() !== "") {
      const ymd = parseCalendarYmd(input.dateFrom);
      if (ymd) {
        dueDateStartMs = bkkStartOfCalendarDayUtcMs(ymd.y, ymd.m, ymd.d);
      } else {
        const d = new Date(input.dateFrom);
        if (!isNaN(d.getTime())) {
          dueDateStartMs = bkkStartOfCalendarDayUtcMs(
            d.getUTCFullYear(),
            d.getUTCMonth() + 1,
            d.getUTCDate(),
          );
        }
      }
    }
    if (input.dateTo && input.dateTo.trim() !== "") {
      const ymd = parseCalendarYmd(input.dateTo);
      if (ymd) {
        dueDateEndMs = bkkEndOfCalendarDayUtcMs(ymd.y, ymd.m, ymd.d);
      } else {
        const d = new Date(input.dateTo);
        if (!isNaN(d.getTime())) {
          dueDateEndMs = bkkEndOfCalendarDayUtcMs(
            d.getUTCFullYear(),
            d.getUTCMonth() + 1,
            d.getUTCDate(),
          );
        }
      }
    }
  }

  const rangeLabel = !hasCustomDateRange
    ? `dueDate last ${CLICKUP_SYNC_DEFAULT_LOOKBACK_DAYS}d (rolling→now)`
    : `${input.dateFrom || "…"}→${input.dateTo || "…"} (dueDate Asia/Bangkok day)`;

  const spaceIdsForDelete =
    input.spaceId !== "all"
      ? [input.spaceId].filter((id) => scopedSpaceIds.has(id))
      : [...scopedSpaceIds];

  /** ลบ orphan ต่อ user หลัง upsert สำเร็จ — ไม่ลบทั้งก้อนก่อน sync */
  let deletedTasks = 0;

  const spaceChunks = chunkStringIds(apiSpaceIds, CLICKUP_SPACE_IDS_CHUNK);
  const maxPagesPerChunk = Math.max(1, input.maxPagesPerUser);

  let totalRawFromApi = 0;
  let totalDedupeDropped = 0;
  let totalDueDateFiltered = 0;
  let totalSpaceFiltered = 0;
  let totalAssigneeMismatchFiltered = 0;
  let totalInserted = 0;
  let totalUpdated = 0;
  let totalSkipped = 0;
  let totalFinalUpserts = 0;
  let totalLogRows = 0;

  for (let userIdx = 0; userIdx < effectiveMembers.length; userIdx += 1) {
    const u = effectiveMembers[userIdx]!;
    console.log(`[ClickUpSync] Syncing user: ${u.name} (${u.id})`);

    reportProgress({
      phase: "fetch",
      message: `ดึงจาก ClickUp: ${u.name} (${userIdx + 1}/${effectiveMembers.length})`,
      currentUserIndex: userIdx + 1,
      totalUsers: effectiveMembers.length,
      currentUserName: u.name,
      percent: progressForUser(userIdx, "fetch"),
    });

    // 1. Fetch tasks from ClickUp (ทุกหน้าจน last_page)
    const fetchResult = await fetchAllClickupTasksForUser({
      assigneeId: u.id,
      spaceChunks,
      dueDateStartMs,
      dueDateEndMs,
      maxPagesPerChunk,
    });

    if (!fetchResult.ok) {
      console.error(
        `[ClickUpSync] Error fetching tasks for user ${u.name}:`,
        fetchResult.body,
      );
      if (fetchResult.skipped) {
        return { kind: "skipped", message: fetchResult.skipped };
      }
      return {
        kind: "error",
        status: fetchResult.status ?? 0,
        body: fetchResult.body ?? "",
      };
    }

    if (fetchResult.truncated) {
      const msg = `ดึง ClickUp ไม่ครบสำหรับ ${u.name} (เกิน ${maxPagesPerChunk} หน้าต่อ space chunk) — เพิ่ม maxPagesPerUser`;
      reportProgress({
        status: "error",
        phase: "error",
        message: msg,
      });
      return { kind: "error", status: 0, body: msg };
    }

    const allRows = fetchResult.rows;
    const clickupTaskCount = allRows.length;
    totalRawFromApi += clickupTaskCount;

    // 2–3. โหลด MST ในช่วงก่อน แล้ว validate ข้อมูลจาก ClickUp
    const dbFingerprints = await loadMstTaskFingerprintsInSyncScope(
      db,
      u.id,
      spaceIdsForDelete,
      dueDateStartMs,
      dueDateEndMs,
    );

    const validation = validateClickupRowsForUser({
      rows: allRows,
      userId: u.id,
      scopedSpaceIds,
      dueDateStartMs,
      dueDateEndMs,
    });
    const validatedTasks = validation.validatedTasks;
    const duplicateCount = validation.duplicateCount;
    const userDueDateFiltered = validation.dueDateFiltered;
    const userSpaceFiltered = validation.spaceFiltered;
    const userAssigneeMismatch = validation.assigneeMismatchFiltered;

    totalDedupeDropped += duplicateCount;
    totalDueDateFiltered += userDueDateFiltered;
    totalSpaceFiltered += userSpaceFiltered;
    totalAssigneeMismatchFiltered += userAssigneeMismatch;

    const validatedCount = validatedTasks.length;
    const apiIdSet = new Set(validatedTasks.map((t) => t.id));
    const { toInsert, toUpdate, unchangedCount } = partitionTasksForSync(
      validatedTasks,
      dbFingerprints,
    );
    const tasksToPersist = [...toInsert, ...toUpdate];

    console.log(
      `[ClickUpSync] User: ${u.name} | api=${clickupTaskCount} | validated=${validatedCount} | insert=${toInsert.length} | update=${toUpdate.length} | unchanged=${unchangedCount} | dbScope=${dbFingerprints.size}`,
    );

    // 4. บันทึกเฉพาะ insert/update แล้วลบเฉพาะที่หายจาก API
    let userInserted = 0;
    let userUpdated = 0;
    let userSkipped = unchangedCount;

    try {
      if (tasksToPersist.length > 0) {
        const existingIds = new Set(dbFingerprints.keys());

        const totalChunks = Math.max(
          1,
          Math.ceil(tasksToPersist.length / CLICKUP_SYNC_DB_CHUNK_SIZE),
        );

        reportProgress({
          phase: "save",
          message: `บันทึก DB: ${u.name} — 0/${totalChunks} ชุด (ใหม่ ${toInsert.length}, อัปเดต ${toUpdate.length})`,
          currentChunkIndex: 0,
          totalChunks,
          percent: progressForUser(userIdx, "save", {
            chunkIndex: 0,
            totalChunks,
          }),
        });

        const persistResult = await persistValidatedTasks(
          db,
          tasksToPersist,
          existingIds,
          {
            onChunkProgress: ({ chunkIndex, totalChunks: tc }) => {
              reportProgress({
                phase: "save",
                message: `บันทึก DB: ${u.name} — ชุด ${chunkIndex}/${tc}`,
                currentChunkIndex: chunkIndex,
                totalChunks: tc,
                percent: progressForUser(userIdx, "save", {
                  chunkIndex: chunkIndex - 1,
                  totalChunks: tc,
                }),
              });
            },
          },
        );

        userInserted = persistResult.inserted;
        userUpdated = persistResult.updated;
      }

      const orphanIds: string[] = [];
      for (const dbId of dbFingerprints.keys()) {
        if (!apiIdSet.has(dbId)) orphanIds.push(dbId);
      }

      reportProgress({
        phase: "delete",
        message: `ลบงานที่ไม่มีใน ClickUp: ${u.name} (${orphanIds.length} รายการ)…`,
        percent: progressForUser(userIdx, "delete"),
      });

      const userOrphansDeleted = await deleteMstTasksByIds(db, orphanIds);
      deletedTasks += userOrphansDeleted;

      console.log(
        "[ClickUpSync] orphan delete",
        JSON.stringify({
          syncRunId,
          userId: u.id,
          userOrphansDeleted,
          apiValidatedCount: validatedCount,
          orphanCandidateCount: orphanIds.length,
        }),
      );

      reportProgress({
        phase: "delete",
        message: `ลบงาน orphan ของ ${u.name} แล้ว ${userOrphansDeleted} รายการ`,
        deletedTasks,
      });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "บันทึก DB ล้มเหลว — ข้อมูลเดิมของ user นี้ยังอยู่";
      reportProgress({
        status: "error",
        phase: "error",
        message: `${u.name}: ${msg}`,
      });
      throw err;
    }

    totalInserted += userInserted;
    totalUpdated += userUpdated;
    totalSkipped += userSkipped;
    totalFinalUpserts += userInserted + userUpdated;

    reportProgress({
      tasksSaved: totalFinalUpserts,
      deletedTasks,
    });

    console.log(
      `[ClickUpSync] User ${u.name} sync result: inserted=${userInserted}, updated=${userUpdated}`,
    );

    if (intLogMode === "per-user") {
      await db.mstInt.create({
        data: {
          userId: u.id,
          userName: u.name,
          month: null,
          year: null,
          recordCount: userInserted + userUpdated,
          note: formatMstIntSyncNote({
            cronNightly,
            fromClickUp: clickupTaskCount,
            inserted: userInserted,
            updated: userUpdated,
            unchanged: userSkipped,
            filteredOut: Math.max(
              0,
              clickupTaskCount - validatedCount,
            ),
          }),
        },
      });
      totalLogRows += 1;
    }
  }

  if (intLogMode === "aggregate") {
    await db.mstInt.create({
      data: {
        recordCount: totalFinalUpserts,
        note: cronNightly
          ? `โหลดอัตโนมัติ 02:00 น. · รวม ${effectiveMembers.length} คน · ใหม่ ${totalInserted} · อัปเดต ${totalUpdated}`
          : `โหลดงาน · รวม ${effectiveMembers.length} คน · ใหม่ ${totalInserted} · อัปเดต ${totalUpdated}`,
      },
    });
    totalLogRows = 1;
  }

  const scopeFilteredTotal = totalDueDateFiltered + totalSpaceFiltered + totalAssigneeMismatchFiltered;

  const stats: ClickupSyncStats = {
    syncRunId,
    scopedUserCount: activeDbUsers.length,
    scopedSpaceCount: activeDbSpaces.length,
    effectiveMemberCount: effectiveMembers.length,
    effectiveSpaceCount: effectiveSpaces.length,
    rawFromApi: totalRawFromApi,
    dedupeDropped: totalDedupeDropped,
    dueDateFiltered: totalDueDateFiltered,
    spaceFiltered: totalSpaceFiltered,
    assigneeMismatchFiltered: totalAssigneeMismatchFiltered,
    scopeFiltered: scopeFilteredTotal,
    finalUpserts: totalFinalUpserts,
    mstIntRowsCreated: totalLogRows,
    clickupTaskCount: totalRawFromApi,
    duplicateCount: totalDedupeDropped,
    validatedCount: totalFinalUpserts,
    insertedCount: totalInserted,
    updatedCount: totalUpdated,
    skippedCount: totalSkipped,
  };

  console.log(
    "[ClickUpSync] run complete",
    JSON.stringify({
      ...stats,
      deletedTasks,
      teamName,
      intLogMode,
      rangeLabel,
    }),
  );

  const okPayload: ClickupSyncToDbPayload = {
    kind: "ok",
    teamName,
    filters: { dateFrom: input.dateFrom, dateTo: input.dateTo },
    synced: {
      users: effectiveMembers.length,
      spaces: effectiveSpaces.length,
      tasks: totalFinalUpserts,
      logs: totalLogRows,
    },
    deletedTasks,
    stats,
  };

  if (progressRunId) {
    if (isLastBatch) {
      reportProgress({
        status: "done",
        phase: "done",
        message: `เสร็จสิ้น — บันทึก ${totalFinalUpserts} tasks`,
        percent: 100,
        tasksSaved: totalFinalUpserts,
        deletedTasks,
        finalResult: okPayload,
      });
    } else {
      reportProgress({
        status: "running",
        phase: "fetch",
        message: `sync user ${(batchUserIndex ?? 0) + 1}/${batchTotalUsers} เสร็จ — รอ user ถัดไป…`,
        percent: progressForUser(
          effectiveMembers.length - 1,
          "save",
          { chunkIndex: 0, totalChunks: 1 },
        ),
        tasksSaved: totalFinalUpserts,
        deletedTasks,
      });
    }
  }

  return okPayload;
}
