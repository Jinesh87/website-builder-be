import type { ProjectStatus } from "./project-run.types.js";

export type ReportShow = "all" | "open" | "completed";
export type ProjectReportQuery = { show?: ReportShow; from?: string; to?: string };

/** costPaise: purchases and stock used. profitPaise: billed less costs. */
export type ReportMoney = { billedPaise: number; receivedPaise: number; duePaise: number; costPaise: number; profitPaise: number };

export type ReportProject = {
  id: string;
  code: string;
  name: string;
  customerName: string | null;
  status: ProjectStatus;
  progress: number;
  current: string[];
  responsible: string[];
  startDate: string;
  /** The day it finished, or is expected to. */
  finish: string;
  deadline: string | null;
  late: boolean;
  valuePaise: number | null;
  budgetPaise: number | null;
  /** Null for staff who can't see the money. */
  money: ReportMoney | null;
};

export type ReportLateStage = { projectId: string; code: string; projectName: string; stage: string; who: string | null; dueOn: string; daysLate: number };
/** Stages per person or team. doneLate: finished after their due day. */
export type ReportPerson = { who: string; working: number; late: number; waiting: number; done: number; doneLate: number };

export type ProjectReport = {
  counts: { total: number; running: number; onHold: number; completed: number; late: number };
  /** Null for staff who can't see the money. */
  money: (ReportMoney & { valuePaise: number }) | null;
  projects: ReportProject[];
  lateStages: ReportLateStage[];
  people: ReportPerson[];
};
