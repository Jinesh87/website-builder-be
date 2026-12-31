import type { Request, Response } from "express";
import { projectReportExportService as files } from "../services/project-report-export.service.js";
import { projectReportService } from "../services/project-report.service.js";
import type { ProjectReportQuery } from "../types/project-report.types.js";

type SiteParams = { id: string };

/** Projects → Reports: all projects together, on screen or as a file. */
export const projectReportController = {
  report: async (req: Request<SiteParams>, res: Response) => {
    res.json({ report: await projectReportService.report(req.params.id, req.query as ProjectReportQuery, req.user!) });
  },
  file: async (req: Request<SiteParams & { format: string }>, res: Response) => {
    const { id, format } = req.params;
    const query = req.query as ProjectReportQuery;
    const file = format === "pdf" ? await files.pdf(id, query, req.user!) : await files.csv(id, query, req.user!);
    res.setHeader("Content-Disposition", `attachment; filename="${file.filename}"`);
    res.type(format).send(file.content);
  },
};
