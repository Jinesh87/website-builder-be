-- Newsletter signups no longer wait for an email confirmation: people are subscribed at once and get a welcome email.

-- People who never confirmed didn't agree to newsletters; they can sign up again.
DELETE FROM "newsletter_subscribers" WHERE "status" = 'PENDING';

-- Drop the PENDING status.
BEGIN;
CREATE TYPE "NewsletterSubscriberStatus_new" AS ENUM ('SUBSCRIBED', 'UNSUBSCRIBED');
ALTER TABLE "newsletter_subscribers" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "newsletter_subscribers" ALTER COLUMN "status" TYPE "NewsletterSubscriberStatus_new" USING ("status"::text::"NewsletterSubscriberStatus_new");
ALTER TYPE "NewsletterSubscriberStatus" RENAME TO "NewsletterSubscriberStatus_old";
ALTER TYPE "NewsletterSubscriberStatus_new" RENAME TO "NewsletterSubscriberStatus";
DROP TYPE "NewsletterSubscriberStatus_old";
ALTER TABLE "newsletter_subscribers" ALTER COLUMN "status" SET DEFAULT 'SUBSCRIBED';
COMMIT;

-- confirmSentAt → welcomeSentAt, confirmedAt → subscribedAt (kept, now always set).
ALTER TABLE "newsletter_subscribers" RENAME COLUMN "confirmSentAt" TO "welcomeSentAt";
ALTER TABLE "newsletter_subscribers" RENAME COLUMN "confirmedAt" TO "subscribedAt";
UPDATE "newsletter_subscribers" SET "subscribedAt" = "createdAt" WHERE "subscribedAt" IS NULL;
ALTER TABLE "newsletter_subscribers" ALTER COLUMN "subscribedAt" SET NOT NULL;
ALTER TABLE "newsletter_subscribers" ALTER COLUMN "subscribedAt" SET DEFAULT CURRENT_TIMESTAMP;
