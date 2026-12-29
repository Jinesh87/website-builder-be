-- CreateTable
CREATE TABLE "room_types" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "kind" VARCHAR(20) NOT NULL DEFAULT 'AC',
    "description" VARCHAR(2000),
    "facilities" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "images" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "roomCount" INTEGER NOT NULL,
    "singlePaise" INTEGER NOT NULL,
    "doublePaise" INTEGER NOT NULL,
    "maxChildren" INTEGER NOT NULL DEFAULT 2,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "room_types_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "room_settings" (
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "taxBps" INTEGER NOT NULL DEFAULT 0,
    "checkInTime" VARCHAR(5) NOT NULL DEFAULT '12:00',
    "checkOutTime" VARCHAR(5) NOT NULL DEFAULT '11:00',
    "maxNights" INTEGER NOT NULL DEFAULT 30,
    "advanceDays" INTEGER NOT NULL DEFAULT 365,
    "policy" VARCHAR(2000),
    "notifyEmail" VARCHAR(254),
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "room_settings_pkey" PRIMARY KEY ("websiteId")
);

-- CreateTable
CREATE TABLE "room_bookings" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "reference" VARCHAR(20) NOT NULL,
    "status" VARCHAR(20) NOT NULL DEFAULT 'PAYMENT_PENDING',
    "checkIn" DATE NOT NULL,
    "checkOut" DATE NOT NULL,
    "nights" INTEGER NOT NULL,
    "adults" INTEGER NOT NULL,
    "children" INTEGER NOT NULL DEFAULT 0,
    "guestName" VARCHAR(120) NOT NULL,
    "guestPhone" VARCHAR(20) NOT NULL,
    "guestEmail" VARCHAR(254) NOT NULL,
    "guestAddress" VARCHAR(500),
    "requests" VARCHAR(1000),
    "roomsPaise" INTEGER NOT NULL,
    "taxBps" INTEGER NOT NULL,
    "taxPaise" INTEGER NOT NULL,
    "totalPaise" INTEGER NOT NULL,
    "holdExpiresAt" TIMESTAMPTZ(6) NOT NULL,
    "razorpayOrderId" VARCHAR(64),
    "razorpayPaymentId" VARCHAR(64),
    "paidAt" TIMESTAMPTZ(6),
    "cancelledAt" TIMESTAMPTZ(6),
    "cancelReason" VARCHAR(500),
    "refundPaise" INTEGER,
    "razorpayRefundId" VARCHAR(64),
    "staffNote" VARCHAR(500),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "room_bookings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "room_booking_lines" (
    "id" UUID NOT NULL,
    "bookingId" UUID NOT NULL,
    "roomTypeId" UUID NOT NULL,
    "roomName" VARCHAR(120) NOT NULL,
    "occupancy" VARCHAR(10) NOT NULL,
    "rooms" INTEGER NOT NULL,
    "ratePaise" INTEGER NOT NULL,
    "amountPaise" INTEGER NOT NULL,

    CONSTRAINT "room_booking_lines_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "room_types_websiteId_sortOrder_idx" ON "room_types"("websiteId", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "room_settings_websiteId_clientId_key" ON "room_settings"("websiteId", "clientId");

-- CreateIndex
CREATE INDEX "room_bookings_websiteId_status_checkIn_idx" ON "room_bookings"("websiteId", "status", "checkIn");

-- CreateIndex
CREATE INDEX "room_bookings_websiteId_createdAt_idx" ON "room_bookings"("websiteId", "createdAt");

-- CreateIndex
CREATE INDEX "room_bookings_razorpayOrderId_idx" ON "room_bookings"("razorpayOrderId");

-- CreateIndex
CREATE UNIQUE INDEX "room_bookings_websiteId_reference_key" ON "room_bookings"("websiteId", "reference");

-- CreateIndex
CREATE INDEX "room_booking_lines_roomTypeId_idx" ON "room_booking_lines"("roomTypeId");

-- AddForeignKey
ALTER TABLE "room_types" ADD CONSTRAINT "room_types_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "room_settings" ADD CONSTRAINT "room_settings_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "room_bookings" ADD CONSTRAINT "room_bookings_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "room_booking_lines" ADD CONSTRAINT "room_booking_lines_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "room_bookings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "room_booking_lines" ADD CONSTRAINT "room_booking_lines_roomTypeId_fkey" FOREIGN KEY ("roomTypeId") REFERENCES "room_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

