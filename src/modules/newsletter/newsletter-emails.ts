/** The two emails a subscriber gets: "you're subscribed", and the newsletters themselves. */
import { escapeHtml, layout, type RenderedEmail } from "../email/templates/email.templates.js";
import type { CampaignContent } from "./newsletter.types.js";

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function button(label: string, href: string): string {
  return `<a href="${escapeHtml(href)}" style="display:inline-block;padding:12px 22px;background:#111827;color:#ffffff;text-decoration:none;border-radius:6px;font-weight:bold;font-size:14px;">${escapeHtml(label)}</a>`;
}

/** Sent the moment someone subscribes on the website. */
export function welcomeEmail(params: { siteName: string; siteUrl: string; unsubscribeUrl: string }): RenderedEmail {
  const site = oneLine(params.siteName);
  return {
    subject: `You're subscribed to ${site}`,
    html: layout(
      site,
      `<h1 style="margin:0 0 12px;font-size:20px;">You're subscribed!</h1>
       <p style="margin:0 0 20px;line-height:1.5;color:#4b5160;">Thanks for signing up for news from <strong>${escapeHtml(site)}</strong>. We'll email you our latest news and offers.</p>
       <p style="margin:0 0 24px;">${button("Visit our website", params.siteUrl)}</p>
       <p style="margin:0;font-size:12px;line-height:1.5;color:#7a8090;">Didn't sign up, or changed your mind? <a href="${escapeHtml(params.unsubscribeUrl)}" style="color:#7a8090;">Unsubscribe</a></p>`,
    ),
    text: `You're subscribed!\n\nThanks for signing up for news from ${site}. We'll email you our latest news and offers.\n\nVisit our website: ${params.siteUrl}\n\nDidn't sign up, or changed your mind? Unsubscribe: ${params.unsubscribeUrl}`,
  };
}

/** Paragraphs from plain text: blank lines split paragraphs, single line breaks are kept. */
function paragraphs(body: string): string {
  return body
    .trim()
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map(
      (block) =>
        `<p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:#1f2937;word-break:break-word;">${escapeHtml(block).replace(/\n/g, "<br/>")}</p>`,
    )
    .join("");
}

export function newsletterEmail(params: {
  siteName: string;
  siteUrl: string;
  content: CampaignContent;
  unsubscribeUrl: string;
}): RenderedEmail {
  const site = oneLine(params.siteName);
  const { content } = params;
  const heading = content.heading?.trim();
  const image = content.imageUrl?.trim();
  const action = content.buttonLabel?.trim() && content.buttonUrl?.trim() ? { label: content.buttonLabel.trim(), href: content.buttonUrl.trim() } : null;

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:24px 12px;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#1a1d23;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr><td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #e3e5ea;border-radius:8px;">
          <tr><td style="padding:24px 32px 0;">
            <a href="${escapeHtml(params.siteUrl)}" style="font-weight:bold;font-size:16px;color:#111827;text-decoration:none;">${escapeHtml(site)}</a>
          </td></tr>
          ${image ? `<tr><td style="padding:20px 32px 0;"><img src="${escapeHtml(image)}" alt="" width="536" style="display:block;width:100%;max-width:536px;height:auto;border-radius:6px;" /></td></tr>` : ""}
          <tr><td style="padding:20px 32px 8px;">
            ${heading ? `<h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#111827;">${escapeHtml(heading)}</h1>` : ""}
            ${paragraphs(content.body)}
            ${action ? `<p style="margin:8px 0 24px;">${button(action.label, action.href)}</p>` : ""}
          </td></tr>
        </table>
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
          <tr><td style="padding:16px 32px;font-size:12px;line-height:1.5;color:#7a8090;text-align:center;">
            You're receiving this because you subscribed on <a href="${escapeHtml(params.siteUrl)}" style="color:#7a8090;">${escapeHtml(site)}</a>.<br/>
            <a href="${escapeHtml(params.unsubscribeUrl)}" style="color:#7a8090;">Unsubscribe</a>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;

  const text = [
    site,
    heading,
    content.body.trim(),
    action && `${action.label}: ${action.href}`,
    `---\nYou're receiving this because you subscribed on ${site} (${params.siteUrl}).\nUnsubscribe: ${params.unsubscribeUrl}`,
  ]
    .filter(Boolean)
    .join("\n\n");

  return { subject: oneLine(content.subject), html, text };
}
