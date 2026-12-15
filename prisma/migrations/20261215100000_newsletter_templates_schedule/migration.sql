-- AlterEnum
ALTER TYPE "NewsletterCampaignStatus" ADD VALUE 'SCHEDULED';

-- AlterTable
ALTER TABLE "newsletter_campaigns" ADD COLUMN     "couponCode" VARCHAR(40),
ADD COLUMN     "design" VARCHAR(20) NOT NULL DEFAULT 'newsletter',
ADD COLUMN     "eventDetails" VARCHAR(160),
ADD COLUMN     "scheduledAt" TIMESTAMPTZ(6);

-- CreateTable
CREATE TABLE "newsletter_templates" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "name" VARCHAR(80) NOT NULL,
    "design" VARCHAR(20) NOT NULL DEFAULT 'newsletter',
    "subject" VARCHAR(200) NOT NULL,
    "heading" VARCHAR(200),
    "body" TEXT NOT NULL,
    "imageUrl" VARCHAR(1000),
    "buttonLabel" VARCHAR(60),
    "buttonUrl" VARCHAR(1000),
    "couponCode" VARCHAR(40),
    "eventDetails" VARCHAR(160),
    "createdById" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "newsletter_templates_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "newsletter_templates_websiteId_createdAt_idx" ON "newsletter_templates"("websiteId", "createdAt");

-- CreateIndex
CREATE INDEX "newsletter_campaigns_status_scheduledAt_idx" ON "newsletter_campaigns"("status", "scheduledAt");

-- AddForeignKey
ALTER TABLE "newsletter_templates" ADD CONSTRAINT "newsletter_templates_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

