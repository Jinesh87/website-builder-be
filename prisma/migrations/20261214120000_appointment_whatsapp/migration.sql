-- AlterTable
ALTER TABLE "appointment_bookings" ADD COLUMN "whatsappUpdates" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "appointment_settings" ADD COLUMN "whatsappEnabled" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "appointment_whatsapp_messages" (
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

    CONSTRAINT "appointment_whatsapp_messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "appointment_whatsapp_messages_waMessageId_key" ON "appointment_whatsapp_messages"("waMessageId");

-- CreateIndex
CREATE INDEX "appointment_whatsapp_messages_websiteId_createdAt_idx" ON "appointment_whatsapp_messages"("websiteId", "createdAt");

-- CreateIndex
CREATE INDEX "appointment_whatsapp_messages_bookingId_idx" ON "appointment_whatsapp_messages"("bookingId");

-- AddForeignKey
ALTER TABLE "appointment_whatsapp_messages" ADD CONSTRAINT "appointment_whatsapp_messages_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "appointment_bookings"("id") ON DELETE CASCADE ON UPDATE CASCADE;
