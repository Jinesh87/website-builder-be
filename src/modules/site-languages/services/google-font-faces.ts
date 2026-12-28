import { logger } from "../../../config/logger.js";

/** The file of one Google font that holds a script's letters, and which letters those are. */
export type ScriptFontFace = { src: string; unicodeRange: string };

// Google serves woff2 split by script only to current browsers.
const USER_AGENT = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const TIMEOUT_MS = 4000;
const KEEP_MS = 24 * 60 * 60 * 1000;
const RETRY_MS = 5 * 60 * 1000;

const cache = new Map<string, { until: number; face: Promise<ScriptFontFace | null> }>();

/** The `/* subset *\/` block of Google's CSS for one family and weight. */
export function scriptFaceFromCss(css: string, subset: string): ScriptFontFace | null {
  const start = css.indexOf(`/* ${subset} */`);
  if (start < 0) return null;
  const block = css.slice(start, css.indexOf("}", start));
  const src = block.match(/src:\s*(url\(https:\/\/fonts\.gstatic\.com\/[^)\s]+\)\s*format\('woff2'\))/)?.[1];
  const unicodeRange = block.match(/unicode-range:\s*([^;]+);/)?.[1];
  if (!src || !unicodeRange) return null;
  // The rupee sign stays with the design's font, like the digits beside it.
  const ranges = unicodeRange
    .split(",")
    .map((part) => part.trim())
    .filter((part) => /^U\+[0-9A-F?-]+$/i.test(part) && part.toUpperCase() !== "U+20B9");
  return ranges.length ? { src, unicodeRange: ranges.join(", ") } : null;
}

async function fetchFace(family: string, weight: number, subset: string): Promise<ScriptFontFace | null> {
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&display=swap`;
  try {
    const response = await fetch(url, { headers: { "user-agent": USER_AGENT }, signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) throw new Error(`Google Fonts answered ${response.status}`);
    return scriptFaceFromCss(await response.text(), subset);
  } catch (error) {
    logger.warn({ err: error, family, weight, subset }, "Language font unavailable; the page uses the device's font");
    return null;
  }
}

/** The face for a family, weight and script, kept for a day (a failed lookup is retried after a few minutes). */
export function scriptFontFace(family: string, weight: number, subset: string): Promise<ScriptFontFace | null> {
  const key = `${family}|${weight}|${subset}`;
  const hit = cache.get(key);
  if (hit && hit.until > Date.now()) return hit.face;
  const face = fetchFace(family, weight, subset);
  cache.set(key, { until: Date.now() + KEEP_MS, face });
  void face.then((found) => {
    if (!found) cache.set(key, { until: Date.now() + RETRY_MS, face });
  });
  return face;
}
