import type { ReactNode } from "react";

import type { TaskSummary } from "./types";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const inputClassName =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20";

type TaskOverviewHeaderProps = {
  summary: TaskSummary;
  defaultUser?: string;
  defaultYear?: string;
  defaultMonth?: string;
};

export function TaskOverviewHeader({
  summary,
  defaultUser = "Pak",
  defaultYear = "2026",
  defaultMonth = "January",
}: TaskOverviewHeaderProps) {
  return (
    <header className="mb-8 rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm shadow-slate-200/40 backdrop-blur-sm sm:p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid flex-1 gap-4 sm:grid-cols-3">
          <FilterField label="User">
            <input
              type="text"
              defaultValue={defaultUser}
              className={inputClassName}
              autoComplete="off"
            />
          </FilterField>
          <FilterField label="Month">
            <select defaultValue={defaultMonth} className={inputClassName}>
              {MONTHS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </FilterField>
          <FilterField label="Year">
          <select defaultValue={defaultYear} className={inputClassName}>
              {Array.from({ length: 10 }, (_, i) => i + 2020).map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </FilterField>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <SummaryCard
            label="Estimate"
            value={summary.estimate}
            accent="sky"
          />
          <SummaryCard label="Actual" value={summary.actual} accent="violet" />
          <SummaryCard label="Diff" value={summary.diff} accent="emerald" />
        </div>
      </div>
    </header>
  );
}

function FilterField(props: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {props.label}
      </span>
      {props.children}
    </div>
  );
}

type Accent = "sky" | "violet" | "emerald";

const accentStyles: Record<
  Accent,
  { bar: string; value: string }
> = {
  sky: { bar: "bg-sky-500", value: "text-sky-700" },
  violet: { bar: "bg-violet-500", value: "text-violet-700" },
  emerald: { bar: "bg-emerald-500", value: "text-emerald-700" },
};

function SummaryCard(props: {
  label: string;
  value: number;
  accent: Accent;
}) {
  const a = accentStyles[props.accent];
  return (
    <div className="flex min-w-[7.5rem] flex-1 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/80 shadow-sm sm:min-w-[8.5rem] sm:flex-none">
      <div className={`w-1 shrink-0 ${a.bar}`} aria-hidden />
      <div className="flex flex-1 flex-col px-4 py-3">
        <span className="text-xs font-medium text-slate-500">{props.label}</span>
        <span
          className={`mt-0.5 text-xl font-bold tabular-nums tracking-tight ${a.value}`}
        >
          {props.value}
        </span>
      </div>
    </div>
  );
}
