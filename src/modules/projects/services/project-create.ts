import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma } from "../../../generated/prisma/client.js";
import { dayDate } from "../../accounts/utils/payment-methods.js";
import type { ProjectInput } from "../types/project-run.types.js";
import { planStages } from "../utils/stage-plan.js";
import { advanceProject } from "./project-advance.js";
import { fromOrder } from "./project-order.js";
import { fromQuotation } from "./project-quotation.js";
import { stageColumns, teamIds } from "./project-stage-data.js";
import { projectDetails } from "./project-details.js";
import { openProjects } from "./projects-access.js";

type Website = Awaited<ReturnType<typeof openProjects>>;

/** The commercial record the project starts from: an accepted quotation, a confirmed order, or none. */
async function agreed(website: Website, input: ProjectInput) {
  if (input.quotationId && input.orderId) throw new AppError(400, "Start from a quotation or an order, not both.", "TWO_SOURCES");
  if (input.quotationId) {
    if (!website.accountsOn) throw new AppError(403, "Accounts isn't installed. You can install it under Apps.", "ACCOUNTS_NOT_ALLOWED");
    const quoted = await fromQuotation(website.id, input.quotationId);
    // The quotation's own invoice, when one was made before the project.
    return { ...quoted, bill: quoted.invoiceId ? { invoiceId: quoted.invoiceId, kind: "other" } : null };
  }
  if (input.orderId) {
    if (!website.shopOn) throw new AppError(403, "E-Commerce isn't installed. You can install it under Apps.", "SHOP_NOT_ALLOWED");
    const order = await fromOrder(website.id, input.orderId);
    return { ...order, quotationId: null, partyId: null, bill: { invoiceId: order.orderId, kind: "order" } };
  }
  return null;
}

/** Saves the project with its own copy of the stages, as set up for this job, and starts the first ones. */
export async function createProject(websiteId: string, input: ProjectInput, actor: AuthUser): Promise<string> {
  const website = await openProjects(websiteId, actor);
  const workflow = await prisma.projectWorkflow.findFirst({ where: { id: input.workflowId, websiteId }, select: { id: true, name: true } });
  if (!workflow) throw new AppError(404, "Workflow not found.", "WORKFLOW_NOT_FOUND");
  const people = await teamIds(website.clientId);
  // A person may have left the team since the workflow was set up.
  const wanted = input.stages.map((stage) => ({ ...stage, ownerUserId: stage.ownerUserId && people.has(stage.ownerUserId) ? stage.ownerUserId : null }));
  const { stages } = planStages([], wanted, people);
  const given = projectDetails(input);

  for (let attempt = 0; ; attempt++) {
    const source = await agreed(website, input);
    try {
      return await prisma.$transaction(async (tx) => {
        const last = await tx.project.aggregate({ where: { websiteId }, _max: { number: true } });
        const project = await tx.project.create({
          data: {
            websiteId,
            clientId: website.clientId,
            number: (last._max.number ?? 0) + 1,
            ...given,
            // From the quotation or order, where the form left a field empty.
            customerName: given.customerName ?? source?.customerName ?? null,
            customerPhone: given.customerPhone ?? source?.customerPhone ?? null,
            customerEmail: given.customerEmail ?? source?.customerEmail ?? null,
            scope: given.scope ?? source?.scope ?? null,
            valuePaise: given.valuePaise ?? source?.valuePaise ?? null,
            quotationId: source?.quotationId ?? null,
            partyId: source?.partyId ?? null,
            workflowId: workflow.id,
            workflowName: workflow.name,
            startDate: dayDate(input.startDate),
            createdById: actor.id,
            stages: { create: stages.map(stageColumns) },
          },
          select: { id: true },
        });
        if (source?.bill) await tx.projectInvoice.create({ data: { projectId: project.id, ...source.bill } });
        await advanceProject(tx, project.id);
        return project.id;
      });
    } catch (error) {
      // Two projects saved at once took the same number, quotation or order: check again.
      const clash = error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
      if (!clash || attempt >= 2) throw error;
    }
  }
}
