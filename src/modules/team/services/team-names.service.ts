import { prisma } from "../../../config/prisma.js";
import { distinctTeams } from "../utils/team-names.js";

/** Every team the company uses already: on its staff, its project stages and its workflow templates. */
export async function companyTeams(clientId: string): Promise<string[]> {
  const [staff, stages, workflows] = await Promise.all([
    prisma.staffMember.findMany({ where: { user: { clientId }, team: { not: null } }, select: { team: true }, distinct: ["team"] }),
    prisma.projectStage.findMany({ where: { project: { clientId }, ownerTeam: { not: null } }, select: { ownerTeam: true }, distinct: ["ownerTeam"] }),
    prisma.projectWorkflow.findMany({ where: { clientId }, select: { stages: true } }),
  ]);
  const planned = workflows.flatMap((workflow) => workflow.stages as unknown as { ownerTeam?: string | null }[]);
  return distinctTeams([...staff.map((row) => row.team), ...stages.map((row) => row.ownerTeam), ...planned.map((stage) => stage.ownerTeam)]);
}
