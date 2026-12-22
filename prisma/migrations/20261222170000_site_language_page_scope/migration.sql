-- AlterTable
ALTER TABLE "site_language_configs" ADD COLUMN     "autoTranslate" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "translateAll" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "translatePages" TEXT[] DEFAULT ARRAY[]::TEXT[];
