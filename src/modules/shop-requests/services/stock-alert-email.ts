/**
 * The one email a back-in-stock sign-up gets. The look is fixed (picture, price, Buy button, one-time note);
 * the wording comes from the shop's template (utils/stock-alert-templates.ts).
 */
import { escapeHtml, layout, type RenderedEmail } from "../../email/templates/email.templates.js";
import type { StockAlertTemplateFields } from "../types/shop-requests.types.js";
import { fillHtml, fillText, STOCK_ALERT_PRESETS, type StockAlertValues } from "../utils/stock-alert-templates.js";

export type StockAlertEmailParams = StockAlertValues & {
  imageUrl: string | null;
  productUrl: string;
};

function messageHtml(message: string, p: StockAlertEmailParams, link: string): string {
  return message
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const filled = fillHtml(escapeHtml(block), p, escapeHtml, link).replace(/\n/g, "<br/>");
      return `<p style="margin:0 0 14px;line-height:1.5;color:#4b5160;">${filled}</p>`;
    })
    .join("\n");
}

export function stockAlertEmail(p: StockAlertEmailParams, template: StockAlertTemplateFields = STOCK_ALERT_PRESETS[0]): RenderedEmail {
  const url = escapeHtml(p.productUrl);
  const label = template.buttonLabel.trim() || "Buy now";
  const link = `<a href="${url}" style="color:#111827;font-weight:bold;text-decoration:underline;">${escapeHtml(label)}</a>`;
  const subject = fillText(template.subject, p, p.productUrl).replace(/[\r\n]+/g, " ").trim().slice(0, 200);
  const heading = fillText(template.heading, p, p.productUrl).trim();
  const message = template.message.trim();
  const image = p.imageUrl
    ? `<p style="margin:0 0 18px;"><img src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.productName)}" width="416" style="display:block;width:100%;max-width:416px;height:auto;border-radius:8px;background:#f3f4f6;" /></p>`
    : "";
  const price = p.price ? `<p style="margin:0 0 20px;font-size:18px;font-weight:bold;">${escapeHtml(p.price)}</p>` : "";
  const button = template.showButton
    ? `<p style="margin:0 0 24px;"><a href="${url}" style="display:inline-block;padding:12px 22px;background:#111827;color:#ffffff;text-decoration:none;border-radius:6px;font-weight:bold;">${escapeHtml(label)}</a></p>`
    : "";
  const body = `<p style="margin:0 0 6px;font-size:13px;font-weight:bold;letter-spacing:.04em;text-transform:uppercase;color:#15803d;">Back in stock</p>
<h1 style="margin:0 0 14px;font-size:22px;line-height:1.3;">${escapeHtml(heading)}</h1>
${image}${messageHtml(message, p, link)}
${price}${button}
<p style="margin:0;font-size:12px;line-height:1.5;color:#8a8f9c;">You asked ${escapeHtml(p.shopName)} to tell you when this was back. This is a one-time email; we won't write again about it.</p>`;
  return {
    subject,
    html: layout(p.shopName, body),
    text: [
      heading,
      "",
      fillText(message, p, p.productUrl),
      ...(p.price ? ["", `Price: ${p.price}`] : []),
      ...(template.showButton ? ["", `${label}: ${p.productUrl}`] : []),
      "",
      `You asked ${p.shopName} to tell you when this was back. This is a one-time email.`,
    ].join("\n"),
  };
}
