"use client";

import Head from "next/head";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { AppCard, useAlert } from "~/components/ui";
import { api } from "~/utils/api";

import { bkkUtcMsFromYmd } from "~/lib/clickupCalendarDate";
import {
  hoursToMs,
  parseHoursInput,
  parsePointInput,
  pointsToTimeEstimateMs,
} from "~/lib/taskPointHours";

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
      gcTime: 0,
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
      setRows([createEmptyTaskRow()]);
    }
  }, [editIdsKey]);

  useEffect(() => {
    if (editTaskIds.length !== 1 || !primaryEditId) return;
    hydratedSingleEditKeyRef.current = "";
    appliedDefaultAssignee.current = false;
    setRows([createEmptyTaskRow()]);
  }, [editIdsKey, editTaskIds.length, primaryEditId]);

  useEffect(() => {
    if (editTaskIds.length !== 1) {
      hydratedSingleEditKeyRef.current = "";
      return;
    }
    const id = primaryEditId;
    if (!id || taskForEditQ.isFetching) return;
    const d = taskForEditQ.data;
    if (!d || d.kind !== "ok") return;
    const hydrationKey = `${id}:${taskForEditQ.dataUpdatedAt}`;
    if (hydratedSingleEditKeyRef.current === hydrationKey) return;
    const t = d.task;
    hydratedSingleEditKeyRef.current = hydrationKey;
    appliedDefaultAssignee.current = true;

    setRows([taskDraftFromEditTask(t)]);
  }, [
    editTaskIds.length,
    primaryEditId,
    taskForEditQ.data,
    taskForEditQ.dataUpdatedAt,
    taskForEditQ.isFetching,
  ]);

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
      const startMs = row.startDateYmd ? bkkUtcMsFromYmd(row.startDateYmd) : null;
      const dueMs = row.dueDateYmd ? bkkUtcMsFromYmd(row.dueDateYmd) : null;

      let pts: number | undefined;
      if (row.sprintPoints.trim() !== "") {
        const actPt = parsePointInput(row.sprintPoints);
        if (actPt == null) {
          failCount++;
          failLines.push(`แถว ${i + 1}: Sprint Pts ต้องเป็นตัวเลข`);
          continue;
        }
        pts = actPt;
      }

      let actualTimeMs: number | undefined;
      if (row.actualTimeHours.trim() !== "") {
        const h = parseHoursInput(row.actualTimeHours);
        if (h == null) {
          failCount++;
          failLines.push(`แถว ${i + 1}: Actual (hrs) ต้องเป็นตัวเลข`);
          continue;
        }
        actualTimeMs = hoursToMs(h);
      }

      let timeEstimateMs: number | undefined;
      if (row.estimatePoints.trim() !== "") {
        const estPt = parsePointInput(row.estimatePoints);
        if (estPt == null) {
          failCount++;
          failLines.push(`แถว ${i + 1}: Est pt ต้องเป็นตัวเลข`);
          continue;
        }
        timeEstimateMs = pointsToTimeEstimateMs(estPt);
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
              const ms = bkkUtcMsFromYmd(row.startDateYmd);
              return ms != null ? ms : undefined;
            })();
      const dueDateMsPayload =
        row.dueDateYmd.trim() === ""
          ? null
          : (() => {
              const ms = bkkUtcMsFromYmd(row.dueDateYmd);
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
      if (row.estimatePoints.trim() === "") {
        timeEstimateMsPayload = null;
      } else {
        const estPt = parsePointInput(row.estimatePoints);
        if (estPt == null) {
          outcomes.push({ ok: false, i, failLine: `แถว ${i + 1}: Est pt ต้องเป็นตัวเลข` });
          return;
        }
        timeEstimateMsPayload = pointsToTimeEstimateMs(estPt);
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
      (taskForEditQ.isLoading || taskForEditQ.isFetching)) ||
    (isMultiEdit && bulkHydrating);
  const editTaskForEditData = taskForEditQ.data;
  const editLoadFailed =
    editTaskIds.length === 1 &&
    Boolean(primaryEditId) &&
    !taskForEditQ.isLoading &&
    !taskForEditQ.isFetching &&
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
      taskForEditQ.isFetching ||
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
    (isMultiEdit && bulkHydrating) ||
    singleEditNotReady;

  return (
    <div className="mx-auto w-[98%] max-w-none py-4 space-y-4 flex-1 flex flex-col min-h-0">
      <Head>
        <title>{isEditMode ? "Update task" : "Create task"}</title>
      </Head>
      <header className="space-y-1 shrink-0">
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
        <AppCard className="border-rose-200 bg-rose-50/60 p-4 shrink-0">
          <p className="text-sm font-medium text-rose-800">โหลดงานสำหรับแก้ไขไม่สำเร็จ</p>
          <p className="mt-1 text-xs text-rose-700">{editLoadFailedMessage}</p>
        </AppCard>
      ) : null}

      <AppCard className="flex-1 min-h-0 flex flex-col p-4 md:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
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
        <div className="flex-1 min-h-0 overflow-auto rounded-xl border border-slate-200 shadow-sm relative">
          <table className="min-w-[3000px] w-full border-collapse text-left text-sm">
            <thead className="sticky top-0 z-30 bg-slate-50 shadow-[inset_0_-1px_0_#e2e8f0]">
              <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wide text-slate-500">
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
                <th className="min-w-[5rem] px-2 py-3">Est pt</th>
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

        <div className="border-t border-slate-100 pt-4 shrink-0">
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
                : isEditMode
                    ? isMultiEdit
                      ? `บันทึกการแก้ไข (${rows.length})`
                      : "บันทึกการแก้ไข"
                    : isSubTask
                      ? "➕ เพิ่ม Sub Task"
                      : "➕ เพิ่ม Task"}
        </button>
        </div>
      </AppCard>
    </div>
  );
}
