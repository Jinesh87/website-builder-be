/**
 * Turns "these days, between these times, this long each" into appointment slots. Pure maths in Indian
 * time (no DST, fixed +05:30), so the same plan always gives the same slots whatever the server's zone.
 */

const IST_OFFSET = "+05:30";
const DAY_MS = 24 * 60 * 60 * 1000;

/** Longest date range one plan may cover. */
export const MAX_PLAN_DAYS = 92;
/** Most slots one plan may create. */
export const MAX_PLAN_SLOTS = 1000;

export type SlotPlan = {
  /** First and last day, YYYY-MM-DD, inclusive. */
  from: string;
  to: string;
  /** Days of the week to include: 0 = Sunday … 6 = Saturday. */
  weekdays: number[];
  /** Daily window, HH:MM (24-hour). Slots must end by endTime. */
  startTime: string;
  endTime: string;
  /** Length of each slot in minutes. */
  lengthMinutes: number;
  /** Break after each slot in minutes. */
  gapMinutes: number;
};

export type PlannedSlot = { startsAt: Date; endsAt: Date };

export class SlotPlanError extends Error {}

function minutesOf(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function dayStart(date: string): Date {
  const start = new Date(`${date}T00:00:00${IST_OFFSET}`);
  if (Number.isNaN(start.getTime())) throw new SlotPlanError(`${date} isn't a valid date.`);
  return start;
}

/** Day of the week of a YYYY-MM-DD calendar date (0 = Sunday). */
function weekdayOf(date: string): number {
  return new Date(`${date}T00:00:00Z`).getUTCDay();
}

/** Every slot the plan describes, in time order. Throws SlotPlanError when the plan can't work. */
export function planSlots(plan: SlotPlan): PlannedSlot[] {
  const first = dayStart(plan.from);
  const last = dayStart(plan.to);
  if (last < first) throw new SlotPlanError("The last day must be on or after the first day.");
  const days = Math.round((last.getTime() - first.getTime()) / DAY_MS) + 1;
  if (days > MAX_PLAN_DAYS) throw new SlotPlanError(`Pick up to ${MAX_PLAN_DAYS} days at a time.`);

  const open = minutesOf(plan.startTime);
  const close = minutesOf(plan.endTime);
  if (close <= open) throw new SlotPlanError("The end time must be after the start time.");
  if (plan.lengthMinutes > close - open) throw new SlotPlanError("The slot length is longer than the time between start and end.");

  const weekdays = new Set(plan.weekdays);
  const step = plan.lengthMinutes + plan.gapMinutes;
  const slots: PlannedSlot[] = [];
  for (let i = 0; i < days; i += 1) {
    const day = new Date(first.getTime() + i * DAY_MS);
    const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(day);
    if (!weekdays.has(weekdayOf(date))) continue;
    for (let start = open; start + plan.lengthMinutes <= close; start += step) {
      slots.push({
        startsAt: new Date(day.getTime() + start * 60_000),
        endsAt: new Date(day.getTime() + (start + plan.lengthMinutes) * 60_000),
      });
      if (slots.length > MAX_PLAN_SLOTS) {
        throw new SlotPlanError(`That makes more than ${MAX_PLAN_SLOTS} slots. Pick fewer days or longer slots.`);
      }
    }
  }
  return slots;
}

/** True when [a.startsAt, a.endsAt) and [b.startsAt, b.endsAt) share any time. */
export function overlaps(a: PlannedSlot, b: PlannedSlot): boolean {
  return a.startsAt < b.endsAt && b.startsAt < a.endsAt;
}
