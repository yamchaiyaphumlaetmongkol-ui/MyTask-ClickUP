-- ลำดับแสดงในหน้า Team Points (TEXT ว่าง/null = ใช้ค่า default ตอน ORDER BY ให้ไปท้าย)
ALTER TABLE "MST_USER" ADD COLUMN IF NOT EXISTS "seqTeamPoint" TEXT;
