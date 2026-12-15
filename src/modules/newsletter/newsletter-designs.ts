/**
 * The newsletter email designs. Each uses plain inline styles and tables so it looks the same in Gmail,
 * Outlook and phone mail apps. Most carry the website's logo and brand colour; "personal" is deliberately
 * plain, like a letter from a person, which Gmail is more likely to put in the main inbox than in Promotions.
 */
import { escapeHtml, type RenderedEmail } from "../email/templates/email.templates.js";
import { customNewsletterEmail } from "./newsletter-custom-html.js";
import type { CampaignContent, NewsletterDesign } from "./newsletter.types.js";

export const NEWSLETTER_DESIGNS = ["newsletter", "personal", "promotion", "announcement", "event", "custom"] as const satisfies readonly NewsletterDesign[];

export type EmailBrand = {
  siteName: string;
  siteUrl: string;
  /** Hex colour from the website theme; anything else falls back to near-black. */
  color: string | null;
  logoUrl: string | null;
};

type Params = { brand: EmailBrand; content: CampaignContent; unsubscribeUrl: string };

const FALLBACK = "#111827";

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function brandColor(color: string | null): string {
  return color && /^#[0-9a-f]{6}$/i.test(color.trim()) ? color.trim() : FALLBACK;
}

/** Black or white, whichever reads better on the colour. */
function textOn(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.6 ? "#111827" : "#ffffff";
}

/** The colour mixed with white: `amount` 0.9 = a very light tint. */
function tint(hex: string, amount: number): string {
  const mixed = [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) + (255 - parseInt(hex.slice(i, i + 2), 16)) * amount));
  return `#${mixed.map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}

function paragraphs(body: string, color = "#1f2937"): string {
  return body
    .trim()
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map(
      (block) =>
        `<p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:${color};word-break:break-word;">${escapeHtml(block).replace(/\n/g, "<br/>")}</p>`,
    )
    .join("");
}

function button(label: string, href: string, color: string, wide = false): string {
  return `<a href="${escapeHtml(href)}" style="display:inline-block;padding:13px ${wide ? 34 : 24}px;background:${color};color:${textOn(color)};text-decoration:none;border-radius:6px;font-weight:bold;font-size:15px;">${escapeHtml(label)}</a>`;
}

function logoRow(brand: EmailBrand, align: "left" | "center" = "left"): string {
  const name = escapeHtml(oneLine(brand.siteName));
  const inner = brand.logoUrl
    ? `<img src="${escapeHtml(brand.logoUrl)}" alt="${name}" height="40" style="display:inline-block;height:40px;width:auto;max-width:200px;border:0;" />`
    : `<span style="font-weight:bold;font-size:17px;color:#111827;">${name}</span>`;
  return `<tr><td align="${align}" style="padding:24px 32px 0;"><a href="${escapeHtml(brand.siteUrl)}" style="text-decoration:none;">${inner}</a></td></tr>`;
}

function imageRow(url: string | null | undefined, padTop = 20): string {
  const image = url?.trim();
  return image
    ? `<tr><td style="padding:${padTop}px 32px 0;"><img src="${escapeHtml(image)}" alt="" width="536" style="display:block;width:100%;max-width:536px;height:auto;border-radius:6px;" /></td></tr>`
    : "";
}

function actionOf(content: CampaignContent): { label: string; href: string } | null {
  const label = content.buttonLabel?.trim();
  const href = content.buttonUrl?.trim();
  return label && href ? { label, href } : null;
}

function frame(brand: EmailBrand, inner: string, unsubscribeUrl: string, topBar: string | null): string {
  const site = escapeHtml(oneLine(brand.siteName));
  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px 12px;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#1a1d23;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr><td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #e3e5ea;border-radius:8px;overflow:hidden;">
          ${topBar ? `<tr><td style="height:5px;line-height:5px;font-size:0;background:${topBar};">&nbsp;</td></tr>` : ""}
          ${inner}
        </table>
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
          <tr><td style="padding:16px 32px;font-size:12px;line-height:1.5;color:#7a8090;text-align:center;">
            You're receiving this because you subscribed on <a href="${escapeHtml(brand.siteUrl)}" style="color:#7a8090;">${site}</a>.<br/>
            <a href="${escapeHtml(unsubscribeUrl)}" style="color:#7a8090;">Unsubscribe</a>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;
}

