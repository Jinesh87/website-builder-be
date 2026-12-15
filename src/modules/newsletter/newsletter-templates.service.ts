/** The owner's own newsletter templates: a newsletter saved under a name, to start new ones from. */
import { AppError } from "../../common/errors/AppError.js";
import { prisma } from "../../config/prisma.js";
import type { NewsletterTemplate } from "../../generated/prisma/client.js";
import { contentData } from "./newsletter-campaigns.service.js";
import type { CampaignContent, TemplateView } from "./newsletter.types.js";

/** Plenty for a small business; keeps the "Start from" list short. */
const MAX_TEMPLATES = 50;

function toView(row: NewsletterTemplate): TemplateView {
  return {
    id: row.id,
    name: row.name,
    design: row.design,
    subject: row.subject,
    heading: row.heading,
    body: row.body,
    imageUrl: row.imageUrl,
    buttonLabel: row.buttonLabel,
    buttonUrl: row.buttonUrl,
    couponCode: row.couponCode,
    eventDetails: row.eventDetails,
    customHtml: row.customHtml,
    createdAt: row.createdAt.toISOString(),
  };
}

export class NewsletterTemplatesService {
  async list(websiteId: string): Promise<TemplateView[]> {
    const rows = await prisma.newsletterTemplate.findMany({ where: { websiteId }, orderBy: { createdAt: "desc" }, take: MAX_TEMPLATES });
    return rows.map(toView);
  }

  async create(websiteId: string, clientId: string, input: CampaignContent & { name: string }, actorId: string): Promise<TemplateView> {
    const count = await prisma.newsletterTemplate.count({ where: { websiteId } });
    if (count >= MAX_TEMPLATES) {
      throw new AppError(409, `You can keep up to ${MAX_TEMPLATES} templates. Delete one you no longer use first.`, "NEWSLETTER_TEMPLATES_FULL");
    }
    const row = await prisma.newsletterTemplate.create({
      data: { websiteId, clientId, createdById: actorId, name: input.name.trim(), ...contentData(input) },
    });
    return toView(row);
  }

  async remove(websiteId: string, id: string): Promise<void> {
    const { count } = await prisma.newsletterTemplate.deleteMany({ where: { id, websiteId } });
    if (count === 0) throw new AppError(404, "Template not found", "NEWSLETTER_TEMPLATE_NOT_FOUND");
  }
}

export const newsletterTemplatesService = new NewsletterTemplatesService();
