/**
 * A shop's offer templates. Every text edit is a new version submitted to Meta as its own template, so the
 * newest approved version keeps sending while an edit is in review. Each shop starts with a "Single product"
 * template using the built-in text.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { ShopWhatsAppTemplate, ShopWhatsAppTemplateVersion } from "../../../generated/prisma/client.js";
import { listTemplates, type TemplateStatus } from "../../whatsapp/services/whatsapp-cloud.client.js";
import { createTemplateWithComponents, uploadTemplateSample, type ShopCloudCredentials } from "./shop-whatsapp-cloud.js";
import { fieldError, shopWhatsAppConfigService } from "./shop-whatsapp-config.service.js";
import { firstImageId, whatsappImageFromMedia } from "./shop-whatsapp-image.js";
import {
  cardCountProblem,
  DEFAULT_TEXT,
  MAX_CARDS,
  OFFER_LANGUAGE,
  offerMetaName,
  offerTemplateComponents,
  offerTextProblem,
  PLACEHOLDERS,
  type OfferPlaceholder,
  type OfferTemplateKind,
} from "./shop-whatsapp-offer-template.js";
import { shopSite } from "./shop-whatsapp-site.js";

export type OfferTemplateStatus = "NOT_SUBMITTED" | "APPROVED" | "PENDING" | "REJECTED" | "PAUSED" | "DISABLED" | "UNKNOWN";

export type OfferTemplateVersionView = {
  version: number;
  metaName: string;
  body: string;
  cardBody: string | null;
  status: OfferTemplateStatus;
  rejectedReason: string | null;
  /** The site address moved (e.g. a custom domain went live) since this version was submitted. */
  linkOutdated: boolean;
  createdAt: string;
};

export type OfferTemplateView = {
  id: string;
  label: string;
  kind: OfferTemplateKind;
  cardCount: number;
  /** The newest text: what the editor shows. */
  latest: OfferTemplateVersionView;
  /** The version offers send with now; null until one is approved. */
  live: OfferTemplateVersionView | null;
  placeholders: { body: OfferPlaceholder[]; card: OfferPlaceholder[] };
  defaults: { body: string; cardBody: string | null };
};

export type OfferKindInfo = { placeholders: { body: OfferPlaceholder[]; card: OfferPlaceholder[] }; defaults: { body: string; cardBody: string | null } };

export type OfferTemplatesView = {
  templates: OfferTemplateView[];
  statusError: string | null;
  /** What a new template of each kind starts with, for the "Add template" form. */
  kinds: Record<OfferTemplateKind, OfferKindInfo>;
  maxCards: number;
};

const KINDS: Record<OfferTemplateKind, OfferKindInfo> = {
  SINGLE: { placeholders: PLACEHOLDERS.SINGLE, defaults: DEFAULT_TEXT.SINGLE },
  CAROUSEL: { placeholders: PLACEHOLDERS.CAROUSEL, defaults: DEFAULT_TEXT.CAROUSEL },
};

export type NewOfferTemplateInput = { label: string; kind: OfferTemplateKind; cardCount: number; body: string; cardBody?: string | null };
export type OfferTextInput = { body: string; cardBody?: string | null };

const MAX_TEMPLATES = 30;
const NAME_RETRIES = 4;

type TemplateWithVersions = ShopWhatsAppTemplate & { versions: ShopWhatsAppTemplateVersion[] };

function versionView(row: ShopWhatsAppTemplateVersion, meta: Map<string, TemplateStatus>, siteBase: string): OfferTemplateVersionView {
  const found = meta.get(row.metaName);
  const status: OfferTemplateStatus = !row.submittedAt ? "NOT_SUBMITTED" : ((found?.status as OfferTemplateStatus | undefined) ?? "UNKNOWN");
  return {
    version: row.version,
    metaName: row.metaName,
    body: row.body,
    cardBody: row.cardBody,
    status,
    rejectedReason: found?.rejected_reason && found.rejected_reason !== "NONE" ? found.rejected_reason : null,
    linkOutdated: row.baseUrl !== siteBase,
    createdAt: row.createdAt.toISOString(),
  };
}

function templateView(template: TemplateWithVersions, meta: Map<string, TemplateStatus>, siteBase: string): OfferTemplateView {
  const versions = [...template.versions].sort((a, b) => b.version - a.version).map((row) => versionView(row, meta, siteBase));
  const kind = template.kind as OfferTemplateKind;
  return {
    id: template.id,
    label: template.label,
    kind,
    cardCount: template.cardCount,
    latest: versions[0]!,
    live: versions.find((version) => version.status === "APPROVED") ?? null,
    placeholders: PLACEHOLDERS[kind],
    defaults: DEFAULT_TEXT[kind],
  };
}

