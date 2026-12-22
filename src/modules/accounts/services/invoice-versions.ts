import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import type { InvoiceDetail, InvoiceSnapshot } from "../types/accounts.types.js";
import { openAccounts } from "./accounts-access.js";
import { accountsInvoicesService } from "./accounts-invoices.service.js";
import { userName } from "./user-name.js";

/** The invoice as the customer saw it: without payments, earlier versions or links to today's item list. */
function toSnapshot(invoice: InvoiceDetail): InvoiceSnapshot {
  const { payments: _payments, versions: _versions, items, ...rest } = invoice;
  return { ...rest, items: items.map(({ current: _current, ...item }) => item) };
}

/**
 * Keeps the invoice as it is now, before an edit replaces it. Called inside the edit's transaction once the invoice
 * row is locked: the read goes outside it, and sees the invoice as last saved because nothing has changed it yet.
 */
export async function keepInvoiceVersion(
  tx: Prisma.TransactionClient,
  website: Parameters<typeof accountsInvoicesService.detail>[0],
  invoiceId: string,
  userId: string,
): Promise<void> {
  const [invoice, replacedBy, count] = await Promise.all([
    accountsInvoicesService.detail(website, invoiceId),
    userName(userId),
    tx.accountsInvoiceVersion.count({ where: { orderId: invoiceId } }),
  ]);
  await tx.accountsInvoiceVersion.create({
    data: {
      orderId: invoiceId,
      version: count + 1,
      totalPaise: invoice.totalPaise,
      snapshot: toSnapshot(invoice) as unknown as Prisma.InputJsonValue,
      replacedBy,
    },
  });
}

/** Accounts → Invoices → an earlier version, read-only. */
export async function invoiceVersion(websiteId: string, invoiceId: string, version: number, actor: AuthUser): Promise<InvoiceSnapshot> {
  await openAccounts(websiteId, actor);
  const row = await prisma.accountsInvoiceVersion.findFirst({
    where: { orderId: invoiceId, version, order: { websiteId } },
    select: { snapshot: true },
  });
  if (!row) throw new AppError(404, "That version of the invoice wasn't found.", "VERSION_NOT_FOUND");
  return row.snapshot as unknown as InvoiceSnapshot;
}
