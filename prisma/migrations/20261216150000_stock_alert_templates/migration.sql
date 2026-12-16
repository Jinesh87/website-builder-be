-- CreateTable
CREATE TABLE "shop_stock_alert_templates" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "name" VARCHAR(80) NOT NULL,
    "subject" VARCHAR(200) NOT NULL,
    "heading" VARCHAR(160) NOT NULL,
    "message" TEXT NOT NULL,
    "buttonLabel" VARCHAR(40) NOT NULL,
    "showButton" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "shop_stock_alert_templates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "shop_stock_alert_emails" (
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "activeTemplate" VARCHAR(40) NOT NULL DEFAULT 'standard',
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "shop_stock_alert_emails_pkey" PRIMARY KEY ("websiteId")
);

-- CreateIndex
CREATE INDEX "shop_stock_alert_templates_websiteId_idx" ON "shop_stock_alert_templates"("websiteId");

-- CreateIndex
CREATE UNIQUE INDEX "shop_stock_alert_emails_websiteId_clientId_key" ON "shop_stock_alert_emails"("websiteId", "clientId");

-- AddForeignKey
ALTER TABLE "shop_stock_alert_templates" ADD CONSTRAINT "shop_stock_alert_templates_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_stock_alert_emails" ADD CONSTRAINT "shop_stock_alert_emails_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

