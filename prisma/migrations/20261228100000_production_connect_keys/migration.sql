-- CreateTable
CREATE TABLE "production_connect_keys" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "name" VARCHAR(80) NOT NULL,
    "tokenHash" VARCHAR(64) NOT NULL,
    "hint" VARCHAR(8) NOT NULL,
    "createdById" UUID,
    "lastUsedAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "production_connect_keys_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "production_connect_keys_tokenHash_key" ON "production_connect_keys"("tokenHash");

-- CreateIndex
CREATE INDEX "production_connect_keys_websiteId_idx" ON "production_connect_keys"("websiteId");

-- AddForeignKey
ALTER TABLE "production_connect_keys" ADD CONSTRAINT "production_connect_keys_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;
