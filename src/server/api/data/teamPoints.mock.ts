import type { TeamPointsMemberSource } from "~/server/api/lib/teamPointsReport";

/** Mock ตามสเปรดชีตตัวอย่าง (แถว A, B) */
export const MOCK_TEAM_POINTS_MEMBERS: TeamPointsMemberSource[] = [
  {
    name: "A",
    periods: [20, 20, 18, 20, 18, 20, 20, 18, 20, 18, 20, 17],
  },
  {
    name: "B",
    periods: [17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17],
  },
];
