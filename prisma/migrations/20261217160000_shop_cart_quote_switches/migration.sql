-- AlterTable: shop owners can turn the cart off and the quote basket on (Shop → Settings).
ALTER TABLE "websites" ADD COLUMN "shopCartEnabled" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN "shopQuoteBasket" BOOLEAN NOT NULL DEFAULT false;
