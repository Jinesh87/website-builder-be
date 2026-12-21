-- AlterEnum
ALTER TYPE "ShopOrderChannel" ADD VALUE 'ACCOUNTS';

-- AlterEnum
ALTER TYPE "ShopPosPaymentMethod" ADD VALUE 'BANK';

-- AlterTable
ALTER TABLE "clients" ADD COLUMN     "accountsFeatureEnabled" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "products" ADD COLUMN     "isService" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "shop_orders" ADD COLUMN     "invoiceNote" VARCHAR(500),
ADD COLUMN     "invoiceNumber" VARCHAR(24);

-- CreateTable
CREATE TABLE "accounts_settings" (
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "invoicePrefix" VARCHAR(10) NOT NULL DEFAULT 'INV-A',
    "nextInvoiceNumber" INTEGER NOT NULL DEFAULT 1,
    "nextPurchaseNumber" INTEGER NOT NULL DEFAULT 1,
    "lowStockAt" INTEGER NOT NULL DEFAULT 5,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "accounts_settings_pkey" PRIMARY KEY ("websiteId")
);

-- CreateTable
CREATE TABLE "purchases" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "number" INTEGER NOT NULL,
    "supplierName" VARCHAR(160) NOT NULL,
    "supplierPhone" VARCHAR(32),
    "supplierGstin" VARCHAR(20),
    "billNumber" VARCHAR(60),
    "purchasedOn" DATE NOT NULL,
    "note" VARCHAR(500),
    "taxablePaise" INTEGER NOT NULL,
    "gstPaise" INTEGER NOT NULL,
    "totalPaise" INTEGER NOT NULL,
    "returnedPaise" INTEGER NOT NULL DEFAULT 0,
    "createdById" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "purchases_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "purchase_items" (
    "id" UUID NOT NULL,
    "purchaseId" UUID NOT NULL,
    "productId" UUID,
    "variantId" UUID,
    "productName" VARCHAR(160) NOT NULL,
    "variantName" VARCHAR(160) NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unitCostPaise" INTEGER NOT NULL,
    "gstPercent" INTEGER NOT NULL DEFAULT 0,
    "taxablePaise" INTEGER NOT NULL,
    "gstPaise" INTEGER NOT NULL,
    "returnedQuantity" INTEGER NOT NULL DEFAULT 0,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "purchase_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "accounts_settings_clientId_idx" ON "accounts_settings"("clientId");

-- CreateIndex
CREATE UNIQUE INDEX "accounts_settings_websiteId_clientId_key" ON "accounts_settings"("websiteId", "clientId");

-- CreateIndex
CREATE INDEX "purchases_websiteId_purchasedOn_idx" ON "purchases"("websiteId", "purchasedOn");

-- CreateIndex
CREATE INDEX "purchases_clientId_idx" ON "purchases"("clientId");

-- CreateIndex
CREATE UNIQUE INDEX "purchases_websiteId_number_key" ON "purchases"("websiteId", "number");

-- CreateIndex
CREATE INDEX "purchase_items_purchaseId_idx" ON "purchase_items"("purchaseId");

-- CreateIndex
CREATE INDEX "purchase_items_productId_idx" ON "purchase_items"("productId");

-- CreateIndex
CREATE INDEX "purchase_items_variantId_idx" ON "purchase_items"("variantId");

-- CreateIndex
CREATE UNIQUE INDEX "shop_orders_websiteId_invoiceNumber_key" ON "shop_orders"("websiteId", "invoiceNumber");

-- AddForeignKey
ALTER TABLE "accounts_settings" ADD CONSTRAINT "accounts_settings_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchases" ADD CONSTRAINT "purchases_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchases" ADD CONSTRAINT "purchases_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_items" ADD CONSTRAINT "purchase_items_purchaseId_fkey" FOREIGN KEY ("purchaseId") REFERENCES "purchases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_items" ADD CONSTRAINT "purchase_items_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_items" ADD CONSTRAINT "purchase_items_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "product_variants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

