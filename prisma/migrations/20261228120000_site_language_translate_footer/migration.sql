-- Translate the site footer (Languages page switch); on for existing sites, as before.
ALTER TABLE "site_language_configs" ADD COLUMN "translateFooter" BOOLEAN NOT NULL DEFAULT true;
