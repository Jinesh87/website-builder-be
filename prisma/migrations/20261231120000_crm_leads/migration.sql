-- CreateEnum
CREATE TYPE "LeadStage" AS ENUM ('NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL_SENT', 'NEGOTIATION', 'WON', 'LOST', 'ON_HOLD', 'SPAM');

-- CreateEnum
CREATE TYPE "LeadSource" AS ENUM ('WEBSITE', 'WHATSAPP', 'PHONE', 'EMAIL', 'SOCIAL_MEDIA', 'MANUAL');

-- CreateEnum
CREATE TYPE "LeadOrigin" AS ENUM ('CONTACT_FORM', 'QUOTE_REQUEST', 'PRICE_REQUEST', 'MANUAL');

-- CreateEnum
CREATE TYPE "LeadPriority" AS ENUM ('HIGH', 'MEDIUM', 'LOW');

-- CreateEnum
CREATE TYPE "StaffCrmAccess" AS ENUM ('NONE', 'STAFF', 'MANAGER');

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'CREATED';
ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'UPDATED';
ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'STAGE_CHANGED';
ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'ASSIGNED';
ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'CALL';
ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'MEETING';
ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'EMAIL_LOGGED';
ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'WHATSAPP_LOGGED';

-- AlterTable
ALTER TABLE "staff_members" ADD COLUMN     "crmAccess" "StaffCrmAccess" NOT NULL DEFAULT 'NONE';

-- AlterTable
ALTER TABLE "website_enquiries" ADD COLUMN     "company" VARCHAR(160),
ADD COLUMN     "createdById" UUID,
ADD COLUMN     "lostReason" VARCHAR(300),
ADD COLUMN     "origin" "LeadOrigin" NOT NULL DEFAULT 'CONTACT_FORM',
ADD COLUMN     "ownerId" UUID,
ADD COLUMN     "priority" "LeadPriority" NOT NULL DEFAULT 'MEDIUM',
ADD COLUMN     "source" "LeadSource" NOT NULL DEFAULT 'WEBSITE',
ADD COLUMN     "stage" "LeadStage" NOT NULL DEFAULT 'NEW',
ADD COLUMN     "stageChangedAt" TIMESTAMPTZ(6),
ADD COLUMN     "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "updatedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "website_enquiry_activity" ADD COLUMN     "meta" JSONB;

-- CreateIndex
CREATE INDEX "website_enquiries_clientId_stage_createdAt_idx" ON "website_enquiries"("clientId", "stage", "createdAt");

-- CreateIndex
CREATE INDEX "website_enquiries_clientId_ownerId_idx" ON "website_enquiries"("clientId", "ownerId");

-- AddForeignKey
ALTER TABLE "website_enquiries" ADD CONSTRAINT "website_enquiries_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "website_enquiries" ADD CONSTRAINT "website_enquiries_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;


-- Existing enquiries become leads: stage from the old status, the form they came from from the subject.
UPDATE "website_enquiries" SET
  "stage" = CASE "status"
    WHEN 'IN_PROGRESS' THEN 'CONTACTED'::"LeadStage"
    WHEN 'RESOLVED' THEN 'WON'::"LeadStage"
    WHEN 'SPAM' THEN 'SPAM'::"LeadStage"
    ELSE 'NEW'::"LeadStage" END,
  "origin" = CASE
    WHEN "subject" LIKE 'Quotation request%' THEN 'QUOTE_REQUEST'::"LeadOrigin"
    WHEN "subject" LIKE 'Price request:%' THEN 'PRICE_REQUEST'::"LeadOrigin"
    ELSE 'CONTACT_FORM'::"LeadOrigin" END,
  "updatedAt" = "createdAt";
