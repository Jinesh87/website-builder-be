/**
 * Offer templates a shop sends on its own WhatsApp number (Meta category MARKETING). Owners write the text
 * with named placeholders; Meta approves each version once, and offers then fill the placeholders in.
 *
 * SINGLE: one product.
 *   [product photo]  "Hi {name}, here's today's offer from {shop}. *{product}* – {price} {offer} …"
 *   [Buy now] [Stop offers]
 *
 * CAROUSEL: 2–10 products as swipeable cards, one message (billed as one).
 *   "Hi {name}, today's offers from {shop}. {offer} …"
 *   card × N: [product photo] "*{product}* – {price}" [Buy now] [Stop offers]
 *   Meta fixes the number of cards when it approves the template, so every send has exactly that many.
 */
import { cleanParam } from "../../whatsapp/services/whatsapp-hosting-templates.js";
import { compileNamedBody, NAMED_PLACEHOLDER, templateTextProblem } from "../../whatsapp/services/whatsapp-template-rules.js";

export const OFFER_LANGUAGE = "en";
export const STOP_BUTTON_TEXT = "Stop offers";
export const MAX_OFFER_TEXT = 300;
export const MAX_BODY = 1024;
export const MAX_CARD_BODY = 160;
export const MIN_CARDS = 2;
export const MAX_CARDS = 10;

export type OfferTemplateKind = "SINGLE" | "CAROUSEL";
export const OFFER_TEMPLATE_KINDS: readonly OfferTemplateKind[] = ["SINGLE", "CAROUSEL"];

export type OfferPlaceholder = { key: string; label: string; example: string };

const NAME: OfferPlaceholder = { key: "name", label: "Shopper's first name", example: "Priya" };
const SHOP: OfferPlaceholder = { key: "shop", label: "Shop name", example: "Fresh Mart" };
const PRODUCT: OfferPlaceholder = { key: "product", label: "Product name", example: "Alphonso mangoes (1 kg)" };
const PRICE: OfferPlaceholder = { key: "price", label: "Price", example: "₹349" };
const OFFER: OfferPlaceholder = { key: "offer", label: "Your offer line", example: "Flat 20% off today with code MANGO20" };

/** Placeholders each text may use. A carousel's product and price live on its cards. */
export const PLACEHOLDERS = {
  SINGLE: { body: [NAME, SHOP, PRODUCT, PRICE, OFFER], card: [] as OfferPlaceholder[] },
  CAROUSEL: { body: [NAME, SHOP, OFFER], card: [PRODUCT, PRICE] },
} satisfies Record<OfferTemplateKind, { body: OfferPlaceholder[]; card: OfferPlaceholder[] }>;

export const DEFAULT_TEXT: Record<OfferTemplateKind, { body: string; cardBody: string | null }> = {
  SINGLE: {
    body: "Hi {name}, here's today's offer from {shop}.\n\n*{product}* – {price}\n{offer}\n\nTap Buy now to order while stocks last.",
    cardBody: null,
  },
  CAROUSEL: {
    body: "Hi {name}, here are today's offers from {shop}.\n\n{offer}\n\nSwipe to see them all and tap Buy now to order.",
    cardBody: "*{product}*\nOffer price: {price} only.",
  },
};

const FOOTER = "Not interested? Tap Stop offers.";

export const EXAMPLE_VALUES: Record<string, string> = Object.fromEntries(
  [NAME, SHOP, PRODUCT, PRICE, OFFER].map((placeholder) => [placeholder.key, placeholder.example]),
);

/** "offer_ab12cd34_v2": Meta names allow lowercase letters, digits and underscores. */
export function offerMetaName(templateId: string, version: number): string {
  return `offer_${templateId.replace(/[^0-9a-f]/gi, "").slice(0, 8).toLowerCase()}_v${version}`;
}

export function cardCountProblem(kind: OfferTemplateKind, cardCount: number): string | null {
  if (kind === "SINGLE") return cardCount === 1 ? null : "A single-product template has one product.";
  return Number.isInteger(cardCount) && cardCount >= MIN_CARDS && cardCount <= MAX_CARDS
    ? null
    : `A carousel has ${MIN_CARDS} to ${MAX_CARDS} products.`;
}

