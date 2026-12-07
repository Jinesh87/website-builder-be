-- AlterTable
ALTER TABLE "clients" ADD COLUMN     "languagesFeatureEnabled" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "site_language_configs" (
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "mainLanguage" VARCHAR(10) NOT NULL DEFAULT 'en',
    "languages" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "status" VARCHAR(16) NOT NULL DEFAULT 'IDLE',
    "error" VARCHAR(300),
    "syncedAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "site_language_configs_pkey" PRIMARY KEY ("websiteId")
);

-- CreateTable
CREATE TABLE "site_translations" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "language" VARCHAR(10) NOT NULL,
    "sourceHash" CHAR(64) NOT NULL,
    "source" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "manual" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "site_translations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "site_language_configs_clientId_idx" ON "site_language_configs"("clientId");

-- CreateIndex
CREATE UNIQUE INDEX "site_language_configs_websiteId_clientId_key" ON "site_language_configs"("websiteId", "clientId");

-- CreateIndex
CREATE UNIQUE INDEX "site_translations_websiteId_language_sourceHash_key" ON "site_translations"("websiteId", "language", "sourceHash");

-- AddForeignKey
ALTER TABLE "site_language_configs" ADD CONSTRAINT "site_language_configs_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "site_translations" ADD CONSTRAINT "site_translations_websiteId_fkey" FOREIGN KEY ("websiteId") REFERENCES "websites"("id") ON DELETE CASCADE ON UPDATE CASCADE;

