import { Router, type NextFunction, type Request, type Response } from "express";
import { AppError } from "../../common/errors/AppError.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { logger } from "../../config/logger.js";
import { verifyProof } from "../contact-guard/contact-proof.js";
import { receiveTicketFiles, uploadedFiles } from "./support-attachments.js";
import { openDesk, supportCustomerService } from "./support-customer.service.js";
import { optionalSupportVisitor, requireSupportVisitor, signOutSupportVisitor, supportPortalAuth } from "./support-portal-auth.js";
import type { NewTicketInput } from "./support.types.js";
import {
  customerMessageSchema,
  newTicketSchema,
  portalCodeSchema,
  portalVerifySchema,
  siteFileParamsSchema,
  siteParamsSchema,
  siteTicketParamsSchema,
} from "./support.validator.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const site = (req: Request) => String(req.params.websiteId);
const number = (req: Request) => Number(req.params.number);
const bySite = validate(siteParamsSchema, "params");
const byTicket = validate(siteTicketParamsSchema, "params");

const NOT_VERIFIED = () =>
  new AppError(400, "We couldn't check that this came from a person. Wait a few seconds and send it again.", "NOT_VERIFIED");

/** Guests pass the contact form's anti-bot check; signed-in visitors already proved who they are. */
async function assertHuman(req: Request): Promise<void> {
  if (req.supportVisitor) return;
  const body = req.body as { _wb_pow?: string; _wb_hp?: string };
  if (body._wb_hp?.trim()) throw NOT_VERIFIED();
  const proof = await verifyProof(body._wb_pow, site(req));
  if (!proof.ok) {
    logger.info({ websiteId: site(req), reason: proof.reason }, "Support ticket refused by the anti-bot check");
    throw NOT_VERIFIED();
  }
}

/** Visitors on the live site: /api/shop/:websiteId/support */
const siteSupportRouter = Router({ mergeParams: true });

siteSupportRouter.get(
  "/config",
  bySite,
  handle(async (req, res) => {
    res.json(await supportCustomerService.config(site(req)));
  }),
);

siteSupportRouter.post(
  "/tickets",
  bySite,
  optionalSupportVisitor,
  rateLimit({ name: "support-ticket-new", max: 10, windowSeconds: 60 * 60 }),
  receiveTicketFiles,
  validate(newTicketSchema),
  handle(async (req, res) => {
    await assertHuman(req);
    const input = req.body as NewTicketInput;
    if (!req.supportVisitor && (!input.name.trim() || !input.email.trim())) {
      throw new AppError(400, "Enter your name and email so we can reply.", "CONTACT_REQUIRED");
    }
    res.status(201).json(await supportCustomerService.create(site(req), req.supportVisitor ?? null, input, uploadedFiles(req.files)));
  }),
);

siteSupportRouter.get(
  "/tickets",
  bySite,
  requireSupportVisitor,
  handle(async (req, res) => {
    res.json({ tickets: await supportCustomerService.listMine(req.supportVisitor!) });
  }),
);

siteSupportRouter.get(
  "/tickets/:number",
  byTicket,
  requireSupportVisitor,
  handle(async (req, res) => {
    res.json({ ticket: await supportCustomerService.getMine(req.supportVisitor!, number(req)) });
  }),
);

siteSupportRouter.post(
  "/tickets/:number/messages",
  byTicket,
  requireSupportVisitor,
  rateLimit({ name: "support-customer-reply", max: 60, windowSeconds: 60 * 60 }),
  receiveTicketFiles,
  validate(customerMessageSchema),
  handle(async (req, res) => {
    const { body } = req.body as { body: string };
    res.status(201).json({ ticket: await supportCustomerService.replyMine(req.supportVisitor!, number(req), body, uploadedFiles(req.files)) });
  }),
);

siteSupportRouter.get(
  "/tickets/:number/files/:fileId",
  validate(siteFileParamsSchema, "params"),
  requireSupportVisitor,
  handle(async (req, res) => {
    await supportCustomerService.sendFile(req.supportVisitor!, number(req), String(req.params.fileId), res);
  }),
);

/* ---------- Support portal sign-in (email code; separate from shop accounts) ---------- */

siteSupportRouter.post(
  "/portal/code",
  bySite,
  rateLimit({ name: "support-portal-code", max: 10, windowSeconds: 60 * 60 }),
  validate(portalCodeSchema),
  handle(async (req, res) => {
    await openDesk(site(req));
    await assertHuman(req);
    res.json(await supportPortalAuth.sendCode(site(req), String(req.body.email)));
  }),
);

siteSupportRouter.post(
  "/portal/verify",
  bySite,
  rateLimit({ name: "support-portal-verify", max: 30, windowSeconds: 60 * 60 }),
  validate(portalVerifySchema),
  handle(async (req, res) => {
    await openDesk(site(req));
    const visitor = await supportPortalAuth.verifyCode(res, site(req), String(req.body.email), String(req.body.code));
    res.json({ visitor: await supportCustomerService.profile(visitor) });
  }),
);

/** `visitor` is null when nobody is signed in (not an error: the portal then shows the sign-in step). */
siteSupportRouter.get(
  "/portal/me",
  bySite,
  optionalSupportVisitor,
  handle(async (req, res) => {
    res.json({ visitor: req.supportVisitor ? await supportCustomerService.profile(req.supportVisitor) : null });
  }),
);

siteSupportRouter.post(
  "/portal/logout",
  bySite,
  handle(async (req, res) => {
    signOutSupportVisitor(res, site(req));
    res.status(204).end();
  }),
);

export default siteSupportRouter;
