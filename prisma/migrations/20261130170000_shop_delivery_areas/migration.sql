-- Delivery areas for the site's "Deliver to" picker.

-- AlterTable
ALTER TABLE "websites" ADD COLUMN IF NOT EXISTS "shopDeliveryAreas" JSONB NOT NULL DEFAULT '[]';
