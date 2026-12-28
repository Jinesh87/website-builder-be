import { prisma } from "../../../config/prisma.js";
import { languageFontTags } from "../../site-languages/services/language-font-tags.js";
import { languageFontSettingsOf, textStyleOf } from "../../site-languages/services/language-fonts.js";
import type { StyledText } from "../../site-languages/services/language-font-tags.js";
import { applyTranslations } from "../../site-languages/services/translatable-text.js";
import { defaultLanguageOf } from "../../site-languages/site-languages.types.js";
import type { PublishSnapshot } from "../types/website.types.js";
import { languageSwitcher } from "./live-language-switcher.js";

/** The language a live page is shown in, and how to reach the same page in the site's other languages. */
export type LiveLanguage = {
  /** html lang, e.g. "hi". */
  code: string;
  /** URL prefix of this language: "" for the default language, "/hi" otherwise. */
  prefix: string;
  /** True when the page is shown in another language than the one it's written in. */
  translated: boolean;
  /** The page path without the language prefix. */
  slug: string;
  /** Ask browsers not to offer their own translation (`translate="no"` on <html>, plus a meta tag in headTags). */
  noBrowserTranslate: boolean;
  /** A text in this language: its translation, or the text itself (admin content filled in after translating). */
  translate: (text: string) => string;
  /** The published content, translated into this language where translations exist. */
  snapshot: PublishSnapshot;
  /** hreflang links, so search engines know the page's other languages. */
  headTags: (origin: string, pagePath: string) => string;
  /** The visitor's language switcher; links are left as given, so add the local base path here. */
  switcher: (basePath: string, pagePath: string) => string;
};

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** "/about" in a language: "/hi/about"; the home page is "/hi", or "" for the default language (like the canonical URL). */
function pathIn(prefix: string, pagePath: string): string {
  return pagePath === "/" ? prefix : `${prefix}${pagePath}`;
}

/** The site's languages: the one it's written in, the extra ones, and the one visitors see first. */
async function liveLanguages(websiteId: string) {
  const config = await prisma.siteLanguageConfig.findUnique({
    where: { websiteId },
    select: {
      mainLanguage: true,
      languages: true,
      defaultLanguage: true,
      translateMenu: true,
      translateFooter: true,
      blockBrowserTranslate: true,
      fonts: true,
      website: { select: { client: { select: { languagesFeatureEnabled: true } } } },
    },
  });
  const languages = config?.website.client.languagesFeatureEnabled ? config.languages : [];
  const main = config?.mainLanguage;
  return {
    main,
    languages,
    first: main ? defaultLanguageOf(main, languages, config.defaultLanguage) : undefined,
    translateMenu: config?.translateMenu ?? true,
    translateFooter: config?.translateFooter ?? true,
    blockBrowserTranslate: config?.blockBrowserTranslate ?? true,
    fonts: languageFontSettingsOf(config?.fonts),
  };
}

/** URL prefixes of every language a live site is shown in: "" for the default language, then "/hi" and so on. */
export async function liveLanguagePrefixes(websiteId: string): Promise<string[]> {
  const { main, languages, first } = await liveLanguages(websiteId);
  if (!main || !languages.length) return [""];
  return ["", ...[main, ...languages].filter((code) => code !== first).map((code) => `/${code}`)];
}

/**
 * Splits a language prefix off the requested path (`/hi/about` → Hindi, `/about`) when the site has
 * that language, and translates the snapshot. Sites without extra languages are returned unchanged.
 */
export async function resolveLiveLanguage(websiteId: string, path: string, snapshot: PublishSnapshot): Promise<LiveLanguage> {
  const site = await liveLanguages(websiteId);
  const main = site.main ?? snapshot.site?.language ?? "en";
  const languages = site.languages;
  if (!languages.length) {
    return {
      code: main,
      prefix: "",
      translated: false,
      noBrowserTranslate: false,
      translate: (text) => text,
      slug: path,
      snapshot,
      headTags: () => "",
      switcher: () => "",
    };
  }

  const all = [main, ...languages];
  const opening = site.first ?? main;
  // Any language's prefix opens that language; "/ml/about" while Malayalam is the default still works.
  const [, segment = "", ...rest] = path.split("/");
  const prefixed = all.includes(segment);
  const code = prefixed ? segment : opening;
  const prefix = code === opening ? "" : `/${code}`;
  const slug = prefixed ? `/${rest.join("/")}`.replace(/\/+$/, "") || "/" : path;

  let translated = snapshot;
  let translations = new Map<string, string>();
  const styled: StyledText[] = [];
  if (code !== main) {
    const rows = await prisma.siteTranslation.findMany({
      where: { websiteId, language: code },
      select: { source: true, text: true, style: true },
    });
    translations = new Map(rows.map((row) => [row.source, row.text]));
    for (const row of rows) {
      const style = textStyleOf(row.style);
      if (style) styled.push({ text: row.text, style });
    }
    translated = applyTranslations(snapshot, translations, { translateMenu: site.translateMenu, translateFooter: site.translateFooter });
  }

  // Translated pages get fonts with their letters; the written-in language only when the owner chose some.
  const fontTags = code !== main || site.fonts[code] ? await languageFontTags(code, site.fonts[code], styled) : "";
  const prefixOf = (language: string) => (language === opening ? "" : `/${language}`);
  return {
    code,
    prefix,
    translated: code !== main,
    noBrowserTranslate: site.blockBrowserTranslate,
    translate: (text) => translations.get(text.trim()) ?? text,
    slug,
    snapshot: translated,
    headTags: (origin, pagePath) =>
      [
        // Chrome reads the meta tag; Edge and others the translate="no" on <html> (see the engine).
        ...(site.blockBrowserTranslate ? ['<meta name="google" content="notranslate" />'] : []),
        ...all.map(
          (language) =>
            `<link rel="alternate" hreflang="${language}" href="${escapeHtml(`${origin}${pathIn(prefixOf(language), pagePath)}`)}" />`,
        ),
        `<link rel="alternate" hreflang="x-default" href="${escapeHtml(`${origin}${pathIn("", pagePath)}`)}" />`,
        ...(fontTags ? [fontTags] : []),
      ].join("\n    "),
    switcher: (basePath, pagePath) =>
      languageSwitcher(
        all,
        code,
        (language) => `${basePath}${pathIn(prefixOf(language), pagePath)}` || "/",
        snapshot.header?.languageButton,
      ),
  };
}
