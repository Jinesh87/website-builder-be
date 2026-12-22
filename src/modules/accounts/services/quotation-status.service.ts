import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { AccountsQuotationStatus, type Prisma } from "../../../generated/prisma/client.js";
import type { QuotationAction, QuotationDetail, QuotationSnapshot } from "../types/accounts-books.types.js";
import { openAccounts } from "./accounts-access.js";
import { accountsQuotationsService } from "./accounts-quotations.service.js";

const { DRAFT, SENT, ACCEPTED, DECLINED } = AccountsQuotationStatus;

/** Each action, the statuses it can start from, what it sets, and why it can't happen otherwise. */
const ACTIONS: Record<QuotationAction, { from: AccountsQuotationStatus[]; refused: string; data: (reason: string | null) => Prisma.AccountsQuotationUpdateManyMutationInput }> = {
  sent: { from: [DRAFT, SENT], refused: "Only a draft can be marked as sent.", data: () => ({ status: SENT, sentAt: new Date() }) },
  accepted: { from: [SENT], refused: "Only a sent quotation can be accepted.", data: () => ({ status: ACCEPTED, decidedAt: new Date() }) },
  declined: {
    from: [SENT, ACCEPTED],
    refused: "Only a sent or accepted quotation can be declined.",
    data: (reason) => ({ status: DECLINED, decidedAt: new Date(), declineReason: reason }),
  },
  reopen: {
    from: [ACCEPTED, DECLINED],
    refused: "Only the customer's answer can be taken back.",
    data: () => ({ status: SENT, decidedAt: null, declineReason: null }),
  },
};

/**
 * Accounts → Quotations: where a quotation stands. Draft → Sent (emailed, or marked by hand) → Accepted or
 * Declined → Invoiced. The customer's answer can be taken back, to Sent.
 */
export class QuotationStatusService {
  async change(websiteId: string, quotationId: string, action: QuotationAction, reason: string | null, actor: AuthUser): Promise<QuotationDetail> {
    await openAccounts(websiteId, actor);
    const rule = ACTIONS[action];
    const changed = await prisma.accountsQuotation.updateMany({
      where: { id: quotationId, websiteId, status: { in: rule.from } },
      data: rule.data(reason?.trim() || null),
    });
    if (changed.count === 0) {
      const exists = await prisma.accountsQuotation.count({ where: { id: quotationId, websiteId } });
      if (!exists) throw new AppError(404, "Quotation not found.", "QUOTATION_NOT_FOUND");
      throw new AppError(409, rule.refused, "QUOTATION_STATUS");
    }
    return accountsQuotationsService.get(websiteId, quotationId, actor);
  }

  /** An earlier version, as the customer saw it. */
  async version(websiteId: string, quotationId: string, revision: number, actor: AuthUser): Promise<QuotationSnapshot> {
    await openAccounts(websiteId, actor);
    const version = await prisma.accountsQuotationVersion.findFirst({ where: { quotationId, revision, quotation: { websiteId } } });
    if (!version) throw new AppError(404, "That version wasn't found.", "VERSION_NOT_FOUND");
    return version.snapshot as unknown as QuotationSnapshot;
  }
}

/** After it was emailed: a draft becomes sent, and a sent one records when it went again. Answered ones stay. */
export async function markEmailed(websiteId: string, quotationId: string): Promise<void> {
  await prisma.accountsQuotation.updateMany({ where: { id: quotationId, websiteId, status: { in: [DRAFT, SENT] } }, data: { status: SENT, sentAt: new Date() } });
}

export const quotationStatusService = new QuotationStatusService();
