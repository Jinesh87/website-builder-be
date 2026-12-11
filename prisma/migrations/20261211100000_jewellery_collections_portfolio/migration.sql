-- Jewellery Brand template: collections and design portfolio managed in admin, each with its own live page.
ALTER TABLE "websites" ADD COLUMN IF NOT EXISTS "jewelleryCollections" JSONB;
ALTER TABLE "websites" ADD COLUMN IF NOT EXISTS "jewelleryPortfolio" JSONB;
