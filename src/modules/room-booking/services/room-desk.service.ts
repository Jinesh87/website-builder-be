/**
 * Bookings staff make and change: walk-in and phone guests booked from the dashboard, and edits to any booking
 * (guest details, dates, rooms). Rooms are checked under the same locks as website bookings, so the desk can never
 * double-book; a changed stay is priced again at today's room rates, and the money columns follow.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { RoomType } from "../../../generated/prisma/client.js";
import type { BookingEditInput, BookingLineInput, DeskAvailability, DeskBookingInput, PriceChoices, RoomBookingView, StayQuery } from "../types/room-booking.types.js";
import { dayLabel, dayOf, dayString, nightsBetween, todayInIndia } from "../utils/room-dates.js";
import { checkGuests, freeRooms, payNowOf, roomsPerType } from "../utils/room-pricing.js";
import { lockBooking, takenRooms } from "./room-availability.js";
import { assertRoomsFree, createBookingRow } from "./room-booking-rows.js";
import { sendGuestEmail } from "./room-emails.js";
import { newPayToken, offerOf } from "./room-guest.service.js";
import { roomPricesService } from "./room-prices.service.js";
import type { StayQuote } from "../types/room-prices.types.js";
import { assertCodeApplied, quoteColumns, quoteExtras, quoteFor, quoteLines } from "./room-quote.service.js";
import { recomputeMoney } from "./room-money.js";
import { autoAssignRooms } from "./room-numbers.js";
import { roomSettingsService } from "./room-settings.service.js";
import { openRoomSite } from "./room-site.js";
import { roomWhatsAppOpen } from "./room-whatsapp.js";
import { BOOKING_INCLUDE, bookingView } from "./room-views.js";

const MAX_DESK_NIGHTS = 365;

function stayDates(checkInValue: string, checkOutValue: string) {
  const checkIn = dayOf(checkInValue);
  const checkOut = dayOf(checkOutValue);
  if (!checkIn || !checkOut) throw new AppError(400, "Choose the check-in and check-out dates.", "ROOM_STAY_INVALID");
  if (checkOut <= checkIn) throw new AppError(400, "Check-out must be after check-in.", "ROOM_STAY_INVALID");
  const nights = nightsBetween(checkIn, checkOut);
  if (nights > MAX_DESK_NIGHTS) throw new AppError(400, "A booking can be up to a year long.", "ROOM_STAY_INVALID");
  return { checkIn, checkOut, nights };
}

/** The wanted lines priced and checked against guests; types must belong to the website. */
async function priceLines(
  websiteId: string,
  lines: BookingLineInput[],
  stay: StayQuery & { checkInDay: Date; checkOutDay: Date },
  nights: number,
  taxBps: number,
  choices: PriceChoices,
  allowTypeIds: string[] = [],
  exceptBookingId?: string,
  strictCode = true,
) {
  const picked = lines.filter((line) => line.rooms > 0);
  const wanted = roomsPerType(picked);
  if (wanted.size === 0) throw new AppError(400, "Choose at least one room.", "ROOM_GUESTS_INVALID");
  const types = await prisma.roomType.findMany({ where: { websiteId, id: { in: [...wanted.keys()] } } });
  // Hidden types can only stay on a booking that already had them.
  const usable = types.filter((type) => type.active || allowTypeIds.includes(type.id));
  if (usable.length !== wanted.size) throw new AppError(400, "One of the chosen room types can't be booked any more.", "ROOM_TYPE_GONE");
  const typeOf = (id: string) => usable.find((type) => type.id === id)!;
  const problem = checkGuests(
    picked.map((line) => ({ occupancy: line.occupancy, rooms: line.rooms, maxChildren: typeOf(line.roomTypeId).maxChildren })),
    stay.adults,
    stay.children,
  );
  if (problem) throw new AppError(400, problem, "ROOM_GUESTS_INVALID");
  const price = await quoteFor(
    prisma,
    websiteId,
    { checkIn: stay.checkInDay, checkOut: stay.checkOutDay, nights, adults: stay.adults, children: stay.children },
    picked,
    usable,
    { extraIds: choices.extraIds, code: choices.code, taxBps, exceptBookingId },
  );
  if (strictCode) assertCodeApplied(price, choices.code);
  return { wanted, types: usable, price };
}

const cleanGuest = (guest: { name: string; phone: string; email?: string | null; address?: string | null; requests?: string | null }) => ({
  guestName: guest.name.trim(),
  guestPhone: guest.phone.trim(),
  guestEmail: guest.email?.trim().toLowerCase() ?? "",
  guestAddress: guest.address?.trim() || null,
  requests: guest.requests?.trim() || null,
});

async function readView(bookingId: string): Promise<RoomBookingView> {
  return bookingView(await prisma.roomBooking.findUniqueOrThrow({ where: { id: bookingId }, include: BOOKING_INCLUDE }));
}

