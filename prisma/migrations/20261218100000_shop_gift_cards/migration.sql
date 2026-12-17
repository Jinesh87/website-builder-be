-- CreateEnum
CREATE TYPE "ShopGiftCardState" AS ENUM ('PENDING', 'SCHEDULED', 'SENT', 'UNDELIVERED', 'CANCELLED', 'DISABLED');

-- CreateEnum
CREATE TYPE "ShopGiftCardSource" AS ENUM ('PURCHASE', 'MANUAL');

-- CreateEnum
CREATE TYPE "ShopGiftCardEntryKind" AS ENUM ('ISSUE', 'REDEEM', 'REFUND', 'EXPIRE', 'ADJUST');

-- AlterTable
ALTER TABLE "clients" ADD COLUMN     "giftCardFeatureEnabled" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "shop_orders" ADD COLUMN     "giftCardCode" VARCHAR(24),
ADD COLUMN     "giftCardId" UUID,
ADD COLUMN     "giftCardPaise" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "shop_gift_card_settings" (
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "amountsPaise" INTEGER[] DEFAULT ARRAY[50000, 100000, 200000]::INTEGER[],
    "customAmount" BOOLEAN NOT NULL DEFAULT false,
    "minCustomPaise" INTEGER NOT NULL DEFAULT 50000,
    "maxCustomPaise" INTEGER NOT NULL DEFAULT 1000000,
    "validityMonths" INTEGER DEFAULT 12,
    "cardColor" VARCHAR(9) NOT NULL DEFAULT '#1f2937',
    "imageMediaId" UUID,
    "terms" VARCHAR(300),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "shop_gift_card_settings_pkey" PRIMARY KEY ("websiteId")
);

-- CreateTable
CREATE TABLE "shop_gift_cards" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "code" VARCHAR(24) NOT NULL,
    "source" "ShopGiftCardSource" NOT NULL DEFAULT 'PURCHASE',
    "state" "ShopGiftCardState" NOT NULL DEFAULT 'PENDING',
    "initialPaise" INTEGER NOT NULL,
    "balancePaise" INTEGER NOT NULL DEFAULT 0,
    "buyerCustomerId" UUID,
    "buyerName" VARCHAR(120),
    "buyerEmail" VARCHAR(254),
    "recipientName" VARCHAR(120) NOT NULL,
    "recipientEmail" VARCHAR(254),
    "message" VARCHAR(500),
    "sendAt" TIMESTAMPTZ(6) NOT NULL,
    "activatedAt" TIMESTAMPTZ(6),
    "sentAt" TIMESTAMPTZ(6),
    "deliveryError" VARCHAR(300),
    "validityMonths" INTEGER,
    "expiresAt" TIMESTAMPTZ(6),
    "razorpayOrderId" VARCHAR(64),
    "razorpayPaymentId" VARCHAR(64),
    "paidAt" TIMESTAMPTZ(6),
    "issuedByUserId" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "shop_gift_cards_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "shop_gift_card_entries" (
    "id" UUID NOT NULL,
    "giftCardId" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "orderId" UUID,
    "kind" "ShopGiftCardEntryKind" NOT NULL,
    "amountPaise" INTEGER NOT NULL,
    "balancePaise" INTEGER NOT NULL,
    "note" VARCHAR(200),
    "userId" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "shop_gift_card_entries_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "shop_gift_card_settings_websiteId_clientId_key" ON "shop_gift_card_settings"("websiteId", "clientId");

-- CreateIndex
CREATE INDEX "shop_gift_cards_websiteId_createdAt_idx" ON "shop_gift_cards"("websiteId", "createdAt");

-- CreateIndex
CREATE INDEX "shop_gift_cards_buyerCustomerId_idx" ON "shop_gift_cards"("buyerCustomerId");

-- CreateIndex
CREATE INDEX "shop_gift_cards_websiteId_recipientEmail_idx" ON "shop_gift_cards"("websiteId", "recipientEmail");

-- CreateIndex
CREATE INDEX "shop_gift_cards_razorpayOrderId_idx" ON "shop_gift_cards"("razorpayOrderId");

-- CreateIndex
CREATE INDEX "shop_gift_cards_state_sendAt_idx" ON "shop_gift_cards"("state", "sendAt");

-- CreateIndex
CREATE INDEX "shop_gift_cards_expiresAt_idx" ON "shop_gift_cards"("expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "shop_gift_cards_websiteId_code_key" ON "shop_gift_cards"("websiteId", "code");

-- CreateIndex
CREATE INDEX "shop_gift_card_entries_giftCardId_createdAt_idx" ON "shop_gift_card_entries"("giftCardId", "createdAt");

-- CreateIndex
CREATE INDEX "shop_gift_card_entries_websiteId_createdAt_idx" ON "shop_gift_card_entries"("websiteId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "shop_gift_card_entries_orderId_kind_key" ON "shop_gift_card_entries"("orderId", "kind");

-- AddForeignKey
ALTER TABLE "shop_gift_card_settings" ADD CONSTRAINT "shop_gift_card_settings_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_gift_cards" ADD CONSTRAINT "shop_gift_cards_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_gift_cards" ADD CONSTRAINT "shop_gift_cards_buyerCustomerId_fkey" FOREIGN KEY ("buyerCustomerId") REFERENCES "shop_customers"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_gift_card_entries" ADD CONSTRAINT "shop_gift_card_entries_giftCardId_fkey" FOREIGN KEY ("giftCardId") REFERENCES "shop_gift_cards"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_gift_card_entries" ADD CONSTRAINT "shop_gift_card_entries_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "shop_orders"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_orders" ADD CONSTRAINT "shop_orders_giftCardId_fkey" FOREIGN KEY ("giftCardId") REFERENCES "shop_gift_cards"("id") ON DELETE SET NULL ON UPDATE CASCADE;

