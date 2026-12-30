/**
 * A booking's money in one place: what was received, what went back, what is still due, and what the next online
 * payment (the pay link) asks for. Every change to payments, refunds, the total or the status ends with recompute,
 * under the booking's row lock, so paidPaise, refundPaise and balancePaise always agree with the rows.
 */
import type { Prisma } from "../../../generated/prisma/client.js";
import { isStaying } from "../types/room-booking.types.js";

type Tx = Prisma.TransactionClient;

/** Paid, refunded (pending and done; failed ones don't count) and the rest, from a booking's rows. */
export function moneyOf(input: {
  status: string;
  totalPaise: number;
  payments: { amountPaise: number }[];
  refunds: { amountPaise: number; status: string }[];
}): { paidPaise: number; refundPaise: number; netPaidPaise: number; balancePaise: number; extraPaidPaise: number } {
  const paidPaise = input.payments.reduce((sum, payment) => sum + payment.amountPaise, 0);
  const refundPaise = input.refunds.filter((refund) => refund.status !== "FAILED").reduce((sum, refund) => sum + refund.amountPaise, 0);
  const netPaidPaise = paidPaise - refundPaise;
  const owed = isStaying(input.status) ? input.totalPaise : 0;
  return {
    paidPaise,
    refundPaise,
    netPaidPaise,
    balancePaise: Math.max(0, owed - netPaidPaise),
    extraPaidPaise: Math.max(0, netPaidPaise - owed),
  };
}

/** Saves the money columns from the booking's payment and refund rows. Call inside the booking's lock. */
export async function recomputeMoney(tx: Tx, bookingId: string): Promise<void> {
  const booking = await tx.roomBooking.findUniqueOrThrow({
    where: { id: bookingId },
    select: { status: true, totalPaise: true, payments: { select: { amountPaise: true } }, refunds: { select: { amountPaise: true, status: true } } },
  });
  const money = moneyOf(booking);
  await tx.roomBooking.update({
    where: { id: bookingId },
    data: { paidPaise: money.paidPaise, refundPaise: money.refundPaise || null, balancePaise: money.balancePaise },
  });
}

/**
 * What the pay link asks for next: the advance first when it isn't paid yet (a phone booking sent an advance link),
 * otherwise everything still due.
 */
export function dueNowOf(booking: { status: string; payNowPaise: number; balancePaise: number; paidPaise: number; refundPaise: number | null }): number {
  if (!isStaying(booking.status) || booking.balancePaise <= 0) return 0;
  const net = booking.paidPaise - (booking.refundPaise ?? 0);
  return net < booking.payNowPaise ? Math.min(booking.balancePaise, booking.payNowPaise - net) : booking.balancePaise;
}
