import { randomUUID } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { accountsInvoicesService } from "../../accounts/services/accounts-invoices.service.js";
import type { InvoiceCreateInput, TypedLineInput } from "../../accounts/types/accounts.types.js";
import type { ProjectDetail } from "../types/project-run.types.js";
import { claimLineTotal, percentOf, splitByGst, wipDue, type ClaimLine } from "../utils/project-billing.js";
import { projectCode } from "../utils/project-view.js";
import { quotationGstShares } from "./project-quotation.js";
import { openProjects } from "./projects-access.js";
import { projectsService } from "./projects.service.js";

type Ref = { websiteId: string; projectId: string; stageId: string };
export type ClaimInput = { description: string; quantity: number; unit?: string | null; ratePaise: number; gstPercent: number };
const conflict = (message: string, code: string) => new AppError(409, message, code);

async function load(ref: Ref, actor: AuthUser) {
  const website = await openProjects(ref.websiteId, actor);
  const stage = await prisma.projectStage.findFirst({
    where: { id: ref.stageId, project: { id: ref.projectId, websiteId: ref.websiteId } },
    include: {
      project: {
        include: {
          website: { select: { shopGstPercent: true } },
          // The order it started from, or the quotation's own invoice: the whole price is on that bill.
          invoices: { where: { kind: { in: ["order", "other"] }, invoice: { status: { notIn: ["CANCELLED", "RETURNED"] } } }, select: { kind: true, invoice: { select: { number: true, invoiceNumber: true } } } },
        },
      },
      invoices: { include: { invoice: { select: { totalPaise: true, status: true } } } },
    },
  });
  if (!stage) throw new AppError(404, "Stage not found.", "STAGE_NOT_FOUND");
  const billedPaise = stage.invoices.filter((link) => link.invoice.status !== "CANCELLED").reduce((sum, link) => sum + link.invoice.totalPaise, 0);
  return { website, stage, project: stage.project, billedPaise, claims: stage.claimLines as ClaimLine[] };
}

/** Typed invoice lines for a GST-inclusive amount, split over the agreed work's GST rates. */
async function amountLines(project: { quotationId: string | null; website: { shopGstPercent: number } }, amountPaise: number, description: string): Promise<TypedLineInput[]> {
  const shares = await quotationGstShares(project.quotationId);
  const parts = shares.length ? splitByGst(amountPaise, shares) : [{ gstPercent: project.website.shopGstPercent, totalPaise: amountPaise }];
  return parts.map((part) => ({
    description,
    detail: parts.length > 1 ? `Part at ${part.gstPercent}% GST` : null,
    quantity: 1,
    pricePaise: part.totalPaise,
    gstPercent: part.gstPercent,
    priceIncludesGst: true,
  }));
}

