-- One translated text's own size and weight (Languages → translations list).
ALTER TABLE "site_translations" ADD COLUMN "style" JSONB;
