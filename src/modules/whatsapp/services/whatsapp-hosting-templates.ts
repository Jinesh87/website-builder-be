/**
 * WhatsApp message templates for hosting notices to clients.
 *
 * Messages the platform starts must use a template Meta approved beforehand. Texts are written with named
 * placeholders ("Hello {name}, …"), which compileBody turns into Meta's numbered slots ({{1}}, {{2}}, …).
 * The texts here are version 1 of each notice; a Super Admin's edits are later versions
 * (whatsapp-template-versions.ts). Every template has one button that opens the website's Hosting tab.
 *
 * Meta's rules checked by validateBody: no placeholder at the very start or end, a length limit, and slot
 * values without line breaks (see cleanParam).
 */
import { formatInr } from "../../wallet/services/wallet.service.js";
import type { AutopayStopReason, HostingEvent } from "../../hosting/types/hosting-events.js";
import { formatBillingDate, formatPeriod } from "../../hosting/services/hosting-period.js";

export type HostingNoticeKind = HostingEvent["kind"];

export type Placeholder = { key: string; label: string; example: string };

export type WhatsAppTemplateDef = {
  /** Meta name of version 1. Lowercase, underscores only (Meta's rule). */
  name: string;
  kind: HostingNoticeKind;
  /** Shown on the admin page. */
  label: string;
  /** Default text, with named placeholders. */
  body: string;
  placeholders: Placeholder[];
};

export const WHATSAPP_TEMPLATE_LANGUAGE = "en";
export const WHATSAPP_TEMPLATE_CATEGORY = "UTILITY";
export const WHATSAPP_BUTTON_TEXT = "Open hosting";
/** Meta's limit for a template body. */
export const MAX_BODY_LENGTH = 1024;

/** The button links to `<FRONTEND_URL>/websites/{{1}}`; the slot is filled with "<websiteId>?tab=hosting". */
export function hostingButtonUrl(frontendUrl: string): string {
  return `${frontendUrl}/websites/{{1}}`;
}

export function hostingButtonSuffix(websiteId: string): string {
  return `${websiteId}?tab=hosting`;
}

const NAME: Placeholder = { key: "name", label: "Person's name", example: "Anita" };
const WEBSITE: Placeholder = { key: "website", label: "Website name", example: "Green Leaf Store" };

export const HOSTING_TEMPLATES: readonly WhatsAppTemplateDef[] = [
  {
    name: "hosting_renewal_reminder",
    kind: "RENEWAL_REMINDER",
    label: "Renewal coming up",
    body: "Hello {name}, hosting for your website {website} renews on {date}. Amount: {amount}.\n\n{note}\n\nYou can see the details on your dashboard.",
    placeholders: [
      NAME,
      WEBSITE,
      { key: "date", label: "Renewal date", example: "12 Jan 2027" },
      { key: "amount", label: "Amount", example: "₹3,000" },
      { key: "note", label: "How it renews", example: "Autopay will charge your card or UPI on that day." },
    ],
  },
  {
    name: "hosting_overdue_reminder",
    kind: "OVERDUE_REMINDER",
    label: "Renewal overdue",
    body: "Hello {name}, hosting for your website {website} expired on {date} and is still unpaid. Amount due: {amount}.\n\n{note}\n\nPlease renew from your dashboard.",
    placeholders: [
      NAME,
      WEBSITE,
      { key: "date", label: "Expiry date", example: "12 Jan 2027" },
      { key: "amount", label: "Amount due", example: "₹3,000" },
      { key: "note", label: "When it goes offline", example: "The site goes offline on 19 Jan 2027 unless it's paid." },
    ],
  },
  {
    name: "hosting_payment_received",
    kind: "PAID",
    label: "Payment received",
    body: "Hello {name}, we received the hosting payment for your website {website}.\n\nPeriod: {period}\nAmount: {amount}\n\n{note} Thank you!",
    placeholders: [
      NAME,
      WEBSITE,
      { key: "period", label: "Period paid for", example: "12 Jan 2027 – 11 Jan 2028" },
      { key: "amount", label: "Amount", example: "₹3,000" },
      { key: "note", label: "Site status", example: "No action is needed." },
    ],
  },
  {
    name: "hosting_expired",
    kind: "EXPIRED",
    label: "Hosting expired",
    body: "Hello {name}, hosting for your website {website} has expired unpaid. Amount due: {amount}.\n\nThe site goes offline on {offlineDate} unless it's renewed. Please renew from your dashboard.",
    placeholders: [
      NAME,
      WEBSITE,
      { key: "amount", label: "Amount due", example: "₹3,000" },
      { key: "offlineDate", label: "Offline date", example: "19 Jan 2027" },
    ],
  },
  {
    name: "hosting_site_offline",
    kind: "SUSPENDED",
    label: "Site taken offline",
    body: "Hello {name}, your website {website} has been taken offline because its hosting wasn't paid.\n\nRenew from your dashboard to bring it back online.",
    placeholders: [NAME, WEBSITE],
  },
  {
    name: "hosting_autopay_stopped",
    kind: "AUTOPAY_STOPPED",
    label: "Autopay stopped",
    body: "Hello {name}, autopay for your website {website} has stopped.\n\n{reason}\n\nYou can turn autopay on again or renew from your dashboard.",
    placeholders: [NAME, WEBSITE, { key: "reason", label: "Why it stopped", example: "The payment couldn't be taken from your card or UPI." }],
  },
];

