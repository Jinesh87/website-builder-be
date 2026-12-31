import { newAccountConsent, selfConsent } from "../../whatsapp/services/whatsapp-consent.js";
import { randomUUID } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import { ClientSource, UserRole, UserStatus } from "../../../common/constants/roles.js";
import type { StaffCrmAccess } from "../../../generated/prisma/enums.js";
import { cleanPermissions } from "../../../common/constants/staff-permissions.js";
import type { AuthTokens } from "../../../common/utils/cookies.js";
import { parseDurationMs } from "../../../common/utils/duration.js";
import { activeModules, moduleActive, moduleStateSelect } from "../../client-modules/utils/module-state.js";
import { hashPassword, sha256, verifyPassword } from "../../../common/utils/hash.js";
import {
  refreshTokenLifetime,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../../../common/utils/jwt.js";
import { env, isProduction } from "../../../config/env.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma, type User } from "../../../generated/prisma/client.js";
import { emailService } from "../../email/services/email.service.js";
import { partnerService } from "../../partner/services/partner.service.js";
import { assertStaffCompanyActive } from "../../team/services/staff-company.js";
import type {
  AuthResult,
  ChangePasswordInput,
  LoginInput,
  LoginOtpChallenge,
  PublicUser,
  SignupInput,
  UpdateProfileInput,
  VerificationDispatch,
} from "../types/auth.types.js";
import { clearLoginLockout, getLoginLockStatus, recordFailedLoginAttempt } from "../utils/login-lockout.js";
import {
  consumePasswordResetToken,
  createPasswordResetToken,
  getPasswordResetUserId,
  INVITE_TOKEN_TTL_SECONDS,
  RESET_TOKEN_TTL_SECONDS,
  revokePasswordResetToken,
} from "../utils/password-reset.js";
import { loginOtpService } from "./login-otp.service.js";
import { loginOtpRecipientsService } from "./login-otp-recipients.service.js";
import { emailTaken, loginUserIdByEmail, NO_USER_ID } from "../utils/login-email.js";
import { clearPendingEmail, getPendingEmail, storePendingEmail } from "../utils/pending-email.js";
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

type UserWithClient = User & {
  staffMember: { permissions: string[]; team: string | null; crmAccess: StaffCrmAccess } | null;
  client: { id: string; businessName: string; shopFeatureEnabled: boolean; supportTicketsFeatureEnabled: boolean; appointmentsFeatureEnabled: boolean; chatbotFeatureEnabled: boolean; newsletterFeatureEnabled: boolean; accountsFeatureEnabled: boolean; installedModules: string[]; blockedModules: string[]; grantedModules: string[]; websites: { id: string }[] } | null;
};

/** `websites` holds at most one shop with the POS till on, so the session knows whether to show POS. */
const clientSelect = {
  select: {
    id: true,
    businessName: true,
    shopFeatureEnabled: true,
    supportTicketsFeatureEnabled: true,
    appointmentsFeatureEnabled: true,
    chatbotFeatureEnabled: true,
    newsletterFeatureEnabled: true,
    accountsFeatureEnabled: true,
    ...moduleStateSelect,
    websites: { where: { shopEnabled: true, shopPosEnabled: true }, select: { id: true }, take: 1 },
  },
} as const;

/** What a signed-in session shows: the company's modules and, for staff, what they may do. */
const sessionInclude = { client: clientSelect, staffMember: { select: { permissions: true, team: true, crmAccess: true } } } as const;

/** Compared against when the email is unknown so response time doesn't reveal which accounts exist. */
const dummyPasswordHash = hashPassword(randomUUID());

const INVALID_CREDENTIALS = () =>
  new AppError(401, "Email/username or password is incorrect.", "INVALID_CREDENTIALS");
const INVALID_RESET_LINK = () =>
  new AppError(400, "This reset link is invalid or has expired.", "INVALID_RESET_TOKEN");
const INVALID_REFRESH = () =>
  new AppError(401, "Your session has expired. Please log in again.", "INVALID_TOKEN");

function toPublicUser(user: UserWithClient): PublicUser {
  return {
    id: user.id,
    email: user.email,
    username: user.username,
    fullName: user.fullName,
    phone: user.phone,
    whatsappNotices: user.whatsappNotices,
    role: user.role,
    status: user.status,
    emailVerified: user.emailVerifiedAt !== null,
    permissions: cleanPermissions(user.staffMember?.permissions ?? []),
    team: user.staffMember?.team ?? null,
    crmAccess: user.staffMember?.crmAccess ?? "NONE",
    client: user.client
      ? {
          id: user.client.id,
          businessName: user.client.businessName,
          shopFeatureEnabled: user.client.shopFeatureEnabled,
          posEnabled: moduleActive(user.client, "shop.pos") && user.client.websites.length > 0,
          appointmentsFeatureEnabled: user.client.appointmentsFeatureEnabled,
          supportTicketsFeatureEnabled: user.client.supportTicketsFeatureEnabled,
          chatbotFeatureEnabled: user.client.chatbotFeatureEnabled,
          newsletterFeatureEnabled: user.client.newsletterFeatureEnabled,
          accountsFeatureEnabled: user.client.accountsFeatureEnabled,
          activeModules: activeModules(user.client),
        }
      : null,
    createdAt: user.createdAt.toISOString(),
  };
}

/** Suspended accounts can't use password links; pending ones can (it verifies their email). */
function canUsePasswordLink(status: UserStatus): boolean {
  return status === UserStatus.ACTIVE || status === UserStatus.PENDING_VERIFICATION;
}

/** Usernames can't contain "@", so anything with one is treated as an email. */
async function identifierWhere(identifier: string): Promise<Prisma.UserWhereUniqueInput> {
  if (!identifier.includes("@")) return { username: identifier };
  return { id: (await loginUserIdByEmail(identifier)) ?? NO_USER_ID };
}

/** Prefixed so a typed identifier can never collide with a known account's user-id key. */
function userLockoutKey(userId: string): string {
  return `user:${userId}`;
}

function lockoutKey(user: { id: string } | null, identifier: string): string {
  return user ? userLockoutKey(user.id) : `identifier:${identifier}`;
}

function lockedError(lockedUntil: Date) {
  return new AppError(429, "Too many failed attempts. Try again in 15 minutes.", "LOGIN_LOCKED", {
    lockedUntil: lockedUntil.toISOString(),
  });
}

export class AuthService {
  async signup(input: SignupInput): Promise<VerificationDispatch> {
    const email = input.email.toLowerCase();
    if (await emailTaken(email)) {
      throw new AppError(409, "An account with this email already exists.", "EMAIL_TAKEN");
    }

    let user: UserWithClient;
    try {
      user = await prisma.user.create({
        data: {
          email,
          passwordHash: await hashPassword(input.password),
          fullName: input.fullName.trim(),
          phone: input.phone?.trim() || null,
          ...newAccountConsent(input.phone),
          role: UserRole.CLIENT,
          status: UserStatus.PENDING_VERIFICATION,
          client: {
            create: { businessName: input.businessName.trim(), source: ClientSource.SELF_SIGNUP },
          },
        },
        include: sessionInclude,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        throw new AppError(409, "An account with this email already exists.", "EMAIL_TAKEN");
      }
      throw error;
    }

    logger.info({ userId: user.id, clientId: user.clientId }, "Client signed up");

    if (input.referralCode && user.clientId && user.email) {
      try {
        await partnerService.attributeReferralOnSignup({
          referralCode: input.referralCode,
          userId: user.id,
          clientId: user.clientId,
          customerName: user.fullName,
          customerEmail: user.email,
        });
      } catch (err) {
        logger.error({ err, userId: user.id }, "Failed to attribute referral on signup");
      }
    }

    return this.dispatchVerificationCode({ id: user.id, email, fullName: user.fullName });
  }

  async resendVerification(rawEmail: string): Promise<VerificationDispatch> {
    const email = rawEmail.toLowerCase();
    const user = await prisma.user.findUnique({
      where: { id: (await loginUserIdByEmail(email)) ?? NO_USER_ID },
      include: sessionInclude,
    });

    // Unknown or already-verified addresses get the same response, without sending anything.
    if (!user || user.status !== UserStatus.PENDING_VERIFICATION) {
      return { email, emailSent: true, resendAvailableInSeconds: RESEND_COOLDOWN_SECONDS };
    }

    const cooldown = await getResendCooldownSeconds(user.id);
    if (cooldown > 0) {
      throw new AppError(429, `Please wait ${cooldown}s before requesting another code.`, "RESEND_COOLDOWN", {
        retryAfterSeconds: cooldown,
      });
    }
    return this.dispatchVerificationCode({ id: user.id, email, fullName: user.fullName });
  }

  async verifyEmail(rawEmail: string, code: string): Promise<AuthResult> {
    const email = rawEmail.toLowerCase();
    const user = await prisma.user.findUnique({
      where: { id: (await loginUserIdByEmail(email)) ?? NO_USER_ID },
      include: sessionInclude,
    });

    if (!user) {
      throw new AppError(400, "The code is incorrect.", "INVALID_CODE");
    }
    if (user.status !== UserStatus.PENDING_VERIFICATION) {
      throw new AppError(409, "This email is already verified. Please log in.", "ALREADY_VERIFIED");
    }

    assertCodeAccepted(await checkVerificationCode(user.id, code));

    const verified = await prisma.user.update({
      where: { id: user.id },
      data: { status: UserStatus.ACTIVE, emailVerifiedAt: new Date(), lastSignedInAt: new Date() },
      include: sessionInclude,
    });
    logger.info({ userId: user.id }, "Email verified");

    return this.createSession(verified, true);
  }

  /** Returns a session, or an OTP challenge when LOGIN_OTP_ENABLED and the account has an email to send it to. */
  async login(input: LoginInput): Promise<AuthResult | LoginOtpChallenge> {
    const identifier = input.identifier.trim().toLowerCase();
    const user = await prisma.user.findUnique({
      where: await identifierWhere(identifier),
      include: sessionInclude,
    });
    const lockKey = lockoutKey(user, identifier);

    const lock = await getLoginLockStatus(lockKey);
    if (lock.locked) throw lockedError(lock.lockedUntil);

    const passwordOk = await verifyPassword(input.password, user?.passwordHash ?? (await dummyPasswordHash));

    if (!user || !passwordOk) {
      const afterFail = await recordFailedLoginAttempt(lockKey);
      if (afterFail.locked) throw lockedError(afterFail.lockedUntil);
      throw INVALID_CREDENTIALS();
    }

    // Account state is only revealed once the password is proven correct.
    if (user.status === UserStatus.SUSPENDED) {
      throw new AppError(403, "Your account is suspended. Contact support.", "ACCOUNT_SUSPENDED");
    }
    if (user.status === UserStatus.PENDING_VERIFICATION) {
      throw new AppError(403, "Please verify your email first.", "EMAIL_NOT_VERIFIED", { email: user.email });
    }

    if (env.LOGIN_OTP_ENABLED) {
      if ((await loginOtpRecipientsService.recipientsFor(user)).length > 0) {
        return loginOtpService.start(user, input.remember);
      }
      // Username-only accounts without any email have nowhere to receive a code.
      logger.warn({ userId: user.id }, "Login code skipped: account has no email");
    }

    await clearLoginLockout(lockKey);
    return this.completeLogin(user.id, input.remember);
  }

  /** Second login step: the emailed code. Wrong codes count toward the account's login lockout. */
  async verifyLoginOtp(challengeId: string, code: string): Promise<AuthResult> {
    const pending = await loginOtpService.verify(challengeId, code, async (userId) => {
      await recordFailedLoginAttempt(userLockoutKey(userId));
    });
    const lock = await getLoginLockStatus(userLockoutKey(pending.userId));
    if (lock.locked) throw lockedError(lock.lockedUntil);
    await clearLoginLockout(userLockoutKey(pending.userId));
    return this.completeLogin(pending.userId, pending.remember);
  }

  async resendLoginOtp(challengeId: string): Promise<LoginOtpChallenge> {
    return loginOtpService.resend(challengeId, (userId) => this.findActiveUser(userId));
  }

  /** Accounts with several inboxes: send the code to the one the user picked. */
  async sendLoginOtp(challengeId: string, optionId: number): Promise<LoginOtpChallenge> {
    return loginOtpService.send(challengeId, optionId, (userId) => this.findActiveUser(userId));
  }

  /** Re-reads the account so a suspension between the password and code steps still blocks the login. */
  private async completeLogin(userId: string, remember: boolean): Promise<AuthResult> {
    const existing = await this.findActiveUser(userId);
    const updated = await prisma.user.update({
      where: { id: existing.id },
      data: { lastSignedInAt: new Date() },
      include: sessionInclude,
    });
    return this.createSession(updated, remember);
  }

  /** Rotates the refresh token. Reusing an already-rotated token revokes every session of that user. */
  async refresh(rawRefreshToken: string): Promise<AuthResult> {
    let payload;
    try {
      payload = verifyRefreshToken(rawRefreshToken);
    } catch {
      throw INVALID_REFRESH();
    }

    const stored = await prisma.refreshToken.findUnique({ where: { id: payload.tokenId } });
    if (!stored || stored.tokenHash !== sha256(rawRefreshToken) || stored.userId !== payload.sub) {
      throw INVALID_REFRESH();
    }
    if (stored.revokedAt) {
      await this.revokeAllSessions(stored.userId);
      logger.warn({ userId: stored.userId, tokenId: stored.id }, "Refresh token reuse detected; sessions revoked");
      throw INVALID_REFRESH();
    }
    if (stored.expiresAt < new Date()) {
      throw INVALID_REFRESH();
    }

    const user = await prisma.user.findUnique({
      where: { id: stored.userId },
      include: sessionInclude,
    });
    if (!user || user.status !== UserStatus.ACTIVE) {
      await this.revokeAllSessions(stored.userId);
      throw new AppError(403, "Your account is not active.", "ACCOUNT_INACTIVE");
    }

    const revoked = await prisma.refreshToken.updateMany({
      where: { id: stored.id, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    if (revoked.count === 0) {
      // A concurrent request rotated this token first.
      throw INVALID_REFRESH();
    }

    return this.createSession(user, payload.remember);
  }

  async logout(rawRefreshToken: string | undefined): Promise<void> {
    if (!rawRefreshToken) return;
    try {
      const payload = verifyRefreshToken(rawRefreshToken);
      await prisma.refreshToken.updateMany({
        where: { id: payload.tokenId, tokenHash: sha256(rawRefreshToken), revokedAt: null },
        data: { revokedAt: new Date() },
      });
    } catch {
      // Invalid or expired token: nothing to revoke.
    }
  }

  async me(userId: string): Promise<PublicUser> {
    const user = await prisma.user.findUnique({ where: { id: userId }, include: sessionInclude });
    if (!user || user.status !== UserStatus.ACTIVE) {
      throw new AppError(401, "Authentication required", "UNAUTHORIZED");
    }
    return toPublicUser(user);
  }

  /** Always resolves without revealing whether the account exists. */
  async requestPasswordReset(rawEmail: string): Promise<void> {
    const email = rawEmail.toLowerCase();
    const user = await prisma.user.findUnique({ where: { id: (await loginUserIdByEmail(email)) ?? NO_USER_ID } });
    if (!user || !canUsePasswordLink(user.status)) {
      logger.info({ email }, "Password reset requested for unknown or suspended account");
      return;
    }

    const token = await createPasswordResetToken(user.id);
    const isPartner = user.role === UserRole.PARTNER;
    const linkPath = isPartner ? "/partner/set-password" : "/reset-password";
    const resetLink = `${env.FRONTEND_URL}${linkPath}?token=${encodeURIComponent(token)}`;
    try {
      await emailService.sendPasswordReset({
        to: email,
        fullName: user.fullName,
        resetLink,
        expiresInMinutes: RESET_TOKEN_TTL_SECONDS / 60,
      });
    } catch (error) {
      logger.error({ err: error, userId: user.id }, "Failed to send password reset email");
      if (!isProduction) {
        logger.warn({ resetLink }, "Password reset link (development fallback)");
      }
    }
  }

  /** `isInvite` is true for accounts that haven't set a password / verified their email yet. */
  async getPasswordResetPreview(token: string): Promise<{ email: string; isInvite: boolean }> {
    const userId = await getPasswordResetUserId(token);
    if (!userId) throw INVALID_RESET_LINK();
    const user = await prisma.user.findUnique({ where: { id: userId }, select: { email: true, status: true } });
    if (!user?.email || !canUsePasswordLink(user.status)) throw INVALID_RESET_LINK();
    return { email: user.email, isInvite: user.status === UserStatus.PENDING_VERIFICATION };
  }

  async resetPassword(token: string, newPassword: string): Promise<AuthResult> {
    const userId = await consumePasswordResetToken(token);
    if (!userId) throw INVALID_RESET_LINK();

    const existing = await prisma.user.findUnique({ where: { id: userId }, select: { status: true } });
    if (!existing || !canUsePasswordLink(existing.status)) throw INVALID_RESET_LINK();

    // Opening the emailed link proves ownership of the address, so pending accounts become active.
    const activating = existing.status === UserStatus.PENDING_VERIFICATION;
    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        passwordHash: await hashPassword(newPassword),
        lastSignedInAt: new Date(),
        ...(activating ? { status: UserStatus.ACTIVE, emailVerifiedAt: new Date() } : {}),
      },
      include: sessionInclude,
    });
    await this.revokeAllSessions(user.id);
    await clearLoginLockout(userLockoutKey(user.id));
    logger.info({ userId: user.id, activated: activating }, "Password set from emailed link");

    return this.createSession(user, false);
  }

  /** Signed-in password change; every session is replaced by a fresh one for the current device. */
  async changePassword(userId: string, input: ChangePasswordInput, remember: boolean): Promise<AuthResult> {
    const existing = await prisma.user.findUnique({ where: { id: userId }, select: { passwordHash: true, status: true } });
    if (!existing || existing.status !== UserStatus.ACTIVE) {
      throw new AppError(401, "Authentication required", "UNAUTHORIZED");
    }
    if (await verifyPassword(input.newPassword, existing.passwordHash)) {
      throw new AppError(400, "Choose a password different from your current one.", "PASSWORD_UNCHANGED");
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: { passwordHash: await hashPassword(input.newPassword) },
      include: sessionInclude,
    });
    await this.revokeAllSessions(user.id);
    logger.info({ userId: user.id }, "Password changed");

    return this.createSession(user, remember);
  }

  /** Sets a password chosen by a Super Admin and signs the user out everywhere. */
  async setPasswordByAdmin(userId: string, newPassword: string): Promise<void> {
    await prisma.user.update({ where: { id: userId }, data: { passwordHash: await hashPassword(newPassword) } });
    await this.revokeAllSessions(userId);
    await clearLoginLockout(userLockoutKey(userId));
  }

  /**
   * Phone is contact info only, so it's saved without verification. WhatsApp notices follow the
   * person's own choice (see whatsapp-consent.ts): adding a phone turns them on unless they opted out.
   */
  async updateProfile(userId: string, input: UpdateProfileInput): Promise<PublicUser> {
    const current = await this.findActiveUser(userId);
    const phone = input.phone === undefined ? current.phone : input.phone.trim() || null;
    const user = await prisma.user.update({
      where: { id: userId },
      data: { phone, ...selfConsent(current, { phone, whatsappNotices: input.whatsappNotices }) },
      include: sessionInclude,
    });
    return toPublicUser(user);
  }

  /** Step 1 of adding or changing an email: the address is only saved once the emailed code is confirmed. */
  async requestEmailChange(userId: string, rawEmail: string): Promise<VerificationDispatch> {
    const email = rawEmail.trim().toLowerCase();
    const user = await this.findActiveUser(userId);
    if (email === user.email) {
      throw new AppError(400, "This is already your email address.", "EMAIL_UNCHANGED");
    }
    // Username logins may share an email (e.g. the agency's inbox); email logins need their own.
    if (!user.username && (await emailTaken(email, user.id))) {
      throw new AppError(409, "An account with this email already exists.", "EMAIL_TAKEN");
    }

    const cooldown = await getResendCooldownSeconds(user.id, "email-change");
    if (cooldown > 0) {
      throw new AppError(429, `Please wait ${cooldown}s before requesting another code.`, "RESEND_COOLDOWN", {
        retryAfterSeconds: cooldown,
      });
    }

    const code = generateVerificationCode();
    await storeVerificationCode(user.id, code, "email-change");
    await storePendingEmail(user.id, email);

    let emailSent = true;
    try {
      await emailService.sendEmailChangeCode({
        to: email,
        fullName: user.fullName,
        code,
        expiresInMinutes: VERIFICATION_CODE_TTL_SECONDS / 60,
      });
    } catch (error) {
      emailSent = false;
      logger.error({ err: error, userId: user.id }, "Failed to send email change code");
      if (!isProduction) {
        logger.warn({ email, code }, "Email change code (development fallback)");
      }
    }

    return { email, emailSent, resendAvailableInSeconds: RESEND_COOLDOWN_SECONDS };
  }

  /** Step 2: the code proves the user owns the new address, so it's saved as verified. */
  async confirmEmailChange(userId: string, code: string): Promise<PublicUser> {
    const current = await this.findActiveUser(userId);
    const email = await getPendingEmail(userId);
    if (!email) {
      throw new AppError(400, "The code has expired. Request a new one.", "CODE_EXPIRED");
    }
    assertCodeAccepted(await checkVerificationCode(userId, code, "email-change"));
    await clearPendingEmail(userId);
    if (!current.username && (await emailTaken(email, userId))) {
      throw new AppError(409, "An account with this email already exists.", "EMAIL_TAKEN");
    }

    let user: UserWithClient;
    try {
      user = await prisma.user.update({
        where: { id: userId },
        data: { email, emailVerifiedAt: new Date() },
        include: sessionInclude,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        throw new AppError(409, "An account with this email already exists.", "EMAIL_TAKEN");
      }
      throw error;
    }
    // Reset links point at the old address, so they stop working.
    await revokePasswordResetToken(userId);
    logger.info({ userId }, "Email changed");
    return toPublicUser(user);
  }

  /** Only accounts that log in with a username can go without an email. */
  async removeEmail(userId: string): Promise<PublicUser> {
    const existing = await this.findActiveUser(userId);
    if (!existing.username) {
      throw new AppError(400, "You log in with your email, so it can't be removed.", "EMAIL_REQUIRED");
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: { email: null, emailVerifiedAt: null },
      include: sessionInclude,
    });
    await Promise.all([
      revokePasswordResetToken(userId),
      clearPendingEmail(userId),
      clearVerificationCode(userId, "email-change"),
    ]);
    logger.info({ userId }, "Email removed");
    return toPublicUser(user);
  }

  private async findActiveUser(userId: string): Promise<User> {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user || user.status !== UserStatus.ACTIVE) {
      throw new AppError(401, "Authentication required", "UNAUTHORIZED");
    }
    return user;
  }

  /** Emails an admin-created client a link to set their password. Returns whether the email was sent. */
  async sendInvite(user: { id: string; email: string; fullName: string }): Promise<boolean> {
    const token = await createPasswordResetToken(user.id, INVITE_TOKEN_TTL_SECONDS);
    const inviteLink = `${env.FRONTEND_URL}/reset-password?token=${encodeURIComponent(token)}`;
    try {
      await emailService.sendClientInvite({
        to: user.email,
        fullName: user.fullName,
        inviteLink,
        expiresInHours: INVITE_TOKEN_TTL_SECONDS / 3600,
      });
      return true;
    } catch (error) {
      logger.error({ err: error, userId: user.id }, "Failed to send invite email");
      if (!isProduction) {
        logger.warn({ email: user.email, inviteLink }, "Invite link (development fallback)");
      }
      return false;
    }
  }

  private async dispatchVerificationCode(user: {
    id: string;
    email: string;
    fullName: string;
  }): Promise<VerificationDispatch> {
    const code = generateVerificationCode();
    await storeVerificationCode(user.id, code);

    let emailSent = true;
    try {
      await emailService.sendVerificationCode({
        to: user.email,
        fullName: user.fullName,
        code,
        expiresInMinutes: VERIFICATION_CODE_TTL_SECONDS / 60,
      });
    } catch (error) {
      emailSent = false;
      logger.error({ err: error, userId: user.id }, "Failed to send verification email");
      if (!isProduction) {
        logger.warn({ email: user.email, code }, "Verification code (development fallback)");
      }
    }

    return { email: user.email, emailSent, resendAvailableInSeconds: RESEND_COOLDOWN_SECONDS };
  }

  private async createSession(user: UserWithClient, remember: boolean): Promise<AuthResult> {
    if (user.role === UserRole.STAFF) await assertStaffCompanyActive(user.clientId);
    if ((user.role === UserRole.CLIENT || user.role === UserRole.PARTNER) && !user.clientId) {
      const newClient = await prisma.client.create({
        data: {
          businessName: user.fullName || "My Workspace",
          source: ClientSource.SELF_SIGNUP,
        },
      });
      user = await prisma.user.update({
        where: { id: user.id },
        data: { clientId: newClient.id },
        include: sessionInclude,
      });
    }
    const tokens = await this.issueTokens(user, remember);
    return { user: toPublicUser(user), tokens, remember };
  }

  private async issueTokens(user: User, remember: boolean): Promise<AuthTokens> {
    const tokenId = randomUUID();
    const refreshToken = signRefreshToken({ sub: user.id, tokenId, remember });
    const accessToken = signAccessToken({
      sub: user.id,
      email: user.email,
      role: user.role,
      clientId: user.clientId,
    });

    await prisma.refreshToken.create({
      data: {
        id: tokenId,
        userId: user.id,
        tokenHash: sha256(refreshToken),
        expiresAt: new Date(Date.now() + parseDurationMs(refreshTokenLifetime(remember))),
      },
    });

    return { accessToken, refreshToken };
  }

  async revokeAllSessions(userId: string): Promise<void> {
    await prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}

export const authService = new AuthService();
