-- Veg / non-veg mark on products (grocery and restaurant shops).

-- AlterTable
ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "diet" VARCHAR(10);
