import { formatHoursFromPointInput } from "~/lib/taskPointHours";

/** ต้องตรงกับ `CREATE_TASK_FOLDERLESS` ใน `clickup` router */
export const FOLDERLESS = "__folderless__";

export type CfRow = {
  id: string;
  name: string;
  type: string;
  hideFromGuests: boolean;
  options: Array<{ value: string; label: string }>;
};

export type TaskDraftRow = {
  rowKey: string;
  editTaskId?: string;
  spaceId: string;
  folderId: string;
  listId: string;
  parentTaskId: string;
  status: string;
  name: string;
  markdownDescription: string;
  assigneeIds: string[];
  startDateYmd: string;
  dueDateYmd: string;
  sprintPoints: string;
  /** ค่า point ที่ผู้ใช้กรอกในคอลัมน์ Est (ส่ง ClickUp เป็น time_estimate = pt × 8 ชม.) */
  estimatePoints: string;
  /** ชั่วโมง actual (แก้ไขได้; เติมอัตโนมัติจาก Pts) */
  actualTimeHours: string;
  cfValues: Record<string, string>;
  attachments: File[];
};

export function newRowKey(): string {
  return crypto.randomUUID();
}

function ymdToMs(ymd: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (!Number.isFinite(y) || !Number.isFinite(mo) || !Number.isFinite(d)) return null;
  const dt = new Date(y, mo - 1, d, 0, 0, 0, 0);
  const t = dt.getTime();
  return Number.isFinite(t) ? t : null;
}

export function createEmptyTaskRow(): TaskDraftRow {
  return {
    rowKey: newRowKey(),
    spaceId: "",
    folderId: "",
    listId: "",
    parentTaskId: "",
    status: "",
    name: "",
    markdownDescription: "",
    assigneeIds: [],
    startDateYmd: "",
    dueDateYmd: "",
    sprintPoints: "",
    estimatePoints: "",
    actualTimeHours: "",
    cfValues: {},
    attachments: [],
  };
}

export function taskDraftFromEditTask(t: {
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
}): TaskDraftRow {
  return {
    rowKey: newRowKey(),
    editTaskId: t.taskId,
    spaceId: t.spaceId,
    folderId: t.folderId,
    listId: t.listId,
    parentTaskId: t.parentTaskId,
    status: t.status,
    name: t.name,
    markdownDescription: t.markdownDescription,
    assigneeIds: [...t.assigneeIds],
    startDateYmd: t.startDateYmd,
    dueDateYmd: t.dueDateYmd,
    sprintPoints: t.sprintPoints,
    estimatePoints: t.estimatePoints,
    actualTimeHours: formatHoursFromPointInput(t.sprintPoints),
    cfValues: { ...t.cfValues },
    attachments: [],
  };
}

/** เติม Est pt + Actual hrs ตาม Pts (ยังแก้แต่ละช่องเองได้ภายหลัง) */
export function fieldsSyncedFromSprintPoints(
  sprintPoints: string,
  cfValues: Record<string, string>,
  customFields: CfRow[],
): Pick<TaskDraftRow, "sprintPoints" | "estimatePoints" | "actualTimeHours" | "cfValues"> {
  return {
    sprintPoints,
    estimatePoints: sprintPoints,
    actualTimeHours: formatHoursFromPointInput(sprintPoints),
    cfValues: applyEstimateMdsFromEstimatePoints(cfValues, customFields, sprintPoints),
  };
}

/** ชื่อ Custom field ตาม ClickUp / `extractEstimatePoint` */
export const ESTIMATE_MDS_CF_NAME = "estimate mds";

export function findEstimateMdsFieldId(customFields: CfRow[]): string | undefined {
  return customFields.find(
    (f) => f.name.trim().toLowerCase() === ESTIMATE_MDS_CF_NAME,
  )?.id;
}

/** คืนค่า Estimate MDs (= point); `""` เมื่อว่าง; `null` เมื่อไม่ใช่ตัวเลข */
export function computeEstimateMdsFromEstimatePoints(
  estimatePoints: string,
): string | null {
  const trimmed = estimatePoints.trim();
  if (trimmed === "") return "";
  const p = Number(trimmed);
  if (!Number.isFinite(p)) return null;
  return String(p);
}

export function applyEstimateMdsFromEstimatePoints(
  cfValues: Record<string, string>,
  customFields: CfRow[],
  estimatePoints: string,
): Record<string, string> {
  const fieldId = findEstimateMdsFieldId(customFields);
  if (!fieldId) return cfValues;
  const mds = computeEstimateMdsFromEstimatePoints(estimatePoints);
  if (mds === null) return cfValues;
  return { ...cfValues, [fieldId]: mds };
}

export function buildCustomFieldUpdatesForRow(
  row: TaskDraftRow,
  customFields: CfRow[],
): { fieldId: string; value: unknown }[] {
  const customFieldUpdates: { fieldId: string; value: unknown }[] = [];
  for (const f of customFields) {
    const raw = row.cfValues[f.id];
    if (raw == null || raw === "") continue;
    if (f.type === "number") {
      const n = Number(raw);
      if (!Number.isFinite(n)) continue;
      customFieldUpdates.push({ fieldId: f.id, value: n });
    } else if (f.type === "date") {
      const ms = ymdToMs(raw);
      if (ms != null) customFieldUpdates.push({ fieldId: f.id, value: ms });
    } else if (f.type === "drop_down") {
      const n = Number(raw);
      customFieldUpdates.push({
        fieldId: f.id,
        value: Number.isFinite(n) ? n : raw,
      });
    } else {
      customFieldUpdates.push({ fieldId: f.id, value: raw });
    }
  }
  return customFieldUpdates;
}
