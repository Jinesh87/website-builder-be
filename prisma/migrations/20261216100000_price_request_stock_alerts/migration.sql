-- AlterTable
ALTER TABLE "products" ADD COLUMN     "priceMode" VARCHAR(10);

-- AlterTable
ALTER TABLE "websites" ADD COLUMN     "shopPriceRequest" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "shopPriceRequestLabel" VARCHAR(10) NOT NULL DEFAULT 'request';

-- CreateTable
CREATE TABLE "shop_stock_alerts" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "productId" UUID NOT NULL,
    "variantName" VARCHAR(160) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "status" VARCHAR(10) NOT NULL DEFAULT 'waiting',
    "error" VARCHAR(300),
    "sentAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "shop_stock_alerts_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "shop_stock_alerts_status_productId_idx" ON "shop_stock_alerts"("status", "productId");

-- CreateIndex
CREATE INDEX "shop_stock_alerts_websiteId_status_idx" ON "shop_stock_alerts"("websiteId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "shop_stock_alerts_productId_variantName_email_key" ON "shop_stock_alerts"("productId", "variantName", "email");

-- AddForeignKey
ALTER TABLE "shop_stock_alerts" ADD CONSTRAINT "shop_stock_alerts_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shop_stock_alerts" ADD CONSTRAINT "shop_stock_alerts_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

