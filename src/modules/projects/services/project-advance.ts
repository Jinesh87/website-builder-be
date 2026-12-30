import type { Prisma } from "../../../generated/prisma/client.js";
import { dayDate, dayText } from "../../accounts/utils/payment-methods.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import { addDays, stagesToStart } from "../utils/project-flow.js";

/** Starts the stages whose turn has come. With every stage done the project waits to be approved and closed. */
export async function advanceProject(tx: Prisma.TransactionClient, projectId: string): Promise<void> {
  const project = await tx.project.findUniqueOrThrow({
    where: { id: projectId },
    select: {
      status: true,
      startDate: true,
      stages: { orderBy: { position: "asc" }, select: { id: true, status: true, waitsForPrevious: true, days: true } },
    },
  });
  if (project.status !== "ACTIVE") return;
  const flow = project.stages.map((stage) => ({ ...stage, dueOn: null, doneOn: null }));
  const today = shopToday();
  const startDay = dayText(project.startDate);
  // A project planned for later starts counting days from its start date.
  const from = startDay > today ? startDay : today;
  for (const id of stagesToStart(flow)) {
    const days = project.stages.find((stage) => stage.id === id)?.days;
    await tx.projectStage.update({
      where: { id },
      data: { status: "IN_PROGRESS", startedAt: new Date(), dueOn: days == null ? null : dayDate(addDays(from, days)) },
    });
  }
}
