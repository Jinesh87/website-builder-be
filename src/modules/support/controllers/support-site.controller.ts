import type { Request, Response } from "express";
import { AppError } from "../../../common/errors/AppError.js";
import { uploadedFiles } from "../middleware/receive-ticket-files.js";
import { supportCustomerService } from "../services/support-customer.service.js";
import type { NewTicketInput } from "../types/support.types.js";

type SiteParams = { websiteId: string };
type TicketParams = SiteParams & { number: string };
type FileParams = TicketParams & { fileId: string };

/** Visitors on the live site: raise tickets (guest or signed in) and follow their own. */
export class SupportSiteController {
  config = async (req: Request<SiteParams>, res: Response) => {
    res.json(await supportCustomerService.config(req.params.websiteId));
  };

  create = async (req: Request<SiteParams>, res: Response) => {
    const input = req.body as NewTicketInput;
    if (!req.supportVisitor && (!input.name.trim() || !input.email.trim())) {
      throw new AppError(400, "Enter your name and email so we can reply.", "CONTACT_REQUIRED");
    }
    res.status(201).json(await supportCustomerService.create(req.params.websiteId, req.supportVisitor ?? null, input, uploadedFiles(req.files)));
  };

  listMine = async (req: Request<SiteParams>, res: Response) => {
    res.json({ tickets: await supportCustomerService.listMine(req.supportVisitor!) });
  };

  getMine = async (req: Request<TicketParams>, res: Response) => {
    res.json({ ticket: await supportCustomerService.getMine(req.supportVisitor!, Number(req.params.number)) });
  };

  replyMine = async (req: Request<TicketParams>, res: Response) => {
    const { body } = req.body as { body: string };
    const ticket = await supportCustomerService.replyMine(req.supportVisitor!, Number(req.params.number), body, uploadedFiles(req.files));
    res.status(201).json({ ticket });
  };

  sendFile = async (req: Request<FileParams>, res: Response) => {
    await supportCustomerService.sendFile(req.supportVisitor!, Number(req.params.number), req.params.fileId, res);
  };
}

export const supportSiteController = new SupportSiteController();
