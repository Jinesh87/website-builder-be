/** Who must approve a stage before work moves on. */
export type StageApproval = "none" | "team" | "customer";
/** File uploads on a stage: none, allowed, or needed before it can be finished. */
export type StageFiles = "off" | "allowed" | "required";
/** Billing when the stage is done. Milestone bills a part of the price; WIP and claim sheets come from the work done. */
export type StageBilling = "none" | "milestone" | "wip" | "claim";

/** One step of a workflow. Projects copy these when they start. */
export type WorkflowStage = {
  /** Stays the same when stages are reordered. */
  id: string;
  name: string;
  /** Off = an optional stage that is skipped; it stays in the template and can be turned on again. */
  enabled: boolean;
  /** Expected working days, or null when not known. */
  days: number | null;
  /** The staff member responsible (a login of this client), or null. */
  ownerUserId: string | null;
  /** The team or department responsible, e.g. "Design team". */
  ownerTeam: string | null;
  /** Default checklist for the stage. */
  tasks: string[];
  approval: StageApproval;
  /** Waits until the earlier stages are finished; off = runs alongside the stage before it. */
  waitsForPrevious: boolean;
  files: StageFiles;
  billing: StageBilling;
  /** Part of the project price billed when done; only for milestone billing. */
  billPercent: number;
  /** Remind the responsible person this many days before the stage is due; null = no reminder. */
  remindBeforeDays: number | null;
  /** Remind every day while the stage is overdue. */
  remindOverdue: boolean;
};

export type WorkflowInput = { name: string; description?: string | null; stages: WorkflowStage[] };

export type WorkflowRow = {
  id: string;
  name: string;
  description: string | null;
  stages: WorkflowStage[];
  /** Expected days end to end; stages running together count once, turned-off stages not at all. */
  totalDays: number;
  billPercent: number;
  createdBy: string | null;
  updatedAt: string;
};

/** Someone who can be made responsible for a stage: the owner or a staff login. */
/** canOpen: false for staff who weren't given access to Projects (Team page), so they can't see a stage given to them. */
export type ProjectPerson = { id: string; fullName: string; canOpen: boolean };
