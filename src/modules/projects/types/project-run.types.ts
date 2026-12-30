import type { ClaimLine } from "../utils/project-billing.js";
import type { ProjectRecords } from "../utils/project-records.js";
import type { StageApproval, StageBilling, StageFiles, WorkflowStage } from "./projects.types.js";

export type ProjectStatus = "ACTIVE" | "ON_HOLD" | "COMPLETED" | "CANCELLED";
export type ProjectStageStatus = "WAITING" | "IN_PROGRESS" | "AWAITING_APPROVAL" | "DONE";

export type StageTask = { id: string; text: string; done: boolean };
export type StageAttachment = { mediaId: string; name: string; url: string; addedAt: string };

export type ProjectInput = {
  workflowId: string;
  /** Started from this accepted quotation: customer, price and scope come from it unless given. */
  quotationId?: string | null;
  /** Started from this confirmed shop order instead. */
  orderId?: string | null;
  /** The workflow's stages as set up for this job: changed, reordered, added or left out. */
  stages: WorkflowStage[];
  name: string;
  customerName?: string | null;
  customerPhone?: string | null;
  customerEmail?: string | null;
  scope?: string | null;
  valuePaise?: number | null;
  /** What the job may cost. */
  budgetPaise?: number | null;
  /** The day it has to be finished (YYYY-MM-DD). */
  deadline?: string | null;
  startDate: string;
};

export type ProjectDetailsInput = Omit<ProjectInput, "workflowId" | "stages" | "startDate" | "quotationId" | "orderId">;

/** Project-only changes to one stage; the workflow is not touched. */
export type StageChangeInput = { ownerUserId?: string | null; ownerTeam?: string | null; days?: number | null; dueOn?: string | null; note?: string | null; progressPercent?: number };

export type ProjectStageView = {
  id: string;
  name: string;
  owner: { id: string; fullName: string } | null;
  ownerTeam: string | null;
  days: number | null;
  approval: StageApproval;
  waitsForPrevious: boolean;
  files: StageFiles;
  billing: StageBilling;
  billPercent: number;
  /** The milestone amount, when the project has a price. */
  billPaise: number | null;
  remindBeforeDays: number | null;
  remindOverdue: boolean;
  tasks: StageTask[];
  attachments: StageAttachment[];
  status: ProjectStageStatus;
  startedAt: string | null;
  dueOn: string | null;
  expectedEnd: string;
  overdue: boolean;
  doneAt: string | null;
  approvedBy: string | null;
  note: string | null;
  /** WIP: work done, 0–100. */
  progressPercent: number;
  claimLines: ClaimLine[];
  /** Billed for this stage, cancelled bills left out. */
  billedPaise: number;
};

export type ProjectRow = {
  id: string;
  code: string;
  name: string;
  customerName: string | null;
  workflowName: string;
  status: ProjectStatus;
  progress: number;
  /** Names of the stages being worked on now. */
  current: string[];
  /** Who is responsible for those stages. */
  responsible: string[];
  expectedFinish: string;
  overdue: boolean;
};

export type ProjectDetail = ProjectRow & {
  customerPhone: string | null;
  customerEmail: string | null;
  scope: string | null;
  valuePaise: number | null;
  budgetPaise: number | null;
  deadline: string | null;
  /** Every stage is done: it can be approved and closed. */
  readyToClose: boolean;
  closedBy: string | null;
  workflowId: string | null;
  startDate: string;
  completedAt: string | null;
  nextAction: string;
  stages: ProjectStageView[];
  /** Quotation, bills and purchases from Accounts. */
  accounts: ProjectRecords;
};

export type ProjectPage = { projects: ProjectRow[]; page: number; pageSize: number; total: number };
