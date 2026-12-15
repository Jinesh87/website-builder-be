-- CreateTable
CREATE TABLE "qr_codes" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "name" VARCHAR(80) NOT NULL,
    "kind" VARCHAR(20) NOT NULL,
    "target" VARCHAR(1000) NOT NULL,
    "url" VARCHAR(2000) NOT NULL,
    "color" VARCHAR(7) NOT NULL DEFAULT '#111827',
    "withLogo" BOOLEAN NOT NULL DEFAULT false,
    "caption" VARCHAR(80),
    "createdById" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "qr_codes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "qr_codes_websiteId_createdAt_idx" ON "qr_codes"("websiteId", "createdAt");

-- AddForeignKey
ALTER TABLE "qr_codes" ADD CONSTRAINT "qr_codes_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

