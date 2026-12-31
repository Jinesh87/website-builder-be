
-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'FOLLOW_UP_SET';
ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'FOLLOW_UP_DONE';
ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'FOLLOW_UP_REMOVED';

-- CreateTable
CREATE TABLE "lead_follow_ups" (
    "id" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "enquiryId" UUID NOT NULL,
    "dueAt" TIMESTAMPTZ(6) NOT NULL,
    "note" VARCHAR(500) NOT NULL,
    "assigneeId" UUID,
    "createdById" UUID,
    "doneAt" TIMESTAMPTZ(6),
    "outcome" VARCHAR(1000),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "lead_follow_ups_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "lead_follow_ups_clientId_doneAt_dueAt_idx" ON "lead_follow_ups"("clientId", "doneAt", "dueAt");

-- CreateIndex
CREATE INDEX "lead_follow_ups_assigneeId_doneAt_dueAt_idx" ON "lead_follow_ups"("assigneeId", "doneAt", "dueAt");

-- CreateIndex
CREATE INDEX "lead_follow_ups_enquiryId_doneAt_idx" ON "lead_follow_ups"("enquiryId", "doneAt");

-- AddForeignKey
ALTER TABLE "lead_follow_ups" ADD CONSTRAINT "lead_follow_ups_enquiryId_fkey" FOREIGN KEY ("enquiryId") REFERENCES "website_enquiries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lead_follow_ups" ADD CONSTRAINT "lead_follow_ups_assigneeId_fkey" FOREIGN KEY ("assigneeId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lead_follow_ups" ADD CONSTRAINT "lead_follow_ups_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

