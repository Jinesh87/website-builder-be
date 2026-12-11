import type { Request, Response } from "express";
import { supportActor } from "../services/support-access.js";
import { savedRepliesService, supportDeskService } from "../services/support-desk.service.js";

type WebsiteParams = { websiteId: string };
type CategoryParams = { websiteId: string; categoryId: string };
type ReplyParams = { id: string };
type SavedReplyInput = { title: string; body: string };

const actorOf = (req: Request) => supportActor(req.user!);

/** Per-website ticket settings (owner changes, staff read) and the company's saved replies. */
export class SupportDeskController {
  getDesk = async (req: Request<WebsiteParams>, res: Response) => {
    res.json({ desk: await supportDeskService.get(await actorOf(req), req.params.websiteId) });
  };

  updateDesk = async (req: Request<WebsiteParams>, res: Response) => {
    const input = req.body as { enabled: boolean; ticketPrefix: string };
    res.json({ desk: await supportDeskService.update(await actorOf(req), req.params.websiteId, input) });
  };

  addCategory = async (req: Request<WebsiteParams>, res: Response) => {
    const { name } = req.body as { name: string };
    res.status(201).json({ desk: await supportDeskService.addCategory(await actorOf(req), req.params.websiteId, name) });
  };

  renameCategory = async (req: Request<CategoryParams>, res: Response) => {
    const { name } = req.body as { name: string };
    res.json({ desk: await supportDeskService.renameCategory(await actorOf(req), req.params.websiteId, req.params.categoryId, name) });
  };

  removeCategory = async (req: Request<CategoryParams>, res: Response) => {
    res.json({ desk: await supportDeskService.removeCategory(await actorOf(req), req.params.websiteId, req.params.categoryId) });
  };

  listReplies = async (req: Request, res: Response) => {
    res.json({ replies: await savedRepliesService.list(await actorOf(req)) });
  };

  createReply = async (req: Request, res: Response) => {
    res.status(201).json({ reply: await savedRepliesService.create(await actorOf(req), req.body as SavedReplyInput) });
  };

  updateReply = async (req: Request<ReplyParams>, res: Response) => {
    res.json({ reply: await savedRepliesService.update(await actorOf(req), req.params.id, req.body as SavedReplyInput) });
  };

  removeReply = async (req: Request<ReplyParams>, res: Response) => {
    await savedRepliesService.remove(await actorOf(req), req.params.id);
    res.status(204).end();
  };
}

export const supportDeskController = new SupportDeskController();
