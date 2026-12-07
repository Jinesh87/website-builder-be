import { createHash } from "node:crypto";
import { toPlainText } from "../../../common/utils/rich-text.js";
import type { PublishSnapshot } from "../../websites/types/website.types.js";
import type { ChatbotFaq } from "../chatbot.types.js";

export type KnowledgeSource = "BUSINESS" | "PAGE" | "NOTES" | "FAQ";

export type KnowledgePiece = {
  source: KnowledgeSource;
  title: string;
  url: string | null;
  content: string;
  contentHash: string;
};

export type BusinessDetails = {
  name: string;
  description: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  siteUrl: string;
};

/** Target size of one piece; long pages are split with an overlap so a fact isn't cut in half. */
const CHUNK_CHARS = 1200;
const CHUNK_OVERLAP = 200;
/** Text taken from one page at most; imported pages can be huge. */
const PAGE_CHARS = 20_000;
/** Pieces per website at most, which keeps the in-memory search fast and the embedding cost small. */
export const MAX_PIECES = 400;

/** Keys whose values are never visitor-facing text: links, media, styling and layout settings. */
const SKIP_KEY = /(^id$|Id$|url|href|src|image|img|icon|color|colour|^bg|background|style|variant|layout|align|size|width|height|class|anchor|target|video|embed|^lat|^lng|font|animation|theme|mode|design|settings|logo|avatar|slug|^type$|display|position|columns|ratio|overlay|opacity|radius|shadow|spacing|padding|margin)/i;
const NOT_TEXT = /^(https?:|\/|#|mailto:|tel:|data:|rgba?\(|var\()/i;
const ENUM_LIKE = /^[a-z0-9_-]+$/;

function cleanText(value: string): string {
  const plain = /<[a-z!/]/i.test(value)
    ? value
        .replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, " ")
        .replace(/<br\s*\/?>|<\/(p|div|li|h[1-6]|tr|section)>/gi, "\n")
        .replace(/<[^>]+>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
    : toPlainText(value, "\n");
  return plain
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
}

/** Every visitor-facing string inside a section's data, in document order. */
export function collectText(value: unknown, into: string[] = []): string[] {
  if (typeof value === "string") {
    const text = value.trim();
    // Lowercase single tokens ("grid-3", "left", "primary") are setting values, not text.
    if (text.length >= 2 && /\p{L}/u.test(text) && !NOT_TEXT.test(text) && !ENUM_LIKE.test(text)) {
      const cleaned = cleanText(text);
      if (cleaned) into.push(cleaned);
    }
    return into;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectText(item, into);
    return into;
  }
  if (value && typeof value === "object") {
    for (const [childKey, child] of Object.entries(value)) {
      if (SKIP_KEY.test(childKey)) continue;
      collectText(child, into);
    }
  }
  return into;
}

function unique(lines: string[]): string[] {
  const seen = new Set<string>();
  return lines.filter((line) => {
    const key = line.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Splits text into pieces of about CHUNK_CHARS, breaking at line or sentence ends where possible. */
export function chunkText(text: string, size = CHUNK_CHARS, overlap = CHUNK_OVERLAP): string[] {
  const clean = text.trim();
  if (clean.length <= size) return clean ? [clean] : [];
  const chunks: string[] = [];
  let start = 0;
  while (start < clean.length) {
    let end = Math.min(start + size, clean.length);
    if (end < clean.length) {
      const window = clean.slice(start, end);
      const breakAt = Math.max(window.lastIndexOf("\n"), window.lastIndexOf(". "));
      if (breakAt > size * 0.5) end = start + breakAt + 1;
    }
    chunks.push(clean.slice(start, end).trim());
    if (end >= clean.length) break;
    start = Math.max(end - overlap, start + 1);
  }
  return chunks.filter(Boolean);
}

export function hashPiece(source: string, title: string, content: string): string {
  return createHash("sha256").update(`${source}\n${title}\n${content}`).digest("hex");
}

function piece(source: KnowledgeSource, title: string, url: string | null, content: string): KnowledgePiece {
  return { source, title: title.slice(0, 200), url: url?.slice(0, 300) ?? null, content, contentHash: hashPiece(source, title, content) };
}

/** The business card the bot always has: name, contact details and the list of pages. */
export function businessPiece(details: BusinessDetails, pages: { name: string; slug: string }[]): KnowledgePiece {
  const lines = [
    `Business name: ${details.name}`,
    details.description ? `About: ${details.description}` : "",
    details.email ? `Email: ${details.email}` : "",
    details.phone ? `Phone: ${details.phone}` : "",
    details.address ? `Address: ${details.address}` : "",
    `Website: ${details.siteUrl}`,
    pages.length ? `Pages on the website: ${pages.map((page) => `${page.name} (${page.slug})`).join(", ")}` : "",
  ].filter(Boolean);
  return piece("BUSINESS", "Business details", null, lines.join("\n"));
}

/** Pieces from the published pages, plus the footer (which usually holds contact details and hours). */
export function snapshotPieces(snapshot: PublishSnapshot | null): KnowledgePiece[] {
  if (!snapshot) return [];
  const pieces: KnowledgePiece[] = [];
  for (const page of snapshot.pages) {
    const lines: string[] = [];
    if (page.seoDescription) lines.push(cleanText(page.seoDescription));
    for (const section of page.sections) {
      if (section.hidden) continue;
      collectText(section.data, lines);
    }
    const text = unique(lines).join("\n").slice(0, PAGE_CHARS);
    for (const chunk of chunkText(text)) {
      pieces.push(piece("PAGE", page.name, page.slug, `Page "${page.name}" (${page.slug}):\n${chunk}`));
    }
  }
  const footer = unique(collectText({ ...snapshot.footer, imported: undefined, importedHidden: undefined })).join("\n");
  for (const chunk of chunkText(footer)) pieces.push(piece("PAGE", "Footer", null, `Website footer:\n${chunk}`));
  return pieces;
}

export function notesPieces(notes: string): KnowledgePiece[] {
  return chunkText(notes).map((chunk) => piece("NOTES", "Notes from the owner", null, chunk));
}

export function faqPieces(faqs: ChatbotFaq[]): KnowledgePiece[] {
  return faqs
    .filter((faq) => faq.question.trim() && faq.answer.trim())
    .map((faq) => piece("FAQ", "FAQ", null, `Q: ${faq.question.trim()}\nA: ${faq.answer.trim()}`));
}
