import { UserRole, UserStatus } from "../../../common/constants/roles.js";
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";

/** Staff can't sign in while their company's owner login is suspended by the Super Admin. */
export async function assertStaffCompanyActive(clientId: string | null): Promise<void> {
  const owner = clientId
    ? await prisma.user.findFirst({
        where: { clientId, role: { in: [UserRole.CLIENT, UserRole.PARTNER] } },
        orderBy: { createdAt: "asc" },
        select: { status: true },
      })
    : null;
  if (!owner || owner.status === UserStatus.SUSPENDED) {
    throw new AppError(403, "Your company's account is suspended. Contact the business owner.", "COMPANY_SUSPENDED");
  }
}

/** Ends every staff session of a company (used when the Super Admin suspends it). */
export async function signOutCompanyStaff(clientId: string): Promise<void> {
  await prisma.refreshToken.updateMany({
    where: { revokedAt: null, user: { clientId, role: UserRole.STAFF } },
    data: { revokedAt: new Date() },
  });
}
