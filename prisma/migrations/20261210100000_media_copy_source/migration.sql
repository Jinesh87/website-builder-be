-- Super Admin can pick another client's picture for a website or template; the server copies it into the
-- right client's library and remembers the original, so picking it again reuses the same copy.
ALTER TABLE "media_files" ADD COLUMN "sourceMediaId" UUID;

-- One copy per original per client (several NULLs are allowed).
CREATE UNIQUE INDEX "media_files_clientId_sourceMediaId_key" ON "media_files"("clientId", "sourceMediaId");
