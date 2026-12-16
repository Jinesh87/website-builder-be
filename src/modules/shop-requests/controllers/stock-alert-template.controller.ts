import type { Request, Response } from "express";
import { websiteService } from "../../websites/services/website.service.js";
import { stockAlertTemplateService } from "../services/stock-alert-template.service.js";

type SiteParams = { id: string };
type TemplateParams = { id: string; templateId: string };

/** Website owner: Shop → Stock alerts → Alert email. Errors reach the error handler (Express 5). */
export class StockAlertTemplateController {
  settings = async (req: Request<SiteParams>, res: Response) => {
    await websiteService.assertAccessible(req.params.id, req.user!);
    res.json(await stockAlertTemplateService.settings(req.params.id));
  };

  setActive = async (req: Request<SiteParams>, res: Response) => {
    await websiteService.assertAccessible(req.params.id, req.user!);
    res.json(await stockAlertTemplateService.setActive(req.params.id, req.body.template));
  };

  create = async (req: Request<SiteParams>, res: Response) => {
    await websiteService.assertAccessible(req.params.id, req.user!);
    res.status(201).json(await stockAlertTemplateService.create(req.params.id, req.body));
  };

  update = async (req: Request<TemplateParams>, res: Response) => {
    await websiteService.assertAccessible(req.params.id, req.user!);
    res.json(await stockAlertTemplateService.update(req.params.id, req.params.templateId, req.body));
  };

  remove = async (req: Request<TemplateParams>, res: Response) => {
    await websiteService.assertAccessible(req.params.id, req.user!);
    await stockAlertTemplateService.remove(req.params.id, req.params.templateId);
    res.status(204).end();
  };

  preview = async (req: Request<SiteParams>, res: Response) => {
    await websiteService.assertAccessible(req.params.id, req.user!);
    const email = await stockAlertTemplateService.preview(req.params.id, req.body);
    res.json({ subject: email.subject, html: email.html });
  };

  sendTest = async (req: Request<SiteParams>, res: Response) => {
    await websiteService.assertAccessible(req.params.id, req.user!);
    res.json({ sentTo: await stockAlertTemplateService.sendTest(req.params.id, req.body, req.user!) });
  };
}

export const stockAlertTemplateController = new StockAlertTemplateController();
