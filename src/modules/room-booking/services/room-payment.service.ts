/**
 * Turning a paid booking into a confirmed one. Payment can arrive three ways: the guest's browser right after paying,
 * the shop's Razorpay webhook, or the sweep that asks Razorpay about holds that ran out. Any of them may come first
 * or twice; the booking's row lock and its status make the later ones do nothing.
 *
 * A payment that comes in after the hold ran out still gets its rooms when they are free. When someone else has
 * taken them by then, the payment is refunded in full and the guest is told.
 */
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { shopRazorpayAuth } from "../../shop/services/shop-razorpay-auth.js";
import { razorpayErrorMessage, recordPaymentLog } from "../../shop/utils/shop-payment-log.js";
import {
  captureRazorpayPayment,
  createRazorpayRefund,
  razorpayRequest,
  type RazorpayPayment,
} from "../../wallet/services/razorpay.client.js";
import type { RazorpayWebhookEvent } from "../../wallet/services/wallet.service.js";
import { isStaying } from "../types/room-booking.types.js";
import { freeRooms, roomsPerType } from "../utils/room-pricing.js";
import { lockBooking, lockRoomTypes, takenRooms } from "./room-availability.js";
import { recomputeMoney } from "./room-money.js";
import { autoAssignRooms } from "./room-numbers.js";
import { roomBalanceService } from "./room-balance.service.js";
import { notifyHotel, sendGuestEmail } from "./room-emails.js";
import { roomSettingsService } from "./room-settings.service.js";
import { openRoomSite } from "./room-site.js";
import { BOOKING_INCLUDE, bookingView } from "./room-views.js";

type Outcome = "confirmed" | "already" | "refund" | "ignored";

const SWEEP_BATCH = 50;
/** Holds are swept a little after they run out, so a guest finishing payment isn't raced. */
const SWEEP_GRACE_MS = 2 * 60 * 1000;
/** Released holds (guest closed the payment window) are asked about once more within this time. */
const RECHECK_RELEASED_MS = 60 * 60 * 1000;

