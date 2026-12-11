-- Product details table on the product page (Jewellery Brand: metal, purity, gemstone, weight…).
ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "details" JSONB NOT NULL DEFAULT '[]';
