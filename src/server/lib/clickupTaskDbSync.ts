import {
  extractTeamName,
  mapClickupTeamPayloadToMembers,
} from "~/server/api/lib/clickupMembers";
import { mapClickupSpacesPayload } from "~/server/api/lib/clickupSpaces";
import { env } from "~/env";
import type { Prisma, PrismaClient } from "../../../generated/prisma";

const CLICKUP_API = "https://api.clickup.com/api/v2";

/** ดึงงานย้อนหลัง N วันเมื่อไม่ระบุ dateFrom / dateTo — อิง start date (ClickUp API + ลบใน DB) */
export const CLICKUP_SYNC_DEFAULT_LOOKBACK_DAYS = 60;

/** จำกัด space_ids[] ต่อคำขอเพื่อลดความเสี่ยง URL ยาวเกิน */
const CLICKUP_SPACE_IDS_CHUNK = 25;

export type ClickupSyncStats = {
  syncRunId: string;
  scopedUserCount: number;
  scopedSpaceCount: number;
  effectiveMemberCount: number;
  effectiveSpaceCount: number;
  rawFromApi: number;
  dedupeDropped: number;
  startDateFiltered: number;
  spaceFiltered: number;
  assigneeMismatchFiltered: number;
  /** รวม startDateFiltered + spaceFiltered + assigneeMismatchFiltered */
  scopeFiltered: number;
  finalUpserts: number;
  mstIntRowsCreated: number;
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
    startDateFiltered: 0,
    spaceFiltered: 0,
    assigneeMismatchFiltered: 0,
    scopeFiltered: 0,
    finalUpserts: 0,
    mstIntRowsCreated: 0,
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
};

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
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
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
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
}

export async function fetchClickupTeamTasksJson(opts: {
  assigneeId: string;
  /** ส่ง space เดียว (overview / เลือก space เดียว) */
  spaceId?: string;
  /** ส่งหลาย space ตาม MST_SPACE — ถ้ามีค่าจะใช้แทน spaceId */
  spaceIds?: string[];
  /** กรองตาม due date (เช่น Person task overview) */
  dueDateStart?: number;
  dueDateEnd?: number;
  /** กรองตาม start date (เช่น sync DB / cron) */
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
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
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
    const name =
      typeof f.name === "string" ? f.name.trim().toLowerCase() : "";
    if (name === "sprint points" || name === "estimate mds") {
      return toNum(f.value);
    }
  }
  return 0;
}

