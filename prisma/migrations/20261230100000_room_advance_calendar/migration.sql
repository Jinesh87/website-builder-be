-- AlterTable
ALTER TABLE "room_bookings" ADD COLUMN     "balanceOrderId" VARCHAR(64),
ADD COLUMN     "balanceOrderPaise" INTEGER,
ADD COLUMN     "balancePaise" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "paidPaise" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "payNowPaise" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "payPlan" VARCHAR(10) NOT NULL DEFAULT 'FULL',
ADD COLUMN     "payToken" VARCHAR(40);

-- AlterTable
ALTER TABLE "room_settings" ADD COLUMN     "advanceBps" INTEGER NOT NULL DEFAULT 3000,
ADD COLUMN     "paymentMode" VARCHAR(10) NOT NULL DEFAULT 'FULL';

-- CreateTable
CREATE TABLE "room_payments" (
    "id" UUID NOT NULL,
    "bookingId" UUID NOT NULL,
    "kind" VARCHAR(10) NOT NULL,
    "method" VARCHAR(10) NOT NULL,
    "amountPaise" INTEGER NOT NULL,
    "razorpayOrderId" VARCHAR(64),
    "razorpayPaymentId" VARCHAR(64),
    "note" VARCHAR(300),
    "recordedBy" VARCHAR(120),
    "paidAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "room_payments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "room_blocks" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "roomTypeId" UUID NOT NULL,
    "startDate" DATE NOT NULL,
    "endDate" DATE NOT NULL,
    "rooms" INTEGER NOT NULL,
    "reason" VARCHAR(200),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "room_blocks_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "room_payments_razorpayPaymentId_key" ON "room_payments"("razorpayPaymentId");

-- CreateIndex
CREATE INDEX "room_payments_bookingId_paidAt_idx" ON "room_payments"("bookingId", "paidAt");

-- CreateIndex
CREATE INDEX "room_blocks_roomTypeId_startDate_idx" ON "room_blocks"("roomTypeId", "startDate");

-- CreateIndex
CREATE INDEX "room_blocks_websiteId_endDate_idx" ON "room_blocks"("websiteId", "endDate");

-- CreateIndex
CREATE UNIQUE INDEX "room_bookings_payToken_key" ON "room_bookings"("payToken");

-- CreateIndex
CREATE INDEX "room_bookings_balanceOrderId_idx" ON "room_bookings"("balanceOrderId");

-- AddForeignKey
ALTER TABLE "room_payments" ADD CONSTRAINT "room_payments_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "room_bookings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "room_blocks" ADD CONSTRAINT "room_blocks_roomTypeId_fkey" FOREIGN KEY ("roomTypeId") REFERENCES "room_types"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Bookings made before advance payments were paid in full: record what they paid.
UPDATE "room_bookings" SET "payNowPaise" = "totalPaise";
UPDATE "room_bookings" SET "paidPaise" = "totalPaise" WHERE "paidAt" IS NOT NULL;
UPDATE "room_bookings" SET "payToken" = md5(random()::text || "id"::text) WHERE "payToken" IS NULL;
INSERT INTO "room_payments" ("id", "bookingId", "kind", "method", "amountPaise", "razorpayOrderId", "razorpayPaymentId", "paidAt")
SELECT gen_random_uuid(), "id", 'FULL', 'ONLINE', "totalPaise", "razorpayOrderId", "razorpayPaymentId", "paidAt"
FROM "room_bookings" WHERE "paidAt" IS NOT NULL AND "razorpayPaymentId" IS NOT NULL;
