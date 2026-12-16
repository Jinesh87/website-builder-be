/**
 * Shop → Stock alerts → Alert email: owners pick a ready-made template or save their own wording.
 * The worker asks activeFields() which wording a shop's back-in-stock emails use.
 */
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { RenderedEmail } from "../../email/templates/email.templates.js";
import { emailService } from "../../email/services/email.service.js";
import { hidesPrice } from "../../shop/utils/shop-price-request.js";
import { shopSite } from "../../shop-whatsapp/services/shop-whatsapp-site.js";
import type { StockAlertEmailSettings, StockAlertTemplateFields, StockAlertTemplateView } from "../types/shop-requests.types.js";
import { DEFAULT_TEMPLATE, MAX_TEMPLATES, presetById, STOCK_ALERT_PRESETS } from "../utils/stock-alert-templates.js";
import { stockAlertEmail, type StockAlertEmailParams } from "./stock-alert-email.js";
import { ALERT_PRODUCT_SELECT, alertEmailParams } from "./stock-alert-params.js";
import { WAITING } from "./stock-alert.service.js";

export type StockAlertTemplateInput = StockAlertTemplateFields & { name: string };

const TEMPLATE_SELECT = { id: true, name: true, subject: true, heading: true, message: true, buttonLabel: true, showButton: true } as const;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const NOT_FOUND = () => new AppError(404, "This template no longer exists.", "TEMPLATE_NOT_FOUND");

function fieldsOf(t: StockAlertTemplateFields): StockAlertTemplateFields {
  return { subject: t.subject, heading: t.heading, message: t.message, buttonLabel: t.buttonLabel, showButton: t.showButton };
}

async function clientIdOf(websiteId: string): Promise<string> {
  const website = await prisma.website.findUniqueOrThrow({ where: { id: websiteId }, select: { clientId: true } });
  return website.clientId;
}

export class StockAlertTemplateService {
  async settings(websiteId: string): Promise<StockAlertEmailSettings> {
    const [row, saved] = await Promise.all([
      prisma.shopStockAlertEmail.findUnique({ where: { websiteId }, select: { activeTemplate: true } }),
      prisma.shopStockAlertTemplate.findMany({ where: { websiteId }, orderBy: { createdAt: "asc" }, select: TEMPLATE_SELECT }),
    ]);
    const templates: StockAlertTemplateView[] = saved.map((t) => ({ ...t, preset: false }));
    const wanted = row?.activeTemplate ?? DEFAULT_TEMPLATE;
    const active = presetById(wanted) || templates.some((t) => t.id === wanted) ? wanted : DEFAULT_TEMPLATE;
    return { active, presets: STOCK_ALERT_PRESETS, templates };
  }

  /** The wording a shop's emails use now; the Standard one when nothing (valid) was chosen. */
  async activeFields(websiteId: string): Promise<StockAlertTemplateFields> {
    const row = await prisma.shopStockAlertEmail.findUnique({ where: { websiteId }, select: { activeTemplate: true } });
    const key = row?.activeTemplate ?? DEFAULT_TEMPLATE;
    const preset = presetById(key);
    if (preset) return fieldsOf(preset);
    const saved = await prisma.shopStockAlertTemplate.findFirst({ where: { id: key, websiteId }, select: TEMPLATE_SELECT });
    return fieldsOf(saved ?? STOCK_ALERT_PRESETS[0]);
  }

  async setActive(websiteId: string, template: string): Promise<StockAlertEmailSettings> {
    if (!presetById(template)) {
      if (!UUID.test(template)) throw NOT_FOUND();
      const exists = await prisma.shopStockAlertTemplate.count({ where: { id: template, websiteId } });
      if (!exists) throw NOT_FOUND();
    }
    const clientId = await clientIdOf(websiteId);
    await prisma.shopStockAlertEmail.upsert({
      where: { websiteId },
      create: { websiteId, clientId, activeTemplate: template },
      update: { activeTemplate: template },
    });
    return this.settings(websiteId);
  }

  async create(websiteId: string, input: StockAlertTemplateInput): Promise<StockAlertTemplateView> {
    if ((await prisma.shopStockAlertTemplate.count({ where: { websiteId } })) >= MAX_TEMPLATES) {
      throw new AppError(400, `You can save up to ${MAX_TEMPLATES} templates. Delete one to add another.`, "TOO_MANY_TEMPLATES");
    }
    const created = await prisma.shopStockAlertTemplate.create({
      data: { websiteId, clientId: await clientIdOf(websiteId), name: input.name, ...fieldsOf(input) },
      select: TEMPLATE_SELECT,
    });
    return { ...created, preset: false };
  }

  async update(websiteId: string, templateId: string, input: StockAlertTemplateInput): Promise<StockAlertTemplateView> {
    const result = await prisma.shopStockAlertTemplate.updateMany({
      where: { id: templateId, websiteId },
      data: { name: input.name, ...fieldsOf(input) },
    });
    if (result.count === 0) throw NOT_FOUND();
    const updated = await prisma.shopStockAlertTemplate.findUniqueOrThrow({ where: { id: templateId }, select: TEMPLATE_SELECT });
    return { ...updated, preset: false };
  }

  /** Deleting the template in use puts the shop back on Standard. */
  async remove(websiteId: string, templateId: string): Promise<void> {
    const result = await prisma.shopStockAlertTemplate.deleteMany({ where: { id: templateId, websiteId } });
    if (result.count === 0) throw NOT_FOUND();
    await prisma.shopStockAlertEmail.updateMany({ where: { websiteId, activeTemplate: templateId }, data: { activeTemplate: DEFAULT_TEMPLATE } });
  }

  /** The email as a shopper would get it, filled with one of the shop's own products. */
  async preview(websiteId: string, input: StockAlertTemplateFields): Promise<RenderedEmail> {
    return stockAlertEmail(await this.sampleParams(websiteId), input);
  }

  async sendTest(websiteId: string, input: StockAlertTemplateFields, actor: AuthUser): Promise<string> {
    if (!actor.email) throw new AppError(400, "Your account has no email address to send the test to.", "NO_EMAIL");
    const email = await this.preview(websiteId, input);
    const site = await shopSite(websiteId);
    await emailService.sendRendered({ to: actor.email, ...email, subject: `[Test] ${email.subject}`, fromName: site.name });
    return actor.email;
  }

  /** A product people are waiting for, else a recent listed one, else a made-up example. */
  private async sampleParams(websiteId: string): Promise<StockAlertEmailParams> {
    const site = await shopSite(websiteId);
    const waitedFor = await prisma.shopStockAlert.findFirst({
      where: { websiteId, status: WAITING },
      orderBy: { createdAt: "desc" },
      select: { productId: true },
    });
    const products = await prisma.product.findMany({
      where: waitedFor ? { id: waitedFor.productId } : { websiteId, listed: true },
      orderBy: { createdAt: "desc" },
      take: 10,
      select: ALERT_PRODUCT_SELECT,
    });
    // Prefer one whose price shows, so the preview has every detail filled in.
    const product = products.find((item) => !hidesPrice(item, item.website)) ?? products[0];
    const variant = product?.variants[0];
    if (product && variant) return alertEmailParams(product, variant, site);
    return {
      shopName: site.name,
      productName: "Cotton kurta",
      optionName: "M / Blue",
      price: "₹1,299.00",
      imageUrl: null,
      productUrl: `${site.baseUrl}/${site.productPageSlug}/cotton-kurta`,
    };
  }
}

export const stockAlertTemplateService = new StockAlertTemplateService();
