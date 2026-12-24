/**
 * Which strings inside site-kit section data are visitor-facing text, shared by the chatbot's
 * knowledge builder and the website translator.
 */

/** Keys whose values are never visitor-facing text: links, media, styling and layout settings. */
export const NON_TEXT_KEY =
  /(^id$|Id$|url|href|src|image|img|icon|color|colour|^bg|background|style|variant|layout|align|size|width|height|class|anchor|target|video|embed|^lat|^lng|font|animation|theme|mode|design|settings|logo|avatar|slug|^type$|display|position|columns|ratio|overlay|opacity|radius|shadow|spacing|padding|margin|categoryGroup)/i;

const NOT_TEXT = /^(https?:|\/|#|mailto:|tel:|data:|rgba?\(|var\()/i;
/** Lowercase single tokens ("grid-3", "left", "primary") are setting values, not text. */
const ENUM_LIKE = /^[a-z0-9_-]+$/;

/** True for a string a visitor reads: has letters, isn't a link, colour or setting value. */
export function isVisibleText(value: string): boolean {
  const text = value.trim();
  return text.length >= 2 && /\p{L}/u.test(text) && !NOT_TEXT.test(text) && !ENUM_LIKE.test(text);
}
