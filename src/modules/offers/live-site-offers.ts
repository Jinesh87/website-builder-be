/**
 * Offer banners and popups for the live page. Every offer that hasn't ended goes into the HTML with its
 * start and end time; a small script shows each one only inside its window. Pages are cached for up to a day,
 * so the browser (not the cache) decides when an offer appears and when it goes away.
 */
import { prisma } from "../../config/prisma.js";
import { OFFERS_CSS } from "./live-site-offers-assets.js";
import { OFFERS_SCRIPT } from "./live-site-offers-script.js";
import { designAttrs, readOfferDesign, type OfferDesign } from "./offer-design.js";

/** Offers that start within this window are put on the page (the page cache lives for at most a day). */
const LOOKAHEAD_MS = 48 * 60 * 60 * 1000;
const MAX_ON_PAGE = 20;

export type OfferColors = { primary: string };

export type LiveOffer = {
  id: string;
  title: string;
  message: string | null;
  display: string;
  buttonLabel: string | null;
  buttonLink: string | null;
  discountPercent: number | null;
  imageUrl: string | null;
  design?: unknown;
  startsAt: Date;
  endsAt: Date;
};

function esc(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

/** Theme colours go into CSS; anything that isn't a plain colour falls back to the default. */
function safeColor(value: string, fallback: string): string {
  return /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%deg]+\))$/i.test(value.trim()) ? value.trim() : fallback;
}

/** "20% off" tag for an offer that discounts products (the shop applies the price itself). */
function discountTag(percent: number | null): string {
  return percent && percent > 0 ? `<span class="wbo-tag">${Math.round(percent)}% off</span>` : "";
}

function link(offer: LiveOffer, className: string): string {
  if (!offer.buttonLabel || !offer.buttonLink) return "";
  const external = /^https?:\/\//i.test(offer.buttonLink);
  return `<a class="${className}" href="${esc(offer.buttonLink)}"${external ? ' target="_blank" rel="noopener"' : ""}>${esc(offer.buttonLabel)}</a>`;
}

const SAMPLE_LEFT = "2d 04:30:00";
const countdown = (design: OfferDesign) => (design.countdown ? `<span class="wbo-left">Ends in <span data-wbo-left>${SAMPLE_LEFT}</span></span>` : "");
const image = (offer: LiveOffer, className: string) => (offer.imageUrl ? `<img class="${className}" src="${esc(offer.imageUrl)}" alt="" />` : "");
const CLOSE = '<button type="button" class="wbo-x" data-wbo-close aria-label="Close offer">&times;</button>';

/** Attributes of the outer element; hidden until the script finds the offer live. */
function attrs(offer: LiveOffer, design: OfferDesign, classes: string, shown: boolean): string {
  const { className, style } = designAttrs(design);
  const kind = offer.display === "popup" ? "popup" : "bar";
  return `class="wbo-item ${classes} ${className}" style="${style}" data-wbo data-wbo-id="${esc(offer.id)}" data-kind="${kind}" data-place="${kind === "bar" ? design.position : ""}" data-start="${offer.startsAt.getTime()}" data-end="${offer.endsAt.getTime()}"${shown ? "" : " hidden"}`;
}

function bar(offer: LiveOffer, design: OfferDesign, shown: boolean): string {
  const place = { bottom: "wbo-bar", corner: "wbo-bar wbo-corner", top: "wbo-top" }[design.position];
  return `<aside ${attrs(offer, design, place, shown)} aria-label="Offer"><div class="wbo-strip wbo-face">
  ${image(offer, "wbo-thumb")}
  <div class="wbo-text"><strong>${esc(offer.title)}</strong>${offer.message ? `<span>${esc(offer.message)}</span>` : ""}</div>
  <div class="wbo-actions">${discountTag(offer.discountPercent)}${countdown(design)}${link(offer, "wbo-btn")}</div>
  ${CLOSE}
</div></aside>`;
}

function popup(offer: LiveOffer, design: OfferDesign, shown: boolean): string {
  const titleId = `wbo-t-${esc(offer.id)}`;
  const layout = offer.imageUrl && design.imagePlace !== "top" ? ` wbo-${design.imagePlace}` : "";
  return `<div ${attrs(offer, design, "wbo-pop", shown)} role="dialog" aria-modal="true" aria-labelledby="${titleId}">
  <div class="wbo-card wbo-face${layout}">
    ${image(offer, "wbo-img")}
    <div class="wbo-body">
      <h2 id="${titleId}">${esc(offer.title)}</h2>
      ${offer.message ? `<p>${esc(offer.message)}</p>` : ""}
      ${discountTag(offer.discountPercent)}
      ${countdown(design)}
      ${link(offer, "wbo-btn")}
    </div>
    ${CLOSE}
  </div>
</div>`;
}

function markup(offer: LiveOffer, shown = false): string {
  const design = readOfferDesign(offer.design, offer.display);
  return offer.display === "popup" ? popup(offer, design, shown) : bar(offer, design, shown);
}

const root = (primary: string, inside: string) => `<div class="wbo-root" style="--wbo-primary:${safeColor(primary, "#2563eb")}">
<style>${OFFERS_CSS}</style>
${inside}
</div>`;

/** Markup for offers whose window ends in the future, or "" when the website has none. */
export function offerTagsFor(offers: LiveOffer[], colors: OfferColors): string {
  if (offers.length === 0) return "";
  return root(colors.primary, `${offers.map((offer) => markup(offer)).join("\n")}\n<script>${OFFERS_SCRIPT}</script>`);
}

/** The offer on an empty sample page, for the admin form (shown in a sandboxed frame, so no script). */
export function offerPreviewPage(offer: LiveOffer, colors: OfferColors): string {
  const line = (width: number) => `<div style="height:12px;width:${width}%;margin:14px 0;border-radius:6px;background:#e2e8f0"></div>`;
  const sample = `<div class="wb-site"><div style="height:52px;border-bottom:1px solid #e2e8f0"></div><div style="padding:18px 6%">${line(40)}${line(70)}${line(62)}</div></div>`;
  const tags = root(colors.primary, markup(offer, true));
  const top = offer.display !== "popup" && readOfferDesign(offer.design, offer.display).position === "top";
  return `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width" /><style>body{margin:0;overflow:hidden;background:#f8fafc}*{animation:none!important}</style></head><body>${top ? tags + sample : sample + tags}</body></html>`;
}

/** Read at render time, so saving an offer only needs a cache purge (no republish). */
export async function offerBodyTags(websiteId: string, colors: OfferColors, now = new Date()): Promise<string> {
  const offers = await prisma.websiteOffer.findMany({
    where: { websiteId, paused: false, endsAt: { gt: now }, startsAt: { lte: new Date(now.getTime() + LOOKAHEAD_MS) } },
    orderBy: { startsAt: "asc" },
    take: MAX_ON_PAGE,
    select: { id: true, title: true, message: true, display: true, buttonLabel: true, buttonLink: true, discountPercent: true, imageUrl: true, design: true, startsAt: true, endsAt: true },
  });
  return offerTagsFor(offers, colors);
}
