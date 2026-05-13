function initialsFromLabel(label: string): string {
  const t = label.trim();
  if (!t) return "?";
  const parts = t.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    const a = parts[0]![0];
    const b = parts[1]![0];
    return `${a ?? ""}${b ?? ""}`.toUpperCase() || t[0]!.toUpperCase();
  }
  return t.slice(0, 2).toUpperCase();
}

type AvatarThumbProps = {
  label: string;
  imageUrl?: string | null;
  /** Tailwind size classes, e.g. h-7 w-7 */
  sizeClassName?: string;
  textClassName?: string;
};

/**
 * Small circle avatar: remote image when URL present, otherwise initials from label.
 */
export function AvatarThumb({
  label,
  imageUrl,
  sizeClassName = "h-7 w-7",
  textClassName = "text-[10px] font-bold",
}: AvatarThumbProps) {
  const ini = initialsFromLabel(label);
  if (imageUrl?.trim()) {
    return (
      <img
        src={imageUrl.trim()}
        alt=""
        className={`shrink-0 rounded-full object-cover ${sizeClassName}`}
      />
    );
  }
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-800 ${sizeClassName} ${textClassName}`}
      aria-hidden
    >
      {ini}
    </span>
  );
}
