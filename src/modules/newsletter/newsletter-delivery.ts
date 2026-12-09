/** Renders a newsletter for one reader and sends it through the account chosen when sending started. */
import { AppError } from "../../common/errors/AppError.js";
import { prisma } from "../../config/prisma.js";
import { NewsletterSender, type Prisma } from "../../generated/prisma/client.js";
import { clientEmailService } from "../email/services/client-email.service.js";
import { emailService } from "../email/services/email.service.js";
import { websiteInbox } from "../website-enquiries/website-enquiry-mail.js";
import { newsletterEmail } from "./newsletter-emails.js";
import { siteHomeUrl, siteUrlSelect, unsubscribeHeaders, unsubscribeUrl } from "./newsletter-links.js";
import { siteNameOf } from "./newsletter-subscribe.service.js";
import type { CampaignContent } from "./newsletter.types.js";

const siteSelect = { id: true, clientId: true, name: true, businessName: true, contactEmail: true, ...siteUrlSelect } as const;

export type NewsletterSite = Prisma.WebsiteGetPayload<{ select: typeof siteSelect }> & { replyTo: string | undefined };

export async function loadNewsletterSite(websiteId: string): Promise<NewsletterSite> {
  const site = await prisma.website.findUniqueOrThrow({ where: { id: websiteId }, select: siteSelect });
  return { ...site, replyTo: (await websiteInbox(site)) ?? undefined };
}

/** `token` is the reader's own; null for a test send, whose unsubscribe link just opens the website. */
export async function deliverNewsletter(
  site: NewsletterSite,
  sender: NewsletterSender,
  to: string,
  content: CampaignContent,
  token: string | null,
): Promise<void> {
  const siteUrl = siteHomeUrl(site);
  const email = newsletterEmail({
    siteName: siteNameOf(site),
    siteUrl,
    content,
    unsubscribeUrl: token ? unsubscribeUrl(token) : siteUrl,
  });
  const headers = token ? unsubscribeHeaders(token) : undefined;
  if (sender === NewsletterSender.OWN_ACCOUNT) {
    const sent = await clientEmailService.sendRendered(site.clientId, { to, replyTo: site.replyTo, email, headers });
    if (!sent) throw new AppError(409, "Your own email account was switched off while sending.", "EMAIL_ACCOUNT_OFF");
    return;
  }
  await emailService.sendRendered({ to, ...email, replyTo: site.replyTo, fromName: siteNameOf(site), headers });
}