export const roomDeskService = {
  /** Every room type with its rooms free for the stay (leaving out the booking being edited) and its rates. */
  async availability(websiteId: string, query: StayQuery & { exceptBookingId?: string }): Promise<DeskAvailability> {
    const stay = stayDates(query.checkIn, query.checkOut);
    const settings = await roomSettingsService.get(websiteId);
    const keepIds = query.exceptBookingId
      ? (await prisma.roomBookingLine.findMany({ where: { bookingId: query.exceptBookingId, booking: { websiteId } }, select: { roomTypeId: true } })).map((line) => line.roomTypeId)
      : [];
    const types = await prisma.roomType.findMany({
      where: { websiteId, OR: [{ active: true }, { id: { in: keepIds } }] },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    const [taken, rules, extras] = await Promise.all([
      takenRooms(prisma, websiteId, types.map((type) => type.id), stay.checkIn, stay.checkOut, new Date(), query.exceptBookingId),
      roomPricesService.rules(prisma, websiteId, stay.checkIn, stay.checkOut, query.exceptBookingId),
      roomPricesService.guestExtras(websiteId),
    ]);
    return {
      checkIn: dayString(stay.checkIn),
      checkOut: dayString(stay.checkOut),
      nights: stay.nights,
      taxBps: settings.taxBps,
      advanceBps: settings.advanceBps,
      rooms: types.map((type: RoomType) => ({
        ...offerOf(type, freeRooms(type.roomCount, taken.get(type.id) ?? [], stay.checkIn, stay.checkOut), stay, rules.rates),
        roomCount: type.roomCount,
      })),
      extras,
      whatsapp: settings.whatsappEnabled,
    };
  },

  /** The full price staff see while making or editing a booking (a code that doesn't fit is explained, not refused). */
  async quote(websiteId: string, input: StayQuery & PriceChoices & { lines: BookingLineInput[]; exceptBookingId?: string }): Promise<StayQuote> {
    const stay = stayDates(input.checkIn, input.checkOut);
    const current = input.exceptBookingId ? await prisma.roomBooking.findFirst({ where: { id: input.exceptBookingId, websiteId }, include: { lines: true } }) : null;
    const taxBps = current?.taxBps ?? (await roomSettingsService.get(websiteId)).taxBps;
    const { price } = await priceLines(
      websiteId,
      input.lines,
      { ...input, checkInDay: stay.checkIn, checkOutDay: stay.checkOut },
      stay.nights,
      taxBps,
      input,
      current?.lines.map((line) => line.roomTypeId) ?? [],
      current?.id,
      false,
    );
    return price;
  },

  /** A walk-in or phone guest: confirmed at once, paid at the desk, by link, or later. */
  async create(websiteId: string, clientId: string, input: DeskBookingInput, recordedBy: string | null): Promise<RoomBookingView> {
    const stay = stayDates(input.checkIn, input.checkOut);
    if (stay.checkIn < dayOf(todayInIndia())!) throw new AppError(400, "Check-in can't be in the past.", "ROOM_STAY_INVALID");
    const settings = await roomSettingsService.get(websiteId);
    const { wanted, types, price } = await priceLines(websiteId, input.lines, { ...input, checkInDay: stay.checkIn, checkOutDay: stay.checkOut }, stay.nights, settings.taxBps, input);
    const payment = input.payment;
    if (payment.mode === "DESK" && payment.amountPaise > price.totalPaise) throw new AppError(400, "The amount paid can't be more than the total.", "ROOM_PAYMENT_TOO_MUCH");
    const plan = payment.mode === "LINK" ? payment.plan : "FULL";
    const now = new Date();

    const whatsappOpen = await roomWhatsAppOpen(websiteId);
    const booking = await prisma.$transaction(async (tx) => {
      await assertRoomsFree(tx, websiteId, wanted, types, stay.checkIn, stay.checkOut, now);
      const row = await createBookingRow(tx, {
        websiteId,
        clientId,
        status: "CONFIRMED",
        source: "DESK",
        checkIn: stay.checkIn,
        checkOut: stay.checkOut,
        nights: stay.nights,
        adults: input.adults,
        children: input.children,
        ...cleanGuest(input.guest),
        // Staff ask the guest at the desk; updates are on unless they untick it.
        whatsappUpdates: (input.guest.whatsappUpdates ?? true) && whatsappOpen,
        ...quoteColumns(price),
        payPlan: plan,
        payNowPaise: payNowOf(plan, price.totalPaise, settings.advanceBps),
        balancePaise: price.totalPaise,
        payToken: newPayToken(),
        holdExpiresAt: now,
        paidAt: payment.mode === "DESK" ? now : null,
        lines: { create: quoteLines(price) },
        extras: { create: quoteExtras(price) },
      });
      if (payment.mode === "DESK" && payment.amountPaise > 0) {
        await tx.roomPayment.create({
          data: {
            bookingId: row.id,
            kind: payment.amountPaise >= price.totalPaise ? "FULL" : "ADVANCE",
            method: payment.method,
            amountPaise: payment.amountPaise,
            note: payment.note?.trim() || null,
            recordedBy,
          },
        });
      }
      await recomputeMoney(tx, row.id);
      await autoAssignRooms(tx, row.id);
      return row;
    });

    const view = await readView(booking.id);
    if (input.notifyGuest !== false && view.guestEmail) {
      const site = await openRoomSite(websiteId).catch(() => null);
      if (site) await sendGuestEmail("confirmed", site, view, settings);
    }
    return view;
  },

  /** Guest details on any booking; dates, guests and rooms while it is confirmed or the guest is in. */
  async edit(websiteId: string, bookingId: string, input: BookingEditInput & { notifyGuest?: boolean }): Promise<RoomBookingView> {
    const current = await prisma.roomBooking.findFirst({ where: { id: bookingId, websiteId }, include: { lines: true, extras: true } });
    if (!current) throw new AppError(404, "Booking not found.", "ROOM_BOOKING_NOT_FOUND");
    if (current.status === "EXPIRED" || current.status === "PAYMENT_PENDING") throw new AppError(400, "This booking was never paid, so it can't be edited.", "ROOM_EDIT_INVALID");
    if (input.guest && !input.guest.email?.trim() && current.source === "WEBSITE") throw new AppError(400, "Enter the guest's email.", "ROOM_EDIT_INVALID");

    let repriced: Awaited<ReturnType<typeof priceLines>> | null = null;
    let stay: ReturnType<typeof stayDates> | null = null;
    if (input.stay) {
      if (current.status !== "CONFIRMED" && current.status !== "CHECKED_IN") {
        throw new AppError(400, "Dates and rooms can only change before the guest checks out.", "ROOM_EDIT_INVALID");
      }
      stay = stayDates(input.stay.checkIn, input.stay.checkOut);
      const today = dayOf(todayInIndia())!;
      if (current.status === "CHECKED_IN" && stay.checkIn.getTime() !== current.checkIn.getTime()) {
        throw new AppError(400, `The guest is already in, so check-in stays ${dayLabel(current.checkIn)}.`, "ROOM_EDIT_INVALID");
      }
      if (current.status === "CONFIRMED" && stay.checkIn.getTime() !== current.checkIn.getTime() && stay.checkIn < today) {
        throw new AppError(400, "Check-in can't be moved into the past.", "ROOM_EDIT_INVALID");
      }
      if (stay.checkOut <= today && current.status === "CHECKED_IN") throw new AppError(400, "Check-out must be after today. Use Check out if the guest is leaving.", "ROOM_EDIT_INVALID");
      // Extras and the offer code stay as booked unless staff change them.
      const choices = {
        extraIds: input.stay.extraIds ?? current.extras.map((extra) => extra.extraId).filter((id): id is string => Boolean(id)),
        code: input.stay.code !== undefined ? input.stay.code : current.promotionCode,
      };
      repriced = await priceLines(
        websiteId,
        input.stay.lines,
        { ...input.stay, checkInDay: stay.checkIn, checkOutDay: stay.checkOut },
        stay.nights,
        current.taxBps,
        choices,
        current.lines.map((line) => line.roomTypeId),
        bookingId,
        // The booking's own code that no longer fits the new stay is dropped rather than blocking the edit.
        input.stay.code !== undefined,
      );
    }

    const whatsappOpen = await roomWhatsAppOpen(websiteId);
    await prisma.$transaction(async (tx) => {
      await lockBooking(tx, bookingId);
      const fresh = await tx.roomBooking.findUniqueOrThrow({ where: { id: bookingId }, select: { status: true } });
      if (fresh.status !== current.status) throw new AppError(409, "This booking just changed. Open it again and retry.", "ROOM_EDIT_CONFLICT");
      if (repriced && stay) {
        await assertRoomsFree(tx, websiteId, repriced.wanted, repriced.types, stay.checkIn, stay.checkOut, new Date(), current.lines.map((line) => line.roomTypeId), bookingId);
        await tx.roomBookingLine.deleteMany({ where: { bookingId } });
        await tx.roomBookingExtra.deleteMany({ where: { bookingId } });
        await tx.roomBooking.update({
          where: { id: bookingId },
          data: {
            checkIn: stay.checkIn,
            checkOut: stay.checkOut,
            nights: stay.nights,
            originalCheckOut: null,
            adults: input.stay!.adults,
            children: input.stay!.children,
            ...quoteColumns(repriced.price),
            payNowPaise: Math.min(current.payNowPaise, repriced.price.totalPaise),
            lines: { create: quoteLines(repriced.price) },
            extras: { create: quoteExtras(repriced.price) },
          },
        });
        // Rooms that no longer fit the new dates or room types are swapped for free ones.
        await autoAssignRooms(tx, bookingId);
      }
      if (input.guest) {
        const whatsapp = input.guest.whatsappUpdates === undefined ? {} : { whatsappUpdates: input.guest.whatsappUpdates && whatsappOpen };
        await tx.roomBooking.update({ where: { id: bookingId }, data: { ...cleanGuest(input.guest), ...whatsapp } });
      }
      await recomputeMoney(tx, bookingId);
    });

    const view = await readView(bookingId);
    if (input.notifyGuest && view.guestEmail) {
      const site = await openRoomSite(websiteId).catch(() => null);
      if (site) await sendGuestEmail("updated", site, view, await roomSettingsService.get(websiteId));
    }
    return view;
  },
};
