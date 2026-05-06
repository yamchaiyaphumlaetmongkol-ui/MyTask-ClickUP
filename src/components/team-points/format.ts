/** แสดงตัวเลขทศนิยมคงที่ (สรุป / เฉลี่ย) */
export function formatDecimal(value: number, fractionDigits = 2): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
}

/** ค่าในช่องคาบ — เป็นจำนวนเต็มถ้าไม่มีเศษ */
export function formatPeriodCell(value: number): string {
  if (Number.isInteger(value)) return String(value);
  return formatDecimal(value, 2);
}
