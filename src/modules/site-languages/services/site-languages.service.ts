import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { WebsiteStatus } from "../../../common/constants/website.js";
import { prisma } from "../../../config/prisma.js";
import { purgeWebsitePages } from "../../websites/services/purge-website-pages.js";
import { scopeFor } from "../../websites/services/website.service.js";
import type { PublishSnapshot } from "../../websites/types/website.types.js";
import type {
  SiteLanguageSettings,
  SiteLanguagesOverview,
  SiteTranslationRow,
  TranslationStatus,
} from "../site-languages.types.js";
import { collectTranslatable, textHash } from "./translatable-text.js";
import { translationSyncService } from "./translation-sync.service.js";

const DEFAULT_SETTINGS: SiteLanguageSettings = { mainLanguage: "en", languages: [] };

/** The live site's text, or [] before the first publish. */
function liveTexts(snapshot: unknown): string[] {
  return snapshot ? collectTranslatable(snapshot as PublishSnapshot) : [];
}

/** Website → Languages: which languages the site is shown in, translating it, and fixing translations. */
class SiteLanguagesService {
  private async openForOwner(websiteId: string, actor: AuthUser) {
    const website = await prisma.website.findFirst({
      where: { id: websiteId, ...scopeFor(actor) },
      select: {
        id: true,
        clientId: true,
        status: true,
        liveVersion: { select: { snapshot: true } },
        client: { select: { languagesFeatureEnabled: true } },
        languageConfig: true,
      },
    });
    if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
    if (!website.client.languagesFeatureEnabled) {
      throw new AppError(403, "Website languages aren't available for this company yet. Ask an admin to enable them.", "LANGUAGES_NOT_ALLOWED");
    }
    return website;
  }

  async overview(websiteId: string, actor: AuthUser): Promise<SiteLanguagesOverview> {
    const website = await this.openForOwner(websiteId, actor);
    const config = website.languageConfig;
    const settings = config ? { mainLanguage: config.mainLanguage, languages: config.languages } : DEFAULT_SETTINGS;
    const hashes = liveTexts(website.liveVersion?.snapshot).map(textHash);
    const counts = settings.languages.length
      ? await prisma.siteTranslation.groupBy({
          by: ["language"],
          where: { websiteId, language: { in: settings.languages }, sourceHash: { in: hashes } },
          _count: { _all: true },
        })
      : [];
    const status = (translationSyncService.isRunning(websiteId) ? "RUNNING" : (config?.status ?? "IDLE")) as TranslationStatus;
    return {
      settings,
      published: website.status === WebsiteStatus.PUBLISHED && Boolean(website.liveVersion),
      // A run cut short by a restart is not still running.
      status: status === "RUNNING" && !translationSyncService.isRunning(websiteId) ? "FAILED" : status,
      error: config?.error ?? null,
      syncedAt: config?.syncedAt?.toISOString() ?? null,
      progress: settings.languages.map((code) => ({
        code,
        translated: counts.find((row) => row.language === code)?._count._all ?? 0,
        total: hashes.length,
      })),
    };
  }

  async update(websiteId: string, actor: AuthUser, input: SiteLanguageSettings): Promise<SiteLanguagesOverview> {
    const website = await this.openForOwner(websiteId, actor);
    const languages = [...new Set(input.languages)].filter((code) => code !== input.mainLanguage);
    const before = website.languageConfig?.languages ?? [];
    const changedMain = website.languageConfig ? website.languageConfig.mainLanguage !== input.mainLanguage : false;
    await prisma.siteLanguageConfig.upsert({
      where: { websiteId },
      create: { websiteId, clientId: website.clientId, mainLanguage: input.mainLanguage, languages },
      update: { mainLanguage: input.mainLanguage, languages },
    });
    const added = languages.some((code) => !before.includes(code));
    if (added || changedMain) await translationSyncService.scheduleIfEnabled(websiteId, actor.id);
    purgeWebsitePages(websiteId, "languages");
    return this.overview(websiteId, actor);
  }

  async translate(websiteId: string, actor: AuthUser): Promise<SiteLanguagesOverview> {
    const website = await this.openForOwner(websiteId, actor);
    if (!website.liveVersion) throw new AppError(409, "Publish your website first, then translate it.", "NOT_PUBLISHED");
    if (!website.languageConfig?.languages.length) throw new AppError(400, "Choose at least one language first.", "NO_LANGUAGES");
    translationSyncService.schedule(websiteId, actor.id);
    return this.overview(websiteId, actor);
  }

  /** Every piece of live text with its translation in one language, for the owner to check and fix. */
  async texts(websiteId: string, language: string, actor: AuthUser): Promise<SiteTranslationRow[]> {
    const website = await this.openForOwner(websiteId, actor);
    const texts = liveTexts(website.liveVersion?.snapshot);
    const rows = await prisma.siteTranslation.findMany({
      where: { websiteId, language, sourceHash: { in: texts.map(textHash) } },
      select: { sourceHash: true, text: true, manual: true },
    });
    const byHash = new Map(rows.map((row) => [row.sourceHash, row]));
    return texts.map((source) => {
      const hash = textHash(source);
      const row = byHash.get(hash);
      return { hash, source, text: row?.text ?? "", manual: row?.manual ?? false };
    });
  }

  /** Saves the owner's own translation; an empty text hands the line back to the AI on the next run. */
  async saveText(websiteId: string, language: string, hash: string, text: string, actor: AuthUser): Promise<SiteTranslationRow> {
    const website = await this.openForOwner(websiteId, actor);
    const source = liveTexts(website.liveVersion?.snapshot).find((candidate) => textHash(candidate) === hash);
    if (!source) throw new AppError(404, "That text isn't on your live website any more.", "TEXT_NOT_FOUND");
    const key = { websiteId_language_sourceHash: { websiteId, language, sourceHash: hash } };
    const value = text.trim();
    if (!value) {
      await prisma.siteTranslation.deleteMany({ where: { websiteId, language, sourceHash: hash } });
      // Translate the line again now rather than at the next publish.
      translationSyncService.schedule(websiteId, actor.id);
      purgeWebsitePages(websiteId, "translation reset");
      return { hash, source, text: "", manual: false };
    }
    await prisma.siteTranslation.upsert({
      where: key,
      create: { websiteId, language, sourceHash: hash, source, text: value, manual: true },
      update: { text: value, manual: true },
    });
    purgeWebsitePages(websiteId, "translation edited");
    return { hash, source, text: value, manual: true };
  }
}

export const siteLanguagesService = new SiteLanguagesService();
