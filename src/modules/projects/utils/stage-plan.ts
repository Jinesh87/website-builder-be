import { randomUUID } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import type { ProjectStageStatus, StageTask } from "../types/project-run.types.js";
import type { WorkflowStage } from "../types/projects.types.js";
import { cleanStages } from "./workflow-stages.js";

/** A project's stage as it is now, and what already hangs on it. */
export type CurrentStage = Omit<WorkflowStage, "enabled" | "tasks"> & {
  tasks: StageTask[];
  status: ProjectStageStatus;
  hasFiles: boolean;
  hasStock: boolean;
  hasClaims: boolean;
  /** A bill that isn't cancelled. */
  hasBills: boolean;
};
export type PlannedStage = Omit<WorkflowStage, "enabled" | "tasks"> & { tasks: StageTask[]; isNew: boolean };
export type StagePlan = { stages: PlannedStage[]; removed: string[] };

const conflict = (message: string, code: string) => new AppError(409, message, code);
const newTask = (text: string): StageTask => ({ id: randomUUID(), text, done: false });

/** The typed task list, keeping the ticks of tasks whose text is still there. */
export function mergeTasks(texts: string[], current: StageTask[]): StageTask[] {
  const left = [...current];
  return texts.map((text) => {
    const at = left.findIndex((task) => task.text === text);
    return at < 0 ? newTask(text) : left.splice(at, 1)[0];
  });
}

/** Why a stage can't be taken out of the project, or null when it can. */
export function removeProblem(stage: CurrentStage): string | null {
  if (stage.status === "DONE") return `"${stage.name}" is done, so it stays in the project.`;
  if (stage.hasBills) return `"${stage.name}" has a bill. Cancel the bill in Accounts first.`;
  if (stage.hasClaims) return `"${stage.name}" has claim lines. Remove them first.`;
  if (stage.hasStock) return `Stock was used for "${stage.name}". Return it first.`;
  if (stage.hasFiles) return `"${stage.name}" has files. Remove them first.`;
  return null;
}

/** The wanted settings, with the ones that can't change any more put back as they are. */
function keepLocked(wanted: WorkflowStage, now: CurrentStage): WorkflowStage {
  const next = { ...wanted };
  if (now.status !== "WAITING") next.waitsForPrevious = now.waitsForPrevious;
  if (now.status === "AWAITING_APPROVAL") next.approval = now.approval;
  if (now.hasBills || now.hasClaims) Object.assign(next, { billing: now.billing, billPercent: now.billPercent });
  if (now.hasFiles && next.files === "off") next.files = now.files;
  if (now.status !== "DONE") return next;
  // Finished work is history: only its billing can still be set, when nothing was billed.
  const { status: _s, hasFiles: _f, hasStock: _k, hasClaims: _c, hasBills: _b, tasks, ...settings } = now;
  return { ...settings, enabled: true, tasks: tasks.map((task) => task.text), billing: next.billing, billPercent: next.billPercent };
}

/** Checks the wanted stages against the project's and says what to add, change and take out. */
export function planStages(current: CurrentStage[], wanted: WorkflowStage[], people: Set<string>): StagePlan {
  const byId = new Map(current.map((stage) => [stage.id, stage]));
  const kept = wanted.filter((stage) => stage.enabled);
  const keptIds = new Set(kept.map((stage) => stage.id));
  const removed = current.filter((stage) => !keptIds.has(stage.id));
  for (const stage of removed) {
    const problem = removeProblem(stage);
    if (problem) throw conflict(problem, "STAGE_IN_USE");
  }

  const cleaned = cleanStages(kept.map((stage) => (byId.has(stage.id) ? keepLocked(stage, byId.get(stage.id)!) : stage)), people);
  const started = current.filter((stage) => stage.status !== "WAITING" && keptIds.has(stage.id)).map((stage) => stage.id);
  if (started.some((id, index) => cleaned[index]?.id !== id)) {
    throw conflict("Stages that have started stay first, in the order they are in. Put new and waiting stages after them.", "STARTED_STAGE_MOVED");
  }
  return {
    removed: removed.map((stage) => stage.id),
    stages: cleaned.map(({ enabled: _enabled, tasks, ...stage }) => {
      const now = byId.get(stage.id);
      return { ...stage, isNew: !now, tasks: now?.status === "DONE" ? now.tasks : mergeTasks(tasks, now?.tasks ?? []) };
    }),
  };
}
