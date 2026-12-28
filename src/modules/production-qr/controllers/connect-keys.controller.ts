import type { Request, Response } from "express";
import { prisma } from "../../../config/prisma.js";
import { websiteService } from "../../websites/services/website.service.js";
import { connectKeysService } from "../services/connect-keys.service.js";
import { sketchupExtension } from "../services/sketchup-extension.js";

type SiteParams = { id: string };
type KeyParams = SiteParams & { keyId: string };

async function siteFor(req: Request<SiteParams>): Promise<{ id: string; clientId: string }> {
  await websiteService.assertAccessible(req.params.id, req.user!);
  return prisma.website.findUniqueOrThrow({ where: { id: req.params.id }, select: { id: true, clientId: true } });
}

/** Website owner: the codes that connect the SketchUp extension to this website. */
export const connectKeysController = {
  list: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ keys: await connectKeysService.list(site.id) });
  },
  create: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.status(201).json(await connectKeysService.create(site.id, site.clientId, (req.body as { name: string }).name, req.user!.id));
  },
  /** The extension with a new connect code inside, listed as "Downloaded <date>" so it can be disconnected later. */
  download: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    const day = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    const { code } = await connectKeysService.create(site.id, site.clientId, `Downloaded ${day}`, req.user!.id);
    const { file, fileName } = await sketchupExtension(code);
    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);
    res.setHeader("Cache-Control", "no-store");
    res.send(file);
  },
  remove: async (req: Request<KeyParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ keys: await connectKeysService.remove(site.id, req.params.keyId) });
  },
};
