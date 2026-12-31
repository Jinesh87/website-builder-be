import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma, ProjectStatus } from "../../../generated/prisma/client.js";
import { dayDate, dayText } from "../../accounts/utils/payment-methods.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import { mayDo } from "../../team/services/staff-access.js";
import type { ProjectReport, ProjectReportQuery, ReportProject, ReportShow } from "../types/project-report.types.js";
import { orderMoney, recordTotals } from "../utils/project-records.js";
import { lateStages, reportCounts, reportMoney, workByPerson, type ReportStage } from "../utils/project-report-math.js";
import { projectCode, projectInclude, toProjectRow } from "../utils/project-view.js";
import { openProjects } from "./projects-access.js";

/** Cancelled projects are never counted. */
const STATUSES: Record<ReportShow, ProjectStatus[]> = {
  all: ["ACTIVE", "ON_HOLD", "COMPLETED"],
  open: ["ACTIVE", "ON_HOLD"],
  completed: ["COMPLETED"],
};

const reportInclude = {
  ...projectInclude,
  invoices: { select: { invoice: { select: { totalPaise: true, accountsPaidPaise: true, status: true, channel: true, paidAt: true } } } },
  purchases: { select: { purchase: { select: { totalPaise: true, returnedPaise: true } } } },
  stock: { select: { quantity: true, costPaise: true } },
} as const satisfies Prisma.ProjectInclude;
type Reported = Prisma.ProjectGetPayload<{ include: typeof reportInclude }>;

function moneyOf(project: Reported) {
  const totals = recordTotals(
    project.invoices.map((link) => orderMoney(link.invoice)),
    project.purchases.map(({ purchase }) => ({ totalPaise: purchase.totalPaise - purchase.returnedPaise })),
    project.stock,
  );
  const costPaise = totals.costPaise + totals.stockCostPaise;
  return { billedPaise: totals.billedPaise, receivedPaise: totals.receivedPaise, duePaise: totals.duePaise, costPaise, profitPaise: totals.billedPaise - costPaise };
}

const stagesOf = (project: Reported): ReportStage[] =>
  project.stages.map((stage) => ({
    projectId: project.id,
    code: projectCode(project.number),
    projectName: project.name,
    active: project.status === "ACTIVE",
    open: project.status === "ACTIVE" || project.status === "ON_HOLD",
    name: stage.name,
    who: stage.owner?.fullName ?? stage.ownerTeam,
    status: stage.status,
    dueOn: stage.dueOn ? dayText(stage.dueOn) : null,
    doneOn: stage.doneAt ? shopToday(stage.doneAt) : null,
  }));

/** Projects → Reports: every project together, the late stages, who has how much work, and the money. */
export class ProjectReportService {
  async report(websiteId: string, query: ProjectReportQuery, actor: AuthUser): Promise<ProjectReport> {
    await openProjects(websiteId, actor);
    const seesMoney = mayDo(actor, "projects.money");
    const started = { ...(query.from ? { gte: dayDate(query.from) } : {}), ...(query.to ? { lte: dayDate(query.to) } : {}) };
    const rows = await prisma.project.findMany({
      where: { websiteId, status: { in: STATUSES[query.show ?? "all"] }, ...(query.from || query.to ? { startDate: started } : {}) },
      include: reportInclude,
      orderBy: { number: "desc" },
    });
    const today = shopToday();
    const projects = rows.map((project): ReportProject => {
      const row = toProjectRow(project, today);
      return {
        id: row.id,
        code: row.code,
        name: row.name,
        customerName: row.customerName,
        status: row.status,
        progress: row.progress,
        current: row.current,
        responsible: row.responsible,
        startDate: dayText(project.startDate),
        finish: row.expectedFinish,
        deadline: project.deadline ? dayText(project.deadline) : null,
        late: row.overdue,
        valuePaise: seesMoney ? project.valuePaise : null,
        budgetPaise: seesMoney ? project.budgetPaise : null,
        money: seesMoney ? moneyOf(project) : null,
      };
    });
    const stages = rows.flatMap(stagesOf);
    return { counts: reportCounts(projects), money: seesMoney ? reportMoney(projects) : null, projects, lateStages: lateStages(stages, today), people: workByPerson(stages, today) };
  }
}

export const projectReportService = new ProjectReportService();
