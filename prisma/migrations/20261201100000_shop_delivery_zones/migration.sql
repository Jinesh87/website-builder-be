-- AlterEnum
ALTER TYPE "ShopDeliveryMode" ADD VALUE 'ZONES';

-- AlterTable
ALTER TABLE "shop_delivery_settings" ADD COLUMN     "deliverOutsideZones" BOOLEAN NOT NULL DEFAULT true;

-- CreateTable
CREATE TABLE "shop_delivery_zones" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "name" VARCHAR(36) NOT NULL,
    "pincodes" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "pincodePrefixes" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "states" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "feePaise" INTEGER NOT NULL DEFAULT 0,
    "freeAbovePaise" INTEGER,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "shop_delivery_zones_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "shop_delivery_zones_websiteId_sortOrder_idx" ON "shop_delivery_zones"("websiteId", "sortOrder");

-- AddForeignKey
ALTER TABLE "shop_delivery_zones" ADD CONSTRAINT "shop_delivery_zones_websiteId_fkey" FOREIGN KEY ("websiteId") REFERENCES "shop_delivery_settings"("websiteId") ON DELETE CASCADE ON UPDATE CASCADE;

