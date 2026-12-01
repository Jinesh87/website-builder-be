-- Categories (and so whole groups) can be hidden from the live site.
ALTER TABLE "shop_categories" ADD COLUMN "visible" BOOLEAN NOT NULL DEFAULT true;
