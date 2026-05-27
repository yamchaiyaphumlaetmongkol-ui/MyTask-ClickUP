"use client";

import { useSession } from "next-auth/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { RouterOutputs } from "~/utils/api";
import { api } from "~/utils/api";

import { TeamPointsDataTable } from "./TeamPointsDataTable";
import { formatDecimal } from "./format";

import {
  MonthDropdown,
  PointFractionDigitsSelect,
  SearchableDropdown,
  YearDropdown,
  usePointDisplay,
} from "~/components/ui";
import { TaskStatusFilterBar } from "~/components/tasks";
import { useTaskStatusFilter } from "~/hooks/useTaskStatusFilter";
import { useTaskDashboardFiltersQuery } from "~/hooks/useTaskDashboardFiltersQuery";
import { TASK_STATUS_FILTER_NONE_SENTINEL } from "~/lib/taskStatusFilterSentinel";

type ReportPayload = RouterOutputs["teamPoints"]["getReport"];

export function TeamPointsScreen() {
  const { status } = useSession();
  const [team, setTeam] = useState("all");
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState<number | "all">("all");
  const { fractionDigits } = usePointDisplay();
  const appliedTeamDefault = useRef(false);

  const identityQ = api.userIdentity.getMe.useQuery(undefined, {
    enabled: status === "authenticated",
    staleTime: 30_000,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (appliedTeamDefault.current) return;
    if (status !== "authenticated") return;
    if (!identityQ.data) return;
    const tid = identityQ.data.mstTeamId;
    if (tid == null) return;
    appliedTeamDefault.current = true;
    setTeam(String(tid));
  }, [status, identityQ.data]);

  const filtersQ = useTaskDashboardFiltersQuery();
  const taskStatusOptions = useMemo(
    () => (filtersQ.data?.taskStatusesGrouped ?? []).flatMap((g) => g.statuses),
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

  const { data, isError, error } = api.teamPoints.getReport.useQuery(
    {
      team,
      year,
      month,
      statuses: statusesForApi,
    },
    { staleTime: 30_000 },
  );

  const exportExcel = useCallback(async () => {
    if (!data) return;

    const [{ default: ExcelJS }, { saveAs }] = await Promise.all([
      import("exceljs"),
      import("file-saver"),
    ]);
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Team Points");

    const teamLabel = data.teamOptions.find((o) => o.value === data.filters.team)?.label ?? data.filters.team;
    const yearStr = String(data.filters.year + 543);
    const numFmt = `#,##0.${"0".repeat(fractionDigits)}`;

    // 1. Year & Team Info
    const yearCell = worksheet.getCell("A1");
    yearCell.value = `Year : ${yearStr}`;
    yearCell.font = { bold: true };

    const teamCell = worksheet.getCell("A2");
    teamCell.value = `Team : ${teamLabel}`;
    teamCell.font = { bold: true };

    // 2. Header
    const header = [
      "Name",
      ...Array.from({ length: 12 }, (_, i) => String(i + 1)),
      "Total",
      "Avg 1-6",
      "Avg 7-12",
    ];

    const headerRow = worksheet.getRow(4);
    headerRow.values = header;
    headerRow.font = { bold: true };

    // Header Borders (Thick)
    headerRow.eachCell((cell) => {
      cell.border = {
        top: { style: "thick" },
        left: { style: "thick" },
        bottom: { style: "thick" },
        right: { style: "thick" },
      };
    });

    // 3. Data Rows
    let currentRow = 5;
    for (const row of data.members) {
      const dataRow = worksheet.getRow(currentRow);
      const values = [
        row.name,
        ...row.periods,
        null, // Total placeholder
        null, // Avg 1-6 placeholder
        null, // Avg 7-12 placeholder
      ];
      dataRow.values = values;

      // Formulas
      const r = currentRow;
      dataRow.getCell(14).value = { formula: `SUM(B${r}:M${r})` };
      dataRow.getCell(15).value = { formula: `AVERAGE(B${r}:G${r})` };
      dataRow.getCell(16).value = { formula: `AVERAGE(H${r}:M${r})` };

      // Normal Borders & Number Format (matches UI decimal setting)
      dataRow.eachCell((cell, colNumber) => {
        if (colNumber > 1) {
          cell.numFmt = numFmt;
        }
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
      });

      currentRow++;
    }

    // 4. Footer (Total)
    const lastRowIndex = currentRow;
    const footerRow = worksheet.getRow(lastRowIndex);
    const footerLabelCell = footerRow.getCell(1);
    footerLabelCell.value = "Total";
    footerLabelCell.font = { bold: true };

    const periodCols = ["B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"];
    periodCols.forEach((col, idx) => {
      footerRow.getCell(idx + 2).value = { formula: `SUM(${col}5:${col}${lastRowIndex - 1})` };
    });

    footerRow.getCell(14).value = { formula: `SUM(N5:N${lastRowIndex - 1})` };
    footerRow.getCell(15).value = { formula: `AVERAGE(O5:O${lastRowIndex - 1})` };
    footerRow.getCell(16).value = { formula: `AVERAGE(P5:P${lastRowIndex - 1})` };

    footerRow.eachCell((cell, colNumber) => {
      cell.font = { bold: true };
      if (colNumber > 1) {
        cell.numFmt = numFmt;
      }
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });

    // 5. Auto-fit Columns
    worksheet.columns.forEach((column) => {
      let maxColumnLength = 0;
      column.eachCell?.({ includeEmpty: true }, (cell) => {
        const columnLength = cell.value ? String(cell.value).length : 0;
        if (columnLength > maxColumnLength) {
          maxColumnLength = columnLength;
        }
      });
      column.width = maxColumnLength < 10 ? 10 : maxColumnLength + 2;
    });

    // Export
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    saveAs(blob, `team-points-${yearStr}-${teamLabel}.xlsx`);
  }, [data, fractionDigits]);

  const summary = data?.summary;

  const teamOptions = useMemo(() => {
    return data?.teamOptions ?? [{ value: "all", label: "All" }];
  }, [data?.teamOptions]);

  return (
    <div className="mx-auto w-[80%] max-w-none space-y-3 px-1 py-3">
      {/* ปรับระยะขอบ: w-[99%] | px-1 | py-3 | space-y-3 (Availability ใช้ 98% / py-4 / space-y-4) */}
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          คะแนนทีม
        </h1>
        <p className="text-sm text-slate-600">
          คะแนนรายทีม 1–12 เดือน พร้อมผลรวมและค่าเฉลี่ย
        </p>
      </header>

      {identityQ.isError && (
        <p
          className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900"
          role="status"
        >
          โหลดสถานะการผูกตัวตนไม่สำเร็จ — กรองทีมด้วยตนเองได้ตามปกติ (
          {identityQ.error.message})
        </p>
      )}

      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-end">
        <div className="w-full sm:w-[250px]">
          <SearchableDropdown
            label="ทีม"
            items={teamOptions.map((o) => ({ id: o.value, label: o.label }))}
            valueId={team}
            onChange={setTeam}
            minWidthClassName="w-full"
          />
        </div>
        <div className="w-full sm:w-[150px]">
          <YearDropdown
            label="ปี"
            value={String(year)}
            onChange={(y) => setYear(Number(y))}
          />
        </div>
        {/* <div className="w-full sm:w-[150px]">
          <MonthDropdown
            value={String(month)}
            onChange={(m) => setMonth(m === "all" ? "all" : Number(m))}
            includeAll={true}
          />
        </div> */}
        <div className="w-full sm:w-[120px]">
          <PointFractionDigitsSelect id="team-points-decimals" className="w-full" />
        </div>
        <div className="mt-2 flex w-full flex-wrap gap-2 sm:ml-auto sm:mt-0 sm:w-auto">
          {/* <button
            type="button"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50"
            onClick={() => void refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Loading…" : "load"}
          </button> */}
          <button
            type="button"
            className="rounded-lg border border-sky-600 bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
            onClick={exportExcel}
            disabled={!data}
          >
            export
          </button>
        </div>
      </div>

      {taskStatusOptions.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <TaskStatusFilterBar
            groupedOptions={filtersQ.data?.taskStatusesGrouped ?? []}
            disabled={filtersQ.isLoading}
            collapsible
          />
        </div>
      )}

      {summary && (
        <div className="grid gap-3 sm:grid-cols-3">
          <SummaryCard
            title="คะแนนรวม (1–12 เดือน)"
            value={formatDecimal(summary.totalPoint1To12, fractionDigits)}
          />
          <SummaryCard
            title="ค่าเฉลี่ย 1–6 เดือน"
            value={formatDecimal(summary.average1To6, fractionDigits)}
          />
          <SummaryCard
            title="ค่าเฉลี่ย 7–12 เดือน"
            value={formatDecimal(summary.average7To12, fractionDigits)}
          />
        </div>
      )}

      {isError && (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {error?.message ?? "Failed to load report"}
        </p>
      )}
      {data && <TeamPointsDataTable report={data} />}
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

