-- Shop categories: shelf group, tile note, tile photo and display order for the site.

-- AlterTable
ALTER TABLE "shop_categories" ADD COLUMN IF NOT EXISTS "group" VARCHAR(60);
ALTER TABLE "shop_categories" ADD COLUMN IF NOT EXISTS "note" VARCHAR(60);
ALTER TABLE "shop_categories" ADD COLUMN IF NOT EXISTS "imageMediaId" UUID;
ALTER TABLE "shop_categories" ADD COLUMN IF NOT EXISTS "sortOrder" INTEGER NOT NULL DEFAULT 0;

-- AddForeignKey
DO $$ BEGIN
  ALTER TABLE "shop_categories" ADD CONSTRAINT "shop_categories_imageMediaId_fkey"
    FOREIGN KEY ("imageMediaId") REFERENCES "media_files"("id") ON DELETE SET NULL ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
