/**
 * Offer banners and popups for the live page. Every offer that hasn't ended goes into the HTML with its
 * start and end time; a small script shows each one only inside its window. Pages are cached for up to a day,
 * so the browser (not the cache) decides when an offer appears and when it goes away.
 */
import { prisma } from "../../config/prisma.js";
import { OFFERS_CSS, OFFERS_SCRIPT } from "./live-site-offers-assets.js";

/** Offers that start within this window are put on the page (the page cache lives for at most a day). */
const LOOKAHEAD_MS = 48 * 60 * 60 * 1000;
const MAX_ON_PAGE = 20;

export type OfferColors = { primary: string };

type LiveOffer = {
  id: string;
  title: string;
  message: string | null;
  display: string;
  buttonLabel: string | null;
  buttonLink: string | null;
  discountPercent: number | null;
  imageUrl: string | null;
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

function attrs(offer: LiveOffer): string {
  return `data-wbo data-wbo-id="${esc(offer.id)}" data-kind="${offer.display === "popup" ? "popup" : "bar"}" data-start="${offer.startsAt.getTime()}" data-end="${offer.endsAt.getTime()}" hidden`;
}

function bar(offer: LiveOffer): string {
  return `<aside class="wbo-bar" ${attrs(offer)} aria-label="Offer">
  <div class="wbo-text"><strong>${esc(offer.title)}</strong>${offer.message ? `<span>${esc(offer.message)}</span>` : ""}</div>
  <div class="wbo-actions">${discountTag(offer.discountPercent)}${link(offer, "wbo-btn")}</div>
  <button type="button" class="wbo-x" data-wbo-close aria-label="Close offer">&times;</button>
</aside>`;
}

function popup(offer: LiveOffer): string {
  const titleId = `wbo-t-${offer.id}`;
  return `<div class="wbo-pop" ${attrs(offer)} role="dialog" aria-modal="true" aria-labelledby="${titleId}">
  <div class="wbo-card">
    <button type="button" class="wbo-x" data-wbo-close aria-label="Close offer">&times;</button>
    ${offer.imageUrl ? `<img class="wbo-img" src="${esc(offer.imageUrl)}" alt="" loading="lazy" />` : ""}
    <div class="wbo-body">
      <h2 id="${titleId}">${esc(offer.title)}</h2>
      ${offer.message ? `<p>${esc(offer.message)}</p>` : ""}
      ${discountTag(offer.discountPercent)}
      ${link(offer, "wbo-btn wbo-btn-solid")}
    </div>
  </div>
</div>`;
}

/** Markup for offers whose window ends in the future, or "" when the website has none. */
export function offerTagsFor(offers: LiveOffer[], colors: OfferColors): string {
  if (offers.length === 0) return "";
  const primary = safeColor(colors.primary, "#2563eb");
  return `<div class="wbo-root" style="--wbo-primary:${primary}">
<style>${OFFERS_CSS}</style>
${offers.map((offer) => (offer.display === "popup" ? popup(offer) : bar(offer))).join("\n")}
<script>${OFFERS_SCRIPT}</script>
</div>`;
}

/** Read at render time, so saving an offer only needs a cache purge (no republish). */
export async function offerBodyTags(websiteId: string, colors: OfferColors, now = new Date()): Promise<string> {
  const offers = await prisma.websiteOffer.findMany({
    where: { websiteId, paused: false, endsAt: { gt: now }, startsAt: { lte: new Date(now.getTime() + LOOKAHEAD_MS) } },
    orderBy: { startsAt: "asc" },
    take: MAX_ON_PAGE,
    select: { id: true, title: true, message: true, display: true, buttonLabel: true, buttonLink: true, discountPercent: true, imageUrl: true, startsAt: true, endsAt: true },
  });
  return offerTagsFor(offers, colors);
}
