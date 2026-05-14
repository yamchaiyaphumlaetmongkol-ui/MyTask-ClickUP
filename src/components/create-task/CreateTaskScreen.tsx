"use client";

import Head from "next/head";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import { useEffect, useMemo, useRef, useState } from "react";

import { AppCard, AvatarThumb, SearchableDropdown, useAlert } from "~/components/ui";
import { api } from "~/utils/api";

/** ต้องตรงกับ `CREATE_TASK_FOLDERLESS` ใน `clickup` router */
const FOLDERLESS = "__folderless__";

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

type CfRow = {
  id: string;
  name: string;
  type: string;
  hideFromGuests: boolean;
  options: Array<{ value: string; label: string }>;
};

export function CreateTaskScreen() {
  const router = useRouter();
  const rawTaskId = router.query.taskId;
  const editTaskId =
    typeof rawTaskId === "string"
      ? rawTaskId.trim()
      : Array.isArray(rawTaskId)
        ? (rawTaskId[0] ?? "").trim()
        : "";

  const { showAlert } = useAlert();
  const { status: sessionStatus } = useSession();

  const appliedDefaultAssignee = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [spaceId, setSpaceId] = useState<string>("");
  const [folderId, setFolderId] = useState<string>("");
  const [listId, setListId] = useState<string>("");
  const [parentTaskId, setParentTaskId] = useState<string>("");
  const [status, setStatus] = useState<string>("");

  const [name, setName] = useState("");
  const [markdownDescription, setMarkdownDescription] = useState("");
  const [assigneeIds, setAssigneeIds] = useState<string[]>([]);

  const [startDateYmd, setStartDateYmd] = useState<string>("");
  const [dueDateYmd, setDueDateYmd] = useState<string>("");

  const [sprintPoints, setSprintPoints] = useState("");
  const [timeEstimateHours, setTimeEstimateHours] = useState("");
  const [actualTimeHours, setActualTimeHours] = useState("");

  const [cfValues, setCfValues] = useState<Record<string, string>>({});
  const [attachments, setAttachments] = useState<File[]>([]);

  const initialRange = useMemo(() => monthRangeYmd(), []);
  const [dueFrom, setDueFrom] = useState<string>(initialRange.from);
  const [dueTo, setDueTo] = useState<string>(initialRange.to);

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
  const foldersQ = api.clickup.createTaskGetFolders.useQuery(
    { spaceId },
    { enabled: Boolean(spaceId), staleTime: 60_000, refetchOnWindowFocus: false },
  );
  const listsQ = api.clickup.createTaskGetLists.useQuery(
    { spaceId, folderId },
    { enabled: Boolean(spaceId) && Boolean(folderId), staleTime: 60_000, refetchOnWindowFocus: false },
  );
  const listDetailsQ = api.clickup.createTaskGetListDetails.useQuery(
    { listId },
    { enabled: Boolean(listId), staleTime: 60_000, refetchOnWindowFocus: false },
  );
  const parentTasksQ = api.clickup.createTaskGetParentTasks.useQuery(
    { listId },
    { enabled: Boolean(listId), staleTime: 60_000, refetchOnWindowFocus: false },
  );

  const taskForEditQ = api.clickup.getTaskForEdit.useQuery(
    { taskId: editTaskId },
    {
      enabled: Boolean(editTaskId),
      staleTime: 0,
      gcTime: 5 * 60_000,
      refetchOnMount: "always",
      refetchOnWindowFocus: false,
    },
  );

  const hydratedEditTaskIdRef = useRef<string>("");
  const prevEditTaskIdRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    const prev = prevEditTaskIdRef.current;
    if (prev && !editTaskId) {
      hydratedEditTaskIdRef.current = "";
      appliedDefaultAssignee.current = false;
      const range = monthRangeYmd();
      setSpaceId("");
      setFolderId("");
      setListId("");
      setParentTaskId("");
      setStatus("");
      setName("");
      setMarkdownDescription("");
      setAssigneeIds([]);
      setStartDateYmd("");
      setDueDateYmd("");
      setSprintPoints("");
      setTimeEstimateHours("");
      setActualTimeHours("");
      setCfValues({});
      setAttachments([]);
      setDueFrom(range.from);
      setDueTo(range.to);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
    prevEditTaskIdRef.current = editTaskId;
  }, [editTaskId]);

  useEffect(() => {
    if (!editTaskId) {
      hydratedEditTaskIdRef.current = "";
      return;
    }
    const d = taskForEditQ.data;
    if (!d || d.kind !== "ok") return;
    if (hydratedEditTaskIdRef.current === editTaskId) return;
    const t = d.task;
    hydratedEditTaskIdRef.current = editTaskId;
    appliedDefaultAssignee.current = true;

    setSpaceId(t.spaceId);
    setFolderId(t.folderId);
    setListId(t.listId);
    setParentTaskId(t.parentTaskId);
    setStatus(t.status);
    setName(t.name);
    setMarkdownDescription(t.markdownDescription);
    setAssigneeIds(t.assigneeIds);
    setStartDateYmd(t.startDateYmd);
    setDueDateYmd(t.dueDateYmd);
    const syncRange = monthRangeYmd();
    setDueFrom(syncRange.from);
    setDueTo(syncRange.to);
    setSprintPoints(t.sprintPoints);
    setTimeEstimateHours(t.timeEstimateHours);
    setActualTimeHours("");
    setCfValues(t.cfValues);
    setAttachments([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [editTaskId, taskForEditQ.data]);

  useEffect(() => {
    if (editTaskId) return;
    setFolderId("");
    setListId("");
    setParentTaskId("");
    setStatus("");
    setCfValues({});
  }, [spaceId, editTaskId]);

  useEffect(() => {
    if (editTaskId) return;
    setListId("");
    setParentTaskId("");
    setStatus("");
    setCfValues({});
  }, [folderId, editTaskId]);

  useEffect(() => {
    if (editTaskId) return;
    setParentTaskId("");
    setStatus("");
    setCfValues({});
  }, [listId, editTaskId]);

  useEffect(() => {
    if (editTaskId) return;
    if (appliedDefaultAssignee.current) return;
    if (!me.isSuccess) return;
    appliedDefaultAssignee.current = true;
    const id = me.data?.mstUserPreview?.id;
    if (id) setAssigneeIds([id]);
  }, [me.isSuccess, me.data?.mstUserPreview?.id, editTaskId]);

  useEffect(() => {
    const d = listDetailsQ.data;
    if (!d || d.kind !== "ok" || d.statuses.length === 0) return;
    setStatus((prev) => (prev ? prev : d.statuses[0]!.status));
  }, [listDetailsQ.data]);

  const spaceItems = useMemo(
    () =>
      (spacesQ.data?.spaces ?? []).map((s) => ({
        id: s.id,
        label: s.name,
        meta: s.id,
      })),
    [spacesQ.data?.spaces],
  );

  const folderItems = useMemo(() => {
    if (!foldersQ.data || foldersQ.data.kind !== "ok") return [];
    const rows = foldersQ.data.folders
      .filter((f): f is { id: string; name: string } => Boolean(f?.id && f?.name))
      .map((f) => ({
        id: f.id,
        label: f.name,
        meta: f.id,
      }));
    return [
      ...rows,
      {
        id: FOLDERLESS,
        label: "— ไม่มี Folder (Folderless) —",
        meta: "",
      },
    ];
  }, [foldersQ.data]);

  const listItems = useMemo(() => {
    if (!listsQ.data || listsQ.data.kind !== "ok") return [];
    return listsQ.data.lists
      .filter((l): l is { id: string; name: string } => Boolean(l?.id && l?.name))
      .map((l) => ({ id: l.id, label: l.name, meta: l.id }));
  }, [listsQ.data]);

  const parentTaskItems = useMemo(() => {
    const head = { id: "", label: "— สร้างเป็น Task หลัก —", meta: "" };
    if (!parentTasksQ.data || parentTasksQ.data.kind !== "ok") return [head];
    const tasks = parentTasksQ.data.tasks.filter(
      (t): t is { id: string; name: string } => Boolean(t?.id && t?.name),
    );
    return [
      head,
      ...tasks.map((t) => ({ id: t.id, label: t.name, meta: t.id })),
    ];
  }, [parentTasksQ.data]);

  const members = assigneesQ.data?.kind === "ok" ? assigneesQ.data.members : [];

  const [assigneePickerKey, setAssigneePickerKey] = useState(0);

  const statusItems = useMemo(() => {
    const d = listDetailsQ.data;
    if (!d || d.kind !== "ok") return [];
    return d.statuses
      .filter((s): s is { status: string; color: string | null } => Boolean(s?.status))
      .map((s) => ({
        id: s.status,
        label: s.status,
        meta: s.color ?? undefined,
      }));
  }, [listDetailsQ.data]);

  const assigneeAddItems = useMemo(
    () =>
      members
        .filter((m) => !assigneeIds.includes(m.id))
        .map((m) => ({
          id: m.id,
          label: m.name,
          meta: m.id,
          imageUrl: m.profilePictureUrl ?? null,
        })),
    [members, assigneeIds],
  );

  const customFields: CfRow[] = useMemo(() => {
    const d = listDetailsQ.data;
    if (!d || d.kind !== "ok") return [];
    return d.customFields.filter((f) => !f.hideFromGuests);
  }, [listDetailsQ.data]);

  const createMutation = api.clickup.createTask.useMutation();
  const updateMutation = api.clickup.updateTask.useMutation();
  const waitReflectMutation = api.clickup.waitTaskReflectsUpdate.useMutation();
  const syncMutation = api.clickup.syncToDb.useMutation();

  const selectedSpaceName =
    spaceItems.find((x) => x.id === spaceId)?.label ?? "";

  const toggleAssignee = (id: string) => {
    setAssigneeIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const onCreate = async () => {
    if (!spaceId) {
      showAlert("กรุณาเลือก Space", "warning");
      return;
    }
    if (!folderId) {
      showAlert("กรุณาเลือก Folder (หรือ Folderless)", "warning");
      return;
    }
    if (!listId) {
      showAlert("กรุณาเลือก List", "warning");
      return;
    }
    if (!name.trim()) {
      showAlert("กรุณากรอกชื่อ Task", "warning");
      return;
    }

    const startMs = startDateYmd ? ymdToMs(startDateYmd) : null;
    const dueMs = dueDateYmd ? ymdToMs(dueDateYmd) : null;

    let pts: number | undefined;
    if (sprintPoints.trim() !== "") {
      const n = Number(sprintPoints);
      if (!Number.isFinite(n)) {
        showAlert("Sprint Pts ต้องเป็นตัวเลข", "warning");
        return;
      }
      pts = n;
    }

    let timeEstimateMs: number | undefined;
    if (timeEstimateHours.trim() !== "") {
      const h = Number(timeEstimateHours);
      if (!Number.isFinite(h) || h < 0) {
        showAlert("Est. (hrs) ต้องเป็นตัวเลข", "warning");
        return;
      }
      timeEstimateMs = Math.round(h * 3600000);
    }

    let actualTimeMs: number | undefined;
    if (actualTimeHours.trim() !== "") {
      const h = Number(actualTimeHours);
      if (!Number.isFinite(h) || h < 0) {
        showAlert("Actual (hrs) ต้องเป็นตัวเลข", "warning");
        return;
      }
      actualTimeMs = Math.round(h * 3600000);
    }

    const customFieldUpdates: { fieldId: string; value: unknown }[] = [];
    for (const f of customFields) {
      const raw = cfValues[f.id];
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

    const attPayload: { filename: string; contentType: string; base64: string }[] = [];
    for (const file of attachments) {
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
        return;
      }
    }

    try {
      const created = await createMutation.mutateAsync({
        spaceId,
        listId,
        name: name.trim(),
        markdownDescription: markdownDescription.trim()
          ? markdownDescription.trim()
          : undefined,
        status: status.trim() ? status.trim() : undefined,
        assigneeIds,
        startDateMs: startMs ?? undefined,
        dueDateMs: dueMs ?? undefined,
        points: pts,
        timeEstimateMs,
        parentTaskId: parentTaskId.trim() || undefined,
        customFieldUpdates,
        actualTimeMs,
        attachments: attPayload,
      });

      if (created.kind !== "ok") {
        if (created.kind === "skipped") {
          showAlert(created.message, "warning");
        } else if (created.kind === "client_error") {
          showAlert(created.message, "error");
        } else {
          showAlert(`Create task failed [${created.status}]: ${created.body}`, "error");
        }
        return;
      }

      if (created.warnings.length > 0) {
        showAlert(`สร้าง Task แล้ว แต่มีคำเตือน: ${created.warnings.slice(0, 3).join(" | ")}`, "warning");
      } else {
        showAlert("สร้าง Task สำเร็จ — กำลัง Sync เข้า DB…", "success");
      }

      const [fromMs, toMs] = [ymdToMs(dueFrom), ymdToMs(dueTo)];
      const from = fromMs ? dueFrom : "";
      const to = toMs ? dueTo : "";

      const syncUserId = assigneeIds.length === 1 ? assigneeIds[0]! : "all";
      const syncRes = await syncMutation.mutateAsync({
        userId: syncUserId,
        spaceId,
        dateFrom: from,
        dateTo: to,
        maxPagesPerUser: 10,
      });

      if (syncRes.kind === "ok") {
        showAlert(
          `Sync สำเร็จ: tasks ${syncRes.synced.tasks}, logs ${syncRes.synced.logs}`,
          "success",
        );
      } else if (syncRes.kind === "skipped") {
        showAlert(`Sync ข้าม: ${syncRes.message}`, "warning");
      } else {
        showAlert(`Sync ผิดพลาด [${syncRes.status}]: ${syncRes.body}`, "error");
      }

      setName("");
      setMarkdownDescription("");
      setSprintPoints("");
      setTimeEstimateHours("");
      setActualTimeHours("");
      setCfValues({});
      setAttachments([]);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "เกิดข้อผิดพลาด";
      showAlert(msg, "error");
    }
  };

  const onUpdate = async () => {
    if (!editTaskId) return;
    if (!spaceId) {
      showAlert("กรุณาเลือก Space", "warning");
      return;
    }
    if (!folderId) {
      showAlert("กรุณาเลือก Folder (หรือ Folderless)", "warning");
      return;
    }
    if (!listId) {
      showAlert("กรุณาเลือก List", "warning");
      return;
    }
    if (!name.trim()) {
      showAlert("กรุณากรอกชื่อ Task", "warning");
      return;
    }

    const startDateMsPayload =
      startDateYmd.trim() === ""
        ? null
        : (() => {
            const ms = ymdToMs(startDateYmd);
            return ms != null ? ms : undefined;
          })();
    const dueDateMsPayload =
      dueDateYmd.trim() === ""
        ? null
        : (() => {
            const ms = ymdToMs(dueDateYmd);
            return ms != null ? ms : undefined;
          })();

    let pts: number | undefined;
    if (sprintPoints.trim() !== "") {
      const n = Number(sprintPoints);
      if (!Number.isFinite(n)) {
        showAlert("Sprint Pts ต้องเป็นตัวเลข", "warning");
        return;
      }
      pts = n;
    }

    let timeEstimateMsPayload: number | null | undefined;
    if (timeEstimateHours.trim() === "") {
      timeEstimateMsPayload = null;
    } else {
      const h = Number(timeEstimateHours);
      if (!Number.isFinite(h) || h < 0) {
        showAlert("Est. (hrs) ต้องเป็นตัวเลข", "warning");
        return;
      }
      timeEstimateMsPayload = Math.round(h * 3600000);
    }

    const customFieldUpdates: { fieldId: string; value: unknown }[] = [];
    for (const f of customFields) {
      const raw = cfValues[f.id];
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

    const attPayload: { filename: string; contentType: string; base64: string }[] = [];
    for (const file of attachments) {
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
        return;
      }
    }

    try {
      const updated = await updateMutation.mutateAsync({
        taskId: editTaskId,
        spaceId,
        name: name.trim(),
        markdownDescription: markdownDescription.trim()
          ? markdownDescription.trim()
          : undefined,
        status: status.trim() ? status.trim() : undefined,
        assigneeIds,
        startDateMs: startDateMsPayload,
        dueDateMs: dueDateMsPayload,
        points: pts,
        timeEstimateMs: timeEstimateMsPayload,
        customFieldUpdates,
        attachments: attPayload,
      });

      if (updated.kind !== "ok") {
        if (updated.kind === "skipped") {
          showAlert(updated.message, "warning");
        } else if (updated.kind === "client_error") {
          showAlert(updated.message, "error");
        } else {
          showAlert(`Update task failed [${updated.status}]: ${updated.body}`, "error");
        }
        return;
      }

      if (updated.warnings.length > 0) {
        showAlert(`บันทึกแล้ว แต่มีคำเตือน: ${updated.warnings.slice(0, 3).join(" | ")}`, "warning");
      } else {
        showAlert("อัปเดต Task สำเร็จ — กำลังตรวจสอบ ClickUp ก่อน Sync…", "success");
      }

      void utils.clickup.getTaskForEdit.invalidate({ taskId: editTaskId });

      const expected: {
        name: string;
        status: string;
        assigneeIds: string[];
        startDateMs?: number | null;
        dueDateMs?: number | null;
        points?: number;
        timeEstimateMs?: number | null;
      } = {
        name: name.trim(),
        status: status.trim(),
        assigneeIds: [...assigneeIds],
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
          spaceId,
          expected,
        });
        if (wr.kind === "client_error") {
          showAlert(wr.message, "warning");
        } else if (wr.kind === "skipped") {
          showAlert(wr.message, "warning");
        } else if (wr.kind === "error") {
          showAlert(`ตรวจสอบ ClickUp ไม่สำเร็จ [${wr.status}]: ${wr.body}`, "warning");
        } else if (!wr.matched) {
          showAlert(
            `ClickUp ยังไม่สะท้อนค่าครบภายใน ${wr.attempts} ครั้ง (${wr.detail ?? "unknown"}) — จะ Sync แบบ best-effort`,
            "warning",
          );
        }
      } catch {
        showAlert("ตรวจสอบ ClickUp ล้มเหลว — จะ Sync แบบ best-effort", "warning");
      }

      const syncUserId = assigneeIds.length === 1 ? assigneeIds[0]! : "all";
      const [fromMs, toMs] = [ymdToMs(dueFrom), ymdToMs(dueTo)];
      const from = fromMs ? dueFrom : "";
      const to = toMs ? dueTo : "";
      const syncRes = await syncMutation.mutateAsync({
        userId: syncUserId,
        spaceId,
        dateFrom: from,
        dateTo: to,
        maxPagesPerUser: 10,
      });

      if (syncRes.kind === "ok") {
        showAlert(
          `Sync สำเร็จ: tasks ${syncRes.synced.tasks}, logs ${syncRes.synced.logs}`,
          "success",
        );
        void router.push("/");
      } else if (syncRes.kind === "skipped") {
        showAlert(`Sync ข้าม: ${syncRes.message}`, "warning");
        void router.push("/");
      } else {
        showAlert(`Sync ผิดพลาด [${syncRes.status}]: ${syncRes.body}`, "error");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "เกิดข้อผิดพลาด";
      showAlert(msg, "error");
    }
  };

  const onSave = async () => {
    if (editTaskId) await onUpdate();
    else await onCreate();
  };

  const isSubTask = Boolean(parentTaskId);
  const editLoadFailed =
    Boolean(editTaskId) &&
    !taskForEditQ.isLoading &&
    Boolean(taskForEditQ.data) &&
    taskForEditQ.data?.kind !== "ok";
  const editLoadFailedMessage =
    taskForEditQ.data?.kind === "skipped"
      ? taskForEditQ.data.message
      : taskForEditQ.data?.kind === "client_error"
        ? taskForEditQ.data.message
        : taskForEditQ.data?.kind === "error"
          ? `[${taskForEditQ.data.status}] ${taskForEditQ.data.body}`
          : "โหลดงานไม่สำเร็จ";

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6 px-4 py-10">
      <Head>
        <title>{editTaskId ? "Update task" : "Create task"}</title>
      </Head>
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {editTaskId ? "Update Task" : "Create Task"}
        </h1>
        <p className="text-sm text-slate-600">
          {editTaskId
            ? "แก้ไข Task ใน ClickUp แล้ว Sync เข้า DB (ช่วง Due sync เริ่มต้นเป็นทั้งเดือนปัจจุบัน — ปรับได้)"
            : "สร้าง Task ใน ClickUp แล้ว Sync เข้า DB"}
        </p>
      </header>

      {editTaskId && taskForEditQ.isLoading ? (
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

      <AppCard className="p-5 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          ตำแหน่ง
        </p>
        <SearchableDropdown
          label="Space"
          items={spaceItems}
          valueId={spaceId}
          onChange={setSpaceId}
          placeholder="เลือก Space…"
          emptyText="ไม่พบ Space"
          minWidthClassName="min-w-0"
          disabled={Boolean(editTaskId) || spacesQ.isLoading}
        />
        <SearchableDropdown
          label="Folder"
          items={folderItems}
          valueId={folderId}
          onChange={setFolderId}
          placeholder={spaceId ? "เลือก Folder…" : "เลือก Space ก่อน…"}
          emptyText="ไม่พบ Folder"
          minWidthClassName="min-w-0"
          disabled={Boolean(editTaskId) || !spaceId || foldersQ.isLoading}
        />
        <SearchableDropdown
          label="List *"
          items={listItems}
          valueId={listId}
          onChange={setListId}
          placeholder={
            spaceId && folderId ? "เลือก List…" : "เลือก Space และ Folder ก่อน…"
          }
          emptyText="ไม่พบ List"
          minWidthClassName="min-w-0"
          disabled={Boolean(editTaskId) || !spaceId || !folderId || listsQ.isLoading}
        />
        <SearchableDropdown
          label="Parent Task (ไม่บังคับ)"
          items={parentTaskItems}
          valueId={parentTaskId}
          onChange={setParentTaskId}
          placeholder="— สร้างเป็น Task หลัก —"
          emptyText="ไม่มีงานใน List"
          minWidthClassName="min-w-0"
          disabled={
            Boolean(editTaskId) || !listId || parentTasksQ.isLoading
          }
        />
      </AppCard>

      <AppCard className="p-5 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {isSubTask ? "รายละเอียด Sub Task" : "รายละเอียด Task"}
        </p>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold uppercase text-slate-500">
            ชื่อ Task *
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) void onSave();
            }}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
            placeholder="สิ่งที่ต้องทำ..."
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold uppercase text-slate-500">
            Description (Markdown)
          </label>
          <textarea
            value={markdownDescription}
            onChange={(e) => setMarkdownDescription(e.target.value)}
            rows={5}
            className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
            placeholder="รายละเอียดเพิ่มเติม (Markdown)…"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold uppercase text-slate-500">
            แนบรูปภาพ (Attachments)
          </label>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-lg border-2 border-dashed border-slate-200 px-3 py-6 text-center text-xs text-slate-500 transition hover:border-sky-300 hover:bg-sky-50/40"
          >
            คลิกเพื่อเลือกรูปภาพ (หลายไฟล์ได้)
          </button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const files = Array.from(e.target.files ?? []);
              setAttachments((prev) => [...prev, ...files]);
            }}
          />
          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {attachments.map((f, i) => (
                <span
                  key={`${f.name}-${i}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-700"
                >
                  <span className="max-w-[140px] truncate">{f.name}</span>
                  <button
                    type="button"
                    className="text-slate-400 hover:text-rose-600"
                    onClick={() =>
                      setAttachments((prev) => prev.filter((_, j) => j !== i))
                    }
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {!listId ? (
          <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
            เลือก List ก่อนเพื่อดู Status
          </p>
        ) : listDetailsQ.isLoading ? (
          <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
            กำลังโหลด Status…
          </p>
        ) : listDetailsQ.data?.kind === "ok" && statusItems.length === 0 ? (
          <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
            ไม่พบ Status ใน List นี้
          </p>
        ) : (
          <SearchableDropdown
            label="Status"
            items={statusItems}
            valueId={status}
            onChange={setStatus}
            placeholder="เลือก Status…"
            emptyText="ไม่พบ Status"
            minWidthClassName="min-w-0"
            disabled={!listId || listDetailsQ.isLoading}
          />
        )}

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-semibold uppercase text-slate-500">
              Assignees{" "}
              {assigneeIds.length > 0 ? (
                <span className="font-normal normal-case text-sky-600">
                  ({assigneeIds.length})
                </span>
              ) : null}
            </label>
            <span className="text-xs text-slate-500">
              Space:{" "}
              <span className="font-medium text-slate-800">{selectedSpaceName || "—"}</span>
            </span>
          </div>
          {!spaceId ? (
            <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
              เลือก Space ก่อนเพื่อดูสมาชิก
            </p>
          ) : assigneesQ.isLoading ? (
            <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
              กำลังโหลดสมาชิก…
            </p>
          ) : (
            <>
              {assigneeIds.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {assigneeIds.map((id) => {
                    const m = members.find((x) => x.id === id);
                    if (!m) return null;
                    return (
                      <span
                        key={id}
                        className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-800"
                      >
                        <AvatarThumb
                          label={m.name}
                          imageUrl={m.profilePictureUrl}
                          sizeClassName="h-5 w-5"
                          textClassName="text-[9px] font-bold"
                        />
                        {m.name}
                        <button
                          type="button"
                          className="text-sky-500 hover:text-sky-800"
                          onClick={() => toggleAssignee(id)}
                        >
                          ×
                        </button>
                      </span>
                    );
                  })}
                </div>
              )}
              <SearchableDropdown
                key={assigneePickerKey}
                label="เพิ่ม Assignee"
                items={assigneeAddItems}
                valueId=""
                onChange={(id) => {
                  if (!id) return;
                  toggleAssignee(id);
                  setAssigneePickerKey((k) => k + 1);
                }}
                placeholder="ค้นหาแล้วเลือกผู้รับผิดชอบ…"
                emptyText={
                  assigneeAddItems.length === 0
                    ? "ไม่มีสมาชิกที่ยังไม่ได้เลือก"
                    : "ไม่พบผล"
                }
                minWidthClassName="min-w-0"
                disabled={
                  !spaceId ||
                  assigneesQ.isLoading ||
                  assigneeAddItems.length === 0
                }
              />
            </>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase text-slate-500">
              Start Date
            </label>
            <input
              type="date"
              value={startDateYmd}
              onChange={(e) => setStartDateYmd(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase text-slate-500">
              Due Date
            </label>
            <input
              type="date"
              value={dueDateYmd}
              onChange={(e) => setDueDateYmd(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase text-slate-500">
              Sprint Pts
            </label>
            <input
              type="number"
              min={0}
              value={sprintPoints}
              onChange={(e) => setSprintPoints(e.target.value)}
              placeholder="0"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase text-slate-500">
              Est. (hrs)
            </label>
            <input
              type="number"
              min={0}
              step={0.5}
              value={timeEstimateHours}
              onChange={(e) => setTimeEstimateHours(e.target.value)}
              placeholder="0.5"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase text-slate-500">
              Actual (hrs)
            </label>
            {editTaskId ? (
              <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
                โหมดแก้ไขไม่รองรับการบันทึก Actual จากหน้านี้ (จะซ้อน time log ใน ClickUp)
              </p>
            ) : (
              <input
                type="number"
                min={0}
                step={0.5}
                value={actualTimeHours}
                onChange={(e) => setActualTimeHours(e.target.value)}
                placeholder="0.5"
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
              />
            )}
          </div>
        </div>

        {listDetailsQ.isLoading && listId ? (
          <p className="text-center text-xs text-slate-500">โหลด custom fields…</p>
        ) : null}

        {customFields.map((f) => (
          <div key={f.id}>
            {f.type === "drop_down" ? (
              <SearchableDropdown
                label={f.name}
                items={[
                  { id: "", label: "— ไม่เลือก —", meta: "" },
                  ...f.options.map((o) => ({
                    id: o.value,
                    label: o.label,
                    meta: o.value,
                  })),
                ]}
                valueId={cfValues[f.id] ?? ""}
                onChange={(id) =>
                  setCfValues((prev) => ({ ...prev, [f.id]: id }))
                }
                placeholder="— ไม่เลือก —"
                emptyText="ไม่มีตัวเลือก"
                minWidthClassName="min-w-0"
              />
            ) : f.type === "number" ? (
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold uppercase text-slate-500">
                  {f.name}
                </label>
                <input
                  type="number"
                  value={cfValues[f.id] ?? ""}
                  onChange={(e) =>
                    setCfValues((prev) => ({ ...prev, [f.id]: e.target.value }))
                  }
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                />
              </div>
            ) : f.type === "date" ? (
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold uppercase text-slate-500">
                  {f.name}
                </label>
                <input
                  type="date"
                  value={cfValues[f.id] ?? ""}
                  onChange={(e) =>
                    setCfValues((prev) => ({ ...prev, [f.id]: e.target.value }))
                  }
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                />
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold uppercase text-slate-500">
                  {f.name}
                </label>
                <input
                  type="text"
                  value={cfValues[f.id] ?? ""}
                  onChange={(e) =>
                    setCfValues((prev) => ({ ...prev, [f.id]: e.target.value }))
                  }
                  placeholder={f.name}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                />
              </div>
            )}
          </div>
        ))}

        <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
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
          disabled={
            !listId ||
            !name.trim() ||
            createMutation.isPending ||
            updateMutation.isPending ||
            waitReflectMutation.isPending ||
            syncMutation.isPending ||
            (Boolean(editTaskId) &&
              (taskForEditQ.isLoading ||
                editLoadFailed ||
                taskForEditQ.data?.kind !== "ok"))
          }
          className={[
            "w-full rounded-lg py-2.5 text-sm font-semibold text-white transition disabled:bg-slate-200 disabled:text-slate-400",
            isSubTask
              ? "bg-violet-600 hover:bg-violet-700"
              : "bg-sky-600 hover:bg-sky-700",
          ].join(" ")}
        >
          {createMutation.isPending
            ? "กำลังสร้าง…"
            : updateMutation.isPending
              ? "กำลังบันทึก…"
              : waitReflectMutation.isPending
                ? "กำลังยืนยัน ClickUp…"
                : syncMutation.isPending
                  ? "กำลัง Sync…"
                  : editTaskId
                    ? "บันทึกการแก้ไข"
                    : isSubTask
                      ? "➕ เพิ่ม Sub Task"
                      : "➕ เพิ่ม Task"}
        </button>
      </AppCard>
    </div>
  );
}
