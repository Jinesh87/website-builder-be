import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { schoolAdminService, type RecordUpdate } from "./school-admin.service.js";
import { APPLICATION, VISIT, type SchoolContent } from "./school.types.js";

const handle = (fn: (req: Request, res: Response) => Promise<void>) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);
const guid = Joi.string().guid().required();
const siteParams = validate(Joi.object({ id: guid }), "params");
const recordParams = validate(Joi.object({ id: guid, recordId: guid }), "params");

const line = (max: number) => Joi.string().trim().max(max).allow("").default("");
const day = Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).messages({ "string.pattern.base": "Choose a date", "string.empty": "Choose a date" });
const named = (what: string, max: number) => Joi.string().trim().min(1).max(max).required().messages({ "string.empty": `Every ${what} needs a name` });
const link = Joi.string().max(1000).allow("").default("");
const mediaId = Joi.string().guid().allow(null).default(null);
const image = Joi.object({ mediaId, url: link }).default({ mediaId: null, url: "" });

const fee = Joi.number().integer().min(0).max(5_000_000).required();

const contentSchema = Joi.object({
  classes: Joi.array().max(40).unique("name").items(
    Joi.object({ name: named("class", 80), seats: Joi.number().integer().min(0).max(5000).required(), applicationFee: fee, registrationFee: fee, admissionFee: fee }),
  ),
  downloads: Joi.array().max(100).items(Joi.object({ title: named("document", 160), category: line(40), mediaId, url: link, size: line(20) })),
  news: Joi.array().max(200).items(Joi.object({ title: named("news item", 160), category: line(40), date: day.required(), text: line(5000), image })),
  letter: Joi.object({ prefix: line(20), address: line(300), yearStarts: line(60), orientation: line(60), note: line(2000), signatory: line(120), role: line(120) }),
}).min(1);

const updateSchema = Joi.object({
  stage: Joi.string().max(12),
  visitDate: day,
  visitTime: Joi.string().trim().min(1).max(20),
  document: Joi.object({ label: Joi.string().trim().min(1).max(120).required(), status: Joi.string().valid("VERIFIED", "REQUESTED", "RECEIVED").required(), note: line(300) }),
  note: Joi.string().trim().max(1000).allow(""),
}).min(1);
const messageSchema = Joi.object({ body: Joi.string().trim().min(1).max(2000).required() });

const site = (req: Request) => [String(req.params.id), req.user!] as const;
const record = (req: Request) => [...site(req), String(req.params.recordId)] as const;

/** /api/websites/:id/school — school template websites only (404 on every other website). */
export const schoolRouter = Router({ mergeParams: true });
schoolRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER));
schoolRouter.get(
  "/content",
  siteParams,
  handle(async (req, res) => {
    res.json(await schoolAdminService.content(...site(req)));
  }),
);
schoolRouter.patch(
  "/content",
  siteParams,
  validate(contentSchema),
  handle(async (req, res) => {
    res.json(await schoolAdminService.saveContent(...site(req), req.body as Partial<SchoolContent>));
  }),
);
schoolRouter.get(
  "/records",
  siteParams,
  handle(async (req, res) => {
    res.json({ records: await schoolAdminService.list(...site(req), req.query.kind === VISIT ? VISIT : APPLICATION) });
  }),
);
schoolRouter.get(
  "/records/:recordId",
  recordParams,
  handle(async (req, res) => {
    res.json({ record: await schoolAdminService.open(...record(req)) });
  }),
);
schoolRouter.patch(
  "/records/:recordId",
  recordParams,
  validate(updateSchema),
  handle(async (req, res) => {
    res.json(await schoolAdminService.update(...record(req), req.body as RecordUpdate));
  }),
);
schoolRouter.post(
  "/records/:recordId/messages",
  recordParams,
  validate(messageSchema),
  handle(async (req, res) => {
    res.json(await schoolAdminService.message(...record(req), (req.body as { body: string }).body));
  }),
);
