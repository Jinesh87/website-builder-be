import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { WebsiteStatus } from "../../../common/constants/website.js";
import { prisma } from "../../../config/prisma.js";
import type { ChatbotConfig, Prisma } from "../../../generated/prisma/client.js";
import { aiBillingService } from "../../wallet/services/ai-billing.service.js";
import { purgeWebsitePages } from "../../websites/services/purge-website-pages.js";
import { scopeFor } from "../../websites/services/website.service.js";
import {
  CHATBOT_TONES,
  type ChatbotAppearance,
  type ChatbotFaq,
  type ChatbotOverview,
  type ChatbotSessionSummary,
  type ChatbotSettingsView,
  type ChatbotTone,
  type ChatbotTranscriptMessage,
  type KnowledgeStatus,
} from "../chatbot.types.js";
import { readAppearance } from "../chatbot-appearance.js";
import { chatLimits } from "./chat-limits.js";
import { knowledgeSyncService } from "./knowledge-sync.service.js";
import { clientAiKeyService } from "../../client-ai-key/client-ai-key.service.js";
import { ownKeyStatus } from "../../client-ai-key/own-key-status.js";
import { chatbotProblems, hasEnoughForAi } from "./chatbot-problems.js";

export type ChatbotSettingsInput = Partial<Omit<ChatbotSettingsView, "appearance">> & { appearance?: Partial<ChatbotAppearance> };

export function toSettingsView(config: ChatbotConfig | null): ChatbotSettingsView {
  return {
    enabled: config?.enabled ?? false,
    botName: config?.botName ?? "Assistant",
    welcomeMessage: config?.welcomeMessage ?? "Hi! How can I help you today?",
    instructions: config?.instructions ?? "",
    tone: (CHATBOT_TONES.includes(config?.tone as ChatbotTone) ? config!.tone : "friendly") as ChatbotTone,
    language: config?.language ?? "auto",
    extraKnowledge: config?.extraKnowledge ?? "",
    faqs: Array.isArray(config?.faqs) ? (config.faqs as ChatbotFaq[]) : [],
    appearance: readAppearance(config?.appearance),
    hiddenOnSlugs: config?.hiddenOnSlugs ?? [],
    dailyMessageLimit: config?.dailyMessageLimit ?? 500,
  };
}

class ChatbotSettingsService {
  /** The website, when this user may manage it and the company has the chatbot feature. */
  async openForOwner(websiteId: string, actor: AuthUser) {
    const website = await prisma.website.findFirst({
      where: { id: websiteId, ...scopeFor(actor) },
      select: {
        id: true,
        clientId: true,
        status: true,
        liveVersionId: true,
        client: { select: { chatbotFeatureEnabled: true } },
        chatbot: true,
      },
    });
    if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
    if (!website.client.chatbotFeatureEnabled) {
      throw new AppError(403, "The AI chatbot isn't available for this company yet. Ask an admin to enable it.", "CHATBOT_NOT_ALLOWED");
    }
    return website;
  }

  async overview(websiteId: string, actor: AuthUser): Promise<ChatbotOverview> {
    const website = await this.openForOwner(websiteId, actor);
    const config = website.chatbot;
    const [pages, chunks, pagesLearned, today, wallet, billing, aiKey, ownKeyFailure] = await Promise.all([
      prisma.page.findMany({ where: { websiteId }, orderBy: { sortOrder: "asc" }, select: { name: true, slug: true } }),
      prisma.chatbotKnowledgeChunk.count({ where: { websiteId } }),
      prisma.chatbotKnowledgeChunk.findMany({ where: { websiteId, source: "PAGE", url: { not: null } }, distinct: ["url"], select: { url: true } }),
      chatLimits.dailyCount(websiteId),
      prisma.wallet.findUnique({ where: { clientId: website.clientId }, select: { balance: true } }),
      aiBillingService.config(),
      clientAiKeyService.view(website.clientId),
      ownKeyStatus.failure(website.clientId),
    ]);
    const balance = Number(wallet?.balance ?? 0);
    const ownKey = aiKey.inUse;
    const enough = hasEnoughForAi(balance, billing.minAiBalance, ownKey);
    const published = website.status === WebsiteStatus.PUBLISHED && Boolean(website.liveVersionId);
    const dailyLimit = config?.dailyMessageLimit ?? 500;
    const status = (knowledgeSyncService.isRunning(websiteId) ? "SYNCING" : (config?.knowledgeStatus ?? "IDLE")) as KnowledgeStatus;
    return {
      settings: toSettingsView(config),
      published,
      pages,
      knowledge: {
        status,
        error: config?.knowledgeError ?? null,
        syncedAt: config?.knowledgeSyncedAt?.toISOString() ?? null,
        upToDate: Boolean(config?.knowledgeSyncedAt) && config?.knowledgeVersionId === website.liveVersionId,
        chunks,
        pagesLearned: pagesLearned.length,
      },
      usage: { today, limit: dailyLimit },
      connects: {
        balance,
        minimum: billing.minAiBalance,
        enough,
        ownKey,
        ownKeyAvailable: aiKey.available,
      },
      problems: chatbotProblems({
        live: Boolean(config?.enabled) && published,
        connectsEnough: enough,
        ownKeyInUse: ownKey,
        ownKeyFailure,
        today,
        dailyLimit,
        knowledgeStatus: status,
        knowledgeError: config?.knowledgeError ?? null,
      }),
    };
  }

