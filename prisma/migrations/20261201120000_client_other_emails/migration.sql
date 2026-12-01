-- More contact emails for a client (not logins).
ALTER TABLE "clients" ADD COLUMN "otherEmails" TEXT[] DEFAULT ARRAY[]::TEXT[];
