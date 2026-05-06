"use client";

import { useCallback, useMemo, useState } from "react";

import type { RouterOutputs } from "~/utils/api";
import { api } from "~/utils/api";

import { TeamPointsDataTable } from "./TeamPointsDataTable";
import { formatDecimal } from "./format";

type ReportPayload = RouterOutputs["teamPoints"]["getReport"];

export function TeamPointsScreen() {
  const [team, setTeam] = useState("all");
  const [year, setYear] = useState(2026);

  const { data, isLoading, isError, error, refetch, isFetching } =
    api.teamPoints.getReport.useQuery(
      { team, year },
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
    const names = data?.members.map((m) => m.name) ?? ["A", "B"];
    return [{ value: "all", label: "All" }, ...names.map((n) => ({ value: n, label: n }))];
  }, [data?.members]);

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6 px-4 py-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Team points
        </h1>
        <p className="text-sm text-slate-600">
          คะแนนรายคาบ 1–12 พร้อมผลรวมและค่าเฉลี่ย — ข้อมูลจาก API (mock)
        </p>
      </header>

      <div className="flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <label className="flex flex-col gap-1 text-xs font-semibold uppercase text-slate-500">
          Team
          <select
            value={team}
            onChange={(e) => setTeam(e.target.value)}
            className="min-w-[8rem] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900"
          >
            {teamOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-semibold uppercase text-slate-500">
          Year
          <select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="min-w-[6rem] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900"
          >
            {[2025, 2026, 2027].map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
        <div className="ml-auto flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50"
            onClick={() => void refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Loading…" : "load"}
          </button>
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
  const lines: string[] = [header.join(",")];
  for (const row of data.members) {
    lines.push(
      [
        row.name,
        ...row.periods.map((v) => esc(v)),
        formatDecimal(row.total, 0),
        formatDecimal(row.avg1To6),
        formatDecimal(row.avg7To12),
      ].join(","),
    );
  }
  lines.push(
    [
      "Total",
      ...data.footer.periodSums.map((v) => esc(v)),
      formatDecimal(data.footer.total),
      formatDecimal(data.footer.avg1To6),
      formatDecimal(data.footer.avg7To12),
    ].join(","),
  );
  return lines;
}
