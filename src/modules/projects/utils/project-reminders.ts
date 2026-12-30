/** When a running stage needs a reminder. Days are India days, YYYY-MM-DD. */

export type ReminderStage = { status: string; dueOn: string | null; remindBeforeDays: number | null; remindOverdue: boolean; remindedOn: string | null };
export type ReminderKind = "soon" | "overdue";

export const daysBetween = (from: string, to: string) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);

/** At most one reminder a day: while the due day is near ("soon"), then every day it is late ("overdue"). */
export function reminderFor(stage: ReminderStage, today: string): ReminderKind | null {
  if (!stage.dueOn || stage.remindedOn === today) return null;
  if (stage.status !== "IN_PROGRESS" && stage.status !== "AWAITING_APPROVAL") return null;
  const left = daysBetween(today, stage.dueOn);
  if (left < 0) return stage.remindOverdue ? "overdue" : null;
  // Waiting for the customer or the team to approve is not the owner's work, so only the late reminder.
  if (stage.status === "AWAITING_APPROVAL") return null;
  return stage.remindBeforeDays !== null && left <= stage.remindBeforeDays ? "soon" : null;
}

export function reminderText(kind: ReminderKind, stage: { name: string; dueOn: string }, project: { code: string; name: string }, today: string): { title: string; body: string } {
  const left = daysBetween(today, stage.dueOn);
  const when = kind === "overdue" ? `${-left} day${left === -1 ? "" : "s"} late` : left === 0 ? "due today" : `due in ${left} day${left === 1 ? "" : "s"}`;
  return {
    title: `${project.code} ${project.name}: "${stage.name}" is ${when}`,
    body: kind === "overdue"
      ? `The stage "${stage.name}" was due on ${stage.dueOn} and isn't finished yet. Finish it, or change its days for this project.`
      : `The stage "${stage.name}" is ${when} (${stage.dueOn}). Open the project to tick its tasks and mark it done.`,
  };
}
