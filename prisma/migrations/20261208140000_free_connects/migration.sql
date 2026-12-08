
-- CreateEnum
CREATE TYPE "FreeConnectsStatus" AS ENUM ('ACTIVE', 'USED', 'EXPIRED', 'CANCELLED');

-- AlterEnum
ALTER TYPE "WalletTransactionSource" ADD VALUE 'FREE_CONNECTS';

-- CreateTable
CREATE TABLE "free_connects_grants" (
    "id" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "amountRupees" INTEGER NOT NULL,
    "connects" DECIMAL(14,3) NOT NULL,
    "remaining" DECIMAL(14,3) NOT NULL,
    "expiresAt" TIMESTAMPTZ(6) NOT NULL,
    "note" VARCHAR(200),
    "status" "FreeConnectsStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdById" UUID,
    "endedAt" TIMESTAMPTZ(6),
    "reminderSentAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "free_connects_grants_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "free_connects_grants_clientId_status_expiresAt_idx" ON "free_connects_grants"("clientId", "status", "expiresAt");

-- CreateIndex
CREATE INDEX "free_connects_grants_status_expiresAt_idx" ON "free_connects_grants"("status", "expiresAt");

-- AddForeignKey
ALTER TABLE "free_connects_grants" ADD CONSTRAINT "free_connects_grants_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "clients"("id") ON DELETE CASCADE ON UPDATE CASCADE;

