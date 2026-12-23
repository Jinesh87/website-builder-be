import type { Request, Response } from "express";
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { websiteService } from "../../websites/services/website.service.js";
import { productionService } from "../services/production.service.js";
import type { JobInput, ReleaseInput, UploadInput } from "../types/production.types.js";

type SiteParams = { id: string };
type JobParams = SiteParams & { jobId: string };
type ReleaseParams = SiteParams & { releaseId: string };

async function siteFor(req: Request<SiteParams>): Promise<{ id: string; clientId: string }> {
  await websiteService.assertAccessible(req.params.id, req.user!);
  return prisma.website.findUniqueOrThrow({ where: { id: req.params.id }, select: { id: true, clientId: true } });
}

/** Website owner: Production QR jobs and releases. Errors reach the error handler (Express 5). */
export const productionController = {
  list: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ jobs: await productionService.list(site.id) });
  },
  upload: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    if (!req.file?.buffer) throw new AppError(400, "Choose the release zip to upload.", "RELEASE_MISSING");
    const jobs = await productionService.upload(site.id, site.clientId, req.file.buffer, req.body as UploadInput, req.user!.id);
    res.status(201).json({ jobs });
  },
  updateJob: async (req: Request<JobParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ jobs: await productionService.updateJob(site.id, req.params.jobId, req.body as JobInput) });
  },
  updateRelease: async (req: Request<ReleaseParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ jobs: await productionService.updateRelease(site.id, req.params.releaseId, req.body as ReleaseInput) });
  },
  removeRelease: async (req: Request<ReleaseParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ jobs: await productionService.removeRelease(site.id, req.params.releaseId) });
  },
};
