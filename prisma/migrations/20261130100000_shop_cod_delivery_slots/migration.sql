-- Cash on Delivery and delivery slots for online shop orders.

-- AlterTable
ALTER TABLE "websites" ADD COLUMN IF NOT EXISTS "shopCodEnabled" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "websites" ADD COLUMN IF NOT EXISTS "shopDeliverySlots" JSONB;

-- AlterTable
ALTER TABLE "shop_orders" ADD COLUMN IF NOT EXISTS "cashOnDelivery" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "shop_orders" ADD COLUMN IF NOT EXISTS "deliverySlotStart" TIMESTAMPTZ(6);
ALTER TABLE "shop_orders" ADD COLUMN IF NOT EXISTS "deliverySlotLabel" VARCHAR(80);