export function templateDef(kind: HostingNoticeKind): WhatsAppTemplateDef {
  return HOSTING_TEMPLATES.find((item) => item.kind === kind)!;
}

const PLACEHOLDER = /\{([A-Za-z]+)\}/g;

/** "Hello {name}" → { metaBody: "Hello {{1}}", keys: ["name"] }. Each use of a placeholder is its own slot. */
export function compileBody(body: string): { metaBody: string; keys: string[] } {
  const keys: string[] = [];
  const metaBody = body.replace(PLACEHOLDER, (_, key: string) => {
    keys.push(key);
    return `{{${keys.length}}}`;
  });
  return { metaBody, keys };
}

/** Why Meta would reject this text, or null when it's fine to submit. */
export function validateBody(kind: HostingNoticeKind, body: string): string | null {
  const text = body.trim();
  if (!text) return "Enter the message text.";
  if (text.length > MAX_BODY_LENGTH) return `Keep the message under ${MAX_BODY_LENGTH} characters.`;
  const allowed = new Set(templateDef(kind).placeholders.map((item) => item.key));
  const unknown = [...text.matchAll(PLACEHOLDER)].map((match) => match[1]!).filter((key) => !allowed.has(key));
  if (unknown.length) return `Unknown placeholder {${unknown[0]}}. Use: ${[...allowed].map((key) => `{${key}}`).join(", ")}.`;
  if (/\{\{|\}\}/.test(text)) return "Use named placeholders like {name}, not {{1}}.";
  if (/^\{[A-Za-z]+\}/.test(text)) return "WhatsApp doesn't allow a placeholder at the very start. Add a word before it.";
  if (/\{[A-Za-z]+\}$/.test(text)) return "WhatsApp doesn't allow a placeholder at the very end. Add a few words after it.";
  if (/\{[A-Za-z]+\} ?\{[A-Za-z]+\}/.test(text)) return "Put some words between two placeholders.";
  return null;
}

const AUTOPAY_STOPPED_REASON: Record<AutopayStopReason, string> = {
  PAYMENT_FAILED: "The payment couldn't be taken from your card or UPI.",
  STOPPED: "The autopay was cancelled from your bank or UPI app.",
  PLAN_CHANGED: "Your plan or price changed, so the new amount needs your approval.",
};

function amountText(paise: number | null): string {
  if (paise === null) return "as per your plan";
  return paise === 0 ? "free" : formatInr(paise);
}

/** Meta rejects slot values with line breaks, tabs or more than four spaces in a row, and empty ones. */
export function cleanParam(value: string): string {
  return value.replace(/\s+/g, " ").trim().slice(0, 500) || "-";
}

/** Every placeholder's value for one hosting notice to one person. */
export function hostingValues(event: HostingEvent, recipientName: string, websiteName: string): Record<string, string> {
  const base = { name: recipientName, website: websiteName };
  switch (event.kind) {
    case "RENEWAL_REMINDER":
      return {
        ...base,
        date: formatBillingDate(event.periodEnd),
        amount: amountText(event.price),
        note:
          event.renewsBy === "AUTOPAY"
            ? "Autopay will charge your card or UPI on that day."
            : event.renewsBy === "CONNECTS"
              ? "You have enough connects, so it renews automatically."
              : "Please renew before then to keep the site online.",
      };
    case "OVERDUE_REMINDER":
      return {
        ...base,
        date: formatBillingDate(event.periodEnd),
        amount: amountText(event.price),
        note: event.graceEndsAt
          ? `The site goes offline on ${formatBillingDate(event.graceEndsAt)} unless it's paid.`
          : "The site is offline until it's paid.",
      };
    case "PAID":
      return {
        ...base,
        period: formatPeriod(event.periodStart, event.periodEnd),
        amount: amountText(event.amountPaise),
        note: event.restored ? "Your site is live again." : "No action is needed.",
      };
    case "EXPIRED":
      return { ...base, amount: amountText(event.price), offlineDate: formatBillingDate(event.graceEndsAt) };
    case "SUSPENDED":
      return base;
    case "AUTOPAY_STOPPED":
      return { ...base, reason: AUTOPAY_STOPPED_REASON[event.reason] };
  }
}

export function exampleValues(kind: HostingNoticeKind): Record<string, string> {
  return Object.fromEntries(templateDef(kind).placeholders.map((item) => [item.key, item.example]));
}

/** Meta's slot values, in slot order, for a text with named placeholders. */
export function paramsFor(body: string, values: Record<string, string>): string[] {
  return compileBody(body).keys.map((key) => cleanParam(values[key] ?? ""));
}

/** The text with placeholders filled, for previews. */
export function fillBody(body: string, values: Record<string, string>): string {
  return body.replace(PLACEHOLDER, (match, key: string) => values[key] ?? match);
}
