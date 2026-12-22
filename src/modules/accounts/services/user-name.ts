import { prisma } from "../../../config/prisma.js";

/** The name kept with an earlier version of a bill, to show who replaced it. */
export async function userName(userId: string): Promise<string | null> {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { fullName: true } });
  return user?.fullName ?? null;
}
