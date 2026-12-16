/**
 * SVG image files from HTML imports.
 *
 * An SVG is XML text, so the binary signature check (file-signature.ts) can't recognise it. SVG can also
 * carry scripts, so before it's stored it's cleaned: scripts, event handlers, <foreignObject>, embedded
 * documents and links leaving the file are removed. <style> stays: illustrations rely on it, and CSS can't
 * run code. (Media is also served with `Content-Security-Policy: sandbox`, so this is a second layer.)
 */
import * as cheerio from "cheerio";
import { MediaKind } from "../../../common/constants/media.js";
import type { DetectedFile } from "./file-signature.js";

/** Removed with everything inside them. */
const DROP_TAGS = ["script", "foreignObject", "iframe", "embed", "object", "audio", "video", "handler", "listener"];
/** Attributes that may hold a link; only in-file references (#id) and embedded images are kept. */
const LINK_ATTRS = ["href", "xlink:href", "src"];
const SAFE_LINK = /^(#|data:image\/(?:png|jpe?g|gif|webp|avif);)/i;
export const MAX_SVG_BYTES = 2 * 1024 * 1024;

/** True for text that is an SVG document (optionally after an XML declaration, comments or a doctype). */
export function looksLikeSvg(buffer: Buffer): boolean {
  if (buffer.length > MAX_SVG_BYTES) return false;
  const head = buffer.subarray(0, 4096).toString("utf8").replace(/^﻿/, "");
  return /^\s*(<\?xml[^>]*\?>\s*)?(<!--[\s\S]*?-->\s*)*(<!DOCTYPE[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*<svg[\s>]/i.test(head);
}

function lengthOf(value: string | undefined): number | undefined {
  const match = value?.trim().match(/^(\d+(?:\.\d+)?)(px)?$/);
  return match ? Math.round(Number(match[1])) : undefined;
}

/** Width and height from the attributes, else from the viewBox. */
function svgSize(root: cheerio.Cheerio<never>): { width?: number; height?: number } {
  const width = lengthOf(root.attr("width"));
  const height = lengthOf(root.attr("height"));
  if (width && height) return { width, height };
  const box = root.attr("viewBox")?.trim().split(/[\s,]+/).map(Number);
  if (box?.length === 4 && box[2]! > 0 && box[3]! > 0) return { width: Math.round(box[2]!), height: Math.round(box[3]!) };
  return {};
}

/** The cleaned file and its media type; null when it isn't a usable SVG. */
export function sanitizeSvg(buffer: Buffer): { buffer: Buffer; detected: DetectedFile } | null {
  if (!looksLikeSvg(buffer)) return null;
  const text = buffer.toString("utf8").replace(/^﻿/, "").replace(/<!DOCTYPE[\s\S]*?>/gi, "").replace(/<\?xml-stylesheet[\s\S]*?\?>/gi, "");
  const $ = cheerio.load(text, { xml: { xmlMode: true, decodeEntities: false } });
  const root = $("svg").first();
  if (!root.length) return null;

  $(DROP_TAGS.join(",")).remove();
  $("*").each((_, element) => {
    const node = $(element);
    for (const name of Object.keys((element as { attribs?: Record<string, string> }).attribs ?? {})) {
      const value = node.attr(name) ?? "";
      const lower = name.toLowerCase();
      if (lower.startsWith("on")) node.removeAttr(name);
      else if (LINK_ATTRS.includes(lower) && !SAFE_LINK.test(value.trim())) node.removeAttr(name);
      else if (/^\s*(javascript|vbscript|data:text\/html)/i.test(value)) node.removeAttr(name);
      else if (lower === "style" && /url\(\s*['"]?\s*(?!#|data:image\/)/i.test(value)) node.removeAttr(name);
    }
  });
  // CSS can't run code, but @import and external url() would fetch other files.
  $("style").each((_, element) => {
    const node = $(element);
    node.text(node.text().replace(/@import[^;]*;?/gi, "").replace(/url\(\s*['"]?\s*(?!#|data:image\/)[^)]*\)/gi, "none"));
  });

  const cleaned = Buffer.from($.xml(), "utf8");
  return { buffer: cleaned, detected: { kind: MediaKind.IMAGE, mimeType: "image/svg+xml", extension: "svg", ...svgSize(root as never) } };
}
