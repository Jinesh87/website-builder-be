-- AlterTable
ALTER TABLE "clients" ADD COLUMN "appointmentsFeatureEnabled" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "websites" ADD COLUMN "appointmentsEnabled" BOOLEAN NOT NULL DEFAULT false;

-- A website takes either shop orders or appointments, never both.
ALTER TABLE "websites" ADD CONSTRAINT "websites_shop_or_appointments_check" CHECK (NOT ("shopEnabled" AND "appointmentsEnabled"));

-- CreateTable
CREATE TABLE "appointment_slots" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "startsAt" TIMESTAMPTZ(6) NOT NULL,
    "endsAt" TIMESTAMPTZ(6) NOT NULL,
    "capacity" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "appointment_slots_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "appointment_slots_time_check" CHECK ("endsAt" > "startsAt"),
    CONSTRAINT "appointment_slots_capacity_check" CHECK ("capacity" >= 1)
);

-- CreateIndex
CREATE UNIQUE INDEX "appointment_slots_websiteId_startsAt_key" ON "appointment_slots"("websiteId", "startsAt");

-- CreateIndex
CREATE INDEX "appointment_slots_clientId_idx" ON "appointment_slots"("clientId");

-- AddForeignKey
ALTER TABLE "appointment_slots" ADD CONSTRAINT "appointment_slots_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;
