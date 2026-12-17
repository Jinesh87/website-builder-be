/**
 * POST <site>/enquiry-files — files for an enquiry the page has just sent (bulk order list, BOQ, photos).
 * Multipart: up to 6 "files", "labels" (JSON array: the form field each file came from) and "pass" (the upload pass
 * from the form's reply, enquiry-attachments.ts). Without a valid pass nothing is stored.
 */
import type { NextFunction, Request, Response } from "express";
import { receiveFiles } from "../../common/middleware/receive-file.js";
import { logger } from "../../config/logger.js";
import { uploadedFiles } from "../support/middleware/receive-ticket-files.js";
import { liveSiteEngineService } from "../websites/services/live-site-engine.service.js";
import { attachEnquiryFiles, MAX_ENQUIRY_FILE_MB, MAX_ENQUIRY_FILES } from "./enquiry-attachments.js";

const receive = receiveFiles({
  toDisk: true,
  maxBytes: MAX_ENQUIRY_FILE_MB * 1024 * 1024,
  maxFiles: MAX_ENQUIRY_FILES,
  tooLarge: (mb) => ({ message: `Each file can be at most ${mb} MB.`, code: "FILE_TOO_LARGE" }),
});

export function isEnquiryFiles(req: Request): boolean {
  return req.method === "POST" && (req.path === "/enquiry-files" || req.path === "/api/enquiry-files");
}

function labelsFrom(raw: unknown): string[] {
  try {
    const parsed: unknown = JSON.parse(typeof raw === "string" ? raw : "[]");
    return Array.isArray(parsed) ? parsed.map((label) => String(label ?? "")) : [];
  } catch {
    return [];
  }
}

export function handleEnquiryFiles(identifier: string, req: Request, res: Response, next: NextFunction): void {
  receive(req, res, (error?: unknown) => {
    if (error) return next(error);
    void (async () => {
      const website = identifier ? await liveSiteEngineService.resolveWebsite(identifier) : null;
      if (!website) {
        res.status(404).json({ error: "Website not found or not published" });
        return;
      }
      const files = uploadedFiles(req.files);
      if (files.length === 0) {
        res.json({ ok: true, files: 0 });
        return;
      }
      const body = (req.body ?? {}) as Record<string, unknown>;
      const count = await attachEnquiryFiles(website.id, body.pass, files, labelsFrom(body.labels));
      logger.info({ websiteId: website.id, files: count }, "Enquiry files received");
      res.json({ ok: true, files: count });
    })().catch(next);
  });
}
