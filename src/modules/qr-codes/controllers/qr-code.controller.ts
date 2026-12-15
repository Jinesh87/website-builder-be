import type { Request, Response } from "express";
import { prisma } from "../../../config/prisma.js";
import { websiteService } from "../../websites/services/website.service.js";
import { qrCodeService } from "../services/qr-code.service.js";
import type { QrCodeInput } from "../types/qr-code.types.js";

type SiteParams = { id: string };
type ItemParams = { id: string; itemId: string };

/** The website, once the user may manage it. */
async function siteFor(req: Request<SiteParams>): Promise<{ id: string; clientId: string }> {
  await websiteService.assertAccessible(req.params.id, req.user!);
  return prisma.website.findUniqueOrThrow({ where: { id: req.params.id }, select: { id: true, clientId: true } });
}

/** Website owner: saved QR codes. Errors reach the error handler (Express 5). */
export class QrCodeController {
  list = async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ qrCodes: await qrCodeService.list(site.id) });
  };

  create = async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.status(201).json({ qrCode: await qrCodeService.create(site.id, site.clientId, req.body as QrCodeInput, req.user!.id) });
  };

  update = async (req: Request<ItemParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ qrCode: await qrCodeService.update(site.id, req.params.itemId, req.body as QrCodeInput) });
  };

  remove = async (req: Request<ItemParams>, res: Response) => {
    const site = await siteFor(req);
    await qrCodeService.remove(site.id, req.params.itemId);
    res.status(204).end();
  };
}

export const qrCodeController = new QrCodeController();
