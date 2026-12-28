/** Languages a website can be shown in. `code` is the URL prefix (`/hi/about`) and the html lang. */
export const SITE_LANGUAGES = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ" },
  { code: "mr", name: "Marathi", nativeName: "मराठी" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી" },
] as const;

export type SiteLanguageCode = (typeof SITE_LANGUAGES)[number]["code"];

export const SITE_LANGUAGE_CODES: readonly string[] = SITE_LANGUAGES.map((language) => language.code);

export function siteLanguage(code: string) {
  return SITE_LANGUAGES.find((language) => language.code === code);
}

/** The language a site opens in: the chosen one while the site still has it, else the main language. */
export function defaultLanguageOf(main: string, languages: readonly string[], chosen: string | null | undefined): string {
  return chosen && languages.includes(chosen) ? chosen : main;
}

/** Extra languages one website may have. */
export const MAX_EXTRA_LANGUAGES = 5;

import type { LanguageFontSettings, LanguageFontOption, TextStyle } from "./services/language-fonts.js";

export type TranslationStatus = "IDLE" | "RUNNING" | "READY" | "FAILED";

export type SiteLanguageSettings = {
  mainLanguage: string;
  languages: string[];
  /** Language visitors see first, at the plain address: mainLanguage or one of `languages`. */
  defaultLanguage: string;
  /** Translate new or changed text by itself after every publish. */
  autoTranslate: boolean;
  /** Which pages "Translate now" and publishing translate: every page, or only `translatePages`. */
  translateAll: boolean;
  /** Page ids, plus "header-footer". */
  translatePages: string[];
  /** Translate the header's menu links; off keeps them in the written-in language everywhere. */
  translateMenu: boolean;
  /** Translate the site footer; off keeps it in the written-in language everywhere. */
  translateFooter: boolean;
  /** Ask browsers not to offer their own translation popup; the site has its language button. */
  blockBrowserTranslate: boolean;
  /** Translate shop products (names, descriptions, categories, option values) on translated pages. */
  translateProducts: boolean;
  /** Per language: the fonts and sizes its letters are shown in (missing = the script's defaults). */
  fonts: LanguageFontSettings;
};

/** Fonts the Languages page offers, per language code with its own letters. */
export type LanguageFontCatalog = Record<
  string,
  { sample: string; fonts: LanguageFontOption[]; family: string }
>;

/** A page (or the header and footer) whose text can be translated. */
export type TranslatablePage = { key: string; name: string };

/** How much of one page has a translation in one language. */
export type PageProgress = { key: string; translated: number; total: number };

/** What the dashboard's Languages tab shows. */
export type SiteLanguagesOverview = {
  settings: SiteLanguageSettings;
  published: boolean;
  status: TranslationStatus;
  error: string | null;
  syncedAt: string | null;
  /** Per extra language: how much of the live site's text has a translation. */
  progress: { code: string; translated: number; total: number; pages: PageProgress[] }[];
  /** The live site's pages in order, then the header and footer. */
  pages: TranslatablePage[];
  fontCatalog: LanguageFontCatalog;
};

export type SiteTranslationRow = {
  hash: string;
  source: string;
  /** "" = not translated yet. */
  text: string;
  manual: boolean;
  /** The owner's own size and weight for this text on this language's pages. */
  style: TextStyle | null;
  /** Keys of the pages the text appears on (see TranslatablePage). */
  pages: string[];
};