export const roomPaymentService = {
  /** Confirms a paid booking, or marks it for a refund when its rooms are gone. Safe to call twice. */
  async markPaid(bookingId: string, razorpayPaymentId: string): Promise<Outcome> {
    const now = new Date();
    const outcome = await prisma.$transaction(async (tx) => {
      await lockBooking(tx, bookingId);
      const booking = await tx.roomBooking.findUnique({ where: { id: bookingId }, include: BOOKING_INCLUDE });
      if (!booking || booking.paidAt) return booking && isStaying(booking.status) ? "already" : "ignored";
      const typeIds = booking.lines.map((line) => line.roomTypeId);
      await lockRoomTypes(tx, typeIds);

      let fits = booking.status === "PAYMENT_PENDING" && booking.holdExpiresAt > now;
      // Paid late (the hold ran out, or the guest closed the window first): the rooms must still be free.
      // A booking the hotel cancelled stays cancelled.
      if (!fits && (booking.status === "PAYMENT_PENDING" || booking.status === "EXPIRED")) {
        const types = await tx.roomType.findMany({ where: { id: { in: typeIds } }, select: { id: true, roomCount: true } });
        const taken = await takenRooms(tx, booking.websiteId, typeIds, booking.checkIn, booking.checkOut, now, booking.id);
        fits = [...roomsPerType(booking.lines.map((line) => ({ roomTypeId: line.roomTypeId, occupancy: "SINGLE", rooms: line.rooms })))].every(
          ([typeId, rooms]) => {
            const type = types.find((item) => item.id === typeId);
            return Boolean(type) && freeRooms(type!.roomCount, taken.get(typeId) ?? [], booking.checkIn, booking.checkOut) >= rooms;
          },
        );
      }
      await tx.roomPayment.create({
        data: {
          bookingId: booking.id,
          kind: booking.payPlan === "ADVANCE" ? "ADVANCE" : "FULL",
          method: "ONLINE",
          amountPaise: booking.payNowPaise,
          razorpayOrderId: booking.razorpayOrderId,
          razorpayPaymentId,
          paidAt: now,
        },
      });
      if (fits) {
        await tx.roomBooking.update({ where: { id: booking.id }, data: { status: "CONFIRMED", paidAt: now, razorpayPaymentId } });
        await recomputeMoney(tx, booking.id);
        await autoAssignRooms(tx, booking.id);
        return "confirmed";
      }
      await tx.roomBooking.update({
        where: { id: booking.id },
        data: {
          status: "CANCELLED",
          paidAt: now,
          razorpayPaymentId,
          cancelledAt: booking.cancelledAt ?? now,
          cancelReason: booking.status === "CANCELLED" ? booking.cancelReason : "The rooms were taken while the payment was pending.",
        },
      });
      await recomputeMoney(tx, booking.id);
      return "refund";
    });
    if (outcome === "confirmed" || outcome === "refund") await this.afterPaid(bookingId, outcome);
    return outcome;
  },

  /** Emails and alerts once the transaction is saved, and the refund when the rooms were gone. */
  async afterPaid(bookingId: string, outcome: "confirmed" | "refund"): Promise<void> {
    const row = await prisma.roomBooking.findUniqueOrThrow({ where: { id: bookingId }, include: BOOKING_INCLUDE });
    const site = await openRoomSite(row.websiteId).catch(() => null);
    const settings = await roomSettingsService.get(row.websiteId);
    if (outcome === "confirmed") {
      logger.info({ bookingId, websiteId: row.websiteId, totalPaise: row.totalPaise }, "Room booking confirmed");
      if (site) {
        const view = bookingView(row);
        await sendGuestEmail("confirmed", site, view, settings);
        notifyHotel(site, view, settings, "booked");
      }
      return;
    }

    const keys = await shopRazorpayAuth(row.websiteId);
    let refunded = false;
    if (keys && row.razorpayPaymentId) {
      try {
        const refund = await createRazorpayRefund(keys, row.razorpayPaymentId, {
          receipt: `rb_${row.id.replace(/-/g, "").slice(0, 30)}`,
          notes: { purpose: "room_booking_rooms_taken", bookingId: row.id },
        });
        await prisma.$transaction(async (tx) => {
          await lockBooking(tx, row.id);
          await tx.roomRefund.create({
            data: {
              bookingId: row.id,
              method: "ONLINE",
              amountPaise: refund.amount,
              status: refund.status === "processed" ? "PROCESSED" : "PENDING",
              razorpayPaymentId: row.razorpayPaymentId,
              razorpayRefundId: refund.id,
              note: "Rooms taken while the payment was pending",
              processedAt: refund.status === "processed" ? new Date() : null,
            },
          });
          await tx.roomBooking.update({ where: { id: row.id }, data: { razorpayRefundId: refund.id } });
          await recomputeMoney(tx, row.id);
        });
        void recordPaymentLog({ websiteId: row.websiteId, orderId: row.id, kind: "refund", success: true, amountPaise: refund.amount, razorpayRef: refund.id, message: `Room booking ${row.reference}: rooms taken while payment was pending, refunded.` });
        refunded = true;
      } catch (error) {
        void recordPaymentLog({ websiteId: row.websiteId, orderId: row.id, kind: "refund", success: false, amountPaise: row.totalPaise, razorpayRef: row.razorpayPaymentId, message: `Room booking ${row.reference}: refund failed: ${razorpayErrorMessage(error)}` });
      }
    }
    const staffNote = refunded
      ? "Paid after the hold ran out and the rooms were taken: refunded in full automatically."
      : "Paid after the hold ran out and the rooms were taken. The automatic refund failed: refund it from your Razorpay dashboard, or offer the guest other rooms.";
    const after = await prisma.roomBooking.update({ where: { id: row.id }, data: { staffNote }, include: BOOKING_INCLUDE });
    logger.warn({ bookingId, websiteId: row.websiteId, refunded }, "Room booking paid after its rooms were taken");
    if (!site) return;
    const view = bookingView(after);
    if (refunded) await sendGuestEmail("refunded", site, view, settings);
    notifyHotel(site, view, settings, refunded ? "late-refund" : "late-paid");
  },

  /** The shop's Razorpay webhook, for payments that belong to a room booking. False when none matches. */
  async applyWebhook(websiteId: string, event: RazorpayWebhookEvent): Promise<boolean> {
    const payment = event.payload?.payment?.entity;
    if (!payment?.order_id || !payment.id) return false;
    const booking = await prisma.roomBooking.findFirst({ where: { websiteId, razorpayOrderId: payment.order_id }, select: { id: true } });
    if (!booking) {
      const balance = await prisma.roomBooking.findFirst({ where: { websiteId, balanceOrderId: payment.order_id }, select: { id: true } });
      if (!balance) return false;
      if (event.event === "payment.captured" || event.event === "order.paid") {
        await roomBalanceService.record(balance.id, payment.order_id, payment.id, payment.amount);
      }
      return true;
    }
    if (event.event === "payment.captured" || event.event === "order.paid") await this.markPaid(booking.id, payment.id);
    return true;
  },

  /**
   * Holds that ran out: asks Razorpay whether the guest paid after all (the browser may have closed before telling
   * us), confirms those, and lets the rest go.
   */
  async sweep(now = new Date()): Promise<{ confirmed: number; expired: number }> {
    const due = await prisma.roomBooking.findMany({
      where: {
        OR: [
          { status: "PAYMENT_PENDING", holdExpiresAt: { lt: new Date(now.getTime() - SWEEP_GRACE_MS) } },
          { status: "EXPIRED", paidAt: null, razorpayOrderId: { not: null }, staffNote: null, updatedAt: { gt: new Date(now.getTime() - RECHECK_RELEASED_MS), lt: new Date(now.getTime() - SWEEP_GRACE_MS) } },
        ],
      },
      select: { id: true, websiteId: true, status: true, razorpayOrderId: true, payNowPaise: true },
      take: SWEEP_BATCH,
    });
    let confirmed = 0;
    let expired = 0;
    for (const booking of due) {
      const paid = booking.razorpayOrderId ? await paidPayment(booking.websiteId, booking.razorpayOrderId, booking.payNowPaise) : null;
      if (paid) {
        if ((await this.markPaid(booking.id, paid.id)) === "confirmed") confirmed += 1;
        continue;
      }
      // Asked once: a released hold isn't asked again.
      const result = await prisma.roomBooking.updateMany({
        where: { id: booking.id, status: { in: ["PAYMENT_PENDING", "EXPIRED"] }, paidAt: null },
        data: { status: "EXPIRED", staffNote: "Not paid." },
      });
      if (booking.status === "PAYMENT_PENDING") expired += result.count;
    }
    return { confirmed, expired };
  },
};

/** The captured (or capturable) payment of a Razorpay order, if the guest paid. */
async function paidPayment(websiteId: string, razorpayOrderId: string, amountPaise: number): Promise<RazorpayPayment | null> {
  const keys = await shopRazorpayAuth(websiteId);
  if (!keys) return null;
  try {
    const list = await razorpayRequest<{ items?: RazorpayPayment[] }>(keys, "GET", `/orders/${encodeURIComponent(razorpayOrderId)}/payments`);
    const items = (list.items ?? []).filter((item) => item.amount === amountPaise);
    const captured = items.find((item) => item.status === "captured");
    if (captured) return captured;
    const authorized = items.find((item) => item.status === "authorized");
    return authorized ? await captureRazorpayPayment(keys, authorized.id, amountPaise, authorized.currency) : null;
  } catch (error) {
    logger.warn({ err: error, websiteId, razorpayOrderId }, "Couldn't ask Razorpay about a room booking payment");
    return null;
  }
}
