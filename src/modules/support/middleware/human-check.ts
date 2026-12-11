import type { NextFunction, Request, Response } from "express";
import { AppError } from "../../../common/errors/AppError.js";
import { logger } from "../../../config/logger.js";
import { verifyProof } from "../../contact-guard/contact-proof.js";

const NOT_VERIFIED = () =>
  new AppError(400, "We couldn't check that this came from a person. Wait a few seconds and send it again.", "NOT_VERIFIED");

/**
 * Guests pass the contact form's anti-bot check (`_wb_pow` proof, empty `_wb_hp` honeypot); visitors
 * signed in to the Support portal already proved who they are. Put it after the body is parsed.
 */
export async function humanCheck(req: Request, _res: Response, next: NextFunction) {
  if (req.supportVisitor) return next();
  const websiteId = String(req.params.websiteId);
  const body = (req.body ?? {}) as { _wb_pow?: string; _wb_hp?: string };
  if (body._wb_hp?.trim()) return next(NOT_VERIFIED());
  const proof = await verifyProof(body._wb_pow, websiteId);
  if (!proof.ok) {
    logger.info({ websiteId, reason: proof.reason }, "Support request refused by the anti-bot check");
    return next(NOT_VERIFIED());
  }
  next();
}
