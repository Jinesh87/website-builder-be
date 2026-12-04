-- AlterTable
ALTER TABLE "users" ADD COLUMN     "whatsappOptedOutAt" TIMESTAMPTZ(6);

-- One-time: hosting notices on WhatsApp are on by default for client logins that have a phone,
-- except anyone who turned them off themselves.
UPDATE "users"
SET "whatsappNotices" = true
WHERE "role" IN ('CLIENT', 'PARTNER')
  AND "phone" IS NOT NULL
  AND btrim("phone") <> ''
  AND "whatsappOptedOutAt" IS NULL;
