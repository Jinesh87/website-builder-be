import type { ReportLateStage, ReportMoney, ReportPerson, ReportProject, ProjectReport } from "../types/project-report.types.js";
import type { ProjectStageStatus } from "../types/project-run.types.js";

/** One stage of a reported project, with days in India time. */
export type ReportStage = {
  projectId: string;
  code: string;
  projectName: string;
  /** The project is running: only then can its stages be late. */
  active: boolean;
  /** Running or on hold: its open stages are still somebody's work. */
  open: boolean;
  name: string;
  who: string | null;
  status: ProjectStageStatus;
  dueOn: string | null;
  doneOn: string | null;
};

export const NOBODY = "Nobody yet";
const daysBetween = (from: string, to: string) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
const isLate = (stage: ReportStage, today: string) => stage.active && stage.status !== "DONE" && stage.dueOn !== null && stage.dueOn < today;

/** Late stages, the longest late first. */
export function lateStages(stages: ReportStage[], today: string): ReportLateStage[] {
  return stages
    .filter((stage) => isLate(stage, today))
    .map((stage) => ({
      projectId: stage.projectId,
      code: stage.code,
      projectName: stage.projectName,
      stage: stage.name,
      who: stage.who,
      dueOn: stage.dueOn!,
      daysLate: daysBetween(stage.dueOn!, today),
    }))
    .sort((a, b) => b.daysLate - a.daysLate || a.code.localeCompare(b.code));
}

/** Each person's (or team's) stages: working now, late, still to come, and done. Those with work now come first. */
export function workByPerson(stages: ReportStage[], today: string): ReportPerson[] {
  const people = new Map<string, ReportPerson>();
  for (const stage of stages) {
    const who = stage.who ?? NOBODY;
    const row = people.get(who) ?? { who, working: 0, late: 0, waiting: 0, done: 0, doneLate: 0 };
    if (stage.status === "DONE") {
      row.done += 1;
      if (stage.dueOn && stage.doneOn && stage.doneOn > stage.dueOn) row.doneLate += 1;
    } else if (stage.open) {
      if (stage.status === "WAITING") row.waiting += 1;
      else row.working += 1;
      if (isLate(stage, today)) row.late += 1;
    }
    people.set(who, row);
  }
  return [...people.values()].sort((a, b) => Number(a.who === NOBODY) - Number(b.who === NOBODY) || b.working - a.working || a.who.localeCompare(b.who));
}

export function reportCounts(projects: ReportProject[]): ProjectReport["counts"] {
  const count = (status: string) => projects.filter((project) => project.status === status).length;
  return { total: projects.length, running: count("ACTIVE"), onHold: count("ON_HOLD"), completed: count("COMPLETED"), late: projects.filter((project) => project.late).length };
}

export function reportMoney(projects: ReportProject[]): ReportMoney & { valuePaise: number } {
  const sum = (pick: (project: ReportProject) => number | null | undefined) => projects.reduce((total, project) => total + (pick(project) ?? 0), 0);
  return {
    valuePaise: sum((project) => project.valuePaise),
    billedPaise: sum((project) => project.money?.billedPaise),
    receivedPaise: sum((project) => project.money?.receivedPaise),
    duePaise: sum((project) => project.money?.duePaise),
    costPaise: sum((project) => project.money?.costPaise),
    profitPaise: sum((project) => project.money?.profitPaise),
  };
}
