-- AlterEnum: OPEN quotations become SENT.
BEGIN;
CREATE TYPE "AccountsQuotationStatus_new" AS ENUM ('DRAFT', 'SENT', 'ACCEPTED', 'DECLINED', 'INVOICED');
ALTER TABLE "public"."accounts_quotations" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "accounts_quotations" ALTER COLUMN "status" TYPE "AccountsQuotationStatus_new" USING ((CASE WHEN "status"::text = 'OPEN' THEN 'SENT' ELSE "status"::text END)::"AccountsQuotationStatus_new");
ALTER TYPE "AccountsQuotationStatus" RENAME TO "AccountsQuotationStatus_old";
ALTER TYPE "AccountsQuotationStatus_new" RENAME TO "AccountsQuotationStatus";
DROP TYPE "public"."AccountsQuotationStatus_old";
ALTER TABLE "accounts_quotations" ALTER COLUMN "status" SET DEFAULT 'DRAFT';
COMMIT;

-- AlterTable
ALTER TABLE "accounts_quotations" ADD COLUMN     "decidedAt" TIMESTAMPTZ(6),
ADD COLUMN     "declineReason" VARCHAR(300),
ADD COLUMN     "revision" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "sentAt" TIMESTAMPTZ(6),
ALTER COLUMN "status" SET DEFAULT 'DRAFT';

-- Quotations made before statuses were open offers already given out: Sent from the day they were made.
UPDATE "accounts_quotations" SET "sentAt" = "createdAt";
UPDATE "accounts_quotations" SET "decidedAt" = "updatedAt" WHERE "status" IN ('DECLINED', 'INVOICED');

-- CreateTable
CREATE TABLE "accounts_quotation_versions" (
    "id" UUID NOT NULL,
    "quotationId" UUID NOT NULL,
    "revision" INTEGER NOT NULL,
    "status" VARCHAR(12) NOT NULL,
    "totalPaise" INTEGER NOT NULL,
    "snapshot" JSONB NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "replacedBy" VARCHAR(120),

    CONSTRAINT "accounts_quotation_versions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "accounts_invoice_versions" (
    "id" UUID NOT NULL,
    "orderId" UUID NOT NULL,
    "version" INTEGER NOT NULL,
    "totalPaise" INTEGER NOT NULL,
    "snapshot" JSONB NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "replacedBy" VARCHAR(120),

    CONSTRAINT "accounts_invoice_versions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "accounts_quotation_versions_quotationId_revision_key" ON "accounts_quotation_versions"("quotationId", "revision");

-- CreateIndex
CREATE UNIQUE INDEX "accounts_invoice_versions_orderId_version_key" ON "accounts_invoice_versions"("orderId", "version");

-- AddForeignKey
ALTER TABLE "accounts_quotation_versions" ADD CONSTRAINT "accounts_quotation_versions_quotationId_fkey" FOREIGN KEY ("quotationId") REFERENCES "accounts_quotations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_invoice_versions" ADD CONSTRAINT "accounts_invoice_versions_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "shop_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

