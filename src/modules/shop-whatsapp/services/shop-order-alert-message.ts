/**
 * The new-order WhatsApp alert a shop sends to its own numbers: Meta's template (Utility, English) and the
 * values that fill it from one order. WhatsApp values can't hold line breaks and the whole message must stay
 * under 1024 characters, so each part is one line and the item list is cut with "+N more" when it's long.
 */
import { env } from "../../../config/env.js";
import { formatInr } from "../../shop/utils/invoice-html-format.js";

export const ORDER_ALERT_LANGUAGE = "en";
export const MAX_ALERT_NUMBERS = 3;

/** The dashboard link button needs a public https address; local setups send the alert without it. */
export const ORDER_ALERT_LINK = env.FRONTEND_URL.startsWith("https://");
export const ORDER_ALERT_TEMPLATE = ORDER_ALERT_LINK ? "new_order_alert_v1" : "new_order_alert_nolink_v1";

/** {{1}} order number, {{2}} shop, {{3}} customer, {{4}} items, {{5}} bill, {{6}} payment, {{7}} delivery. */
export const ORDER_ALERT_BODY = [
  "New order #{{1}} on {{2}}.",
  "",
  "Customer: {{3}}",
  "Items: {{4}}",
  "Bill: {{5}}",
  "Payment: {{6}}",
  "Deliver to: {{7}}",
  "",
  "Open Shop, then Orders, in your dashboard to process this order.",
].join("\n");
const FOOTER = "New order alert from your website";
const BUTTON = "Open order";

export const ORDER_ALERT_EXAMPLE = [
  "1042",
  "Lotus Sarees",
  "Ravi Kumar, +91 98470 12345, ravi@example.com",
  "2 × Silk saree (Red) ₹3,000; 1 × Ganapathi Homam (Rohini) ₹501, Devotee: Ravi",
  "Total ₹3,551 (delivery ₹50, coupon DIWALI −₹200)",
  "Paid online",
  "Ravi Kumar, 12 MG Road, Kochi, Kerala 682001, phone 9847012345",
];

/** The template Meta reviews once per WhatsApp account. */
export function orderAlertTemplate() {
  const components: unknown[] = [
    { type: "BODY", text: ORDER_ALERT_BODY, example: { body_text: [ORDER_ALERT_EXAMPLE] } },
    { type: "FOOTER", text: FOOTER },
  ];
  if (ORDER_ALERT_LINK) {
    components.push({
      type: "BUTTONS",
      buttons: [{ type: "URL", text: BUTTON, url: `${env.FRONTEND_URL}/{{1}}`, example: [`${env.FRONTEND_URL}/${orderPath("website-id", "order-id")}`] }],
    });
  }
  return { name: ORDER_ALERT_TEMPLATE, language: ORDER_ALERT_LANGUAGE, category: "UTILITY", components };
}

/** Dashboard path that opens the order: the button's value after the site address. */
export function orderPath(websiteId: string, orderId: string): string {
  return `websites/${websiteId}?tab=shop&section=orders&order=${orderId}`;
}

export type AlertOrder = {
  number: number;
  buyer: { name: string; phone: string | null; email: string | null };
  items: { productName: string; variantName: string; quantity: number; unit: string | null; lineTotalPaise: number; note: string | null }[];
  totalPaise: number;
  deliveryPaise: number;
  couponCode: string | null;
  discountPaise: number | null;
  loyaltyDiscountPaise: number;
  giftCardPaise: number;
  cashOnDelivery: boolean;
  shippingAddress: unknown;
  deliveryLabel: string | null;
  deliverySlotLabel: string | null;
};

const MAX_BODY = 1024;
/** Most each part except the items may take; the items get what's left. */
const LIMITS = [12, 60, 140, 0, 180, 90, 220];

/** One line, no tabs or runs of spaces (WhatsApp refuses them in values). */
function oneLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function clip(value: string, max: number): string {
  const text = oneLine(value);
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}

/** "Standard" and "Default" are the name of a product with no choices. */
function itemText(item: AlertOrder["items"][number]): string {
  const variant = /^(standard|default)$/i.test(item.variantName.trim()) ? "" : ` (${item.variantName.trim()})`;
  const quantity = item.unit ? `${item.quantity} ${item.unit}` : String(item.quantity);
  const note = item.note?.trim() ? `, ${item.note.trim()}` : "";
  return oneLine(`${quantity} × ${item.productName}${variant} ${formatInr(item.lineTotalPaise)}${note}`);
}

