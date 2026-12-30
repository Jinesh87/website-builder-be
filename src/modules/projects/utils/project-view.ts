import type { Prisma } from "../../../generated/prisma/client.js";
import { dayText } from "../../accounts/utils/payment-methods.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import type { ProjectDetail, ProjectRow, ProjectStageView, StageAttachment, StageTask } from "../types/project-run.types.js";
import type { StageApproval, StageBilling, StageFiles } from "../types/projects.types.js";
import type { ClaimLine } from "./project-billing.js";
import { allDone, expectedEnds, isOverdue, progressPercent, type FlowStage } from "./project-flow.js";
import type { ProjectRecords } from "./project-records.js";

export const projectInclude = {
  stages: { orderBy: { position: "asc" }, include: { owner: { select: { id: true, fullName: true } } } },
} as const satisfies Prisma.ProjectInclude;
export type ProjectRecord = Prisma.ProjectGetPayload<{ include: typeof projectInclude }>;
type StageRecord = ProjectRecord["stages"][number];

export const projectCode = (number: number) => `P-${number}`;

const flowOf = (stage: StageRecord): FlowStage => ({
  id: stage.id,
  status: stage.status,
  waitsForPrevious: stage.waitsForPrevious,
  days: stage.days,
  dueOn: stage.dueOn ? dayText(stage.dueOn) : null,
  doneOn: stage.doneAt ? shopToday(stage.doneAt) : null,
});

const working = (stage: StageRecord) => stage.status === "IN_PROGRESS" || stage.status === "AWAITING_APPROVAL";
const whoDoes = (stage: StageRecord) => stage.owner?.fullName ?? stage.ownerTeam;

const readyToClose = (project: ProjectRecord) => project.status === "ACTIVE" && allDone(project.stages.map(flowOf));

/** One sentence: what has to happen next for the project to move on. */
export function nextAction(project: ProjectRecord): string {
  if (project.status === "COMPLETED") return project.closedBy ? `Approved and closed by ${project.closedBy}.` : "All stages are done.";
  if (project.status === "CANCELLED") return "This project was cancelled.";
  if (project.status === "ON_HOLD") return "On hold. Resume it to carry on.";
  const stage = project.stages.find(working);
  if (!stage) return readyToClose(project) ? "All stages are done. Give the final approval and close the project." : "Nothing to do right now.";
  const who = whoDoes(stage);
  if (stage.status === "AWAITING_APPROVAL") {
    return stage.approval === "customer" ? `Get the customer's approval for "${stage.name}".` : `Your team has to approve "${stage.name}".`;
  }
  const left = (stage.tasks as StageTask[]).filter((task) => !task.done).length;
  const prefix = who ? `${who}: ` : "";
  if (left) return `${prefix}finish ${left} ${left === 1 ? "task" : "tasks"} in "${stage.name}".`;
  if (stage.files === "required" && !(stage.attachments as StageAttachment[]).length) return `${prefix}add files to "${stage.name}".`;
  return `${prefix}mark "${stage.name}" as done.`;
}

export function toProjectRow(project: ProjectRecord, today: string): ProjectRow {
  const flow = project.stages.map(flowOf);
  const now = project.stages.filter(working);
  const live = project.status === "ACTIVE" || project.status === "ON_HOLD";
  return {
    id: project.id,
    code: projectCode(project.number),
    name: project.name,
    customerName: project.customerName,
    workflowName: project.workflowName,
    status: project.status,
    progress: progressPercent(flow),
    current: readyToClose(project) ? ["Ready to close"] : now.map((stage) => stage.name),
    responsible: [...new Set(now.map(whoDoes).filter((who): who is string => Boolean(who)))],
    expectedFinish: project.completedAt ? shopToday(project.completedAt) : expectedEnds(flow, today).finish,
    overdue: live && (flow.some((stage) => isOverdue(stage, today)) || (project.deadline !== null && dayText(project.deadline) < today)),
  };
}

function toStageView(stage: StageRecord, end: string, valuePaise: number | null, today: string, records: ProjectRecords): ProjectStageView {
  const flow = flowOf(stage);
  return {
    id: stage.id,
    name: stage.name,
    owner: stage.owner,
    ownerTeam: stage.ownerTeam,
    days: stage.days,
    approval: stage.approval as StageApproval,
    waitsForPrevious: stage.waitsForPrevious,
    files: stage.files as StageFiles,
    billing: stage.billing as StageBilling,
    billPercent: stage.billPercent,
    billPaise: (stage.billing === "milestone" || stage.billing === "wip") && valuePaise ? Math.round((valuePaise * stage.billPercent) / 100) : null,
    remindBeforeDays: stage.remindBeforeDays,
    remindOverdue: stage.remindOverdue,
    tasks: stage.tasks as StageTask[],
    attachments: stage.attachments as StageAttachment[],
    status: stage.status,
    startedAt: stage.startedAt?.toISOString() ?? null,
    dueOn: flow.dueOn,
    expectedEnd: end,
    overdue: isOverdue(flow, today),
    doneAt: stage.doneAt?.toISOString() ?? null,
    approvedBy: stage.approvedBy,
    note: stage.note,
    progressPercent: stage.progressPercent,
    claimLines: stage.claimLines as ClaimLine[],
    billedPaise: records.invoices.filter((bill) => bill.stageId === stage.id && bill.status !== "cancelled").reduce((sum, bill) => sum + bill.totalPaise, 0),
  };
}

export function toProjectDetail(project: ProjectRecord, today: string, records: ProjectRecords): ProjectDetail {
  const { ends } = expectedEnds(project.stages.map(flowOf), today);
  return {
    ...toProjectRow(project, today),
    customerPhone: project.customerPhone,
    customerEmail: project.customerEmail,
    scope: project.scope,
    valuePaise: project.valuePaise,
    budgetPaise: project.budgetPaise,
    deadline: project.deadline ? dayText(project.deadline) : null,
    readyToClose: readyToClose(project),
    closedBy: project.closedBy,
    workflowId: project.workflowId,
    startDate: dayText(project.startDate),
    completedAt: project.completedAt?.toISOString() ?? null,
    nextAction: nextAction(project),
    stages: project.stages.map((stage) => toStageView(stage, ends.get(stage.id) ?? today, project.valuePaise, today, records)),
    accounts: records,
  };
}
