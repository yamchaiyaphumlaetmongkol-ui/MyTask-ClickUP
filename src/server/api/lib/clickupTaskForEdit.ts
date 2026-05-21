import type { PrismaClient } from "@prisma/client";

import { timeEstimateMsToPoints } from "~/lib/taskPointHours";
import {
  extractActualPoint,
  extractEstimatePoint,
  extractClickupAssigneeRows,
  fetchClickupTaskJson,
  pickClickupTaskStatus,
  pickDueDate,
  pickStartDate,
  toNum,
} from "~/server/lib/clickupTaskDbSync";

/** ค่าเดียวกับ create-task `FOLDERLESS` */
export const CREATE_TASK_FOLDERLESS = "__folderless__";

export type TaskForEditDto = {
  taskId: string;
  spaceId: string;
  folderId: string;
  listId: string;
  parentTaskId: string;
  name: string;
  markdownDescription: string;
  status: string;
  assigneeIds: string[];
  startDateYmd: string;
  dueDateYmd: string;
  sprintPoints: string;
  estimatePoints: string;
  cfValues: Record<string, string>;
};

export type TaskForEditResult =
  | { kind: "ok"; task: TaskForEditDto }
  | { kind: "skipped"; message: string }
  | { kind: "error"; status: number; body: string }
  | { kind: "client_error"; message: string };

function dateToLocalYmd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function folderIdFromClickupTask(task: Record<string, unknown>): string {
  const f = task.folder;
  if (f === false || f == null) return CREATE_TASK_FOLDERLESS;
  if (typeof f === "object") {
    const id = (f as Record<string, unknown>).id;
    if (id != null && String(id).trim()) return String(id).trim();
  }
  return CREATE_TASK_FOLDERLESS;
}

function parentTaskIdFromClickupTask(task: Record<string, unknown>): string {
  const p = task.parent;
  if (p == null || p === false) return "";
  if (typeof p === "string" && p.trim()) return p.trim();
  if (typeof p === "object") {
    const id = (p as Record<string, unknown>).id;
    if (id != null) return String(id);
  }
  return "";
}

function customFieldValueString(field: Record<string, unknown>): string {
  const ft = typeof field.type === "string" ? field.type : "";
  const val = field.value;
  if (val == null || val === "") return "";
  if (ft === "drop_down") {
    if (typeof val === "object" && val !== null && "id" in val) {
      const id = (val as Record<string, unknown>).id;
      return id != null ? String(id) : "";
    }
    return String(val);
  }
  if (ft === "date") {
    const ms = toNum(val);
    if (!ms) return "";
    return dateToLocalYmd(new Date(ms));
  }
  if (ft === "number") {
    const n = toNum(val);
    return n ? String(n) : "";
  }
  if (typeof val === "string") return val;
  if (typeof val === "number" || typeof val === "boolean") return String(val);
  return "";
}

export function mapClickupTaskJsonToForEdit(
  task: Record<string, unknown>,
  fallbackTaskId: string,
): TaskForEditDto | { error: string } {
  const spaceObj =
    task.space && typeof task.space === "object"
      ? (task.space as Record<string, unknown>)
      : null;
  const spaceId = spaceObj?.id != null ? String(spaceObj.id) : "";
  if (!spaceId) {
    return { error: "Task ไม่มี space id" };
  }

  const listObj =
    task.list && typeof task.list === "object"
      ? (task.list as Record<string, unknown>)
      : null;
  const listId = listObj?.id != null ? String(listObj.id) : "";
  if (!listId) {
    return { error: "Task ไม่มี list id" };
  }

  const ptsNative = toNum(task.points);
  const ptsCf = extractActualPoint(task);
  const sprintPoints =
    typeof ptsCf === "number" && Number.isFinite(ptsCf) && ptsCf !== 0
      ? String(ptsCf)
      : ptsNative
        ? String(ptsNative)
        : "";

  const mds = extractEstimatePoint(task);
  const teMs = toNum(task.time_estimate);
  const fromTe = timeEstimateMsToPoints(teMs);
  const estimatePoints =
    mds > 0
      ? String(mds)
      : fromTe != null
        ? String(fromTe)
        : "";

  const cfValues: Record<string, string> = {};
  const fields = task.custom_fields;
  if (Array.isArray(fields)) {
    for (const item of fields) {
      if (!item || typeof item !== "object") continue;
      const f = item as Record<string, unknown>;
      const fid = f.id != null ? String(f.id) : "";
      if (!fid) continue;
      const v = customFieldValueString(f);
      if (v !== "") cfValues[fid] = v;
    }
  }

  const sd = pickStartDate(task);
  const dd = pickDueDate(task);

  return {
    taskId: task.id != null ? String(task.id) : fallbackTaskId,
    spaceId,
    folderId: folderIdFromClickupTask(task),
    listId,
    parentTaskId: parentTaskIdFromClickupTask(task),
    name: typeof task.name === "string" ? task.name : "",
    markdownDescription:
      typeof task.markdown_description === "string"
        ? task.markdown_description
        : typeof task.description === "string"
          ? task.description
          : "",
    status: pickClickupTaskStatus(task) ?? "",
    assigneeIds: extractClickupAssigneeRows(task).map((a) => a.id),
    startDateYmd: sd ? dateToLocalYmd(sd) : "",
    dueDateYmd: dd ? dateToLocalYmd(dd) : "",
    sprintPoints,
    estimatePoints,
    cfValues,
  };
}

/** โหลด task เดียวจาก ClickUp + ตรวจ space อยู่ใน MST ที่ Active */
export async function loadTaskForEdit(
  db: PrismaClient,
  taskId: string,
  activeSpaceIds?: ReadonlySet<string>,
): Promise<TaskForEditResult> {
  const id = taskId.trim();
  const r = await fetchClickupTaskJson(id);
  if (!r.ok) {
    if (r.skipped) return { kind: "skipped", message: r.skipped };
    return { kind: "error", status: r.status ?? 0, body: r.body ?? "" };
  }
  const task =
    r.data && typeof r.data === "object" ? (r.data as Record<string, unknown>) : null;
  if (!task) {
    return { kind: "error", status: 0, body: "empty task payload" };
  }

  const mapped = mapClickupTaskJsonToForEdit(task, id);
  if ("error" in mapped) {
    return { kind: "client_error", message: mapped.error };
  }

  if (activeSpaceIds) {
    if (!activeSpaceIds.has(mapped.spaceId)) {
      return {
        kind: "client_error",
        message: "Space ของ Task นี้ไม่ได้อยู่ใน scope (Active)",
      };
    }
  } else {
    const allowed = await db.mstSpace.findFirst({
      where: { id: mapped.spaceId, status: "Active" },
      select: { id: true },
    });
    if (!allowed) {
      return {
        kind: "client_error",
        message: "Space ของ Task นี้ไม่ได้อยู่ใน scope (Active)",
      };
    }
  }

  return { kind: "ok", task: mapped };
}
