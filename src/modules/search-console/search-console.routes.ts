import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { searchConsoleService, setAllSamples, setWebsiteSample } from "./search-console.service.js";
import type { SearchRange } from "./search-console.types.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const DAY = /^\d{4}-\d{2}-\d{2}$/;
/** Google keeps 16 months of data. */
const OLDEST_DAYS = 486;

/** from/to as YYYY-MM-DD, from ≤ to, within the last 16 months. */
export const rangeQuerySchema = Joi.object({
  from: Joi.string().pattern(DAY).required(),
  to: Joi.string().pattern(DAY).required(),
}).custom((value: SearchRange, helpers) => {
  const from = Date.parse(`${value.from}T00:00:00Z`);
  const to = Date.parse(`${value.to}T00:00:00Z`);
  if (Number.isNaN(from) || Number.isNaN(to) || from > to) return helpers.message({ custom: "Pick a start date before the end date." });
  if (from < Date.now() - OLDEST_DAYS * 86_400_000) return helpers.message({ custom: "Google keeps search data for 16 months only." });
  return value;
});

const roles = authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT);

/** /api/websites/:id/search-console?from&to — one website's Google search report. */
export const websiteSearchConsoleRouter = Router({ mergeParams: true });
websiteSearchConsoleRouter.get(
  "/",
  authenticate,
  roles,
  validate(Joi.object({ id: Joi.string().guid().required() }), "params"),
  validate(rangeQuerySchema, "query"),
  handle(async (req, res) => {
    const range = { from: String(req.query.from), to: String(req.query.to) };
    res.json({ report: await searchConsoleService.report(String(req.params.id), req.user!, range) });
  }),
);

/** POST /api/websites/:id/search-console/recheck — after the owner connected their domain, look again. */
websiteSearchConsoleRouter.post(
  "/recheck",
  authenticate,
  roles,
  validate(Joi.object({ id: Joi.string().guid().required() }), "params"),
  handle(async (req, res) => {
    await searchConsoleService.recheck(String(req.params.id), req.user!);
    res.json({ ok: true });
  }),
);

const showSchema = Joi.object({ show: Joi.boolean().required() });

/** POST /api/websites/:id/search-console/sample {show} — clear (false) or bring back (true) this website's sample data. */
websiteSearchConsoleRouter.post(
  "/sample",
  authenticate,
  roles,
  validate(Joi.object({ id: Joi.string().guid().required() }), "params"),
  validate(showSchema),
  handle(async (req, res) => {
    await setWebsiteSample(String(req.params.id), req.user!, Boolean(req.body.show));
    res.json({ ok: true });
  }),
);

/** /api/search-console/summary?from&to — totals per website for the dashboard. */
export const searchConsoleSummaryRouter = Router();
searchConsoleSummaryRouter.get(
  "/summary",
  authenticate,
  roles,
  validate(rangeQuerySchema, "query"),
  handle(async (req, res) => {
    const range = { from: String(req.query.from), to: String(req.query.to) };
    res.json({ websites: await searchConsoleService.summary(req.user!, range) });
  }),
);

/** POST /api/search-console/sample {show} — clear or bring back sample data for all of this user's websites. */
searchConsoleSummaryRouter.post(
  "/sample",
  authenticate,
  roles,
  validate(showSchema),
  handle(async (req, res) => {
    await setAllSamples(req.user!, Boolean(req.body.show));
    res.json({ ok: true });
  }),
);
