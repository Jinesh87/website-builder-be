/** Stage order rules shared by the project services. Days are "YYYY-MM-DD" (India time). */

export type FlowStatus = "WAITING" | "IN_PROGRESS" | "AWAITING_APPROVAL" | "DONE";
export type FlowStage = { id: string; status: FlowStatus; waitsForPrevious: boolean; days: number | null; dueOn: string | null; doneOn: string | null };

export function addDays(day: string, days: number): string {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

const later = (a: string, b: string) => (a > b ? a : b);

/** Stages in groups that run together: a stage that doesn't wait joins the group before it. */
export function blocks<T extends { waitsForPrevious: boolean }>(stages: T[]): T[][] {
  const groups: T[][] = [];
  for (const stage of stages) {
    if (!stage.waitsForPrevious && groups.length) groups[groups.length - 1].push(stage);
    else groups.push([stage]);
  }
  return groups;
}

/** The waiting stages that should start now: those of the first group not fully done. */
export function stagesToStart(stages: FlowStage[]): string[] {
  const open = blocks(stages).find((group) => group.some((stage) => stage.status !== "DONE"));
  return open ? open.filter((stage) => stage.status === "WAITING").map((stage) => stage.id) : [];
}

export const allDone = (stages: FlowStage[]) => stages.length > 0 && stages.every((stage) => stage.status === "DONE");

export const progressPercent = (stages: FlowStage[]) =>
  stages.length ? Math.round((stages.filter((stage) => stage.status === "DONE").length / stages.length) * 100) : 0;

/**
 * Expected end day of each stage, and of the project. Done stages end when they were done; running ones on
 * their due day, or today if that has passed; waiting ones after the group before them, plus their days.
 */
export function expectedEnds(stages: FlowStage[], today: string): { ends: Map<string, string>; finish: string } {
  const ends = new Map<string, string>();
  let groupStart = today;
  let finish = today;
  for (const group of blocks(stages)) {
    let groupEnd = groupStart;
    for (const stage of group) {
      let end: string;
      if (stage.status === "DONE") end = stage.doneOn ?? groupStart;
      else if (stage.dueOn) end = later(stage.dueOn, today);
      else end = addDays(groupStart, stage.days ?? 0);
      ends.set(stage.id, end);
      groupEnd = later(groupEnd, end);
    }
    groupStart = groupEnd;
    finish = groupEnd;
  }
  return { ends, finish };
}

export const isOverdue = (stage: FlowStage, today: string) => stage.status !== "DONE" && stage.dueOn !== null && stage.dueOn < today;
