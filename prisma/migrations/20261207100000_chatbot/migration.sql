-- AlterTable
ALTER TABLE "clients" ADD COLUMN     "chatbotFeatureEnabled" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "chatbot_configs" (
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "botName" VARCHAR(60) NOT NULL DEFAULT 'Assistant',
    "welcomeMessage" VARCHAR(300) NOT NULL DEFAULT 'Hi! How can I help you today?',
    "instructions" VARCHAR(2000) NOT NULL DEFAULT '',
    "tone" VARCHAR(20) NOT NULL DEFAULT 'friendly',
    "language" VARCHAR(40) NOT NULL DEFAULT 'auto',
    "extraKnowledge" TEXT NOT NULL DEFAULT '',
    "faqs" JSONB NOT NULL DEFAULT '[]',
    "appearance" JSONB NOT NULL DEFAULT '{}',
    "hiddenOnSlugs" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "dailyMessageLimit" INTEGER NOT NULL DEFAULT 500,
    "knowledgeVersionId" UUID,
    "knowledgeStatus" VARCHAR(16) NOT NULL DEFAULT 'IDLE',
    "knowledgeError" VARCHAR(300),
    "knowledgeSyncedAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "chatbot_configs_pkey" PRIMARY KEY ("websiteId")
);

-- CreateTable
CREATE TABLE "chatbot_knowledge_chunks" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "source" VARCHAR(16) NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "url" VARCHAR(300),
    "content" TEXT NOT NULL,
    "contentHash" VARCHAR(64) NOT NULL,
    "embedding" REAL[],
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chatbot_knowledge_chunks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chatbot_sessions" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "tokenHash" VARCHAR(64) NOT NULL,
    "pageUrl" VARCHAR(500),
    "messageCount" INTEGER NOT NULL DEFAULT 0,
    "isTest" BOOLEAN NOT NULL DEFAULT false,
    "lastMessageAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chatbot_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chatbot_messages" (
    "id" UUID NOT NULL,
    "sessionId" UUID NOT NULL,
    "role" VARCHAR(10) NOT NULL,
    "content" VARCHAR(4000) NOT NULL,
    "promptTokens" INTEGER NOT NULL DEFAULT 0,
    "completionTokens" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chatbot_messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "chatbot_configs_clientId_idx" ON "chatbot_configs"("clientId");

-- CreateIndex
CREATE UNIQUE INDEX "chatbot_configs_websiteId_clientId_key" ON "chatbot_configs"("websiteId", "clientId");

-- CreateIndex
CREATE INDEX "chatbot_knowledge_chunks_websiteId_idx" ON "chatbot_knowledge_chunks"("websiteId");

-- CreateIndex
CREATE UNIQUE INDEX "chatbot_sessions_tokenHash_key" ON "chatbot_sessions"("tokenHash");

-- CreateIndex
CREATE INDEX "chatbot_sessions_websiteId_lastMessageAt_idx" ON "chatbot_sessions"("websiteId", "lastMessageAt");

-- CreateIndex
CREATE INDEX "chatbot_sessions_clientId_idx" ON "chatbot_sessions"("clientId");

-- CreateIndex
CREATE INDEX "chatbot_sessions_lastMessageAt_idx" ON "chatbot_sessions"("lastMessageAt");

-- CreateIndex
CREATE INDEX "chatbot_messages_sessionId_createdAt_idx" ON "chatbot_messages"("sessionId", "createdAt");

-- AddForeignKey
ALTER TABLE "chatbot_configs" ADD CONSTRAINT "chatbot_configs_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chatbot_knowledge_chunks" ADD CONSTRAINT "chatbot_knowledge_chunks_websiteId_fkey" FOREIGN KEY ("websiteId") REFERENCES "chatbot_configs"("websiteId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chatbot_sessions" ADD CONSTRAINT "chatbot_sessions_websiteId_fkey" FOREIGN KEY ("websiteId") REFERENCES "chatbot_configs"("websiteId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chatbot_messages" ADD CONSTRAINT "chatbot_messages_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "chatbot_sessions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

