import type { SpaceGroup, TaskSummary } from "~/components/task/types";

/**
 * Mock payload for task dashboard — แหล่งข้อมูลเดียวสำหรับ procedure และการทดสอบ
 * ภายหลังแทนที่ด้วยการดึงจาก DB / HTTP ได้เลย โดยคง shape เดิม
 */
export const MOCK_TASK_DASHBOARD: {
  summary: TaskSummary;
  spaceGroups: SpaceGroup[];
} = {
  summary: {
    estimate: 22,
    actual: 20,
    diff: 2,
  },
  spaceGroups: [
    {
      spaceLabel: "กกต",
      tasks: [
        {
          start: "01-01-26",
          end: "03-01-26",
          taskName: "MST001",
          estimate: 3,
          actual: 2,
        },
        {
          start: "04-01-26",
          end: "04-01-26",
          taskName: "MST001",
          estimate: 1,
          actual: 1,
        },
        {
          start: "01-01-26",
          end: "03-01-26",
          taskName: "MST001",
          estimate: 3,
          actual: 2,
        },
        {
          start: "04-01-26",
          end: "04-01-26",
          taskName: "MST001",
          estimate: 1,
          actual: 1,
        },
        {
          start: "01-01-26",
          end: "03-01-26",
          taskName: "MST001",
          estimate: 3,
          actual: 2,
        },
      ],
    },
    {
      spaceLabel: "MAKRO",
      tasks: [
        {
          start: "05-01-26",
          end: "05-01-26",
          taskName: "MST001",
          estimate: 1,
          actual: 1,
        },
        {
          start: "05-01-26",
          end: "05-01-26",
          taskName: "MST001",
          estimate: 1,
          actual: 1,
        },
        {
          start: "05-01-26",
          end: "05-01-26",
          taskName: "MST001",
          estimate: 1,
          actual: 1,
        },
        {
          start: "05-01-26",
          end: "05-01-26",
          taskName: "MST001",
          estimate: 1,
          actual: 1,
        },
      ],
    },
  ],
};
