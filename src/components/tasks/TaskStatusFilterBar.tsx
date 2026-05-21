"use client";

import { useMemo, useState } from "react";

import { useTaskStatusFilter } from "~/hooks/useTaskStatusFilter";

type TaskStatusFilterBarProps = {
  /** รายการ status แบบจัดกลุ่มจาก API */
  groupedOptions: readonly { groupName: string; statuses: string[] }[];
  disabled?: boolean;
  /** Task overview: หุบทั้งแถบ + หุบทีละ group */
  collapsible?: boolean;
  /** ชื่อ Space สำหรับแสดงเมื่อหุบแถบ (เฉพาะ collapsible) */
  spaceLabel?: string;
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

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={[
        "h-4 w-4 shrink-0 text-slate-500 transition-transform",
        open ? "rotate-90" : "",
      ].join(" ")}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/**
 * เลือกหลาย task status — ส่ง [] ไป API = ไม่กรอง (รวมทุก status รวม null)
 * สถานะเลือกถูกเก็บใน Zustand + localStorage ใช้ร่วมข้ามหน้า
 */
export function TaskStatusFilterBar({
  groupedOptions,
  disabled,
  collapsible = false,
  spaceLabel,
}: TaskStatusFilterBarProps) {
  const options = useMemo(
    () => groupedOptions.flatMap((g) => g.statuses),
    [groupedOptions],
  );

  const { isHydrated, statusSel, toggleStatus, selectAllStatuses, deselectAllStatuses } =
    useTaskStatusFilter(options);

  const [sectionOpen, setSectionOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(() => new Set());

  const toggleGroup = (groupName: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupName)) next.delete(groupName);
      else next.add(groupName);
      return next;
    });
  };

  if (groupedOptions.length === 0) {
    return (
      <p className="text-xs text-slate-500">
        ไม่พบ status สำหรับ Space นี้ — sync งานก่อนแล้วรีเฟรช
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

  const selectionSummary = noneSelected
    ? "ไม่เลือกสถานะ"
    : allSelected
      ? `ทุกสถานะ (${options.length})`
      : `${statusSel.size} / ${options.length} สถานะ`;

  const headerRow = (
    <div className="flex flex-wrap items-center justify-between gap-2">
      {collapsible ? (
        <button
          type="button"
          className="inline-flex min-w-0 flex-1 items-center gap-1.5 text-left"
          onClick={() => setSectionOpen((o) => !o)}
          aria-expanded={sectionOpen}
        >
          <Chevron open={sectionOpen} />
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Task status
          </span>
          {!sectionOpen && (
            <span className="truncate text-xs font-normal normal-case text-slate-600">
              · {spaceLabel ? `${spaceLabel} · ` : ""}
              {selectionSummary}
            </span>
          )}
        </button>
      ) : (
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Task status
        </span>
      )}
      {(sectionOpen || !collapsible) && (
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
      )}
    </div>
  );

  const groupsBlock = (
    <div className="flex flex-col gap-3">
      {groupedOptions.map((group) => {
        const groupOpen = !collapsible || expandedGroups.has(group.groupName);
        const selectedInGroup = group.statuses.filter((s) => statusSel.has(s)).length;

        return (
          <div key={group.groupName} className="space-y-1.5">
            {collapsible ? (
              <button
                type="button"
                className="flex w-full items-center gap-1.5 border-b border-slate-100 pb-1 text-left"
                onClick={() => toggleGroup(group.groupName)}
                aria-expanded={groupOpen}
              >
                <Chevron open={groupOpen} />
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {group.groupName}
                </span>
                <span className="ml-auto text-[10px] font-medium normal-case text-slate-400">
                  {selectedInGroup}/{group.statuses.length}
                </span>
              </button>
            ) : (
              <h4 className="border-b border-slate-100 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {group.groupName}
              </h4>
            )}
            {groupOpen && (
              <div className="flex flex-wrap gap-2">
                {group.statuses.map((s) => {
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
            )}
          </div>
        );
      })}
    </div>
  );

  const footerHint = (
    <>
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
    </>
  );

  const bodyVisible = !collapsible || sectionOpen;

  return (
    <div className="space-y-2">
      {headerRow}
      {bodyVisible && (
        <>
          {groupsBlock}
          {footerHint}
        </>
      )}
    </div>
  );
}
