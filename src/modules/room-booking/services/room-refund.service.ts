/**
 * Paying guests back. Staff pick an amount; money paid online goes back through Razorpay first (newest payment
 * first), and whatever is left was paid at the hotel, so it becomes a "give back at the hotel" refund that staff
 * mark done. Razorpay tells us when an online refund lands (webhook, or the sweep asks).
 */
import { AppError } from "../../../common/errors/AppError.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { shopRazorpayAuth } from "../../shop/services/shop-razorpay-auth.js";
import { razorpayErrorMessage, recordPaymentLog } from "../../shop/utils/shop-payment-log.js";
import { createRazorpayRefund, razorpayRequest, type RazorpayRefund } from "../../wallet/services/razorpay.client.js";
import type { RazorpayWebhookEvent } from "../../wallet/services/wallet.service.js";
import type { RefundInput, RoomBookingView } from "../types/room-booking.types.js";
import { lockBooking } from "./room-availability.js";
import { sendGuestEmail } from "./room-emails.js";
import { moneyOf, recomputeMoney } from "./room-money.js";
import { roomSettingsService } from "./room-settings.service.js";
import { openRoomSite } from "./room-site.js";
import { BOOKING_INCLUDE, bookingView, rupees } from "./room-views.js";

const SWEEP_AFTER_MS = 3 * 60 * 1000;
const SWEEP_FOR_MS = 7 * 24 * 60 * 60 * 1000;
const SWEEP_BATCH = 30;

const statusOf = (refund: { status?: string }) => (refund.status === "processed" ? "PROCESSED" : refund.status === "failed" ? "FAILED" : "PENDING");

export type RefundResult = { booking: RoomBookingView; onlinePaise: number; hotelPaise: number; warning: string | null };

/** What the guest is told about a refund. */
export function refundNote(onlinePaise: number, hotelPaise: number): string {
  const parts: string[] = [];
  if (onlinePaise > 0) parts.push(`${rupees(onlinePaise)} is refunded to the card, UPI or bank account you paid with. Banks usually show it in 5–7 working days.`);
  if (hotelPaise > 0) parts.push(`${rupees(hotelPaise)} that you paid at the hotel will be given back to you by the hotel.`);
  return parts.join(" ");
}

