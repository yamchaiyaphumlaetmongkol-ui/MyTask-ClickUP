import { Buffer } from "node:buffer";

import {
  extractTeamName,
  mapClickupTeamPayloadToMembers,
} from "~/server/api/lib/clickupMembers";
import { mapClickupSpacesPayload } from "~/server/api/lib/clickupSpaces";
import { env } from "~/env";
import type { Prisma, PrismaClient } from "@prisma/client";

const CLICKUP_API = "https://api.clickup.com/api/v2";

/** ดึงงานย้อนหลัง N วันเมื่อไม่ระบุ dateFrom / dateTo — อิง due date (ClickUp API + ลบใน DB) */
export const CLICKUP_SYNC_DEFAULT_LOOKBACK_DAYS = 190;

/** จำกัด space_ids[] ต่อคำขอเพื่อลดความเสี่ยง URL ยาวเกิน */
export const CLICKUP_SPACE_IDS_CHUNK = 25;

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
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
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
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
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
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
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
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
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
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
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
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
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
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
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
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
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
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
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
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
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
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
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
    const endMs = Date.now();
    const startMs =
      endMs - CLICKUP_SYNC_DEFAULT_LOOKBACK_DAYS * 24 * 60 * 60 * 1000;
    dueDateStartMs = startMs;
    dueDateEndMs = endMs;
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
    deleteWhere.assignees = {
      some: { assigneeId: { in: userIdsForDelete } },
    };
  }
  if (spaceIdsForDelete.length > 0) {
    deleteWhere.spaceId = { in: spaceIdsForDelete };
  }

  if (dueDateStartMs !== undefined || dueDateEndMs !== undefined) {
    deleteWhere.dueDate = {};
    if (dueDateStartMs !== undefined) {
      deleteWhere.dueDate.gte = new Date(dueDateStartMs);
    }
    if (dueDateEndMs !== undefined) {
      deleteWhere.dueDate.lte = new Date(dueDateEndMs);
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
  const maxPagesPerChunk = Math.max(1, input.maxPagesPerUser);

  let totalRawFromApi = 0;
  let totalDedupeDropped = 0;
  let totalDueDateFiltered = 0;
  let totalSpaceFiltered = 0;
  let totalAssigneeMismatchFiltered = 0;
  let totalInserted = 0;
  let totalUpdated = 0;
  let totalFinalUpserts = 0;
  let totalLogRows = 0;

  for (const u of effectiveMembers) {
    console.log(`[ClickUpSync] Syncing user: ${u.name} (${u.id})`);
    const allRows: Record<string, unknown>[] = [];

    // 1. Fetch tasks from ClickUp
    for (const spaceIdChunk of spaceChunks) {
      for (let page = 0; page < maxPagesPerChunk; page += 1) {
        const r = await fetchClickupTeamTasksJson({
          assigneeId: u.id,
          spaceIds: spaceIdChunk,
          dueDateStart:
            dueDateStartMs !== undefined
              ? dueDateStartMs - CLICKUP_TASK_DUE_DATE_GT_LT_PAD_MS
              : undefined,
          dueDateEnd:
            dueDateEndMs !== undefined
              ? dueDateEndMs + CLICKUP_TASK_DUE_DATE_GT_LT_PAD_MS
              : undefined,
          page,
        });
        if (!r.ok) {
          console.error(`[ClickUpSync] Error fetching tasks for user ${u.name}:`, r.body);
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
          }
        }
      }
    }

    const clickupTaskCount = allRows.length;
    totalRawFromApi += clickupTaskCount;

    // 2. Deduplicate
    const unique = new Map<string, Record<string, unknown>>();
    for (const t of allRows) {
      const id = t.id != null ? String(t.id) : "";
      if (id) unique.set(id, t);
    }
    const duplicateCount = Math.max(0, allRows.length - unique.size);
    totalDedupeDropped += duplicateCount;

    // 3. Validate and Standardize
    const validatedTasks: any[] = [];
    let userDueDateFiltered = 0;
    let userSpaceFiltered = 0;
    let userAssigneeMismatch = 0;

    for (const t of unique.values()) {
      const id = t.id != null ? String(t.id) : "";
      if (!id) continue;

      // Validate assignee
      if (!taskPayloadHasAssignee(t, u.id)) {
        userAssigneeMismatch += 1;
        continue;
      }

      // Validate due date range: exclude tasks with no due date; drop when due falls outside range
      const taskDueMs = pickDueDate(t)?.getTime();
      if (dueDateStartMs !== undefined || dueDateEndMs !== undefined) {
        if (taskDueMs == null) {
          userDueDateFiltered += 1;
          continue;
        }
        if (
          (dueDateStartMs !== undefined && taskDueMs < dueDateStartMs) ||
          (dueDateEndMs !== undefined && taskDueMs > dueDateEndMs)
        ) {
          userDueDateFiltered += 1;
          continue;
        }
      }

      // Validate space
      const spaceObj = t.space && typeof t.space === "object" ? (t.space as Record<string, unknown>) : null;
      const spaceId = spaceObj && spaceObj.id != null ? String(spaceObj.id) : null;
      if (scopedSpaceIds.size > 0 && (!spaceId || !scopedSpaceIds.has(spaceId))) {
        userSpaceFiltered += 1;
        continue;
      }

      // Prepare task data
      const taskName = typeof t.name === "string" && t.name.trim() ? t.name : "Untitled";
      const spaceName = spaceObj && typeof spaceObj.name === "string" ? spaceObj.name : null;
      const status = pickClickupTaskStatus(t);
      const estimatePoint = extractEstimatePoint(t);
      const actualPoint = extractActualPoint(t);
      const timeTrackedMs = toNum(t.time_spent);
      const url = typeof t.url === "string" ? t.url : null;

      const assigneeRows = extractClickupAssigneeRows(t);
      const primary = assigneeRows[0];

      validatedTasks.push({
        id,
        taskName,
        assignee: primary?.name,
        assigneeId: primary?.id,
        spaceId: spaceId ?? undefined,
        spaceName, // used for space upsert
        startDate: pickStartDate(t) ?? undefined,
        dueDate: pickDueDate(t) ?? undefined,
        priority: pickPriority(t) ?? undefined,
        status: status ?? undefined,
        actualPoint,
        estimatePoint,
        timeTrackedMs: Math.trunc(timeTrackedMs),
        url,
        assigneeRows,
      });
    }

    const validatedCount = validatedTasks.length;
    totalDueDateFiltered += userDueDateFiltered;
    totalSpaceFiltered += userSpaceFiltered;
    totalAssigneeMismatchFiltered += userAssigneeMismatch;

    console.log(`[ClickUpSync] User: ${u.name} | clickupTaskCount: ${clickupTaskCount} | validated: ${validatedCount} | duplicates: ${duplicateCount}`);

    // Verify count
    if (validatedCount + userDueDateFiltered + userSpaceFiltered + userAssigneeMismatch !== unique.size) {
       console.warn(`[ClickUpSync] Count Mismatch for user ${u.name}: validated(${validatedCount}) + filtered(${userDueDateFiltered + userSpaceFiltered + userAssigneeMismatch}) != unique(${unique.size})`);
    }

    // 4. Save to DB using Transaction
    let userInserted = 0;
    let userUpdated = 0;

    if (validatedTasks.length > 0) {
      // Find existing tasks to distinguish between insert and update
      const existingTasks = await db.mstTask.findMany({
        where: { id: { in: validatedTasks.map((t) => t.id) } },
        select: { id: true },
      });
      const existingIds = new Set(existingTasks.map((et) => et.id));

      // Collect unique spaces to avoid redundant upserts
      const uniqueSpaces = new Map<string, string>();
      for (const t of validatedTasks) {
        if (t.spaceId && t.spaceName) {
          uniqueSpaces.set(t.spaceId, t.spaceName);
        }
      }

      await db.$transaction(
        async (tx) => {
          // 1. Upsert unique spaces first
          for (const [spaceId, spaceName] of uniqueSpaces) {
            await tx.mstSpace.upsert({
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

          // 2. Upsert tasks + assignee rows
          for (const task of validatedTasks) {
            const { spaceName: sn, assigneeRows, ...taskData } = task as {
              spaceName?: string | null;
              assigneeRows: Array<{ id: string; name: string }>;
              id: string;
              taskName: string;
              assignee?: string;
              assigneeId?: string;
              spaceId?: string;
              startDate?: Date;
              dueDate?: Date;
              priority?: string;
              status?: string;
              actualPoint: number;
              estimatePoint: number;
              timeTrackedMs: number;
              url?: string | null;
            };
            await tx.mstTask.upsert({
              where: { id: taskData.id },
              create: taskData,
              update: taskData,
            });

            await tx.mstTaskAssignee.deleteMany({
              where: { taskId: taskData.id },
            });

            if (assigneeRows.length > 0) {
              await tx.mstTaskAssignee.createMany({
                data: assigneeRows.map((r) => ({
                  id: crypto.randomUUID(),
                  taskId: taskData.id,
                  assigneeId: r.id,
                  assigneeName: r.name,
                  spaceId: taskData.spaceId ?? null,
                  spaceName: sn ?? null,
                })),
                skipDuplicates: true,
              });
            }

            if (existingIds.has(taskData.id)) {
              userUpdated += 1;
            } else {
              userInserted += 1;
            }
          }
        },
        { timeout: 60000 }, // Increase timeout to 60s to handle large batches
      );
    }

    totalInserted += userInserted;
    totalUpdated += userUpdated;
    totalFinalUpserts += (userInserted + userUpdated);

    console.log(`[ClickUpSync] User ${u.name} sync result: inserted=${userInserted}, updated=${userUpdated}`);

    if (intLogMode === "per-user") {
      await db.mstInt.create({
        data: {
          userId: u.id,
          userName: u.name,
          month: null,
          year: null,
          recordCount: userInserted + userUpdated,
          note: `syncToDb (${rangeLabel}) api=${clickupTaskCount} dedupe=${duplicateCount} dueDateF=${userDueDateFiltered} spaceF=${userSpaceFiltered} assigneeF=${userAssigneeMismatch} inserted=${userInserted} updated=${userUpdated}`,
        },
      });
      totalLogRows += 1;
    }
  }

  if (intLogMode === "aggregate") {
    await db.mstInt.create({
      data: {
        recordCount: totalFinalUpserts,
        note: `cron sync ${syncRunId} | rawApi=${totalRawFromApi} dedupe=${totalDedupeDropped} dueDateF=${totalDueDateFiltered} spaceF=${totalSpaceFiltered} assigneeF=${totalAssigneeMismatchFiltered} inserted=${totalInserted} updated=${totalUpdated} | users=${effectiveMembers.length} spaces=${scopedSpaceIds.size} | ${rangeLabel}`,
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
    skippedCount: 0,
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
      tasks: totalFinalUpserts,
      logs: totalLogRows,
    },
    deletedTasks,
    stats,
  };
}
