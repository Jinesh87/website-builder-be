import { escapeHtml } from "./invoice-html-format.js";

/** How to pay an Accounts invoice: the bank lines, and a UPI QR code for the amount due. */
export type InvoicePayTo = {
  lines: { label: string; value: string }[];
  /** A PNG data URL of the UPI QR code; null without a UPI ID. */
  qrDataUrl: string | null;
  qrCaption: string | null;
};

export function paymentHtml(payTo: InvoicePayTo | null | undefined): string {
  if (!payTo || payTo.lines.length === 0) return "";
  const rows = payTo.lines
    .map(
      (line) =>
        `<tr><td style="padding:2px 16px 2px 0;color:#7a8090;white-space:nowrap;">${escapeHtml(line.label)}</td><td style="padding:2px 0;color:#1a1d23;font-weight:500;">${escapeHtml(line.value)}</td></tr>`,
    )
    .join("");
  const qr = payTo.qrDataUrl
    ? `<div style="text-align:center;flex-shrink:0;">
        <img src="${payTo.qrDataUrl}" alt="UPI QR code" width="120" height="120" style="display:block;width:120px;height:120px;" />
        <div style="font-size:11px;color:#4b5160;margin-top:4px;">${escapeHtml(payTo.qrCaption ?? "")}</div>
      </div>`
    : "";
  return `<div style="margin-top:20px;border-top:1px solid #e3e5ea;padding-top:12px;display:flex;justify-content:space-between;align-items:flex-start;gap:24px;page-break-inside:avoid;">
    <div>
      <div style="font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#7a8090;margin-bottom:6px;">How to pay</div>
      <table style="border-collapse:collapse;font-size:12px;line-height:1.5;">${rows}</table>
    </div>
    ${qr}
  </div>`;
}
