import { prisma } from "../../../config/prisma.js";
import { applyTranslations } from "../../site-languages/services/translatable-text.js";
import type { PublishSnapshot } from "../types/website.types.js";
import { languageSwitcher } from "./live-language-switcher.js";

/** The language a live page is shown in, and how to reach the same page in the site's other languages. */
export type LiveLanguage = {
  /** html lang, e.g. "hi". */
  code: string;
  /** URL prefix of this language: "" for the main language, "/hi" otherwise. */
  prefix: string;
  /** The page path without the language prefix. */
  slug: string;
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

/** "/about" in a language: "/hi/about"; the home page is "/hi", or "" for the main language (like the canonical URL). */
function pathIn(prefix: string, pagePath: string): string {
  return pagePath === "/" ? prefix : `${prefix}${pagePath}`;
}

/** URL prefixes of every language a live site is shown in: "" for the main language, then "/hi" and so on. */
export async function liveLanguagePrefixes(websiteId: string): Promise<string[]> {
  const config = await prisma.siteLanguageConfig.findUnique({
    where: { websiteId },
    select: { languages: true, website: { select: { client: { select: { languagesFeatureEnabled: true } } } } },
  });
  const languages = config?.website.client.languagesFeatureEnabled ? config.languages : [];
  return ["", ...languages.map((code) => `/${code}`)];
}

/**
 * Splits a language prefix off the requested path (`/hi/about` → Hindi, `/about`) when the site has
 * that language, and translates the snapshot. Sites without extra languages are returned unchanged.
 */
export async function resolveLiveLanguage(websiteId: string, path: string, snapshot: PublishSnapshot): Promise<LiveLanguage> {
  const config = await prisma.siteLanguageConfig.findUnique({
    where: { websiteId },
    select: { mainLanguage: true, languages: true, website: { select: { client: { select: { languagesFeatureEnabled: true } } } } },
  });
  const languages = config?.website.client.languagesFeatureEnabled ? config.languages : [];
  const main = config?.mainLanguage ?? snapshot.site?.language ?? "en";
  if (!languages.length) {
    return { code: main, prefix: "", slug: path, snapshot, headTags: () => "", switcher: () => "" };
  }

  const [, first = "", ...rest] = path.split("/");
  const code = languages.includes(first) ? first : main;
  const prefix = code === main ? "" : `/${code}`;
  const slug = prefix ? `/${rest.join("/")}`.replace(/\/+$/, "") || "/" : path;

  let translated = snapshot;
  if (prefix) {
    const rows = await prisma.siteTranslation.findMany({ where: { websiteId, language: code }, select: { source: true, text: true } });
    translated = applyTranslations(snapshot, new Map(rows.map((row) => [row.source, row.text])));
  }

  const all = [main, ...languages];
  const prefixOf = (language: string) => (language === main ? "" : `/${language}`);
  return {
    code,
    prefix,
    slug,
    snapshot: translated,
    headTags: (origin, pagePath) =>
      [
        ...all.map(
          (language) =>
            `<link rel="alternate" hreflang="${language}" href="${escapeHtml(`${origin}${pathIn(prefixOf(language), pagePath)}`)}" />`,
        ),
        `<link rel="alternate" hreflang="x-default" href="${escapeHtml(`${origin}${pathIn("", pagePath)}`)}" />`,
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
