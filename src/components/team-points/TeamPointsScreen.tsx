"use client";

import { useCallback, useMemo, useState } from "react";

import type { RouterOutputs } from "~/utils/api";
import { api } from "~/utils/api";

import { TeamPointsDataTable } from "./TeamPointsDataTable";
import { formatDecimal } from "./format";

import { SearchableDropdown, MonthDropdown, YearDropdown } from "~/components/ui";

type ReportPayload = RouterOutputs["teamPoints"]["getReport"];

export function TeamPointsScreen() {
  const [team, setTeam] = useState("all");
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState<number | "all">("all");

  const { data, isLoading, isError, error, refetch, isFetching } =
    api.teamPoints.getReport.useQuery(
      { team, year, month },
      { staleTime: 30_000 },
    );

  const exportCsv = useCallback(() => {
    if (!data) return;
    const lines = buildCsvLines(data);
    const blob = new Blob([lines.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `team-points-${data.filters.year}-${data.filters.team}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [data]);

  const summary = data?.summary;

  const teamOptions = useMemo(() => {
    return data?.teamOptions ?? [{ value: "all", label: "All" }];
  }, [data?.teamOptions]);

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6 px-4 py-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Team points
        </h1>
        <p className="text-sm text-slate-600">
          คะแนนรายคาบ 1–12 พร้อมผลรวมและค่าเฉลี่ย — ข้อมูลจากตาราง MST_TASK/MST_USER
        </p>
      </header>

      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-end">
        <div className="w-full sm:w-[250px]">
          <SearchableDropdown
            label="Team"
            items={teamOptions.map((o) => ({ id: o.value, label: o.label }))}
            valueId={team}
            onChange={setTeam}
            minWidthClassName="w-full"
          />
        </div>
        <div className="w-full sm:w-[150px]">
          <YearDropdown
            value={String(year)}
            onChange={(y) => setYear(Number(y))}
            minWidthClassName="w-full"
          />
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
            onClick={exportCsv}
            disabled={!data}
          >
            export
          </button>
        </div>
      </div>

      {summary && (
        <div className="grid gap-3 sm:grid-cols-3">
          <SummaryCard
            title="Total Point (1–12)"
            value={formatDecimal(summary.totalPoint1To12)}
          />
          <SummaryCard
            title="Average 1–6"
            value={formatDecimal(summary.average1To6)}
          />
          <SummaryCard
            title="Average 7–12"
            value={formatDecimal(summary.average7To12)}
          />
        </div>
      )}

      {isLoading && (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          Loading…
        </p>
      )}
      {isError && (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {error?.message ?? "Failed to load report"}
        </p>
      )}
      {data && !isLoading && <TeamPointsDataTable report={data} />}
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

function buildCsvLines(data: ReportPayload): string[] {
  const header = [
    "Name",
    ...Array.from({ length: 12 }, (_, i) => String(i + 1)),
    "Total",
    "Avg 1-6",
    "Avg 7-12",
  ];
  const esc = (s: string | number) => {
    const t = String(s);
    if (/[",\n]/.test(t)) return `"${t.replace(/"/g, '""')}"`;
    return t;
  };
  const teamLabel = data.teamOptions.find((o) => o.value === data.filters.team)?.label ?? data.filters.team;
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const mStr = data.filters.month === "all" ? "All" : monthNames[Number(data.filters.month) - 1];
  const yStr = String(data.filters.year).slice(-2);
  const monthYearStr = data.filters.month === "all" ? "All - All" : `${mStr}-${yStr}`;
  const teamStr = `Team : ${teamLabel}`;

  const lines: string[] = [
    `"Month/Year : ${monthYearStr}"`,
    `"${teamStr}"`,
    "",
    header.join(","),
  ];

  let rowIndex = 5;
  for (const row of data.members) {
    const r = rowIndex;
    lines.push(
      [
        esc(row.name),
        ...row.periods.map((v) => esc(v)),
        `=SUM(B${r}:M${r})`,
        `=AVERAGE(B${r}:G${r})`,
        `=AVERAGE(H${r}:M${r})`,
      ].join(","),
    );
    rowIndex++;
  }

  const lastRow = rowIndex > 2 ? rowIndex - 1 : 2;
  const periodCols = ["B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"];
  const sumCols = periodCols.map(c => `=SUM(${c}5:${c}${lastRow})`);

  lines.push(
    [
      "Total",
      ...sumCols,
      `=SUM(N5:N${lastRow})`,
      `=AVERAGE(O5:O${lastRow})`,
      `=AVERAGE(P5:P${lastRow})`,
    ].join(","),
  );

  return lines;
}
