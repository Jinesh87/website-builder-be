/**
 * Gift card emails in the shop's look (its logo and accent colour from Shop → Order emails):
 * the card for the recipient, the buyer's receipt, "has been sent" and "couldn't deliver".
 */
import type { ShopBrand } from "./gift-card-site.js";
import { giftCardsAccountUrl } from "./gift-card-site.js";

export type GiftCardEmailCard = {
  code: string;
  initialPaise: number;
  recipientName: string;
  recipientEmail: string | null;
  buyerName: string | null;
  message: string | null;
  sendAt: Date;
  expiresAt: Date | null;
  validityMonths: number | null;
};

export type GiftCardLook = { cardColor: string; imageUrl: string | null; terms: string | null };

type Rendered = { subject: string; html: string; text: string };

function esc(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

export function inr(paise: number): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: paise % 100 ? 2 : 0 }).format(
    paise / 100,
  );
}

export function dayText(date: Date): string {
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}

function validityText(card: GiftCardEmailCard): string {
  if (card.expiresAt) return `Valid until ${dayText(card.expiresAt)}`;
  if (card.validityMonths) return `Valid for ${card.validityMonths} months from when it's sent`;
  return "Never expires";
}

function safeColor(color: string): string {
  return /^#[0-9a-fA-F]{3,8}$/.test(color) ? color : "#1f2937";
}

function button(href: string, label: string, accent: string): string {
  return `<a href="${esc(href)}" style="display:inline-block;margin-top:18px;padding:11px 22px;border-radius:8px;background:${safeColor(accent)};color:#ffffff;text-decoration:none;font-weight:600;font-size:14px;">${esc(label)}</a>`;
}

/** The card itself: picture or colour, shop name, amount, code and validity. */
function cardBlock(card: GiftCardEmailCard, brand: ShopBrand, look: GiftCardLook, opts: { showCode: boolean }): string {
  const color = safeColor(look.cardColor);
  const picture = look.imageUrl
    ? `<tr><td><img src="${esc(look.imageUrl)}" alt="" width="460" style="display:block;width:100%;max-width:460px;height:auto;border-radius:14px 14px 0 0;"/></td></tr>`
    : "";
  const message = card.message?.trim()
    ? `<p style="margin:14px 0 0;font-size:15px;line-height:1.5;color:#ffffff;font-style:italic;">“${esc(card.message.trim())}”${card.buyerName ? `<br/><span style="font-style:normal;opacity:.85;">— ${esc(card.buyerName)}</span>` : ""}</p>`
    : "";
  const code = opts.showCode
    ? `<p style="margin:18px 0 0;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#ffffff;opacity:.8;">Gift card code</p>
       <p style="margin:4px 0 0;font-family:'Courier New',monospace;font-size:22px;font-weight:700;letter-spacing:.06em;color:#ffffff;">${esc(card.code)}</p>`
    : "";
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:460px;margin:18px auto 0;border-radius:14px;overflow:hidden;background:${color};">
    ${picture}
    <tr><td style="padding:22px 24px;">
      <p style="margin:0;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#ffffff;opacity:.85;">${esc(brand.shopName)} gift card</p>
      <p style="margin:6px 0 0;font-size:34px;font-weight:700;color:#ffffff;">${esc(inr(card.initialPaise))}</p>
      <p style="margin:6px 0 0;font-size:14px;color:#ffffff;opacity:.9;">For ${esc(card.recipientName)}</p>
      ${message}
      ${code}
      <p style="margin:14px 0 0;font-size:12px;color:#ffffff;opacity:.8;">${esc(validityText(card))}</p>
    </td></tr>
  </table>`;
}

function shell(brand: ShopBrand, heading: string, bodyHtml: string, footerNote: string | null): string {
  const logo = brand.logoUrl
    ? `<img src="${esc(brand.logoUrl)}" alt="${esc(brand.shopName)}" height="40" style="display:block;height:40px;width:auto;margin:0 auto;"/>`
    : `<p style="margin:0;font-size:18px;font-weight:700;color:#1a1d23;text-align:center;">${esc(brand.shopName)}</p>`;
  const note = footerNote ? `<p style="margin:18px 0 0;font-size:12px;line-height:1.5;color:#7a8090;">${esc(footerNote)}</p>` : "";
  return `<!doctype html><html><body style="margin:0;padding:0;background:#f3f4f7;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f7;padding:28px 12px;font-family:Arial,Helvetica,sans-serif;">
    <tr><td align="center">
      <table role="presentation" width="520" cellpadding="0" cellspacing="0" style="max-width:520px;width:100%;background:#ffffff;border-radius:12px;border:1px solid #e3e5ea;">
        <tr><td style="padding:24px 28px 0;">${logo}</td></tr>
        <tr><td style="padding:18px 28px 28px;text-align:center;">
          <h1 style="margin:0;font-size:21px;line-height:1.35;color:#1a1d23;">${esc(heading)}</h1>
          ${bodyHtml}
          ${note}
          <p style="margin:18px 0 0;font-size:12px;line-height:1.5;color:#7a8090;">If you have questions, reply to this email or contact ${esc(brand.shopName)}.</p>
        </td></tr>
      </table>
    </td></tr>
  </table></body></html>`;
}

function para(text: string): string {
  return `<p style="margin:12px 0 0;font-size:15px;line-height:1.55;color:#3a3f4b;">${esc(text)}</p>`;
}

/** To the recipient: the card and how to use it. */
export function recipientEmail(card: GiftCardEmailCard, brand: ShopBrand, look: GiftCardLook): Rendered {
  const from = card.buyerName?.trim();
  const heading = from ? `${from} sent you a gift card` : `You've received a ${brand.shopName} gift card`;
  const how = `Use the code at checkout on ${brand.shopName}. Whatever you don't spend stays on the card for next time.`;
  const body = `${para(`Hi ${card.recipientName},`)}${cardBlock(card, brand, look, { showCode: true })}${para(how)}${button(brand.siteUrl, "Shop now", brand.accentColor)}`;
  const text = [
    `Hi ${card.recipientName},`,
    from ? `${from} sent you a ${inr(card.initialPaise)} ${brand.shopName} gift card.` : `You've received a ${inr(card.initialPaise)} ${brand.shopName} gift card.`,
    card.message?.trim() ? `“${card.message.trim()}”` : "",
    `Gift card code: ${card.code}`,
    validityText(card),
    how,
    `Shop now: ${brand.siteUrl}`,
    look.terms ?? "",
  ].filter(Boolean).join("\n\n");
  return {
    subject: from ? `${from} sent you a ${inr(card.initialPaise)} gift card` : `Your ${inr(card.initialPaise)} ${brand.shopName} gift card`,
    html: shell(brand, heading, body, look.terms),
    text,
  };
}

