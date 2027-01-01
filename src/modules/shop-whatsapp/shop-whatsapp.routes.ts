import express, { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { AppError } from "../../common/errors/AppError.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { decryptSecret } from "../../common/utils/secret-box.js";
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { isValidSignature } from "../whatsapp/services/whatsapp-webhook.js";
import { authenticateShopCustomer } from "../shop/middleware/authenticate-shop-customer.js";
import { openShopForAdmin } from "../shop/services/shop-admin-access.js";
import { moduleActive, moduleStateSelect } from "../client-modules/utils/module-state.js";
import { ROOMS_MODULE } from "../room-booking/services/room-site.js";
import { scopeFor } from "../websites/services/website.service.js";
import { appointmentSlotService } from "../appointments/appointment-slot.service.js";
import { shopWhatsAppConfigService } from "./services/shop-whatsapp-config.service.js";
import { shopWhatsAppConsentService } from "./services/shop-whatsapp-consent.service.js";
import { MAX_CARDS, MAX_OFFER_TEXT, OFFER_TEMPLATE_KINDS } from "./services/shop-whatsapp-offer-template.js";
import { shopWhatsAppTemplatesService } from "./services/shop-whatsapp-templates.service.js";
import { shopWhatsAppOffersService } from "./services/shop-whatsapp-offers.service.js";
import { applyShopWebhook } from "./services/shop-whatsapp-webhook.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const metaId = Joi.string().trim().pattern(/^\d{5,30}$/).required().messages({ "string.pattern.base": "Digits only, copied from Meta" });
const saveSchema = Joi.object({
  phoneNumberId: metaId,
  businessAccountId: metaId,
  appId: metaId,
  accessToken: Joi.string().trim().max(1000).allow("").optional(),
  appSecret: Joi.string().trim().max(200).allow("").optional(),
  enabled: Joi.boolean().required(),
});
const sendSchema = Joi.object({
  templateId: Joi.string().guid().required(),
  items: Joi.array()
    .items(Joi.object({ productId: Joi.string().guid().required(), priceText: Joi.string().trim().max(60).allow("").optional() }))
    .min(1)
    .max(MAX_CARDS)
    .required(),
  offerText: Joi.string().trim().min(3).max(MAX_OFFER_TEXT).required(),
});
const textSchema = {
  body: Joi.string().trim().max(1100).required(),
  cardBody: Joi.string().trim().max(200).allow("", null).optional(),
};
const newTemplateSchema = Joi.object({
  label: Joi.string().trim().min(2).max(60).required(),
  kind: Joi.string().valid(...OFFER_TEMPLATE_KINDS).required(),
  cardCount: Joi.number().integer().min(1).max(MAX_CARDS).required(),
  ...textSchema,
});
const editTemplateSchema = Joi.object(textSchema);
const renameSchema = Joi.object({ label: Joi.string().trim().min(2).max(60).required() });
const templateParams = validate(Joi.object({ id: Joi.string().guid().required(), templateId: Joi.string().guid().required() }), "params");
const websiteParams = validate(Joi.object({ id: Joi.string().guid().required() }), "params");

/** The website's client, once the user may manage this shop. */
async function shopFor(req: Request): Promise<{ websiteId: string; clientId: string }> {
  const websiteId = String(req.params.id);
  await openShopForAdmin(websiteId, req.user!);
  const { clientId } = await prisma.website.findUniqueOrThrow({ where: { id: websiteId }, select: { clientId: true } });
  return { websiteId, clientId };
}

/** A website of this user whose client has Room booking installed, or null. */
async function roomsWebsite(req: Request): Promise<{ id: string; clientId: string } | null> {
  const website = await prisma.website.findFirst({
    where: { id: String(req.params.id), ...scopeFor(req.user!) },
    select: { id: true, clientId: true, client: { select: moduleStateSelect } },
  });
  return website && moduleActive(website.client, ROOMS_MODULE) ? { id: website.id, clientId: website.clientId } : null;
}

/**
 * The website's client, for the WhatsApp number itself: shop websites (offers), booking websites
 * (appointment updates) and hotels (room booking updates) share this connection. Templates and offers stay shop-only ({@link shopFor}).
 */
async function numberFor(req: Request): Promise<{ websiteId: string; clientId: string }> {
  try {
    return await shopFor(req);
  } catch (shopError) {
    if (!(shopError instanceof AppError) || (shopError.code !== "SHOP_OFF" && shopError.code !== "SHOP_NOT_ALLOWED")) throw shopError;
    const website = (await appointmentSlotService.openForAdmin(String(req.params.id), req.user!).catch(() => null)) ?? (await roomsWebsite(req));
    if (!website) throw shopError;
    return { websiteId: website.id, clientId: website.clientId };
  }
}

/** Shop owner: /api/websites/:id/shop/whatsapp */
export const shopWhatsAppAdminRouter = Router({ mergeParams: true });
shopWhatsAppAdminRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER), websiteParams);

