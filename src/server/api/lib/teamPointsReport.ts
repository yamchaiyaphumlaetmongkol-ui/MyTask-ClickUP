/** จำนวนคาบ (เดือน) ตามสเปก */
export const TEAM_POINTS_PERIOD_COUNT = 12 as const;

export type TeamPointsPeriodTuple = [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
];

export type TeamPointsMemberSource = {
  id?: string;
  name: string;
  profilePictureUrl?: string | null;
  periods: TeamPointsPeriodTuple;
};

export type TeamPointsMemberRow = {
  id?: string;
  name: string;
  profilePictureUrl?: string | null;
  periods: readonly number[];
  /** ผลรวมคาบ 1–12 */
  total: number;
  /** เฉลี่ยคาบ 1–6 */
  avg1To6: number;
  /** เฉลี่ยคาบ 7–12 */
  avg7To12: number;
};

export type TeamPointsFooter = {
  /** ผลรวมแต่ละคาบ (แนวตั้ง) */
  periodSums: readonly number[];
  total: number;
  /** เฉลี่ยของค่า Avg 1–6 รายแถว (ตามสเปกสเปรดชีต) */
  avg1To6: number;
  /** เฉลี่ยของค่า Avg 7–12 รายแถว */
  avg7To12: number;
};

export type TeamPointsReport = {
  members: TeamPointsMemberRow[];
  summary: {
    totalPoint1To12: number;
    average1To6: number;
    average7To12: number;
  };
  footer: TeamPointsFooter;
};

function sum(nums: readonly number[]): number {
  return nums.reduce((a, b) => a + b, 0);
}

function average(nums: readonly number[]): number {
  if (nums.length === 0) return 0;
  return sum(nums) / nums.length;
}

/**
 * คำนวณจากรายการสมาชิก + ค่า 12 คาบต่อคน
 *
 * - แถว: Total = sum(1..12), Avg1–6 = mean(1..6), Avg7–12 = mean(7..12)
 * - Footer คาบ j: sum ค่าคาบ j ของทุกคน
 * - Summary Total: sum(Total แต่ละแถว) (= sum ผลรวมคาบ footer)
 * - Summary Average 1–6 / 7–12: เฉลี่ยเลขของคอลัมน์ Avg 1–6 / Avg 7–12 รายแถว (ไม่ใช่เฉลี่ยจากผลรวมคาบ)
 */
export function buildTeamPointsReport(
  members: readonly TeamPointsMemberSource[],
): TeamPointsReport {
  const rows: TeamPointsMemberRow[] = members.map((m) => {
    const p = m.periods;
    const first = p.slice(0, 6);
    const second = p.slice(6, 12);
    return {
      id: m.id,
      name: m.name,
      profilePictureUrl: m.profilePictureUrl ?? null,
      periods: p,
      total: sum(p),
      avg1To6: average(first),
      avg7To12: average(second),
    };
  });

  const periodSums = Array.from({ length: TEAM_POINTS_PERIOD_COUNT }, (_, i) =>
    rows.reduce((acc, r) => acc + (r.periods[i] ?? 0), 0),
  );

  const totalPoint1To12 = sum(rows.map((r) => r.total));

  const average1To6 =
    rows.length > 0
      ? sum(rows.map((r) => r.avg1To6)) / rows.length
      : 0;
  const average7To12 =
    rows.length > 0
      ? sum(rows.map((r) => r.avg7To12)) / rows.length
      : 0;

  return {
    members: rows,
    summary: {
      totalPoint1To12,
      average1To6,
      average7To12,
    },
    footer: {
      periodSums,
      total: totalPoint1To12,
      avg1To6: average1To6,
      avg7To12: average7To12,
    },
  };
}
