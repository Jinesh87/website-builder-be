import type { Request, Response } from "express";
import { htmlToPdf } from "../../shop/utils/html-to-pdf.js";
import { roomReportsService } from "../services/room-reports.service.js";
import type { RoomReportQuery } from "../types/room-reports.types.js";
import { renderRoomReportHtml } from "../utils/room-report-html.js";
import { roomReportFilename, roomReportWorkbook } from "../utils/room-report-sheet.js";
import { siteFor } from "./room-admin.controller.js";

type SiteParams = { id: string };
const CONTENT_TYPE = { xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", pdf: "application/pdf" } as const;

/** Rooms → Reports, for the owner. Errors reach the error handler (Express 5). */
export const roomReportsController = {
  report: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    res.json({ report: await roomReportsService.report(site.id, req.query as RoomReportQuery) });
  },
  download: async (req: Request<SiteParams>, res: Response) => {
    const site = await siteFor(req);
    const { format, ...query } = req.query as RoomReportQuery & { format: "xlsx" | "pdf" };
    const report = await roomReportsService.forExport(site.id, query);
    const content = format === "xlsx" ? await roomReportWorkbook(report) : await htmlToPdf(renderRoomReportHtml(report));
    res.setHeader("Content-Type", CONTENT_TYPE[format]);
    res.setHeader("Content-Disposition", `attachment; filename="${roomReportFilename(report, format)}"`);
    res.setHeader("Cache-Control", "no-store");
    res.send(content);
  },
};
