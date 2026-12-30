import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { dayDate, dayText } from "../../accounts/utils/payment-methods.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import type { ProjectDetail, StageAttachment, StageTask } from "../types/project-run.types.js";
import type { StageApproval, StageBilling, StageFiles, WorkflowStage } from "../types/projects.types.js";
import type { ClaimLine } from "../utils/project-billing.js";
import { addDays } from "../utils/project-flow.js";
import { planStages, type CurrentStage } from "../utils/stage-plan.js";
import { advanceProject } from "./project-advance.js";
import { stageColumns, teamIds } from "./project-stage-data.js";
import { openProjects } from "./projects-access.js";
import { PROJECT_NOT_FOUND, projectsService } from "./projects.service.js";

export type StagesInput = {
  /** Ids of the project's stages when the editor was opened, so a colleague's change isn't undone. */
  knownIds: string[];
  stages: WorkflowStage[];
};

const inUse = {
  invoices: { select: { invoice: { select: { status: true } } } },
  _count: { select: { stock: true } },
} as const satisfies Prisma.ProjectStageInclude;
type StageRecord = Prisma.ProjectStageGetPayload<{ include: typeof inUse }>;

const toCurrent = (stage: StageRecord): CurrentStage => ({
  id: stage.id,
  name: stage.name,
  days: stage.days,
  ownerUserId: stage.ownerUserId,
  ownerTeam: stage.ownerTeam,
  tasks: stage.tasks as StageTask[],
  approval: stage.approval as StageApproval,
  waitsForPrevious: stage.waitsForPrevious,
  files: stage.files as StageFiles,
  billing: stage.billing as StageBilling,
  billPercent: stage.billPercent,
  remindBeforeDays: stage.remindBeforeDays,
  remindOverdue: stage.remindOverdue,
  status: stage.status,
  hasFiles: (stage.attachments as StageAttachment[]).length > 0,
  hasStock: stage._count.stock > 0,
  hasClaims: (stage.claimLines as ClaimLine[]).length > 0,
  hasBills: stage.invoices.some((link) => link.invoice.status !== "CANCELLED"),
});

/** The project's own steps and its closing. The workflow template is never touched from here. */
export class ProjectSetupService {
  /** Adds, removes, reorders and changes the stages of this project only. */
  async setStages(websiteId: string, projectId: string, input: StagesInput, actor: AuthUser): Promise<ProjectDetail> {
    const website = await openProjects(websiteId, actor);
    const people = await teamIds(website.clientId);
    await prisma.$transaction(async (tx) => {
      // One change at a time: a stage finished meanwhile must not be overwritten.
      await tx.$queryRaw`SELECT id FROM projects WHERE id = ${projectId}::uuid FOR UPDATE`;
      const project = await tx.project.findFirst({ where: { id: projectId, websiteId }, include: { stages: { orderBy: { position: "asc" }, include: inUse } } });
      if (!project) throw PROJECT_NOT_FOUND();
      if (project.status === "COMPLETED" || project.status === "CANCELLED") throw new AppError(409, "This project is closed. Reopen it to change its stages.", "PROJECT_CLOSED");
      const known = new Set(input.knownIds);
      if (known.size !== project.stages.length || project.stages.some((stage) => !known.has(stage.id))) {
        throw new AppError(409, "Someone else changed the stages meanwhile. Close this and open it again.", "STAGES_CHANGED");
      }
      const before = new Map(project.stages.map((stage) => [stage.id, stage]));
      const plan = planStages(project.stages.map(toCurrent), input.stages, people);
      if (plan.removed.length) await tx.projectStage.deleteMany({ where: { projectId, id: { in: plan.removed } } });
      const startDay = dayText(project.startDate);
      for (const [position, stage] of plan.stages.entries()) {
        const data = stageColumns(stage, position);
        const now = before.get(stage.id);
        if (stage.isNew || !now) {
          await tx.projectStage.create({ data: { ...data, projectId } });
          continue;
        }
        // New expected days on a running stage move its due day, counted from the day it started.
        const redue = now.startedAt && now.status !== "DONE" && now.days !== stage.days;
        const began = now.startedAt ? shopToday(now.startedAt) : startDay;
        const dueOn = stage.days == null ? null : dayDate(addDays(began > startDay ? began : startDay, stage.days));
        await tx.projectStage.update({ where: { id: stage.id }, data: { ...data, ...(redue ? { dueOn } : {}) } });
      }
      await advanceProject(tx, projectId);
    });
    return projectsService.detail(websiteId, projectId);
  }

  /** Final approval: every stage is done, and the project is closed. */
  async close(websiteId: string, projectId: string, actor: AuthUser): Promise<ProjectDetail> {
    await openProjects(websiteId, actor);
    const project = await prisma.project.findFirst({ where: { id: projectId, websiteId }, select: { status: true, stages: { select: { status: true } } } });
    if (!project) throw PROJECT_NOT_FOUND();
    if (project.status !== "ACTIVE") throw new AppError(409, project.status === "ON_HOLD" ? "Resume the project first." : "This project is closed.", "PROJECT_NOT_ACTIVE");
    const left = project.stages.filter((stage) => stage.status !== "DONE").length;
    if (left) throw new AppError(409, `Finish the ${left} open ${left === 1 ? "stage" : "stages"} first.`, "STAGES_OPEN");
    const me = await prisma.user.findUnique({ where: { id: actor.id }, select: { fullName: true } });
    // Only while it is still running with every stage done, in case a stage was added just now.
    const { count } = await prisma.project.updateMany({
      where: { id: projectId, status: "ACTIVE", stages: { every: { status: "DONE" } } },
      data: { status: "COMPLETED", completedAt: new Date(), closedBy: me?.fullName ?? "Your team" },
    });
    if (!count) throw new AppError(409, "The project changed meanwhile. Open it again.", "PROJECT_CHANGED");
    return projectsService.detail(websiteId, projectId);
  }
}

export const projectSetupService = new ProjectSetupService();
