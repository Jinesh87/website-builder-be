
-- AlterTable
ALTER TABLE "room_settings" ADD COLUMN     "whatsappEnabled" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "room_bookings" ADD COLUMN     "reminderSentAt" TIMESTAMPTZ(6),
ADD COLUMN     "whatsappUpdates" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "room_whatsapp_messages" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "bookingId" UUID NOT NULL,
    "kind" VARCHAR(20) NOT NULL,
    "toPhone" VARCHAR(20) NOT NULL,
    "status" "WhatsAppMessageStatus" NOT NULL,
    "waMessageId" VARCHAR(128),
    "error" VARCHAR(300),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "room_whatsapp_messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "room_whatsapp_messages_waMessageId_key" ON "room_whatsapp_messages"("waMessageId");

-- CreateIndex
CREATE INDEX "room_whatsapp_messages_bookingId_createdAt_idx" ON "room_whatsapp_messages"("bookingId", "createdAt");

-- CreateIndex
CREATE INDEX "room_whatsapp_messages_websiteId_createdAt_idx" ON "room_whatsapp_messages"("websiteId", "createdAt");

-- CreateIndex
CREATE INDEX "room_bookings_status_checkIn_idx" ON "room_bookings"("status", "checkIn");

-- AddForeignKey
ALTER TABLE "room_whatsapp_messages" ADD CONSTRAINT "room_whatsapp_messages_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "room_bookings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

