import type { RouterOutputs } from "~/utils/api";
import { AppCard, AvatarThumb, usePointDisplay } from "~/components/ui";

import { formatDecimal, formatPeriodCell } from "./format";

type TeamPointsReportPayload = RouterOutputs["teamPoints"]["getReport"];

type TeamPointsDataTableProps = {
  report: TeamPointsReportPayload;
};

/**
 * Renders team points by calendar month columns (1–12). Point totals come from
 * `teamPoints.getReport`, which buckets each assignee-row by **due date**
 * (Bangkok calendar month), not start date.
 */
export function TeamPointsDataTable({ report }: TeamPointsDataTableProps) {
  const { fractionDigits } = usePointDisplay();
  const periodLabels = Array.from({ length: 12 }, (_, i) => String(i + 1));

  return (
    <AppCard className="overflow-x-auto">
      {/* <p className="mb-2 text-xs text-slate-500" role="note">
        คะแนนรวมตามเดือนของ <span className="font-medium text-slate-700">due date</span>{" "}
        (Asia/Bangkok); งานไม่มี due date ไม่นับในช่วงที่เลือก
      </p> */}
      <table className="w-full min-w-[960px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-100 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
            <th className="sticky left-0 z-10 border-r border-slate-200 bg-slate-100 px-3 py-2.5">
              Name
            </th>
            {periodLabels.map((label) => (
              <th key={label} className="w-[60px] px-2 py-2.5 text-right tabular-nums">
                {label}
              </th>
            ))}
            <th className="border-l border-slate-200 px-2 py-2.5 text-right tabular-nums">
              Total
            </th>
            <th className="w-[90px] px-2 py-2.5 text-right tabular-nums">Avg 1-6</th>
            <th className="w-[90px] px-2 py-2.5 text-right tabular-nums">Avg 7-12</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {report.members.map((row) => (
            <tr key={row.id ?? row.name} className="hover:bg-slate-50/80">
              <td className="sticky left-0 z-10 border-r border-slate-200 bg-white px-3 py-2">
                <span className="flex items-center gap-2 font-medium text-slate-900">
                  <AvatarThumb
                    label={row.name}
                    imageUrl={row.profilePictureUrl}
                    sizeClassName="h-8 w-8"
                    textClassName="text-[10px] font-bold"
                  />
                  <span className="min-w-0 truncate">{row.name}</span>
                </span>
              </td>
              {row.periods.map((v, i) => (
                <td
                  key={`${row.id ?? row.name}-${i}`}
                  className="px-2 py-2 text-right tabular-nums text-slate-800"
                >
                  {formatPeriodCell(v, fractionDigits)}
                </td>
              ))}
              <td className="border-l border-slate-100 px-2 py-2 text-right font-medium tabular-nums text-slate-900">
                {formatDecimal(row.total, fractionDigits)}
              </td>
              <td className="px-2 py-2 text-right tabular-nums text-slate-700">
                {formatDecimal(row.avg1To6, fractionDigits)}
              </td>
              <td className="px-2 py-2 text-right tabular-nums text-slate-700">
                {formatDecimal(row.avg7To12, fractionDigits)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-slate-300 bg-emerald-50/70 font-semibold text-slate-900">
            <td className="sticky left-0 z-10 border-r border-slate-200 bg-emerald-50/90 px-3 py-2.5">
              Total
            </td>
            {report.footer.periodSums.map((v, i) => (
              <td
                key={`sum-${i}`}
                className="px-2 py-2.5 text-right tabular-nums"
              >
                {formatPeriodCell(v, fractionDigits)}
              </td>
            ))}
            <td className="border-l border-emerald-200 px-2 py-2.5 text-right tabular-nums">
              {formatDecimal(report.footer.total, fractionDigits)}
            </td>
            <td className="px-2 py-2.5 text-right tabular-nums">
              {formatDecimal(report.footer.avg1To6, fractionDigits)}
            </td>
            <td className="px-2 py-2.5 text-right tabular-nums">
              {formatDecimal(report.footer.avg7To12, fractionDigits)}
            </td>
          </tr>
        </tfoot>
      </table>
    </AppCard>
  );
}
