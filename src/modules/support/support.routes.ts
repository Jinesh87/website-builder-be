import { Router, type NextFunction, type Request, type Response } from "express";
import { UserRole } from "../../common/constants/roles.js";
import { authenticate, authorize } from "../../common/middleware/authenticate.js";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { validate } from "../../common/middleware/validate.js";
import { assignablePeople, supportActor } from "./support-access.js";
import { receiveTicketFiles, uploadedFiles } from "./support-attachments.js";
import { savedRepliesService, supportDeskService } from "./support-desk.service.js";
import { supportTicketsService } from "./support-tickets.service.js";
import type { SupportTicketStatus, TicketListQuery, TicketUpdateInput } from "./support.types.js";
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
} from "./support.validator.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const actorOf = (req: Request) => supportActor(req.user!);
const param = (req: Request, key: string) => String(req.params[key]);

const byTicket = validate(ticketParamsSchema, "params");
const byWebsite = validate(websiteParamsSchema, "params");

/** Owner and staff: /api/support — tickets of all the company's websites. */
const supportRouter = Router();
supportRouter.use(authenticate, authorize(UserRole.CLIENT, UserRole.STAFF));

supportRouter.get(
  "/overview",
  handle(async (req, res) => {
    const actor = await actorOf(req);
    const [websites, people, unread] = await Promise.all([
      supportDeskService.listForCompany(actor.clientId),
      assignablePeople(actor.clientId),
      supportTicketsService.unreadCount(actor),
    ]);
    res.json({ me: { id: actor.userId, isOwner: actor.isOwner, assignedOnly: actor.assignedOnly }, websites, people, unread });
  }),
);

/* ---------- Tickets ---------- */

supportRouter.get(
  "/tickets",
  validate(ticketListQuerySchema, "query"),
  handle(async (req, res) => {
    res.json(await supportTicketsService.list(await actorOf(req), req.query as unknown as TicketListQuery));
  }),
);
supportRouter.get(
  "/tickets/unread-count",
  handle(async (req, res) => {
    res.json({ unread: await supportTicketsService.unreadCount(await actorOf(req)) });
  }),
);
supportRouter.get(
  "/tickets/:id",
  byTicket,
  handle(async (req, res) => {
    res.json({ ticket: await supportTicketsService.get(await actorOf(req), param(req, "id")) });
  }),
);
supportRouter.post(
  "/tickets/:id/messages",
  rateLimit({ name: "support-staff-reply", max: 200, windowSeconds: 60 * 60 }),
  byTicket,
  receiveTicketFiles,
  validate(staffMessageSchema),
  handle(async (req, res) => {
    const input = req.body as { body: string; internal: boolean; status?: SupportTicketStatus };
    res.status(201).json({ ticket: await supportTicketsService.reply(await actorOf(req), param(req, "id"), input, uploadedFiles(req.files)) });
  }),
);
supportRouter.patch(
  "/tickets/:id",
  byTicket,
  validate(ticketUpdateSchema),
  handle(async (req, res) => {
    res.json({ ticket: await supportTicketsService.update(await actorOf(req), param(req, "id"), req.body as TicketUpdateInput) });
  }),
);
supportRouter.get(
  "/tickets/:id/files/:fileId",
  validate(fileParamsSchema, "params"),
  handle(async (req, res) => {
    await supportTicketsService.sendFile(await actorOf(req), param(req, "id"), param(req, "fileId"), res);
  }),
);

/* ---------- Website settings (owner changes, staff read) ---------- */

supportRouter.get(
  "/websites/:websiteId/desk",
  byWebsite,
  handle(async (req, res) => {
    res.json({ desk: await supportDeskService.get(await actorOf(req), param(req, "websiteId")) });
  }),
);
supportRouter.put(
  "/websites/:websiteId/desk",
  byWebsite,
  validate(deskSchema),
  handle(async (req, res) => {
    const input = req.body as { enabled: boolean; ticketPrefix: string };
    res.json({ desk: await supportDeskService.update(await actorOf(req), param(req, "websiteId"), input) });
  }),
);
supportRouter.post(
  "/websites/:websiteId/categories",
  byWebsite,
  validate(categorySchema),
  handle(async (req, res) => {
    const { name } = req.body as { name: string };
    res.status(201).json({ desk: await supportDeskService.addCategory(await actorOf(req), param(req, "websiteId"), name) });
  }),
);
supportRouter.patch(
  "/websites/:websiteId/categories/:categoryId",
  validate(categoryParamsSchema, "params"),
  validate(categorySchema),
  handle(async (req, res) => {
    const { name } = req.body as { name: string };
    res.json({ desk: await supportDeskService.renameCategory(await actorOf(req), param(req, "websiteId"), param(req, "categoryId"), name) });
  }),
);
supportRouter.delete(
  "/websites/:websiteId/categories/:categoryId",
  validate(categoryParamsSchema, "params"),
  handle(async (req, res) => {
    res.json({ desk: await supportDeskService.removeCategory(await actorOf(req), param(req, "websiteId"), param(req, "categoryId")) });
  }),
);

/* ---------- Saved replies ---------- */

supportRouter.get(
  "/saved-replies",
  handle(async (req, res) => {
    res.json({ replies: await savedRepliesService.list(await actorOf(req)) });
  }),
);
supportRouter.post(
  "/saved-replies",
  validate(savedReplySchema),
  handle(async (req, res) => {
    res.status(201).json({ reply: await savedRepliesService.create(await actorOf(req), req.body as { title: string; body: string }) });
  }),
);
supportRouter.put(
  "/saved-replies/:id",
  validate(savedReplyParamsSchema, "params"),
  validate(savedReplySchema),
  handle(async (req, res) => {
    res.json({ reply: await savedRepliesService.update(await actorOf(req), param(req, "id"), req.body as { title: string; body: string }) });
  }),
);
supportRouter.delete(
  "/saved-replies/:id",
  validate(savedReplyParamsSchema, "params"),
  handle(async (req, res) => {
    await savedRepliesService.remove(await actorOf(req), param(req, "id"));
    res.status(204).end();
  }),
);

export default supportRouter;
