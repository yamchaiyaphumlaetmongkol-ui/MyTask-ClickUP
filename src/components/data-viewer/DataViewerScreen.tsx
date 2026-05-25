"use client";

import { useSession } from "next-auth/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { MstStatusSetup } from "~/components/data-viewer/MstStatusSetup";
import { MstTaskDisplayTable } from "~/components/tasks";
import { AppCard, AvatarThumb, DataTable, type DataTableColumn, SearchableDropdown, useAlert } from "~/components/ui";
import type { MstTaskPageSize } from "~/types/mstTaskTableRow";
import { api } from "~/utils/api";

type TableKey = "mstTeam" | "mstUser" | "mstSpace" | "mstTask" | "mstInt" | "mstStatus";

const tableLabels: Record<TableKey, string> = {
  mstTeam: "MST_TEAM",
  mstUser: "MST_USER",
  mstSpace: "MST_SPACE",
  mstTask: "MST_TASK",
  mstInt: "MST_INT",
  mstStatus: "MST_STATUS",
};

/** YYYY-MM-DD ตาม local timezone (ใช้กับ input type="date") */
function formatLocalYmd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function dueRangeCurrentCalendarMonth(): { from: string; to: string } {
  const now = new Date();
  const first = new Date(now.getFullYear(), now.getMonth(), 1);
  const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  return { from: formatLocalYmd(first), to: formatLocalYmd(last) };
}

function MstUserSeqTeamPointCell({
  userId,
  serverSeq,
  disabled,
  onCommit,
}: {
  userId: string;
  serverSeq: unknown;
  disabled: boolean;
  onCommit: (userId: string, next: string | null) => void;
}) {
  const display =
    serverSeq == null || String(serverSeq).trim() === ""
      ? ""
      : String(serverSeq).trim();
  return (
    <input
      key={`${userId}:${display}`}
      type="text"
      inputMode="decimal"
      defaultValue={display}
      disabled={disabled}
      className="w-20 rounded-md border border-slate-300 bg-white px-2 py-1 text-sm text-slate-900 tabular-nums disabled:opacity-50"
      onBlur={(e) => {
        const v = e.target.value.trim();
        const next = v === "" ? null : v;
        const prev = display === "" ? null : display;
        if (next === prev) return;
        onCommit(userId, next);
      }}
    />
  );
}

