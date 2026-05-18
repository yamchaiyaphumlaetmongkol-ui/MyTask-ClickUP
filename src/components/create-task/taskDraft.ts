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
  timeEstimateHours: string;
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
    timeEstimateHours: "",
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
  timeEstimateHours: string;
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
    timeEstimateHours: t.timeEstimateHours,
    actualTimeHours: "",
    cfValues: { ...t.cfValues },
    attachments: [],
  };
}

/** ชื่อ Custom field ตาม ClickUp / `extractEstimatePoint` */
export const ESTIMATE_MDS_CF_NAME = "estimate mds";

export function findEstimateMdsFieldId(customFields: CfRow[]): string | undefined {
  return customFields.find(
    (f) => f.name.trim().toLowerCase() === ESTIMATE_MDS_CF_NAME,
  )?.id;
}

/** คืนค่า Estimate MDs จาก Est (ชม.); `""` เมื่อ Est ว่าง; `null` เมื่อ Est ไม่ใช่ตัวเลข */
export function computeEstimateMdsFromEstHours(estHours: string): string | null {
  const trimmed = estHours.trim();
  if (trimmed === "") return "";
  const h = Number(trimmed);
  if (!Number.isFinite(h)) return null;
  return String(h / 8);
}

export function applyEstimateMdsFromEst(
  cfValues: Record<string, string>,
  customFields: CfRow[],
  timeEstimateHours: string,
): Record<string, string> {
  const fieldId = findEstimateMdsFieldId(customFields);
  if (!fieldId) return cfValues;
  const mds = computeEstimateMdsFromEstHours(timeEstimateHours);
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
