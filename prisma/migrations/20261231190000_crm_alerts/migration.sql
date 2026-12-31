-- AlterTable
ALTER TABLE "lead_follow_ups" ADD COLUMN     "remindedAt" TIMESTAMPTZ(6);

-- AlterTable
ALTER TABLE "notifications" ADD COLUMN     "userId" UUID;

-- CreateIndex
CREATE INDEX "lead_follow_ups_doneAt_remindedAt_dueAt_idx" ON "lead_follow_ups"("doneAt", "remindedAt", "dueAt");

-- CreateIndex
CREATE INDEX "notifications_userId_createdAt_idx" ON "notifications"("userId", "createdAt");

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

