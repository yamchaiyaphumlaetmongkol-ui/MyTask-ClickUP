/** แถวงานในตาราง (คงรูปแบบข้อมูลเดิม) */
export type TaskRow = {
  start: string;
  end: string;
  taskName: string;
  estimate: number;
  actual: number;
};

/** กลุ่มงานตาม SPACE */
export type SpaceGroup = {
  spaceLabel: string;
  tasks: TaskRow[];
};

export type TaskSummary = {
  estimate: number;
  actual: number;
  diff: number;
};
