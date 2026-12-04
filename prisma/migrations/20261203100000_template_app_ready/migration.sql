-- Super Admin chooses per template whether sites made from it are offered "Install as phone app" (PWA).
ALTER TABLE "website_templates" ADD COLUMN "appReady" BOOLEAN NOT NULL DEFAULT false;

-- ARA Shops templates start with it on.
UPDATE "website_templates" SET "appReady" = true WHERE "key" IN ('ara-shops', 'ara-shops-exact');
