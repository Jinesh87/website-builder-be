-- Translate shop products on translated pages (Languages page switch); off for existing sites.
ALTER TABLE "site_language_configs" ADD COLUMN "translateProducts" BOOLEAN NOT NULL DEFAULT false;
