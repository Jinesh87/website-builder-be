import type { AuthUser } from "../../../common/middleware/authenticate.js";
import type { Prisma } from "../../../generated/prisma/client.js";

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

/** The stages that are this staff member's work: given to them, or to their team with no person named. */
export function myStagesWhere(user: Pick<AuthUser, "id" | "team">): Prisma.ProjectStageWhereInput {
  const team = user.team?.trim();
  return { OR: [{ ownerUserId: user.id }, ...(team ? [{ ownerUserId: null, ownerTeam: { equals: team, mode: "insensitive" as const } }] : [])] };
}

/** The same rule for a stage that is already loaded. */
export function isMyStage(user: Pick<AuthUser, "id" | "team">, stage: { owner: { id: string } | null; ownerTeam: string | null }): boolean {
  if (stage.owner) return stage.owner.id === user.id;
  return Boolean(user.team?.trim() && stage.ownerTeam && same(user.team, stage.ownerTeam));
}

export type TeamMember = { email: string | null; fullName: string; team: string | null };

/** Who gets a stage's reminder email: the person it is given to, else everyone in the team it is given to. */
export function remindWho(stage: { owner: { email: string | null; fullName: string } | null; ownerTeam: string | null }, members: TeamMember[]): { email: string; fullName: string }[] {
  const people = stage.owner ? [stage.owner] : stage.ownerTeam ? members.filter((member) => member.team && same(member.team, stage.ownerTeam!)) : [];
  return people.flatMap(({ email, fullName }) => (email ? [{ email, fullName }] : []));
}
