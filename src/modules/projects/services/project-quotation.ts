import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { AccountsQuotationStatus } from "../../../generated/prisma/client.js";
import { quotationLabel } from "../../accounts/utils/accounts-math.js";
import { projectCode } from "../utils/project-view.js";

const { ACCEPTED, INVOICED } = AccountsQuotationStatus;
type Snapshot = { name?: string; phone?: string | null; email?: string | null };

export type QuotationChoice = { id: string; label: string; customerName: string; totalPaise: number };

/** Accepted quotations that have no project yet, newest first. */
export async function quotationsToStart(websiteId: string): Promise<QuotationChoice[]> {
  const rows = await prisma.accountsQuotation.findMany({
    where: { websiteId, status: { in: [ACCEPTED, INVOICED] }, project: null },
    orderBy: { number: "desc" },
    take: 50,
    select: { id: true, number: true, revision: true, customer: true, totalPaise: true },
  });
  return rows.map((row) => ({ id: row.id, label: quotationLabel(row.number, row.revision), customerName: (row.customer as Snapshot).name ?? "", totalPaise: row.totalPaise }));
}

/** What a project takes from the accepted quotation: customer, price, scope, and its invoice if one was made. */
export async function fromQuotation(websiteId: string, quotationId: string) {
  const quotation = await prisma.accountsQuotation.findFirst({
    where: { id: quotationId, websiteId },
    include: { items: { orderBy: { sortOrder: "asc" } }, project: { select: { number: true } } },
  });
  if (!quotation) throw new AppError(404, "Quotation not found.", "QUOTATION_NOT_FOUND");
  const label = quotationLabel(quotation.number, quotation.revision);
  if (quotation.project) throw new AppError(409, `${label} already has project ${projectCode(quotation.project.number)}.`, "QUOTATION_HAS_PROJECT");
  if (quotation.status !== ACCEPTED && quotation.status !== INVOICED) {
    throw new AppError(409, `Mark ${label} as accepted first. A project starts once the customer says yes.`, "QUOTATION_NOT_ACCEPTED");
  }
  const customer = quotation.customer as Snapshot;
  const lines = quotation.items.map((item) => `${item.quantity}${item.unit ? ` ${item.unit}` : ""} × ${item.productName}${item.variantName ? ` (${item.variantName})` : ""}`);
  return {
    quotationId: quotation.id,
    partyId: quotation.partyId,
    invoiceId: quotation.invoiceId,
    label,
    customerName: customer.name?.trim() || null,
    customerPhone: customer.phone?.trim() || null,
    customerEmail: customer.email?.trim() || null,
    valuePaise: quotation.totalPaise,
    scope: [`As quoted in ${label}:`, ...lines, quotation.note ?? ""].filter(Boolean).join("\n").slice(0, 2000),
  };
}

/** The GST rates of the agreed work, for splitting a stage bill. */
export async function quotationGstShares(quotationId: string | null) {
  if (!quotationId) return [];
  const items = await prisma.accountsQuotationItem.findMany({ where: { quotationId }, select: { gstPercent: true, lineTotalPaise: true } });
  return items.map((item) => ({ gstPercent: item.gstPercent, totalPaise: item.lineTotalPaise }));
}
