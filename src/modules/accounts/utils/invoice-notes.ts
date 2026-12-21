import type { ShopPosPaymentMethod } from "../../../generated/prisma/client.js";
import { invoiceDue } from "./accounts-dues.js";
import { PAYMENT_METHOD_NAME, paymentMethodLabel, rupees } from "./payment-methods.js";

type InvoiceForNotes = {
  status: string;
  totalPaise: number;
  accountsPaidPaise: number;
  discountPaise: number | null;
  invoiceNote: string | null;
  accountsPayments: { amountPaise: number; method: ShopPosPaymentMethod; reference: string | null; paidOn: Date }[];
};

const day = (date: Date) => date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const discountNote = (discountPaise: number | null) =>
  discountPaise ? `Includes a discount of ${rupees(discountPaise)}, already taken off the amounts above.` : "";

/** What an Accounts invoice says under the totals: a discount already inside the lines, each payment, what is due, and the note. */
export function accountsInvoiceNotes(order: InvoiceForNotes): string[] {
  const due = invoiceDue(order);
  return [
    discountNote(order.discountPaise),
    ...order.accountsPayments.map(
      (payment) =>
        `${rupees(Math.abs(payment.amountPaise))} ${payment.amountPaise < 0 ? "given back" : "paid"} by ${PAYMENT_METHOD_NAME[paymentMethodLabel(payment.method)]} on ${day(payment.paidOn)}${payment.reference ? ` (ref ${payment.reference})` : ""}`,
    ),
    due > 0 && order.accountsPaidPaise > 0 ? `Amount due: ${rupees(due)}` : "",
    order.invoiceNote ?? "",
  ].filter(Boolean);
}
