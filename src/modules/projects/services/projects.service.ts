import { NO_ACCESS } from "../../../common/constants/staff-permissions.js";
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma, ProjectStatus } from "../../../generated/prisma/client.js";
import { dayText } from "../../accounts/utils/payment-methods.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import type { ProjectDetail, ProjectDetailsInput, ProjectInput, ProjectPage } from "../types/project-run.types.js";
import { moduleActive, moduleStateSelect } from "../../client-modules/utils/module-state.js";
import { mayDo } from "../../team/services/staff-access.js";
import { myStagesWhere } from "../utils/project-mine.js";
import { projectRecords } from "../utils/project-records.js";
import { projectInclude, toProjectDetail, toProjectRow } from "../utils/project-view.js";
import { advanceProject } from "./project-advance.js";
import { createProject } from "./project-create.js";
import { checkDeadline, projectDetails, withoutMoney } from "./project-details.js";
import { openProjects } from "./projects-access.js";

const PAGE_SIZE = 20;
export const PROJECT_NOT_FOUND = () => new AppError(404, "Project not found.", "PROJECT_NOT_FOUND");

/** Filter on the list: open = active or on hold. */
export type ProjectFilter = "open" | "completed" | "cancelled" | "all";
const STATUSES: Record<ProjectFilter, ProjectStatus[] | null> = {
  open: ["ACTIVE", "ON_HOLD"],
  completed: ["COMPLETED"],
  cancelled: ["CANCELLED"],
  all: null,
};

/** Projects: jobs run step by step, each with its own copy of a workflow's stages. */
export class ProjectsService {
  async list(websiteId: string, query: { search?: string; filter?: ProjectFilter; page?: number }, actor: AuthUser): Promise<ProjectPage> {
    await openProjects(websiteId, actor);
    const search = query.search?.trim();
    const contains = { contains: search, mode: "insensitive" as const };
    const statuses = STATUSES[query.filter ?? "open"];
    const where: Prisma.ProjectWhereInput = {
      websiteId,
      // Staff without "all projects" get the ones with a stage of theirs or their team's.
      ...(mayDo(actor, "projects.view") ? {} : { stages: { some: myStagesWhere(actor) } }),
      ...(statuses ? { status: { in: statuses } } : {}),
      ...(search ? { OR: [{ name: contains }, { customerName: contains }, { customerPhone: contains }] } : {}),
    };
    const total = await prisma.project.count({ where });
    const page = Math.min(Math.max(1, query.page ?? 1), Math.max(1, Math.ceil(total / PAGE_SIZE)));
    const rows = await prisma.project.findMany({ where, include: projectInclude, orderBy: { number: "desc" }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE });
    const today = shopToday();
    return { projects: rows.map((row) => toProjectRow(row, today)), page, pageSize: PAGE_SIZE, total };
  }

  async get(websiteId: string, projectId: string, actor: AuthUser): Promise<ProjectDetail> {
    await openProjects(websiteId, actor);
    return this.detail(websiteId, projectId);
  }

  async detail(websiteId: string, projectId: string): Promise<ProjectDetail> {
    const project = await prisma.project.findFirst({ where: { id: projectId, websiteId }, include: { ...projectInclude, website: { select: { client: { select: moduleStateSelect } } } } });
    if (!project) throw PROJECT_NOT_FOUND();
    const { client } = project.website;
    const records = await projectRecords(project.id, { accountsOn: moduleActive(client, "accounts"), shopOn: moduleActive(client, "shop") });
    return toProjectDetail(project, shopToday(), records);
  }

  /** Copies the stages, as set up for this job, into the project and starts the first ones. */
  async create(websiteId: string, input: ProjectInput, actor: AuthUser): Promise<ProjectDetail> {
    checkDeadline(input.deadline, input.startDate);
    if (!mayDo(actor, "projects.money")) {
      if (input.quotationId || input.orderId) throw NO_ACCESS();
      input = { ...input, valuePaise: null, budgetPaise: null };
    }
    return this.detail(websiteId, await createProject(websiteId, input, actor));
  }

  async update(websiteId: string, projectId: string, input: ProjectDetailsInput, actor: AuthUser): Promise<ProjectDetail> {
    await openProjects(websiteId, actor);
    const project = await prisma.project.findFirst({ where: { id: projectId, websiteId }, select: { startDate: true } });
    if (!project) throw PROJECT_NOT_FOUND();
    checkDeadline(input.deadline, dayText(project.startDate));
    await prisma.project.update({ where: { id: projectId }, data: mayDo(actor, "projects.money") ? projectDetails(input) : withoutMoney(projectDetails(input)) });
    return this.detail(websiteId, projectId);
  }

  /** Hold, resume, cancel, or reopen a closed project. */
  async setStatus(websiteId: string, projectId: string, status: "ACTIVE" | "ON_HOLD" | "CANCELLED", actor: AuthUser): Promise<ProjectDetail> {
    await openProjects(websiteId, actor);
    const project = await prisma.project.findFirst({ where: { id: projectId, websiteId }, select: { status: true } });
    if (!project) throw PROJECT_NOT_FOUND();
    if (project.status === "COMPLETED" && status !== "ACTIVE") throw new AppError(409, "This project is completed. Reopen it first.", "PROJECT_COMPLETED");
    await prisma.$transaction(async (tx) => {
      await tx.project.update({ where: { id: projectId }, data: { status, completedAt: null, closedBy: null } });
      if (status === "ACTIVE") await advanceProject(tx, projectId);
    });
    return this.detail(websiteId, projectId);
  }

  async remove(websiteId: string, projectId: string, actor: AuthUser): Promise<void> {
    await openProjects(websiteId, actor);
    const { count } = await prisma.project.deleteMany({ where: { id: projectId, websiteId } });
    if (!count) throw PROJECT_NOT_FOUND();
  }
}

export const projectsService = new ProjectsService();
