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
  PaymentProof,
  RoomAvailability,
  RoomOffer,
  StartBookingInput,
  StayQuery,
} from "../types/room-booking.types.js";
import { dayString } from "../utils/room-dates.js";
import { checkGuests, checkStay, freeRooms, payNowOf, payPlanFor, priceStay, roomsPerType } from "../utils/room-pricing.js";
import { newBookingReference } from "../utils/room-reference.js";
import { lockRoomTypes, takenRooms } from "./room-availability.js";
import { roomPaymentService } from "./room-payment.service.js";
import { roomSettingsService } from "./room-settings.service.js";
import { openRoomSite } from "./room-site.js";
import { BOOKING_INCLUDE, bookingView, kindOf } from "./room-views.js";

/** How long rooms stay held while the guest pays. */
export const HOLD_MINUTES = 15;
const REFERENCE_ATTEMPTS = 5;

/** Secret for the guest's "pay balance" link. */
export const newPayToken = () => randomBytes(18).toString("base64url");

const offerOf = (type: Prisma.RoomTypeGetPayload<object>, free: number | null): RoomOffer => ({
  id: type.id,
  name: type.name,
  kind: kindOf(type.kind),
  description: type.description,
  facilities: type.facilities,
  images: type.images,
  singlePaise: type.singlePaise,
  doublePaise: type.doublePaise,
  maxChildren: type.maxChildren,
  free,
});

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
    const [settings, types] = await Promise.all([roomSettingsService.get(websiteId), activeTypes(websiteId)]);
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
    };
  },

  /** Every room type with how many rooms are free on every night of the stay. */
  async availability(websiteId: string, query: StayQuery): Promise<RoomAvailability> {
    await openRoomSite(websiteId);
    const settings = await roomSettingsService.get(websiteId);
    const stay = stayOrThrow(query.checkIn, query.checkOut, settings);
    const types = await activeTypes(websiteId);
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
      rooms: types.map((type) => offerOf(type, freeRooms(type.roomCount, taken.get(type.id) ?? [], stay.checkIn, stay.checkOut))),
    };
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

    const price = priceStay(
      lines.map((line) => ({ ...line, roomName: typeOf(line.roomTypeId).name, singlePaise: typeOf(line.roomTypeId).singlePaise, doublePaise: typeOf(line.roomTypeId).doublePaise })),
      stay.nights,
      settings.taxBps,
    );
    const payPlan = payPlanFor(settings.paymentMode, input.payPlan);
    const payNowPaise = payNowOf(payPlan, price.totalPaise, settings.advanceBps);
    const now = new Date();
    const holdExpiresAt = new Date(now.getTime() + HOLD_MINUTES * 60 * 1000);
    const guest = input.guest;

    const booking = await prisma.$transaction(async (tx) => {
      await lockRoomTypes(tx, [...wanted.keys()]);
      const taken = await takenRooms(tx, websiteId, [...wanted.keys()], stay.checkIn, stay.checkOut, now);
      for (const [typeId, rooms] of wanted) {
        const free = freeRooms(typeOf(typeId).roomCount, taken.get(typeId) ?? [], stay.checkIn, stay.checkOut);
        if (free < rooms) {
          const name = typeOf(typeId).name;
          throw new AppError(409, free === 0 ? `${name} is fully booked for these dates.` : `Only ${free} ${name} room${free === 1 ? " is" : "s are"} free for these dates.`, "ROOMS_NOT_FREE");
        }
      }
      for (let attempt = 1; ; attempt += 1) {
        try {
          return await tx.roomBooking.create({
            data: {
              websiteId,
              clientId: site.clientId,
              reference: newBookingReference(),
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
              roomsPaise: price.roomsPaise,
              taxBps: settings.taxBps,
              taxPaise: price.taxPaise,
              totalPaise: price.totalPaise,
              payPlan,
              payNowPaise,
              balancePaise: price.totalPaise,
              payToken: newPayToken(),
              holdExpiresAt,
              lines: { create: price.lines.map((line) => ({ roomTypeId: line.roomTypeId, roomName: line.roomName, occupancy: line.occupancy, rooms: line.rooms, ratePaise: line.ratePaise, amountPaise: line.amountPaise })) },
            },
          });
        } catch (error) {
          const clash = error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
          if (!clash || attempt >= REFERENCE_ATTEMPTS) throw error;
        }
      }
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
      roomsPaise: view.roomsPaise,
      taxBps: view.taxBps,
      taxPaise: view.taxPaise,
      totalPaise: view.totalPaise,
      payPlan: view.payPlan,
      paidPaise: view.paidPaise,
      balancePaise: view.balancePaise,
      payLink: view.payLink,
      checkInTime: settings.checkInTime,
      checkOutTime: settings.checkOutTime,
      message,
    };
  },
};
