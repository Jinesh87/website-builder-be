import { DomainStatus } from "../../../common/constants/website.js";
import { AppError } from "../../../common/errors/AppError.js";
import { env } from "../../../config/env.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { aiSettingsService } from "../../admin-settings/services/ai-settings.service.js";
import type { PublishSnapshot } from "../../websites/types/website.types.js";
import type { ChatbotFaq } from "../chatbot.types.js";
import { forgetKnowledgeIndex } from "./knowledge-search.js";
import { businessPiece, faqPieces, MAX_PIECES, notesPieces, snapshotPieces, type KnowledgePiece } from "./knowledge-text.js";
import { noticeKnowledgeFailed } from "./chatbot-notices.js";
import { embedTexts } from "./openai-embeddings.js";

/**
 * Rebuilds a website's chatbot knowledge: business details, published pages, the owner's notes and FAQs.
 * Pieces whose text didn't change keep their embedding, so a re-publish only pays for what changed.
 * Runs in the background; one rebuild per website at a time, and a request during a run queues one more.
 */
class KnowledgeSyncService {
  private readonly running = new Map<string, Promise<void>>();
  private readonly queued = new Map<string, string | null>();

  /** Starts a rebuild in the background. `userId` is who triggered it (null for automatic runs). */
  schedule(websiteId: string, userId: string | null): void {
    if (this.running.has(websiteId)) {
      this.queued.set(websiteId, userId);
      return;
    }
    const run = this.run(websiteId, userId).finally(() => {
      this.running.delete(websiteId);
      if (this.queued.has(websiteId)) {
        const next = this.queued.get(websiteId) ?? null;
        this.queued.delete(websiteId);
        this.schedule(websiteId, next);
      }
    });
    this.running.set(websiteId, run);
  }

  /** After a publish or restore: rebuild only when the assistant is on, so sites without it cost nothing. */
  async scheduleIfEnabled(websiteId: string, userId: string | null): Promise<void> {
    const config = await prisma.chatbotConfig.findUnique({ where: { websiteId }, select: { enabled: true } });
    if (config?.enabled) this.schedule(websiteId, userId);
  }

  isRunning(websiteId: string): boolean {
    return this.running.has(websiteId);
  }

  private async run(websiteId: string, userId: string | null): Promise<void> {
    const website = await prisma.website.findUnique({
      where: { id: websiteId },
      select: {
        id: true,
        clientId: true,
        name: true,
        businessName: true,
        description: true,
        contactEmail: true,
        contactPhone: true,
        address: true,
        subdomain: true,
        liveVersionId: true,
        liveVersion: { select: { snapshot: true } },
        domains: { where: { status: DomainStatus.ACTIVE }, orderBy: { isPrimary: "desc" }, select: { hostname: true }, take: 1 },
        client: { select: { chatbotFeatureEnabled: true } },
        chatbot: { select: { enabled: true, extraKnowledge: true, faqs: true } },
      },
    });
    if (!website?.chatbot || !website.client.chatbotFeatureEnabled) return;

    await prisma.chatbotConfig.update({ where: { websiteId }, data: { knowledgeStatus: "SYNCING", knowledgeError: null } });
    try {
      const snapshot = (website.liveVersion?.snapshot ?? null) as unknown as PublishSnapshot | null;
      const host = website.domains[0]?.hostname ?? `${website.subdomain}.${env.PUBLIC_SITE_DOMAIN}`;
      const pieces = dedupe([
        businessPiece(
          {
            name: website.businessName || website.name,
            description: website.description,
            email: website.contactEmail,
            phone: website.contactPhone,
            address: website.address,
            siteUrl: `https://${host}`,
          },
          (snapshot?.pages ?? []).map((page) => ({ name: page.name, slug: page.slug })),
        ),
        ...faqPieces(website.chatbot.faqs as ChatbotFaq[]),
        ...notesPieces(website.chatbot.extraKnowledge),
        ...snapshotPieces(snapshot),
      ]).slice(0, MAX_PIECES);

      const existing = await prisma.chatbotKnowledgeChunk.findMany({
        where: { websiteId },
        select: { contentHash: true, embedding: true },
      });
      const known = new Map(existing.map((row) => [row.contentHash, row.embedding]));
      const missing = pieces.filter((item) => !known.has(item.contentHash));
      if (missing.length) {
        const { apiKey } = await aiSettingsService.getCredentials(website.clientId, userId);
        if (!apiKey) throw new AppError(503, "AI isn't set up on this platform yet.", "AI_NOT_CONFIGURED");
        const vectors = await embedTexts(
          { apiKey, clientId: website.clientId, websiteId, userId, scope: "chatbot_knowledge" },
          missing.map((item) => item.content),
        );
        missing.forEach((item, index) => known.set(item.contentHash, vectors[index]));
      }

      await prisma.$transaction([
        prisma.chatbotKnowledgeChunk.deleteMany({ where: { websiteId } }),
        prisma.chatbotKnowledgeChunk.createMany({
          data: pieces.map((item) => ({
            websiteId,
            source: item.source,
            title: item.title,
            url: item.url,
            content: item.content,
            contentHash: item.contentHash,
            embedding: known.get(item.contentHash) ?? [],
          })),
        }),
        prisma.chatbotConfig.update({
          where: { websiteId },
          data: {
            knowledgeStatus: "READY",
            knowledgeError: null,
            knowledgeVersionId: website.liveVersionId,
            knowledgeSyncedAt: new Date(),
          },
        }),
      ]);
      forgetKnowledgeIndex(websiteId);
      logger.info({ websiteId, pieces: pieces.length, embedded: missing.length }, "Chatbot knowledge rebuilt");
    } catch (error) {
      const message = error instanceof AppError ? error.message : "The knowledge couldn't be built. Try again.";
      logger.warn({ err: error, websiteId }, "Chatbot knowledge rebuild failed");
      await prisma.chatbotConfig
        .update({ where: { websiteId }, data: { knowledgeStatus: "FAILED", knowledgeError: message.slice(0, 300) } })
        .catch(() => undefined);
      await noticeKnowledgeFailed(websiteId, website.clientId, message);
    }
  }
}

function dedupe(pieces: KnowledgePiece[]): KnowledgePiece[] {
  const seen = new Set<string>();
  return pieces.filter((item) => (seen.has(item.contentHash) ? false : (seen.add(item.contentHash), true)));
}

export const knowledgeSyncService = new KnowledgeSyncService();
