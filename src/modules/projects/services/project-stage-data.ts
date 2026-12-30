import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import type { PlannedStage } from "../utils/stage-plan.js";

/** Columns of a stage from its settings, for a new or changed stage. Listed one by one, so nothing else can be set from outside. */
export const stageColumns = (stage: PlannedStage, position: number) => ({
  position,
  name: stage.name,
  days: stage.days,
  ownerUserId: stage.ownerUserId,
  ownerTeam: stage.ownerTeam,
  approval: stage.approval,
  waitsForPrevious: stage.waitsForPrevious,
  files: stage.files,
  billing: stage.billing,
  billPercent: stage.billPercent,
  remindBeforeDays: stage.remindBeforeDays,
  remindOverdue: stage.remindOverdue,
  tasks: stage.tasks as unknown as Prisma.InputJsonValue,
});

/** Logins of this client: the people who can be responsible for a stage. */
export const teamIds = async (clientId: string) => new Set((await prisma.user.findMany({ where: { clientId }, select: { id: true } })).map((user) => user.id));
