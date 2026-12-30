import { randomUUID } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import type { WorkflowStage } from "../types/projects.types.js";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const bad = (message: string, code: string) => new AppError(400, message, code);

/** Tidies the stages and checks they make sense together. `people` = ids that may be responsible. */
export function cleanStages(stages: WorkflowStage[], people: Set<string>): WorkflowStage[] {
  const seenIds = new Set<string>();
  const seenNames = new Set<string>();
  const cleaned = stages.map((stage) => {
    const name = stage.name.trim();
    if (seenNames.has(name.toLowerCase())) throw bad(`Two stages are called "${name}". Give each stage its own name.`, "STAGE_NAME_TWICE");
    seenNames.add(name.toLowerCase());
    if (stage.ownerUserId && !people.has(stage.ownerUserId)) throw bad(`The person on "${name}" isn't in your team.`, "STAGE_OWNER_UNKNOWN");
    const id = UUID.test(stage.id) && !seenIds.has(stage.id) ? stage.id : randomUUID();
    seenIds.add(id);
    return {
      ...stage,
      id,
      name,
      ownerTeam: stage.ownerTeam?.trim() || null,
      tasks: stage.tasks.map((task) => task.trim()).filter(Boolean),
      billPercent: stage.billing === "milestone" || stage.billing === "wip" ? stage.billPercent : 0,
    };
  });
  const on = cleaned.filter((stage) => stage.enabled);
  if (!on.length) throw bad("Turn on at least one stage.", "NO_STAGE_ON");
  // The first stage that runs has nothing before it to wait for.
  on[0].waitsForPrevious = true;
  const billed = billPercent(cleaned);
  if (billed > 100) throw bad(`The stage bills add up to ${billed}% of the price. They can't be more than 100%.`, "BILL_OVER_100");
  return cleaned;
}

export const billPercent = (stages: WorkflowStage[]) =>
  stages.reduce((sum, stage) => sum + (stage.enabled && (stage.billing === "milestone" || stage.billing === "wip") ? stage.billPercent : 0), 0);

/** Expected days end to end: a stage that doesn't wait runs alongside the one before; the block lasts as long as its longest stage. */
export function totalDays(stages: WorkflowStage[]): number {
  const blocks: number[] = [];
  for (const stage of stages.filter((item) => item.enabled)) {
    const days = stage.days ?? 0;
    if (!stage.waitsForPrevious && blocks.length) blocks[blocks.length - 1] = Math.max(blocks[blocks.length - 1], days);
    else blocks.push(days);
  }
  return blocks.reduce((sum, days) => sum + days, 0);
}
