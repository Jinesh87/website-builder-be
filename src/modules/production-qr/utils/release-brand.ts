/**
 * The website's look on SketchUp QR pages (installer page, labels): its name, logo and main colour, so each client's
 * pages look like their own brand. Pure.
 */
export type ReleaseBrand = {
  business: string;
  logoUrl: string | null;
  /** The website's main colour, e.g. "#0f7b6c". */
  color: string;
  /** Text on that colour: white on dark colours, near-black on light ones. */
  onColor: string;
  /** The colour for text on white: the main colour, darkened when it is too light to read (e.g. yellow). */
  textColor: string;
};

const FALLBACK = "#1f2937";

/** "#abc" or "#aabbcc" (alpha dropped) → "#aabbcc"; anything else → null. */
export function hexColor(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})(?:[0-9a-f]{2})?$/i.exec(value.trim());
  if (!match) return null;
  const hex = match[1]!.length === 3 ? [...match[1]!].map((c) => c + c).join("") : match[1]!;
  return `#${hex.toLowerCase()}`;
}

/** WCAG relative luminance of "#aabbcc". */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

/** Mixes "#aabbcc" towards black by `amount` (0–1). */
function darken(hex: string, amount: number): string {
  return `#${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - amount)).toString(16).padStart(2, "0")).join("")}`;
}

/** Contrast of "#aabbcc" against white. */
const onWhite = (hex: string) => 1.05 / (luminance(hex) + 0.05);

export function releaseBrand(site: { name: string; businessName?: string | null; theme: unknown; logoUrl: string | null }): ReleaseBrand {
  const theme = (site.theme ?? {}) as { colors?: { primary?: unknown } };
  const color = hexColor(theme.colors?.primary) ?? FALLBACK;
  return {
    business: site.businessName?.trim() || site.name,
    logoUrl: site.logoUrl,
    color,
    // White text needs a dark enough colour (contrast about 3:1 or better for bold header text).
    onColor: luminance(color) > 0.3 ? "#111827" : "#ffffff",
    textColor: readableOnWhite(color),
  };
}

/** The colour itself when it reads well on white (4.5:1), else darkened step by step until it does. */
function readableOnWhite(color: string): string {
  let text = color;
  for (let amount = 0.1; onWhite(text) < 4.5 && amount <= 0.9; amount += 0.1) text = darken(color, amount);
  return text;
}
