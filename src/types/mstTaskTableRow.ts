/** ผู้รับผิดชอบหนึ่งคนสำหรับแสดง avatar ในตารางงาน */
export type MstTaskAssigneeChip = {
  id: string;
  name: string;
  profilePictureUrl: string | null;
};

/** แถวงานสำหรับตาราง Task Overview / Data Viewer (รูปแบบเดียวกัน) */
export type MstTaskTableRow = {
  id: string;
  name: string;
  spaceName: string;
  status: string;
  assignees: string;
  /** รายชื่อผู้รับผิดชอบพร้อม URL รูปจาก MST_USER (ถ้ามี) */
  assigneePeople: MstTaskAssigneeChip[];
  estimatePoint: number;
  actualPoint: number;
  startDate: string | null;
  dueDate: string | null;
  url: string | null;
};

export const MST_TASK_PAGE_SIZE_OPTIONS = [10, 25, 50, 100, "all"] as const;
export type MstTaskPageSize = (typeof MST_TASK_PAGE_SIZE_OPTIONS)[number];

/** จำกัดจำนวนแถวสูงสุดเมื่อเลือก All เพื่อกันหน่วยความจำ */
export const MST_TASK_ALL_ROWS_CAP = 10_000;
