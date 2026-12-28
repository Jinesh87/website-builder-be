import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { KIND_SIZE_LIMITS, TEXT_KINDS, TEXT_SIZE_LIMITS } from "./services/language-fonts.js";
import { siteLanguagesService } from "./services/site-languages.service.js";
import { MAX_EXTRA_LANGUAGES, SITE_LANGUAGE_CODES, type SiteLanguageSettings } from "./site-languages.types.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const code = Joi.string().valid(...SITE_LANGUAGE_CODES);
const websiteParams = validate(Joi.object({ id: Joi.string().guid().required() }), "params");
const languageParams = validate(Joi.object({ id: Joi.string().guid().required(), language: code.required() }), "params");
const textParams = validate(
  Joi.object({ id: Joi.string().guid().required(), language: code.required(), hash: Joi.string().hex().length(64).required() }),
  "params",
);
/** A page id, or "header-footer". */
const pageKey = Joi.string().max(64);
const weight = Joi.number().integer().min(100).max(900);
const look = Joi.object({ size: Joi.number().integer().min(KIND_SIZE_LIMITS.min).max(KIND_SIZE_LIMITS.max), weight });
const fontChoice = Joi.object({ family: Joi.string().max(60), ...Object.fromEntries(TEXT_KINDS.map((kind) => [kind, look])) });
const settingsSchema = Joi.object({
  mainLanguage: code.required(),
  languages: Joi.array().items(code).max(MAX_EXTRA_LANGUAGES).required(),
  defaultLanguage: code,
  autoTranslate: Joi.boolean().default(true),
  translateAll: Joi.boolean().default(true),
  translatePages: Joi.array().items(pageKey).max(500).default([]),
  translateMenu: Joi.boolean().default(true),
  translateFooter: Joi.boolean().default(true),
  blockBrowserTranslate: Joi.boolean().default(true),
  translateProducts: Joi.boolean().default(false),
  fonts: Joi.object()
    .pattern(code, fontChoice)
    .default({}),
});
const translateSchema = Joi.object({ pages: Joi.array().items(pageKey).max(500) });
const websiteId = (req: Request) => String(req.params.id);

/** Website owner: /api/websites/:id/languages — chosen languages, AI translation and the owner's fixes. */
const siteLanguagesRouter = Router({ mergeParams: true });
siteLanguagesRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER));

siteLanguagesRouter.get(
  "/",
  websiteParams,
  handle(async (req, res) => {
    res.json(await siteLanguagesService.overview(websiteId(req), req.user!));
  }),
);

siteLanguagesRouter.put(
  "/",
  websiteParams,
  validate(settingsSchema),
  handle(async (req, res) => {
    res.json(await siteLanguagesService.update(websiteId(req), req.user!, req.body as SiteLanguageSettings));
  }),
);

siteLanguagesRouter.post(
  "/translate",
  websiteParams,
  rateLimit({ name: "site-translate", max: 30, windowSeconds: 60 * 60, perUser: true }),
  validate(translateSchema),
  handle(async (req, res) => {
    const { pages } = (req.body ?? {}) as { pages?: string[] };
    res.json(await siteLanguagesService.translate(websiteId(req), req.user!, pages));
  }),
);

siteLanguagesRouter.get(
  "/:language/texts",
  languageParams,
  handle(async (req, res) => {
    res.json({ texts: await siteLanguagesService.texts(websiteId(req), String(req.params.language), req.user!) });
  }),
);

siteLanguagesRouter.put(
  "/:language/texts/:hash",
  textParams,
  validate(Joi.object({ text: Joi.string().allow("").max(10_000).required() })),
  handle(async (req, res) => {
    const { language, hash } = req.params as { language: string; hash: string };
    res.json(await siteLanguagesService.saveText(websiteId(req), language, hash, (req.body as { text: string }).text, req.user!));
  }),
);

siteLanguagesRouter.put(
  "/:language/texts/:hash/style",
  textParams,
  validate(
    Joi.object({
      size: Joi.number().integer().min(TEXT_SIZE_LIMITS.min).max(TEXT_SIZE_LIMITS.max).allow(null),
      weight: weight.allow(null),
    }),
  ),
  handle(async (req, res) => {
    const { language, hash } = req.params as { language: string; hash: string };
    const { size, weight: chosen } = req.body as { size?: number | null; weight?: number | null };
    res.json(await siteLanguagesService.saveStyle(websiteId(req), language, hash, { size: size ?? undefined, weight: chosen ?? undefined }, req.user!));
  }),
);

export default siteLanguagesRouter;