/** Bills of a project's stages, made as ordinary Accounts invoices so payments, dues and reports work as usual. */
export class ProjectBillingService {
  async bill(ref: Ref, actor: AuthUser): Promise<ProjectDetail> {
    const { website, stage, project, billedPaise, claims } = await load(ref, actor);
    if (!website.accountsOn) throw new AppError(403, "Install Accounts under Apps to make bills from projects.", "ACCOUNTS_NOT_ALLOWED");
    if (project.status === "CANCELLED") throw conflict("This project was cancelled.", "PROJECT_CANCELLED");
    const title = `${projectCode(project.number)} ${project.name}: ${stage.name}`;
    const whole = project.invoices[0];
    if (whole && (stage.billing === "milestone" || stage.billing === "wip")) {
      const label = whole.kind === "order" ? `order #${whole.invoice.number}` : (whole.invoice.invoiceNumber ?? `invoice ${whole.invoice.number}`);
      throw conflict(`The full price is billed already in ${label}. Use a claim sheet stage to bill extra work.`, "BILLED_IN_FULL");
    }
    let items: TypedLineInput[];
    if (stage.billing === "milestone") {
      if (stage.status !== "DONE") throw conflict("A milestone is billed once the stage is done.", "STAGE_NOT_DONE");
      if (billedPaise > 0) throw conflict("This milestone is billed already.", "ALREADY_BILLED");
      if (!project.valuePaise) throw conflict("Add the project's agreed price first.", "NO_PRICE");
      items = await amountLines(project, percentOf(project.valuePaise, stage.billPercent), `${title} (milestone ${stage.billPercent}%)`);
    } else if (stage.billing === "wip") {
      if (!project.valuePaise) throw conflict("Add the project's agreed price first.", "NO_PRICE");
      const due = wipDue(project.valuePaise, stage.billPercent, stage.progressPercent, billedPaise);
      if (!due) throw conflict("Nothing new to bill. Raise the work done % first.", "NOTHING_TO_BILL");
      items = await amountLines(project, due, `${title} (work done to ${stage.progressPercent}%)`);
    } else if (stage.billing === "claim") {
      const open = claims.filter((line) => !line.invoiced);
      if (!open.length) throw conflict("Add claim lines first.", "NOTHING_TO_BILL");
      items = open.map((line) => ({ description: line.description, detail: title, quantity: line.quantity, unit: line.unit, pricePaise: line.ratePaise, gstPercent: line.gstPercent, priceIncludesGst: false }));
    } else {
      throw conflict("This stage has no billing.", "NO_BILLING");
    }

    if (!project.partyId && !project.customerName) throw conflict("Add the customer's name to the project first.", "NO_CUSTOMER");
    const input: InvoiceCreateInput = {
      ...(project.partyId ? { customerId: project.partyId } : { saveCustomer: true }),
      customer: { name: project.customerName ?? "", phone: project.customerPhone, email: project.customerEmail },
      items,
      note: `Project ${projectCode(project.number)}, stage "${stage.name}".`,
    };
    await accountsInvoicesService.create(ref.websiteId, input, actor, {
      onSaved: async (tx, invoiceId) => {
        await tx.projectInvoice.create({ data: { projectId: project.id, stageId: stage.id, invoiceId, kind: stage.billing } });
        if (stage.billing === "claim") {
          const lines = claims.map((line) => ({ ...line, invoiced: true }));
          await tx.projectStage.update({ where: { id: stage.id }, data: { claimLines: lines as unknown as Prisma.InputJsonValue } });
        }
        // The customer saved with the first bill is used for the next ones.
        if (!project.partyId) {
          const order = await tx.shopOrder.findUnique({ where: { id: invoiceId }, select: { accountsPartyId: true } });
          if (order?.accountsPartyId) await tx.project.update({ where: { id: project.id }, data: { partyId: order.accountsPartyId } });
        }
      },
    });
    return projectsService.detail(ref.websiteId, ref.projectId);
  }

  async addClaim(ref: Ref, input: ClaimInput, actor: AuthUser): Promise<ProjectDetail> {
    const { stage, claims } = await load(ref, actor);
    if (stage.billing !== "claim") throw conflict("This stage isn't billed by claim sheet.", "NOT_CLAIM");
    if (claims.length >= 60) throw conflict("A stage can have up to 60 claim lines.", "TOO_MANY_LINES");
    const line: ClaimLine = { id: randomUUID(), description: input.description.trim(), quantity: input.quantity, unit: input.unit?.trim() || null, ratePaise: input.ratePaise, gstPercent: input.gstPercent, invoiced: false };
    if (claimLineTotal(line) <= 0) throw new AppError(400, "The line needs an amount.", "EMPTY_LINE");
    await prisma.projectStage.update({ where: { id: stage.id }, data: { claimLines: [...claims, line] as unknown as Prisma.InputJsonValue } });
    return projectsService.detail(ref.websiteId, ref.projectId);
  }

  async removeClaim(ref: Ref, lineId: string, actor: AuthUser): Promise<ProjectDetail> {
    const { stage, claims } = await load(ref, actor);
    const line = claims.find((item) => item.id === lineId);
    if (!line) throw new AppError(404, "Claim line not found.", "LINE_NOT_FOUND");
    if (line.invoiced) throw conflict("This line is billed already. Cancel its invoice in Accounts instead.", "LINE_INVOICED");
    await prisma.projectStage.update({ where: { id: stage.id }, data: { claimLines: claims.filter((item) => item.id !== lineId) as unknown as Prisma.InputJsonValue } });
    return projectsService.detail(ref.websiteId, ref.projectId);
  }
}

export const projectBillingService = new ProjectBillingService();
