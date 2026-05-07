type StatusTone = "success" | "warning" | "danger" | "neutral";

type StatusPillProps = {
  label: string;
  tone?: StatusTone;
};

const toneClassMap: Record<StatusTone, string> = {
  success: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  warning: "bg-amber-50 text-amber-800 ring-amber-200",
  danger: "bg-rose-50 text-rose-800 ring-rose-200",
  neutral: "bg-slate-100 text-slate-700 ring-slate-200",
};

export function StatusPill({ label, tone = "neutral" }: StatusPillProps) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${toneClassMap[tone]}`}
    >
      {label}
    </span>
  );
}
