import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { ShopOrderChannel, ShopOrderStatus, type Prisma } from "../../../generated/prisma/client.js";
import { shopToday } from "../../shop/utils/shop-day.js";
import { recordOrderStatusEvent } from "../../shop/utils/shop-order-timeline.js";
import type { PaymentInput, PaymentTarget, PaymentView } from "../types/accounts-books.types.js";
import type { InvoicePaymentInput } from "../types/accounts.types.js";
import { invoiceDue, paymentProblem, purchaseDue } from "../utils/accounts-dues.js";
import { dayDate, dayText, PAYMENT_METHOD, PAYMENT_METHOD_NAME, paymentMethodLabel, rupees } from "../utils/payment-methods.js";
import { openAccounts } from "./accounts-access.js";

export const paymentInclude = {
  orderBy: [{ paidOn: "asc" }, { createdAt: "asc" }],
  include: { createdBy: { select: { fullName: true } } },
} as const satisfies Prisma.AccountsPaymentFindManyArgs;
type PaymentRow = Prisma.AccountsPaymentGetPayload<{ include: { createdBy: { select: { fullName: true } } } }>;

export function toPaymentView(payment: PaymentRow): PaymentView {
  return {
    id: payment.id,
    amountPaise: payment.amountPaise,
    method: paymentMethodLabel(payment.method),
    reference: payment.reference,
    paidOn: dayText(payment.paidOn),
    createdBy: payment.createdBy?.fullName ?? null,
  };
}

/** The payment typed on a new bill, or null when nothing was paid yet. */
export function firstPayment(payment: InvoicePaymentInput | null | undefined, totalPaise: number): PaymentInput | null {
  if (!payment || totalPaise <= 0) return null;
  return { amountPaise: payment.amountPaise ?? totalPaise, method: payment.method, reference: payment.reference, paidOn: shopToday() };
}

/** When an invoice counts as paid: now if the last payment is today, else midday of its day; null while money is due. */
export function settledAt(settled: boolean, last: { paidOn: Date } | undefined): Date | null {
  if (!settled) return null;
  return !last || dayText(last.paidOn) === shopToday() ? new Date() : new Date(`${dayText(last.paidOn)}T12:00:00+05:30`);
}

/** Locks the bill, so two payments at once can't together take more than is due. */
async function lockBill(tx: Prisma.TransactionClient, websiteId: string, target: PaymentTarget) {
  if (target.kind === "invoice") {
    await tx.$queryRaw`SELECT 1 FROM shop_orders WHERE id = ${target.id}::uuid AND "websiteId" = ${websiteId}::uuid FOR UPDATE`;
    const order = await tx.shopOrder.findFirst({ where: { id: target.id, websiteId, channel: ShopOrderChannel.ACCOUNTS } });
    if (!order) throw new AppError(404, "Invoice not found.", "INVOICE_NOT_FOUND");
    return { clientId: order.clientId, duePaise: invoiceDue(order) };
  }
  await tx.$queryRaw`SELECT 1 FROM purchases WHERE id = ${target.id}::uuid AND "websiteId" = ${websiteId}::uuid FOR UPDATE`;
  const purchase = await tx.purchase.findFirst({ where: { id: target.id, websiteId } });
  if (!purchase) throw new AppError(404, "Purchase not found.", "PURCHASE_NOT_FOUND");
  // The first payment on an older purchase starts its record.
  return { clientId: purchase.clientId, duePaise: purchaseDue({ ...purchase, paymentsKnown: true }) };
}

const targetWhere = (target: PaymentTarget) => (target.kind === "invoice" ? { orderId: target.id } : { purchaseId: target.id });

