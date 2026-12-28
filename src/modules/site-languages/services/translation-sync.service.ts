import { AppError } from "../../../common/errors/AppError.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { aiSettingsService } from "../../admin-settings/services/ai-settings.service.js";
import { purgeWebsitePages } from "../../websites/services/purge-website-pages.js";
import { siteLanguage } from "../site-languages.types.js";
import { translateTexts } from "./openai-translate.js";
import { mergeScopes, savedScope, textsInScope, type TranslateScope } from "./translate-scope.js";
import { FILLED_CONTENT_FIELDS, siteTextGroups } from "./site-text-groups.js";
import { textHash } from "./translatable-text.js";
import { productTextsIfOn } from "./product-translation.js";

/**
 * Translates a website's live text (every page, or the pages asked for) into each of its extra
 * languages. Only text without a
 * translation is sent to the AI, so a re-publish pays just for what changed; the owner's own
 * fixes are never overwritten. Runs in the background, one run per website at a time.
 */
class TranslationSyncService {
  private readonly running = new Map<string, Promise<void>>();
  private readonly queued = new Map<string, { userId: string | null; scope: TranslateScope }>();

  schedule(websiteId: string, userId: string | null, scope: TranslateScope): void {
    if (this.running.has(websiteId)) {
      const waiting = this.queued.get(websiteId);
      this.queued.set(websiteId, { userId, scope: waiting ? mergeScopes(waiting.scope, scope) : scope });
      return;
    }
    const run = this.run(websiteId, userId, scope).finally(() => {
      this.running.delete(websiteId);
      const next = this.queued.get(websiteId);
      if (next) {
        this.queued.delete(websiteId);
        this.schedule(websiteId, next.userId, next.scope);
      }
    });
    this.running.set(websiteId, run);
  }

  /**
   * After a publish or restore: only when the owner turned on translating on publish and the
   * site has extra languages, so others cost nothing. Covers the owner's chosen pages.
   */
  async scheduleIfEnabled(websiteId: string, userId: string | null): Promise<void> {
    const config = await prisma.siteLanguageConfig.findUnique({
      where: { websiteId },
      select: {
        languages: true,
        autoTranslate: true,
        translateAll: true,
        translatePages: true,
        translateProducts: true,
        website: { select: { client: { select: { languagesFeatureEnabled: true } } } },
      },
    });
    if (!config?.autoTranslate || !config.languages.length || !config.website.client.languagesFeatureEnabled) return;
    this.schedule(websiteId, userId, savedScope(config));
  }

  isRunning(websiteId: string): boolean {
    return this.running.has(websiteId);
  }

  private async run(websiteId: string, userId: string | null, scope: TranslateScope): Promise<void> {
    const website = await prisma.website.findUnique({
      where: { id: websiteId },
      select: {
        clientId: true,
        name: true,
        businessName: true,
        liveVersion: { select: { snapshot: true } },
        client: { select: { languagesFeatureEnabled: true } },
        languageConfig: { select: { mainLanguage: true, languages: true, translateMenu: true, translateFooter: true, translateProducts: true } },
        ...FILLED_CONTENT_FIELDS,
      },
    });
    const config = website?.languageConfig;
    if (!website || !config?.languages.length || !website.client.languagesFeatureEnabled || !website.liveVersion) return;

    await prisma.siteLanguageConfig.update({ where: { websiteId }, data: { status: "RUNNING", error: null } });
    let translatedCount = 0;
    try {
      const groups = siteTextGroups({
        ...website,
        snapshot: website.liveVersion.snapshot,
        translateMenu: config.translateMenu,
        translateFooter: config.translateFooter,
        productTexts: await productTextsIfOn(websiteId, config.translateProducts),
      });
      const texts = textsInScope(groups, scope);
      const hashes = new Map(texts.map((text) => [text, textHash(text)]));
      for (const code of config.languages) {
        const existing = await prisma.siteTranslation.findMany({
          where: { websiteId, language: code, sourceHash: { in: [...hashes.values()] } },
          select: { sourceHash: true },
        });
        const done = new Set(existing.map((row) => row.sourceHash));
        const missing = texts.filter((text) => !done.has(hashes.get(text)!));
        if (!missing.length) continue;

        const { apiKey } = await aiSettingsService.getCredentials(website.clientId, userId);
        if (!apiKey) throw new AppError(503, "AI isn't set up on this platform yet.", "AI_NOT_CONFIGURED");
        await translateTexts(
          {
            apiKey,
            clientId: website.clientId,
            websiteId,
            userId,
            from: siteLanguage(config.mainLanguage)?.name ?? "English",
            to: siteLanguage(code)?.name ?? code,
            businessName: website.businessName || website.name,
          },
          missing,
          async (translated) => {
            // createMany skips rows that appeared meanwhile, e.g. an owner's fix saved during the run.
            await prisma.siteTranslation.createMany({
              data: [...translated].map(([source, text]) => ({
                websiteId,
                language: code,
                sourceHash: hashes.get(source)!,
                source,
                text,
              })),
              skipDuplicates: true,
            });
            translatedCount += translated.size;
          },
        );
      }
      await prisma.siteLanguageConfig.update({
        where: { websiteId },
        data: { status: "READY", error: null, syncedAt: new Date() },
      });
      logger.info({ websiteId, texts: texts.length, translated: translatedCount }, "Website translated");
    } catch (error) {
      const message = error instanceof AppError ? error.message : "The translation couldn't finish. Try again.";
      logger.warn({ err: error, websiteId }, "Website translation failed");
      await prisma.siteLanguageConfig
        .update({ where: { websiteId }, data: { status: "FAILED", error: message.slice(0, 300) } })
        .catch(() => undefined);
    } finally {
      // Show whatever was translated, even when a later batch failed.
      if (translatedCount) purgeWebsitePages(websiteId, "translations");
    }
  }
}

export const translationSyncService = new TranslationSyncService();