function checkText(kind: OfferTemplateKind, input: OfferTextInput): { body: string; cardBody: string | null } {
  const body = input.body.trim();
  const cardBody = kind === "CAROUSEL" ? (input.cardBody ?? "").trim() : null;
  const problem = offerTextProblem(kind, body, cardBody);
  if (problem) throw fieldError(problem.startsWith("Card text") ? "cardBody" : "body", problem.replace(/\.$/, ""));
  return { body, cardBody };
}

class ShopWhatsAppTemplatesService {
  private async load(websiteId: string): Promise<TemplateWithVersions[]> {
    return prisma.shopWhatsAppTemplate.findMany({
      where: { websiteId, archivedAt: null },
      orderBy: { createdAt: "asc" },
      include: { versions: true },
    });
  }

  private async loadOne(websiteId: string, templateId: string): Promise<TemplateWithVersions> {
    const template = await prisma.shopWhatsAppTemplate.findFirst({
      where: { id: templateId, websiteId, archivedAt: null },
      include: { versions: true },
    });
    if (!template) throw new AppError(404, "Template not found", "TEMPLATE_NOT_FOUND");
    return template;
  }

  /**
   * Every shop starts with the built-in single-product template (not yet submitted). A lock per website keeps
   * two page loads at the same moment from both creating it.
   */
  private async ensureDefault(websiteId: string, clientId: string): Promise<void> {
    if (await prisma.shopWhatsAppTemplate.count({ where: { websiteId } })) return;
    const site = await shopSite(websiteId);
    await prisma.$transaction(async (tx) => {
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${`shop-whatsapp-default:${websiteId}`}))`;
      if (await tx.shopWhatsAppTemplate.count({ where: { websiteId } })) return;
      const template = await tx.shopWhatsAppTemplate.create({
        data: { websiteId, clientId, label: "Single product", kind: "SINGLE", cardCount: 1 },
      });
      await tx.shopWhatsAppTemplateVersion.create({
        data: { templateId: template.id, version: 1, metaName: offerMetaName(template.id, 1), ...DEFAULT_TEXT.SINGLE, baseUrl: site.baseUrl },
      });
    });
  }

  /** Meta's review statuses by template name; an empty map when they can't be read. */
  private async metaStatuses(websiteId: string): Promise<{ meta: Map<string, TemplateStatus>; error: string | null }> {
    const config = await shopWhatsAppConfigService.load(websiteId);
    if (!config) return { meta: new Map(), error: null };
    try {
      const { creds } = await shopWhatsAppConfigService.credentials(websiteId);
      return { meta: new Map((await listTemplates(creds)).map((template) => [template.name, template])), error: null };
    } catch (error) {
      return { meta: new Map(), error: error instanceof Error ? error.message : "Couldn't read the template status." };
    }
  }

  async list(websiteId: string, clientId: string): Promise<OfferTemplatesView> {
    await this.ensureDefault(websiteId, clientId);
    const [templates, site, { meta, error }] = await Promise.all([this.load(websiteId), shopSite(websiteId), this.metaStatuses(websiteId)]);
    return { templates: templates.map((template) => templateView(template, meta, site.baseUrl)), statusError: error, kinds: KINDS, maxCards: MAX_CARDS };
  }

  /** The template and the version offers send with now. */
  async live(websiteId: string, templateId: string): Promise<{ template: TemplateWithVersions; version: ShopWhatsAppTemplateVersion }> {
    const template = await this.loadOne(websiteId, templateId);
    const { meta, error } = await this.metaStatuses(websiteId);
    if (error) throw new AppError(502, error, "WHATSAPP_API_ERROR");
    const version = [...template.versions]
      .sort((a, b) => b.version - a.version)
      .find((row) => row.submittedAt && meta.get(row.metaName)?.status === "APPROVED");
    if (!version) throw new AppError(400, `Meta hasn't approved "${template.label}" yet.`, "TEMPLATE_NOT_APPROVED");
    return { template, version };
  }

  /** Meta reviews with a sample header photo: the newest product photo is used. */
  private async sampleHandle(websiteId: string, clientId: string, creds: ShopCloudCredentials): Promise<string> {
    const products = await prisma.product.findMany({
      where: { websiteId },
      orderBy: { updatedAt: "desc" },
      take: 30,
      select: { images: true, variants: { select: { images: true } } },
    });
    for (const product of products) {
      const mediaId = firstImageId(product);
      const image = mediaId ? await whatsappImageFromMedia(mediaId, clientId) : null;
      if (image) return uploadTemplateSample(creds, image);
    }
    throw new AppError(400, "Add a photo to at least one product first. Meta reviews offers with a sample photo.", "NO_PRODUCT_PHOTO");
  }

