-- AlterTable
ALTER TABLE "shop_order_items" ADD COLUMN     "sortOrder" INTEGER NOT NULL DEFAULT 0;

-- Invoices made from a quotation take that quotation's line order. Others keep 0 (shown by name, as before).
UPDATE "shop_order_items" AS oi
SET "sortOrder" = qi."sortOrder"
FROM "accounts_quotations" AS q
JOIN "accounts_quotation_items" AS qi ON qi."quotationId" = q."id"
WHERE q."invoiceId" = oi."orderId"
  AND qi."variantId" = oi."variantId";
