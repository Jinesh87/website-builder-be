/**
 * The pure rules of a booking: which stays are allowed, how many guests fit, what it costs, and how many rooms of
 * a type are free on every night. The services feed these from the database.
 */
import { OCCUPANCY_ADULTS, type BookingLineInput, type Occupancy, type PaymentMode, type PayPlan } from "../types/room-booking.types.js";
import { addDays, dayOf, nightsBetween, todayInIndia } from "./room-dates.js";

export type StayCheck = { ok: true; checkIn: Date; checkOut: Date; nights: number } | { ok: false; message: string };

/** Check-in from today, check-out after it, no longer than maxNights and within advanceDays. */
export function checkStay(
  checkInValue: string,
  checkOutValue: string,
  rules: { maxNights: number; advanceDays: number },
  today = todayInIndia(),
): StayCheck {
  const checkIn = dayOf(checkInValue);
  const checkOut = dayOf(checkOutValue);
  if (!checkIn || !checkOut) return { ok: false, message: "Choose your check-in and check-out dates." };
  const first = dayOf(today)!;
  if (checkIn < first) return { ok: false, message: "Check-in can't be in the past." };
  if (checkOut <= checkIn) return { ok: false, message: "Check-out must be after check-in." };
  if (checkIn > addDays(first, rules.advanceDays)) return { ok: false, message: `You can book up to ${rules.advanceDays} days ahead.` };
  const nights = nightsBetween(checkIn, checkOut);
  if (nights > rules.maxNights) return { ok: false, message: `A booking can be for up to ${rules.maxNights} nights.` };
  return { ok: true, checkIn, checkOut, nights };
}

/** Each room needs at least one adult; single rooms take one adult, double rooms two; children per room are capped. */
export function checkGuests(
  lines: { occupancy: Occupancy; rooms: number; maxChildren: number }[],
  adults: number,
  children: number,
): string | null {
  const rooms = lines.reduce((sum, line) => sum + line.rooms, 0);
  if (rooms < 1) return "Choose at least one room.";
  const beds = lines.reduce((sum, line) => sum + line.rooms * OCCUPANCY_ADULTS[line.occupancy], 0);
  if (adults < rooms) return `Each room needs at least one adult: ${rooms} rooms need ${rooms} adults.`;
  if (adults > beds) return `These rooms fit ${beds} adult${beds === 1 ? "" : "s"}. Choose double occupancy or more rooms for ${adults} adults.`;
  const childBeds = lines.reduce((sum, line) => sum + line.rooms * line.maxChildren, 0);
  if (children > childBeds) return `These rooms take up to ${childBeds} child${childBeds === 1 ? "" : "ren"}.`;
  return null;
}

export type PricedLine = BookingLineInput & { roomName: string; ratePaise: number; amountPaise: number };

/** Room charges for the stay, tax on them (rounded to the rupee's paise), and the total. */
export function priceStay(
  lines: (BookingLineInput & { roomName: string; singlePaise: number; doublePaise: number })[],
  nights: number,
  taxBps: number,
): { lines: PricedLine[]; roomsPaise: number; taxPaise: number; totalPaise: number } {
  const priced = lines.map((line) => {
    const ratePaise = line.occupancy === "DOUBLE" ? line.doublePaise : line.singlePaise;
    return { roomTypeId: line.roomTypeId, occupancy: line.occupancy, rooms: line.rooms, roomName: line.roomName, ratePaise, amountPaise: ratePaise * line.rooms * nights };
  });
  const roomsPaise = priced.reduce((sum, line) => sum + line.amountPaise, 0);
  const taxPaise = Math.round((roomsPaise * taxBps) / 10_000);
  return { lines: priced, roomsPaise, taxPaise, totalPaise: roomsPaise + taxPaise };
}

/** A booking holding rooms of one type, for the nights checkIn ≤ night < checkOut. */
export type TakenRooms = { checkIn: Date; checkOut: Date; rooms: number };

/** Rooms of a type free on every night of the stay: its count minus the busiest night's taken rooms. */
export function freeRooms(roomCount: number, taken: TakenRooms[], checkIn: Date, checkOut: Date): number {
  let busiest = 0;
  for (let night = checkIn; night < checkOut; night = addDays(night, 1)) {
    let used = 0;
    for (const hold of taken) if (hold.checkIn <= night && night < hold.checkOut) used += hold.rooms;
    busiest = Math.max(busiest, used);
  }
  return Math.max(0, roomCount - busiest);
}

/** Same room type twice in one request (e.g. 1 single + 1 double): added together for the free-room check. */
export function roomsPerType(lines: BookingLineInput[]): Map<string, number> {
  const per = new Map<string, number>();
  for (const line of lines) per.set(line.roomTypeId, (per.get(line.roomTypeId) ?? 0) + line.rooms);
  return per;
}

/** The plan a booking is paid on: the hotel's rule, or the guest's pick when the hotel lets them choose. */
export function payPlanFor(mode: PaymentMode, requested: PayPlan | undefined): PayPlan {
  if (mode === "FULL") return "FULL";
  if (mode === "ADVANCE") return "ADVANCE";
  return requested === "ADVANCE" ? "ADVANCE" : "FULL";
}

/** The advance on a total: its share rounded up to the rupee, never more than the total. */
export function advanceOf(totalPaise: number, advanceBps: number): number {
  const share = Math.ceil((totalPaise * advanceBps) / 10_000 / 100) * 100;
  return Math.min(totalPaise, Math.max(100, share));
}

/** What the guest pays online when booking. */
export const payNowOf = (plan: PayPlan, totalPaise: number, advanceBps: number): number => (plan === "ADVANCE" ? advanceOf(totalPaise, advanceBps) : totalPaise);
