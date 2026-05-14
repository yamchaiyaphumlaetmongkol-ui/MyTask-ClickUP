-- MST_USER: ลำดับแสดงในหน้า Team Points
-- เก็บเป็นสตริง (เช่น "1", "2") — ว่างหรือ null จะถูกมองเป็น 100 ตอน ORDER BY จึงไปอยู่ท้าย
ALTER TABLE "MST_USER" ADD COLUMN IF NOT EXISTS "seqTeamPoint" TEXT;
