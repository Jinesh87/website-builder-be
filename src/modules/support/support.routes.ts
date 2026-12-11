import { Router } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { supportDeskController as desk } from "./controllers/support-desk.controller.js";
import { supportTicketsController as tickets } from "./controllers/support-tickets.controller.js";
import { receiveTicketFiles } from "./middleware/receive-ticket-files.js";
import {
  categoryParamsSchema,
  categorySchema,
  deskSchema,
  fileParamsSchema,
  savedReplyParamsSchema,
  savedReplySchema,
  staffMessageSchema,
  ticketListQuerySchema,
  ticketParamsSchema,
  ticketUpdateSchema,
  websiteParamsSchema,
} from "./validators/support.validator.js";

const byTicket = validate(ticketParamsSchema, "params");
const byWebsite = validate(websiteParamsSchema, "params");
const byCategory = validate(categoryParamsSchema, "params");
const byReply = validate(savedReplyParamsSchema, "params");

/** Owner and staff: /api/support — tickets of all the company's websites. */
const supportRouter = Router();
supportRouter.use(authenticate, authorize(UserRole.CLIENT, UserRole.STAFF));

supportRouter.get("/overview", tickets.overview);

/* ---------- Tickets ---------- */
supportRouter.get("/tickets", validate(ticketListQuerySchema, "query"), tickets.list);
supportRouter.get("/tickets/unread-count", tickets.unreadCount);
supportRouter.get("/tickets/:id", byTicket, tickets.get);
supportRouter.post(
  "/tickets/:id/messages",
  rateLimit({ name: "support-staff-reply", max: 200, windowSeconds: 60 * 60 }),
  byTicket,
  receiveTicketFiles,
  validate(staffMessageSchema),
  tickets.reply,
);
supportRouter.patch("/tickets/:id", byTicket, validate(ticketUpdateSchema), tickets.update);
supportRouter.get("/tickets/:id/files/:fileId", validate(fileParamsSchema, "params"), tickets.sendFile);

/* ---------- Website settings (owner changes, staff read) ---------- */
supportRouter.get("/websites/:websiteId/desk", byWebsite, desk.getDesk);
supportRouter.put("/websites/:websiteId/desk", byWebsite, validate(deskSchema), desk.updateDesk);
supportRouter.post("/websites/:websiteId/categories", byWebsite, validate(categorySchema), desk.addCategory);
supportRouter.patch("/websites/:websiteId/categories/:categoryId", byCategory, validate(categorySchema), desk.renameCategory);
supportRouter.delete("/websites/:websiteId/categories/:categoryId", byCategory, desk.removeCategory);

/* ---------- Saved replies ---------- */
supportRouter.get("/saved-replies", desk.listReplies);
supportRouter.post("/saved-replies", validate(savedReplySchema), desk.createReply);
supportRouter.put("/saved-replies/:id", byReply, validate(savedReplySchema), desk.updateReply);
supportRouter.delete("/saved-replies/:id", byReply, desk.removeReply);

export default supportRouter;