/** Heading, picture, message and a button. */
function newsletterDesign({ brand, content, unsubscribeUrl }: Params): string {
  const color = brandColor(brand.color);
  const heading = content.heading?.trim();
  const action = actionOf(content);
  return frame(
    brand,
    `${logoRow(brand)}
          ${imageRow(content.imageUrl)}
          <tr><td style="padding:20px 32px 8px;">
            ${heading ? `<h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#111827;">${escapeHtml(heading)}</h1>` : ""}
            ${paragraphs(content.body)}
            ${action ? `<p style="margin:8px 0 24px;">${button(action.label, action.href, color)}</p>` : ""}
          </td></tr>`,
    unsubscribeUrl,
    color,
  );
}

/** A brand-coloured band with the offer, a coupon code box and a big button. */
function promotionDesign({ brand, content, unsubscribeUrl }: Params): string {
  const color = brandColor(brand.color);
  const ink = textOn(color);
  const heading = content.heading?.trim();
  const code = content.couponCode?.trim();
  const action = actionOf(content);
  return frame(
    brand,
    `${logoRow(brand, "center")}
          <tr><td style="padding:20px 32px 0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${color};border-radius:8px;">
              <tr><td align="center" style="padding:32px 24px;">
                ${heading ? `<h1 style="margin:0;font-size:30px;line-height:1.2;color:${ink};">${escapeHtml(heading)}</h1>` : ""}
              </td></tr>
            </table>
          </td></tr>
          ${imageRow(content.imageUrl)}
          <tr><td align="center" style="padding:22px 32px 8px;text-align:center;">
            ${paragraphs(content.body)}
            ${
              code
                ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:4px auto 20px;"><tr><td align="center" style="padding:12px 26px;border:2px dashed ${color};border-radius:8px;background:${tint(color, 0.92)};">
                <div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#4b5160;">Use code</div>
                <div style="margin-top:4px;font-size:24px;font-weight:bold;letter-spacing:2px;color:#111827;font-family:'Courier New',monospace;">${escapeHtml(code)}</div>
              </td></tr></table>`
                : ""
            }
            ${action ? `<p style="margin:4px 0 26px;">${button(action.label, action.href, color, true)}</p>` : ""}
          </td></tr>`,
    unsubscribeUrl,
    null,
  );
}

/** A short notice: the heading sits in a highlighted band. */
function announcementDesign({ brand, content, unsubscribeUrl }: Params): string {
  const color = brandColor(brand.color);
  const heading = content.heading?.trim();
  const action = actionOf(content);
  return frame(
    brand,
    `${logoRow(brand)}
          ${
            heading
              ? `<tr><td style="padding:20px 32px 0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${tint(color, 0.9)};border-left:5px solid ${color};border-radius:6px;">
              <tr><td style="padding:16px 20px;">
                <div style="font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:${color};">Announcement</div>
                <h1 style="margin:6px 0 0;font-size:21px;line-height:1.3;color:#111827;">${escapeHtml(heading)}</h1>
              </td></tr>
            </table>
          </td></tr>`
              : ""
          }
          ${imageRow(content.imageUrl)}
          <tr><td style="padding:20px 32px 8px;">
            ${paragraphs(content.body)}
            ${action ? `<p style="margin:8px 0 24px;">${button(action.label, action.href, color)}</p>` : ""}
          </td></tr>`,
    unsubscribeUrl,
    null,
  );
}

/** An event or festival greeting: picture first, then the heading, a when-and-where box and the message. */
function eventDesign({ brand, content, unsubscribeUrl }: Params): string {
  const color = brandColor(brand.color);
  const heading = content.heading?.trim();
  const details = content.eventDetails?.trim();
  const action = actionOf(content);
  return frame(
    brand,
    `${logoRow(brand, "center")}
          ${imageRow(content.imageUrl)}
          <tr><td align="center" style="padding:22px 32px 8px;text-align:center;">
            ${heading ? `<h1 style="margin:0 0 14px;font-size:26px;line-height:1.25;color:${color};">${escapeHtml(heading)}</h1>` : ""}
            ${
              details
                ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto 18px;"><tr><td align="center" style="padding:10px 20px;border-radius:999px;background:${tint(color, 0.9)};font-size:15px;font-weight:bold;color:#111827;">${escapeHtml(details)}</td></tr></table>`
                : ""
            }
            ${paragraphs(content.body)}
            ${action ? `<p style="margin:8px 0 26px;">${button(action.label, action.href, color, true)}</p>` : ""}
          </td></tr>`,
    unsubscribeUrl,
    color,
  );
}

/**
 * Looks like an ordinary email someone typed: no logo, coloured bands or button. The link is plain
 * text and it's signed with the website's name.
 */
function personalDesign({ brand, content, unsubscribeUrl }: Params): string {
  const site = escapeHtml(oneLine(brand.siteName));
  const heading = content.heading?.trim();
  const image = content.imageUrl?.trim();
  const action = actionOf(content);
  const text = "font-size:15px;line-height:1.6;color:#222222;";
  return `<!doctype html>
<html>
  <body style="margin:0;padding:16px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#222222;">
    <div style="max-width:600px;">
      ${heading ? `<p style="margin:0 0 16px;${text}font-weight:bold;">${escapeHtml(heading)}</p>` : ""}
      ${paragraphs(content.body, "#222222")}
      ${image ? `<p style="margin:0 0 16px;"><img src="${escapeHtml(image)}" alt="" style="display:block;max-width:100%;height:auto;border:0;" /></p>` : ""}
      ${action ? `<p style="margin:0 0 16px;${text}"><a href="${escapeHtml(action.href)}" style="color:#1a56db;">${escapeHtml(action.label)}</a></p>` : ""}
      <p style="margin:24px 0 0;${text}">${site}</p>
      <p style="margin:32px 0 0;font-size:12px;line-height:1.5;color:#888888;">
        You're receiving this because you subscribed on <a href="${escapeHtml(brand.siteUrl)}" style="color:#888888;">${site}</a>.
        <a href="${escapeHtml(unsubscribeUrl)}" style="color:#888888;">Unsubscribe</a>
      </p>
    </div>
  </body>
</html>`;
}

const RENDER: Record<Exclude<NewsletterDesign, "custom">, (params: Params) => string> = {
  newsletter: newsletterDesign,
  personal: personalDesign,
  promotion: promotionDesign,
  announcement: announcementDesign,
  event: eventDesign,
};

export function isNewsletterDesign(value: unknown): value is NewsletterDesign {
  return typeof value === "string" && (NEWSLETTER_DESIGNS as readonly string[]).includes(value);
}

/** The finished email for one reader, in the newsletter's design. */
export function designedNewsletterEmail(params: Params): RenderedEmail {
  const { brand, content } = params;
  const design = isNewsletterDesign(content.design) ? content.design : "newsletter";
  const site = oneLine(brand.siteName);
  if (design === "custom") {
    const html = content.customHtml ?? "";
    return customNewsletterEmail({ siteName: site, siteUrl: brand.siteUrl, subject: oneLine(content.subject), html, unsubscribeUrl: params.unsubscribeUrl });
  }
  const action = actionOf(content);
  const text = [
    site,
    content.heading?.trim(),
    design === "event" && content.eventDetails?.trim(),
    content.body.trim(),
    design === "promotion" && content.couponCode?.trim() && `Use code: ${content.couponCode.trim()}`,
    action && `${action.label}: ${action.href}`,
    `---\nYou're receiving this because you subscribed on ${site} (${brand.siteUrl}).\nUnsubscribe: ${params.unsubscribeUrl}`,
  ]
    .filter(Boolean)
    .join("\n\n");
  return { subject: oneLine(content.subject), html: RENDER[design](params), text };
}
