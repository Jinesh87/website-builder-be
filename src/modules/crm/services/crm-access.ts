/**
 * Who may do what with leads. The business owner is the Admin. Staff get Manager (every lead; can assign and
 * delete) or Staff (only leads they own) on the Team page. Nothing works while the CRM app isn't installed.
 */
import { UserRole, UserStatus } from "../../../common/constants/roles.js";
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { moduleOff } from "../../client-modules/services/require-module.js";
import { moduleActive, moduleStateSelect } from "../../client-modules/utils/module-state.js";
import type { CrmActor, CrmRole } from "../types/crm.types.js";

export const CRM_MODULE = "crm";
export const LEAD_NOT_FOUND = () => new AppError(404, "Lead not found", "LEAD_NOT_FOUND");
const NO_ACCESS = () => new AppError(403, "You don't have access to leads. Ask the business owner to give you access on the Team page.", "CRM_NO_ACCESS");

export async function crmActor(user: AuthUser): Promise<CrmActor> {
  if (!user.clientId || (user.role !== UserRole.CLIENT && user.role !== UserRole.STAFF)) {
    throw new AppError(403, "Insufficient permissions", "FORBIDDEN");
  }
  const row = await prisma.user.findUnique({
    where: { id: user.id },
    select: {
      fullName: true,
      status: true,
      client: { select: moduleStateSelect },
      staffMember: { select: { crmAccess: true } },
      crmTeams: { select: { teamId: true } },
    },
  });
  if (!row || row.status !== UserStatus.ACTIVE) throw new AppError(401, "Authentication required", "UNAUTHORIZED");
  if (!row.client || !moduleActive(row.client, CRM_MODULE)) throw moduleOff(CRM_MODULE);
  let role: CrmRole = "ADMIN";
  if (user.role === UserRole.STAFF) {
    const access = row.staffMember?.crmAccess ?? "NONE";
    if (access === "NONE") throw NO_ACCESS();
    role = access;
  }
  return { userId: user.id, clientId: user.clientId, fullName: row.fullName, role, teamIds: row.crmTeams.map((item) => item.teamId) };
}

/** Leads this person may see: Staff only their own and their teams'. */
export function visibleLeads(actor: CrmActor): Prisma.WebsiteEnquiryWhereInput {
  if (actor.role !== "STAFF") return { clientId: actor.clientId };
  if (!actor.teamIds.length) return { clientId: actor.clientId, ownerId: actor.userId };
  return { clientId: actor.clientId, OR: [{ ownerId: actor.userId }, { teamId: { in: actor.teamIds } }] };
}

/** A sales team of the actor's company, or 400. */
export async function assertCompanyTeam(clientId: string, teamId: string): Promise<{ id: string; name: string }> {
  const team = await prisma.crmTeam.findFirst({ where: { id: teamId, clientId }, select: { id: true, name: true } });
  if (!team) throw new AppError(400, "Choose one of your sales teams.", "CRM_TEAM_INVALID");
  return team;
}

/** A lead this person may see, or 404. */
export async function findLead(actor: CrmActor, id: string) {
  const row = await prisma.websiteEnquiry.findFirst({ where: { AND: [{ id }, visibleLeads(actor)] } });
  if (!row) throw LEAD_NOT_FOUND();
  return row;
}

export const canManage = (actor: CrmActor) => actor.role !== "STAFF";

export function assertManager(actor: CrmActor, what = "do this"): void {
  if (!canManage(actor)) throw new AppError(403, `Only a manager or the business owner can ${what}.`, "CRM_MANAGER_ONLY");
}

/** The owner and every active staff member with CRM access: who a lead can be given to. */
export async function leadPeople(clientId: string): Promise<{ id: string; fullName: string; role: CrmRole }[]> {
  const rows = await prisma.user.findMany({
    where: {
      clientId,
      status: { not: UserStatus.SUSPENDED },
      OR: [{ role: UserRole.CLIENT }, { role: UserRole.STAFF, staffMember: { crmAccess: { not: "NONE" } } }],
    },
    select: { id: true, fullName: true, role: true, staffMember: { select: { crmAccess: true } } },
    orderBy: { createdAt: "asc" },
  });
  return rows.map((row) => ({
    id: row.id,
    fullName: row.fullName,
    role: row.role === UserRole.CLIENT ? "ADMIN" : (row.staffMember?.crmAccess as "MANAGER" | "STAFF"),
  }));
}

export async function assertLeadPerson(clientId: string, userId: string): Promise<{ id: string; fullName: string }> {
  const person = (await leadPeople(clientId)).find((item) => item.id === userId);
  if (!person) throw new AppError(400, "Choose someone who has access to leads.", "CRM_OWNER_INVALID");
  return person;
}

/** A website of the actor's company. */
export async function assertCompanyWebsite(clientId: string, websiteId: string): Promise<void> {
  const site = await prisma.website.count({ where: { id: websiteId, clientId } });
  if (!site) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
}
