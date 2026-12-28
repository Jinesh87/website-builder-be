-- Fonts per language for translated pages (Languages page); empty = the script defaults.
ALTER TABLE "site_language_configs" ADD COLUMN "fonts" JSONB NOT NULL DEFAULT '{}';
