-- CreateEnum
CREATE TYPE "NewsletterSubscriberStatus" AS ENUM ('PENDING', 'SUBSCRIBED', 'UNSUBSCRIBED');

-- CreateEnum
CREATE TYPE "NewsletterCampaignStatus" AS ENUM ('DRAFT', 'SENDING', 'SENT', 'FAILED');

-- CreateEnum
CREATE TYPE "NewsletterSender" AS ENUM ('PLATFORM', 'OWN_ACCOUNT');

-- AlterTable
ALTER TABLE "clients" ADD COLUMN     "newsletterFeatureEnabled" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "hosting_packages" ADD COLUMN     "newsletterEmailsPerMonth" INTEGER DEFAULT 0;

-- CreateTable
CREATE TABLE "newsletter_subscribers" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "status" "NewsletterSubscriberStatus" NOT NULL DEFAULT 'PENDING',
    "token" VARCHAR(64) NOT NULL,
    "source" VARCHAR(40),
    "pagePath" VARCHAR(300),
    "confirmSentAt" TIMESTAMPTZ(6),
    "confirmedAt" TIMESTAMPTZ(6),
    "unsubscribedAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "newsletter_subscribers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "newsletter_campaigns" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "subject" VARCHAR(200) NOT NULL,
    "heading" VARCHAR(200),
    "body" TEXT NOT NULL,
    "imageUrl" VARCHAR(1000),
    "buttonLabel" VARCHAR(60),
    "buttonUrl" VARCHAR(1000),
    "status" "NewsletterCampaignStatus" NOT NULL DEFAULT 'DRAFT',
    "sender" "NewsletterSender",
    "recipientCount" INTEGER NOT NULL DEFAULT 0,
    "sentCount" INTEGER NOT NULL DEFAULT 0,
    "failedCount" INTEGER NOT NULL DEFAULT 0,
    "cursor" UUID,
    "lockedUntil" TIMESTAMPTZ(6),
    "lastError" VARCHAR(300),
    "createdById" UUID,
    "startedAt" TIMESTAMPTZ(6),
    "finishedAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "newsletter_campaigns_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "newsletter_subscribers_token_key" ON "newsletter_subscribers"("token");

-- CreateIndex
CREATE INDEX "newsletter_subscribers_websiteId_status_createdAt_idx" ON "newsletter_subscribers"("websiteId", "status", "createdAt");

-- CreateIndex
CREATE INDEX "newsletter_subscribers_clientId_idx" ON "newsletter_subscribers"("clientId");

-- CreateIndex
CREATE UNIQUE INDEX "newsletter_subscribers_websiteId_email_key" ON "newsletter_subscribers"("websiteId", "email");

-- CreateIndex
CREATE INDEX "newsletter_campaigns_websiteId_createdAt_idx" ON "newsletter_campaigns"("websiteId", "createdAt");

-- CreateIndex
CREATE INDEX "newsletter_campaigns_status_idx" ON "newsletter_campaigns"("status");

-- AddForeignKey
ALTER TABLE "newsletter_subscribers" ADD CONSTRAINT "newsletter_subscribers_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "newsletter_campaigns" ADD CONSTRAINT "newsletter_campaigns_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

