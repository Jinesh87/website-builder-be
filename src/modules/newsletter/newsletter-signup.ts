/**
 * POST <site>/newsletter — a visitor's signup from a newsletter box on a published website.
 * Uses the contact form's anti-bot check; anything that fails it gets the normal reply and is not saved,
 * so no welcome email goes to an address a script typed in.
 */
import type { NextFunction, Request, Response } from "express";
import { logger } from "../../config/logger.js";
import { verifyProof } from "../contact-guard/contact-proof.js";
import { liveSiteEngineService } from "../websites/services/live-site-engine.service.js";
import { SUBSCRIBE_MESSAGES, newsletterSubscribeService } from "./newsletter-subscribe.service.js";

/** Same hidden field and proof field as the contact forms. */
const HONEYPOT_FIELD = "_wb_hp";
const PROOF_FIELD = "_wb_pow";

export function isNewsletterSignup(req: Request): boolean {
  return req.method === "POST" && (req.path === "/newsletter" || req.path === "/api/newsletter");
}

export async function handleNewsletterSignup(identifier: string, req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const website = identifier ? await liveSiteEngineService.resolveWebsite(identifier) : null;
    if (!website) {
      res.status(404).json({ error: "Website not found or not published" });
      return;
    }
    const body: Record<string, unknown> = req.body && typeof req.body === "object" ? req.body : {};
    if (typeof body[HONEYPOT_FIELD] === "string" && body[HONEYPOT_FIELD].trim()) {
      logger.info({ websiteId: website.id }, "Newsletter signup dropped by the spam trap");
      res.json({ ok: true, message: SUBSCRIBE_MESSAGES.subscribed });
      return;
    }
    const proof = await verifyProof(body[PROOF_FIELD], website.id);
    if (!proof.ok) {
      logger.info({ websiteId: website.id, reason: proof.reason }, "Newsletter signup dropped by the anti-bot check");
      res.json({ ok: true, message: SUBSCRIBE_MESSAGES.subscribed });
      return;
    }
    const message = await newsletterSubscribeService.subscribe(website.id, {
      email: String(body.email ?? ""),
      source: body.source,
      pagePath: body.pagePath,
    });
    res.json({ ok: true, message });
  } catch (error) {
    next(error);
  }
}
