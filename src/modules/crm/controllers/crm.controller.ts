import type { Request, Response } from "express";
import type { EnquiryReplyInput } from "../../website-enquiries/website-enquiry.types.js";
import { sendTicketFile } from "../../support/services/support-attachments.js";
import { crmActor } from "../services/crm-access.js";
import { crmLeadChangesService as changes } from "../services/crm-lead-changes.service.js";
import { crmLeadsService as leads } from "../services/crm-leads.service.js";
import type { ActivityInput, LeadInput, LeadListQuery, LeadUpdate } from "../types/crm.types.js";

type IdParams = { id: string };

/** Owner and staff: /api/crm — leads of all the company's websites. */
export const crmController = {
  meta: async (req: Request, res: Response) => {
    res.json(await leads.meta(await crmActor(req.user!)));
  },
  list: async (req: Request, res: Response) => {
    res.json(await leads.list(await crmActor(req.user!), req.query as unknown as LeadListQuery));
  },
  get: async (req: Request<IdParams>, res: Response) => {
    res.json(await leads.detail(await crmActor(req.user!), req.params.id));
  },
  create: async (req: Request, res: Response) => {
    res.status(201).json({ lead: await changes.create(await crmActor(req.user!), req.body as LeadInput) });
  },
  update: async (req: Request<IdParams>, res: Response) => {
    res.json({ lead: await changes.update(await crmActor(req.user!), req.params.id, req.body as LeadUpdate) });
  },
  assign: async (req: Request<IdParams>, res: Response) => {
    res.json({ lead: await changes.assign(await crmActor(req.user!), req.params.id, (req.body as { ownerId: string | null }).ownerId) });
  },
  log: async (req: Request<IdParams>, res: Response) => {
    res.status(201).json({ lead: await changes.log(await crmActor(req.user!), req.params.id, req.body as ActivityInput) });
  },
  reply: async (req: Request<IdParams>, res: Response) => {
    res.json({ lead: await changes.reply(await crmActor(req.user!), req.params.id, req.body as EnquiryReplyInput) });
  },
  remove: async (req: Request<IdParams>, res: Response) => {
    await changes.remove(await crmActor(req.user!), req.params.id);
    res.status(204).end();
  },
  file: async (req: Request<IdParams & { fileId: string }>, res: Response) => {
    await sendTicketFile(res, await changes.file(await crmActor(req.user!), req.params.id, req.params.fileId));
  },
};
