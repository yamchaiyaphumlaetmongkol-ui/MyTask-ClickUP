"use client";

import { useEffect, useState } from "react";

import { MstTaskDisplayTable } from "~/components/tasks";
import { SearchableDropdown, MonthDropdown, YearDropdown } from "~/components/ui";
import type { MstTaskPageSize } from "~/types/mstTaskTableRow";
import { api } from "~/utils/api";

export function PersonTaskOverviewScreen() {
  const [assigneeId, setAssigneeId] = useState("");
  const [spaceId, setSpaceId] = useState("all");
  const [month, setMonth] = useState<number | "all">(new Date().getMonth() + 1);
  const [year, setYear] = useState<number | "all">(new Date().getFullYear());
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState<MstTaskPageSize>(25);

  const filtersQ = api.taskDashboard.getFilters.useQuery(undefined, {
    staleTime: 30_000,
    refetchOnWindowFocus: false,
  });
  const members = filtersQ.data?.members ?? [];
  const spaces = filtersQ.data?.spaces ?? [];

  const canQuery = Boolean(assigneeId);
  const overviewQ = api.taskDashboard.getPersonTaskOverview.useQuery(
    { assigneeId, spaceId, month, year, page, pageSize },
    { enabled: canQuery, staleTime: 30_000, refetchOnWindowFocus: false },
  );

  useEffect(() => {
    setPage(0);
  }, [assigneeId, spaceId, month, year]);

  useEffect(() => {
    const p = overviewQ.data?.pagination;
    if (!p || p.totalCount === 0) return;
    if (page > p.totalPages - 1) {
      setPage(Math.max(0, p.totalPages - 1));
    }
  }, [overviewQ.data?.pagination, page]);

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6 px-4 py-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Task overview
        </h1>
        <p className="text-sm text-slate-600">
          รายงานงานรายคนตามเดือน/ปี จากตาราง MST_TASK (กรองตามวันครบกำหนด due date)
          พร้อม SUM ของ Estimate และ Actual (ทุกสถานะงานที่ sync ลง DB)
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
        <div className="w-full">
          <SearchableDropdown
            label="Person"
            items={members.map((m) => ({ id: m.id, label: m.name, meta: m.role ?? "" }))}
            valueId={assigneeId}
            onChange={setAssigneeId}
            minWidthClassName="w-full"
          />
        </div>

        <div className="w-full">
          <MonthDropdown
            value={String(month)}
            onChange={(m) => setMonth(m === "all" ? "all" : Number(m))}
            format="name_number"
          />
        </div>

        <div className="w-full">
          <YearDropdown
            value={String(year)}
            onChange={(y) => setYear(y === "all" ? "all" : Number(y))}
            includeAll={true}
          />
        </div>

        <div className="w-full">
          <SearchableDropdown
            label="Space (Project)"
            items={[{ id: "all", label: "All" }, ...spaces.map((s) => ({ id: s.id, label: s.name }))]}
            valueId={spaceId}
            onChange={setSpaceId}
            minWidthClassName="w-full"
          />
        </div>
      </div>

      {!canQuery && (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
          เลือก Person เพื่อดูรายงาน
        </p>
      )}

      {canQuery && overviewQ.isLoading && (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          Loading…
        </p>
      )}

      {overviewQ.isError && (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {overviewQ.error.message}
        </p>
      )}

      {canQuery && overviewQ.data && (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <SummaryCard
              title="SUM Point Estimate"
              value={formatNum(overviewQ.data.summary.totalEstimatePoint)}
            />
            <SummaryCard
              title="Point Actual"
              value={formatNum(overviewQ.data.summary.totalActualPoint)}
            />
            <SummaryCard
              title="Task Count"
              value={String(overviewQ.data.summary.taskCount)}
            />
          </div>

          {overviewQ.data.pagination ? (
            <MstTaskDisplayTable
              rows={overviewQ.data.tasks}
              isLoading={overviewQ.isFetching && !overviewQ.isLoading}
              pagination={{
                page,
                pageSize,
                totalCount: overviewQ.data.pagination.totalCount,
                totalPages: overviewQ.data.pagination.totalPages,
                truncatedToMax: overviewQ.data.pagination.truncatedToMax,
                onPageChange: setPage,
                onPageSizeChange: (size) => {
                  setPageSize(size);
                  setPage(0);
                },
              }}
            />
          ) : null}
        </>
      )}
    </div>
  );
}

function SummaryCard(props: { title: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 px-4 py-3 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {props.title}
      </p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">
        {props.value}
      </p>
    </div>
  );
}

function formatNum(n: number) {
  return Number.isFinite(n) ? n.toLocaleString(undefined, { maximumFractionDigits: 2 }) : "0";
}
