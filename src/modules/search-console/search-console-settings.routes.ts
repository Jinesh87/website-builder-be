import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { clearSettings, readableProperties, saveSettings, settingsView } from "./search-console.setup.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

/** Empty key = keep the saved one. Property: sc-domain:example.com or https://example.com/. */
export const searchConsoleSettingsSchema = Joi.object({
  serviceAccountJson: Joi.string().allow("").max(20_000),
  sampleDataEnabled: Joi.boolean(),
  platformProperty: Joi.string()
    .allow("")
    .max(200)
    .pattern(/^(sc-domain:[a-z0-9.-]+|https?:\/\/\S+\/)$/i)
    .messages({ "string.pattern.base": "Use sc-domain:yourdomain.com or https://yourdomain.com/" }),
});

/** /api/admin/settings/search-console — Super Admin: the Google key used for every website's Analytics. */
export const searchConsoleSettingsRouter = Router();
searchConsoleSettingsRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN));

searchConsoleSettingsRouter.get(
  "/",
  handle(async (_req, res) => {
    res.json({ settings: await settingsView(), properties: await readableProperties() });
  }),
);

searchConsoleSettingsRouter.put(
  "/",
  validate(searchConsoleSettingsSchema),
  handle(async (req, res) => {
    const settings = await saveSettings(req.body as { serviceAccountJson?: string; platformProperty?: string; sampleDataEnabled?: boolean });
    res.json({ settings, properties: await readableProperties() });
  }),
);

searchConsoleSettingsRouter.delete(
  "/",
  handle(async (_req, res) => {
    res.json({ settings: await clearSettings(), properties: await readableProperties() });
  }),
);
