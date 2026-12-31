import { env, isProduction } from "../../../config/env.js";
import { logger } from "../../../config/logger.js";
import { createPasswordResetToken, INVITE_TOKEN_TTL_SECONDS } from "../../auth/utils/password-reset.js";
import { emailService } from "../../email/services/email.service.js";

/** Emails a new staff member a link to set their password. Returns whether the email was sent. */
export async function sendStaffInvite(staff: { id: string; email: string; fullName: string }, businessName: string): Promise<boolean> {
  const token = await createPasswordResetToken(staff.id, INVITE_TOKEN_TTL_SECONDS);
  const inviteLink = `${env.FRONTEND_URL}/reset-password?token=${encodeURIComponent(token)}`;
  try {
    await emailService.sendHostingNotice({
      to: staff.email,
      fullName: staff.fullName,
      subject: `${businessName} added you to their team`,
      heading: "You've been added to a team",
      lines: [
        `${businessName} added you as a staff member. You'll have your own login and see only the work they give you.`,
        `Set your password to sign in. This link works for ${INVITE_TOKEN_TTL_SECONDS / 3600} hours.`,
      ],
      actionLabel: "Set your password",
      actionLink: inviteLink,
    });
    return true;
  } catch (error) {
    logger.error({ err: error, userId: staff.id }, "Staff invite email not sent");
    if (!isProduction) logger.warn({ email: staff.email, inviteLink }, "Staff invite link (development fallback)");
    return false;
  }
}
