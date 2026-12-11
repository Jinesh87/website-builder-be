/**
 * Sign-in to a website's Support portal: the visitor types their email, gets a 6-digit code and is then
 * signed in as that email on that website only. Separate from shop / appointment accounts: no password,
 * no account row. A signed-in visitor sees every ticket raised with their email, including guest ones.
 * The cookie itself lives in utils/support-portal-session, the request check in middleware/support-visitor.
 */
import type { Response } from "express";
import { AppError } from "../../../common/errors/AppError.js";
import { isProduction } from "../../../config/env.js";
import { logger } from "../../../config/logger.js";
import {
  assertCodeAccepted,
  checkVerificationCode,
  generateVerificationCode,
  getResendCooldownSeconds,
  RESEND_COOLDOWN_SECONDS,
  storeVerificationCode,
  VERIFICATION_CODE_TTL_SECONDS,
} from "../../auth/utils/verification-code.js";
import { emailService } from "../../email/services/email.service.js";
import { escapeHtml } from "../../email/templates/email.templates.js";
import { websiteLiveInfo } from "../../websites/services/live-base-url.js";
import type { SupportVisitor } from "../types/support.types.js";
import { normalEmail, startSupportSession } from "../utils/support-portal-session.js";

const codeSubject = (websiteId: string, email: string) => `${websiteId}:${email}`;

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

  /** A correct code signs the visitor in on this website (see SESSION_DAYS). */
  async verifyCode(res: Response, websiteId: string, rawEmail: string, code: string): Promise<SupportVisitor> {
    const email = normalEmail(rawEmail);
    assertCodeAccepted(await checkVerificationCode(codeSubject(websiteId, email), code, "support-login"));
    const visitor = { websiteId, email };
    startSupportSession(res, visitor);
    logger.info({ websiteId }, "Support portal sign-in");
    return visitor;
  },
};
