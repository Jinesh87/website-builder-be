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

/** Extra languages one website may have. */
export const MAX_EXTRA_LANGUAGES = 5;

export type TranslationStatus = "IDLE" | "RUNNING" | "READY" | "FAILED";

export type SiteLanguageSettings = { mainLanguage: string; languages: string[] };

/** What the dashboard's Languages tab shows. */
export type SiteLanguagesOverview = {
  settings: SiteLanguageSettings;
  published: boolean;
  status: TranslationStatus;
  error: string | null;
  syncedAt: string | null;
  /** Per extra language: how much of the live site's text has a translation. */
  progress: { code: string; translated: number; total: number }[];
};

export type SiteTranslationRow = {
  hash: string;
  source: string;
  /** "" = not translated yet. */
  text: string;
  manual: boolean;
};
