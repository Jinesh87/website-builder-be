-- AlterTable
ALTER TABLE "clients" ADD COLUMN     "ownAiKeyFeatureEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "openaiApiKeyCipher" TEXT,
ADD COLUMN     "openaiApiKeyUpdatedAt" TIMESTAMPTZ(6);
