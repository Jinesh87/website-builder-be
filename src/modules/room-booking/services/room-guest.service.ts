/**
 * What guests do on the website: see the room types, check which are free for their dates, book (rooms are held
 * while they pay with the hotel's Razorpay), and come back from Razorpay to a confirmation.
 */
import { randomBytes } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma } from "../../../generated/prisma/client.js";
import { shopRazorpayAuth } from "../../shop/services/shop-razorpay-auth.js";
import { verifyCheckoutPayment } from "../../shop/services/shop-payment-verify.js";
import { razorpayErrorMessage, recordPaymentLog } from "../../shop/utils/shop-payment-log.js";
import { checkoutKeyOf, createRazorpayOrder, toRazorpayContact } from "../../wallet/services/razorpay.client.js";
import { PAYMENT_CURRENCY } from "../../wallet/services/wallet.service.js";
import type {
  BookingCheckout,
  GuestConfirmation,
  GuestQuote,
  PaymentProof,
  QuoteRequest,
  RoomAvailability,
  RoomOffer,
  StartBookingInput,
  StayQuery,
} from "../types/room-booking.types.js";
import type { PricingRules } from "../types/room-prices.types.js";
import { dayString } from "../utils/room-dates.js";
import { checkGuests, checkStay, freeRooms, payNowOf, payPlanFor, roomsPerType } from "../utils/room-pricing.js";
import { nightRatesOf } from "../utils/room-quote.js";
import { takenRooms } from "./room-availability.js";
import { assertRoomsFree, createBookingRow } from "./room-booking-rows.js";
import { roomPaymentService } from "./room-payment.service.js";
import { roomPricesService } from "./room-prices.service.js";
import { assertCodeApplied, quoteColumns, quoteExtras, quoteFor, quoteLines } from "./room-quote.service.js";
import { roomSettingsService } from "./room-settings.service.js";
import { openRoomSite } from "./room-site.js";
import { roomWhatsAppOpen } from "./room-whatsapp.js";
import { BOOKING_INCLUDE, bookingView, kindOf } from "./room-views.js";

/** How long rooms stay held while the guest pays. */
export const HOLD_MINUTES = 15;

/** Secret for the guest's "pay balance" link. */
export const newPayToken = () => randomBytes(18).toString("base64url");

type Stay = { checkIn: Date; nights: number };

/** The type as guests see it; with a stay, its prices are those nights' (average per night, and the whole stay). */
export function offerOf(type: Prisma.RoomTypeGetPayload<object>, free: number | null, stay?: Stay, rates?: PricingRules["rates"]): RoomOffer {
  const whole = (occupancy: "SINGLE" | "DOUBLE") =>
    nightRatesOf(rates ?? [], { roomTypeId: type.id, occupancy, singlePaise: type.singlePaise, doublePaise: type.doublePaise }, stay!.checkIn, stay!.nights).reduce(
      (sum, run) => sum + run.ratePaise * run.nights,
      0,
    );
  const stayPaise = stay && stay.nights > 0 ? { SINGLE: whole("SINGLE"), DOUBLE: whole("DOUBLE") } : null;
  return {
    id: type.id,
    name: type.name,
    kind: kindOf(type.kind),
    description: type.description,
    facilities: type.facilities,
    images: type.images,
    singlePaise: stayPaise ? Math.round(stayPaise.SINGLE / stay!.nights) : type.singlePaise,
    doublePaise: stayPaise ? Math.round(stayPaise.DOUBLE / stay!.nights) : type.doublePaise,
    maxChildren: type.maxChildren,
    free,
    stayPaise,
  };
}

