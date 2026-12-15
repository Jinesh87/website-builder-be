/**
 * The "Custom HTML" design: the owner's own email HTML. It's cleaned of anything that runs code or
 * collects input, which mail apps block anyway and spam filters punish, and always carries an
 * unsubscribe link: where the owner put {{unsubscribe_url}}, or else in a small footer we add.
 */
import * as cheerio from "cheerio";
import { escapeHtml, type RenderedEmail } from "../email/templates/email.templates.js";

/** About 200 KB; Gmail cuts emails off at 102 KB of HTML anyway, so real ones stay well under. */
export const CUSTOM_HTML_MAX = 200_000;

const UNSUBSCRIBE_TAG = /\{\{\s*unsubscribe_url\s*\}\}/gi;
const UNSAFE_ELEMENTS = "script, noscript, iframe, frame, frameset, object, embed, applet, form, input, button, select, textarea, base, meta[http-equiv]";
const URL_ATTRIBUTES = ["href", "src", "background", "action", "formaction", "xlink:href", "poster"];
const BLOCKS = "p, div, h1, h2, h3, h4, h5, h6, tr, li, table, blockquote, section, article, header, footer";

type Params = { siteName: string; siteUrl: string; subject: string; html: string; unsubscribeUrl: string };

function safeUrl(name: string, value: string, tag: string): boolean {
  const url = value.replace(/[\s\u0000-\u001f]+/g, "").toLowerCase();
  if (url.startsWith("javascript:") || url.startsWith("vbscript:")) return false;
  // A picture may be inlined; nothing else may be.
  if (url.startsWith("data:")) return tag === "img" && name === "src" && url.startsWith("data:image/");
  return true;
}

function clean($: cheerio.CheerioAPI): void {
  $(UNSAFE_ELEMENTS).remove();
  $("*").each((_, node) => {
    if (node.type !== "tag") return;
    for (const [name, value] of Object.entries(node.attribs)) {
      const lower = name.toLowerCase();
      if (lower.startsWith("on") || lower === "srcdoc" || (URL_ATTRIBUTES.includes(lower) && !safeUrl(lower, value, node.name))) {
        $(node).removeAttr(name);
      }
    }
  });
}

function footer(siteName: string, siteUrl: string): string {
  const site = escapeHtml(siteName);
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="padding:16px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:#7a8090;text-align:center;">
  You're receiving this because you subscribed on <a href="${escapeHtml(siteUrl)}" style="color:#7a8090;">${site}</a>.<br/>
  <a href="{{unsubscribe_url}}" style="color:#7a8090;">Unsubscribe</a>
</td></tr></table>`;
}

/** The readable words of the email, with links written out, for mail apps that show plain text. */
function plainText($: cheerio.CheerioAPI): string {
  $("head, style, title").remove();
  $("br").replaceWith("\n");
  $("a[href]").each((_, node) => {
    const link = $(node);
    const href = link.attr("href") ?? "";
    const words = link.text().trim();
    if (/^https?:/i.test(href) && words && words !== href) link.text(`${words} (${href})`);
  });
  $(BLOCKS).each((_, node) => void $(node).append("\n"));
  return $("body")
    .text()
    .split("\n")
    .map((line) => line.replace(/[ \t ]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function customNewsletterEmail({ siteName, siteUrl, subject, html, unsubscribeUrl }: Params): RenderedEmail {
  const $ = cheerio.load(html);
  clean($);
  UNSUBSCRIBE_TAG.lastIndex = 0;
  if (!UNSUBSCRIBE_TAG.test($.html())) $("body").append(footer(siteName, siteUrl));
  const finished = $.html().replace(UNSUBSCRIBE_TAG, escapeHtml(unsubscribeUrl));
  return { subject, html: finished, text: plainText(cheerio.load(finished)) };
}
