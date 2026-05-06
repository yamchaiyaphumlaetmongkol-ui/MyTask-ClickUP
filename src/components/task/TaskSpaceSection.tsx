import type { SpaceGroup } from "./types";

type TaskSpaceSectionProps = {
  group: SpaceGroup;
  onTaskLink?: (row: SpaceGroup["tasks"][number], index: number) => void;
};

export function TaskSpaceSection({ group, onTaskLink }: TaskSpaceSectionProps) {
  const totalEstimate = group.tasks.reduce((s, t) => s + t.estimate, 0);
  const totalActual = group.tasks.reduce((s, t) => s + t.actual, 0);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/50 ring-1 ring-slate-100">
      <div className="border-b border-slate-100 bg-gradient-to-r from-slate-800 to-slate-700 px-5 py-3.5">
        <h2 className="text-sm font-semibold tracking-wide text-white">
          SPACE : {group.spaceLabel}
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50/90 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="border-b border-slate-200 px-4 py-3">Start</th>
              <th className="border-b border-slate-200 px-4 py-3">End</th>
              <th className="border-b border-slate-200 px-4 py-3">Task Name</th>
              <th className="border-b border-slate-200 px-4 py-3 text-right">
                Estimate Point
              </th>
              <th className="border-b border-slate-200 px-4 py-3 text-right">
                Actual Point
              </th>
              <th className="border-b border-slate-200 px-4 py-3 text-center">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {group.tasks.map((row, i) => (
              <tr
                key={`${row.taskName}-${row.start}-${i}`}
                className="bg-white transition-colors hover:bg-sky-50/40"
              >
                <td className="whitespace-nowrap px-4 py-3 tabular-nums text-slate-700">
                  {row.start}
                </td>
                <td className="whitespace-nowrap px-4 py-3 tabular-nums text-slate-700">
                  {row.end}
                </td>
                <td className="px-4 py-3 font-medium text-slate-900">{row.taskName}</td>
                <td className="px-4 py-3 text-right tabular-nums text-slate-700">
                  {row.estimate}
                </td>
                <td className="px-4 py-3 text-right tabular-nums text-slate-700">
                  {row.actual}
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 transition hover:border-sky-300 hover:bg-sky-100"
                    onClick={() => onTaskLink?.(row, i)}
                  >
                    link
                  </button>
                </td>
              </tr>
            ))}
            <tr className="bg-emerald-50/60 font-semibold text-slate-900">
              <td colSpan={3} className="px-4 py-3">
                Total
              </td>
              <td className="px-4 py-3 text-right tabular-nums">{totalEstimate}</td>
              <td className="px-4 py-3 text-right tabular-nums">{totalActual}</td>
              <td className="px-4 py-3" />
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
