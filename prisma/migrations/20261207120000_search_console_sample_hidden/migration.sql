-- Sample data is shown by default
ALTER TABLE "search_console_config" ALTER COLUMN "sampleDataEnabled" SET DEFAULT true;
UPDATE "search_console_config" SET "sampleDataEnabled" = true;

-- CreateTable
CREATE TABLE "search_console_sample_hidden" (
    "websiteId" UUID NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "search_console_sample_hidden_pkey" PRIMARY KEY ("websiteId")
);
