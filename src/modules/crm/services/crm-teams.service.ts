/**
 * Sales teams: owners and managers group people (e.g. "Interiors team") so a lead can be given to the whole team.
 * Members see the team's leads and one of them takes it.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma } from "../../../generated/prisma/client.js";
import type { CrmActor, CrmTeamInput, CrmTeamView } from "../types/crm.types.js";
import { assertManager, leadPeople } from "./crm-access.js";

const MAX_TEAMS = 50;
const TEAM_NOT_FOUND = () => new AppError(404, "Team not found", "CRM_TEAM_NOT_FOUND");
const NAME_TAKEN = () => new AppError(409, "You already have a team with this name.", "CRM_TEAM_NAME_TAKEN");

const isNameClash = (error: unknown) => error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";

/** Only people who can work on leads can be in a team. */
async function cleanMembers(clientId: string, memberIds: string[]): Promise<string[]> {
  const allowed = new Set((await leadPeople(clientId)).map((person) => person.id));
  const ids = [...new Set(memberIds)];
  if (ids.some((id) => !allowed.has(id))) throw new AppError(400, "Only people with access to leads can be in a team.", "CRM_TEAM_MEMBER_INVALID");
  return ids;
}

export async function listTeams(clientId: string): Promise<CrmTeamView[]> {
  const rows = await prisma.crmTeam.findMany({ where: { clientId }, include: { members: { select: { userId: true } } }, orderBy: { name: "asc" } });
  return rows.map((row) => ({ id: row.id, name: row.name, memberIds: row.members.map((member) => member.userId) }));
}

async function readTeam(clientId: string, id: string): Promise<CrmTeamView> {
  const team = (await listTeams(clientId)).find((item) => item.id === id);
  if (!team) throw TEAM_NOT_FOUND();
  return team;
}

export const crmTeamsService = {
  async create(actor: CrmActor, input: CrmTeamInput): Promise<CrmTeamView> {
    assertManager(actor, "manage sales teams");
    if ((await prisma.crmTeam.count({ where: { clientId: actor.clientId } })) >= MAX_TEAMS) {
      throw new AppError(400, `You can have up to ${MAX_TEAMS} teams.`, "CRM_TEAM_LIMIT");
    }
    const memberIds = await cleanMembers(actor.clientId, input.memberIds);
    try {
      const team = await prisma.crmTeam.create({
        data: { clientId: actor.clientId, name: input.name.trim(), members: { create: memberIds.map((userId) => ({ userId })) } },
      });
      return readTeam(actor.clientId, team.id);
    } catch (error) {
      if (isNameClash(error)) throw NAME_TAKEN();
      throw error;
    }
  },

  /** Renames it and sets its members to exactly `memberIds`. */
  async update(actor: CrmActor, id: string, input: CrmTeamInput): Promise<CrmTeamView> {
    assertManager(actor, "manage sales teams");
    const team = await prisma.crmTeam.findFirst({ where: { id, clientId: actor.clientId } });
    if (!team) throw TEAM_NOT_FOUND();
    const memberIds = await cleanMembers(actor.clientId, input.memberIds);
    try {
      await prisma.$transaction([
        prisma.crmTeam.update({ where: { id }, data: { name: input.name.trim() } }),
        prisma.crmTeamMember.deleteMany({ where: { teamId: id, userId: { notIn: memberIds } } }),
        prisma.crmTeamMember.createMany({ data: memberIds.map((userId) => ({ teamId: id, userId })), skipDuplicates: true }),
      ]);
    } catch (error) {
      if (isNameClash(error)) throw NAME_TAKEN();
      throw error;
    }
    return readTeam(actor.clientId, id);
  },

  /** Its leads stay, just without a team. */
  async remove(actor: CrmActor, id: string): Promise<void> {
    assertManager(actor, "manage sales teams");
    const { count } = await prisma.crmTeam.deleteMany({ where: { id, clientId: actor.clientId } });
    if (!count) throw TEAM_NOT_FOUND();
  },
};
