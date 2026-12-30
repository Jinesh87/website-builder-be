-- AlterTable
ALTER TABLE "room_bookings" ADD COLUMN     "checkedInAt" TIMESTAMPTZ(6),
ADD COLUMN     "checkedOutAt" TIMESTAMPTZ(6),
ADD COLUMN     "originalCheckOut" DATE,
ADD COLUMN     "source" VARCHAR(10) NOT NULL DEFAULT 'WEBSITE';

-- CreateTable
CREATE TABLE "room_refunds" (
    "id" UUID NOT NULL,
    "bookingId" UUID NOT NULL,
    "method" VARCHAR(10) NOT NULL,
    "amountPaise" INTEGER NOT NULL,
    "status" VARCHAR(10) NOT NULL DEFAULT 'PENDING',
    "razorpayPaymentId" VARCHAR(64),
    "razorpayRefundId" VARCHAR(64),
    "note" VARCHAR(300),
    "recordedBy" VARCHAR(120),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "processedAt" TIMESTAMPTZ(6),

    CONSTRAINT "room_refunds_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "room_refunds_razorpayRefundId_key" ON "room_refunds"("razorpayRefundId");

-- CreateIndex
CREATE INDEX "room_refunds_bookingId_createdAt_idx" ON "room_refunds"("bookingId", "createdAt");

-- CreateIndex
CREATE INDEX "room_refunds_status_createdAt_idx" ON "room_refunds"("status", "createdAt");

-- AddForeignKey
ALTER TABLE "room_refunds" ADD CONSTRAINT "room_refunds_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "room_bookings"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Refunds made before this table existed (paid after the hold ran out, rooms taken): keep them as refund rows.
INSERT INTO "room_refunds" ("id", "bookingId", "method", "amountPaise", "status", "razorpayPaymentId", "razorpayRefundId", "createdAt", "processedAt")
SELECT gen_random_uuid(), "id", 'ONLINE', "refundPaise", 'PROCESSED', "razorpayPaymentId", "razorpayRefundId", "updatedAt", "updatedAt"
FROM "room_bookings" WHERE "refundPaise" IS NOT NULL AND "refundPaise" > 0;
