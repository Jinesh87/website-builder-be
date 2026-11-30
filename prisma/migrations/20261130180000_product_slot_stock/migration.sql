-- Daily stock per delivery slot (e.g. {"13:00": 20}); refills every day. Null = uses normal stock.

-- AlterTable
ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "slotStock" JSONB;
