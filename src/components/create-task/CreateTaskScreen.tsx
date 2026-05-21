"use client";

import Head from "next/head";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { AppCard, useAlert } from "~/components/ui";
import { api } from "~/utils/api";

import { CreateTaskGridRow } from "./CreateTaskGridRow";
import {
  buildCustomFieldUpdatesForRow,
  createEmptyTaskRow,
  type CfRow,
  type TaskDraftRow,
  taskDraftFromEditTask,
} from "./taskDraft";

const MAX_EDIT_TASK_IDS = 20;
const MAX_GRID_ROWS = 20;
const MAX_SYNC_SPACES = 10;

function formatLocalYmd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function monthRangeYmd(): { from: string; to: string } {
  const now = new Date();
  const first = new Date(now.getFullYear(), now.getMonth(), 1);
  const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  return { from: formatLocalYmd(first), to: formatLocalYmd(last) };
}

/** Due from/to (sync) = วันที่ due น้อยสุด / มากสุด จากแถวในตาราง */
function dueDateSyncRangeFromYmds(ymds: string[]): { from: string; to: string } | null {
  const msList: number[] = [];
  for (const ymd of ymds) {
    const trimmed = ymd.trim();
    if (!trimmed) continue;
    const ms = ymdToMs(trimmed);
    if (ms != null) msList.push(ms);
  }
  if (msList.length === 0) return null;
  const min = Math.min(...msList);
  const max = Math.max(...msList);
  return {
    from: formatLocalYmd(new Date(min)),
    to: formatLocalYmd(new Date(max)),
  };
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

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => {
      const s = String(r.result ?? "");
      const i = s.indexOf(",");
      resolve(i >= 0 ? s.slice(i + 1) : s);
    };
    r.onerror = () => reject(new Error("read file failed"));
    r.readAsDataURL(file);
  });
}

function parseEditTaskIds(router: {
  query: Record<string, string | string[] | undefined>;
}): string[] {
  const rawIds = router.query.taskIds;
  const decodePart = (s: string) => {
    const t = s.trim();
    if (!t) return "";
    try {
      return decodeURIComponent(t);
    } catch {
      return t;
    }
  };
  if (typeof rawIds === "string" && rawIds.trim()) {
    return rawIds
      .split(",")
      .map(decodePart)
      .filter(Boolean)
      .slice(0, MAX_EDIT_TASK_IDS);
  }
  if (Array.isArray(rawIds) && rawIds[0]) {
    return rawIds[0]
      .split(",")
      .map(decodePart)
      .filter(Boolean)
      .slice(0, MAX_EDIT_TASK_IDS);
  }
  const rawId = router.query.taskId;
  const single =
    typeof rawId === "string"
      ? rawId.trim()
      : Array.isArray(rawId)
        ? (rawId[0] ?? "").trim()
        : "";
  return single ? [single] : [];
}

function syncUserIdFromRows(rows: TaskDraftRow[]): string {
  const singles = rows.map((r) =>
    r.assigneeIds.length === 1 ? r.assigneeIds[0]! : null,
  );
  const first = singles[0];
  if (first && singles.every((s) => s === first)) return first;
  return "all";
}

async function fetchCfRowsByListId(
  utils: ReturnType<typeof api.useUtils>,
  listIds: string[],
): Promise<Map<string, CfRow[]>> {
  const uniq = [...new Set(listIds.filter(Boolean))];
  if (uniq.length === 0) return new Map();

  const bundle = await utils.client.clickup.createTaskGetListsBundle.query({
    listIds: uniq,
  });
  const map = new Map<string, CfRow[]>();
  if (bundle.kind !== "ok") {
    for (const lid of uniq) map.set(lid, []);
    return map;
  }
  for (const lid of uniq) {
    const entry = bundle.byListId[lid];
    if (entry?.details.kind === "ok") {
      map.set(
        lid,
        entry.details.customFields.filter((f) => !f.hideFromGuests),
      );
    } else {
      map.set(lid, []);
    }
  }
  return map;
}

/** อัปเดตหลายแถวพร้อมกัน — จำกัดจำนวน concurrent ไป ClickUp */
async function runWithConcurrency<T>(
  items: readonly T[],
  limit: number,
  worker: (item: T, index: number) => Promise<void>,
): Promise<void> {
  if (items.length === 0) return;
  const cap = Math.max(1, Math.min(limit, items.length));
  let next = 0;
  async function runner() {
    for (;;) {
      const i = next++;
      if (i >= items.length) return;
      await worker(items[i]!, i);
    }
  }
  await Promise.all(Array.from({ length: cap }, () => runner()));
}

