import { UserRole, UserStatus } from "../../../common/constants/roles.js";
import { cleanPermissions, type StaffPermission } from "../../../common/constants/staff-permissions.js";
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";

/** What a staff member may do now, kept on `user`. Read each time, so a change on the Team page works at once, without a new sign-in. */
export async function staffPermissions(user: AuthUser): Promise<ReadonlySet<StaffPermission>> {
  const row = await prisma.user.findFirst({
    where: { id: user.id, clientId: user.clientId, role: UserRole.STAFF },
    select: { status: true, staffMember: { select: { permissions: true, team: true } } },
  });
  if (row?.status !== UserStatus.ACTIVE) throw new AppError(401, "Authentication required", "UNAUTHORIZED");
  user.permissions = new Set(cleanPermissions(row.staffMember?.permissions ?? []));
  user.team = row.staffMember?.team ?? null;
  return user.permissions;
}

/** Whether this user may do it: everyone but staff always may (their own rules apply), staff only what they were given. */
export const mayDo = (user: AuthUser, permission: StaffPermission): boolean =>
  user.role !== UserRole.STAFF || Boolean(user.permissions?.has(permission));
