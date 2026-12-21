-- CreateTable
CREATE TABLE "website_festivals" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "occasion" VARCHAR(20) NOT NULL,
    "greeting" VARCHAR(80) NOT NULL,
    "message" VARCHAR(200),
    "showGreeting" BOOLEAN NOT NULL DEFAULT true,
    "effect" VARCHAR(12) NOT NULL DEFAULT 'none',
    "decoration" VARCHAR(12) NOT NULL DEFAULT 'none',
    "color" VARCHAR(7) NOT NULL,
    "accent" VARCHAR(7) NOT NULL,
    "startsAt" TIMESTAMPTZ(6) NOT NULL,
    "endsAt" TIMESTAMPTZ(6) NOT NULL,
    "paused" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "website_festivals_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "website_festivals_websiteId_endsAt_idx" ON "website_festivals"("websiteId", "endsAt");

-- AddForeignKey
ALTER TABLE "website_festivals" ADD CONSTRAINT "website_festivals_websiteId_fkey" FOREIGN KEY ("websiteId") REFERENCES "websites"("id") ON DELETE CASCADE ON UPDATE CASCADE;
