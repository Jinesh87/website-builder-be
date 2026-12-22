/** What is still owed on invoices and purchases. Pure, so it can be tested without a database. */

type InvoiceMoney = { totalPaise: number; accountsPaidPaise: number; status: string };
type PurchaseMoney = { totalPaise: number; returnedPaise: number; paidPaise: number; paymentsKnown: boolean };

/** What the customer still has to pay. Negative: money to give back, because the invoice was cancelled after payment. */
export function invoiceDue(invoice: InvoiceMoney): number {
  return (invoice.status === "CANCELLED" ? 0 : invoice.totalPaise) - invoice.accountsPaidPaise;
}

/** What still has to be paid to the supplier, less goods sent back. Negative: the supplier owes money back. */
export function purchaseDue(purchase: PurchaseMoney): number {
  if (!purchase.paymentsKnown) return 0;
  return purchase.totalPaise - purchase.returnedPaise - purchase.paidPaise;
}

/** Not paid in full and its due date (YYYY-MM-DD) is before `today`. Invoices without a due date never are. */
export function isOverdue(invoice: InvoiceMoney & { dueOn: string | null }, today: string): boolean {
  return invoice.status !== "CANCELLED" && invoice.dueOn !== null && invoice.dueOn < today && invoiceDue(invoice) > 0;
}

/** The day `days` after `day`, both YYYY-MM-DD. */
export function addDays(day: string, days: number): string {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function invoiceStatus(invoice: InvoiceMoney): "paid" | "partial" | "unpaid" | "cancelled" {
  if (invoice.status === "CANCELLED") return "cancelled";
  if (invoiceDue(invoice) <= 0) return "paid";
  return invoice.accountsPaidPaise > 0 ? "partial" : "unpaid";
}

export function purchaseStatus(purchase: PurchaseMoney): "unknown" | "paid" | "partial" | "unpaid" | "refund" {
  if (!purchase.paymentsKnown) return "unknown";
  const due = purchaseDue(purchase);
  if (due < 0) return "refund";
  if (due === 0) return "paid";
  return purchase.paidPaise > 0 ? "partial" : "unpaid";
}

/** Why an amount can't be recorded against what is due, or null when it can. `refund` is money going back. */
export function paymentProblem(duePaise: number, amountPaise: number, refund: boolean): "nothing-due" | "too-much" | null {
  const open = refund ? -duePaise : duePaise;
  if (open <= 0) return "nothing-due";
  return amountPaise > open ? "too-much" : null;
}

/** The last 10 digits, so "+91 98765 43210" and "09876543210" are the same number. Null when too short to compare. */
export function phoneKey(phone: string | null | undefined): string | null {
  const digits = phone?.replace(/\D/g, "") ?? "";
  return digits.length >= 7 ? digits.slice(-10) : null;
}
