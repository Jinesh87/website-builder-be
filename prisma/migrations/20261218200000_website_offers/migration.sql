-- CreateTable
CREATE TABLE "website_offers" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "title" VARCHAR(80) NOT NULL,
    "message" VARCHAR(240),
    "display" VARCHAR(10) NOT NULL DEFAULT 'bar',
    "buttonLabel" VARCHAR(40),
    "buttonLink" VARCHAR(500),
    "discountPercent" INTEGER,
    "appliesTo" VARCHAR(12) NOT NULL DEFAULT 'all',
    "categoryIds" UUID[] DEFAULT ARRAY[]::UUID[],
    "productIds" UUID[] DEFAULT ARRAY[]::UUID[],
    "imageUrl" VARCHAR(1000),
    "startsAt" TIMESTAMPTZ(6) NOT NULL,
    "endsAt" TIMESTAMPTZ(6) NOT NULL,
    "paused" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "website_offers_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "website_offers_websiteId_endsAt_idx" ON "website_offers"("websiteId", "endsAt");

-- AddForeignKey
ALTER TABLE "website_offers" ADD CONSTRAINT "website_offers_websiteId_fkey" FOREIGN KEY ("websiteId") REFERENCES "websites"("id") ON DELETE CASCADE ON UPDATE CASCADE;
