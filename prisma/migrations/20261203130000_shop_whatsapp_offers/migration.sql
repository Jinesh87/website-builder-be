-- AlterTable
ALTER TABLE "shop_customers" ADD COLUMN     "whatsappOffers" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "whatsappOffersAt" TIMESTAMPTZ(6),
ADD COLUMN     "whatsappOffersStopAt" TIMESTAMPTZ(6);

-- CreateTable
CREATE TABLE "shop_whatsapp_configs" (
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "phoneNumberId" VARCHAR(64) NOT NULL,
    "businessAccountId" VARCHAR(64) NOT NULL,
    "appId" VARCHAR(64) NOT NULL,
    "accessTokenCipher" TEXT NOT NULL,
    "appSecretCipher" TEXT NOT NULL,
    "webhookVerifyToken" VARCHAR(64) NOT NULL,
    "displayPhone" VARCHAR(40) NOT NULL,
    "verifiedName" VARCHAR(200) NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "webhookSeenAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "shop_whatsapp_configs_pkey" PRIMARY KEY ("websiteId")
);

-- CreateTable
CREATE TABLE "shop_whatsapp_templates" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "label" VARCHAR(60) NOT NULL,
    "kind" VARCHAR(10) NOT NULL,
    "cardCount" INTEGER NOT NULL DEFAULT 1,
    "archivedAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "shop_whatsapp_templates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "shop_whatsapp_template_versions" (
    "id" UUID NOT NULL,
    "templateId" UUID NOT NULL,
    "version" INTEGER NOT NULL,
    "metaName" VARCHAR(100) NOT NULL,
    "body" TEXT NOT NULL,
    "cardBody" TEXT,
    "baseUrl" VARCHAR(300) NOT NULL,
    "submittedAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "shop_whatsapp_template_versions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "shop_whatsapp_campaigns" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "templateId" UUID,
    "products" JSONB NOT NULL DEFAULT '[]',
    "offerText" VARCHAR(300) NOT NULL,
    "template" VARCHAR(100) NOT NULL,
    "recipients" INTEGER NOT NULL,
    "createdById" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "shop_whatsapp_campaigns_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "shop_whatsapp_messages" (
    "id" UUID NOT NULL,
    "campaignId" UUID NOT NULL,
    "customerId" UUID,
    "toPhone" VARCHAR(20) NOT NULL,
    "status" "WhatsAppMessageStatus" NOT NULL,
    "waMessageId" VARCHAR(128),
    "error" VARCHAR(300),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "shop_whatsapp_messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "shop_whatsapp_configs_clientId_idx" ON "shop_whatsapp_configs"("clientId");

-- CreateIndex
CREATE UNIQUE INDEX "shop_whatsapp_configs_websiteId_clientId_key" ON "shop_whatsapp_configs"("websiteId", "clientId");

-- CreateIndex
CREATE INDEX "shop_whatsapp_templates_websiteId_createdAt_idx" ON "shop_whatsapp_templates"("websiteId", "createdAt");

-- CreateIndex
CREATE INDEX "shop_whatsapp_templates_clientId_idx" ON "shop_whatsapp_templates"("clientId");

-- CreateIndex
CREATE UNIQUE INDEX "shop_whatsapp_template_versions_templateId_version_key" ON "shop_whatsapp_template_versions"("templateId", "version");

-- CreateIndex
CREATE INDEX "shop_whatsapp_campaigns_websiteId_createdAt_idx" ON "shop_whatsapp_campaigns"("websiteId", "createdAt");

-- CreateIndex
CREATE INDEX "shop_whatsapp_campaigns_clientId_idx" ON "shop_whatsapp_campaigns"("clientId");

-- CreateIndex
CREATE UNIQUE INDEX "shop_whatsapp_messages_waMessageId_key" ON "shop_whatsapp_messages"("waMessageId");

-- CreateIndex
CREATE INDEX "shop_whatsapp_messages_campaignId_idx" ON "shop_whatsapp_messages"("campaignId");

-- CreateIndex
CREATE INDEX "shop_whatsapp_messages_customerId_idx" ON "shop_whatsapp_messages"("customerId");

-- AddForeignKey
ALTER TABLE "shop_whatsapp_configs" ADD CONSTRAINT "shop_whatsapp_configs_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_whatsapp_templates" ADD CONSTRAINT "shop_whatsapp_templates_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_whatsapp_template_versions" ADD CONSTRAINT "shop_whatsapp_template_versions_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "shop_whatsapp_templates"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_whatsapp_campaigns" ADD CONSTRAINT "shop_whatsapp_campaigns_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_whatsapp_campaigns" ADD CONSTRAINT "shop_whatsapp_campaigns_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "shop_whatsapp_templates"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_whatsapp_messages" ADD CONSTRAINT "shop_whatsapp_messages_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "shop_whatsapp_campaigns"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_whatsapp_messages" ADD CONSTRAINT "shop_whatsapp_messages_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "shop_customers"("id") ON DELETE SET NULL ON UPDATE CASCADE;