function toWhom(card: GiftCardEmailCard): string {
  return card.recipientEmail ? `${card.recipientName} (${card.recipientEmail})` : card.recipientName;
}

/** To the buyer right after paying: scheduled for a date, or already sent. */
export function buyerReceiptEmail(card: GiftCardEmailCard, brand: ShopBrand, look: GiftCardLook, sentNow: boolean): Rendered {
  const lead = sentNow
    ? `Your ${inr(card.initialPaise)} gift card for ${toWhom(card)} has been sent.`
    : `Your ${inr(card.initialPaise)} gift card for ${toWhom(card)} is scheduled to be sent on ${dayText(card.sendAt)}.`;
  const after = sentNow
    ? "You can see whether it's been used in your account."
    : "Until then you can change the date or the email address, or send it straight away, from your account. The card can't be used before it's sent.";
  const account = giftCardsAccountUrl(brand.siteUrl);
  const body = `${para("Thank you for your purchase.")}${para(lead)}${cardBlock(card, brand, look, { showCode: true })}${para(after)}${button(account, "See your gift cards", brand.accentColor)}`;
  return {
    subject: sentNow ? `Your gift card for ${card.recipientName} has been sent` : `Your gift card for ${card.recipientName} is scheduled for ${dayText(card.sendAt)}`,
    html: shell(brand, "Gift card receipt", body, null),
    text: ["Thank you for your purchase.", lead, `Gift card code: ${card.code}`, validityText(card), after, `Your gift cards: ${account}`].join("\n\n"),
  };
}

/** To the buyer when a scheduled card goes out. */
export function buyerSentEmail(card: GiftCardEmailCard, brand: ShopBrand): Rendered {
  const lead = `Your ${inr(card.initialPaise)} gift card has been sent to ${toWhom(card)}.`;
  const account = giftCardsAccountUrl(brand.siteUrl);
  return {
    subject: `Your gift card has been sent to ${card.recipientName}`,
    html: shell(brand, "Your gift card has been sent", `${para(lead)}${button(account, "See your gift cards", brand.accentColor)}`, null),
    text: `${lead}\n\nYour gift cards: ${account}`,
  };
}

/** To the buyer when the card's email couldn't be delivered. */
export function buyerUndeliveredEmail(card: GiftCardEmailCard, brand: ShopBrand): Rendered {
  const lead = `We couldn't deliver your ${inr(card.initialPaise)} gift card to ${card.recipientEmail ?? card.recipientName}. Please check the email address.`;
  const fix = "You can fix the address and send it again from your account, or give your friend the code yourself.";
  const account = giftCardsAccountUrl(brand.siteUrl);
  return {
    subject: `We couldn't deliver your gift card to ${card.recipientName}`,
    html: shell(brand, "Your gift card wasn't delivered", `${para(lead)}${para(fix)}${para(`Code: ${card.code}`)}${button(account, "Fix and resend", brand.accentColor)}`, null),
    text: `${lead}\n\n${fix}\n\nCode: ${card.code}\n\nYour gift cards: ${account}`,
  };
}
