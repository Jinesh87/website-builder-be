import type { DeliverySlotsConfig } from "./shop-delivery-slots.js";

/**
 * Daily stock per delivery slot, stored on a product as `{ "13:00": 20, "19:00": 15 }`: the product sells
 * up to that many units for each slot, every day. Nothing is reset by a job: what is left for a slot is the
 * daily number minus the units already in confirmed orders for that exact slot, so each new day starts full.
 */
export type SlotStock = Record<string, number>;

export const SLOT_STOCK_MAX = 9999;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Reads a stored / submitted value; null when nothing usable is set. */
export function parseSlotStock(value: unknown): SlotStock | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const out: SlotStock = {};
  for (const [time, raw] of Object.entries(value as Record<string, unknown>)) {
    if (!TIME_PATTERN.test(time)) continue;
    const units = typeof raw === "number" && Number.isFinite(raw) ? Math.floor(raw) : NaN;
    if (Number.isNaN(units)) continue;
    out[time] = Math.max(0, Math.min(SLOT_STOCK_MAX, units));
  }
  return Object.keys(out).length > 0 ? out : null;
}

/** True when this product sells from daily slot stock (the shop turned it on and the product has numbers). */
export function usesSlotStock(config: DeliverySlotsConfig | null, slotStock: unknown): boolean {
  return Boolean(config?.dailyStock) && parseSlotStock(slotStock) !== null;
}

/** Units the product sells per day for a slot time; a slot left blank sells none. */
export function dailyUnitsFor(slotStock: unknown, time: string): number {
  return parseSlotStock(slotStock)?.[time] ?? 0;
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
