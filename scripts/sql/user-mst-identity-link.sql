-- User Identity Linking: NextAuth "User" -> MST_USER (PostgreSQL)
-- Run manually, e.g.:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f scripts/sql/user-mst-identity-link.sql
-- Or use Prisma: npm run db:migrate  (applies prisma/migrations/*)

ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "mstUserId" TEXT;
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "mstUserLinkSkippedAt" TIMESTAMP(3);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'User_mstUserId_fkey'
  ) THEN
    ALTER TABLE "User"
      ADD CONSTRAINT "User_mstUserId_fkey"
      FOREIGN KEY ("mstUserId") REFERENCES "MST_USER"("id")
      ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
END $$;

CREATE UNIQUE INDEX IF NOT EXISTS "User_mstUserId_key" ON "User"("mstUserId");
