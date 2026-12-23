import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { openShopForAdmin } from "../shop/services/shop-admin-access.js";
import { MAX_ALERT_NUMBERS } from "./services/shop-order-alert-message.js";
import { shopOrderAlertsService } from "./services/shop-order-alerts.service.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const saveSchema = Joi.object({
  enabled: Joi.boolean().required(),
  numbers: Joi.array().items(Joi.string().trim().max(32).allow("")).max(MAX_ALERT_NUMBERS).required(),
});

/** The website, once the user may manage this shop. */
async function shopId(req: Request): Promise<string> {
  const websiteId = String(req.params.id);
  await openShopForAdmin(websiteId, req.user!);
  return websiteId;
}

/** Shop owner: /api/websites/:id/shop/whatsapp/order-alerts — new-order alerts to the shop's own numbers. */
const shopOrderAlertsRouter = Router({ mergeParams: true });
shopOrderAlertsRouter.use(
  authenticate,
  authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER),
  validate(Joi.object({ id: Joi.string().guid().required() }), "params"),
);

shopOrderAlertsRouter.get(
  "/",
  handle(async (req, res) => void res.json({ alerts: await shopOrderAlertsService.view(await shopId(req)) })),
);
shopOrderAlertsRouter.put(
  "/",
  rateLimit({ name: "shop-order-alerts-save", max: 30, windowSeconds: 60 * 60 }),
  validate(saveSchema),
  handle(async (req, res) => void res.json({ alerts: await shopOrderAlertsService.save(await shopId(req), req.body) })),
);
shopOrderAlertsRouter.post(
  "/template",
  rateLimit({ name: "shop-order-alerts-template", max: 10, windowSeconds: 60 * 60 }),
  handle(async (req, res) => void res.json({ alerts: await shopOrderAlertsService.submitTemplate(await shopId(req)) })),
);
shopOrderAlertsRouter.post(
  "/test",
  rateLimit({ name: "shop-order-alerts-test", max: 10, windowSeconds: 60 * 60 }),
  handle(async (req, res) => void res.json({ alerts: await shopOrderAlertsService.sendTest(await shopId(req)) })),
);

export default shopOrderAlertsRouter;
