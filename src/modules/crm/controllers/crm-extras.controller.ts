import type { NextFunction, Request, Response } from "express";
import { receiveFiles } from "../../../common/middleware/receive-file.js";
import { uploadedFiles } from "../../support/middleware/receive-ticket-files.js";
import { crmActor } from "../services/crm-access.js";
import { crmCustomerService as customers } from "../services/crm-customer.service.js";
import { crmFilesService as files, MAX_LEAD_FILE_MB, MAX_LEAD_FILES_AT_ONCE } from "../services/crm-files.service.js";
import { crmLeadsService as leads } from "../services/crm-leads.service.js";
import { crmReportsService as reports } from "../services/crm-reports.service.js";
import type { CustomerChoice, ReportQuery } from "../types/crm.types.js";

type IdParams = { id: string };

/** Multipart "files" (up to 10) and an optional "label" for them. */
export const receiveLeadFiles = receiveFiles({
  toDisk: true,
  maxBytes: MAX_LEAD_FILE_MB * 1024 * 1024,
  maxFiles: MAX_LEAD_FILES_AT_ONCE,
  tooLarge: (mb) => ({ message: `Each file can be at most ${mb} MB.`, code: "FILE_TOO_LARGE" }),
});

/** Phase 3 of the CRM: customers, files and reports. */
export const crmExtrasController = {
  customerMatches: async (req: Request<IdParams>, res: Response) => {
    res.json(await customers.matches(await crmActor(req.user!), req.params.id));
  },
  convert: async (req: Request<IdParams>, res: Response) => {
    res.json({ lead: await customers.convert(await crmActor(req.user!), req.params.id, req.body as CustomerChoice) });
  },
  addFiles: async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      const actor = await crmActor(req.user!);
      const label = typeof req.body?.label === "string" ? (req.body.label as string) : undefined;
      await files.add(actor, req.params.id, uploadedFiles(req.files), label);
      res.status(201).json(await leads.detail(actor, req.params.id));
    } catch (error) {
      next(error);
    }
  },
  removeFile: async (req: Request<IdParams & { fileId: string }>, res: Response) => {
    await files.remove(await crmActor(req.user!), req.params.id, req.params.fileId);
    res.status(204).end();
  },
  report: async (req: Request, res: Response) => {
    res.json(await reports.report(await crmActor(req.user!), req.query as unknown as ReportQuery));
  },
};
