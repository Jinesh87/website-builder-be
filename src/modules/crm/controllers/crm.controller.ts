import type { Request, Response } from "express";
import type { EnquiryReplyInput } from "../../website-enquiries/website-enquiry.types.js";
import { sendTicketFile } from "../../support/services/support-attachments.js";
import { crmActor } from "../services/crm-access.js";
import { crmLeadChangesService as changes } from "../services/crm-lead-changes.service.js";
import { crmFollowUpsService as followUps } from "../services/crm-follow-ups.service.js";
import { crmLeadsService as leads } from "../services/crm-leads.service.js";
import { crmTeamsService as teams } from "../services/crm-teams.service.js";
import type { ActivityInput, CrmTeamInput, FollowUpInput, FollowUpRangeQuery, FollowUpUpdate, LeadInput, LeadListQuery, LeadUpdate } from "../types/crm.types.js";

type IdParams = { id: string };
type FollowUpParams = { followUpId: string };
type TeamParams = { teamId: string };

/** Owner and staff: /api/crm — leads of all the company's websites. */
export const crmController = {
  meta: async (req: Request, res: Response) => {
    res.json(await leads.meta(await crmActor(req.user!)));
  },
  list: async (req: Request, res: Response) => {
    res.json(await leads.list(await crmActor(req.user!), req.query as unknown as LeadListQuery));
  },
  board: async (req: Request, res: Response) => {
    res.json(await leads.board(await crmActor(req.user!), req.query as unknown as LeadListQuery));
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
  setTeam: async (req: Request<IdParams>, res: Response) => {
    res.json({ lead: await changes.setTeam(await crmActor(req.user!), req.params.id, (req.body as { teamId: string | null }).teamId) });
  },
  take: async (req: Request<IdParams>, res: Response) => {
    res.json({ lead: await changes.take(await crmActor(req.user!), req.params.id) });
  },
  createTeam: async (req: Request, res: Response) => {
    res.status(201).json({ team: await teams.create(await crmActor(req.user!), req.body as CrmTeamInput) });
  },
  updateTeam: async (req: Request<TeamParams>, res: Response) => {
    res.json({ team: await teams.update(await crmActor(req.user!), req.params.teamId, req.body as CrmTeamInput) });
  },
  removeTeam: async (req: Request<TeamParams>, res: Response) => {
    await teams.remove(await crmActor(req.user!), req.params.teamId);
    res.status(204).end();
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
  addFollowUp: async (req: Request<IdParams>, res: Response) => {
    res.status(201).json({ followUp: await followUps.add(await crmActor(req.user!), req.params.id, req.body as FollowUpInput) });
  },
  updateFollowUp: async (req: Request<FollowUpParams>, res: Response) => {
    res.json({ followUp: await followUps.update(await crmActor(req.user!), req.params.followUpId, req.body as FollowUpUpdate) });
  },
  removeFollowUp: async (req: Request<FollowUpParams>, res: Response) => {
    await followUps.remove(await crmActor(req.user!), req.params.followUpId);
    res.status(204).end();
  },
  followUpsInRange: async (req: Request, res: Response) => {
    res.json({ items: await followUps.inRange(await crmActor(req.user!), req.query as unknown as FollowUpRangeQuery) });
  },
  followUpsDue: async (req: Request, res: Response) => {
    res.json({ items: await followUps.dueNow(await crmActor(req.user!), (req.query as { assignee?: string }).assignee) });
  },
  file: async (req: Request<IdParams & { fileId: string }>, res: Response) => {
    await sendTicketFile(res, await changes.file(await crmActor(req.user!), req.params.id, req.params.fileId));
  },
};
