/**
 * POST <site>/product-ask — "Request a price" and "Notify me when it's back" from a product on a published website.
 * Uses the contact form's anti-bot check. A price request that fails it is kept in the Spam tab (like contact
 * messages); a back-in-stock sign-up that fails it is dropped, so no email ever goes to an address a script typed.
 */
import type { NextFunction, Request, Response } from "express";
import { logger } from "../../../config/logger.js";
import { verifyProof } from "../../contact-guard/contact-proof.js";
import { spamVerdict } from "../../contact-guard/contact-spam.js";
import { liveSiteEngineService } from "../../websites/services/live-site-engine.service.js";
import { PRICE_REQUEST_THANKS, priceRequestService } from "../services/price-request.service.js";
import { STOCK_ALERT_MESSAGES, stockAlertService } from "../services/stock-alert.service.js";
import type { ProductAskInput } from "../types/shop-requests.types.js";
import { productAskSchema } from "../validators/shop-requests.validator.js";

/** Same hidden field and proof field as the contact forms. */
const HONEYPOT_FIELD = "_wb_hp";
const PROOF_FIELD = "_wb_pow";

export function isProductAsk(req: Request): boolean {
  return req.method === "POST" && (req.path === "/product-ask" || req.path === "/api/product-ask");
}

/** The reply a person would get, so a bot can't tell what stopped it. */
function quietReply(kind: unknown): string {
  return kind === "stock" ? STOCK_ALERT_MESSAGES.saved : PRICE_REQUEST_THANKS;
}

export async function handleProductAsk(identifier: string, req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const website = identifier ? await liveSiteEngineService.resolveWebsite(identifier) : null;
    if (!website) {
      res.status(404).json({ error: "Website not found or not published" });
      return;
    }
    const body: Record<string, unknown> = req.body && typeof req.body === "object" ? req.body : {};
    if (typeof body[HONEYPOT_FIELD] === "string" && body[HONEYPOT_FIELD].trim()) {
      logger.info({ websiteId: website.id }, "Product request dropped by the spam trap");
      res.json({ ok: true, message: quietReply(body.kind) });
      return;
    }
    const { value, error } = productAskSchema.validate(body);
    if (error) {
      res.status(400).json({ error: error.details[0]?.message ?? "Check the form and try again." });
      return;
    }
    const input = value as ProductAskInput;
    const proof = await verifyProof(body[PROOF_FIELD], website.id);

    if (input.kind === "stock") {
      if (!proof.ok) {
        logger.info({ websiteId: website.id, reason: proof.reason }, "Back-in-stock sign-up dropped by the anti-bot check");
        res.json({ ok: true, message: STOCK_ALERT_MESSAGES.saved });
        return;
      }
      res.json({ ok: true, message: await stockAlertService.signup(website.id, input) });
      return;
    }

    const verdict = spamVerdict(proof, input.message ?? "");
    if (verdict.action === "drop") {
      logger.info({ websiteId: website.id, reason: verdict.reason }, "Price request dropped by the anti-bot check");
      res.json({ ok: true, message: PRICE_REQUEST_THANKS });
      return;
    }
    await priceRequestService.send(website.id, input, { spamReason: verdict.action === "spam" ? verdict.reason : undefined });
    res.json({ ok: true, message: PRICE_REQUEST_THANKS });
  } catch (error) {
    next(error);
  }
}
