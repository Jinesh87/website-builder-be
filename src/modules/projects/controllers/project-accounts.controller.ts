import type { Request, Response } from "express";
import type { ProjectDetail } from "../types/project-run.types.js";
import { projectFor } from "../utils/project-staff-view.js";
import { projectBillingService as billing, type ClaimInput } from "../services/project-billing.service.js";
import { purchasesToLink, setPurchase } from "../services/project-accounts.service.js";
import { ordersToStart } from "../services/project-order.js";
import { quotationsToStart } from "../services/project-quotation.js";
import { openProjects } from "../services/projects-access.js";

type SiteParams = { id: string };
type ProjectParams = SiteParams & { recordId: string };
type StageParams = ProjectParams & { stageId: string };

const ref = (params: StageParams) => ({ websiteId: params.id, projectId: params.recordId, stageId: params.stageId });
const send = async (req: Request<never>, res: Response, work: Promise<ProjectDetail>) => res.json({ project: projectFor(req.user!, await work) });

/** Website owner: the Accounts side of projects (quotations, bills, purchases). */
export const projectAccountsController = {
  quotations: async (req: Request<SiteParams>, res: Response) => {
    const website = await openProjects(req.params.id, req.user!);
    res.json({ quotations: website.accountsOn ? await quotationsToStart(req.params.id) : [] });
  },
  /** Confirmed shop orders without a project; ?order= checks one. */
  orders: async (req: Request<SiteParams>, res: Response) => {
    const website = await openProjects(req.params.id, req.user!);
    res.json({ orders: website.shopOn ? await ordersToStart(req.params.id, (req.query as { order?: string }).order) : [] });
  },
  purchases: async (req: Request<SiteParams>, res: Response) => {
    res.json({ purchases: await purchasesToLink(req.params.id, (req.query as { search?: string }).search, req.user!) });
  },
  addPurchase: (req: Request<ProjectParams>, res: Response) =>
    send(req as never, res, setPurchase(req.params.id, req.params.recordId, (req.body as { purchaseId: string }).purchaseId, true, req.user!)),
  removePurchase: (req: Request<ProjectParams & { purchaseId: string }>, res: Response) =>
    send(req as never, res, setPurchase(req.params.id, req.params.recordId, req.params.purchaseId, false, req.user!)),
  bill: (req: Request<StageParams>, res: Response) => send(req as never, res, billing.bill(ref(req.params), req.user!)),
  addClaim: (req: Request<StageParams>, res: Response) => send(req as never, res, billing.addClaim(ref(req.params), req.body as ClaimInput, req.user!)),
  removeClaim: (req: Request<StageParams & { lineId: string }>, res: Response) => send(req as never, res, billing.removeClaim(ref(req.params), req.params.lineId, req.user!)),
};