/** Brings the bill's paid amount in line with its payments. An invoice counts as paid for the shop once nothing is due. */
export async function syncBill(tx: Prisma.TransactionClient, target: PaymentTarget): Promise<void> {
  const payments = await tx.accountsPayment.findMany({ where: targetWhere(target), orderBy: [{ paidOn: "asc" }, { createdAt: "asc" }] });
  const paidPaise = payments.reduce((sum, payment) => sum + payment.amountPaise, 0);
  if (paidPaise < 0) throw new AppError(400, "Remove the money given back first.", "REFUND_RECORDED");
  if (target.kind === "purchase") {
    await tx.purchase.update({ where: { id: target.id }, data: { paidPaise, paymentsKnown: true } });
    return;
  }
  const order = await tx.shopOrder.findUniqueOrThrow({ where: { id: target.id } });
  const last = payments.at(-1);
  const settled = order.status === ShopOrderStatus.DELIVERED && paidPaise >= order.totalPaise;
  await tx.shopOrder.update({
    where: { id: target.id },
    data: {
      accountsPaidPaise: paidPaise,
      // A cancelled invoice keeps the day it was paid.
      ...(order.status === ShopOrderStatus.DELIVERED
        ? {
            paidAt: settledAt(settled, last),
            posPaymentMethod: settled && last ? last.method : null,
            posPaymentReference: settled && last ? last.reference : null,
          }
        : {}),
    },
  });
}

/** Records a payment inside the caller's transaction. */
export async function addPayment(
  tx: Prisma.TransactionClient,
  websiteId: string,
  target: PaymentTarget,
  input: PaymentInput,
  userId: string,
): Promise<void> {
  if (input.paidOn > shopToday()) throw new AppError(400, "The payment date can't be in the future.", "DATE_IN_FUTURE");
  const refund = input.refund === true;
  const { clientId, duePaise } = await lockBill(tx, websiteId, target);
  const problem = paymentProblem(duePaise, input.amountPaise, refund);
  if (problem === "nothing-due") {
    throw new AppError(409, refund ? "There is no money to give back." : "Nothing is due on this any more.", "NOTHING_DUE");
  }
  if (problem === "too-much") throw new AppError(400, `At most ${rupees(Math.abs(duePaise))} can be recorded.`, "PAYMENT_TOO_HIGH");
  await tx.accountsPayment.create({
    data: {
      websiteId,
      clientId,
      ...targetWhere(target),
      amountPaise: refund ? -input.amountPaise : input.amountPaise,
      method: PAYMENT_METHOD[input.method],
      reference: input.reference?.trim() || null,
      paidOn: dayDate(input.paidOn),
      createdById: userId,
    },
  });
  await syncBill(tx, target);
  if (target.kind === "invoice") {
    await logOnInvoice(tx, target.id, `${rupees(input.amountPaise)} ${refund ? "given back" : "received"} by ${PAYMENT_METHOD_NAME[input.method]}`, userId);
  }
}

async function logOnInvoice(tx: Prisma.TransactionClient, orderId: string, note: string, userId: string): Promise<void> {
  const { status } = await tx.shopOrder.findUniqueOrThrow({ where: { id: orderId }, select: { status: true } });
  await recordOrderStatusEvent(tx, { orderId, status, actorType: "CLIENT", note, userId });
}

/** Money received for invoices and paid for purchases, in as many parts as needed. */
export class AccountsPaymentsService {
  async record(websiteId: string, target: PaymentTarget, input: PaymentInput, actor: AuthUser): Promise<void> {
    await openAccounts(websiteId, actor);
    await prisma.$transaction((tx) => addPayment(tx, websiteId, target, input, actor.id));
  }

  /** Takes back a payment recorded by mistake. */
  async remove(websiteId: string, target: PaymentTarget, paymentId: string, actor: AuthUser): Promise<void> {
    await openAccounts(websiteId, actor);
    await prisma.$transaction(async (tx) => {
      await lockBill(tx, websiteId, target);
      const payment = await tx.accountsPayment.findFirst({ where: { id: paymentId, websiteId, ...targetWhere(target) } });
      if (!payment) throw new AppError(404, "Payment not found.", "PAYMENT_NOT_FOUND");
      await tx.accountsPayment.delete({ where: { id: payment.id } });
      await syncBill(tx, target);
      if (target.kind === "invoice") await logOnInvoice(tx, target.id, `Payment of ${rupees(Math.abs(payment.amountPaise))} removed`, actor.id);
    });
  }
}

export const accountsPaymentsService = new AccountsPaymentsService();