/** As many items as fit in `room` characters, then "+N more". */
function itemsText(items: AlertOrder["items"], room: number): string {
  const parts: string[] = [];
  for (let index = 0; index < items.length; index += 1) {
    const rest = items.length - index - 1;
    const more = rest ? `; +${rest} more` : "";
    const next = [...parts, clip(itemText(items[index]), 160)].join("; ");
    if (next.length + more.length > room) {
      const left = items.length - index;
      return parts.length ? `${parts.join("; ")}; +${left} more item${left === 1 ? "" : "s"}` : clip(itemText(items[index]), room);
    }
    parts.push(clip(itemText(items[index]), 160));
  }
  return parts.join("; ") || "-";
}

function text(row: Record<string, unknown>, key: string): string {
  const value = row[key];
  return typeof value === "string" ? value.trim() : "";
}

function deliveryText(order: AlertOrder): string {
  const address = order.shippingAddress && typeof order.shippingAddress === "object" && !Array.isArray(order.shippingAddress)
    ? (order.shippingAddress as Record<string, unknown>)
    : null;
  const parts = address
    ? [
        text(address, "fullName"),
        text(address, "line1"),
        text(address, "line2"),
        [text(address, "city"), [text(address, "state"), text(address, "postalCode")].filter(Boolean).join(" ")].filter(Boolean).join(", "),
        text(address, "phone") ? `phone ${text(address, "phone")}` : "",
      ].filter(Boolean)
    : [];
  const how = [order.deliveryLabel, order.deliverySlotLabel ? `slot ${order.deliverySlotLabel}` : null].filter(Boolean).join(", ");
  const where = parts.length ? parts.join(", ") : "No address (pickup or service)";
  return how ? `${where}. ${how}` : where;
}

function billText(order: AlertOrder): string {
  const notes = [
    order.deliveryPaise > 0 ? `delivery ${formatInr(order.deliveryPaise)}` : "",
    order.discountPaise ? `${order.couponCode ? `coupon ${order.couponCode} ` : "discount "}−${formatInr(order.discountPaise)}` : "",
    order.loyaltyDiscountPaise > 0 ? `points −${formatInr(order.loyaltyDiscountPaise)}` : "",
    order.giftCardPaise > 0 ? `gift card ${formatInr(order.giftCardPaise)}` : "",
  ].filter(Boolean);
  const total = `Total ${formatInr(order.totalPaise + order.giftCardPaise)}`;
  return notes.length ? `${total} (${notes.join(", ")})` : total;
}

function paymentText(order: AlertOrder): string {
  if (order.cashOnDelivery) return `Cash on delivery, collect ${formatInr(order.totalPaise)}`;
  if (order.totalPaise === 0 && order.giftCardPaise > 0) return "Paid by gift card";
  return order.giftCardPaise > 0 ? `Paid online ${formatInr(order.totalPaise)}, rest by gift card` : "Paid online";
}

/** The seven values of the alert, fitted under WhatsApp's 1024 characters. */
export function orderAlertParams(order: AlertOrder, shopName: string): string[] {
  const customer = [order.buyer.name, order.buyer.phone, order.buyer.email].filter(Boolean).join(", ");
  const values = [String(order.number), shopName, customer, "", billText(order), paymentText(order), deliveryText(order)].map((value, index) =>
    index === 3 ? "" : clip(value || "-", LIMITS[index]),
  );
  const fixed = ORDER_ALERT_BODY.replace(/\{\{\d\}\}/g, "").length;
  const room = MAX_BODY - fixed - values.reduce((sum, value) => sum + value.length, 0) - 4;
  values[3] = itemsText(order.items, Math.max(room, 40));
  return values;
}

/** The alert as the phone shows it, for the dashboard preview and tests. */
export function orderAlertText(params: string[]): string {
  return ORDER_ALERT_BODY.replace(/\{\{(\d)\}\}/g, (_, n: string) => params[Number(n) - 1] ?? "");
}