export function DataViewerScreen() {
  const utils = api.useUtils();
  const { showAlert } = useAlert();
  const { status: sessionStatus } = useSession();
  const appliedLoadTaskUserDefault = useRef(false);

  const [activeTable, setActiveTable] = useState<TableKey>("mstUser");
  const [take, setTake] = useState(100);
  const [taskPage, setTaskPage] = useState(0);
  const [taskPageSize, setTaskPageSize] = useState<MstTaskPageSize>(25);

  const [syncUserId, setSyncUserId] = useState<string>("all");
  const [syncSpaceId, setSyncSpaceId] = useState<string>("all");
  const [syncDateFrom, setSyncDateFrom] = useState(
    () => dueRangeCurrentCalendarMonth().from,
  );
  const [syncDateTo, setSyncDateTo] = useState(
    () => dueRangeCurrentCalendarMonth().to,
  );
  const [activeSyncRunId, setActiveSyncRunId] = useState<string | null>(null);

  const me = api.userIdentity.getMe.useQuery(undefined, {
    enabled: sessionStatus === "authenticated",
    staleTime: 15_000,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (appliedLoadTaskUserDefault.current) return;
    if (!me.isSuccess) return;
    appliedLoadTaskUserDefault.current = true;
    const id = me.data?.mstUserPreview?.id;
    if (id) setSyncUserId(id);
  }, [me.isSuccess, me.data?.mstUserPreview?.id]);

  const { data, isLoading, isError, error, refetch, isFetching } =
    api.dataViewer.getSnapshot.useQuery(
      { take },
      {
        staleTime: 20_000,
        refetchOnWindowFocus: false,
      },
    );

  const tasksPageQ = api.dataViewer.getMstTasksPage.useQuery(
    { page: taskPage, pageSize: taskPageSize },
    {
      enabled: activeTable === "mstTask",
      staleTime: 20_000,
      refetchOnWindowFocus: false,
    },
  );

  useEffect(() => {
    if (activeTable === "mstTask") {
      setTaskPage(0);
    }
  }, [activeTable]);

  useEffect(() => {
    const p = tasksPageQ.data?.pagination;
    if (!p || p.totalCount === 0) return;
    if (taskPage > p.totalPages - 1) {
      setTaskPage(Math.max(0, p.totalPages - 1));
    }
  }, [tasksPageQ.data?.pagination, taskPage]);

  const clearData = api.dataViewer.clearMstData.useMutation({
    onSuccess: async (result) => {
      await Promise.all([
        utils.dataViewer.getSnapshot.invalidate(),
        utils.dataViewer.getMstTasksPage.invalidate(),
      ]);
      const deletedSummary = Object.entries(result.deleted)
        .map(([k, v]) => `${k}: ${v}`)
        .join(", ");
      showAlert(`ลบข้อมูลสำเร็จ (${result.target}) -> ${deletedSummary}`, "success");
    },
    onError: (err) => {
      showAlert(`ลบข้อมูลไม่สำเร็จ: ${err.message}`, "error");
    },
  });

  const syncProgressQ = api.clickup.getSyncProgress.useQuery(
    { syncRunId: activeSyncRunId! },
    {
      enabled: Boolean(activeSyncRunId),
      refetchInterval: (query) => {
        const status = query.state.data?.status;
        if (status === "done" || status === "error") return false;
        return 1000;
      },
    },
  );

  const users = useMemo(() => data?.rows.mstUser ?? [], [data]);
  const spaces = useMemo(() => data?.rows.mstSpace ?? [], [data]);

  const syncMutation = api.clickup.syncToDb.useMutation();

  const startSync = useCallback(
    (input: {
      userId: string;
      spaceId: string;
      dateFrom: string;
      dateTo: string;
    }) => {
      const syncRunId = crypto.randomUUID();
      setActiveSyncRunId(syncRunId);

      const activeUserIds =
        input.userId === "all"
          ? users
              .filter(
                (u) =>
                  String((u as { status?: string }).status ?? "")
                    .toLowerCase() === "active",
              )
              .map((u) => String((u as { id: string }).id))
          : [input.userId];

      if (activeUserIds.length === 0) {
        showAlert("ไม่มี MST_USER สถานะ Active สำหรับ sync", "warning");
        setActiveSyncRunId(null);
        return;
      }

      void (async () => {
        let totalTasks = 0;
        try {
          for (let i = 0; i < activeUserIds.length; i += 1) {
            const result = await syncMutation.mutateAsync({
              ...input,
              userId: activeUserIds[i]!,
              syncRunId,
              batchUserIndex: i,
              batchTotalUsers: activeUserIds.length,
            });
            if (result.kind === "skipped") {
              showAlert(`ข้าม: ${result.message}`, "warning");
              return;
            }
            if (result.kind === "error") {
              showAlert(
                `โหลด Task ล้มเหลว [${result.status}]: ${result.body}`,
                "error",
              );
              return;
            }
            if (result.kind === "ok") {
              totalTasks += result.synced.tasks;
            }
          }
          await Promise.all([
            utils.dataViewer.getSnapshot.invalidate(),
            utils.dataViewer.getMstTasksPage.invalidate(),
          ]);
          showAlert(
            `โหลด Task สำเร็จ: พบ ${totalTasks} tasks (${activeUserIds.length} users)`,
            "success",
          );
        } catch (err) {
          const msg = err instanceof Error ? err.message : "โหลด Task ล้มเหลว";
          const hint =
            /Unexpected token\s*['"]<['"]|is not valid JSON/i.test(msg)
              ? "request เกินเวลา ~30s — ลองเลือก user เดียว / ช่วงวันสั้นลง"
              : msg;
          showAlert(`โหลด Task ล้มเหลว: ${hint}`, "error");
        } finally {
          window.setTimeout(() => setActiveSyncRunId(null), 2500);
        }
      })();
    },
    [
      syncMutation,
      users,
      showAlert,
      utils.dataViewer.getMstTasksPage,
      utils.dataViewer.getSnapshot,
    ],
  );

  const syncProgress = syncProgressQ.data;
  const showSyncProgress =
    Boolean(activeSyncRunId) &&
    (syncMutation.isPending ||
      (syncProgress != null &&
        (syncProgress.status === "running" || syncProgress.status === "done")));
  const syncProgressMessage =
    syncProgress?.message ??
    (syncMutation.isPending ? "กำลัง sync จาก ClickUp…" : "");
  const syncProgressPercent = syncProgress?.percent ?? 0;

  const rows = useMemo(
    () => (data?.rows[activeTable] ?? []) as Record<string, unknown>[],
    [activeTable, data],
  );

  const setSeqMut = api.dataViewer.setMstUserSeqTeamPointByOrder.useMutation({
    onSuccess: async (res) => {
      await utils.dataViewer.getSnapshot.invalidate();
      showAlert(`อัปเดต seqTeamPoint แล้ว ${res.updated} แถว`, "success");
    },
    onError: (err) => {
      showAlert(`อัปเดตไม่สำเร็จ: ${err.message}`, "error");
    },
  });

  const updateSeqMut = api.dataViewer.updateMstUserSeqTeamPoint.useMutation({
    onSuccess: async () => {
      await utils.dataViewer.getSnapshot.invalidate();
    },
    onError: (err) => {
      showAlert(`บันทึก seqTeamPoint ไม่สำเร็จ: ${err.message}`, "error");
    },
  });

  const commitSeqTeamPoint = useCallback(
    (userId: string, next: string | null) => {
      updateSeqMut.mutate({ userId, seqTeamPoint: next });
    },
    [updateSeqMut],
  );

  const columns = useMemo(() => {
    if (rows.length === 0) return [] as string[];
    const keys = Object.keys(rows[0] as Record<string, unknown>);
    if (activeTable === "mstUser") {
      const preferred = [
        "id",
        "name",
        "seqTeamPoint",
        "role",
        "company",
        "status",
        "mstTeamId",
        "profilePictureUrl",
        "createdAt",
        "updatedAt",
      ];
      const rest = keys.filter((k) => !preferred.includes(k)).sort();
      return [...preferred.filter((k) => keys.includes(k)), ...rest];
    }
    // MST_INT — ซ่อนคอลัมน์ต่อไปนี้ใน UI เท่านั้น (แถวจาก API ยังมีครบ)
    // spaceId
    // spaceName
    // month
    // year
    if (activeTable === "mstInt") {
      const hide = new Set(["spaceId", "spaceName", "month", "year"]);
      return keys.filter((k) => !hide.has(k));
    }
    return keys;
  }, [rows, activeTable]);
  const tableColumns = useMemo<DataTableColumn<Record<string, unknown>>[]>(
    () =>
      columns.map((column) => ({
        key: column,
        header: column,
        thClassName: "whitespace-nowrap",
        tdClassName:
          column === "seqTeamPoint" && activeTable === "mstUser"
            ? "whitespace-nowrap py-1 text-slate-800"
            : "max-w-[320px] whitespace-nowrap text-slate-800",
        render: (row) => {
          if (column === "seqTeamPoint" && activeTable === "mstUser") {
            const id = String(row.id ?? "").trim();
            if (!id) return formatCell(row[column]);
            return (
              <MstUserSeqTeamPointCell
                userId={id}
                serverSeq={row.seqTeamPoint}
                disabled={updateSeqMut.isPending}
                onCommit={commitSeqTeamPoint}
              />
            );
          }
          if (column === "url" && typeof row[column] === "string" && row[column]) {
            return (
              <a
                href={row[column] as string}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-600 hover:underline"
              >
                {row[column] as string}
              </a>
            );
          }
          if (column === "name" && activeTable === "mstUser") {
            const cell = formatCell(row[column]);
            const pic = row.profilePictureUrl;
            const url =
              typeof pic === "string" && pic.trim() ? pic.trim() : null;
            return (
              <span className="flex items-center gap-2">
                <AvatarThumb
                  label={cell === "-" ? String(row.id ?? "?") : cell}
                  imageUrl={url}
                  sizeClassName="h-7 w-7"
                  textClassName="text-[9px] font-bold"
                />
                <span className="min-w-0 truncate">{cell}</span>
              </span>
            );
          }
          if (column === "userName" && activeTable === "mstInt") {
            const cell = formatCell(row[column]);
            const uid = row.userId;
            if (typeof uid === "string" && uid.trim()) {
              return (
                <span className="flex items-center gap-2">
                  <AvatarThumb
                    label={cell === "-" ? uid : cell}
                    imageUrl={null}
                    sizeClassName="h-7 w-7"
                    textClassName="text-[9px] font-bold"
                  />
                  <span className="min-w-0 truncate">{cell}</span>
                </span>
              );
            }
          }
          return formatCell(row[column]);
        },
      })),
    [columns, activeTable, updateSeqMut.isPending, commitSeqTeamPoint],
  );

  const applySeqFromDisplayedOrder = () => {
    const list = (data?.rows.mstUser ?? []) as Record<string, unknown>[];
    const orderedUserIds = list
      .map((r) => String(r.id ?? "").trim())
      .filter((id) => id.length > 0);
    if (orderedUserIds.length === 0) {
      showAlert("ไม่มีแถวให้อัปเดต — ลอง Refresh", "warning");
      return;
    }
    setSeqMut.mutate({ orderedUserIds, startAt: 1 });
  };

  const onClearCurrentTable = () => {
    const tableName = tableLabels[activeTable];
    const ok = window.confirm(
      `ยืนยันลบข้อมูลใน ${tableName}?\nการกระทำนี้ย้อนกลับไม่ได้`,
    );
    if (!ok) return;
    clearData.mutate({ target: activeTable });
  };

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-5 px-4 py-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Table Viewer
        </h1>
        <p className="text-sm text-slate-600">
          ดูข้อมูลในตารางหลักของระบบ
        </p>
      </header>

      <AppCard className="flex flex-wrap items-center gap-2 p-3">
        {(["mstTeam", "mstUser", "mstSpace", "mstTask", "mstInt", "mstStatus"] as TableKey[]).map(
          (key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTable(key)}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${key === activeTable
                  ? "border-sky-700 bg-sky-700 text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                }`}
            >
              {tableLabels[key]}{" "}
              <span className="ml-1 text-xs opacity-80">
                ({data?.counts[key] ?? 0})
              </span>
            </button>
          ),
        )}
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {activeTable !== "mstTask" ? (
            <>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Rows
              </label>
              <select
                value={take}
                onChange={(e) => setTake(Number(e.target.value))}
                className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm text-slate-800"
              >
                <option value={50}>50</option>
                <option value={100}>100</option>
                <option value={200}>200</option>
                <option value={500}>500</option>
              </select>
            </>
          ) : (
            <span className="text-xs text-slate-500">
              ตาราง MST_TASK ใช้ตัวเลือกแบ่งหน้าด้านล่าง
            </span>
          )}
          <button
            type="button"
            onClick={() => void refetch()}
            className="rounded-md border border-slate-300 bg-white px-3 py-1 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            {isFetching ? "Refreshing..." : "Refresh"}
          </button>
          <button
            type="button"
            onClick={onClearCurrentTable}
            disabled={clearData.isPending}
            className="rounded-md border border-rose-600 bg-rose-600 px-3 py-1 text-sm font-medium text-white hover:bg-rose-700 disabled:opacity-50"
          >
            {clearData.isPending ? "Deleting..." : `Delete ${tableLabels[activeTable]}`}
          </button>
        </div>
      </AppCard>

      {activeTable === "mstUser" && (
        <AppCard className="flex justify-end border-amber-100 bg-amber-50/40 p-2">
          <button
            type="button"
            onClick={applySeqFromDisplayedOrder}
            disabled={setSeqMut.isPending || rows.length === 0}
            className="rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700 disabled:opacity-50"
          >
            {setSeqMut.isPending ? "กำลังบันทึก…" : "SEQTEAMPOINT AUTO"}
          </button>
        </AppCard>
      )}

      {activeTable === "mstTask" && (
        <AppCard className="flex flex-col gap-3 p-3 bg-sky-50/50 border-sky-100">
        <p className="text-xs text-slate-600">
          Load Task ดึงจาก ClickUp ตาม{" "}
          <span className="font-medium text-slate-800">due date</span> แล้ว upsert — ลบเฉพาะงาน
          ที่ไม่มีใน ClickUp หลัง sync สำเร็จต่อ user (งานไม่มี due date จะไม่ถูกดึง)
        </p>
        <div className="flex flex-wrap items-center gap-3">
        <SearchableDropdown
          label="User"
          items={[
            { id: "all", label: "All" },
            ...users.map((u: Record<string, unknown>) => ({
              id: String(u.id ?? ""),
              label: String(u.name ?? ""),
              imageUrl: (u.profilePictureUrl as string | null | undefined) ?? null,
            })),
          ]}
          valueId={syncUserId}
          onChange={setSyncUserId}
          minWidthClassName="min-w-[12rem]"
        />
        <SearchableDropdown
          label="Space"
          items={[{ id: "all", label: "All" }, ...spaces.map((s: any) => ({ id: s.id, label: s.name }))]}
          valueId={syncSpaceId}
          onChange={setSyncSpaceId}
          minWidthClassName="min-w-[12rem]"
        />
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500 uppercase">Due from</label>
            <input
              type="date"
              value={syncDateFrom}
              onChange={(e) => setSyncDateFrom(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500 uppercase">Due to</label>
            <input
              type="date"
              value={syncDateTo}
              onChange={(e) => setSyncDateTo(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900"
            />
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                startSync({
                  userId: "all",
                  spaceId: "all",
                  dateFrom: "",
                  dateTo: "",
                })
              }
              disabled={syncMutation.isPending}
              className="rounded-md border border-sky-700 bg-white px-4 py-1.5 text-sm font-medium text-sky-800 hover:bg-sky-50 disabled:opacity-50"
              title="ทุก user/space ที่ Active — due ย้อนหลัง 190 วัน (ไม่ใช้ช่วงวันที่ด้านบน)"
            >
              {syncMutation.isPending ? "Loading..." : "Load Task 190 วัน)"}
            </button>
            <button
              type="button"
              onClick={() =>
                startSync({
                  userId: syncUserId,
                  spaceId: syncSpaceId,
                  dateFrom: syncDateFrom,
                  dateTo: syncDateTo,
                })
              }
              disabled={syncMutation.isPending}
              className="rounded-md bg-sky-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
            >
              {syncMutation.isPending ? "Loading..." : "Load Task"}
            </button>
          </div>
        </div>
        {showSyncProgress ? (
          <div className="rounded-lg border border-sky-200 bg-white/80 px-3 py-2">
            <p className="text-sm font-medium text-sky-900">{syncProgressMessage}</p>
            {syncProgress && syncProgress.totalUsers > 0 ? (
              <p className="mt-0.5 text-xs text-slate-600">
                ผู้ใช้ {syncProgress.currentUserIndex}/{syncProgress.totalUsers}
                {syncProgress.currentUserName
                  ? ` — ${syncProgress.currentUserName}`
                  : ""}
              </p>
            ) : null}
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-sky-100">
              <div
                className="h-full bg-sky-600 transition-all duration-300 ease-out"
                style={{
                  width: `${Math.min(100, Math.max(0, syncProgressPercent))}%`,
                }}
              />
            </div>
            <p className="mt-1 text-right text-xs tabular-nums text-slate-500">
              {Math.round(syncProgressPercent)}%
            </p>
          </div>
        ) : null}
        </AppCard>
      )}

      {isLoading ? (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          Loading table data...
        </p>
      ) : null}

      {isError ? (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          โหลดข้อมูลไม่สำเร็จ: {error.message}
        </p>
      ) : null}

      {!isLoading && !isError ? (
        activeTable === "mstTask" ? (
          tasksPageQ.isError ? (
            <p
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              role="alert"
            >
              โหลด MST_TASK ไม่สำเร็จ: {tasksPageQ.error.message}
            </p>
          ) : (
            <MstTaskDisplayTable
              rows={tasksPageQ.data?.tasks ?? []}
              isLoading={tasksPageQ.isLoading || (tasksPageQ.isFetching && !tasksPageQ.data)}
              emptyMessage="ไม่มีข้อมูลใน MST_TASK"
              pagination={{
                page: taskPage,
                pageSize: taskPageSize,
                totalCount: tasksPageQ.data?.pagination.totalCount ?? 0,
                totalPages: tasksPageQ.data?.pagination.totalPages ?? 1,
                truncatedToMax: tasksPageQ.data?.pagination.truncatedToMax ?? false,
                onPageChange: setTaskPage,
                onPageSizeChange: (size) => {
                  setTaskPageSize(size);
                  setTaskPage(0);
                },
              }}
            />
          )
        ) : activeTable === "mstStatus" ? (
          <MstStatusSetup />
        ) : (
          <DataTable<Record<string, unknown>>
            columns={tableColumns}
            rows={rows as Record<string, unknown>[]}
            rowKey={(row, index) =>
              activeTable === "mstUser" && typeof row.id === "string"
                ? row.id
                : `${activeTable}-${index}`
            }
            emptyMessage={`ไม่มีข้อมูลใน ${tableLabels[activeTable]}`}
            minWidthClassName="min-w-[900px]"
          />
        )
      ) : null}
    </div>
  );
}

function formatCell(value: unknown): string {
  if (value == null) return "-";
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "object") {
    try {
      return JSON.stringify(value);
    } catch {
      return "[object]";
    }
  }
  return String(value);
}
