-- CreateTable
CREATE TABLE "search_console_config" (
    "id" VARCHAR(50) NOT NULL DEFAULT 'default',
    "serviceAccountCipher" TEXT,
    "platformProperty" VARCHAR(200),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "search_console_config_pkey" PRIMARY KEY ("id")
);
