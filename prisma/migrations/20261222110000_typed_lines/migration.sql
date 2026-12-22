-- AlterTable
ALTER TABLE "accounts_quotation_items" ADD COLUMN     "priceIncludesGst" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "typed" BOOLEAN NOT NULL DEFAULT false;