export const roomRefundService = {
  /**
   * Refunds up to what the guest has paid and not yet got back. The booking stays locked while Razorpay is asked,
   * so two clicks can't refund twice; refunds Razorpay accepted are kept even when a later one fails.
   */
  async refund(websiteId: string, bookingId: string, input: RefundInput, recordedBy: string | null, options: { email?: boolean } = {}): Promise<RefundResult> {
    const keys = await shopRazorpayAuth(websiteId);
    const outcome = await prisma.$transaction(
      async (tx) => {
        await lockBooking(tx, bookingId);
        const booking = await tx.roomBooking.findFirst({ where: { id: bookingId, websiteId }, include: { payments: true, refunds: true } });
        if (!booking) throw new AppError(404, "Booking not found.", "ROOM_BOOKING_NOT_FOUND");
        const money = moneyOf(booking);
        if (money.netPaidPaise <= 0) throw new AppError(400, "Nothing has been paid on this booking, so there's nothing to refund.", "ROOM_REFUND_NOTHING");
        if (input.amountPaise > money.netPaidPaise) {
          throw new AppError(400, `The guest has paid ${rupees(money.netPaidPaise)}, so you can refund up to that.`, "ROOM_REFUND_TOO_MUCH");
        }

        // Online payments still refundable, newest first.
        const backOnline = (paymentId: string) =>
          booking.refunds.filter((refund) => refund.razorpayPaymentId === paymentId && refund.status !== "FAILED").reduce((sum, refund) => sum + refund.amountPaise, 0);
        const online = booking.payments
          .filter((payment) => payment.method === "ONLINE" && payment.razorpayPaymentId)
          .map((payment) => ({ id: payment.razorpayPaymentId!, left: payment.amountPaise - backOnline(payment.razorpayPaymentId!) }))
          .filter((payment) => payment.left > 0)
          .reverse();

        let left = input.amountPaise;
        let onlinePaise = 0;
        let warning: string | null = null;
        const note = input.note?.trim() || null;
        for (const payment of online) {
          if (left <= 0) break;
          if (!keys) {
            warning = "Razorpay isn't connected, so the online part has to be refunded from your Razorpay dashboard.";
            break;
          }
          const amount = Math.min(left, payment.left);
          let refund: RazorpayRefund;
          try {
            refund = await createRazorpayRefund(keys, payment.id, {
              amountPaise: amount,
              receipt: `rbr_${booking.id.replace(/-/g, "").slice(0, 28)}`,
              notes: { purpose: "room_booking_refund", bookingId: booking.id, reference: booking.reference },
            });
          } catch (error) {
            warning = `Razorpay refused the refund of ${rupees(amount)}: ${razorpayErrorMessage(error).replace(/\.+$/, "")}. Try again, or refund it from your Razorpay dashboard.`;
            void recordPaymentLog({ websiteId, orderId: booking.id, kind: "refund", success: false, amountPaise: amount, razorpayRef: payment.id, message: `Room booking ${booking.reference}: ${warning}` });
            break;
          }
          const status = statusOf(refund);
          await tx.roomRefund.create({
            data: { bookingId, method: "ONLINE", amountPaise: refund.amount, status, razorpayPaymentId: payment.id, razorpayRefundId: refund.id, note, recordedBy, processedAt: status === "PROCESSED" ? new Date() : null },
          });
          void recordPaymentLog({ websiteId, orderId: booking.id, kind: "refund", success: true, amountPaise: refund.amount, razorpayRef: refund.id, message: `Room booking ${booking.reference}: refunded by staff.` });
          left -= refund.amount;
          onlinePaise += refund.amount;
        }

        // The rest was paid at the hotel (or couldn't go back online): staff give it back by hand.
        const onlineStillThere = online.reduce((sum, payment) => sum + payment.left, 0) - onlinePaise;
        const hotelPaise = warning ? 0 : Math.max(0, left - onlineStillThere);
        if (hotelPaise > 0) {
          await tx.roomRefund.create({ data: { bookingId, method: "HOTEL", amountPaise: hotelPaise, status: "PENDING", note: note ?? "Give back at the hotel", recordedBy } });
        }
        if (onlinePaise + hotelPaise > 0) await recomputeMoney(tx, bookingId);
        return { onlinePaise, hotelPaise, warning };
      },
      { timeout: 60_000, maxWait: 10_000 },
    );
    if (outcome.onlinePaise + outcome.hotelPaise === 0 && outcome.warning) throw new AppError(502, outcome.warning, "ROOM_REFUND_FAILED");

    const row = await prisma.roomBooking.findUniqueOrThrow({ where: { id: bookingId }, include: BOOKING_INCLUDE });
    const booking = bookingView(row);
    if (options.email !== false) {
      const site = await openRoomSite(websiteId).catch(() => null);
      if (site) await sendGuestEmail("refund", site, booking, await roomSettingsService.get(websiteId), refundNote(outcome.onlinePaise, outcome.hotelPaise));
    }
    return { booking, ...outcome };
  },

  /** Staff gave the money back at the hotel. */
  async markHotelRefundDone(websiteId: string, bookingId: string, refundId: string): Promise<RoomBookingView> {
    const result = await prisma.roomRefund.updateMany({
      where: { id: refundId, bookingId, method: "HOTEL", status: "PENDING", booking: { websiteId } },
      data: { status: "PROCESSED", processedAt: new Date() },
    });
    if (result.count === 0) throw new AppError(404, "Refund not found, or it's already done.", "ROOM_REFUND_NOT_FOUND");
    const row = await prisma.roomBooking.findUniqueOrThrow({ where: { id: bookingId }, include: BOOKING_INCLUDE });
    return bookingView(row);
  },

  /** Razorpay's refund.processed / refund.failed for a room booking refund. False when the refund isn't ours. */
  async applyWebhook(event: RazorpayWebhookEvent): Promise<boolean> {
    const refund = event.payload?.refund?.entity;
    if (!refund?.id) return false;
    const row = await prisma.roomRefund.findUnique({ where: { razorpayRefundId: refund.id }, select: { id: true } });
    if (!row) return false;
    if (event.event === "refund.processed" || event.event === "refund.failed") await this.settle(row.id, statusOf(refund));
    return true;
  },

  async settle(refundId: string, status: "PENDING" | "PROCESSED" | "FAILED"): Promise<void> {
    if (status === "PENDING") return;
    const refund = await prisma.roomRefund.findUniqueOrThrow({ where: { id: refundId }, select: { bookingId: true, status: true } });
    if (refund.status !== "PENDING") return;
    await prisma.$transaction(async (tx) => {
      await lockBooking(tx, refund.bookingId);
      await tx.roomRefund.update({ where: { id: refundId }, data: { status, processedAt: new Date() } });
      // A failed refund is money the guest still has with the hotel.
      if (status === "FAILED") await recomputeMoney(tx, refund.bookingId);
    });
    if (status === "FAILED") logger.warn({ refundId, bookingId: refund.bookingId }, "Room booking refund failed at Razorpay");
  },

  /** Online refunds still pending a while after they were made: asks Razorpay how they went. */
  async sweep(now = new Date()): Promise<number> {
    const due = await prisma.roomRefund.findMany({
      where: { method: "ONLINE", status: "PENDING", razorpayRefundId: { not: null }, createdAt: { lt: new Date(now.getTime() - SWEEP_AFTER_MS), gt: new Date(now.getTime() - SWEEP_FOR_MS) } },
      select: { id: true, razorpayRefundId: true, booking: { select: { websiteId: true } } },
      take: SWEEP_BATCH,
    });
    let settled = 0;
    for (const refund of due) {
      const keys = await shopRazorpayAuth(refund.booking.websiteId);
      if (!keys) continue;
      try {
        const latest = await razorpayRequest<RazorpayRefund>(keys, "GET", `/refunds/${encodeURIComponent(refund.razorpayRefundId!)}`);
        const status = statusOf(latest);
        if (status !== "PENDING") {
          await this.settle(refund.id, status);
          settled += 1;
        }
      } catch (error) {
        logger.warn({ err: error, refundId: refund.id }, "Couldn't ask Razorpay about a room booking refund");
      }
    }
    return settled;
  },
};
