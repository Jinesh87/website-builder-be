import type { DeliverySlotsConfig } from "./shop-delivery-slots.js";

/**
 * Daily stock per delivery slot, stored on a product as `{ "13:00": 20, "19:00": 15 }`: the product sells
 * up to that many units for each slot, every day. Or "whole day" stock, `{ "day": 8 }`: one number for the
 * day that every slot sells from (5 sold for 8 AM leaves 3 for the later slots that day).
 * Nothing is reset by a job: what is left is the daily number minus the units already in confirmed orders
 * (for that exact slot, or for that whole day), so each new day starts full.
 */
export type SlotStock = Record<string, number>;

export const SLOT_STOCK_MAX = 9999;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
/** Key of the whole-day number. When it is set, per-slot numbers are ignored. */
export const WHOLE_DAY = "day";

/** Reads a stored / submitted value; null when nothing usable is set. */
export function parseSlotStock(value: unknown): SlotStock | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const out: SlotStock = {};
  for (const [time, raw] of Object.entries(value as Record<string, unknown>)) {
    if (time !== WHOLE_DAY && !TIME_PATTERN.test(time)) continue;
    const units = typeof raw === "number" && Number.isFinite(raw) ? Math.floor(raw) : NaN;
    if (Number.isNaN(units)) continue;
    out[time] = Math.max(0, Math.min(SLOT_STOCK_MAX, units));
  }
  if (out[WHOLE_DAY] !== undefined) return { [WHOLE_DAY]: out[WHOLE_DAY] };
  return Object.keys(out).length > 0 ? out : null;
}

/** True when this product sells from daily slot stock (the shop turned it on and the product has numbers). */
export function usesSlotStock(config: DeliverySlotsConfig | null, slotStock: unknown): boolean {
  return Boolean(config?.dailyStock) && parseSlotStock(slotStock) !== null;
}

/** Units the product sells per day for a slot time; a slot left blank sells none. Whole day: the day's number. */
export function dailyUnitsFor(slotStock: unknown, time: string): number {
  const stock = parseSlotStock(slotStock);
  return stock?.[WHOLE_DAY] ?? stock?.[time] ?? 0;
}

/** The whole-day number, or null when the product has per-slot numbers (or none). */
export function wholeDayUnits(slotStock: unknown): number | null {
  return parseSlotStock(slotStock)?.[WHOLE_DAY] ?? null;
}

/** "13:00" for a slot start, in Indian time. */
export function slotTimeOf(start: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(start);
}

/** "2026-12-01" for a moment, in Indian time. */
export function istDateOf(moment: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(moment);
}
