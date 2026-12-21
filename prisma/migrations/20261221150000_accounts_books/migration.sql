-- CreateEnum
CREATE TYPE "AccountsPartyKind" AS ENUM ('CUSTOMER', 'SUPPLIER');

-- CreateEnum
CREATE TYPE "AccountsQuotationStatus" AS ENUM ('OPEN', 'DECLINED', 'INVOICED');

-- AlterTable
ALTER TABLE "accounts_settings" ADD COLUMN     "nextQuotationNumber" INTEGER NOT NULL DEFAULT 1;

-- AlterTable
ALTER TABLE "purchases" ADD COLUMN     "paidPaise" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "paymentsKnown" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "supplierId" UUID;

-- AlterTable
ALTER TABLE "shop_orders" ADD COLUMN     "accountsPaidPaise" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "accountsPartyId" UUID;

-- CreateTable
CREATE TABLE "accounts_parties" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "kind" "AccountsPartyKind" NOT NULL,
    "name" VARCHAR(160) NOT NULL,
    "phone" VARCHAR(32),
    "email" VARCHAR(255),
    "gstin" VARCHAR(20),
    "address" VARCHAR(500),
    "note" VARCHAR(500),
    "shopCustomerId" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "accounts_parties_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "accounts_payments" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "orderId" UUID,
    "purchaseId" UUID,
    "amountPaise" INTEGER NOT NULL,
    "method" "ShopPosPaymentMethod" NOT NULL,
    "reference" VARCHAR(100),
    "paidOn" DATE NOT NULL,
    "createdById" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "accounts_payments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "accounts_quotations" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "number" INTEGER NOT NULL,
    "status" "AccountsQuotationStatus" NOT NULL DEFAULT 'OPEN',
    "partyId" UUID,
    "customer" JSONB NOT NULL,
    "validUntil" DATE,
    "note" VARCHAR(500),
    "discountType" VARCHAR(10),
    "discountValue" DOUBLE PRECISION,
    "discountPaise" INTEGER NOT NULL DEFAULT 0,
    "totalPaise" INTEGER NOT NULL,
    "invoiceId" UUID,
    "createdById" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "accounts_quotations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "accounts_quotation_items" (
    "id" UUID NOT NULL,
    "quotationId" UUID NOT NULL,
    "productId" UUID,
    "variantId" UUID,
    "productName" VARCHAR(160) NOT NULL,
    "variantName" VARCHAR(160) NOT NULL,
    "quantity" INTEGER NOT NULL,
    "pricePaise" INTEGER NOT NULL,
    "unitPricePaise" INTEGER NOT NULL,
    "lineTotalPaise" INTEGER NOT NULL,
    "gstPercent" INTEGER NOT NULL DEFAULT 0,
    "taxablePaise" INTEGER NOT NULL,
    "gstPaise" INTEGER NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "accounts_quotation_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "accounts_expenses" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "category" VARCHAR(30) NOT NULL,
    "amountPaise" INTEGER NOT NULL,
    "gstPaise" INTEGER NOT NULL DEFAULT 0,
    "spentOn" DATE NOT NULL,
    "method" "ShopPosPaymentMethod" NOT NULL,
    "paidTo" VARCHAR(160),
    "reference" VARCHAR(100),
    "note" VARCHAR(500),
    "createdById" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "accounts_expenses_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "accounts_parties_shopCustomerId_key" ON "accounts_parties"("shopCustomerId");

-- CreateIndex
CREATE INDEX "accounts_parties_websiteId_kind_name_idx" ON "accounts_parties"("websiteId", "kind", "name");

-- CreateIndex
CREATE INDEX "accounts_parties_clientId_idx" ON "accounts_parties"("clientId");

-- CreateIndex
CREATE INDEX "accounts_payments_websiteId_paidOn_idx" ON "accounts_payments"("websiteId", "paidOn");

-- CreateIndex
CREATE INDEX "accounts_payments_orderId_idx" ON "accounts_payments"("orderId");

-- CreateIndex
CREATE INDEX "accounts_payments_purchaseId_idx" ON "accounts_payments"("purchaseId");

-- CreateIndex
CREATE INDEX "accounts_payments_clientId_idx" ON "accounts_payments"("clientId");

-- CreateIndex
CREATE UNIQUE INDEX "accounts_quotations_invoiceId_key" ON "accounts_quotations"("invoiceId");

