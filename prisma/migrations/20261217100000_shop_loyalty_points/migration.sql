-- CreateEnum
CREATE TYPE "ShopLoyaltyEntryKind" AS ENUM ('EARN', 'REDEEM', 'REFUND', 'REVOKE', 'EXPIRE', 'ADJUST');

-- AlterTable
ALTER TABLE "clients" ADD COLUMN     "loyaltyFeatureEnabled" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "shop_orders" ADD COLUMN     "loyaltyDiscountPaise" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "loyaltyPointsEarned" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "loyaltyPointsUsed" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "shop_loyalty_settings" (
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "earnPointsPer100" INTEGER NOT NULL DEFAULT 5,
    "pointValuePaise" INTEGER NOT NULL DEFAULT 100,
    "minRedeemPoints" INTEGER NOT NULL DEFAULT 100,
    "maxRedeemPercent" INTEGER NOT NULL DEFAULT 50,
    "expiryMonths" INTEGER DEFAULT 12,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "shop_loyalty_settings_pkey" PRIMARY KEY ("websiteId")
);

-- CreateTable
CREATE TABLE "shop_loyalty_entries" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "customerId" UUID NOT NULL,
    "orderId" UUID,
    "kind" "ShopLoyaltyEntryKind" NOT NULL,
    "points" INTEGER NOT NULL,
    "remaining" INTEGER NOT NULL DEFAULT 0,
    "expiresAt" TIMESTAMPTZ(6),
    "note" VARCHAR(200),
    "userId" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "shop_loyalty_entries_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "shop_loyalty_settings_websiteId_clientId_key" ON "shop_loyalty_settings"("websiteId", "clientId");

-- CreateIndex
CREATE INDEX "shop_loyalty_entries_customerId_createdAt_idx" ON "shop_loyalty_entries"("customerId", "createdAt");

-- CreateIndex
CREATE INDEX "shop_loyalty_entries_websiteId_createdAt_idx" ON "shop_loyalty_entries"("websiteId", "createdAt");

-- CreateIndex
CREATE INDEX "shop_loyalty_entries_remaining_expiresAt_idx" ON "shop_loyalty_entries"("remaining", "expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "shop_loyalty_entries_orderId_kind_key" ON "shop_loyalty_entries"("orderId", "kind");

-- AddForeignKey
ALTER TABLE "shop_loyalty_settings" ADD CONSTRAINT "shop_loyalty_settings_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_loyalty_entries" ADD CONSTRAINT "shop_loyalty_entries_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_loyalty_entries" ADD CONSTRAINT "shop_loyalty_entries_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "shop_customers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_loyalty_entries" ADD CONSTRAINT "shop_loyalty_entries_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "shop_orders"("id") ON DELETE SET NULL ON UPDATE CASCADE;

