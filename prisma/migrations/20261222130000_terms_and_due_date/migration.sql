-- AlterTable
ALTER TABLE "accounts_quotations" ADD COLUMN     "terms" VARCHAR(2000);

-- AlterTable
ALTER TABLE "accounts_settings" ADD COLUMN     "invoiceTerms" VARCHAR(2000),
ADD COLUMN     "paymentTermsDays" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "quotationTerms" VARCHAR(2000);

-- AlterTable
ALTER TABLE "shop_orders" ADD COLUMN     "accountsDueOn" DATE,
ADD COLUMN     "accountsTerms" VARCHAR(2000);

