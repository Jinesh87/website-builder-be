import { UserRole } from "../../../common/constants/roles.js";
import { cleanPermissions } from "../../../common/constants/staff-permissions.js";
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma } from "../../../generated/prisma/client.js";
import { companyTeams } from "../../team/services/team-names.service.js";
import type { ProjectPerson, WorkflowInput, WorkflowRow, WorkflowStage } from "../types/projects.types.js";
import { billPercent, cleanStages, totalDays } from "../utils/workflow-stages.js";
import { openProjects } from "./projects-access.js";

const include = { createdBy: { select: { fullName: true } } } as const satisfies Prisma.ProjectWorkflowInclude;
type Workflow = Prisma.ProjectWorkflowGetPayload<{ include: typeof include }>;

const NOT_FOUND = () => new AppError(404, "Workflow not found.", "WORKFLOW_NOT_FOUND");
const NAME_TAKEN = () => new AppError(409, "You already have a workflow with this name.", "WORKFLOW_NAME_TAKEN");
const isClash = (error: unknown) => error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";

function toRow(workflow: Workflow): WorkflowRow {
  const stages = workflow.stages as unknown as WorkflowStage[];
  return {
    id: workflow.id,
    name: workflow.name,
    description: workflow.description,
    stages,
    totalDays: totalDays(stages),
    billPercent: billPercent(stages),
    createdBy: workflow.createdBy?.fullName ?? null,
    updatedAt: workflow.updatedAt.toISOString(),
  };
}

/** The client's own logins (owner and staff) that can be made responsible for a stage. */
async function clientPeople(clientId: string): Promise<ProjectPerson[]> {
  const rows = await prisma.user.findMany({
    where: { clientId, status: { not: "SUSPENDED" } },
    select: { id: true, fullName: true, role: true, staffMember: { select: { permissions: true } } },
    orderBy: { fullName: "asc" },
  });
  return rows.map(({ id, fullName, role, staffMember }) => ({
    id,
    fullName,
    canOpen: role !== UserRole.STAFF || cleanPermissions(staffMember?.permissions ?? []).includes("projects.own"),
  }));
}

async function toData(input: WorkflowInput, clientId: string) {
  const people = new Set((await clientPeople(clientId)).map((person) => person.id));
  return {
    name: input.name.trim(),
    description: input.description?.trim() || null,
    stages: cleanStages(input.stages, people) as unknown as Prisma.InputJsonValue,
  };
}

/** Projects → Workflow templates: the client's own steps for each kind of job. */
export class ProjectWorkflowsService {
  async list(websiteId: string, actor: AuthUser): Promise<WorkflowRow[]> {
    await openProjects(websiteId, actor);
    const rows = await prisma.projectWorkflow.findMany({ where: { websiteId }, include, orderBy: { name: "asc" } });
    return rows.map(toRow);
  }

  async people(websiteId: string, actor: AuthUser): Promise<{ people: ProjectPerson[]; teams: string[] }> {
    const { clientId } = await openProjects(websiteId, actor);
    const [people, teams] = await Promise.all([clientPeople(clientId), companyTeams(clientId)]);
    return { people, teams };
  }

  async get(websiteId: string, workflowId: string, actor: AuthUser): Promise<WorkflowRow> {
    await openProjects(websiteId, actor);
    const workflow = await prisma.projectWorkflow.findFirst({ where: { id: workflowId, websiteId }, include });
    if (!workflow) throw NOT_FOUND();
    return toRow(workflow);
  }

  async create(websiteId: string, input: WorkflowInput, actor: AuthUser): Promise<WorkflowRow> {
    const website = await openProjects(websiteId, actor);
    try {
      return toRow(
        await prisma.projectWorkflow.create({
          data: { websiteId, clientId: website.clientId, createdById: actor.id, ...(await toData(input, website.clientId)) },
          include,
        }),
      );
    } catch (error) {
      throw isClash(error) ? NAME_TAKEN() : error;
    }
  }

  /** Projects already started keep their own copy of the stages, so this changes only later projects. */
  async update(websiteId: string, workflowId: string, input: WorkflowInput, actor: AuthUser): Promise<WorkflowRow> {
    const website = await openProjects(websiteId, actor);
    const data = await toData(input, website.clientId);
    const found = await prisma.projectWorkflow.findFirst({ where: { id: workflowId, websiteId }, select: { id: true } });
    if (!found) throw NOT_FOUND();
    try {
      return toRow(await prisma.projectWorkflow.update({ where: { id: workflowId }, data, include }));
    } catch (error) {
      throw isClash(error) ? NAME_TAKEN() : error;
    }
  }

  async remove(websiteId: string, workflowId: string, actor: AuthUser): Promise<void> {
    await openProjects(websiteId, actor);
    const { count } = await prisma.projectWorkflow.deleteMany({ where: { id: workflowId, websiteId } });
    if (!count) throw NOT_FOUND();
  }
}

export const projectWorkflowsService = new ProjectWorkflowsService();