export function extractActualPoint(task: Record<string, unknown>): number {
  const fields = task.custom_fields;
  if (Array.isArray(fields)) {
    for (const item of fields) {
      if (!item || typeof item !== "object") continue;
      const f = item as Record<string, unknown>;
      const name =
        typeof f.name === "string" ? f.name.trim().toLowerCase() : "";
      if (name === "point actual") return toNum(f.value);
    }
  }
  const timeSpentMs = toNum(task.time_spent);
  const md = timeSpentMs / (1000 * 60 * 60 * 8);
  return Number.isFinite(md) ? md : 0;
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

export async function executeClickupSyncToDb(
  db: PrismaClient,
  input: {
    dateFrom: string;
    dateTo: string;
    userId: string;
    spaceId: string;
    maxPagesPerUser: number;
  },
  execOpts?: ExecuteClickupSyncToDbOptions,
): Promise<ClickupSyncToDbPayload> {
  const syncRunId = crypto.randomUUID();
  const intLogMode = execOpts?.intLogMode ?? "per-user";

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

  for (const u of effectiveMembers) {
    await db.mstUser.upsert({
      where: { id: u.id },
      create: {
        id: u.id,
        name: u.name,
        role: u.role,
        company: u.team,
        status: u.status,
      },
      update: {
        name: u.name,
        role: u.role,
        company: u.team,
        status: u.status,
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

  let startDateStart: number | undefined;
  let startDateEnd: number | undefined;

  if (!hasCustomDateRange) {
    const endMs = Date.now();
    const startMs =
      endMs - CLICKUP_SYNC_DEFAULT_LOOKBACK_DAYS * 24 * 60 * 60 * 1000;
    startDateStart = startMs;
    startDateEnd = endMs;
  } else {
    if (input.dateFrom && input.dateFrom.trim() !== "") {
      const d = new Date(input.dateFrom);
      if (!isNaN(d.getTime())) {
        startDateStart = Date.UTC(
          d.getFullYear(),
          d.getMonth(),
          d.getDate(),
          0,
          0,
          0,
          0,
        );
      }
    }
    if (input.dateTo && input.dateTo.trim() !== "") {
      const d = new Date(input.dateTo);
      if (!isNaN(d.getTime())) {
        startDateEnd = Date.UTC(
          d.getFullYear(),
          d.getMonth(),
          d.getDate(),
          23,
          59,
          59,
          999,
        );
      }
    }
  }

  const rangeLabel = !hasCustomDateRange
    ? `startDate last ${CLICKUP_SYNC_DEFAULT_LOOKBACK_DAYS}d (rolling→now)`
    : `${input.dateFrom || "…"}→${input.dateTo || "…"} (startDate)`;

  const userIdsForDelete =
    input.userId !== "all"
      ? [input.userId].filter((id) => scopedUserIds.has(id))
      : [...scopedUserIds];

  const spaceIdsForDelete =
    input.spaceId !== "all"
      ? [input.spaceId].filter((id) => scopedSpaceIds.has(id))
      : [...scopedSpaceIds];

  const deleteWhere: Prisma.MstTaskWhereInput = {};
  if (userIdsForDelete.length > 0) {
    deleteWhere.assigneeId = { in: userIdsForDelete };
  }
  if (spaceIdsForDelete.length > 0) {
    deleteWhere.spaceId = { in: spaceIdsForDelete };
  }

  if (startDateStart !== undefined || startDateEnd !== undefined) {
    deleteWhere.startDate = {};
    if (startDateStart !== undefined) {
      deleteWhere.startDate.gte = new Date(startDateStart);
    }
    if (startDateEnd !== undefined) {
      deleteWhere.startDate.lte = new Date(startDateEnd);
    }
  }

  let deletedTasks = 0;
  if (userIdsForDelete.length > 0 && spaceIdsForDelete.length > 0) {
    const del = await db.mstTask.deleteMany({
      where: deleteWhere,
    });
    deletedTasks = del.count;
    console.log(
      "[ClickUpSync] MST_TASK deleteMany",
      JSON.stringify({ syncRunId, deletedTasks }),
    );
  }

  const spaceChunks = chunkStringIds(apiSpaceIds, CLICKUP_SPACE_IDS_CHUNK);
  const maxPagesPerChunk = Math.max(
    1,
    Math.floor(input.maxPagesPerUser / Math.max(1, spaceChunks.length)),
  );

  let taskUpserts = 0;
  let logRows = 0;

  let rawFromApi = 0;
  let dedupeDropped = 0;
  let startDateFiltered = 0;
  let spaceFiltered = 0;
  let assigneeMismatchFiltered = 0;

  for (const u of effectiveMembers) {
    const allRows: Record<string, unknown>[] = [];

    for (const spaceIdChunk of spaceChunks) {
      for (let page = 0; page < maxPagesPerChunk; page += 1) {
        const r = await fetchClickupTeamTasksJson({
          assigneeId: u.id,
          spaceIds: spaceIdChunk,
          startDateStart,
          startDateEnd,
          page,
        });
        if (!r.ok) {
          if (r.skipped) return { kind: "skipped", message: r.skipped };
          return { kind: "error", status: r.status ?? 0, body: r.body ?? "" };
        }

        const data = r.data;
        if (!data || typeof data !== "object") break;
        const tasks = (data as { tasks?: unknown }).tasks;
        if (!Array.isArray(tasks) || tasks.length === 0) break;
        for (const t of tasks) {
          if (t && typeof t === "object") {
            allRows.push(t as Record<string, unknown>);
            rawFromApi += 1;
          }
        }
      }
    }

    const unique = new Map<string, Record<string, unknown>>();
    for (const t of allRows) {
      const id = t.id != null ? String(t.id) : "";
      if (id) unique.set(id, t);
    }
    dedupeDropped += Math.max(0, allRows.length - unique.size);

    let userStartDateFiltered = 0;
    let userSpaceFiltered = 0;
    let userAssigneeMismatch = 0;
    let userUpserts = 0;

    for (const t of unique.values()) {
      const id = t.id != null ? String(t.id) : "";
      if (!id) continue;
      const taskName =
        typeof t.name === "string" && t.name.trim() ? t.name : "Untitled";
      const spaceObj =
        t.space && typeof t.space === "object"
          ? (t.space as Record<string, unknown>)
          : null;
      const spaceId =
        spaceObj && spaceObj.id != null ? String(spaceObj.id) : null;
      const spaceName =
        spaceObj && typeof spaceObj.name === "string" ? spaceObj.name : null;

      const statusObj =
        t.status && typeof t.status === "object"
          ? (t.status as Record<string, unknown>)
          : null;
      const status =
        statusObj && typeof statusObj.status === "string"
          ? statusObj.status
          : null;

      const estimatePoint = extractEstimatePoint(t);
      const actualPoint = extractActualPoint(t);
      const timeTrackedMs = toNum(t.time_spent);
      const url = typeof t.url === "string" ? t.url : null;

      if (!taskPayloadHasAssignee(t, u.id)) {
        userAssigneeMismatch += 1;
        assigneeMismatchFiltered += 1;
        continue;
      }

      const taskStartMs = pickStartDate(t)?.getTime();
      if (startDateStart !== undefined || startDateEnd !== undefined) {
        if (taskStartMs == null) {
          userStartDateFiltered += 1;
          startDateFiltered += 1;
          continue;
        }
        if (startDateStart !== undefined && taskStartMs < startDateStart) {
          userStartDateFiltered += 1;
          startDateFiltered += 1;
          continue;
        }
        if (startDateEnd !== undefined && taskStartMs > startDateEnd) {
          userStartDateFiltered += 1;
          startDateFiltered += 1;
          continue;
        }
      }

      if (
        scopedSpaceIds.size > 0 &&
        (!spaceId || !scopedSpaceIds.has(spaceId))
      ) {
        userSpaceFiltered += 1;
        spaceFiltered += 1;
        continue;
      }

      await db.mstTask.upsert({
        where: { id },
        create: {
          id,
          taskName,
          assignee: u.name,
          assigneeId: u.id,
          spaceId: spaceId ?? undefined,
          startDate: pickStartDate(t) ?? undefined,
          dueDate: pickDueDate(t) ?? undefined,
          priority: pickPriority(t) ?? undefined,
          status: status ?? undefined,
          actualPoint,
          estimatePoint,
          timeTrackedMs: Math.trunc(timeTrackedMs),
          url,
        },
        update: {
          taskName,
          assignee: u.name,
          assigneeId: u.id,
          spaceId: spaceId ?? undefined,
          startDate: pickStartDate(t) ?? undefined,
          dueDate: pickDueDate(t) ?? undefined,
          priority: pickPriority(t) ?? undefined,
          status: status ?? undefined,
          actualPoint,
          estimatePoint,
          timeTrackedMs: Math.trunc(timeTrackedMs),
          url,
        },
      });
      userUpserts += 1;
      taskUpserts += 1;

      if (spaceId && spaceName) {
        await db.mstSpace.upsert({
          where: { id: spaceId },
          create: {
            id: spaceId,
            name: spaceName,
            status: "Active",
          },
          update: {
            name: spaceName,
          },
        });
      }
    }

    if (intLogMode === "per-user") {
      await db.mstInt.create({
        data: {
          userId: u.id,
          userName: u.name,
          month: null,
          year: null,
          recordCount: userUpserts,
          note: `syncToDb (${rangeLabel}) raw=${allRows.length} dedupe=${Math.max(0, allRows.length - unique.size)} startDateF=${userStartDateFiltered} spaceF=${userSpaceFiltered} assigneeF=${userAssigneeMismatch} final=${userUpserts}`,
        },
      });
      logRows += 1;
    }
  }

  if (intLogMode === "aggregate") {
    await db.mstInt.create({
      data: {
        recordCount: taskUpserts,
        note: `cron sync ${syncRunId} | rawApi=${rawFromApi} dedupe=${dedupeDropped} startDateF=${startDateFiltered} spaceF=${spaceFiltered} assigneeF=${assigneeMismatchFiltered} final=${taskUpserts} | users=${effectiveMembers.length} spaces=${scopedSpaceIds.size} | ${rangeLabel}`,
      },
    });
    logRows = 1;
  }

  const scopeFilteredTotal =
    startDateFiltered + spaceFiltered + assigneeMismatchFiltered;

  const stats: ClickupSyncStats = {
    syncRunId,
    scopedUserCount: activeDbUsers.length,
    scopedSpaceCount: activeDbSpaces.length,
    effectiveMemberCount: effectiveMembers.length,
    effectiveSpaceCount: effectiveSpaces.length,
    rawFromApi,
    dedupeDropped,
    startDateFiltered,
    spaceFiltered,
    assigneeMismatchFiltered,
    scopeFiltered: scopeFilteredTotal,
    finalUpserts: taskUpserts,
    mstIntRowsCreated: logRows,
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

  return {
    kind: "ok",
    teamName,
    filters: { dateFrom: input.dateFrom, dateTo: input.dateTo },
    synced: {
      users: effectiveMembers.length,
      spaces: effectiveSpaces.length,
      tasks: taskUpserts,
      logs: logRows,
    },
    deletedTasks,
    stats,
  };
}
