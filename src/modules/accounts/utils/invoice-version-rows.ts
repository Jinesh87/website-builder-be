import type { InvoiceVersionRow } from "../types/accounts.types.js";

/** The earlier versions an invoice lists. */
export function invoiceVersionRows(
  versions: { version: number; totalPaise: number; createdAt: Date; replacedBy: string | null }[],
): InvoiceVersionRow[] {
  return versions.map((row) => ({
    version: row.version,
    totalPaise: row.totalPaise,
    replacedAt: row.createdAt.toISOString(),
    replacedBy: row.replacedBy,
  }));
}
