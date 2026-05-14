"use client";

import type { MstTaskPageSize, MstTaskTableRow } from "~/types/mstTaskTableRow";
import { MST_TASK_ALL_ROWS_CAP, MST_TASK_PAGE_SIZE_OPTIONS } from "~/types/mstTaskTableRow";
import { AvatarThumb, usePointDisplay } from "~/components/ui";
import { formatPointsForDisplay } from "~/lib/pointDisplayFormat";
import Link from "next/link";

export type MstTaskDisplayTablePagination = {
  page: number;
  pageSize: MstTaskPageSize;
  totalCount: number;
  totalPages: number;
  truncatedToMax: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: MstTaskPageSize) => void;
};

type MstTaskDisplayTableProps = {
  rows: MstTaskTableRow[];
  pagination: MstTaskDisplayTablePagination;
  isLoading?: boolean;
  emptyMessage?: string;
};

function formatDate(iso: string | null) {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString("th-TH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function MstTaskDisplayTable({
  rows,
  pagination,
  isLoading = false,
  emptyMessage = "ไม่พบ task",
}: MstTaskDisplayTableProps) {
  const { fractionDigits } = usePointDisplay();
  const {
    page,
    pageSize,
    totalCount,
    totalPages,
    truncatedToMax,
    onPageChange,
    onPageSizeChange,
  } = pagination;

  const offset = pageSize === "all" ? 0 : page * (pageSize as number);
  const pageStart =
    totalCount === 0 || rows.length === 0 ? 0 : offset + 1;
  const pageEnd = totalCount === 0 || rows.length === 0 ? 0 : offset + rows.length;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-700">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-slate-800">แถวต่อหน้า</span>
          <select
            value={String(pageSize)}
            onChange={(e) => {
              const v = e.target.value;
              onPageSizeChange(
                v === "all" ? "all" : (Number(v) as 10 | 25 | 50 | 100),
              );
            }}
            disabled={isLoading}
            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm text-slate-900"
            aria-label="จำนวนแถวต่อหน้า"
          >
            {MST_TASK_PAGE_SIZE_OPTIONS.map((opt) => (
              <option key={String(opt)} value={String(opt)}>
                {opt === "all" ? `All (สูงสุด ${MST_TASK_ALL_ROWS_CAP})` : opt}
              </option>
            ))}
          </select>
        </div>
        <p className="tabular-nums text-slate-600">
          {totalCount === 0
            ? "ทั้งหมด 0 รายการ"
            : `แสดง ${pageStart}–${pageEnd} จาก ${totalCount} รายการ`}
          {pageSize !== "all" && totalPages > 1 ? ` · หน้า ${page + 1}/${totalPages}` : null}
        </p>
        {pageSize !== "all" && totalPages > 1 ? (
          <div className="flex gap-1">
            <button
              type="button"
              disabled={isLoading || page <= 0}
              onClick={() => onPageChange(page - 1)}
              className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-40"
            >
              ก่อนหน้า
            </button>
            <button
              type="button"
              disabled={isLoading || page >= totalPages - 1}
              onClick={() => onPageChange(page + 1)}
              className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-40"
            >
              ถัดไป
            </button>
          </div>
        ) : null}
      </div>

      {truncatedToMax ? (
        <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          มีงานมากกว่า {MST_TASK_ALL_ROWS_CAP} รายการ — แสดงเพียง {MST_TASK_ALL_ROWS_CAP} รายการแรกเมื่อเลือก All
        </p>
      ) : null}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[1160px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-100 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
              <th className="px-3 py-2.5">Space</th>
              <th className="px-3 py-2.5">Start date</th>
              <th className="px-3 py-2.5">Due date</th>
              <th className="px-3 py-2.5">Task</th>
              <th className="px-3 py-2.5">Status</th>
              <th className="px-3 py-2.5 text-right">Estimate</th>
              <th className="px-3 py-2.5 text-right">Actual</th>
              <th className="px-3 py-2.5">Assignees</th>
              <th className="px-3 py-2.5">แก้ไข</th>
              <th className="px-3 py-2.5">URL</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              <tr>
                <td colSpan={10} className="px-3 py-8 text-center text-slate-500">
                  กำลังโหลด…
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={10} className="px-3 py-8 text-center text-slate-500">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              rows.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/80">
                  <td className="px-3 py-2 text-slate-700">{t.spaceName}</td>
                  <td className="px-3 py-2 text-slate-700">{formatDate(t.startDate)}</td>
                  <td className="px-3 py-2 text-slate-700">{formatDate(t.dueDate)}</td>
                  <td className="max-w-[220px] px-3 py-2 font-medium text-slate-900">
                    <span className="block truncate" title={t.name}>
                      {t.name}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-slate-700">{t.status}</td>
                  <td className="px-3 py-2 text-right tabular-nums text-slate-800">
                    {formatPointsForDisplay(t.estimatePoint, fractionDigits)}
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums text-slate-800">
                    {formatPointsForDisplay(t.actualPoint, fractionDigits)}
                  </td>
                  <td className="max-w-[280px] px-3 py-2 text-slate-700" title={t.assignees}>
                    {t.assigneePeople.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {t.assigneePeople.map((p) => (
                          <span
                            key={p.id}
                            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-xs text-slate-800"
                          >
                            <AvatarThumb
                              label={p.name}
                              imageUrl={p.profilePictureUrl}
                              sizeClassName="h-5 w-5"
                              textClassName="text-[8px] font-bold"
                            />
                            <span className="max-w-[100px] truncate">{p.name}</span>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="truncate">{t.assignees}</span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-slate-700">
                    <Link
                      href={`/create-task?taskId=${encodeURIComponent(t.id)}`}
                      className="inline-flex items-center justify-center rounded-md border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 shadow-sm transition hover:bg-sky-50"
                    >
                      แก้ไข
                    </Link>
                  </td>
                  <td className="px-3 py-2 text-slate-700">
                    {t.url ? (
                      <a
                        href={t.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sky-600 hover:underline"
                      >
                        Link
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
