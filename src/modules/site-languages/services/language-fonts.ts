/**
 * Fonts a translated page can use for its language's letters. The site's design fonts usually cover
 * English letters only, so without these the browser picks whatever font the device has for, say,
 * Malayalam. The owner picks a heading and a text font per language on the Languages page.
 */

/** One Google font with the letters of a script. */
export type LanguageFontOption = {
  family: string;
  /** What it looks like, shown beside the name. */
  style: "Serif" | "Sans" | "Rounded" | "Handwritten" | "Display";
  /** Weights Google Fonts has for this family. */
  weights: number[];
};

export type LanguageScript = {
  /** Google Fonts subset name, as in its CSS comments (`/* malayalam *\/`). */
  subset: string;
  /** A short line shown in the font previews. */
  sample: string;
  fonts: LanguageFontOption[];
  /** The font used until the owner picks one. */
  family: string;
};

const range = (from: number, to: number) => Array.from({ length: (to - from) / 100 + 1 }, (_, i) => from + i * 100);
const ALL = range(100, 900);

const DEVANAGARI: LanguageScript = {
  subset: "devanagari",
  sample: "नमस्ते, आपका स्वागत है",
  fonts: [
    { family: "Noto Serif Devanagari", style: "Serif", weights: ALL },
    { family: "Noto Sans Devanagari", style: "Sans", weights: ALL },
    { family: "Tiro Devanagari Hindi", style: "Serif", weights: [400] },
    { family: "Mukta", style: "Sans", weights: range(200, 800) },
    { family: "Hind", style: "Sans", weights: range(300, 700) },
    { family: "Poppins", style: "Sans", weights: ALL },
    { family: "Baloo 2", style: "Rounded", weights: range(400, 800) },
    { family: "Kalam", style: "Handwritten", weights: [300, 400, 700] },
    { family: "Yatra One", style: "Display", weights: [400] },
  ],
  family: "Noto Sans Devanagari",
};

/** Scripts by language code; languages written in English letters have none. */
export const LANGUAGE_SCRIPTS: Record<string, LanguageScript> = {
  hi: DEVANAGARI,
  mr: DEVANAGARI,
  ml: {
    subset: "malayalam",
    sample: "സ്വാഗതം, ഞങ്ങളെ കുറിച്ച്",
    fonts: [
      { family: "Noto Serif Malayalam", style: "Serif", weights: ALL },
      { family: "Noto Sans Malayalam", style: "Sans", weights: ALL },
      { family: "Anek Malayalam", style: "Sans", weights: range(100, 800) },
      { family: "Manjari", style: "Rounded", weights: [100, 400, 700] },
      { family: "Gayathri", style: "Sans", weights: [100, 400, 700] },
      { family: "Baloo Chettan 2", style: "Rounded", weights: range(400, 800) },
      { family: "Chilanka", style: "Handwritten", weights: [400] },
    ],
    family: "Noto Sans Malayalam",
  },
  ta: {
    subset: "tamil",
    sample: "வணக்கம், வரவேற்கிறோம்",
    fonts: [
      { family: "Noto Serif Tamil", style: "Serif", weights: ALL },
      { family: "Noto Sans Tamil", style: "Sans", weights: ALL },
      { family: "Mukta Malar", style: "Sans", weights: range(200, 800) },
      { family: "Hind Madurai", style: "Sans", weights: range(300, 700) },
      { family: "Catamaran", style: "Sans", weights: ALL },
      { family: "Baloo Thambi 2", style: "Rounded", weights: range(400, 800) },
      { family: "Pavanam", style: "Sans", weights: [400] },
    ],
    family: "Noto Sans Tamil",
  },
  te: {
    subset: "telugu",
    sample: "నమస్కారం, స్వాగతం",
    fonts: [
      { family: "Noto Serif Telugu", style: "Serif", weights: ALL },
      { family: "Noto Sans Telugu", style: "Sans", weights: ALL },
      { family: "Anek Telugu", style: "Sans", weights: range(100, 800) },
      { family: "Hind Guntur", style: "Sans", weights: range(300, 700) },
      { family: "Mandali", style: "Sans", weights: [400] },
      { family: "Baloo Tammudu 2", style: "Rounded", weights: range(400, 800) },
      { family: "Ramaraja", style: "Display", weights: [400] },
    ],
    family: "Noto Sans Telugu",
  },
  kn: {
    subset: "kannada",
    sample: "ನಮಸ್ಕಾರ, ಸ್ವಾಗತ",
    fonts: [
      { family: "Noto Serif Kannada", style: "Serif", weights: ALL },
      { family: "Noto Sans Kannada", style: "Sans", weights: ALL },
      { family: "Anek Kannada", style: "Sans", weights: range(100, 800) },
      { family: "Tiro Kannada", style: "Serif", weights: [400] },
      { family: "Baloo Tamma 2", style: "Rounded", weights: range(400, 800) },
    ],
    family: "Noto Sans Kannada",
  },
  bn: {
    subset: "bengali",
    sample: "নমস্কার, স্বাগতম",
    fonts: [
      { family: "Noto Serif Bengali", style: "Serif", weights: ALL },
      { family: "Noto Sans Bengali", style: "Sans", weights: ALL },
      { family: "Anek Bangla", style: "Sans", weights: range(100, 800) },
      { family: "Hind Siliguri", style: "Sans", weights: range(300, 700) },
      { family: "Tiro Bangla", style: "Serif", weights: [400] },
      { family: "Baloo Da 2", style: "Rounded", weights: range(400, 800) },
      { family: "Atma", style: "Handwritten", weights: range(300, 700) },
      { family: "Galada", style: "Display", weights: [400] },
    ],
    family: "Noto Sans Bengali",
  },
  gu: {
    subset: "gujarati",
    sample: "નમસ્તે, સ્વાગત છે",
    fonts: [
      { family: "Noto Serif Gujarati", style: "Serif", weights: ALL },
      { family: "Noto Sans Gujarati", style: "Sans", weights: ALL },
      { family: "Anek Gujarati", style: "Sans", weights: range(100, 800) },
      { family: "Hind Vadodara", style: "Sans", weights: range(300, 700) },
      { family: "Mukta Vaani", style: "Sans", weights: range(200, 800) },
      { family: "Baloo Bhai 2", style: "Rounded", weights: range(400, 800) },
      { family: "Rasa", style: "Serif", weights: range(300, 700) },
    ],
    family: "Noto Sans Gujarati",
  },
};


