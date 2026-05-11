import { SearchableDropdown } from "./SearchableDropdown";

export function YearDropdown({
  label = "Year",
  value,
  onChange,
  disabled,
  includeAll = false,
}: {
  label?: string;
  value: string;
  onChange: (y: string) => void;
  disabled?: boolean;
  includeAll?: boolean;
}) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 6 }, (_, i) => String(currentYear - i));
  const items = years.map((y) => ({ id: y, label: y }));
  
  if (includeAll) {
    items.unshift({ id: "all", label: "All" });
  }

  return (
    <SearchableDropdown
      label={label}
      items={items}
      valueId={value}
      onChange={onChange}
      disabled={disabled}
      minWidthClassName="min-w-[6rem]"
    />
  );
}

export function MonthDropdown({
  label = "Month",
  value,
  onChange,
  format = "name_number",
  includeAll = true,
  disabled,
}: {
  label?: string;
  value: string;
  onChange: (m: string) => void;
  format?: "name" | "number" | "name_number";
  includeAll?: boolean;
  disabled?: boolean;
}) {
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  
  const items = Array.from({ length: 12 }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    const name = monthNames[i];
    let lbl = "";
    if (format === "name") lbl = name;
    else if (format === "number") lbl = num;
    else lbl = `${num} - ${name}`;
    return { id: String(i + 1), label: lbl };
  });

  if (includeAll) {
    items.unshift({ id: "all", label: "All" });
  }

  return (
    <SearchableDropdown
      label={label}
      items={items}
      valueId={value}
      onChange={onChange}
      disabled={disabled}
      minWidthClassName="min-w-[8rem]"
    />
  );
}
