-- AlterTable
ALTER TABLE "shop_whatsapp_configs" ADD COLUMN     "orderAlertNumbers" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "orderAlerts" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "shop_order_whatsapp_alerts" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "orderId" UUID,
    "orderNumber" INTEGER,
    "toPhone" VARCHAR(20) NOT NULL,
    "status" "WhatsAppMessageStatus" NOT NULL,
    "waMessageId" VARCHAR(128),
    "error" VARCHAR(300),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "shop_order_whatsapp_alerts_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "shop_order_whatsapp_alerts_websiteId_createdAt_idx" ON "shop_order_whatsapp_alerts"("websiteId", "createdAt");

-- CreateIndex
CREATE INDEX "shop_order_whatsapp_alerts_orderId_idx" ON "shop_order_whatsapp_alerts"("orderId");

-- CreateIndex
CREATE INDEX "shop_order_whatsapp_alerts_waMessageId_idx" ON "shop_order_whatsapp_alerts"("waMessageId");

