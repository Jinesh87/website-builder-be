-- Delivery charges for online shop orders (step 1: flat fee, free above).
-- CreateEnum
CREATE TYPE "ShopDeliveryMode" AS ENUM ('FLAT');

-- AlterTable
ALTER TABLE "shop_orders" ADD COLUMN     "deliveryGstPaise" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "deliveryLabel" VARCHAR(80),
ADD COLUMN     "deliveryPaise" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "shop_delivery_settings" (
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "mode" "ShopDeliveryMode" NOT NULL DEFAULT 'FLAT',
    "label" VARCHAR(40) NOT NULL DEFAULT 'Delivery',
    "flatFeePaise" INTEGER NOT NULL DEFAULT 0,
    "freeAbovePaise" INTEGER,
    "freeAfterCoupon" BOOLEAN NOT NULL DEFAULT true,
    "gstPercent" INTEGER,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "shop_delivery_settings_pkey" PRIMARY KEY ("websiteId")
);

-- CreateIndex
CREATE INDEX "shop_delivery_settings_clientId_idx" ON "shop_delivery_settings"("clientId");

-- CreateIndex
CREATE UNIQUE INDEX "shop_delivery_settings_websiteId_clientId_key" ON "shop_delivery_settings"("websiteId", "clientId");

-- AddForeignKey
ALTER TABLE "shop_delivery_settings" ADD CONSTRAINT "shop_delivery_settings_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

