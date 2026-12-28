import { Prisma } from "../../../generated/prisma/client.js";
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { WebsiteStatus } from "../../../common/constants/website.js";
import { prisma } from "../../../config/prisma.js";
import { purgeWebsitePages } from "../../websites/services/purge-website-pages.js";
import { scopeFor } from "../../websites/services/website.service.js";
import type {
  PageProgress,
  SiteLanguageSettings,
  SiteLanguagesOverview,
  SiteTranslationRow,
  TranslationStatus,
} from "../site-languages.types.js";
import { defaultLanguageOf } from "../site-languages.types.js";
import { savedScope, textsInScope, type TranslateScope } from "./translate-scope.js";
import { FILLED_CONTENT_FIELDS, siteTextGroups, type SiteTextSource } from "./site-text-groups.js";
import { HEADER_FOOTER_KEY, textHash, type TextGroup } from "./translatable-text.js";
import { translationSyncService } from "./translation-sync.service.js";
import { productTextsIfOn, SHOP_PRODUCTS_KEY } from "./product-translation.js";
import { languageFontCatalog, languageFontSettingsOf, textStyleOf, type TextStyle } from "./language-fonts.js";

const DEFAULT_SETTINGS: SiteLanguageSettings = {
  mainLanguage: "en",
  languages: [],
  defaultLanguage: "en",
  autoTranslate: true,
  translateAll: true,
  translatePages: [],
  translateMenu: true,
  translateFooter: true,
  blockBrowserTranslate: true,
  translateProducts: false,
  fonts: {},
};

type OwnedWebsite = {
  id: string;
  liveVersion: { snapshot: unknown } | null;
  languageConfig: { translateMenu: boolean; translateFooter: boolean; translateProducts: boolean } | null;
} & Omit<SiteTextSource, "snapshot" | "translateMenu" | "translateFooter" | "productTexts">;

/**
 * The live site's text by page (content filled in from admin included), then the shop's products when they are
 * translated, or [] before the first publish.
 */
async function liveGroups(website: OwnedWebsite): Promise<TextGroup[]> {
  return siteTextGroups({
    ...website,
    snapshot: website.liveVersion?.snapshot,
    translateMenu: website.languageConfig?.translateMenu ?? true,
    translateFooter: website.languageConfig?.translateFooter ?? true,
    productTexts: website.liveVersion ? await productTextsIfOn(website.id, website.languageConfig?.translateProducts) : [],
  });
}

type StoredSettings = Omit<SiteLanguageSettings, "defaultLanguage" | "fonts"> & { defaultLanguage: string | null; fonts: unknown };

function settingsOf(config: StoredSettings | null): SiteLanguageSettings {
  if (!config) return DEFAULT_SETTINGS;
  const { mainLanguage, languages, autoTranslate, translateAll, translatePages, translateMenu, translateFooter, blockBrowserTranslate, translateProducts } = config;
  const defaultLanguage = defaultLanguageOf(mainLanguage, languages, config.defaultLanguage);
  return {
    mainLanguage,
    languages,
    defaultLanguage,
    autoTranslate,
    translateAll,
    translatePages,
    translateMenu,
    translateFooter,
    blockBrowserTranslate,
    translateProducts,
    fonts: languageFontSettingsOf(config.fonts),
  };
}

