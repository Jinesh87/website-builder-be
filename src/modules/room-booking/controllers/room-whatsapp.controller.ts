import type { Request, Response } from "express";
import { roomWhatsAppAdminService } from "../services/room-whatsapp-admin.service.js";
import { siteFor } from "./room-admin.controller.js";

type SiteParams = { id: string };

/** Rooms → Settings → WhatsApp, the owner's. Errors reach the error handler (Express 5). */
export const roomWhatsAppController = {
  get: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ whatsapp: await roomWhatsAppAdminService.view(site.id) });
  },
  setEnabled: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ whatsapp: await roomWhatsAppAdminService.setEnabled(site.id, site.clientId, (req.body as { enabled: boolean }).enabled) });
  },
  submitTemplates: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ whatsapp: await roomWhatsAppAdminService.submitTemplates(site.id) });
  },
};
