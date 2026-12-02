-- Username-login clients may share an email (e.g. the agency's inbox for login codes).
-- Email-login accounts stay unique; that is checked in code.
DROP INDEX IF EXISTS "users_email_key";
CREATE INDEX "users_email_idx" ON "users"("email");
