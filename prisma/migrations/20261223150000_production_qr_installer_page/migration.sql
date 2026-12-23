-- AlterTable
ALTER TABLE "production_releases" ADD COLUMN     "page" VARCHAR(20) NOT NULL DEFAULT 'installer',
ADD COLUMN     "panels" JSONB;

