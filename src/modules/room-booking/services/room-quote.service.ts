/**
 * Pricing a stay with the hotel's rules (date prices, extras, offers, tax), and the booking columns that keep the
 * result. Every booking write (website guests, desk bookings, edits) prices through here, so they always agree.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma, type RoomType } from "../../../generated/prisma/client.js";
import type { BookingLineInput } from "../types/room-booking.types.js";
import type { StayQuote } from "../types/room-prices.types.js";
import { quoteStay } from "../utils/room-quote.js";
import { roomPricesService } from "./room-prices.service.js";

type Db = Prisma.TransactionClient | typeof prisma;

export type QuoteStay = { checkIn: Date; checkOut: Date; nights: number; adults: number; children: number };

export async function quoteFor(
  db: Db,
  websiteId: string,
  stay: QuoteStay,
  lines: BookingLineInput[],
  types: Pick<RoomType, "id" | "name" | "singlePaise" | "doublePaise">[],
  options: { extraIds?: string[]; code?: string | null; taxBps: number; exceptBookingId?: string },
): Promise<StayQuote> {
  const rules = await roomPricesService.rules(db, websiteId, stay.checkIn, stay.checkOut, options.exceptBookingId);
  const typeOf = (id: string) => {
    const type = types.find((item) => item.id === id);
    if (!type) throw new AppError(400, "One of the chosen room types can't be booked any more.", "ROOM_TYPE_GONE");
    return type;
  };
  return quoteStay(rules, {
    checkIn: stay.checkIn,
    nights: stay.nights,
    adults: stay.adults,
    children: stay.children,
    lines: lines.filter((line) => line.rooms > 0).map((line) => ({ ...line, roomName: typeOf(line.roomTypeId).name, singlePaise: typeOf(line.roomTypeId).singlePaise, doublePaise: typeOf(line.roomTypeId).doublePaise })),
    extraIds: options.extraIds ?? [],
    code: options.code ?? null,
    taxBps: options.taxBps,
  });
}

/** The money columns of a booking from its quote (lines and extras are written with quoteChildren). */
export const quoteColumns = (quote: StayQuote) => ({
  roomsPaise: quote.roomsPaise,
  extrasPaise: quote.extrasPaise,
  discountPaise: quote.discountPaise,
  promotionId: quote.promotion?.id ?? null,
  promotionName: quote.promotion?.name ?? null,
  promotionCode: quote.promotion?.code ?? null,
  taxBps: quote.taxBps,
  taxPaise: quote.taxPaise,
  totalPaise: quote.totalPaise,
});

export const quoteLines = (quote: StayQuote) =>
  quote.lines.map((line) => ({
    roomTypeId: line.roomTypeId,
    roomName: line.roomName,
    occupancy: line.occupancy,
    rooms: line.rooms,
    ratePaise: line.ratePaise,
    amountPaise: line.amountPaise,
    nightRates: line.nightRates as unknown as Prisma.InputJsonValue,
  }));

export const quoteExtras = (quote: StayQuote) =>
  quote.extras.map((extra) => ({ extraId: extra.extraId, name: extra.name, per: extra.per, pricePaise: extra.pricePaise, units: extra.units, amountPaise: extra.amountPaise }));

/** A typed code that didn't apply stops the booking, so the guest isn't charged more than they expected. */
export function assertCodeApplied(quote: StayQuote, code: string | null | undefined): void {
  if (!code?.trim()) return;
  if (quote.promotion?.code === code.trim().toUpperCase()) return;
  if (quote.codeMessage?.startsWith("A better offer")) return;
  throw new AppError(400, quote.codeMessage ?? "This code isn't valid.", "ROOM_OFFER_CODE_INVALID");
}
