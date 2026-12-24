import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { templeContentService } from "./temple-content.service.js";
import { FESTIVAL_SPONSORS_MAX, PROGRAMME_PERIODS, TEMPLE_FESTIVALS_MAX, TEMPLE_PROGRAMMES_MAX, type TempleFestival, type TempleProgramme } from "./temple-content.types.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const websiteParams = validate(Joi.object({ id: Joi.string().guid().required() }), "params");
const guard = [authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER), websiteParams];

const festivalsSchema = Joi.object({
  festivals: Joi.array()
    .items(
      Joi.object({
        date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).required().messages({ "string.pattern.base": "Pick a date for every festival" }),
        name: Joi.string().trim().min(1).max(120).required(),
        description: Joi.string().trim().max(300).allow("").required(),
        button: Joi.string().trim().max(40).allow("").required(),
        moreDays: Joi.array().items(Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).allow("")).max(31).default([]),
        product: Joi.string().trim().max(200).allow("").default(""),
        image: Joi.string()
          .trim()
          .max(2048)
          .pattern(/^(https?:\/\/|\/)/)
          .allow("")
          .default("")
          .messages({ "string.pattern.base": "Pick the festival photo again" }),
        sponsors: Joi.array().items(Joi.string().trim().max(120).allow("")).max(FESTIVAL_SPONSORS_MAX).default([]),
      }),
    )
    .max(TEMPLE_FESTIVALS_MAX)
    .required(),
});

const programmesSchema = Joi.object({
  programmes: Joi.array()
    .items(
      Joi.object({
        title: Joi.string().trim().min(1).max(80).required(),
        description: Joi.string().trim().max(200).allow("").required(),
        done: Joi.number().min(0).max(1e9).required(),
        target: Joi.number().min(0).max(1e9).required(),
        unit: Joi.string().trim().max(60).allow("").required(),
        fundId: Joi.string().guid().allow("").default(""),
        period: Joi.string().valid(...PROGRAMME_PERIODS).default("month"),
        perUnit: Joi.number().min(0).max(1e7).default(0),
        offline: Joi.object()
          .pattern(/^(\d{4}-\d{2}|FY\d{4}-\d{2}|all)$/, Joi.number().min(0).max(1e10))
          .max(60)
          .default({}),
      }),
    )
    .max(TEMPLE_PROGRAMMES_MAX)
    .required(),
});

/** /api/websites/:id/temple-festivals — the Temple Connect festival calendar. */
export const templeFestivalsRouter = Router({ mergeParams: true });
templeFestivalsRouter.use(...guard);
templeFestivalsRouter.get(
  "/",
  handle(async (req, res) => {
    res.json({ festivals: await templeContentService.festivals(String(req.params.id), req.user!) });
  }),
);
templeFestivalsRouter.put(
  "/",
  validate(festivalsSchema),
  handle(async (req, res) => {
    const body = req.body as { festivals: TempleFestival[] };
    res.json({ festivals: await templeContentService.saveFestivals(String(req.params.id), req.user!, body.festivals) });
  }),
);

/** /api/websites/:id/temple-programmes — the Temple Connect community (CSR) programmes. */
export const templeProgrammesRouter = Router({ mergeParams: true });
templeProgrammesRouter.use(...guard);
templeProgrammesRouter.get(
  "/",
  handle(async (req, res) => {
    res.json(await templeContentService.programmesOverview(String(req.params.id), req.user!));
  }),
);
templeProgrammesRouter.get(
  "/report",
  validate(Joi.object({ months: Joi.number().integer().min(1).max(36).default(12) }), "query"),
  handle(async (req, res) => {
    const months = Number(req.query.months) || 12;
    res.json({ report: await templeContentService.programmeReport(String(req.params.id), req.user!, months) });
  }),
);
templeProgrammesRouter.put(
  "/",
  validate(programmesSchema),
  handle(async (req, res) => {
    const body = req.body as { programmes: TempleProgramme[] };
    res.json({ programmes: await templeContentService.saveProgrammes(String(req.params.id), req.user!, body.programmes) });
  }),
);
