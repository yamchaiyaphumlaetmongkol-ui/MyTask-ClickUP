"use client";

import { useTaskStatusFilter } from "~/hooks/useTaskStatusFilter";

type TaskStatusFilterBarProps = {
  /** รายการ status จาก MST_TASK (distinct) */
  options: readonly string[];
  disabled?: boolean;
};

function TaskStatusFilterSkeleton() {
  return (
    <div className="space-y-2" aria-busy="true" aria-live="polite">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="h-3 w-20 animate-pulse rounded bg-slate-200" />
        <div className="flex gap-1.5">
          <span className="h-7 w-[4.5rem] animate-pulse rounded-md bg-slate-200" />
          <span className="h-7 w-[4.5rem] animate-pulse rounded-md bg-slate-200" />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 6 }, (_, i) => (
          <span
            key={i}
            className="h-7 w-20 animate-pulse rounded-full bg-slate-200"
          />
        ))}
      </div>
      <p className="text-xs text-slate-500">กำลังโหลดตัวกรองสถานะ…</p>
    </div>
  );
}

/**
 * เลือกหลาย task status — ส่ง [] ไป API = ไม่กรอง (รวมทุก status รวม null)
 * สถานะเลือกถูกเก็บใน Zustand + localStorage ใช้ร่วมข้ามหน้า
 */
export function TaskStatusFilterBar({ options, disabled }: TaskStatusFilterBarProps) {
  const { isHydrated, statusSel, toggleStatus, selectAllStatuses, deselectAllStatuses } =
    useTaskStatusFilter(options);

  if (options.length === 0) {
    return (
      <p className="text-xs text-slate-500">
        ไม่พบ status ใน MST_TASK — sync งานก่อนแล้วรีเฟรช
      </p>
    );
  }

  if (!isHydrated) {
    return <TaskStatusFilterSkeleton />;
  }

  const allSelected =
    options.length > 0 && options.every((s) => statusSel.has(s));
  const noneSelected = statusSel.size === 0;
  const controlsDisabled = Boolean(disabled);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Task status
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            disabled={controlsDisabled || allSelected}
            onClick={selectAllStatuses}
            className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            Select all
          </button>
          <button
            type="button"
            disabled={controlsDisabled || noneSelected}
            onClick={deselectAllStatuses}
            className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            Clear all
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((s) => {
          const checked = statusSel.has(s);
          const id = `task-status-${encodeURIComponent(s).slice(0, 80)}`;
          return (
            <label
              key={s}
              className={[
                "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
                checked
                  ? "border-sky-500 bg-sky-50 text-sky-900"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50",
              ].join(" ")}
            >
              <input
                id={id}
                type="checkbox"
                className="h-3.5 w-3.5 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                checked={checked}
                disabled={controlsDisabled}
                onChange={() => toggleStatus(s)}
              />
              <span className="max-w-[200px] truncate">{s}</span>
            </label>
          );
        })}
      </div>
      {noneSelected ? (
        <p className="text-xs text-slate-500">
          ไม่เลือกสถานะใด — ไม่แสดงงานในตาราง
        </p>
      ) : !allSelected ? (
        <p className="text-xs text-slate-500">
          แสดงเฉพาะ {statusSel.size} / {options.length} สถานะ
        </p>
      ) : (
        <p className="text-xs text-slate-500">
          เลือกครบทุกสถานะ — แสดงข้อมูลทั้งหมด (รวมงานที่ status ว่าง/null)
        </p>
      )}
    </div>
  );
}
