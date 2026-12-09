import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { templateImagesService } from "./services/template-images.service.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const templateId = (req: Request) => String(req.params.templateId);
const originalUrl = Joi.string().trim().min(1).max(2_000_000).required();
/** An uploaded or media-library picture (https, or a path on this platform). */
const newUrl = Joi.alternatives()
  .try(Joi.string().trim().uri({ scheme: ["http", "https"] }).max(2048), Joi.string().trim().pattern(/^\/[^\s]*$/).max(2048))
  .required()
  .messages({ "alternatives.match": "Choose a picture from the media library or upload one" });

/** Super Admin: /api/admin/templates/:templateId/images — "Change pictures" of a built-in template. */
export const adminTemplateImagesRouter = Router({ mergeParams: true });
adminTemplateImagesRouter.use(
  authenticate,
  authorize(UserRole.SUPER_ADMIN),
  validate(Joi.object({ templateId: Joi.string().guid().required() }), "params"),
);
const writeLimit = rateLimit({ name: "admin-template-images", max: 300, windowSeconds: 60 * 60 });

adminTemplateImagesRouter.get(
  "/",
  handle(async (req, res) => {
    res.json(await templateImagesService.list(templateId(req)));
  }),
);

adminTemplateImagesRouter.put(
  "/",
  writeLimit,
  validate(Joi.object({ originalUrl, url: newUrl })),
  handle(async (req, res) => {
    const body = req.body as { originalUrl: string; url: string };
    res.json(await templateImagesService.replace(templateId(req), body.originalUrl, body.url, req.user!));
  }),
);

/** Back to the template's own picture (body: { originalUrl }). */
adminTemplateImagesRouter.post(
  "/reset",
  writeLimit,
  validate(Joi.object({ originalUrl })),
  handle(async (req, res) => {
    res.json(await templateImagesService.reset(templateId(req), (req.body as { originalUrl: string }).originalUrl, req.user!));
  }),
);

/** Public: /api/template-images — replaced pictures of built-in templates, for the gallery preview. */
export const publicTemplateImagesRouter = Router();
publicTemplateImagesRouter.get(
  "/",
  handle(async (_req, res) => {
    res.setHeader("Cache-Control", "public, max-age=60");
    res.json({ replacements: await templateImagesService.allReplacements() });
  }),
);