  async update(websiteId: string, actor: AuthUser, input: ChatbotSettingsInput): Promise<ChatbotOverview> {
    const website = await this.openForOwner(websiteId, actor);
    const before = website.chatbot;
    const appearance = input.appearance ? { ...readAppearance(before?.appearance), ...input.appearance } : undefined;
    const data = {
      enabled: input.enabled,
      botName: input.botName,
      welcomeMessage: input.welcomeMessage,
      instructions: input.instructions,
      tone: input.tone,
      language: input.language,
      extraKnowledge: input.extraKnowledge,
      faqs: input.faqs as Prisma.InputJsonValue | undefined,
      appearance: appearance as Prisma.InputJsonValue | undefined,
      hiddenOnSlugs: input.hiddenOnSlugs,
      dailyMessageLimit: input.dailyMessageLimit,
    };
    const after = await prisma.chatbotConfig.upsert({
      where: { websiteId },
      create: { websiteId, clientId: website.clientId, ...data },
      update: data,
    });

    const knowledgeChanged =
      (input.extraKnowledge !== undefined && input.extraKnowledge !== before?.extraKnowledge) ||
      (input.faqs !== undefined && JSON.stringify(input.faqs) !== JSON.stringify(before?.faqs ?? []));
    if (after.enabled && (knowledgeChanged || !after.knowledgeSyncedAt || after.knowledgeVersionId !== website.liveVersionId)) {
      knowledgeSyncService.schedule(websiteId, actor.id);
    }
    purgeWebsitePages(websiteId, "chatbot");
    return this.overview(websiteId, actor);
  }

  async rebuildKnowledge(websiteId: string, actor: AuthUser): Promise<ChatbotOverview> {
    const website = await this.openForOwner(websiteId, actor);
    if (!website.chatbot) {
      await prisma.chatbotConfig.create({ data: { websiteId, clientId: website.clientId } });
    }
    knowledgeSyncService.schedule(websiteId, actor.id);
    return this.overview(websiteId, actor);
  }

  async conversations(websiteId: string, actor: AuthUser, before?: string): Promise<{ items: ChatbotSessionSummary[]; nextCursor: string | null }> {
    await this.openForOwner(websiteId, actor);
    const take = 30;
    const rows = await prisma.chatbotSession.findMany({
      where: { websiteId, ...(before ? { lastMessageAt: { lt: new Date(before) } } : {}) },
      orderBy: { lastMessageAt: "desc" },
      take: take + 1,
      select: {
        id: true,
        pageUrl: true,
        messageCount: true,
        isTest: true,
        lastMessageAt: true,
        createdAt: true,
        messages: { where: { role: "user" }, orderBy: { createdAt: "asc" }, take: 1, select: { content: true } },
      },
    });
    const page = rows.slice(0, take);
    return {
      items: page.map((row) => ({
        id: row.id,
        pageUrl: row.pageUrl,
        messageCount: row.messageCount,
        isTest: row.isTest,
        firstMessage: row.messages[0]?.content ?? "",
        lastMessageAt: row.lastMessageAt.toISOString(),
        createdAt: row.createdAt.toISOString(),
      })),
      nextCursor: rows.length > take ? page[page.length - 1].lastMessageAt.toISOString() : null,
    };
  }

  async transcript(websiteId: string, sessionId: string, actor: AuthUser): Promise<ChatbotTranscriptMessage[]> {
    await this.openForOwner(websiteId, actor);
    const session = await prisma.chatbotSession.findFirst({ where: { id: sessionId, websiteId }, select: { id: true } });
    if (!session) throw new AppError(404, "Conversation not found", "NOT_FOUND");
    const messages = await prisma.chatbotMessage.findMany({
      where: { sessionId },
      orderBy: { createdAt: "asc" },
      select: { role: true, content: true, createdAt: true },
    });
    return messages.map((message) => ({
      role: message.role === "assistant" ? "assistant" : "user",
      content: message.content,
      createdAt: message.createdAt.toISOString(),
    }));
  }
}

export const chatbotSettingsService = new ChatbotSettingsService();