/** Why Meta would reject these texts, or null. */
export function offerTextProblem(kind: OfferTemplateKind, body: string, cardBody: string | null | undefined): string | null {
  const keys = PLACEHOLDERS[kind];
  const bodyProblem = templateTextProblem(body, keys.body.map((item) => item.key), MAX_BODY);
  if (bodyProblem) return bodyProblem;
  if (kind === "SINGLE") return null;
  const cardProblem = templateTextProblem(cardBody ?? "", keys.card.map((item) => item.key), MAX_CARD_BODY);
  return cardProblem ? `Card text: ${cardProblem}` : null;
}

function compiled(text: string, values: Record<string, string>) {
  const { metaBody, keys } = compileNamedBody(text);
  return { metaBody, params: keys.map((key) => cleanParam(values[key] ?? "")) };
}

function buttons(siteBase: string) {
  return {
    type: "BUTTONS",
    buttons: [
      { type: "URL", text: "Buy now", url: `${siteBase}/{{1}}`, example: [`${siteBase}/product/alphonso-mangoes`] },
      { type: "QUICK_REPLY", text: STOP_BUTTON_TEXT },
    ],
  };
}

function bodyComponent(text: string) {
  const { metaBody, params } = compiled(text, EXAMPLE_VALUES);
  return { type: "BODY", text: metaBody, ...(params.length ? { example: { body_text: [params] } } : {}) };
}

export type OfferTemplateShape = { kind: OfferTemplateKind; cardCount: number; body: string; cardBody: string | null };

/** Meta's create payload. `siteBase` is the live site address without a trailing slash. */
export function offerTemplateComponents(shape: OfferTemplateShape, siteBase: string, sampleImageHandle: string): unknown[] {
  const header = { type: "HEADER", format: "IMAGE", example: { header_handle: [sampleImageHandle] } };
  if (shape.kind === "SINGLE") {
    return [header, bodyComponent(shape.body), { type: "FOOTER", text: FOOTER }, buttons(siteBase)];
  }
  const card = { components: [header, bodyComponent(shape.cardBody ?? ""), buttons(siteBase)] };
  return [bodyComponent(shape.body), { type: "CAROUSEL", cards: Array.from({ length: shape.cardCount }, () => card) }];
}

export type OfferProduct = { name: string; priceText: string; imageId: string; linkSuffix: string };
export type OfferMessageValues = { customerName: string; shopName: string; offerText: string };

/** First name only: "Priya Sharma" → "Priya". */
export function firstName(fullName: string): string {
  return fullName.trim().split(/\s+/)[0] || "there";
}

function valuesFor(message: OfferMessageValues, product?: OfferProduct): Record<string, string> {
  return {
    name: firstName(message.customerName),
    shop: message.shopName,
    offer: message.offerText,
    ...(product ? { product: product.name, price: product.priceText } : {}),
  };
}

function textParams(text: string, values: Record<string, string>) {
  return compiled(text, values).params.map((text) => ({ type: "text", text }));
}

function imageHeader(product: OfferProduct) {
  return { type: "header", parameters: [{ type: "image", image: { id: product.imageId } }] };
}

function buyNow(product: OfferProduct) {
  return { type: "button", sub_type: "url", index: "0", parameters: [{ type: "text", text: product.linkSuffix }] };
}

/** The send call's `components` for one shopper. */
export function offerSendComponents(shape: OfferTemplateShape, message: OfferMessageValues, products: OfferProduct[]): unknown[] {
  if (shape.kind === "SINGLE") {
    const product = products[0]!;
    const params = textParams(shape.body, valuesFor(message, product));
    return [imageHeader(product), ...(params.length ? [{ type: "body", parameters: params }] : []), buyNow(product)];
  }
  const params = textParams(shape.body, valuesFor(message));
  const cards = products.map((product, index) => {
    const cardParams = textParams(shape.cardBody ?? "", valuesFor(message, product));
    return {
      card_index: index,
      components: [imageHeader(product), ...(cardParams.length ? [{ type: "body", parameters: cardParams }] : []), buyNow(product)],
    };
  });
  return [...(params.length ? [{ type: "body", parameters: params }] : []), { type: "carousel", cards }];
}

/** The text as a shopper reads it, with placeholders filled in. */
export function fillOfferText(text: string, values: Record<string, string>): string {
  return text.replace(NAMED_PLACEHOLDER, (match, key: string) => values[key] ?? match);
}

/** "product/alphonso-mangoes": the Buy now button's ending, after the site address. */
export function productLinkSuffix(detailPageSlug: string, productSlug: string): string {
  const page = detailPageSlug.replace(/^\/+|\/+$/g, "") || "product";
  return `${page}/${encodeURIComponent(productSlug)}`;
}
