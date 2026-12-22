import { escapeHtml } from "./invoice-html-format.js";

/** The terms at the foot of an Accounts invoice or quotation, under a heading. Nothing when there are none. */
export function termsHtml(terms: string | null | undefined): string {
  const text = terms?.trim();
  if (!text) return "";
  return `<div style="margin-top:20px;border-top:1px solid #e3e5ea;padding-top:12px;font-size:11px;line-height:1.55;color:#4b5160;">
    <div style="font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#7a8090;margin-bottom:6px;">Terms and conditions</div>
    <div>${escapeHtml(text).replace(/\n/g, "<br/>")}</div>
  </div>`;
}
