import type { NextFunction, Request, Response } from "express";
import { AppError } from "../../../common/errors/AppError.js";
import { env } from "../../../config/env.js";
import { prisma } from "../../../config/prisma.js";
import { websiteLiveInfo } from "../../websites/services/live-base-url.js";
import { connectKeysService, type ConnectedSite } from "../services/connect-keys.service.js";
import { productionService, releasePath } from "../services/production.service.js";
import { siteBrand } from "../services/site-brand.js";
import { extensionVersion } from "../services/sketchup-extension.js";
import { nextRevision } from "../utils/next-revision.js";

const connected = (res: Response) => res.locals.connected as ConnectedSite;
/** Newer versions are downloaded from the SketchUp QR page, so each download carries its own connect code. */
const downloadUrl = () => `${env.FRONTEND_URL}/production`;

/** The SketchUp extension, signed in with a website's connect code ("Authorization: Bearer skq_…"). */
export const connectController = {
  authenticate: async (req: Request, res: Response, next: NextFunction) => {
    const code = /^Bearer\s+(\S+)$/i.exec(req.headers.authorization ?? "")?.[1];
    if (!code) throw new AppError(401, "Connect SketchUp to your website first.", "PRODUCTION_KEY_MISSING");
    res.locals.connected = await connectKeysService.resolve(code);
    next();
  },

  /** Which website the code is for, its name, logo and colours for the viewer and labels, and the newest extension version. */
  me: async (_req: Request, res: Response) => {
    const { website } = connected(res);
    const [version, brand] = await Promise.all([extensionVersion(), siteBrand(website.id)]);
    res.json({
      website: website.name,
      brand: brand.business,
      logoUrl: brand.logoUrl,
      color: brand.color,
      onColor: brand.onColor,
      textColor: brand.textColor,
      latestVersion: version,
      downloadUrl: downloadUrl(),
    });
  },

  nextRevision: async (req: Request, res: Response) => {
    const { website } = connected(res);
    const job = await prisma.productionJob.findUnique({
      where: { websiteId_project: { websiteId: website.id, project: String(req.query.project) } },
      select: { releases: { select: { revision: true } } },
    });
    res.json({ revision: nextRevision(job?.releases.map((release) => release.revision) ?? []) });
  },

  upload: async (req: Request, res: Response) => {
    const { website, createdById } = connected(res);
    if (!req.file?.buffer) throw new AppError(400, "The release is missing from the upload.", "RELEASE_MISSING");
    const release = await productionService.store(website.id, website.clientId, req.file.buffer, { note: req.body?.note }, createdById);
    const { baseUrl } = await websiteLiveInfo(website.id);
    res.status(201).json({ url: `${baseUrl}${releasePath(release)}`, revision: release.revision, panelCount: release.panelCount });
  },
};
