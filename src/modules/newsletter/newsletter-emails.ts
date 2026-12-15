/** The "you're subscribed" email. Newsletters themselves are in newsletter-designs.ts. */
import { escapeHtml, layout, type RenderedEmail } from "../email/templates/email.templates.js";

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
