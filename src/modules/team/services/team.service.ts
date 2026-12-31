/**
 * A client owner's Team page: staff logins (role STAFF) that see only the modules the owner allows.
 * Disabling a staff member suspends the login and signs them out everywhere.
 */
import { randomUUID } from "node:crypto";
import { UserRole, UserStatus } from "../../../common/constants/roles.js";
import { cleanPermissions } from "../../../common/constants/staff-permissions.js";
import { AppError } from "../../../common/errors/AppError.js";
import { hashPassword } from "../../../common/utils/hash.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { authService } from "../../auth/services/auth.service.js";
import { emailTaken } from "../../auth/utils/login-email.js";
import { revokePasswordResetToken } from "../../auth/utils/password-reset.js";
import { sendStaffInvite } from "./team-invite-email.js";
import type { AddStaffInput, StaffMemberView, StaffStatus, UpdateStaffInput } from "../types/team.types.js";

const staffSelect = {
  id: true,
  fullName: true,
  email: true,
  phone: true,
  status: true,
  lastSignedInAt: true,
  createdAt: true,
  staffMember: { select: { ticketAccess: true, permissions: true, team: true, crmAccess: true } },
} as const satisfies Prisma.UserSelect;

type StaffRow = Prisma.UserGetPayload<{ select: typeof staffSelect }>;

const NOT_FOUND = () => new AppError(404, "Staff member not found", "STAFF_NOT_FOUND");

function statusOf(row: { status: UserStatus }): StaffStatus {
  if (row.status === UserStatus.SUSPENDED) return "DISABLED";
  return row.status === UserStatus.PENDING_VERIFICATION ? "INVITED" : "ACTIVE";
}

function toView(row: StaffRow): StaffMemberView {
  return {
    id: row.id,
    fullName: row.fullName,
    email: row.email ?? "",
    phone: row.phone,
    ticketAccess: row.staffMember?.ticketAccess ?? "ASSIGNED",
    crmAccess: row.staffMember?.crmAccess ?? "NONE",
    permissions: cleanPermissions(row.staffMember?.permissions ?? []),
    team: row.staffMember?.team ?? null,
    status: statusOf(row),
    lastSignedInAt: row.lastSignedInAt?.toISOString() ?? null,
    createdAt: row.createdAt.toISOString(),
  };
}

async function companyOf(clientId: string): Promise<{ businessName: string }> {
  const client = await prisma.client.findUnique({
    where: { id: clientId },
    select: { businessName: true },
  });
  if (!client) throw new AppError(404, "Company not found", "CLIENT_NOT_FOUND");
  return client;
}

async function findStaff(clientId: string, userId: string): Promise<StaffRow> {
  const row = await prisma.user.findFirst({ where: { id: userId, clientId, role: UserRole.STAFF }, select: staffSelect });
  if (!row) throw NOT_FOUND();
  return row;
}

export const teamService = {
  async list(clientId: string): Promise<StaffMemberView[]> {
    const rows = await prisma.user.findMany({
      where: { clientId, role: UserRole.STAFF },
      select: staffSelect,
      orderBy: { createdAt: "asc" },
    });
    return rows.map(toView);
  },

  async add(clientId: string, input: AddStaffInput, actorId: string): Promise<{ member: StaffMemberView; inviteSent: boolean }> {
    const client = await companyOf(clientId);
    const email = input.email.toLowerCase();
    if (await emailTaken(email)) {
      throw new AppError(409, "This email already has an account. Use a different email for this staff member.", "EMAIL_TAKEN");
    }
    const user = await prisma.user.create({
      data: {
        email,
        fullName: input.fullName.trim(),
        phone: input.phone?.trim() || null,
        // Never used: the staff member chooses their password from the invite link.
        passwordHash: await hashPassword(randomUUID()),
        role: UserRole.STAFF,
        status: UserStatus.PENDING_VERIFICATION,
        clientId,
        staffMember: { create: { clientId, ticketAccess: input.ticketAccess, permissions: cleanPermissions(input.permissions), team: input.team?.trim() || null, crmAccess: input.crmAccess ?? "NONE" } },
      },
      select: staffSelect,
    });
    logger.info({ clientId, actorId, staffId: user.id }, "Staff member added");
    const inviteSent = await sendStaffInvite({ id: user.id, email, fullName: user.fullName }, client.businessName);
    return { member: toView(user), inviteSent };
  },

  async update(clientId: string, userId: string, input: UpdateStaffInput): Promise<StaffMemberView> {
    await findStaff(clientId, userId);
    const row = await prisma.user.update({
      where: { id: userId },
      data: {
        ...(input.fullName !== undefined ? { fullName: input.fullName.trim() } : {}),
        ...(input.phone !== undefined ? { phone: input.phone.trim() || null } : {}),
        ...(input.ticketAccess || input.permissions || input.team !== undefined || input.crmAccess
          ? {
              staffMember: {
                update: {
                  ...(input.ticketAccess ? { ticketAccess: input.ticketAccess } : {}),
                  ...(input.team !== undefined ? { team: input.team.trim() || null } : {}),
                  ...(input.crmAccess ? { crmAccess: input.crmAccess } : {}),
                  ...(input.permissions ? { permissions: cleanPermissions(input.permissions) } : {}),
                },
              },
            }
          : {}),
      },
      select: staffSelect,
    });
    return toView(row);
  },

  /** Turning a login back on returns it to "invited" if they never set a password. */
  async setEnabled(clientId: string, userId: string, enabled: boolean, actorId: string): Promise<StaffMemberView> {
    await findStaff(clientId, userId);
    const current = await prisma.user.findUniqueOrThrow({ where: { id: userId }, select: { emailVerifiedAt: true } });
    const status = enabled
      ? current.emailVerifiedAt
        ? UserStatus.ACTIVE
        : UserStatus.PENDING_VERIFICATION
      : UserStatus.SUSPENDED;
    const row = await prisma.user.update({ where: { id: userId }, data: { status }, select: staffSelect });
    if (!enabled) {
      await authService.revokeAllSessions(userId);
      await revokePasswordResetToken(userId);
    }
    logger.info({ clientId, actorId, staffId: userId, enabled }, "Staff member login switched");
    return toView(row);
  },

  async resendInvite(clientId: string, userId: string): Promise<{ inviteSent: boolean }> {
    const client = await companyOf(clientId);
    const row = await findStaff(clientId, userId);
    if (statusOf(row) !== "INVITED" || !row.email) {
      throw new AppError(400, "Only staff who haven't set their password yet can be sent a new invite.", "STAFF_NOT_INVITED");
    }
    return { inviteSent: await sendStaffInvite({ id: row.id, email: row.email, fullName: row.fullName }, client.businessName) };
  },

  async remove(clientId: string, userId: string, actorId: string): Promise<void> {
    await findStaff(clientId, userId);
    await revokePasswordResetToken(userId);
    await prisma.user.delete({ where: { id: userId } });
    logger.info({ clientId, actorId, staffId: userId }, "Staff member removed");
  },
};
