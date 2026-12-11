import type { Request, Response } from "express";
import { uploadedFiles } from "../middleware/receive-ticket-files.js";
import { assignablePeople, supportActor } from "../services/support-access.js";
import { supportDeskService } from "../services/support-desk.service.js";
import { supportTicketsService } from "../services/support-tickets.service.js";
import type { SupportTicketStatus, TicketListQuery, TicketUpdateInput } from "../types/support.types.js";

type TicketParams = { id: string };
type FileParams = { id: string; fileId: string };

const actorOf = (req: Request) => supportActor(req.user!);

/** Owner and staff: the ticket desk across all the company's websites. Errors reach the error handler (Express 5). */
export class SupportTicketsController {
  overview = async (req: Request, res: Response) => {
    const actor = await actorOf(req);
    const [websites, people, unread] = await Promise.all([
      supportDeskService.listForCompany(actor.clientId),
      assignablePeople(actor.clientId),
      supportTicketsService.unreadCount(actor),
    ]);
    res.json({ me: { id: actor.userId, isOwner: actor.isOwner, assignedOnly: actor.assignedOnly }, websites, people, unread });
  };

  list = async (req: Request, res: Response) => {
    res.json(await supportTicketsService.list(await actorOf(req), req.query as unknown as TicketListQuery));
  };

  unreadCount = async (req: Request, res: Response) => {
    res.json({ unread: await supportTicketsService.unreadCount(await actorOf(req)) });
  };

  get = async (req: Request<TicketParams>, res: Response) => {
    res.json({ ticket: await supportTicketsService.get(await actorOf(req), req.params.id) });
  };

  reply = async (req: Request<TicketParams>, res: Response) => {
    const input = req.body as { body: string; internal: boolean; status?: SupportTicketStatus };
    res.status(201).json({ ticket: await supportTicketsService.reply(await actorOf(req), req.params.id, input, uploadedFiles(req.files)) });
  };

  update = async (req: Request<TicketParams>, res: Response) => {
    res.json({ ticket: await supportTicketsService.update(await actorOf(req), req.params.id, req.body as TicketUpdateInput) });
  };

  sendFile = async (req: Request<FileParams>, res: Response) => {
    await supportTicketsService.sendFile(await actorOf(req), req.params.id, req.params.fileId, res);
  };
}

export const supportTicketsController = new SupportTicketsController();