shopWhatsAppAdminRouter.get(
  "/",
  handle(async (req, res) => {
    const { websiteId } = await numberFor(req);
    res.json({ whatsapp: await shopWhatsAppConfigService.getView(websiteId) });
  }),
);
shopWhatsAppAdminRouter.put(
  "/",
  rateLimit({ name: "shop-whatsapp-save", max: 20, windowSeconds: 60 * 60 }),
  validate(saveSchema),
  handle(async (req, res) => {
    const { websiteId, clientId } = await numberFor(req);
    res.json({ whatsapp: await shopWhatsAppConfigService.save(websiteId, clientId, req.body) });
  }),
);
shopWhatsAppAdminRouter.delete(
  "/",
  handle(async (req, res) => {
    const { websiteId } = await numberFor(req);
    await shopWhatsAppConfigService.remove(websiteId);
    res.json({ whatsapp: await shopWhatsAppConfigService.getView(websiteId) });
  }),
);
const templateLimit = rateLimit({ name: "shop-whatsapp-template", max: 30, windowSeconds: 60 * 60 });
shopWhatsAppAdminRouter.get(
  "/templates",
  handle(async (req, res) => {
    const { websiteId, clientId } = await shopFor(req);
    res.json(await shopWhatsAppTemplatesService.list(websiteId, clientId));
  }),
);
shopWhatsAppAdminRouter.post(
  "/templates",
  templateLimit,
  validate(newTemplateSchema),
  handle(async (req, res) => {
    const { websiteId, clientId } = await shopFor(req);
    res.status(201).json(await shopWhatsAppTemplatesService.create(websiteId, clientId, req.body));
  }),
);
/** A new text: the next version, submitted for review. */
shopWhatsAppAdminRouter.put(
  "/templates/:templateId",
  templateLimit,
  templateParams,
  validate(editTemplateSchema),
  handle(async (req, res) => {
    const { websiteId, clientId } = await shopFor(req);
    res.json(await shopWhatsAppTemplatesService.edit(websiteId, clientId, String(req.params.templateId), req.body));
  }),
);
shopWhatsAppAdminRouter.patch(
  "/templates/:templateId",
  templateParams,
  validate(renameSchema),
  handle(async (req, res) => {
    const { websiteId, clientId } = await shopFor(req);
    res.json(await shopWhatsAppTemplatesService.rename(websiteId, clientId, String(req.params.templateId), req.body.label));
  }),
);
shopWhatsAppAdminRouter.post(
  "/templates/:templateId/submit",
  templateLimit,
  templateParams,
  handle(async (req, res) => {
    const { websiteId, clientId } = await shopFor(req);
    res.json(await shopWhatsAppTemplatesService.submit(websiteId, clientId, String(req.params.templateId)));
  }),
);
shopWhatsAppAdminRouter.delete(
  "/templates/:templateId",
  templateParams,
  handle(async (req, res) => {
    const { websiteId, clientId } = await shopFor(req);
    res.json(await shopWhatsAppTemplatesService.remove(websiteId, clientId, String(req.params.templateId)));
  }),
);
shopWhatsAppAdminRouter.get(
  "/offers",
  handle(async (req, res) => {
    const { websiteId } = await shopFor(req);
    res.json({ offers: await shopWhatsAppOffersService.list(websiteId) });
  }),
);
shopWhatsAppAdminRouter.post(
  "/offers",
  rateLimit({ name: "shop-whatsapp-offer", max: 20, windowSeconds: 24 * 60 * 60 }),
  validate(sendSchema),
  handle(async (req, res) => {
    const { websiteId, clientId } = await shopFor(req);
    res.status(201).json({ offer: await shopWhatsAppOffersService.send(websiteId, clientId, req.user!.id, req.body) });
  }),
);

/** Shopper: /api/shop/:websiteId/auth/whatsapp-offers */
export const shopperWhatsAppOffersRouter = Router({ mergeParams: true });
const shopperSchema = Joi.object({ optIn: Joi.boolean().required(), phone: Joi.string().trim().max(32).allow("").optional() });
shopperWhatsAppOffersRouter.use(validate(Joi.object({ websiteId: Joi.string().guid().required() }).unknown(), "params"), authenticateShopCustomer);
shopperWhatsAppOffersRouter.get(
  "/",
  handle(async (req, res) => void res.json({ offers: await shopWhatsAppConsentService.get(String(req.params.websiteId), req.shopCustomer!.id) })),
);
shopperWhatsAppOffersRouter.put(
  "/",
  rateLimit({ name: "shop-whatsapp-optin", max: 30, windowSeconds: 60 * 60 }),
  validate(shopperSchema),
  handle(async (req, res) => {
    res.json({ offers: await shopWhatsAppConsentService.set(String(req.params.websiteId), req.shopCustomer!.id, req.body) });
  }),
);

/** Meta, for one shop's app: /api/shop/whatsapp/webhook/:websiteId. Mounted before the JSON parser. */
export const shopWhatsAppWebhookRouter = Router({ mergeParams: true });
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function webhookConfig(req: Request) {
  const websiteId = String(req.params.websiteId ?? "");
  const config = UUID.test(websiteId) ? await shopWhatsAppConfigService.load(websiteId) : null;
  if (!config) throw new AppError(404, "Not found", "NOT_FOUND");
  return config;
}

shopWhatsAppWebhookRouter.get(
  "/",
  handle(async (req, res) => {
    const config = await webhookConfig(req);
    if (req.query["hub.mode"] !== "subscribe" || req.query["hub.verify_token"] !== config.webhookVerifyToken) {
      throw new AppError(403, "Verification failed", "FORBIDDEN");
    }
    res.type("text/plain").send(String(req.query["hub.challenge"] ?? ""));
  }),
);
shopWhatsAppWebhookRouter.post(
  "/",
  express.raw({ type: "*/*", limit: "1mb" }),
  handle(async (req, res) => {
    const config = await webhookConfig(req);
    const appSecret = decryptSecret(config.appSecretCipher);
    const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.from("");
    if (!appSecret || !isValidSignature(rawBody, req.header("x-hub-signature-256"), appSecret)) {
      throw new AppError(401, "Invalid signature", "INVALID_SIGNATURE");
    }
    res.sendStatus(200);
    try {
      await applyShopWebhook(config.websiteId, JSON.parse(rawBody.toString("utf8")));
    } catch (error) {
      logger.error({ err: error, websiteId: config.websiteId }, "Shop WhatsApp webhook processing failed");
    }
  }),
);
