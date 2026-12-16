/**
 * Back-in-stock email templates: the ready-made ones, the {{placeholders}} owners can use and
 * how a template's wording is filled in. "standard" is the email shops got before templates existed.
 */
import type { StockAlertTemplateFields, StockAlertTemplateView } from "../types/shop-requests.types.js";

export const DEFAULT_TEMPLATE = "standard";
/** Saved templates per shop. */
export const MAX_TEMPLATES = 20;

export const STOCK_ALERT_PRESETS: StockAlertTemplateView[] = [
  {
    id: "standard",
    name: "Standard",
    preset: true,
    subject: "Back in stock: {{item}}",
    heading: "{{item}}",
    message: "Good news: the item you asked about is available again. Stock can go quickly, so order soon if you'd like it.",
    buttonLabel: "Buy now",
    showButton: true,
  },
  {
    id: "friendly",
    name: "Friendly",
    preset: true,
    subject: "Good news, {{productName}} is back!",
    heading: "It's back, just for you",
    message: "Hi there,\n\nYou asked us to tell you when {{item}} was back in stock, and it is! No need to keep checking.\n\nThanks for waiting,\n{{shopName}}",
    buttonLabel: "Get yours",
    showButton: true,
  },
  {
    id: "hurry",
    name: "Limited stock",
    preset: true,
    subject: "{{productName}} is back, but not for long",
    heading: "Back in stock while it lasts",
    message: "{{item}} is available again, and it sold out fast last time.\n\nOrder now so you don't miss it again.",
    buttonLabel: "Order now",
    showButton: true,
  },
  {
    id: "short",
    name: "Short and simple",
    preset: true,
    subject: "{{productName}} is back in stock",
    heading: "{{item}} is back",
    message: "It's available now. {{buyLink}}",
    buttonLabel: "Buy it here",
    showButton: false,
  },
];

export function presetById(id: string): StockAlertTemplateView | undefined {
  return STOCK_ALERT_PRESETS.find((preset) => preset.id === id);
}

export const BUY_LINK = "{{buyLink}}";

export type StockAlertValues = {
  shopName: string;
  productName: string;
  /** "M / Blue"; empty for a product without options. */
  optionName: string;
  /** "₹1,299.00"; empty when the shop hides the price. */
  price: string;
};

function placeholderValues(v: StockAlertValues): Record<string, string> {
  return {
    shopName: v.shopName,
    productName: v.productName,
    option: v.optionName,
    item: v.optionName ? `${v.productName} (${v.optionName})` : v.productName,
    price: v.price,
  };
}

/** Fills {{placeholders}} in one line of plain text; {{buyLink}} becomes the bare link. */
export function fillText(template: string, values: StockAlertValues, productUrl: string): string {
  let out = template;
  for (const [key, value] of Object.entries(placeholderValues(values))) out = out.split(`{{${key}}}`).join(value);
  return out.split(BUY_LINK).join(productUrl);
}

/** Fills already-escaped HTML; values are escaped by `escape` and {{buyLink}} becomes `link`. */
export function fillHtml(escapedTemplate: string, values: StockAlertValues, escape: (text: string) => string, link: string): string {
  let out = escapedTemplate;
  for (const [key, value] of Object.entries(placeholderValues(values))) out = out.split(`{{${key}}}`).join(escape(value));
  return out.split(BUY_LINK).join(link);
}
