import type { Request, Response } from "express";
import { projectWorkflowsService as workflows } from "../services/project-workflows.service.js";
import type { WorkflowInput } from "../types/projects.types.js";

type SiteParams = { id: string };
type RecordParams = { id: string; recordId: string };

/** Website owner: /api/websites/:id/projects/workflows. */
export const projectWorkflowsController = {
  list: async (req: Request<SiteParams>, res: Response) => {
    res.json({ workflows: await workflows.list(req.params.id, req.user!) });
  },
  people: async (req: Request<SiteParams>, res: Response) => {
    res.json({ people: await workflows.people(req.params.id, req.user!) });
  },
  get: async (req: Request<RecordParams>, res: Response) => {
    res.json({ workflow: await workflows.get(req.params.id, req.params.recordId, req.user!) });
  },
  create: async (req: Request<SiteParams>, res: Response) => {
    res.status(201).json({ workflow: await workflows.create(req.params.id, req.body as WorkflowInput, req.user!) });
  },
  update: async (req: Request<RecordParams>, res: Response) => {
    res.json({ workflow: await workflows.update(req.params.id, req.params.recordId, req.body as WorkflowInput, req.user!) });
  },
  remove: async (req: Request<RecordParams>, res: Response) => {
    await workflows.remove(req.params.id, req.params.recordId, req.user!);
    res.status(204).end();
  },
};
