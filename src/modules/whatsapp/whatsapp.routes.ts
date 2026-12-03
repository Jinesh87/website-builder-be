import express, { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { AppError } from "../../common/errors/AppError.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { logger } from "../../config/logger.js";
import { whatsappConfigService } from "./services/whatsapp-config.service.js";
import { HOSTING_TEMPLATES, MAX_BODY_LENGTH, type HostingNoticeKind } from "./services/whatsapp-hosting-templates.js";
import { whatsappTemplateVersions } from "./services/whatsapp-template-versions.js";
import { whatsappMessageLog } from "./services/whatsapp-message-log.js";
import { applyWebhook, isValidSignature } from "./services/whatsapp-webhook.js";

const metaId = Joi.string().trim().pattern(/^\d{5,30}$/).required().messages({ "string.pattern.base": "Digits only, from WhatsApp Manager" });

const updateConfigSchema = Joi.object({
  phoneNumberId: metaId,
  businessAccountId: metaId,
  accessToken: Joi.string().trim().max(1000).allow("").optional(),
  appSecret: Joi.string().trim().max(200).allow("").optional(),
  enabled: Joi.boolean().required(),
  events: Joi.object(Object.fromEntries(HOSTING_TEMPLATES.map(({ kind }) => [kind, Joi.boolean()]))).default({}),
});

const testSchema = Joi.object({ phone: Joi.string().trim().max(32).required() });

const kindParams = Joi.object({ kind: Joi.string().valid(...HOSTING_TEMPLATES.map(({ kind }) => kind)).required() });
const editTemplateSchema = Joi.object({ body: Joi.string().trim().max(MAX_BODY_LENGTH).required() });

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

/** Super Admin settings: /api/admin/settings/whatsapp */
export const whatsappSettingsRouter = Router();
whatsappSettingsRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN));
whatsappSettingsRouter.get("/", handle(async (_req, res) => void res.json({ config: await whatsappConfigService.getView() })));
whatsappSettingsRouter.put(
  "/",
  validate(updateConfigSchema),
  handle(async (req, res) => void res.json({ config: await whatsappConfigService.update(req.body) })),
);
const templateLimit = rateLimit({ name: "whatsapp-templates", max: 30, windowSeconds: 60 * 60 });
/** Submits the current texts Meta doesn't have yet. */
whatsappSettingsRouter.post(
  "/templates",
  templateLimit,
  handle(async (_req, res) => {
    const result = await whatsappTemplateVersions.submitMissing(await whatsappConfigService.credentials());
    res.json({ ...result, view: await whatsappConfigService.getView() });
  }),
);
/** A new text for one notice: submitted to Meta as the next version. */
whatsappSettingsRouter.put(
  "/templates/:kind",
  templateLimit,
  validate(kindParams, "params"),
  validate(editTemplateSchema),
  handle(async (req, res) => {
    const kind = req.params.kind as HostingNoticeKind;
    await whatsappTemplateVersions.saveEdit(await whatsappConfigService.credentials(), kind, req.body.body);
    res.json({ config: await whatsappConfigService.getView() });
  }),
);
whatsappSettingsRouter.post(
  "/templates/:kind/reset",
  validate(kindParams, "params"),
  handle(async (req, res) => {
    await whatsappTemplateVersions.reset(req.params.kind as HostingNoticeKind);
    res.json({ config: await whatsappConfigService.getView() });
  }),
);
whatsappSettingsRouter.post(
  "/test",
  rateLimit({ name: "whatsapp-test", max: 20, windowSeconds: 60 * 60 }),
  validate(testSchema),
  handle(async (req, res) => void res.json(await whatsappConfigService.sendTest(req.body.phone))),
);
whatsappSettingsRouter.get("/messages", handle(async (_req, res) => void res.json({ messages: await whatsappMessageLog.listRecent() })));

/** Meta's webhook: /api/whatsapp/webhook. Mounted before the JSON parser so the signature sees the raw body. */
export const whatsappWebhookRouter = Router();

whatsappWebhookRouter.get(
  "/",
  handle(async (req, res) => {
    const { verifyToken } = await whatsappConfigService.webhookSecrets();
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    if (mode !== "subscribe" || !verifyToken || token !== verifyToken) throw new AppError(403, "Verification failed", "FORBIDDEN");
    res.type("text/plain").send(String(req.query["hub.challenge"] ?? ""));
  }),
);

whatsappWebhookRouter.post(
  "/",
  express.raw({ type: "*/*", limit: "1mb" }),
  handle(async (req, res) => {
    const { appSecret } = await whatsappConfigService.webhookSecrets();
    const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.from("");
    if (!appSecret || !isValidSignature(rawBody, req.header("x-hub-signature-256"), appSecret)) {
      throw new AppError(401, "Invalid signature", "INVALID_SIGNATURE");
    }
    // Answer quickly: Meta retries slow webhooks. Processing errors are logged, not returned.
    res.sendStatus(200);
    try {
      await applyWebhook(JSON.parse(rawBody.toString("utf8")));
    } catch (error) {
      logger.error({ err: error }, "WhatsApp webhook processing failed");
    }
  }),
);