const activeTypes = (websiteId: string) =>
  prisma.roomType.findMany({ where: { websiteId, active: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });

function stayOrThrow(checkIn: string, checkOut: string, rules: { maxNights: number; advanceDays: number }) {
  const stay = checkStay(checkIn, checkOut, rules);
  if (!stay.ok) throw new AppError(400, stay.message, "ROOM_STAY_INVALID");
  return stay;
}

export const roomGuestService = {
  /** The room types before dates are picked. */
  async catalog(websiteId: string): Promise<RoomAvailability> {
    await openRoomSite(websiteId);
    const [settings, types, extras, hasCodes] = await Promise.all([
      roomSettingsService.get(websiteId),
      activeTypes(websiteId),
      roomPricesService.guestExtras(websiteId),
      roomPricesService.hasCodes(websiteId),
    ]);
    const whatsapp = await roomWhatsAppOpen(websiteId);
    return {
      checkIn: null,
      checkOut: null,
      nights: 0,
      taxBps: settings.taxBps,
      checkInTime: settings.checkInTime,
      checkOutTime: settings.checkOutTime,
      policy: settings.policy,
      paymentMode: settings.paymentMode,
      advanceBps: settings.advanceBps,
      rooms: types.map((type) => offerOf(type, null)),
      extras,
      hasCodes,
      whatsapp,
    };
  },

  /** Every room type with how many rooms are free on every night of the stay. */
  async availability(websiteId: string, query: StayQuery): Promise<RoomAvailability> {
    await openRoomSite(websiteId);
    const settings = await roomSettingsService.get(websiteId);
    const stay = stayOrThrow(query.checkIn, query.checkOut, settings);
    const [types, extras, hasCodes, rules] = await Promise.all([
      activeTypes(websiteId),
      roomPricesService.guestExtras(websiteId),
      roomPricesService.hasCodes(websiteId),
      roomPricesService.rules(prisma, websiteId, stay.checkIn, stay.checkOut),
    ]);
    const whatsapp = await roomWhatsAppOpen(websiteId);
    const taken = await takenRooms(prisma, websiteId, types.map((type) => type.id), stay.checkIn, stay.checkOut, new Date());
    return {
      checkIn: dayString(stay.checkIn),
      checkOut: dayString(stay.checkOut),
      nights: stay.nights,
      taxBps: settings.taxBps,
      checkInTime: settings.checkInTime,
      checkOutTime: settings.checkOutTime,
      policy: settings.policy,
      paymentMode: settings.paymentMode,
      advanceBps: settings.advanceBps,
      rooms: types.map((type) => offerOf(type, freeRooms(type.roomCount, taken.get(type.id) ?? [], stay.checkIn, stay.checkOut), stay, rules.rates)),
      extras,
      hasCodes,
      whatsapp,
    };
  },

  /** The full price before paying: rooms night by night, extras, the best offer, tax. */
  async quote(websiteId: string, input: QuoteRequest): Promise<GuestQuote> {
    await openRoomSite(websiteId);
    const settings = await roomSettingsService.get(websiteId);
    const stay = stayOrThrow(input.checkIn, input.checkOut, settings);
    const lines = input.lines.filter((line) => line.rooms > 0);
    const types = await prisma.roomType.findMany({ where: { websiteId, active: true, id: { in: [...roomsPerType(lines).keys()] } } });
    return quoteFor(prisma, websiteId, { ...stay, adults: input.adults, children: input.children }, lines, types, { extraIds: input.extraIds, code: input.code, taxBps: settings.taxBps });
  },

  /** Holds the rooms (checked under a lock, so two guests can't take the last one) and opens a Razorpay payment. */
  async start(websiteId: string, input: StartBookingInput): Promise<BookingCheckout> {
    const site = await openRoomSite(websiteId);
    const settings = await roomSettingsService.get(websiteId);
    const stay = stayOrThrow(input.checkIn, input.checkOut, settings);
    const lines = input.lines.filter((line) => line.rooms > 0);
    const wanted = roomsPerType(lines);
    const types = await prisma.roomType.findMany({ where: { websiteId, active: true, id: { in: [...wanted.keys()] } } });
    if (types.length !== wanted.size) throw new AppError(400, "One of the chosen rooms can't be booked any more. Search again.", "ROOM_TYPE_GONE");
    const typeOf = (id: string) => types.find((type) => type.id === id)!;
    const guestsProblem = checkGuests(
      lines.map((line) => ({ occupancy: line.occupancy, rooms: line.rooms, maxChildren: typeOf(line.roomTypeId).maxChildren })),
      input.adults,
      input.children,
    );
    if (guestsProblem) throw new AppError(400, guestsProblem, "ROOM_GUESTS_INVALID");
    const keys = await shopRazorpayAuth(websiteId);
    if (!keys) throw new AppError(400, "Online payment isn't set up yet. Please contact the hotel to book.", "PAYMENTS_NOT_CONFIGURED");

    const price = await quoteFor(prisma, websiteId, { ...stay, adults: input.adults, children: input.children }, lines, types, {
      extraIds: input.extraIds,
      code: input.code,
      taxBps: settings.taxBps,
    });
    assertCodeApplied(price, input.code);
    const payPlan = payPlanFor(settings.paymentMode, input.payPlan);
    const payNowPaise = payNowOf(payPlan, price.totalPaise, settings.advanceBps);
    const now = new Date();
    const holdExpiresAt = new Date(now.getTime() + HOLD_MINUTES * 60 * 1000);
    const guest = input.guest;
    const whatsappUpdates = Boolean(guest.whatsappUpdates) && (await roomWhatsAppOpen(websiteId));

    const booking = await prisma.$transaction(async (tx) => {
      await assertRoomsFree(tx, websiteId, wanted, types, stay.checkIn, stay.checkOut, now);
      return createBookingRow(tx, {
        websiteId,
        clientId: site.clientId,
        checkIn: stay.checkIn,
        checkOut: stay.checkOut,
        nights: stay.nights,
        adults: input.adults,
        children: input.children,
        guestName: guest.name.trim(),
        guestPhone: guest.phone.trim(),
        guestEmail: guest.email.trim().toLowerCase(),
        guestAddress: guest.address?.trim() || null,
        requests: guest.requests?.trim() || null,
        whatsappUpdates,
        ...quoteColumns(price),
        payPlan,
        payNowPaise,
        balancePaise: price.totalPaise,
        payToken: newPayToken(),
        holdExpiresAt,
        lines: { create: quoteLines(price) },
        extras: { create: quoteExtras(price) },
      });
    });

    let razorpay;
    try {
      razorpay = await createRazorpayOrder(keys, {
        amountPaise: payNowPaise,
        currency: PAYMENT_CURRENCY,
        receipt: `rb_${booking.id.replace(/-/g, "").slice(0, 32)}`,
        notes: { purpose: "room_booking", websiteId, bookingId: booking.id, reference: booking.reference },
      });
    } catch (error) {
      void recordPaymentLog({ websiteId, kind: "order_created", success: false, amountPaise: payNowPaise, message: `Room booking: ${razorpayErrorMessage(error)}` });
      await prisma.roomBooking.update({ where: { id: booking.id }, data: { status: "EXPIRED", staffNote: "Payment couldn't be started." } });
      throw error;
    }
    await prisma.roomBooking.update({ where: { id: booking.id }, data: { razorpayOrderId: razorpay.id } });
    void recordPaymentLog({ websiteId, orderId: booking.id, kind: "order_created", success: true, amountPaise: payNowPaise, razorpayRef: razorpay.id, message: `Room booking ${booking.reference} for ${booking.guestName}: ${payPlan === "ADVANCE" ? "advance " : ""}payment started.` });

    const contact = toRazorpayContact(guest.phone);
    return {
      bookingId: booking.id,
      reference: booking.reference,
      keyId: checkoutKeyOf(keys),
      razorpayOrderId: razorpay.id,
      amountPaise: payNowPaise,
      currency: PAYMENT_CURRENCY,
      businessName: site.name,
      holdExpiresAt: holdExpiresAt.toISOString(),
      holdSeconds: HOLD_MINUTES * 60,
      prefill: { name: booking.guestName, email: booking.guestEmail, ...(contact ? { contact } : {}) },
    };
  },

  /** The guest's browser after Razorpay Checkout. */
  async confirm(websiteId: string, proof: PaymentProof): Promise<GuestConfirmation> {
    const booking = await prisma.roomBooking.findFirst({ where: { id: proof.bookingId, websiteId, razorpayOrderId: proof.razorpayOrderId } });
    if (!booking) throw new AppError(404, "Booking not found.", "ROOM_BOOKING_NOT_FOUND");
    const keys = await shopRazorpayAuth(websiteId);
    if (!keys) throw new AppError(400, "Online payment isn't set up yet.", "PAYMENTS_NOT_CONFIGURED");
    if (!booking.paidAt) {
      const payment = await verifyCheckoutPayment(
        websiteId,
        keys,
        { id: booking.id, razorpayOrderId: booking.razorpayOrderId, totalPaise: booking.payNowPaise, currency: PAYMENT_CURRENCY },
        proof,
      );
      await roomPaymentService.markPaid(booking.id, payment.id);
    }
    return this.confirmation(booking.id);
  },

  /** The guest closed the payment window without paying: the rooms go back at once. */
  async release(websiteId: string, bookingId: string, razorpayOrderId: string): Promise<void> {
    await prisma.roomBooking.updateMany({
      where: { id: bookingId, websiteId, razorpayOrderId, status: "PAYMENT_PENDING", paidAt: null },
      data: { status: "EXPIRED" },
    });
  },

  async confirmation(bookingId: string): Promise<GuestConfirmation> {
    const row = await prisma.roomBooking.findUniqueOrThrow({ where: { id: bookingId }, include: BOOKING_INCLUDE });
    const settings = await roomSettingsService.get(row.websiteId);
    const view = bookingView(row);
    const message =
      view.status === "CONFIRMED"
        ? view.balancePaise > 0
          ? `Your booking is confirmed. We've emailed the details to ${view.guestEmail}, with a link to pay the balance online. You can also pay it at the hotel.`
          : `Your booking is confirmed. We've emailed the details to ${view.guestEmail}.`
        : view.refundPaise
          ? "Sorry, these rooms were booked by someone else while your payment was pending. Your payment has been refunded in full."
          : "We received your payment but couldn't confirm the rooms. The hotel will contact you shortly.";
    return {
      reference: view.reference,
      status: view.status,
      checkIn: view.checkIn,
      checkOut: view.checkOut,
      nights: view.nights,
      adults: view.adults,
      children: view.children,
      guestName: view.guestName,
      guestEmail: view.guestEmail,
      lines: view.lines,
      assignedRooms: view.assignedRooms,
      roomsPaise: view.roomsPaise,
      extras: view.extras,
      extrasPaise: view.extrasPaise,
      discountPaise: view.discountPaise,
      promotionName: view.promotionName,
      taxBps: view.taxBps,
      taxPaise: view.taxPaise,
      totalPaise: view.totalPaise,
      payPlan: view.payPlan,
      paidPaise: view.paidPaise,
      balancePaise: view.balancePaise,
      payLink: view.payLink,
      receiptLink: view.receiptLink,
      checkInTime: settings.checkInTime,
      checkOutTime: settings.checkOutTime,
      message,
    };
  },
};
