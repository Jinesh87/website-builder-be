import { Router } from "express";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { supportPortalController as portal } from "./controllers/support-portal.controller.js";
import { supportSiteController as site } from "./controllers/support-site.controller.js";
import { humanCheck } from "./middleware/human-check.js";
import { receiveTicketFiles } from "./middleware/receive-ticket-files.js";
import { optionalSupportVisitor, requireSupportVisitor } from "./middleware/support-visitor.js";
import {
  customerMessageSchema,
  newTicketSchema,
  portalCodeSchema,
  portalVerifySchema,
  siteFileParamsSchema,
  siteParamsSchema,
  siteTicketParamsSchema,
} from "./validators/support.validator.js";

const HOUR = 60 * 60;
const bySite = validate(siteParamsSchema, "params");
const byTicket = validate(siteTicketParamsSchema, "params");

/** Visitors on the live site: /api/shop/:websiteId/support */
const siteSupportRouter = Router({ mergeParams: true });

siteSupportRouter.get("/config", bySite, site.config);
siteSupportRouter.post(
  "/tickets",
  bySite,
  optionalSupportVisitor,
  rateLimit({ name: "support-ticket-new", max: 10, windowSeconds: HOUR }),
  receiveTicketFiles,
  validate(newTicketSchema),
  humanCheck,
  site.create,
);
siteSupportRouter.get("/tickets", bySite, requireSupportVisitor, site.listMine);
siteSupportRouter.get("/tickets/:number", byTicket, requireSupportVisitor, site.getMine);
siteSupportRouter.post(
  "/tickets/:number/messages",
  byTicket,
  requireSupportVisitor,
  rateLimit({ name: "support-customer-reply", max: 60, windowSeconds: HOUR }),
  receiveTicketFiles,
  validate(customerMessageSchema),
  site.replyMine,
);
siteSupportRouter.get("/tickets/:number/files/:fileId", validate(siteFileParamsSchema, "params"), requireSupportVisitor, site.sendFile);

/* ---------- Support portal sign-in (email code; separate from shop accounts) ---------- */
siteSupportRouter.post(
  "/portal/code",
  bySite,
  rateLimit({ name: "support-portal-code", max: 10, windowSeconds: HOUR }),
  validate(portalCodeSchema),
  humanCheck,
  portal.sendCode,
);
siteSupportRouter.post(
  "/portal/verify",
  bySite,
  rateLimit({ name: "support-portal-verify", max: 30, windowSeconds: HOUR }),
  validate(portalVerifySchema),
  portal.verify,
);
siteSupportRouter.get("/portal/me", bySite, optionalSupportVisitor, portal.me);
siteSupportRouter.post("/portal/logout", bySite, portal.logout);

export default siteSupportRouter;
