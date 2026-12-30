/**
 * The rest of an advance booking's money: paid online by the guest from their "pay balance" link, or taken at the
 * hotel and recorded by staff. Every payment is a RoomPayment row; the booking's paidPaise and balancePaise move
 * with it under the booking's row lock, so the browser, the webhook and staff can't count one payment twice.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { shopRazorpayAuth } from "../../shop/services/shop-razorpay-auth.js";
import { verifyCheckoutPayment } from "../../shop/services/shop-payment-verify.js";
import { razorpayErrorMessage, recordPaymentLog } from "../../shop/utils/shop-payment-log.js";
import { checkoutKeyOf, createRazorpayOrder, toRazorpayContact } from "../../wallet/services/razorpay.client.js";
import { PAYMENT_CURRENCY } from "../../wallet/services/wallet.service.js";
import { isStaying, type BalanceCheckout, type BalanceView, type HotelPaymentInput, type RoomBookingStatus, type RoomBookingView } from "../types/room-booking.types.js";
import { dayString } from "../utils/room-dates.js";
import { lockBooking } from "./room-availability.js";
import { dueNowOf, recomputeMoney } from "./room-money.js";
import { notifyHotel, sendGuestEmail } from "./room-emails.js";
import { roomSettingsService } from "./room-settings.service.js";
import { openRoomSite } from "./room-site.js";
import { BOOKING_INCLUDE, bookingView, occupancyLabel } from "./room-views.js";

type Proof = { razorpayOrderId: string; razorpayPaymentId: string; razorpaySignature: string };

const notFound = () => new AppError(404, "This payment link isn't valid any more. Please contact the hotel.", "ROOM_PAY_LINK_INVALID");

async function byToken(websiteId: string, token: string) {
  const row = await prisma.roomBooking.findFirst({ where: { websiteId, payToken: token }, include: BOOKING_INCLUDE });
  if (!row) throw notFound();
  return row;
}

async function tellEveryone(bookingId: string, event: "balance-paid"): Promise<void> {
  const row = await prisma.roomBooking.findUniqueOrThrow({ where: { id: bookingId }, include: BOOKING_INCLUDE });
  const site = await openRoomSite(row.websiteId).catch(() => null);
  if (!site) return;
  const settings = await roomSettingsService.get(row.websiteId);
  const view = bookingView(row);
  await sendGuestEmail("balance-paid", site, view, settings);
  notifyHotel(site, view, settings, event);
}

export const roomBalanceService = {
  /** What the guest's pay-balance page shows. */
  async view(websiteId: string, token: string): Promise<BalanceView> {
    const site = await openRoomSite(websiteId);
    const row = await byToken(websiteId, token);
    const dueNowPaise = dueNowOf(row);
    return {
      siteName: site.name,
      reference: row.reference,
      guestName: row.guestName,
      checkIn: dayString(row.checkIn),
      checkOut: dayString(row.checkOut),
      nights: row.nights,
      rooms: row.lines.map((line) => `${line.rooms} × ${line.roomName} (${occupancyLabel(line.occupancy)})`).join(", "),
      totalPaise: row.totalPaise,
      paidPaise: row.paidPaise - (row.refundPaise ?? 0),
      balancePaise: isStaying(row.status) ? row.balancePaise : 0,
      dueNowPaise,
      dueIsAdvance: dueNowPaise > 0 && dueNowPaise < row.balancePaise,
      status: row.status as RoomBookingStatus,
    };
  },

  /** Opens a Razorpay payment for everything still due. */
  async start(websiteId: string, token: string): Promise<BalanceCheckout> {
    const site = await openRoomSite(websiteId);
    const row = await byToken(websiteId, token);
    if (!isStaying(row.status)) throw new AppError(400, "This booking isn't active, so there's nothing to pay.", "ROOM_BALANCE_NOT_DUE");
    if (row.balancePaise <= 0) throw new AppError(400, "This booking is already paid in full.", "ROOM_BALANCE_NOT_DUE");
    const keys = await shopRazorpayAuth(websiteId);
    if (!keys) throw new AppError(400, "Online payment isn't available right now. Please pay at the hotel.", "PAYMENTS_NOT_CONFIGURED");
    const amountPaise = dueNowOf(row);
    let order;
    try {
      order = await createRazorpayOrder(keys, {
        amountPaise,
        currency: PAYMENT_CURRENCY,
        receipt: `rbb_${row.id.replace(/-/g, "").slice(0, 32)}`,
        notes: { purpose: "room_booking_balance", websiteId, bookingId: row.id, reference: row.reference },
      });
    } catch (error) {
      void recordPaymentLog({ websiteId, orderId: row.id, kind: "order_created", success: false, amountPaise, message: `Room booking ${row.reference} balance: ${razorpayErrorMessage(error)}` });
      throw error;
    }
    await prisma.roomBooking.update({ where: { id: row.id }, data: { balanceOrderId: order.id, balanceOrderPaise: amountPaise } });
    void recordPaymentLog({ websiteId, orderId: row.id, kind: "order_created", success: true, amountPaise, razorpayRef: order.id, message: `Room booking ${row.reference}: balance payment started.` });
    const contact = toRazorpayContact(row.guestPhone);
    return {
      reference: row.reference,
      keyId: checkoutKeyOf(keys),
      razorpayOrderId: order.id,
      amountPaise,
      currency: PAYMENT_CURRENCY,
      businessName: site.name,
      prefill: { name: row.guestName, email: row.guestEmail, ...(contact ? { contact } : {}) },
    };
  },

  /** The guest's browser after paying the balance. */
  async confirm(websiteId: string, token: string, proof: Proof): Promise<BalanceView> {
    const row = await byToken(websiteId, token);
    if (row.balanceOrderId !== proof.razorpayOrderId || !row.balanceOrderPaise) throw notFound();
    const keys = await shopRazorpayAuth(websiteId);
    if (!keys) throw new AppError(400, "Online payment isn't set up yet.", "PAYMENTS_NOT_CONFIGURED");
    const already = await prisma.roomPayment.findUnique({ where: { razorpayPaymentId: proof.razorpayPaymentId }, select: { id: true } });
    if (!already) {
      const payment = await verifyCheckoutPayment(
        websiteId,
        keys,
        { id: row.id, razorpayOrderId: row.balanceOrderId, totalPaise: row.balanceOrderPaise, currency: PAYMENT_CURRENCY },
        proof,
      );
      await this.record(row.id, proof.razorpayOrderId, payment.id, payment.amount);
    }
    return this.view(websiteId, token);
  },

  /** Saves an online balance payment once, however many times it is reported. */
  async record(bookingId: string, razorpayOrderId: string, razorpayPaymentId: string, amountPaise: number): Promise<boolean> {
    const saved = await prisma.$transaction(async (tx) => {
      await lockBooking(tx, bookingId);
      if (await tx.roomPayment.findUnique({ where: { razorpayPaymentId }, select: { id: true } })) return false;
      const booking = await tx.roomBooking.findUniqueOrThrow({ where: { id: bookingId }, select: { paidPaise: true, refundPaise: true } });
      const kind = booking.paidPaise - (booking.refundPaise ?? 0) <= 0 ? "ADVANCE" : "BALANCE";
      await tx.roomPayment.create({ data: { bookingId, kind, method: "ONLINE", amountPaise, razorpayOrderId, razorpayPaymentId } });
      await recomputeMoney(tx, bookingId);
      return true;
    });
    if (saved) {
      logger.info({ bookingId, amountPaise }, "Room booking balance paid online");
      await tellEveryone(bookingId, "balance-paid").catch((error: unknown) => logger.warn({ err: error, bookingId }, "Balance payment emails not sent"));
    }
    return saved;
  },

  /** Staff took money at the hotel (cash, UPI, card). Never more than what is due. */
  async recordAtHotel(websiteId: string, bookingId: string, input: HotelPaymentInput, recordedBy: string | null): Promise<RoomBookingView> {
    await prisma.$transaction(async (tx) => {
      await lockBooking(tx, bookingId);
      const booking = await tx.roomBooking.findFirst({ where: { id: bookingId, websiteId }, select: { status: true, totalPaise: true, paidPaise: true, balancePaise: true } });
      if (!booking) throw new AppError(404, "Booking not found.", "ROOM_BOOKING_NOT_FOUND");
      if (!isStaying(booking.status)) throw new AppError(400, "Payments can be added only to confirmed bookings.", "ROOM_BALANCE_NOT_DUE");
      if (booking.balancePaise <= 0) throw new AppError(400, "This booking is already paid in full.", "ROOM_BALANCE_NOT_DUE");
      if (input.amountPaise > booking.balancePaise) {
        throw new AppError(400, `Only ₹${(booking.balancePaise / 100).toLocaleString("en-IN")} is due on this booking.`, "ROOM_PAYMENT_TOO_MUCH");
      }
      const kind = booking.paidPaise === 0 ? "FULL" : "BALANCE";
      await tx.roomPayment.create({ data: { bookingId, kind: kind === "FULL" && input.amountPaise < booking.balancePaise ? "ADVANCE" : kind, method: input.method, amountPaise: input.amountPaise, note: input.note?.trim() || null, recordedBy } });
      await recomputeMoney(tx, bookingId);
    });
    const row = await prisma.roomBooking.findUniqueOrThrow({ where: { id: bookingId }, include: BOOKING_INCLUDE });
    return bookingView(row);
  },

  /** Emails the guest their pay-balance link again. */
  async emailLink(websiteId: string, bookingId: string): Promise<boolean> {
    const row = await prisma.roomBooking.findFirst({ where: { id: bookingId, websiteId }, include: BOOKING_INCLUDE });
    if (!row) throw new AppError(404, "Booking not found.", "ROOM_BOOKING_NOT_FOUND");
    const view = bookingView(row);
    if (!view.payLink) throw new AppError(400, "Nothing is due on this booking.", "ROOM_BALANCE_NOT_DUE");
    const site = await openRoomSite(websiteId);
    const sent = await sendGuestEmail("balance-due", site, view, await roomSettingsService.get(websiteId));
    if (!sent) throw new AppError(502, "The email couldn't be sent. Copy the link and send it another way.", "ROOM_EMAIL_FAILED");
    return true;
  },
};
