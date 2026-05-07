"use client";

import { useMemo, useState } from "react";

import { AppCard, DataTable, type DataTableColumn } from "~/components/ui";
import { api } from "~/utils/api";

type TableKey = "mstTeam" | "mstUser" | "mstSpace" | "mstTask" | "mstInt";

const tableLabels: Record<TableKey, string> = {
  mstTeam: "MST_TEAM",
  mstUser: "MST_USER",
  mstSpace: "MST_SPACE",
  mstTask: "MST_TASK",
  mstInt: "MST_INT",
};

export function DataViewerScreen() {
  const utils = api.useUtils();
  const [activeTable, setActiveTable] = useState<TableKey>("mstUser");
  const [take, setTake] = useState(100);

  const { data, isLoading, isError, error, refetch, isFetching } =
    api.dataViewer.getSnapshot.useQuery(
      { take },
      {
        staleTime: 20_000,
        refetchOnWindowFocus: false,
      },
    );
  const clearData = api.dataViewer.clearMstData.useMutation({
    onSuccess: async (result) => {
      await utils.dataViewer.getSnapshot.invalidate();
      const deletedSummary = Object.entries(result.deleted)
        .map(([k, v]) => `${k}: ${v}`)
        .join(", ");
      window.alert(`ลบข้อมูลสำเร็จ (${result.target}) -> ${deletedSummary}`);
    },
    onError: (err) => {
      window.alert(`ลบข้อมูลไม่สำเร็จ: ${err.message}`);
    },
  });

  const rows = useMemo(() => data?.rows[activeTable] ?? [], [activeTable, data]);
  const columns = useMemo(() => {
    if (rows.length === 0) return [] as string[];
    return Object.keys(rows[0] as Record<string, unknown>);
  }, [rows]);
  const tableColumns = useMemo<DataTableColumn<Record<string, unknown>>[]>(
    () =>
      columns.map((column) => ({
        key: column,
        header: column,
        thClassName: "whitespace-nowrap",
        tdClassName: "max-w-[320px] whitespace-nowrap text-slate-800",
        render: (row) => formatCell(row[column]),
      })),
    [columns],
  );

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
          ดูข้อมูลในตารางหลักของระบบ (ล่าสุดก่อน) แบบอ่านอย่างเดียว
        </p>
      </header>

      <AppCard className="flex flex-wrap items-center gap-2 p-3">
        {(["mstTeam", "mstUser", "mstSpace", "mstTask", "mstInt"] as TableKey[]).map(
          (key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTable(key)}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${
                key === activeTable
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
        <div className="ml-auto flex items-center gap-2">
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
        <DataTable<Record<string, unknown>>
          columns={tableColumns}
          rows={rows as Record<string, unknown>[]}
          rowKey={(_, index) => `${activeTable}-${index}`}
          emptyMessage={`ไม่มีข้อมูลใน ${tableLabels[activeTable]}`}
          minWidthClassName="min-w-[900px]"
        />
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
