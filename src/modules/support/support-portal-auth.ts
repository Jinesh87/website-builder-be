/**
 * Sign-in to a website's Support portal: the visitor types their email, gets a 6-digit code and is then
 * signed in as that email on that website only. Separate from shop / appointment accounts: no password,
 * no account row. A signed-in visitor sees every ticket raised with their email, including guest ones.
 */
import type { CookieOptions, NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../../common/errors/AppError.js";
import { env, isProduction } from "../../config/env.js";
import { logger } from "../../config/logger.js";
import {
  assertCodeAccepted,
  checkVerificationCode,
  generateVerificationCode,
  getResendCooldownSeconds,
  RESEND_COOLDOWN_SECONDS,
  storeVerificationCode,
  VERIFICATION_CODE_TTL_SECONDS,
} from "../auth/utils/verification-code.js";
import { emailService } from "../email/services/email.service.js";
import { escapeHtml } from "../email/templates/email.templates.js";
import { websiteLiveInfo } from "../websites/services/live-base-url.js";

export type SupportVisitor = { websiteId: string; email: string };

declare global {
  namespace Express {
    interface Request {
      supportVisitor?: SupportVisitor;
    }
  }
}

const SESSION_DAYS = 30;
type PortalTokenPayload = { websiteId: string; email: string; type: "support_portal" };

/** One cookie per website, so two sites on the same domain (or /live/<sub> locally) never share a sign-in. */
const cookieName = (websiteId: string) => `wb_support_${websiteId}`;

function cookieOptions(): CookieOptions {
  return { httpOnly: true, secure: env.COOKIE_SECURE, sameSite: env.COOKIE_SAMESITE, domain: env.COOKIE_DOMAIN, path: "/" };
}

const codeSubject = (websiteId: string, email: string) => `${websiteId}:${email}`;
export const normalEmail = (email: string) => email.trim().toLowerCase();

function readVisitor(req: Request): SupportVisitor | null {
  const websiteId = String(req.params.websiteId ?? "");
  const token = (req.cookies as Record<string, string | undefined> | undefined)?.[cookieName(websiteId)];
  if (!websiteId || !token) return null;
  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as PortalTokenPayload;
    if (payload.type !== "support_portal" || payload.websiteId !== websiteId) return null;
    return { websiteId, email: payload.email };
  } catch {
    return null;
  }
}

export function requireSupportVisitor(req: Request, _res: Response, next: NextFunction) {
  const visitor = readVisitor(req);
  if (!visitor) {
    next(new AppError(401, "Sign in to see your tickets.", "UNAUTHORIZED"));
    return;
  }
  req.supportVisitor = visitor;
  next();
}

/** A missing or expired sign-in just means "guest". */
export function optionalSupportVisitor(req: Request, _res: Response, next: NextFunction) {
  req.supportVisitor = readVisitor(req) ?? undefined;
  next();
}

export function signOutSupportVisitor(res: Response, websiteId: string): void {
  res.clearCookie(cookieName(websiteId), cookieOptions());
}

function emailCode(site: { name: string }, to: string, code: string): Promise<unknown> {
  const minutes = Math.round(VERIFICATION_CODE_TTL_SECONDS / 60);
  const html = `<div style="font-family:Arial,sans-serif;color:#1f2430;max-width:520px;margin:0 auto;padding:24px;">
<p style="margin:0 0 18px;font-weight:bold;font-size:16px;">${escapeHtml(site.name)}</p>
<h1 style="margin:0 0 14px;font-size:20px;">Your sign-in code</h1>
<p style="margin:0 0 16px;line-height:1.55;">Use this code to see your support tickets at ${escapeHtml(site.name)}:</p>
<p style="margin:0 0 16px;font-size:30px;font-weight:bold;letter-spacing:6px;">${escapeHtml(code)}</p>
<p style="margin:0;color:#7a8090;font-size:13px;line-height:1.5;">It works for ${minutes} minutes. If you didn't ask for it, you can ignore this email.</p>
</div>`;
  const text = `Your sign-in code for ${site.name} support: ${code}\n\nIt works for ${minutes} minutes. If you didn't ask for it, ignore this email.`;
  return emailService.sendRendered({ to, subject: `${code} is your sign-in code – ${site.name}`, html, text, fromName: site.name });
}

export const supportPortalAuth = {
  /** Emails a code. Asking again too soon is refused with the seconds left. */
  async sendCode(websiteId: string, rawEmail: string): Promise<{ email: string; resendAvailableInSeconds: number }> {
    const email = normalEmail(rawEmail);
    const subject = codeSubject(websiteId, email);
    const wait = await getResendCooldownSeconds(subject, "support-login");
    if (wait > 0) {
      throw new AppError(429, `Please wait ${wait}s before asking for another code.`, "RESEND_COOLDOWN", { retryAfterSeconds: wait });
    }
    const code = generateVerificationCode();
    await storeVerificationCode(subject, code, "support-login");
    const site = await websiteLiveInfo(websiteId);
    try {
      await emailCode(site, email, code);
    } catch (error) {
      logger.error({ err: error, websiteId }, "Support sign-in code email failed");
      if (!isProduction) logger.info({ code, email }, "Support sign-in code (dev fallback)");
    }
    return { email, resendAvailableInSeconds: RESEND_COOLDOWN_SECONDS };
  },

  /** A correct code signs the visitor in on this website for SESSION_DAYS. */
  async verifyCode(res: Response, websiteId: string, rawEmail: string, code: string): Promise<SupportVisitor> {
    const email = normalEmail(rawEmail);
    assertCodeAccepted(await checkVerificationCode(codeSubject(websiteId, email), code, "support-login"));
    const payload: PortalTokenPayload = { websiteId, email, type: "support_portal" };
    const token = jwt.sign(payload, env.JWT_ACCESS_SECRET, { expiresIn: `${SESSION_DAYS}d` });
    res.cookie(cookieName(websiteId), token, { ...cookieOptions(), maxAge: SESSION_DAYS * 24 * 60 * 60 * 1000 });
    logger.info({ websiteId }, "Support portal sign-in");
    return { websiteId, email };
  },
};
