import { AppError } from "../../../common/errors/AppError.js";
import { shopToday } from "./shop-day.js";

/** One daily delivery time the shop owner offers, e.g. { time: "13:00" }. */
export type DeliverySlotSetting = { time: string; label?: string; enabled?: boolean };

/** Stored in `websites.shopDeliverySlots`. */
export type DeliverySlotsConfig = {
  enabled: boolean;
  /** How many days, starting today, shoppers can book. */
  daysAhead: number;
  /** A slot closes this many minutes before it starts. */
  cutoffMinutes: number;
  /** Products with daily stock per slot (Inventory) sell from that stock; it refills every day. */
  dailyStock?: boolean;
  slots: DeliverySlotSetting[];
};

/** A bookable (or closed) slot on a given day. */
export type DeliverySlotOption = {
  date: string;
  time: string;
  /** Slot start as an ISO timestamp. */
  start: string;
  dayLabel: string;
  timeLabel: string;
  /** e.g. "Today, 1:00 PM". */
  label: string;
  /** Same slot with its calendar date, e.g. "Tue 1 Dec, 1:00 PM" — what orders keep. */
  orderLabel: string;
  available: boolean;
};

export const DELIVERY_SLOT_LIMITS = { maxSlots: 12, maxDaysAhead: 7, maxCutoffMinutes: 24 * 60 } as const;

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
const IST_OFFSET = "+05:30";
const DAY_MS = 24 * 60 * 60 * 1000;

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  const number = typeof value === "number" && Number.isFinite(value) ? Math.round(value) : fallback;
  return Math.min(max, Math.max(min, number));
}

/** Reads the stored setting; null when slots are off or none are set up. */
export function parseDeliverySlots(value: unknown): DeliverySlotsConfig | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const row = value as Record<string, unknown>;
  if (row.enabled !== true || !Array.isArray(row.slots)) return null;
  const seen = new Set<string>();
  const slots = row.slots
    .filter((slot): slot is Record<string, unknown> => Boolean(slot) && typeof slot === "object")
    .map((slot) => ({
      time: typeof slot.time === "string" ? slot.time.trim() : "",
      label: typeof slot.label === "string" && slot.label.trim() ? slot.label.trim().slice(0, 40) : undefined,
      enabled: slot.enabled !== false,
    }))
    .filter((slot) => TIME_PATTERN.test(slot.time) && !seen.has(slot.time) && seen.add(slot.time))
    .sort((a, b) => a.time.localeCompare(b.time))
    .slice(0, DELIVERY_SLOT_LIMITS.maxSlots);
  if (slots.length === 0) return null;
  return {
    enabled: true,
    daysAhead: clampInt(row.daysAhead, 1, DELIVERY_SLOT_LIMITS.maxDaysAhead, 2),
    cutoffMinutes: clampInt(row.cutoffMinutes, 0, DELIVERY_SLOT_LIMITS.maxCutoffMinutes, 120),
    dailyStock: row.dailyStock === true,
    slots,
  };
}

function addDays(date: string, days: number): string {
  const start = new Date(`${date}T12:00:00${IST_OFFSET}`);
  return shopToday(new Date(start.getTime() + days * DAY_MS));
}

function timeLabel(time: string): string {
  const [hours, minutes] = time.split(":").map(Number) as [number, number];
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

function calendarLabel(date: string): string {
  const parts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "numeric",
    month: "short",
  }).formatToParts(new Date(`${date}T12:00:00${IST_OFFSET}`));
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${part("weekday")} ${part("day")} ${part("month")}`;
}

function dayLabel(date: string, today: string): string {
  if (date === today) return "Today";
  if (date === addDays(today, 1)) return "Tomorrow";
  return calendarLabel(date);
}

/** Every slot from today for `daysAhead` days, with closed ones marked unavailable. */
export function listDeliverySlots(config: DeliverySlotsConfig, now = new Date()): DeliverySlotOption[] {
  const today = shopToday(now);
  const options: DeliverySlotOption[] = [];
  for (let offset = 0; offset < config.daysAhead; offset += 1) {
    const date = addDays(today, offset);
    for (const slot of config.slots) {
      const start = new Date(`${date}T${slot.time}:00${IST_OFFSET}`);
      const day = dayLabel(date, today);
      const time = slot.label ?? timeLabel(slot.time);
      options.push({
        date,
        time: slot.time,
        start: start.toISOString(),
        dayLabel: day,
        timeLabel: time,
        label: `${day}, ${time}`,
        orderLabel: `${calendarLabel(date)}, ${time}`,
        available: slot.enabled !== false && start.getTime() - config.cutoffMinutes * 60_000 > now.getTime(),
      });
    }
  }
  return options;
}

/** The slot a shopper picked, checked against the current setup. Throws when it is missing or closed. */
export function resolveDeliverySlot(
  config: DeliverySlotsConfig,
  pick: { date?: string; time?: string } | null | undefined,
  now = new Date(),
): DeliverySlotOption {
  if (!pick?.date || !pick.time) {
    throw new AppError(400, "Choose a delivery time.", "DELIVERY_SLOT_REQUIRED");
  }
  const option = listDeliverySlots(config, now).find((slot) => slot.date === pick.date && slot.time === pick.time);
  if (!option || !option.available) {
    throw new AppError(400, "That delivery time is no longer available. Choose another one.", "DELIVERY_SLOT_UNAVAILABLE");
  }
  return option;
}
