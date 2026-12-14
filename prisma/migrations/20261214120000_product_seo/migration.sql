-- Product SEO: search title, description and target keywords for product pages.
ALTER TABLE "products" ADD COLUMN "seoTitle" VARCHAR(160);
ALTER TABLE "products" ADD COLUMN "seoDescription" VARCHAR(320);
ALTER TABLE "products" ADD COLUMN "seoKeywords" TEXT[] DEFAULT ARRAY[]::TEXT[];
