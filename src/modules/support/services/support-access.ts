/**
 * Who may work on which tickets in the dashboard: the company owner sees everything; staff see every
 * ticket or only the ones assigned to them (Team page). Nothing works while the Super Admin switch is off.
 */
import { UserRole, UserStatus } from "../../../common/constants/roles.js";
import { NO_ACCESS } from "../../../common/constants/staff-permissions.js";
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import type { SupportActor } from "../types/support.types.js";

export const SUPPORT_OFF = () =>
  new AppError(403, "Support tickets aren't turned on for this account. Contact us to have them turned on.", "SUPPORT_TICKETS_OFF");
export const TICKET_NOT_FOUND = () => new AppError(404, "Ticket not found", "TICKET_NOT_FOUND");
export const OWNER_ONLY = () => new AppError(403, "Only the business owner can change this.", "OWNER_ONLY");

export async function supportActor(user: AuthUser): Promise<SupportActor> {
  if (!user.clientId || (user.role !== UserRole.CLIENT && user.role !== UserRole.STAFF)) {
    throw new AppError(403, "Insufficient permissions", "FORBIDDEN");
  }
  const row = await prisma.user.findUnique({
    where: { id: user.id },
    select: {
      fullName: true,
      status: true,
      client: { select: { supportTicketsFeatureEnabled: true } },
      staffMember: { select: { ticketAccess: true, permissions: true } },
    },
  });
  if (!row || row.status !== UserStatus.ACTIVE) throw new AppError(401, "Authentication required", "UNAUTHORIZED");
  if (!row.client?.supportTicketsFeatureEnabled) throw SUPPORT_OFF();
  const isOwner = user.role === UserRole.CLIENT;
  if (!isOwner && !row.staffMember?.permissions.includes("support.tickets")) throw NO_ACCESS();
  return {
    userId: user.id,
    clientId: user.clientId,
    fullName: row.fullName,
    isOwner,
    assignedOnly: !isOwner && row.staffMember?.ticketAccess !== "ALL",
  };
}

/** Tickets this person may see. */
export function visibleTickets(actor: SupportActor): Prisma.SupportTicketWhereInput {
  return actor.assignedOnly ? { clientId: actor.clientId, assigneeId: actor.userId } : { clientId: actor.clientId };
}

export function assertOwner(actor: SupportActor): void {
  if (!actor.isOwner) throw OWNER_ONLY();
}

/** A website of the actor's company. */
export async function assertCompanyWebsite(actor: SupportActor, websiteId: string): Promise<{ id: string; name: string }> {
  const site = await prisma.website.findFirst({ where: { id: websiteId, clientId: actor.clientId }, select: { id: true, name: true } });
  if (!site) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  return site;
}

/** The owner and staff who can be given tickets (logins that aren't disabled). */
export async function assignablePeople(clientId: string): Promise<{ id: string; fullName: string; isOwner: boolean }[]> {
  const rows = await prisma.user.findMany({
    where: {
      clientId,
      OR: [{ role: UserRole.CLIENT }, { role: UserRole.STAFF, staffMember: { permissions: { has: "support.tickets" } } }],
      status: { not: UserStatus.SUSPENDED },
    },
    select: { id: true, fullName: true, role: true },
    orderBy: { createdAt: "asc" },
  });
  return rows.map((row) => ({ id: row.id, fullName: row.fullName, isOwner: row.role === UserRole.CLIENT }));
}
