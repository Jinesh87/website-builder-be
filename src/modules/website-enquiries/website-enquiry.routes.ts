import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { addEnquiryNoteSchema, enquiryReplySchema, listEnquiriesQuerySchema, updateEnquirySchema } from "../contact/contact.validator.js";
import { scopeFor, websiteService } from "../websites/services/website.service.js";
import { websiteEnquiryService } from "./website-enquiry.service.js";
import { prisma } from "../../config/prisma.js";
import { AppError } from "../../common/errors/AppError.js";
import { sendTicketFile } from "../support/services/support-attachments.js";
import { enquiryFiles } from "./enquiry-attachments.js";
import type { EnquiryListQuery, EnquiryReplyInput, UpdateEnquiryInput } from "./website-enquiry.types.js";
import { ENQUIRY_RULES } from "../team/rules/website-rules.js";
import { staffGate } from "../team/staff-gate.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const websiteParams = validate(Joi.object({ id: Joi.string().guid().required() }), "params");
const enquiryParams = validate(Joi.object({ id: Joi.string().guid().required(), enquiryId: Joi.string().guid().required() }), "params");

/** The website id, once the user may manage this website. */
async function siteFor(req: Request): Promise<string> {
  const websiteId = String(req.params.id);
  await websiteService.assertAccessible(websiteId, req.user!);
  return websiteId;
}

/** Website owner: /api/websites/:id/enquiries — messages from the website's contact forms. */
const websiteEnquiriesRouter = Router({ mergeParams: true });
websiteEnquiriesRouter.use(authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER, UserRole.STAFF), staffGate(ENQUIRY_RULES));

websiteEnquiriesRouter.get(
  "/",
  websiteParams,
  validate(listEnquiriesQuerySchema, "query"),
  handle(async (req, res) => {
    res.json(await websiteEnquiryService.list(await siteFor(req), req.query as unknown as EnquiryListQuery));
  }),
);
websiteEnquiriesRouter.get(
  "/summary",
  websiteParams,
  handle(async (req, res) => {
    res.json({ newCount: await websiteEnquiryService.newCount(await siteFor(req)) });
  }),
);
websiteEnquiriesRouter.get(
  "/:enquiryId",
  enquiryParams,
  handle(async (req, res) => {
    const detail = await websiteEnquiryService.detail(await siteFor(req), String(req.params.enquiryId));
    res.json({ ...detail, attachments: await enquiryFiles(String(req.params.enquiryId)) });
  }),
);
/** A file the visitor sent with the enquiry (bulk order list, BOQ, photos). */
websiteEnquiriesRouter.get(
  "/:enquiryId/files/:fileId",
  validate(Joi.object({ id: Joi.string().guid().required(), enquiryId: Joi.string().guid().required(), fileId: Joi.string().guid().required() }), "params"),
  handle(async (req, res) => {
    const websiteId = await siteFor(req);
    const file = await prisma.websiteEnquiryAttachment.findFirst({
      where: { id: String(req.params.fileId), enquiryId: String(req.params.enquiryId), enquiry: { websiteId } },
    });
    if (!file) throw new AppError(404, "File not found.", "FILE_NOT_FOUND");
    await sendTicketFile(res, file);
  }),
);
websiteEnquiriesRouter.patch(
  "/:enquiryId",
  enquiryParams,
  validate(updateEnquirySchema),
  handle(async (req, res) => {
    const enquiry = await websiteEnquiryService.update(await siteFor(req), String(req.params.enquiryId), req.body as UpdateEnquiryInput, req.user!.id);
    res.json({ enquiry });
  }),
);
websiteEnquiriesRouter.post(
  "/:enquiryId/notes",
  enquiryParams,
  validate(addEnquiryNoteSchema),
  handle(async (req, res) => {
    const { body } = req.body as { body: string };
    res.status(201).json({ activity: await websiteEnquiryService.addNote(await siteFor(req), String(req.params.enquiryId), body, req.user!.id) });
  }),
);
websiteEnquiriesRouter.post(
  "/:enquiryId/reply",
  rateLimit({ name: "website-enquiry-reply", max: 60, windowSeconds: 60 * 60 }),
  enquiryParams,
  validate(enquiryReplySchema),
  handle(async (req, res) => {
    const enquiry = await websiteEnquiryService.reply(await siteFor(req), String(req.params.enquiryId), req.body as EnquiryReplyInput, req.user!.id);
    res.json({ enquiry });
  }),
);
websiteEnquiriesRouter.post(
  "/:enquiryId/resend-email",
  rateLimit({ name: "website-enquiry-resend", max: 20, windowSeconds: 60 * 60 }),
  enquiryParams,
  handle(async (req, res) => {
    res.json({ enquiry: await websiteEnquiryService.resendEmail(await siteFor(req), String(req.params.enquiryId), req.user!.id) });
  }),
);
websiteEnquiriesRouter.delete(
  "/:enquiryId",
  enquiryParams,
  handle(async (req, res) => {
    await websiteEnquiryService.remove(await siteFor(req), String(req.params.enquiryId));
    res.status(204).end();
  }),
);

export default websiteEnquiriesRouter;

/** /api/website-enquiries/summary — New enquiries across the user's websites (sidebar badge, website picker). */
export const websiteEnquiriesSummaryRouter = Router();
websiteEnquiriesSummaryRouter.get(
  "/summary",
  authenticate,
  authorize(UserRole.SUPER_ADMIN, UserRole.CLIENT, UserRole.PARTNER, UserRole.STAFF),
  staffGate(ENQUIRY_RULES),
  handle(async (req, res) => {
    res.json(await websiteEnquiryService.newCounts(scopeFor(req.user!)));
  }),
);