/** Kinds of text that get their own size and weight. */
export const TEXT_KINDS = ["heading", "text", "menu", "button"] as const;
export type TextKind = (typeof TEXT_KINDS)[number];

export type TextLook = { size?: number; weight?: number };

/** The owner's choice for one language: one font for every page, and a size and weight per kind of text. */
export type LanguageFontChoice = { family?: string } & Partial<Record<TextKind, TextLook>>;

/** Per language code. */
export type LanguageFontSettings = Record<string, LanguageFontChoice>;

/** Size of a kind of text against the design, in percent. */
export const KIND_SIZE_LIMITS = { min: 70, max: 130 } as const;
/** Size of one text against its kind, in percent. */
export const TEXT_SIZE_LIMITS = { min: 60, max: 140 } as const;

export const DEFAULT_LOOKS: Record<TextKind, { size: number; weight: number }> = {
  heading: { size: 100, weight: 600 },
  text: { size: 100, weight: 400 },
  menu: { size: 100, weight: 500 },
  button: { size: 100, weight: 500 },
};

/** What a page in one language uses; every weight is one the font really has. */
export type ResolvedLanguageFonts = {
  subset: string;
  family: string;
  weights: number[];
  kinds: Record<TextKind, { size: number; weight: number }>;
};

/** The weight nearest to `wanted` that the font has (the lighter one on a tie). */
export function nearestWeight(weights: number[], wanted: number): number {
  return [...weights].sort((a, b) => Math.abs(a - wanted) - Math.abs(b - wanted) || a - b)[0];
}

export function clampSize(value: unknown, limits: { min: number; max: number }, fallback = 100): number {
  return typeof value === "number" && Number.isFinite(value) ? Math.min(limits.max, Math.max(limits.min, Math.round(value))) : fallback;
}

/** The fonts a page in `code` uses: the owner's picks where valid, else the defaults. Null for languages without a script. */
export function resolveLanguageFonts(code: string, choice: LanguageFontChoice | undefined): ResolvedLanguageFonts | null {
  const script = LANGUAGE_SCRIPTS[code];
  if (!script) return null;
  const font =
    script.fonts.find((option) => option.family === choice?.family) ?? script.fonts.find((option) => option.family === script.family)!;
  const kinds = Object.fromEntries(
    TEXT_KINDS.map((kind) => {
      const look = choice?.[kind];
      return [
        kind,
        {
          size: clampSize(look?.size, KIND_SIZE_LIMITS, DEFAULT_LOOKS[kind].size),
          weight: nearestWeight(font.weights, typeof look?.weight === "number" ? look.weight : DEFAULT_LOOKS[kind].weight),
        },
      ];
    }),
  ) as ResolvedLanguageFonts["kinds"];
  return { subset: script.subset, family: font.family, weights: font.weights, kinds };
}

/** Stored settings, keeping only languages with a script and dropping anything malformed. */
export function languageFontSettingsOf(value: unknown): LanguageFontSettings {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: LanguageFontSettings = {};
  for (const [code, raw] of Object.entries(value as Record<string, unknown>)) {
    if (!LANGUAGE_SCRIPTS[code] || !raw || typeof raw !== "object" || Array.isArray(raw)) continue;
    out[code] = raw as LanguageFontChoice;
  }
  return out;
}

/** One text's own look in one language: a size against its kind and a weight; null when it has none. */
export type TextStyle = { size?: number; weight?: number };

export function textStyleOf(value: unknown): TextStyle | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const raw = value as Record<string, unknown>;
  const style: TextStyle = {};
  if (typeof raw.size === "number") style.size = clampSize(raw.size, TEXT_SIZE_LIMITS);
  if (typeof raw.weight === "number" && raw.weight >= 100 && raw.weight <= 900) style.weight = Math.round(raw.weight / 100) * 100;
  return style.size === undefined && style.weight === undefined ? null : style;
}

/** The catalog for the Languages page. */
export function languageFontCatalog() {
  return Object.fromEntries(
    Object.entries(LANGUAGE_SCRIPTS).map(([code, script]) => [code, { sample: script.sample, fonts: script.fonts, family: script.family }]),
  );
}
