/**
 * เมื่อ UI ไม่เลือก status ใดเลย ส่งค่านี้ไป API เพื่อให้เงื่อนไข `= ANY($arr)` ไม่ match แถวใด
 * (ว่าง `[]` ที่ API = ไม่กรอง status)
 */
export const TASK_STATUS_FILTER_NONE_SENTINEL =
  "__SS_MY_TASK_STATUS_FILTER_NONE__";
