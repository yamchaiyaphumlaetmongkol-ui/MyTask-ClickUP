"use client";

import { useMemo, useState } from "react";

import { api } from "~/utils/api";
import { SearchableDropdown } from "~/components/ui/SearchableDropdown";

export function PersonTaskOverviewScreen() {
  const [assigneeId, setAssigneeId] = useState("");
  const [spaceId, setSpaceId] = useState("all");
  const [month, setMonth] = useState<number | "all">(new Date().getMonth() + 1);
  const [year, setYear] = useState<number | "all">(new Date().getFullYear());

  const membersQ = api.clickup.getTeamMembers.useQuery();
  const spacesQ = api.clickup.getTeamSpaces.useQuery();

  const members = membersQ.data?.kind === "ok" ? membersQ.data.members : [];
  const spaces = spacesQ.data?.kind === "ok" ? spacesQ.data.spaces : [];

  const canQuery = Boolean(assigneeId);
  const overviewQ = api.clickup.getPersonTaskOverview.useQuery(
    { assigneeId, spaceId, month, year },
    { enabled: canQuery, staleTime: 30_000, refetchOnWindowFocus: false },
  );

  const yearOptions = useMemo(() => {
    const now = new Date().getFullYear();
    return [now - 1, now, now + 1];
  }, []);

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6 px-4 py-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Task overview
        </h1>
        <p className="text-sm text-slate-600">
          รายงานงานรายคนตามเดือน/ปี พร้อม SUM ของ Sprint points (Estimate) และ
          Point Actual
        </p>
      </header>

      <div className="flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <SearchableDropdown
          label="Person"
          items={members.map((m) => ({ id: m.id, label: m.name, meta: m.role }))}
          valueId={assigneeId}
          onChange={setAssigneeId}
        />

        <label className="flex flex-col gap-1 text-xs font-semibold uppercase text-slate-500">
          Month
          <select
            value={month}
            onChange={(e) =>
              setMonth(e.target.value === "all" ? "all" : Number(e.target.value))
            }
            className="min-w-[7rem] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900"
          >
            <option value="all">All</option>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs font-semibold uppercase text-slate-500">
          Year
          <select
            value={year}
            onChange={(e) =>
              setYear(e.target.value === "all" ? "all" : Number(e.target.value))
            }
            className="min-w-[7rem] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900"
          >
            <option value="all">All</option>
            {yearOptions.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs font-semibold uppercase text-slate-500">
          Space (Project)
          <select
            value={spaceId}
            onChange={(e) => setSpaceId(e.target.value)}
            className="min-w-[13rem] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900"
          >
            <option value="all">All</option>
            {spaces.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {overviewQ.isLoading && (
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

      {overviewQ.data?.kind === "skipped" && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {overviewQ.data.message}
        </p>
      )}
      {overviewQ.data?.kind === "error" && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          HTTP {overviewQ.data.status}: {overviewQ.data.body.slice(0, 400)}
          {overviewQ.data.body.length > 400 ? "…" : ""}
        </p>
      )}

      {overviewQ.data?.kind === "ok" && (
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

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[1080px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                  <th className="px-3 py-2.5">Task</th>
                  <th className="px-3 py-2.5">Space</th>
                  <th className="px-3 py-2.5">Assignees</th>
                  <th className="px-3 py-2.5">Status</th>
                  <th className="px-3 py-2.5 text-right">Estimate</th>
                  <th className="px-3 py-2.5 text-right">Actual</th>
                  <th className="px-3 py-2.5">Due date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {overviewQ.data.tasks.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-3 py-8 text-center text-slate-500">
                      ไม่พบ task ของเงื่อนไขนี้
                    </td>
                  </tr>
                ) : (
                  overviewQ.data.tasks.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50/80">
                      <td className="px-3 py-2 font-medium text-slate-900">{t.name}</td>
                      <td className="px-3 py-2 text-slate-700">{t.spaceName}</td>
                      <td className="px-3 py-2 text-slate-700">{t.assignees}</td>
                      <td className="px-3 py-2 text-slate-700">{t.status}</td>
                      <td className="px-3 py-2 text-right tabular-nums text-slate-800">
                        {formatNum(t.estimatePoint)}
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums text-slate-800">
                        {formatNum(t.actualPoint)}
                      </td>
                      <td className="px-3 py-2 text-slate-700">
                        {formatDate(t.dueDate)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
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

function formatDate(iso: string | null) {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString();
}
