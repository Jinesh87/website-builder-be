/**
 * POST <site>/quote-request — the quote basket from a website's "Request a quote" page (site-export
 * quote-basket-runtime.js). Same anti-bot check as the contact forms: a request that fails it is kept in the Spam
 * tab, and a bot never learns what stopped it.
 */
import type { NextFunction, Request, Response } from "express";
import { logger } from "../../../config/logger.js";
import { verifyProof } from "../../contact-guard/contact-proof.js";
import { spamVerdict } from "../../contact-guard/contact-spam.js";
import { uploadPass } from "../../website-enquiries/enquiry-attachments.js";
import { liveSiteEngineService } from "../../websites/services/live-site-engine.service.js";
import { QUOTE_REQUEST_THANKS, quoteRequestService } from "../services/quote-request.service.js";
import type { QuoteRequestInput } from "../types/shop-requests.types.js";
import { quoteRequestSchema } from "../validators/shop-requests.validator.js";

const HONEYPOT_FIELD = "_wb_hp";
const PROOF_FIELD = "_wb_pow";

export function isQuoteRequest(req: Request): boolean {
  return req.method === "POST" && (req.path === "/quote-request" || req.path === "/api/quote-request");
}

export async function handleQuoteRequest(identifier: string, req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const website = identifier ? await liveSiteEngineService.resolveWebsite(identifier) : null;
    if (!website) {
      res.status(404).json({ error: "Website not found or not published" });
      return;
    }
    const body: Record<string, unknown> = req.body && typeof req.body === "object" ? req.body : {};
    if (typeof body[HONEYPOT_FIELD] === "string" && body[HONEYPOT_FIELD].trim()) {
      logger.info({ websiteId: website.id }, "Quote request dropped by the spam trap");
      res.json({ ok: true, message: QUOTE_REQUEST_THANKS, reference: null });
      return;
    }
    const { value, error } = quoteRequestSchema.validate(body);
    if (error) {
      res.status(400).json({ error: error.details[0]?.message ?? "Check the form and try again." });
      return;
    }
    const input = value as QuoteRequestInput;
    const proof = await verifyProof(body[PROOF_FIELD], website.id);
    const verdict = spamVerdict(proof, input.notes ?? "");
    if (verdict.action === "drop") {
      logger.info({ websiteId: website.id, reason: verdict.reason }, "Quote request dropped by the anti-bot check");
      res.json({ ok: true, message: QUOTE_REQUEST_THANKS, reference: null });
      return;
    }
    const sent = await quoteRequestService.send(website.id, input, { spamReason: verdict.action === "spam" ? verdict.reason : undefined });
    // Attached files follow with this pass (website-enquiries/enquiry-files.controller.ts).
    res.json({ ok: true, message: QUOTE_REQUEST_THANKS, reference: sent.reference, uploadPass: uploadPass(sent.id) });
  } catch (error) {
    next(error);
  }
}
