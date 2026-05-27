"use client";

import { keepPreviousData } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { MstTaskDisplayTable, TaskStatusFilterBar } from "~/components/tasks";
import {
  MonthDropdown,
  PointFractionDigitsSelect,
  SearchableDropdown,
  YearDropdown,
  usePointDisplay,
} from "~/components/ui";
import { useTaskStatusFilter } from "~/hooks/useTaskStatusFilter";
import { useTaskDashboardFiltersQuery } from "~/hooks/useTaskDashboardFiltersQuery";
import { formatPointsForDisplay } from "~/lib/pointDisplayFormat";
import { TASK_STATUS_FILTER_NONE_SENTINEL } from "~/lib/taskStatusFilterSentinel";
import type { MstTaskPageSize } from "~/types/mstTaskTableRow";
import { api } from "~/utils/api";

const MAX_BULK_EDIT_TASKS = 20;

export function PersonTaskOverviewScreen() {
  const router = useRouter();
  const { status } = useSession();
  const { fractionDigits } = usePointDisplay();
  const [assigneeId, setAssigneeId] = useState("");
  const [spaceId, setSpaceId] = useState("all");
  const [month, setMonth] = useState<number | "all">(new Date().getMonth() + 1);
  const [year, setYear] = useState<number | "all">(new Date().getFullYear());
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState<MstTaskPageSize>(25);
  const [selectedTaskIds, setSelectedTaskIds] = useState<Set<string>>(() => new Set());
  const appliedIdentityDefault = useRef(false);

  const identityQ = api.userIdentity.getMe.useQuery(undefined, {
    enabled: status === "authenticated",
    staleTime: 30_000,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (appliedIdentityDefault.current) return;
    if (status !== "authenticated") return;
    if (!identityQ.data) return;
    const linkedId = identityQ.data.mstUserId;
    if (!linkedId) return;
    appliedIdentityDefault.current = true;
    setAssigneeId(linkedId);
  }, [status, identityQ.data]);

  const filtersQ = useTaskDashboardFiltersQuery({ spaceId });
  const members = filtersQ.data?.members ?? [];
  const spaces = filtersQ.data?.spaces ?? [];
  const taskStatusOptions = useMemo(
    () => (filtersQ.data?.taskStatusesGrouped ?? []).flatMap(g => g.statuses),
    [filtersQ.data?.taskStatusesGrouped],
  );
  const { statusSel } = useTaskStatusFilter(taskStatusOptions);

  const statusesForApi = useMemo(() => {
    if (taskStatusOptions.length === 0) return [] as string[];
    if (statusSel.size === 0) {
      return [TASK_STATUS_FILTER_NONE_SENTINEL];
    }
    if (taskStatusOptions.every((s) => statusSel.has(s))) {
      return [];
    }
    return taskStatusOptions.filter((s) => statusSel.has(s));
  }, [taskStatusOptions, statusSel]);

  const canQuery = Boolean(assigneeId);
  const overviewQ = api.taskDashboard.getPersonTaskOverview.useQuery(
    {
      assigneeId,
      spaceId,
      month,
      year,
      page,
      pageSize,
      statuses: statusesForApi,
      lightweight: true,
    },
    {
      enabled: canQuery,
      staleTime: 60_000,
      refetchOnWindowFocus: false,
      // คงตาราง/summary ชุดก่อนหน้าระหว่างเปลี่ยน filter หรือหน้า — รู้สึกเร็วขึ้นทันที
      placeholderData: keepPreviousData,
    },
  );

  useEffect(() => {
    setPage(0);
  }, [assigneeId, spaceId, month, year, statusesForApi]);

  useEffect(() => {
    setSelectedTaskIds(new Set());
  }, [assigneeId, spaceId, month, year, statusesForApi, page, pageSize]);

  const tableRows = overviewQ.data?.tasks ?? [];

  const onToggleTaskSelect = useCallback((taskId: string) => {
    setSelectedTaskIds((prev) => {
      const next = new Set(prev);
      if (next.has(taskId)) next.delete(taskId);
      else next.add(taskId);
      return next;
    });
  }, []);

  const onToggleAllTasksOnPage = useCallback(() => {
    if (tableRows.length === 0) return;
    const idsOnPage = tableRows.map((t) => t.id);
    setSelectedTaskIds((prev) => {
      const allSelected = idsOnPage.every((id) => prev.has(id));
      const next = new Set(prev);
      if (allSelected) {
        for (const id of idsOnPage) next.delete(id);
      } else {
        for (const id of idsOnPage) next.add(id);
      }
      return next;
    });
  }, [tableRows]);

  const goBulkEdit = useCallback(() => {
    if (selectedTaskIds.size === 0) return;
    const ids = [...selectedTaskIds].slice(0, MAX_BULK_EDIT_TASKS);
    const q = ids.map((id) => encodeURIComponent(id)).join(",");
    void router.push(`/create-task?taskIds=${q}`);
  }, [router, selectedTaskIds]);

  useEffect(() => {
    const p = overviewQ.data?.pagination;
    if (!p || p.totalCount === 0) return;
    if (page > p.totalPages - 1) {
      setPage(Math.max(0, p.totalPages - 1));
    }
  }, [overviewQ.data?.pagination, page]);

  return (
    <div className="mx-auto w-[80%] max-w-none space-y-3 px-1 py-3">
      {/* ปรับระยะขอบ: w-[99%] | px-1 | py-3 | space-y-3 (Availability ใช้ 98% / py-4 / space-y-4) */}
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          ภาพรวมงาน
        </h1>
        <p className="text-sm text-slate-600">
          รายงานงานรายคนตามเดือน/ปี
        </p>
      </header>

      {identityQ.isError && (
        <p
          className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900"
          role="status"
        >
          โหลดสถานะการผูกตัวตนไม่สำเร็จ (
          {identityQ.error.message})
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5">
        <div className="w-full">
          <SearchableDropdown
            label="ผู้ใช้"
            items={members.map((m) => ({
              id: m.id,
              label: m.name,
              meta: m.role ?? "",
              imageUrl: m.profilePictureUrl ?? null,
            }))}
            valueId={assigneeId}
            onChange={setAssigneeId}
            minWidthClassName="w-full"
          />
        </div>

        <div className="w-full">
          <MonthDropdown
            label="เดือน"
            value={String(month)}
            onChange={(m) => setMonth(m === "all" ? "all" : Number(m))}
            format="name_number"
          />
        </div>

        <div className="w-full">
          <YearDropdown
            label="ปี"
            value={String(year)}
            onChange={(y) => setYear(y === "all" ? "all" : Number(y))}
            includeAll={true}
          />
        </div>

        <div className="w-full">
          <SearchableDropdown
            label="Space"
            items={[{ id: "all", label: "All" }, ...spaces.map((s) => ({ id: s.id, label: s.name }))]}
            valueId={spaceId}
            onChange={setSpaceId}
            minWidthClassName="w-full"
          />
        </div>

        <div className="w-full">
          <PointFractionDigitsSelect id="task-overview-decimals" className="w-full" />
        </div>
      </div>

      {taskStatusOptions.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <TaskStatusFilterBar
            groupedOptions={filtersQ.data?.taskStatusesGrouped ?? []}
            disabled={overviewQ.isFetching || filtersQ.isLoading}
            collapsible
            spaceLabel={
              spaceId === "all"
                ? "All spaces"
                : (spaces.find((s) => s.id === spaceId)?.name ?? spaceId)
            }
          />
        </div>
      )}

      {!canQuery && (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
          เลือก ผู้ใช้ เพื่อดูรายงาน
        </p>
      )}

      {canQuery && overviewQ.isError && (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {overviewQ.error?.message ?? "Request failed"}
        </p>
      )}

      {canQuery && overviewQ.data && (
        <div className="grid gap-3 sm:grid-cols-3">
          <SummaryCard
            title="คะแนน Estimate"
            value={formatPointsForDisplay(overviewQ.data.summary.totalEstimatePoint, fractionDigits)}
          />
          <SummaryCard
            title="คะแนน Actual"
            value={formatPointsForDisplay(overviewQ.data.summary.totalActualPoint, fractionDigits)}
          />
          <SummaryCard
            title="จำนวนงาน"
            value={String(overviewQ.data.summary.taskCount)}
          />
        </div>
      )}

      {canQuery && !overviewQ.isError && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              disabled={selectedTaskIds.size === 0}
              onClick={() => void goBulkEdit()}
              className="rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              แก้ไข
              {selectedTaskIds.size > 0 ? ` (${selectedTaskIds.size})` : ""}
            </button>
          </div>
          <MstTaskDisplayTable
            rows={tableRows}
            isLoading={overviewQ.isLoading || (overviewQ.isFetching && !overviewQ.data)}
            selection={{
              selectedIds: selectedTaskIds,
              onToggle: onToggleTaskSelect,
              onToggleAllOnPage: onToggleAllTasksOnPage,
            }}
            pagination={{
              page,
              pageSize,
              totalCount: overviewQ.data?.pagination.totalCount ?? 0,
              totalPages: overviewQ.data?.pagination.totalPages ?? 1,
              truncatedToMax: overviewQ.data?.pagination.truncatedToMax ?? false,
              onPageChange: setPage,
              onPageSizeChange: (size) => {
                setPageSize(size);
                setPage(0);
              },
            }}
          />
        </div>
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