function pageProgress(groups: TextGroup[], done: Set<string>): PageProgress[] {
  return groups.map((group) => ({
    key: group.key,
    translated: group.texts.filter((text) => done.has(textHash(text))).length,
    total: group.texts.length,
  }));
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
        ...FILLED_CONTENT_FIELDS,
      },
    });
    if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
    if (!website.client.languagesFeatureEnabled) {
      throw new AppError(403, "Website languages isn't installed. You can install it under Apps.", "LANGUAGES_NOT_ALLOWED");
    }
    return website;
  }

  async overview(websiteId: string, actor: AuthUser): Promise<SiteLanguagesOverview> {
    const website = await this.openForOwner(websiteId, actor);
    const config = website.languageConfig;
    const settings = settingsOf(config);
    const groups = await liveGroups(website);
    const hashes = textsInScope(groups, "all").map(textHash);
    const rows = settings.languages.length
      ? await prisma.siteTranslation.findMany({
          where: { websiteId, language: { in: settings.languages }, sourceHash: { in: hashes } },
          select: { language: true, sourceHash: true },
        })
      : [];
    const doneIn = (code: string) => new Set(rows.filter((row) => row.language === code).map((row) => row.sourceHash));
    const status = (translationSyncService.isRunning(websiteId) ? "RUNNING" : (config?.status ?? "IDLE")) as TranslationStatus;
    return {
      settings,
      published: website.status === WebsiteStatus.PUBLISHED && Boolean(website.liveVersion),
      // A run cut short by a restart is not still running.
      status: status === "RUNNING" && !translationSyncService.isRunning(websiteId) ? "FAILED" : status,
      error: config?.error ?? null,
      syncedAt: config?.syncedAt?.toISOString() ?? null,
      progress: settings.languages.map((code) => {
        const done = doneIn(code);
        return { code, translated: done.size, total: hashes.length, pages: pageProgress(groups, done) };
      }),
      pages: groups.map((group) => ({ key: group.key, name: group.name })),
      fontCatalog: languageFontCatalog(),
    };
  }

  async update(websiteId: string, actor: AuthUser, input: SiteLanguageSettings): Promise<SiteLanguagesOverview> {
    const website = await this.openForOwner(websiteId, actor);
    const languages = [...new Set(input.languages)].filter((code) => code !== input.mainLanguage);
    const before = website.languageConfig?.languages ?? [];
    const changedMain = website.languageConfig ? website.languageConfig.mainLanguage !== input.mainLanguage : false;
    const data = {
      mainLanguage: input.mainLanguage,
      languages,
      defaultLanguage: defaultLanguageOf(input.mainLanguage, languages, input.defaultLanguage),
      autoTranslate: input.autoTranslate,
      translateAll: input.translateAll,
      translatePages: [...new Set(input.translatePages)],
      translateMenu: input.translateMenu,
      translateFooter: input.translateFooter,
      blockBrowserTranslate: input.blockBrowserTranslate,
      translateProducts: input.translateProducts,
      fonts: languageFontSettingsOf(input.fonts) as Prisma.InputJsonObject,
    };
    await prisma.siteLanguageConfig.upsert({
      where: { websiteId },
      create: { websiteId, clientId: website.clientId, ...data },
      update: data,
    });
    // A new language gets the chosen pages translated straight away, even with publish-time translating off.
    const added = languages.some((code) => !before.includes(code));
    if ((added || changedMain) && languages.length && website.liveVersion) {
      translationSyncService.schedule(websiteId, actor.id, savedScope(data));
    } else if (languages.length && website.liveVersion) {
      // Parts left out of earlier runs are translated as soon as they are turned on: the menu and footer (both
      // in "header and footer") and the shop's products.
      const turnedOn = [
        ...((input.translateMenu && website.languageConfig?.translateMenu === false) ||
        (input.translateFooter && website.languageConfig?.translateFooter === false)
          ? [HEADER_FOOTER_KEY]
          : []),
        ...(input.translateProducts && !website.languageConfig?.translateProducts ? [SHOP_PRODUCTS_KEY] : []),
      ];
      if (turnedOn.length) translationSyncService.schedule(websiteId, actor.id, turnedOn);
    }
    purgeWebsitePages(websiteId, "languages");
    return this.overview(websiteId, actor);
  }

  /** Translates the given pages now, or the owner's saved choice of pages. */
  async translate(websiteId: string, actor: AuthUser, pages?: string[]): Promise<SiteLanguagesOverview> {
    const website = await this.openForOwner(websiteId, actor);
    if (!website.liveVersion) throw new AppError(409, "Publish your website first, then translate it.", "NOT_PUBLISHED");
    if (!website.languageConfig?.languages.length) throw new AppError(400, "Choose at least one language first.", "NO_LANGUAGES");
    const scope: TranslateScope = pages?.length ? pages : savedScope(settingsOf(website.languageConfig));
    translationSyncService.schedule(websiteId, actor.id, scope);
    return this.overview(websiteId, actor);
  }

  /** Every piece of live text with its translation in one language, for the owner to check and fix. */
  async texts(websiteId: string, language: string, actor: AuthUser): Promise<SiteTranslationRow[]> {
    const website = await this.openForOwner(websiteId, actor);
    const groups = await liveGroups(website);
    const texts = textsInScope(groups, "all");
    const rows = await prisma.siteTranslation.findMany({
      where: { websiteId, language, sourceHash: { in: texts.map(textHash) } },
      select: { sourceHash: true, text: true, manual: true, style: true },
    });
    const byHash = new Map(rows.map((row) => [row.sourceHash, row]));
    return texts.map((source) => {
      const hash = textHash(source);
      const row = byHash.get(hash);
      const pages = groups.filter((group) => group.texts.includes(source)).map((group) => group.key);
      return { hash, source, text: row?.text ?? "", manual: row?.manual ?? false, style: textStyleOf(row?.style), pages };
    });
  }

  /** Saves the owner's own translation; an empty text hands the line back to the AI on the next run. */
  async saveText(websiteId: string, language: string, hash: string, text: string, actor: AuthUser): Promise<SiteTranslationRow> {
    const website = await this.openForOwner(websiteId, actor);
    const groups = await liveGroups(website);
    const source = textsInScope(groups, "all").find((candidate) => textHash(candidate) === hash);
    if (!source) throw new AppError(404, "That text isn't on your live website any more.", "TEXT_NOT_FOUND");
    const pages = groups.filter((group) => group.texts.includes(source)).map((group) => group.key);
    const key = { websiteId_language_sourceHash: { websiteId, language, sourceHash: hash } };
    const value = text.trim();
    if (!value) {
      await prisma.siteTranslation.deleteMany({ where: { websiteId, language, sourceHash: hash } });
      // Translate the line again now (only the pages it's on) rather than at the next publish.
      translationSyncService.schedule(websiteId, actor.id, pages);
      purgeWebsitePages(websiteId, "translation reset");
      return { hash, source, text: "", manual: false, style: null, pages };
    }
    const saved = await prisma.siteTranslation.upsert({
      where: key,
      create: { websiteId, language, sourceHash: hash, source, text: value, manual: true },
      update: { text: value, manual: true },
      select: { style: true },
    });
    purgeWebsitePages(websiteId, "translation edited");
    return { hash, source, text: value, manual: true, style: textStyleOf(saved.style), pages };
  }

  /** Sets one translated text's own size and weight; with neither it follows its kind of text again. */
  async saveStyle(websiteId: string, language: string, hash: string, input: TextStyle, actor: AuthUser): Promise<SiteTranslationRow> {
    const website = await this.openForOwner(websiteId, actor);
    const groups = await liveGroups(website);
    const source = textsInScope(groups, "all").find((candidate) => textHash(candidate) === hash);
    if (!source) throw new AppError(404, "That text isn't on your live website any more.", "TEXT_NOT_FOUND");
    const row = await prisma.siteTranslation.findUnique({
      where: { websiteId_language_sourceHash: { websiteId, language, sourceHash: hash } },
      select: { id: true, text: true, manual: true },
    });
    if (!row) throw new AppError(400, "Translate this text first, then change its size.", "TEXT_NOT_TRANSLATED");
    const style = textStyleOf(input);
    await prisma.siteTranslation.update({ where: { id: row.id }, data: { style: style ?? Prisma.DbNull } });
    purgeWebsitePages(websiteId, "translation style");
    const pages = groups.filter((group) => group.texts.includes(source)).map((group) => group.key);
    return { hash, source, text: row.text, manual: row.manual, style, pages };
  }
}

export const siteLanguagesService = new SiteLanguagesService();
