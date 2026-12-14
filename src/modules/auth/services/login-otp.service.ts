import { randomUUID } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import { isProduction } from "../../../config/env.js";
import { logger } from "../../../config/logger.js";
import { redis } from "../../../config/redis.js";
import { emailService } from "../../email/services/email.service.js";
import type { LoginOtpChallenge } from "../types/auth.types.js";
import {
  assertCodeAccepted,
  checkVerificationCode,
  clearVerificationCode,
  generateVerificationCode,
  getResendCooldownSeconds,
  RESEND_COOLDOWN_SECONDS,
  storeVerificationCode,
  VERIFICATION_CODE_TTL_SECONDS,
} from "../utils/verification-code.js";
import { loginOtpRecipientsService, type LoginOtpInbox } from "./login-otp-recipients.service.js";

/**
 * What a password-verified login is waiting on; the session is only issued once the code matches.
 * `inboxes` is fixed when the password is accepted, so the browser only ever picks one by number.
 */
type PendingLogin = { userId: string; remember: boolean; inboxes: LoginOtpInbox[]; chosen: number | null };

type OtpUser = { id: string; email: string | null; username?: string | null; fullName: string; role: string };

const challengeKey = (challengeId: string) => `auth:login-otp:challenge:${challengeId}`;

const CHOOSE_FIRST = () => new AppError(400, "Choose where to send your login code.", "LOGIN_OTP_CHOOSE_RECIPIENT");

const CHALLENGE_EXPIRED = () =>
  new AppError(400, "Your login code has expired. Please log in again.", "LOGIN_CHALLENGE_EXPIRED");

/** "john.doe@gmail.com" -> "jo•••@gmail.com", so the login page can say where codes went without leaking the list. */
export function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!domain) return email;
  return `${local.slice(0, Math.min(2, local.length))}•••@${domain}`;
}

async function loadChallenge(challengeId: string): Promise<PendingLogin> {
  const raw = await redis.get(challengeKey(challengeId));
  if (!raw) throw CHALLENGE_EXPIRED();
  return JSON.parse(raw) as PendingLogin;
}

/** Saves the pending login for a full code lifetime (a new code must not outlive it). */
async function saveChallenge(challengeId: string, pending: PendingLogin): Promise<void> {
  await redis.set(challengeKey(challengeId), JSON.stringify(pending), "EX", VERIFICATION_CODE_TTL_SECONDS);
}

async function clearChallenge(challengeId: string): Promise<void> {
  await Promise.all([redis.del(challengeKey(challengeId)), clearVerificationCode(challengeId, "login")]);
}

/** Emails a new code to one inbox. Outside production the code is also logged, so it works without mail. */
async function sendCode(challengeId: string, user: OtpUser, to: string): Promise<void> {
  const code = generateVerificationCode();
  await storeVerificationCode(challengeId, code, "login");
  try {
    await emailService.sendLoginOtp({
      to,
      fullName: user.fullName,
      code,
      expiresInMinutes: VERIFICATION_CODE_TTL_SECONDS / 60,
      // Shared inboxes get codes for many clients, so name the login the code is for.
      accountEmail: user.username ?? user.email ?? "",
    });
  } catch (error) {
    logger.error({ err: error, userId: user.id, to }, "Failed to send login code");
    if (isProduction) {
      await clearVerificationCode(challengeId, "login");
      throw new AppError(503, "We couldn't send your login code. Please try again shortly.", "LOGIN_OTP_SEND_FAILED");
    }
  }
  if (!isProduction) logger.warn({ userId: user.id, to, code }, "Login code (development only)");
}

function toChallenge(challengeId: string, pending: PendingLogin): LoginOtpChallenge {
  const chosen = pending.chosen === null ? null : pending.inboxes[pending.chosen];
  return {
    otpRequired: true,
    challengeId,
    chooseRecipient: !chosen,
    options: pending.inboxes.map((inbox, id) => ({ id, email: maskEmail(inbox.email), label: inbox.label, isAccount: inbox.isAccount })),
    chosenId: chosen ? pending.chosen : null,
    sentTo: chosen ? [maskEmail(chosen.email)] : [],
    expiresInMinutes: VERIFICATION_CODE_TTL_SECONDS / 60,
    resendAvailableInSeconds: chosen ? RESEND_COOLDOWN_SECONDS : 0,
  };
}

async function assertNoCooldown(challengeId: string): Promise<void> {
  const cooldown = await getResendCooldownSeconds(challengeId, "login");
  if (cooldown > 0) {
    throw new AppError(429, `Please wait ${cooldown}s before requesting another code.`, "RESEND_COOLDOWN", {
      retryAfterSeconds: cooldown,
    });
  }
}

export class LoginOtpService {
  /**
   * Called after the password is verified: parks the login. With one inbox the code goes straight
   * there; with several the user first picks one (see send).
   */
  async start(user: OtpUser, remember: boolean): Promise<LoginOtpChallenge> {
    const challengeId = randomUUID();
    const inboxes = await loginOtpRecipientsService.optionsFor(user);
    const pending: PendingLogin = { userId: user.id, remember, inboxes, chosen: inboxes.length === 1 ? 0 : null };
    await saveChallenge(challengeId, pending);
    if (pending.chosen !== null) {
      await sendCode(challengeId, user, inboxes[0].email);
      logger.info({ userId: user.id }, "Login code sent");
    }
    return toChallenge(challengeId, pending);
  }

  /** Sends the code to the inbox the user picked (also used to switch to another inbox later). */
  async send(challengeId: string, optionId: number, loadUser: (userId: string) => Promise<OtpUser>): Promise<LoginOtpChallenge> {
    const pending = await loadChallenge(challengeId);
    const inbox = pending.inboxes[optionId];
    if (!inbox) throw new AppError(400, "Choose one of the emails shown.", "LOGIN_OTP_UNKNOWN_RECIPIENT");
    await assertNoCooldown(challengeId);
    const user = await loadUser(pending.userId);
    const next = { ...pending, chosen: optionId };
    await saveChallenge(challengeId, next);
    await sendCode(challengeId, user, inbox.email);
    logger.info({ userId: user.id, option: optionId }, "Login code sent");
    return toChallenge(challengeId, next);
  }

  /** A new code to the inbox already chosen. */
  async resend(challengeId: string, loadUser: (userId: string) => Promise<OtpUser>): Promise<LoginOtpChallenge> {
    const pending = await loadChallenge(challengeId);
    if (pending.chosen === null) throw CHOOSE_FIRST();
    await assertNoCooldown(challengeId);
    const user = await loadUser(pending.userId);
    await saveChallenge(challengeId, pending);
    await sendCode(challengeId, user, pending.inboxes[pending.chosen].email);
    return toChallenge(challengeId, pending);
  }

  /**
   * Checks the code and ends the challenge on success. `onWrongCode` lets the caller count the miss
   * toward the account's login lockout, so codes can't be brute-forced by restarting logins.
   */
  async verify(challengeId: string, code: string, onWrongCode: (userId: string) => Promise<void>): Promise<PendingLogin> {
    const pending = await loadChallenge(challengeId);
    const result = await checkVerificationCode(challengeId, code, "login");
    if (result === "invalid") await onWrongCode(pending.userId);
    if (result === "too_many_attempts" || result === "expired") await clearChallenge(challengeId);
    assertCodeAccepted(result);
    await clearChallenge(challengeId);
    return pending;
  }
}

export const loginOtpService = new LoginOtpService();
