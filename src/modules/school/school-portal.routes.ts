import { Router, type NextFunction, type Request, type Response } from "express";
import Joi from "joi";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { receiveFiles } from "../../common/middleware/receive-file.js";
import { validate } from "../../common/middleware/validate.js";
import { authenticateShopCustomer } from "../shop/middleware/authenticate-shop-customer.js";
import { uploadedFiles } from "../support/middleware/receive-ticket-files.js";
import { MAX_ENQUIRY_FILE_MB } from "../website-enquiries/enquiry-attachments.js";
import { schoolPortalService } from "./school-portal.service.js";

const handle = (fn: (req: Request, res: Response) => Promise<void>) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);
const guid = Joi.string().guid().required();
// The login check reads the website id too, so it runs on every route after the ids are validated.
const parentOnly = [validate(Joi.object({ websiteId: guid }), "params"), authenticateShopCustomer];
const parentRecord = [validate(Joi.object({ websiteId: guid, recordId: guid }), "params"), authenticateShopCustomer];
const limit = (name: string, max: number) => rateLimit({ name: `school-${name}`, max, windowSeconds: 10 * 60 });
const receive = receiveFiles({
  toDisk: true,
  maxBytes: MAX_ENQUIRY_FILE_MB * 1024 * 1024,
  maxFiles: 1,
  tooLarge: (mb) => ({ message: `The file can be at most ${mb} MB.`, code: "FILE_TOO_LARGE" }),
});
const messageSchema = Joi.object({ body: Joi.string().trim().min(1).max(2000).required().messages({ "string.empty": "Write a message first." }) });
const who = (req: Request) => [String(req.params.websiteId), req.shopCustomer!.id] as const;
const record = (req: Request) => [...who(req), String(req.params.recordId)] as const;

/** /api/shop/:websiteId/auth/school — the parent portal, for logged-in parents of a school website. */
export const schoolPortalRouter = Router({ mergeParams: true });
schoolPortalRouter.get(
  "/",
  ...parentOnly,
  handle(async (req, res) => {
    res.setHeader("Cache-Control", "private, no-store");
    res.json(await schoolPortalService.overview(...who(req)));
  }),
);
schoolPortalRouter.post(
  "/read",
  ...parentOnly,
  handle(async (req, res) => {
    await schoolPortalService.markRead(...who(req));
    res.json({ ok: true });
  }),
);
schoolPortalRouter.post(
  "/:recordId/messages",
  ...parentRecord,
  limit("message", 20),
  validate(messageSchema),
  handle(async (req, res) => {
    await schoolPortalService.message(...record(req), (req.body as { body: string }).body);
    res.json({ ok: true });
  }),
);
schoolPortalRouter.post(
  "/:recordId/files",
  ...parentRecord,
  limit("files", 30),
  receive,
  handle(async (req, res) => {
    const label = String((req.body as { label?: unknown } | undefined)?.label ?? "").trim().slice(0, 120) || "Document";
    await schoolPortalService.upload(...record(req), label, uploadedFiles(req.files));
    res.json({ ok: true });
  }),
);
schoolPortalRouter.post(
  "/:recordId/cancel",
  ...parentRecord,
  limit("cancel", 20),
  handle(async (req, res) => {
    await schoolPortalService.cancelVisit(...record(req));
    res.json({ ok: true });
  }),
);
