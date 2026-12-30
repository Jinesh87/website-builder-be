/**
 * The price of a stay, as pure rules (the services load the hotel's rates, offers and extras):
 * - each night of each room is priced at the date price covering it (shortest date range wins, newest on a tie),
 *   else the room type's own price;
 * - extras: the ones always added, plus optional ones the guest ticked, each times its unit (nights, guests …);
 * - one offer, the best for the guest, taken off the room charges of the types it covers;
 * - tax on rooms + extras − offer.
 */
import type { NightRate, PricingRules, QuoteInput, StayQuote } from "../types/room-prices.types.js";
import { addDays } from "./room-dates.js";

type Rate = PricingRules["rates"][number];
type Promotion = PricingRules["promotions"][number];

/** The date price for one room type on one night, or null for the type's own price. */
export function rateOn(rates: Rate[], roomTypeId: string, night: Date): Rate | null {
  let best: Rate | null = null;
  const span = (rate: Rate) => rate.endDate.getTime() - rate.startDate.getTime();
  for (const rate of rates) {
    if (rate.roomTypeIds.length && !rate.roomTypeIds.includes(roomTypeId)) continue;
    if (!(rate.startDate <= night && night < rate.endDate)) continue;
    if (rate.weekdays.length && !rate.weekdays.includes(night.getUTCDay())) continue;
    if (!best || span(rate) < span(best) || (span(rate) === span(best) && rate.createdAt > best.createdAt)) best = rate;
  }
  return best;
}

/** Each night's price for one room, grouped into runs of the same price. */
export function nightRatesOf(
  rates: Rate[],
  line: { roomTypeId: string; occupancy: string; singlePaise: number; doublePaise: number },
  checkIn: Date,
  nights: number,
): NightRate[] {
  const runs: NightRate[] = [];
  for (let index = 0; index < nights; index += 1) {
    const rate = rateOn(rates, line.roomTypeId, addDays(checkIn, index));
    const source = rate ?? line;
    const ratePaise = line.occupancy === "DOUBLE" ? source.doublePaise : source.singlePaise;
    const last = runs[runs.length - 1];
    if (last && last.ratePaise === ratePaise) last.nights += 1;
    else runs.push({ ratePaise, nights: 1 });
  }
  return runs;
}

const UNIT_LABEL: Record<string, string> = {
  BOOKING: "per booking",
  NIGHT: "per night",
  ROOM_NIGHT: "per room per night",
  GUEST_NIGHT: "per guest per night",
  CHILD_NIGHT: "per child per night",
};
export const extraUnitLabel = (per: string) => UNIT_LABEL[per] ?? per;

/** What an extra's price is multiplied by for this stay. */
export function unitsOf(per: string, stay: { nights: number; rooms: number; adults: number; children: number }): number {
  if (per === "BOOKING") return 1;
  if (per === "NIGHT") return stay.nights;
  if (per === "ROOM_NIGHT") return stay.rooms * stay.nights;
  if (per === "GUEST_NIGHT") return (stay.adults + stay.children) * stay.nights;
  if (per === "CHILD_NIGHT") return stay.children * stay.nights;
  return 0;
}

/** Why an offer can't be used on this stay, or null when it can. */
export function promotionProblem(promotion: Promotion, stay: { checkIn: Date; nights: number; lines: { roomTypeId: string }[] }): string | null {
  if (promotion.maxUses !== null && promotion.used >= promotion.maxUses) return "This offer has been fully used.";
  if (stay.nights < promotion.minNights) return `This offer needs a stay of at least ${promotion.minNights} nights.`;
  if (promotion.stayFrom && stay.checkIn < promotion.stayFrom) return "This offer isn't for these dates.";
  if (promotion.stayTo && stay.checkIn > promotion.stayTo) return "This offer isn't for these dates.";
  if (promotion.roomTypeIds.length && !stay.lines.some((line) => promotion.roomTypeIds.includes(line.roomTypeId))) return "This offer isn't for the rooms you chose.";
  return null;
}

/** The discount an offer gives on these room charges. */
export function discountOf(promotion: Promotion, lines: { roomTypeId: string; amountPaise: number }[]): number {
  const base = lines.filter((line) => !promotion.roomTypeIds.length || promotion.roomTypeIds.includes(line.roomTypeId)).reduce((sum, line) => sum + line.amountPaise, 0);
  if (base <= 0) return 0;
  const off = promotion.kind === "PERCENT" ? Math.round((base * promotion.value) / 10_000) : promotion.value;
  return Math.max(0, Math.min(off, base));
}

export function quoteStay(rules: PricingRules, input: QuoteInput): StayQuote {
  const lines = input.lines.map((line) => {
    const nightRates = nightRatesOf(rules.rates, line, input.checkIn, input.nights);
    const perRoom = nightRates.reduce((sum, run) => sum + run.ratePaise * run.nights, 0);
    return {
      roomTypeId: line.roomTypeId,
      occupancy: line.occupancy,
      rooms: line.rooms,
      roomName: line.roomName,
      ratePaise: input.nights ? Math.round(perRoom / input.nights) : 0,
      amountPaise: perRoom * line.rooms,
      nightRates,
    };
  });
  const roomsPaise = lines.reduce((sum, line) => sum + line.amountPaise, 0);

  const stayShape = { nights: input.nights, rooms: lines.reduce((sum, line) => sum + line.rooms, 0), adults: input.adults, children: input.children };
  const extras = rules.extras
    .filter((extra) => !extra.optional || input.extraIds.includes(extra.id))
    .map((extra) => {
      const units = unitsOf(extra.per, stayShape);
      return { extraId: extra.id, name: extra.name, per: extra.per as StayQuote["extras"][number]["per"], pricePaise: extra.pricePaise, units, amountPaise: extra.pricePaise * units, optional: extra.optional };
    })
    .filter((extra) => extra.units > 0);
  const extrasPaise = extras.reduce((sum, extra) => sum + extra.amountPaise, 0);

  // The best of the automatic offers and the one whose code was typed.
  const code = input.code?.trim().toUpperCase() || null;
  const stay = { checkIn: input.checkIn, nights: input.nights, lines };
  let best: { promotion: Promotion; discount: number } | null = null;
  let codeMessage: string | null = null;
  const typed = code ? rules.promotions.find((promotion) => promotion.code === code) : undefined;
  if (code && !typed) codeMessage = "This code isn't valid.";
  for (const promotion of rules.promotions) {
    if (promotion.code && promotion.code !== code) continue;
    const problem = promotionProblem(promotion, stay);
    if (problem) {
      if (promotion === typed) codeMessage = problem;
      continue;
    }
    const discount = discountOf(promotion, lines);
    if (discount > 0 && (!best || discount > best.discount || (discount === best.discount && promotion === typed))) best = { promotion, discount };
  }
  if (typed && !codeMessage && best && best.promotion !== typed) codeMessage = `A better offer is already applied: ${best.promotion.name}.`;

  const discountPaise = best?.discount ?? 0;
  const taxPaise = Math.round(((roomsPaise + extrasPaise - discountPaise) * input.taxBps) / 10_000);
  return {
    nights: input.nights,
    lines,
    extras,
    roomsPaise,
    extrasPaise,
    promotion: best ? { id: best.promotion.id, name: best.promotion.name, code: best.promotion.code } : null,
    discountPaise,
    taxBps: input.taxBps,
    taxPaise,
    totalPaise: roomsPaise + extrasPaise - discountPaise + taxPaise,
    codeMessage,
  };
}
