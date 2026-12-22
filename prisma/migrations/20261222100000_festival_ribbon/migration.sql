-- Banner style for the festival greeting ("classic", "gradient", "soft", "dark", "floating").
ALTER TABLE "website_festivals" ADD COLUMN "ribbon" VARCHAR(12) NOT NULL DEFAULT 'classic';