-- CreateIndex
CREATE INDEX "accounts_quotations_websiteId_createdAt_idx" ON "accounts_quotations"("websiteId", "createdAt");

-- CreateIndex
CREATE INDEX "accounts_quotations_partyId_idx" ON "accounts_quotations"("partyId");

-- CreateIndex
CREATE INDEX "accounts_quotations_clientId_idx" ON "accounts_quotations"("clientId");

-- CreateIndex
CREATE UNIQUE INDEX "accounts_quotations_websiteId_number_key" ON "accounts_quotations"("websiteId", "number");

-- CreateIndex
CREATE INDEX "accounts_quotation_items_quotationId_idx" ON "accounts_quotation_items"("quotationId");

-- CreateIndex
CREATE INDEX "accounts_quotation_items_productId_idx" ON "accounts_quotation_items"("productId");

-- CreateIndex
CREATE INDEX "accounts_quotation_items_variantId_idx" ON "accounts_quotation_items"("variantId");

-- CreateIndex
CREATE INDEX "accounts_expenses_websiteId_spentOn_idx" ON "accounts_expenses"("websiteId", "spentOn");

-- CreateIndex
CREATE INDEX "accounts_expenses_clientId_idx" ON "accounts_expenses"("clientId");

-- CreateIndex
CREATE INDEX "purchases_supplierId_idx" ON "purchases"("supplierId");

-- CreateIndex
CREATE INDEX "shop_orders_accountsPartyId_idx" ON "shop_orders"("accountsPartyId");

-- AddForeignKey
ALTER TABLE "accounts_parties" ADD CONSTRAINT "accounts_parties_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_parties" ADD CONSTRAINT "accounts_parties_shopCustomerId_fkey" FOREIGN KEY ("shopCustomerId") REFERENCES "shop_customers"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_payments" ADD CONSTRAINT "accounts_payments_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_payments" ADD CONSTRAINT "accounts_payments_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "shop_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_payments" ADD CONSTRAINT "accounts_payments_purchaseId_fkey" FOREIGN KEY ("purchaseId") REFERENCES "purchases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_payments" ADD CONSTRAINT "accounts_payments_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_quotations" ADD CONSTRAINT "accounts_quotations_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_quotations" ADD CONSTRAINT "accounts_quotations_partyId_fkey" FOREIGN KEY ("partyId") REFERENCES "accounts_parties"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_quotations" ADD CONSTRAINT "accounts_quotations_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES "shop_orders"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_quotations" ADD CONSTRAINT "accounts_quotations_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_quotation_items" ADD CONSTRAINT "accounts_quotation_items_quotationId_fkey" FOREIGN KEY ("quotationId") REFERENCES "accounts_quotations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_quotation_items" ADD CONSTRAINT "accounts_quotation_items_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_quotation_items" ADD CONSTRAINT "accounts_quotation_items_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "product_variants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_expenses" ADD CONSTRAINT "accounts_expenses_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts_expenses" ADD CONSTRAINT "accounts_expenses_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchases" ADD CONSTRAINT "purchases_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "accounts_parties"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_orders" ADD CONSTRAINT "shop_orders_accountsPartyId_fkey" FOREIGN KEY ("accountsPartyId") REFERENCES "accounts_parties"("id") ON DELETE SET NULL ON UPDATE CASCADE;


-- Invoices already marked paid keep their payment, now as a payment record of the full amount.
INSERT INTO "accounts_payments" ("id", "websiteId", "clientId", "orderId", "amountPaise", "method", "reference", "paidOn", "createdById", "createdAt")
SELECT gen_random_uuid(), "websiteId", "clientId", "id", "totalPaise", COALESCE("posPaymentMethod", 'CASH'), "posPaymentReference",
       ("paidAt" AT TIME ZONE 'Asia/Kolkata')::date, (SELECT "users"."id" FROM "users" WHERE "users"."id" = "shop_orders"."posCashierId"), "paidAt"
FROM "shop_orders"
WHERE "channel" = 'ACCOUNTS' AND "status" = 'DELIVERED' AND "paidAt" IS NOT NULL AND "totalPaise" > 0;

UPDATE "shop_orders" SET "accountsPaidPaise" = "totalPaise"
WHERE "channel" = 'ACCOUNTS' AND "status" = 'DELIVERED' AND "paidAt" IS NOT NULL;
