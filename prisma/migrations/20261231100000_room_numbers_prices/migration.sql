-- AlterTable
ALTER TABLE "room_bookings" ADD COLUMN     "discountPaise" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "extrasPaise" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "promotionCode" VARCHAR(30),
ADD COLUMN     "promotionId" UUID,
ADD COLUMN     "promotionName" VARCHAR(120);

-- AlterTable
ALTER TABLE "room_booking_lines" ADD COLUMN     "nightRates" JSONB;

-- AlterTable
ALTER TABLE "room_blocks" ADD COLUMN     "roomIds" UUID[] DEFAULT ARRAY[]::UUID[];

-- CreateTable
CREATE TABLE "rooms" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "roomTypeId" UUID NOT NULL,
    "number" VARCHAR(20) NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "rooms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "room_assignments" (
    "id" UUID NOT NULL,
    "bookingId" UUID NOT NULL,
    "roomId" UUID,
    "roomTypeId" UUID NOT NULL,
    "number" VARCHAR(20) NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "room_assignments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "room_rates" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "roomTypeIds" UUID[] DEFAULT ARRAY[]::UUID[],
    "startDate" DATE NOT NULL,
    "endDate" DATE NOT NULL,
    "weekdays" INTEGER[] DEFAULT ARRAY[]::INTEGER[],
    "singlePaise" INTEGER NOT NULL,
    "doublePaise" INTEGER NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "room_rates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "room_promotions" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "code" VARCHAR(30),
    "kind" VARCHAR(10) NOT NULL,
    "value" INTEGER NOT NULL,
    "minNights" INTEGER NOT NULL DEFAULT 1,
    "roomTypeIds" UUID[] DEFAULT ARRAY[]::UUID[],
    "stayFrom" DATE,
    "stayTo" DATE,
    "maxUses" INTEGER,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "room_promotions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "room_extras" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "description" VARCHAR(300),
    "pricePaise" INTEGER NOT NULL,
    "per" VARCHAR(12) NOT NULL,
    "optional" BOOLEAN NOT NULL DEFAULT true,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "room_extras_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "room_booking_extras" (
    "id" UUID NOT NULL,
    "bookingId" UUID NOT NULL,
    "extraId" UUID,
    "name" VARCHAR(120) NOT NULL,
    "per" VARCHAR(12) NOT NULL,
    "pricePaise" INTEGER NOT NULL,
    "units" INTEGER NOT NULL,
    "amountPaise" INTEGER NOT NULL,

    CONSTRAINT "room_booking_extras_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "rooms_roomTypeId_sortOrder_idx" ON "rooms"("roomTypeId", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "rooms_websiteId_number_key" ON "rooms"("websiteId", "number");

-- CreateIndex
CREATE INDEX "room_assignments_bookingId_idx" ON "room_assignments"("bookingId");

-- CreateIndex
CREATE INDEX "room_assignments_roomId_idx" ON "room_assignments"("roomId");

-- CreateIndex
CREATE INDEX "room_rates_websiteId_endDate_idx" ON "room_rates"("websiteId", "endDate");

-- CreateIndex
CREATE INDEX "room_promotions_websiteId_active_idx" ON "room_promotions"("websiteId", "active");

-- CreateIndex
CREATE UNIQUE INDEX "room_promotions_websiteId_code_key" ON "room_promotions"("websiteId", "code");

-- CreateIndex
CREATE INDEX "room_extras_websiteId_sortOrder_idx" ON "room_extras"("websiteId", "sortOrder");

-- CreateIndex
CREATE INDEX "room_booking_extras_bookingId_idx" ON "room_booking_extras"("bookingId");

-- AddForeignKey
ALTER TABLE "rooms" ADD CONSTRAINT "rooms_roomTypeId_fkey" FOREIGN KEY ("roomTypeId") REFERENCES "room_types"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "room_assignments" ADD CONSTRAINT "room_assignments_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "room_bookings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "room_assignments" ADD CONSTRAINT "room_assignments_roomId_fkey" FOREIGN KEY ("roomId") REFERENCES "rooms"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "room_rates" ADD CONSTRAINT "room_rates_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "room_promotions" ADD CONSTRAINT "room_promotions_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "room_extras" ADD CONSTRAINT "room_extras_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "room_booking_extras" ADD CONSTRAINT "room_booking_extras_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "room_bookings"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Existing room types get numbered rooms ("DE-1", "DE-2" …) for their count; the hotel renames them.
-- Two types on one website with the same first letters get "DE2-1" and so on, so numbers stay unique.
WITH t AS (
  SELECT "id", "websiteId", "roomCount",
         COALESCE(NULLIF(UPPER(LEFT(REGEXP_REPLACE("name", '[^A-Za-z]', '', 'g'), 2)), ''), 'RM') AS prefix
  FROM "room_types"
), p AS (
  SELECT t.*, ROW_NUMBER() OVER (PARTITION BY "websiteId", prefix ORDER BY "id") AS rn FROM t
)
INSERT INTO "rooms" ("id", "websiteId", "roomTypeId", "number", "sortOrder")
SELECT gen_random_uuid(), p."websiteId", p."id",
       p.prefix || CASE WHEN p.rn > 1 THEN p.rn::text ELSE '' END || '-' || n, n - 1
FROM p, GENERATE_SERIES(1, p."roomCount") AS n;
