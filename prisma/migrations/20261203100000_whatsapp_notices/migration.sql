-- CreateEnum
CREATE TYPE "WhatsAppMessageStatus" AS ENUM ('SENT', 'DELIVERED', 'READ', 'FAILED');

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "whatsappNotices" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "whatsapp_config" (
    "id" VARCHAR(50) NOT NULL DEFAULT 'default',
    "phoneNumberId" VARCHAR(64) NOT NULL,
    "businessAccountId" VARCHAR(64) NOT NULL,
    "accessTokenCipher" TEXT NOT NULL,
    "appSecretCipher" TEXT,
    "webhookVerifyToken" VARCHAR(64) NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "events" JSONB NOT NULL DEFAULT '{}',
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "whatsapp_config_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "whatsapp_messages" (
    "id" UUID NOT NULL,
    "userId" UUID,
    "clientId" UUID,
    "toPhone" VARCHAR(20) NOT NULL,
    "kind" VARCHAR(50) NOT NULL,
    "template" VARCHAR(100) NOT NULL,
    "status" "WhatsAppMessageStatus" NOT NULL,
    "waMessageId" VARCHAR(128),
    "error" VARCHAR(300),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "whatsapp_messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "whatsapp_messages_waMessageId_key" ON "whatsapp_messages"("waMessageId");

-- CreateIndex
CREATE INDEX "whatsapp_messages_createdAt_idx" ON "whatsapp_messages"("createdAt");

-- CreateIndex
CREATE INDEX "whatsapp_messages_clientId_createdAt_idx" ON "whatsapp_messages"("clientId", "createdAt");
