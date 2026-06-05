import type { RouterOutputs } from "~/utils/api";
import { AppCard, usePointDisplay } from "~/components/ui";
import { THAI_MONTH_LABELS } from "~/lib/thaiMonthLabels";

import { formatDecimal, formatPeriodCell } from "~/components/team-points/format";

type SpaceTeamPointsReport = RouterOutputs["spaceTeamPoints"]["getReport"];

type ClickupSpaceTeamPointDataTableProps = {
  report: SpaceTeamPointsReport;
};

/**
 * สัดส่วนตาราง (ออกแบบให้พอดีกับเนื้อหา ไม่ยืดเต็มจอ)
 * - Space 7rem: พอดีชื่อส่วนใหญ่ เช่น SI-ECT, SI-MAKRO
 * - Team 5.5rem: พอดี T'Kung, T'Oat
 * - เดือน 3.5rem: พอดีตัวเลข xxx.xx
 * - รวม ~62rem — scroll ได้เมื่อจอแคบ แต่ไม่กินพื้นที่ว่างเกินจำเป็น
 */
const COL_WIDTH = {
  space: "7rem",
  team: "5.5rem",
  month: "3.5rem",
  total: "4.25rem",
} as const;

const SPACE_COL = "w-[7rem] min-w-[7rem]";
const TEAM_COL = "w-[5.5rem] min-w-[5.5rem]";
const TEAM_STICKY_LEFT = "left-[7rem]";
const MONTH_COL = "w-[3.5rem] min-w-[3.5rem]";
const TOTAL_COL = "w-[4.25rem] min-w-[4.25rem]";

const STICKY_HEAD = "bg-slate-100";
const STICKY_SPACE_BODY = "bg-slate-50/95";
const STICKY_TEAM_ALL = "bg-slate-50/95";
const STICKY_TEAM_BODY = "bg-white";

function numCellClass(value: number, bold = false): string {
  const tone = value === 0 ? "text-slate-400" : bold ? "text-slate-900" : "text-slate-800";
  return `px-1.5 py-1.5 text-right text-xs tabular-nums ${tone}${bold ? " font-semibold" : ""}`;
}

export function ClickupSpaceTeamPointDataTable({
  report,
}: ClickupSpaceTeamPointDataTableProps) {
  const { fractionDigits } = usePointDisplay();

  if (report.spaces.length === 0) {
    return (
      <AppCard className="px-4 py-8 text-center text-sm text-slate-500">
        ไม่พบข้อมูลตามเงื่อนไขที่เลือก
      </AppCard>
    );
  }

  return (
    <AppCard className="overflow-x-auto">
      <table className="w-max min-w-full border-collapse text-sm">
        <colgroup>
          <col style={{ width: COL_WIDTH.space }} />
          <col style={{ width: COL_WIDTH.team }} />
          {THAI_MONTH_LABELS.map((label) => (
            <col key={label} style={{ width: COL_WIDTH.month }} />
          ))}
          <col style={{ width: COL_WIDTH.total }} />
        </colgroup>
        <thead>
          <tr className="border-b border-slate-200 bg-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-600">
            <th
              className={`sticky left-0 z-20 ${SPACE_COL} border-r border-slate-200 ${STICKY_HEAD} px-2 py-2 text-left`}
            >
              Space
            </th>
            <th
              className={`sticky ${TEAM_STICKY_LEFT} z-20 ${TEAM_COL} border-r border-slate-200 ${STICKY_HEAD} px-2 py-2 text-left shadow-[2px_0_4px_-2px_rgba(0,0,0,0.06)]`}
            >
              Team
            </th>
            {THAI_MONTH_LABELS.map((label) => (
              <th key={label} className={`${MONTH_COL} px-1 py-2 text-center`}>
                {label}
              </th>
            ))}
            <th
              className={`${TOTAL_COL} border-l border-slate-200 px-1.5 py-2 text-right`}
            >
              รวม
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {report.spaces.map((space) => {
            const rowCount = 1 + space.teams.length;
            return (
              <SpaceGroupRows
                key={space.spaceId}
                spaceName={space.spaceName}
                rowCount={rowCount}
                allRow={space.allRow}
                teams={space.teams}
                fractionDigits={fractionDigits}
              />
            );
          })}
        </tbody>
      </table>
    </AppCard>
  );
}

type SpaceGroupRowsProps = {
  spaceName: string;
  rowCount: number;
  allRow: { periods: number[]; total: number };
  teams: Array<{
    teamId: number;
    teamName: string;
    periods: number[];
    total: number;
  }>;
  fractionDigits: number;
};

function SpaceGroupRows({
  spaceName,
  rowCount,
  allRow,
  teams,
  fractionDigits,
}: SpaceGroupRowsProps) {
  return (
    <>
      <tr className="bg-slate-50/60 hover:bg-slate-50/90">
        <td
          rowSpan={rowCount}
          className={`sticky left-0 z-10 ${SPACE_COL} border-r border-slate-200 ${STICKY_SPACE_BODY} px-2 py-1.5 align-top text-xs font-medium text-slate-900`}
          title={spaceName}
        >
          <span className="block break-words leading-snug">{spaceName}</span>
        </td>
        <td
          className={`sticky ${TEAM_STICKY_LEFT} z-10 ${TEAM_COL} border-r border-slate-200 ${STICKY_TEAM_ALL} px-2 py-1.5 text-xs font-semibold text-slate-800 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.04)]`}
        >
          All
        </td>
        {allRow.periods.map((v, i) => (
          <td key={`all-${i}`} className={numCellClass(v, true)}>
            {formatPeriodCell(v, fractionDigits)}
          </td>
        ))}
        <td
          className={`${TOTAL_COL} border-l border-slate-100 px-1.5 py-1.5 text-right text-xs font-semibold tabular-nums text-slate-900`}
        >
          {formatDecimal(allRow.total, fractionDigits)}
        </td>
      </tr>
      {teams.map((team) => (
        <tr key={team.teamId} className="hover:bg-slate-50/80">
          <td
            className={`sticky ${TEAM_STICKY_LEFT} z-10 ${TEAM_COL} border-r border-slate-200 ${STICKY_TEAM_BODY} px-2 py-1.5 text-xs text-slate-700 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.04)]`}
            title={team.teamName}
          >
            <span className="block truncate">{team.teamName}</span>
          </td>
          {team.periods.map((v, i) => (
            <td key={`${team.teamId}-${i}`} className={numCellClass(v)}>
              {formatPeriodCell(v, fractionDigits)}
            </td>
          ))}
          <td className={`${TOTAL_COL} border-l border-slate-100 ${numCellClass(team.total)}`}>
            {formatDecimal(team.total, fractionDigits)}
          </td>
        </tr>
      ))}
    </>
  );
}