  /** Sends one version to Meta. If its name is taken in this WhatsApp account, the next number is used. */
  private async submitVersion(websiteId: string, clientId: string, template: ShopWhatsAppTemplate, row: ShopWhatsAppTemplateVersion) {
    const { creds } = await shopWhatsAppConfigService.credentials(websiteId);
    const site = await shopSite(websiteId);
    const handle = await this.sampleHandle(websiteId, clientId, creds);
    const shape = { kind: template.kind as OfferTemplateKind, cardCount: template.cardCount, body: row.body, cardBody: row.cardBody };
    let { version, metaName } = row;
    for (let attempt = 0; ; attempt += 1) {
      try {
        await createTemplateWithComponents(creds, {
          name: metaName,
          language: OFFER_LANGUAGE,
          category: "MARKETING",
          components: offerTemplateComponents(shape, site.baseUrl, handle),
        });
        break;
      } catch (error) {
        const taken = error instanceof Error && /already exists/i.test(error.message);
        if (!taken || attempt >= NAME_RETRIES) throw error;
        const highest = await prisma.shopWhatsAppTemplateVersion.aggregate({ where: { templateId: template.id }, _max: { version: true } });
        version = Math.max(version, highest._max.version ?? 0) + 1;
        metaName = offerMetaName(template.id, version);
      }
    }
    await prisma.shopWhatsAppTemplateVersion.update({
      where: { id: row.id },
      data: { version, metaName, baseUrl: site.baseUrl, submittedAt: new Date() },
    });
  }

  private async addVersion(template: TemplateWithVersions, text: { body: string; cardBody: string | null }, baseUrl: string) {
    const version = Math.max(0, ...template.versions.map((row) => row.version)) + 1;
    return prisma.shopWhatsAppTemplateVersion.create({
      data: { templateId: template.id, version, metaName: offerMetaName(template.id, version), ...text, baseUrl },
    });
  }

  async create(websiteId: string, clientId: string, input: NewOfferTemplateInput): Promise<OfferTemplatesView> {
    await shopWhatsAppConfigService.credentials(websiteId);
    const cardCount = input.kind === "SINGLE" ? 1 : input.cardCount;
    const countProblem = cardCountProblem(input.kind, cardCount);
    if (countProblem) throw fieldError("cardCount", countProblem.replace(/\.$/, ""));
    const text = checkText(input.kind, input);
    if ((await prisma.shopWhatsAppTemplate.count({ where: { websiteId, archivedAt: null } })) >= MAX_TEMPLATES) {
      throw new AppError(400, `A shop can keep up to ${MAX_TEMPLATES} templates. Remove one you no longer use.`, "TOO_MANY_TEMPLATES");
    }
    const site = await shopSite(websiteId);
    const template = await prisma.shopWhatsAppTemplate.create({
      data: { websiteId, clientId, label: input.label.trim(), kind: input.kind, cardCount },
      include: { versions: true },
    });
    const row = await this.addVersion(template, text, site.baseUrl);
    await this.submitVersion(websiteId, clientId, template, row);
    return this.list(websiteId, clientId);
  }

  /** A new text: saved as the next version and submitted for review. */
  async edit(websiteId: string, clientId: string, templateId: string, input: OfferTextInput): Promise<OfferTemplatesView> {
    const template = await this.loadOne(websiteId, templateId);
    const text = checkText(template.kind as OfferTemplateKind, input);
    await shopWhatsAppConfigService.credentials(websiteId);
    const site = await shopSite(websiteId);
    const row = await this.addVersion(template, text, site.baseUrl);
    await this.submitVersion(websiteId, clientId, template, row);
    return this.list(websiteId, clientId);
  }

  /** Submits the newest text: as it is when it was never sent, else as a fresh version (after a rejection or a site move). */
  async submit(websiteId: string, clientId: string, templateId: string): Promise<OfferTemplatesView> {
    const template = await this.loadOne(websiteId, templateId);
    const latest = [...template.versions].sort((a, b) => b.version - a.version)[0]!;
    if (latest.submittedAt) {
      const site = await shopSite(websiteId);
      const row = await this.addVersion(template, { body: latest.body, cardBody: latest.cardBody }, site.baseUrl);
      await this.submitVersion(websiteId, clientId, template, row);
    } else {
      await this.submitVersion(websiteId, clientId, template, latest);
    }
    return this.list(websiteId, clientId);
  }

  async rename(websiteId: string, clientId: string, templateId: string, label: string): Promise<OfferTemplatesView> {
    await this.loadOne(websiteId, templateId);
    await prisma.shopWhatsAppTemplate.update({ where: { id: templateId }, data: { label: label.trim() } });
    return this.list(websiteId, clientId);
  }

  /** Hidden from the list; past offers keep pointing at it. The templates stay at Meta. */
  async remove(websiteId: string, clientId: string, templateId: string): Promise<OfferTemplatesView> {
    await this.loadOne(websiteId, templateId);
    await prisma.shopWhatsAppTemplate.update({ where: { id: templateId }, data: { archivedAt: new Date() } });
    return this.list(websiteId, clientId);
  }
}

export const shopWhatsAppTemplatesService = new ShopWhatsAppTemplatesService();