export function CreateTaskScreen() {
  const router = useRouter();
  const editTaskIds = useMemo(
    () => parseEditTaskIds(router),
    [router.query.taskId, router.query.taskIds],
  );
  const editIdsKey = editTaskIds.join("|");
  const primaryEditId = editTaskIds[0] ?? "";
  const isMultiEdit = editTaskIds.length > 1;
  const isEditMode = editTaskIds.length > 0;

  const { showAlert } = useAlert();
  const { status: sessionStatus } = useSession();

  const appliedDefaultAssignee = useRef(false);

  const [rows, setRows] = useState<TaskDraftRow[]>(() => [createEmptyTaskRow()]);
  const [bulkHydrating, setBulkHydrating] = useState(false);
  const fileInputRefs = useRef<Partial<Record<string, HTMLInputElement | null>>>(
    {},
  );

  const initialRange = useMemo(() => monthRangeYmd(), []);
  const [dueFrom, setDueFrom] = useState<string>(initialRange.from);
  const [dueTo, setDueTo] = useState<string>(initialRange.to);

  const rowDueDatesKey = useMemo(
    () => rows.map((r) => r.dueDateYmd.trim()).join("|"),
    [rows],
  );

  useEffect(() => {
    const fromRows = dueDateSyncRangeFromYmds(rows.map((r) => r.dueDateYmd));
    if (fromRows) {
      setDueFrom(fromRows.from);
      setDueTo(fromRows.to);
      return;
    }
    if (!isEditMode) {
      const month = monthRangeYmd();
      setDueFrom(month.from);
      setDueTo(month.to);
    }
  }, [rowDueDatesKey, isEditMode]);

  const me = api.userIdentity.getMe.useQuery(undefined, {
    enabled: sessionStatus === "authenticated",
    staleTime: 15_000,
    refetchOnWindowFocus: false,
  });

  const utils = api.useUtils();

  const spacesQ = api.clickup.createTaskGetSpaces.useQuery(undefined, {
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  });
  const assigneesQ = api.clickup.createTaskGetAssignees.useQuery(undefined, {
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  });

  const taskForEditQ = api.clickup.getTaskForEdit.useQuery(
    { taskId: primaryEditId },
    {
      enabled: editTaskIds.length === 1 && Boolean(primaryEditId),
      staleTime: 0,
      gcTime: 5 * 60_000,
      refetchOnMount: "always",
      refetchOnWindowFocus: false,
    },
  );

  const hydratedSingleEditKeyRef = useRef<string>("");
  const prevEditIdsKeyRef = useRef<string>("");

  useEffect(() => {
    const prev = prevEditIdsKeyRef.current;
    prevEditIdsKeyRef.current = editIdsKey;
    if (prev && !editIdsKey) {
      hydratedSingleEditKeyRef.current = "";
      appliedDefaultAssignee.current = false;
      const range = monthRangeYmd();
      setRows([createEmptyTaskRow()]);
      setDueFrom(range.from);
      setDueTo(range.to);
    }
  }, [editIdsKey]);

  useEffect(() => {
    if (editTaskIds.length !== 1) {
      hydratedSingleEditKeyRef.current = "";
      return;
    }
    const id = primaryEditId;
    const d = taskForEditQ.data;
    if (!d || d.kind !== "ok") return;
    if (hydratedSingleEditKeyRef.current === id) return;
    const t = d.task;
    hydratedSingleEditKeyRef.current = id;
    appliedDefaultAssignee.current = true;

    setRows([taskDraftFromEditTask(t)]);
  }, [editTaskIds.length, primaryEditId, taskForEditQ.data]);

  useEffect(() => {
    if (editTaskIds.length <= 1) {
      setBulkHydrating(false);
      return;
    }
    let cancelled = false;
    setBulkHydrating(true);
    hydratedSingleEditKeyRef.current = "";
    void (async () => {
      try {
        const batch = await utils.client.clickup.getTasksForEdit.query({
          taskIds: editTaskIds,
        });
        if (cancelled) return;
        if (batch.kind !== "ok" || batch.tasks.length === 0) {
          showAlert("โหลดงานสำหรับแก้ไขไม่สำเร็จ", "error");
          setRows([createEmptyTaskRow()]);
          setBulkHydrating(false);
          return;
        }
        if (batch.failures.length > 0) {
          showAlert(
            `โหลดได้ ${batch.tasks.length} งาน, ล้มเหลว ${batch.failures.length} งาน`,
            "warning",
          );
        }
        setRows(batch.tasks.map((t) => taskDraftFromEditTask(t)));
        appliedDefaultAssignee.current = true;
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "โหลดงานล้มเหลว";
        showAlert(msg, "error");
        setRows([createEmptyTaskRow()]);
      } finally {
        if (!cancelled) setBulkHydrating(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [editIdsKey, editTaskIds, showAlert, utils.client.clickup.getTaskForEdit]);

  useEffect(() => {
    if (isEditMode) return;
    if (appliedDefaultAssignee.current) return;
    if (!me.isSuccess) return;
    appliedDefaultAssignee.current = true;
    const id = me.data?.mstUserPreview?.id;
    if (!id) return;
    setRows((prev) => {
      if (prev.length !== 1) return prev;
      const r0 = prev[0]!;
      if (r0.assigneeIds.length > 0) return prev;
      return [{ ...r0, assigneeIds: [id] }];
    });
  }, [me.isSuccess, me.data?.mstUserPreview?.id, isEditMode]);

  const spaceItems = useMemo(
    () =>
      (spacesQ.data?.spaces ?? []).map((s: { id: string; name: string }) => ({
        id: s.id,
        label: s.name,
        meta: s.id,
      })),
    [spacesQ.data?.spaces],
  );

  const spaceLabel = useCallback(
    (id: string) => {
      if (!id) return "—";
      return spaceItems.find((x: { id: string; label: string }) => x.id === id)
        ?.label ?? id;
    },
    [spaceItems],
  );

  const members = assigneesQ.data?.kind === "ok" ? assigneesQ.data.members : [];

  const uniqueListIds = useMemo(
    () => [...new Set(rows.map((r) => r.listId.trim()).filter(Boolean))],
    [rows],
  );

  const listsBundleQ = api.clickup.createTaskGetListsBundle.useQuery(
    { listIds: uniqueListIds },
    {
      enabled: uniqueListIds.length > 0,
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    },
  );

  const patchRow = useCallback((rowKey: string, patch: Partial<TaskDraftRow>) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.rowKey !== rowKey) return r;
        let next: TaskDraftRow = { ...r, ...patch };
        if (patch.spaceId !== undefined && patch.spaceId !== r.spaceId) {
          next = {
            ...next,
            folderId: "",
            listId: "",
            parentTaskId: "",
            status: "",
            cfValues: {},
          };
        } else if (patch.folderId !== undefined && patch.folderId !== r.folderId) {
          next = {
            ...next,
            listId: "",
            parentTaskId: "",
            status: "",
            cfValues: {},
          };
        } else if (patch.listId !== undefined && patch.listId !== r.listId) {
          next = {
            ...next,
            parentTaskId: "",
            status: "",
            cfValues: {},
          };
        }
        return next;
      }),
    );
  }, []);

  const assigneeAddItemsFor = useCallback(
    (assigneeIds: string[]) =>
      members
        .filter((m) => !assigneeIds.includes(m.id))
        .map((m) => ({
          id: m.id,
          label: m.name,
          meta: m.id,
          imageUrl: m.profilePictureUrl ?? null,
        })),
    [members],
  );

  const createMutation = api.clickup.createTask.useMutation();
  const updateMutation = api.clickup.updateTask.useMutation();
  const waitReflectMutation = api.clickup.waitTaskReflectsUpdate.useMutation();
  const syncMutation = api.clickup.syncToDb.useMutation();
  const syncTasksByIdsMutation = api.clickup.syncTasksByIdsToDb.useMutation();
  const saveInFlightRef = useRef(false);
  const [isSaving, setIsSaving] = useState(false);

  /** กลับ Overview ทันที — ไม่รอ ClickUp / sync ทั้ง space */
  const goToOverviewAndRefresh = () => {
    void router.push("/");
    void utils.taskDashboard.getPersonTaskOverview.invalidate();
  };

  /** อัปเดต MST เฉพาะงานที่เพิ่ง save (background) ให้ Overview สะท้อนค่าใหม่ */
  const pushTasksToDbInBackground = (taskIds: string[]) => {
    const ids = [...new Set(taskIds.filter(Boolean))];
    if (ids.length === 0) return;
    void syncTasksByIdsMutation
      .mutateAsync({ taskIds: ids })
      .then((res) => {
        if (res.kind === "skipped") {
          showAlert(res.message, "warning");
          return;
        }
        if (res.failedTaskIds.length > 0) {
          showAlert(
            `อัปเดต DB ${res.synced} งาน, ไม่สำเร็จ ${res.failedTaskIds.length} งาน`,
            "warning",
          );
        }
        void utils.taskDashboard.getPersonTaskOverview.invalidate();
      })
      .catch(() => {
        showAlert(
          "อัปเดต MST จาก ClickUp ไม่สำเร็จ — ข้อมูล Overview อาจยังไม่ตรงจนกว่าจะ Sync",
          "warning",
        );
      });
  };

  const toggleAssigneeRow = (rowKey: string, memberId: string) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.rowKey !== rowKey) return r;
        const next = r.assigneeIds.includes(memberId)
          ? r.assigneeIds.filter((x) => x !== memberId)
          : [...r.assigneeIds, memberId];
        return { ...r, assigneeIds: next };
      }),
    );
  };

  const addTaskRow = () => {
    if (!isEditMode && rows.length >= MAX_GRID_ROWS) {
      showAlert(`เพิ่มได้สูงสุด ${MAX_GRID_ROWS} แถว`, "warning");
      return;
    }
    const meId = me.data?.mstUserPreview?.id;
    setRows((prev) => {
      const template = prev.length > 0 ? prev[prev.length - 1]! : null;
      const base = createEmptyTaskRow();
      if (!isEditMode && template) {
        return [
          ...prev,
          {
            ...base,
            spaceId: template.spaceId,
            folderId: template.folderId,
            listId: template.listId,
            parentTaskId: template.parentTaskId,
            status: template.status,
            assigneeIds: meId ? [meId] : [],
          },
        ];
      }
      if (!isEditMode && meId) {
        return [...prev, { ...base, assigneeIds: [meId] }];
      }
      return [...prev, base];
    });
  };

  const removeTaskRow = (rowKey: string) => {
    setRows((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((r) => r.rowKey !== rowKey);
    });
  };

  const buildAttachmentsPayloadForRow = async (row: TaskDraftRow) => {
    const attPayload: { filename: string; contentType: string; base64: string }[] =
      [];
    for (const file of row.attachments) {
      if (!file.type.startsWith("image/")) continue;
      try {
        const base64 = await fileToBase64(file);
        attPayload.push({
          filename: file.name,
          contentType: file.type || "image/png",
          base64,
        });
      } catch {
        showAlert(`อ่านไฟล์ ${file.name} ไม่สำเร็จ`, "error");
        return null;
      }
    }
    return attPayload;
  };

  const runSyncForSpaces = async (
    spaceIdsFromRows: string[],
    rowsForSync: TaskDraftRow[],
  ) => {
    const fromMs = ymdToMs(dueFrom);
    const toMs = ymdToMs(dueTo);
    const from = fromMs ? dueFrom : "";
    const to = toMs ? dueTo : "";
    const syncUserId = syncUserIdFromRows(rowsForSync);
    const unique = [...new Set(spaceIdsFromRows.filter(Boolean))];
    const capped = unique.slice(0, MAX_SYNC_SPACES);
    if (unique.length > MAX_SYNC_SPACES) {
      showAlert(
        `มี Space มากกว่า ${MAX_SYNC_SPACES} จะ Sync เฉพาะ ${capped.length} Space แรก`,
        "warning",
      );
    }
    const parts: string[] = [];
    let hadHardError = false;
    for (const sid of capped) {
      const syncRes = await syncMutation.mutateAsync({
        userId: syncUserId,
        spaceId: sid,
        dateFrom: from,
        dateTo: to,
        maxPagesPerUser: 10,
      });
      if (syncRes.kind === "ok") {
        parts.push(
          `${spaceLabel(sid).slice(0, 24)}: tasks ${syncRes.synced.tasks}, logs ${syncRes.synced.logs}`,
        );
      } else if (syncRes.kind === "skipped") {
        parts.push(`${spaceLabel(sid).slice(0, 24)}: ข้าม — ${syncRes.message}`);
      } else {
        hadHardError = true;
        parts.push(
          `${spaceLabel(sid).slice(0, 24)}: ผิดพลาด [${syncRes.status}] ${syncRes.body}`,
        );
      }
    }
    if (parts.length > 0) {
      showAlert(parts.join(" | "), hadHardError ? "warning" : "success");
    }
  };

  const onCreateAll = async (rowSnapshot: TaskDraftRow[]) => {
    for (let i = 0; i < rowSnapshot.length; i++) {
      const row = rowSnapshot[i]!;
      if (!row.spaceId) {
        showAlert(`แถว ${i + 1}: กรุณาเลือก Space`, "warning");
        return;
      }
      if (!row.folderId) {
        showAlert(`แถว ${i + 1}: กรุณาเลือก Folder (หรือ Folderless)`, "warning");
        return;
      }
      if (!row.listId) {
        showAlert(`แถว ${i + 1}: กรุณาเลือก List`, "warning");
        return;
      }
      if (!row.name.trim()) {
        showAlert(`แถว ${i + 1}: กรุณากรอกชื่อ Task`, "warning");
        return;
      }
    }

    const cfByList = await fetchCfRowsByListId(
      utils,
      rowSnapshot.map((r) => r.listId),
    );

    let okCount = 0;
    let failCount = 0;
    const failLines: string[] = [];
    const savedTaskIds: string[] = [];

    for (let i = 0; i < rowSnapshot.length; i++) {
      const row = rowSnapshot[i]!;
      const startMs = row.startDateYmd ? ymdToMs(row.startDateYmd) : null;
      const dueMs = row.dueDateYmd ? ymdToMs(row.dueDateYmd) : null;

      let pts: number | undefined;
      if (row.sprintPoints.trim() !== "") {
        const n = Number(row.sprintPoints);
        if (!Number.isFinite(n)) {
          failCount++;
          failLines.push(`แถว ${i + 1}: Sprint Pts ต้องเป็นตัวเลข`);
          continue;
        }
        pts = n;
      }

      let timeEstimateMs: number | undefined;
      if (row.timeEstimateHours.trim() !== "") {
        const h = Number(row.timeEstimateHours);
        if (!Number.isFinite(h) || h < 0) {
          failCount++;
          failLines.push(`แถว ${i + 1}: Est. (hrs) ต้องเป็นตัวเลข`);
          continue;
        }
        timeEstimateMs = Math.round(h * 3600000);
      }

      let actualTimeMs: number | undefined;
      if (row.actualTimeHours.trim() !== "") {
        const h = Number(row.actualTimeHours);
        if (!Number.isFinite(h) || h < 0) {
          failCount++;
          failLines.push(`แถว ${i + 1}: Actual (hrs) ต้องเป็นตัวเลข`);
          continue;
        }
        actualTimeMs = Math.round(h * 3600000);
      }

      const cfs = cfByList.get(row.listId) ?? [];
      const customFieldUpdates = buildCustomFieldUpdatesForRow(row, cfs);
      const attPayload = await buildAttachmentsPayloadForRow(row);
      if (attPayload === null) return;

      try {
        const created = await createMutation.mutateAsync({
          spaceId: row.spaceId,
          listId: row.listId,
          name: row.name.trim(),
          markdownDescription: row.markdownDescription.trim()
            ? row.markdownDescription.trim()
            : undefined,
          status: row.status.trim() ? row.status.trim() : undefined,
          assigneeIds: row.assigneeIds,
          startDateMs: startMs ?? undefined,
          dueDateMs: dueMs ?? undefined,
          points: pts,
          timeEstimateMs,
          parentTaskId: row.parentTaskId.trim() || undefined,
          customFieldUpdates,
          actualTimeMs,
          attachments: attPayload,
        });

        if (created.kind !== "ok") {
          failCount++;
          if (created.kind === "skipped") {
            failLines.push(`แถว ${i + 1}: ${created.message}`);
          } else if (created.kind === "client_error") {
            failLines.push(`แถว ${i + 1}: ${created.message}`);
          } else {
            failLines.push(`แถว ${i + 1}: [${created.status}] ${created.body}`);
          }
          continue;
        }

        okCount++;
        savedTaskIds.push(created.task.id);
        if (created.warnings.length > 0) {
          failLines.push(
            `แถว ${i + 1}: คำเตือน ${created.warnings.slice(0, 2).join(" | ")}`,
          );
        }
      } catch (err: unknown) {
        failCount++;
        failLines.push(
          `แถว ${i + 1}: ${err instanceof Error ? err.message : "เกิดข้อผิดพลาด"}`,
        );
      }
    }

    if (failCount === 0 && okCount > 0) {
      showAlert(`สร้าง Task สำเร็จ ${okCount} รายการ`, "success");
    } else if (okCount > 0 && failCount > 0) {
      showAlert(
        `สร้างสำเร็จ ${okCount} รายการ, ล้มเหลว ${failCount} รายการ${failLines.length ? ` — ${failLines.slice(0, 3).join("; ")}` : ""}`,
        "warning",
      );
    } else if (okCount === 0 && failCount > 0) {
      showAlert(
        `สร้างไม่สำเร็จทั้งหมด (${failCount})${failLines.length ? ` — ${failLines.slice(0, 4).join("; ")}` : ""}`,
        "error",
      );
    }

    if (okCount > 0) {
      pushTasksToDbInBackground(savedTaskIds);
      goToOverviewAndRefresh();
    }
  };

  const onUpdateAll = async (rowSnapshot: TaskDraftRow[]) => {
    for (let i = 0; i < rowSnapshot.length; i++) {
      const row = rowSnapshot[i]!;
      if (!row.editTaskId) {
        showAlert(`แถว ${i + 1}: ไม่มี task id สำหรับแก้ไข`, "error");
        return;
      }
      if (!row.spaceId) {
        showAlert(`แถว ${i + 1}: ไม่มี Space`, "error");
        return;
      }
      if (!row.name.trim()) {
        showAlert(`แถว ${i + 1}: กรุณากรอกชื่อ Task`, "warning");
        return;
      }
    }

    const cfByList = await fetchCfRowsByListId(
      utils,
      rowSnapshot.map((r) => r.listId),
    );

    const skipWaitReflect = rowSnapshot.length > 1;
    const outcomes: Array<
      | { ok: true; i: number; spaceId: string; failLines: string[] }
      | { ok: false; i: number; failLine: string }
      | { abort: true }
    > = [];

    await runWithConcurrency(rowSnapshot, 3, async (row, i) => {
      const editTaskId = row.editTaskId!;

      const startDateMsPayload =
        row.startDateYmd.trim() === ""
          ? null
          : (() => {
              const ms = ymdToMs(row.startDateYmd);
              return ms != null ? ms : undefined;
            })();
      const dueDateMsPayload =
        row.dueDateYmd.trim() === ""
          ? null
          : (() => {
              const ms = ymdToMs(row.dueDateYmd);
              return ms != null ? ms : undefined;
            })();

      let pts: number | undefined;
      if (row.sprintPoints.trim() !== "") {
        const n = Number(row.sprintPoints);
        if (!Number.isFinite(n)) {
          outcomes.push({ ok: false, i, failLine: `แถว ${i + 1}: Sprint Pts ต้องเป็นตัวเลข` });
          return;
        }
        pts = n;
      }

      let timeEstimateMsPayload: number | null | undefined;
      if (row.timeEstimateHours.trim() === "") {
        timeEstimateMsPayload = null;
      } else {
        const h = Number(row.timeEstimateHours);
        if (!Number.isFinite(h) || h < 0) {
          outcomes.push({ ok: false, i, failLine: `แถว ${i + 1}: Est. (hrs) ต้องเป็นตัวเลข` });
          return;
        }
        timeEstimateMsPayload = Math.round(h * 3600000);
      }

      const cfs = cfByList.get(row.listId) ?? [];
      const customFieldUpdates = buildCustomFieldUpdatesForRow(row, cfs);
      const attPayload = await buildAttachmentsPayloadForRow(row);
      if (attPayload === null) {
        outcomes.push({ abort: true });
        return;
      }

      const rowFailLines: string[] = [];

      try {
        const updated = await updateMutation.mutateAsync({
          taskId: editTaskId,
          spaceId: row.spaceId,
          name: row.name.trim(),
          markdownDescription: row.markdownDescription.trim()
            ? row.markdownDescription.trim()
            : undefined,
          status: row.status.trim() ? row.status.trim() : undefined,
          assigneeIds: row.assigneeIds,
          startDateMs: startDateMsPayload,
          dueDateMs: dueDateMsPayload,
          points: pts,
          timeEstimateMs: timeEstimateMsPayload,
          customFieldUpdates,
          attachments: attPayload,
        });

        if (updated.kind !== "ok") {
          if (updated.kind === "skipped") {
            outcomes.push({ ok: false, i, failLine: `แถว ${i + 1}: ${updated.message}` });
          } else if (updated.kind === "client_error") {
            outcomes.push({ ok: false, i, failLine: `แถว ${i + 1}: ${updated.message}` });
          } else {
            outcomes.push({
              ok: false,
              i,
              failLine: `แถว ${i + 1}: [${updated.status}] ${updated.body}`,
            });
          }
          return;
        }

        if (updated.warnings.length > 0) {
          rowFailLines.push(
            `แถว ${i + 1}: คำเตือน ${updated.warnings.slice(0, 2).join(" | ")}`,
          );
        }

        if (!skipWaitReflect) {
          const expected: {
            name: string;
            status: string;
            assigneeIds: string[];
            startDateMs?: number | null;
            dueDateMs?: number | null;
            points?: number;
            timeEstimateMs?: number | null;
          } = {
            name: row.name.trim(),
            status: row.status.trim(),
            assigneeIds: [...row.assigneeIds],
          };
          if (startDateMsPayload !== undefined) {
            expected.startDateMs = startDateMsPayload;
          }
          if (dueDateMsPayload !== undefined) {
            expected.dueDateMs = dueDateMsPayload;
          }
          if (pts !== undefined) {
            expected.points = pts;
          }
          if (timeEstimateMsPayload !== undefined) {
            expected.timeEstimateMs = timeEstimateMsPayload;
          }

          try {
            const wr = await waitReflectMutation.mutateAsync({
              taskId: editTaskId,
              spaceId: row.spaceId,
              expected,
            });
            if (wr.kind === "client_error") {
              showAlert(wr.message, "warning");
            } else if (wr.kind === "skipped") {
              showAlert(wr.message, "warning");
            } else if (wr.kind === "error") {
              showAlert(`ตรวจสอบ ClickUp ไม่สำเร็จ [${wr.status}]: ${wr.body}`, "warning");
            } else if (!wr.matched) {
              rowFailLines.push(
                `แถว ${i + 1}: ClickUp ยังไม่สะท้อนค่าครบภายใน ${wr.attempts} ครั้ง (${wr.detail ?? "unknown"}) — จะ Sync แบบ best-effort`,
              );
            }
          } catch {
            rowFailLines.push("ตรวจสอบ ClickUp ล้มเหลว — จะ Sync แบบ best-effort");
          }
        }

        outcomes.push({ ok: true, i, spaceId: row.spaceId, failLines: rowFailLines });
      } catch (err: unknown) {
        outcomes.push({
          ok: false,
          i,
          failLine: `แถว ${i + 1}: ${err instanceof Error ? err.message : "เกิดข้อผิดพลาด"}`,
        });
      }
    });

    if (outcomes.some((o) => "abort" in o && o.abort)) return;

    let okCount = 0;
    let failCount = 0;
    const failLines: string[] = [];
    const savedTaskIds: string[] = [];

    for (const o of outcomes) {
      if ("abort" in o) continue;
      if (o.ok) {
        okCount++;
        const row = rowSnapshot[o.i];
        if (row?.editTaskId) savedTaskIds.push(row.editTaskId);
        failLines.push(...o.failLines);
      } else {
        failCount++;
        failLines.push(o.failLine);
      }
    }

    if (failCount === 0 && okCount > 0) {
      showAlert(`อัปเดต Task สำเร็จ ${okCount} รายการ`, "success");
    } else if (okCount > 0 && failCount > 0) {
      showAlert(
        `อัปเดตสำเร็จ ${okCount} รายการ, ล้มเหลว ${failCount} รายการ${failLines.length ? ` — ${failLines.slice(0, 3).join("; ")}` : ""}`,
        "warning",
      );
    } else if (okCount === 0 && failCount > 0) {
      showAlert(
        `อัปเดตไม่สำเร็จทั้งหมด (${failCount})${failLines.length ? ` — ${failLines.slice(0, 4).join("; ")}` : ""}`,
        "error",
      );
    }

    if (okCount > 0) {
      pushTasksToDbInBackground(savedTaskIds);
      goToOverviewAndRefresh();
    }
  };

  const onSave = async () => {
    if (saveInFlightRef.current) return;
    saveInFlightRef.current = true;
    setIsSaving(true);
    try {
      const rowSnapshot = rows;
      const allCreate = rowSnapshot.every((r) => !r.editTaskId);
      const allEdit = rowSnapshot.every((r) => Boolean(r.editTaskId));
      if (!allCreate && !allEdit) {
        showAlert("ไม่สามารถปนโหมดสร้างและแก้ไขในรอบเดียวกันได้", "warning");
        return;
      }
      if (allCreate) await onCreateAll(rowSnapshot);
      else await onUpdateAll(rowSnapshot);
    } finally {
      saveInFlightRef.current = false;
      setIsSaving(false);
    }
  };

  const isSubTask = rows.some((r) => Boolean(r.parentTaskId));

  const editHydrating =
    (editTaskIds.length === 1 &&
      Boolean(primaryEditId) &&
      taskForEditQ.isLoading) ||
    (isMultiEdit && bulkHydrating);
  const editTaskForEditData = taskForEditQ.data;
  const editLoadFailed =
    editTaskIds.length === 1 &&
    Boolean(primaryEditId) &&
    !taskForEditQ.isLoading &&
    editTaskForEditData != null &&
    editTaskForEditData.kind !== "ok";
  const editLoadFailedMessage =
    editTaskForEditData?.kind === "skipped"
      ? editTaskForEditData.message
      : editTaskForEditData?.kind === "client_error"
        ? editTaskForEditData.message
        : editTaskForEditData?.kind === "error"
          ? `[${editTaskForEditData.status}] ${editTaskForEditData.body}`
          : "โหลดงานไม่สำเร็จ";

  const singleEditNotReady =
    editTaskIds.length === 1 &&
    Boolean(primaryEditId) &&
    (taskForEditQ.isLoading ||
      editLoadFailed ||
      !editTaskForEditData ||
      editTaskForEditData.kind !== "ok");

  const createLocationBlocked =
    !isEditMode &&
    rows.some((r) => !r.spaceId || !r.folderId || !r.listId);

  const saveDisabled =
    isSaving ||
    rows.some((r) => !r.name.trim()) ||
    createLocationBlocked ||
    createMutation.isPending ||
    updateMutation.isPending ||
    waitReflectMutation.isPending ||
    syncMutation.isPending ||
    (isMultiEdit && bulkHydrating) ||
    singleEditNotReady;

  return (
    <div className="mx-auto w-full max-w-[95vw] space-y-6 px-4 py-10 xl:max-w-7xl">
      <Head>
        <title>{isEditMode ? "Update task" : "Create task"}</title>
      </Head>
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {isEditMode ? "Update Task" : "Create Task"}
        </h1>
        <p className="text-sm text-slate-600">
          {isEditMode
            ? isMultiEdit
              ? `โหลด ${editTaskIds.length} งานจาก ClickUp · Save → Overview (DB)`
              : "โหลดจาก ClickUp · Save → Overview (DB)"
            : "สร้างใน ClickUp · Overview อ่านจาก DB"}
        </p>
      </header>

      {editHydrating ? (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
          กำลังโหลดข้อมูลงานจาก ClickUp…
        </p>
      ) : null}

      {editLoadFailed ? (
        <AppCard className="border-rose-200 bg-rose-50/60 p-4">
          <p className="text-sm font-medium text-rose-800">โหลดงานสำหรับแก้ไขไม่สำเร็จ</p>
          <p className="mt-1 text-xs text-rose-700">{editLoadFailedMessage}</p>
        </AppCard>
      ) : null}

      <AppCard className="space-y-6 p-6 md:p-8 md:pb-12">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {isSubTask ? "งาน (มีบางแถวเป็น Sub Task)" : "งาน (หลายแถว)"}
          </p>
          {!isEditMode ? (
            <button
              type="button"
              onClick={addTaskRow}
              className="rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-800 transition hover:bg-sky-100"
            >
              + เพิ่มแถว
            </button>
          ) : null}
        </div>

        {/* ความสูงแนวตั้งของกล่องตาราง: min-h + pb ด้านล่าง — ช่วยให้เมนู dropdown มีพื้นที่ลงไป (absolute ใน overflow-x ยังอาจถูกตัดถ้าเมนูยาวมาก) */}
        <div className="min-h-[min(560px,58vh)] overflow-x-auto rounded-xl border border-slate-200 pb-52 shadow-sm">
          <table className="min-w-[3000px] w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="w-10 px-2 py-3">#</th>
                <th className="min-w-[13rem] px-2 py-3">Space</th>
                <th className="min-w-[13rem] px-2 py-3">Folder</th>
                <th className="min-w-[13rem] px-2 py-3">List</th>
                <th className="min-w-[16rem] px-2 py-3">Parent</th>
                <th className="min-w-[10rem] px-2 py-3">Status</th>
                <th className="min-w-[11rem] px-2 py-3">ชื่อ *</th>
                <th className="min-w-[12rem] px-2 py-3">รายละเอียด</th>
                <th className="min-w-[12rem] px-2 py-3">มอบหมาย</th>
                <th className="min-w-[9rem] px-2 py-3">Start</th>
                <th className="min-w-[9rem] px-2 py-3">Due</th>
                <th className="min-w-[4.5rem] px-2 py-3">Pts</th>
                <th className="min-w-[5rem] px-2 py-3">Est hrs</th>
                <th className="min-w-[7rem] px-2 py-3">Actual hrs</th>
                <th className="min-w-[7rem] px-2 py-3">แนบ</th>
                <th className="min-w-[28rem] px-2 py-3 border-l border-slate-200 bg-slate-50/80">
                  Custom fields
                </th>
                <th className="w-12 px-2 py-3" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <CreateTaskGridRow
                  key={row.rowKey}
                  row={row}
                  rowIndex={idx}
                  locationReadOnly={isEditMode}
                  spacesLoading={spacesQ.isLoading}
                  spaceItems={spaceItems}
                  spaceLabel={spaceLabel}
                  members={members}
                  assigneesQ={assigneesQ}
                  patchRow={patchRow}
                  toggleAssigneeRow={toggleAssigneeRow}
                  assigneeAddItemsFor={assigneeAddItemsFor}
                  fileInputRefs={fileInputRefs}
                  removeTaskRow={removeTaskRow}
                  rowsLength={rows.length}
                  isEditMode={isEditMode}
                  listsBundle={
                    listsBundleQ.data?.kind === "ok" ? listsBundleQ.data.byListId : undefined
                  }
                  listsBundleLoading={listsBundleQ.isLoading}
                  saveInProgress={isSaving}
                  onSave={() => void onSave()}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
          <div className="col-span-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-slate-500">
              หลัง Save จะอัปเดต MST เฉพาะงานที่แก้ (ไม่ sync ทั้ง Space) — ใช้ปุ่มด้านขวาถ้าต้องการ sync กว้าง
            </p>
            <button
              type="button"
              disabled={syncMutation.isPending || rows.length === 0}
              onClick={() => {
                const spaceIds = [...new Set(rows.map((r) => r.spaceId).filter(Boolean))];
                void runSyncForSpaces(spaceIds, rows);
              }}
              className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              {syncMutation.isPending ? "กำลัง Sync Space…" : "Sync ทั้ง Space (ช้า)"}
            </button>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase text-slate-500">
              Due from (sync)
            </label>
            <input
              type="date"
              value={dueFrom}
              onChange={(e) => setDueFrom(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase text-slate-500">
              Due to (sync)
            </label>
            <input
              type="date"
              value={dueTo}
              onChange={(e) => setDueTo(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => void onSave()}
          disabled={saveDisabled}
          className={[
            "w-full rounded-lg py-2.5 text-sm font-semibold text-white transition disabled:bg-slate-200 disabled:text-slate-400",
            isSubTask
              ? "bg-violet-600 hover:bg-violet-700"
              : "bg-sky-600 hover:bg-sky-700",
          ].join(" ")}
        >
          {isSaving
            ? "กำลังดำเนินการ…"
            : createMutation.isPending
            ? "กำลังสร้าง…"
            : updateMutation.isPending
              ? "กำลังบันทึก…"
              : waitReflectMutation.isPending
                ? "กำลังยืนยัน ClickUp…"
                : syncMutation.isPending
                  ? "กำลัง Sync…"
                  : isEditMode
                    ? isMultiEdit
                      ? `บันทึกการแก้ไข (${rows.length})`
                      : "บันทึกการแก้ไข"
                    : isSubTask
                      ? "➕ เพิ่ม Sub Task"
                      : "➕ เพิ่ม Task"}
        </button>
      </AppCard>
    </div>
  );
}
