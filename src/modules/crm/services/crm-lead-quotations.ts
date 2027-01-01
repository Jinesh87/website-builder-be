/**
 * Quotations made for a lead (Accounts → New quotation, opened from the lead). The quotation remembers the lead,
 * the lead's history says it was made, and a lead that wasn't a customer yet becomes the quotation's customer.
 */
import { AppError } from "../../../common/errors/AppError.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { quotationLabel } from "../../accounts/utils/accounts-math.js";
import type { LeadQuotation } from "../types/crm.types.js";
import { prisma } from "../../../config/prisma.js";

/** The lead, when it is one of this website's; a quotation can only be for a lead of the same website. */
export async function leadForQuotation(tx: Prisma.TransactionClient, websiteId: string, leadId: string): Promise<string> {
  const lead = await tx.websiteEnquiry.findFirst({ where: { id: leadId, websiteId }, select: { id: true } });
  if (!lead) throw new AppError(400, "That lead isn't one of this website's.", "QUOTATION_LEAD_INVALID");
  return lead.id;
}

/** Writes the quotation into the lead's history and links the lead to its customer if it had none. */
export async function noteLeadQuotation(
  tx: Prisma.TransactionClient,
  quotation: { leadId: string; number: number; partyId: string | null; totalPaise: number },
  actorId: string,
): Promise<void> {
  if (quotation.partyId) await tx.websiteEnquiry.updateMany({ where: { id: quotation.leadId, partyId: null }, data: { partyId: quotation.partyId } });
  await tx.websiteEnquiryActivity.create({
    data: {
      enquiryId: quotation.leadId,
      kind: "QUOTATION_ADDED",
      actorId,
      body: quotationLabel(quotation.number),
      meta: { totalPaise: quotation.totalPaise },
    },
  });
}

/** The lead's quotations, newest first, for its detail view. */
export async function leadQuotations(leadId: string): Promise<LeadQuotation[]> {
  const rows = await prisma.accountsQuotation.findMany({
    where: { leadId },
    orderBy: { createdAt: "desc" },
    select: { id: true, number: true, revision: true, status: true, totalPaise: true, createdAt: true },
    take: 50,
  });
  return rows.map((row) => ({
    id: row.id,
    number: quotationLabel(row.number, row.revision),
    status: row.status.toLowerCase(),
    totalPaise: row.totalPaise,
    createdAt: row.createdAt.toISOString(),
  }));
}
