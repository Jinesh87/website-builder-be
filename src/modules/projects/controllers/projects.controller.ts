import type { Request, Response } from "express";
import { projectStagesService as stages } from "../services/project-stages.service.js";
import { projectSetupService as setup, type StagesInput } from "../services/project-setup.service.js";
import { projectsService as projects, type ProjectFilter } from "../services/projects.service.js";
import type { ProjectDetailsInput, ProjectInput, StageChangeInput } from "../types/project-run.types.js";

type SiteParams = { id: string };
type ProjectParams = SiteParams & { recordId: string };
type StageParams = ProjectParams & { stageId: string };

const ref = (params: StageParams) => ({ websiteId: params.id, projectId: params.recordId, stageId: params.stageId });
const send = async (res: Response, work: Promise<unknown>, code = 200) => res.status(code).json({ project: await work });

/** Website owner: /api/websites/:id/projects. */
export const projectsController = {
  list: async (req: Request<SiteParams>, res: Response) => {
    res.json(await projects.list(req.params.id, req.query as { search?: string; filter?: ProjectFilter; page?: number }, req.user!));
  },
  get: (req: Request<ProjectParams>, res: Response) => send(res, projects.get(req.params.id, req.params.recordId, req.user!)),
  create: (req: Request<SiteParams>, res: Response) => send(res, projects.create(req.params.id, req.body as ProjectInput, req.user!), 201),
  update: (req: Request<ProjectParams>, res: Response) =>
    send(res, projects.update(req.params.id, req.params.recordId, req.body as ProjectDetailsInput, req.user!)),
  setStatus: (req: Request<ProjectParams>, res: Response) =>
    send(res, projects.setStatus(req.params.id, req.params.recordId, (req.body as { status: "ACTIVE" | "ON_HOLD" | "CANCELLED" }).status, req.user!)),
  setStages: (req: Request<ProjectParams>, res: Response) => send(res, setup.setStages(req.params.id, req.params.recordId, req.body as StagesInput, req.user!)),
  close: (req: Request<ProjectParams>, res: Response) => send(res, setup.close(req.params.id, req.params.recordId, req.user!)),
  remove: async (req: Request<ProjectParams>, res: Response) => {
    await projects.remove(req.params.id, req.params.recordId, req.user!);
    res.status(204).end();
  },

  addTask: (req: Request<StageParams>, res: Response) => send(res, stages.addTask(ref(req.params), (req.body as { text: string }).text, req.user!)),
  setTask: (req: Request<StageParams & { taskId: string }>, res: Response) =>
    send(res, stages.setTask(ref(req.params), req.params.taskId, { done: (req.body as { done: boolean }).done }, req.user!)),
  removeTask: (req: Request<StageParams & { taskId: string }>, res: Response) =>
    send(res, stages.setTask(ref(req.params), req.params.taskId, { remove: true }, req.user!)),
  attach: (req: Request<StageParams>, res: Response) => send(res, stages.attach(ref(req.params), (req.body as { mediaId: string }).mediaId, req.user!)),
  detach: (req: Request<StageParams & { mediaId: string }>, res: Response) => send(res, stages.detach(ref(req.params), req.params.mediaId, req.user!)),
  complete: (req: Request<StageParams>, res: Response) => send(res, stages.complete(ref(req.params), req.user!)),
  approve: (req: Request<StageParams>, res: Response) => send(res, stages.approve(ref(req.params), req.user!)),
  sendBack: (req: Request<StageParams>, res: Response) => send(res, stages.sendBack(ref(req.params), (req.body as { note: string | null }).note, req.user!)),
  change: (req: Request<StageParams>, res: Response) => send(res, stages.change(ref(req.params), req.body as StageChangeInput, req.user!)),
};
