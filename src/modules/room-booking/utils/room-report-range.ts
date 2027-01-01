/** The date range of the Rooms reports: whole days, picked as "YYYY-MM-DD", both ends included. */
import { addDays, dayOf, dayString, nightsBetween, todayInIndia } from "./room-dates.js";

export const MAX_REPORT_DAYS = 366;
/** Up to this many days the trend is drawn per day, up to WEEKLY per week, after that per month. */
export const DAILY_DAYS = 31;
export const WEEKLY_DAYS = 120;

export type ReportGroup = "day" | "week" | "month";
/** `end` is the morning after the last day, so a night or payment is in the range when start <= it < end. */
export type RoomReportRange = { from: string; to: string; start: Date; end: Date; days: number; group: ReportGroup };

/** Missing or bad dates mean the last 30 days; a backwards range is turned round; longer than a year is cut. */
export function roomReportRange(from?: string, to?: string, now = new Date()): RoomReportRange {
  const today = dayOf(todayInIndia(now))!;
  let last = (to && dayOf(to)) || today;
  let first = (from && dayOf(from)) || addDays(last, -29);
  if (first > last) [first, last] = [last, first];
  if (nightsBetween(first, last) >= MAX_REPORT_DAYS) first = addDays(last, -(MAX_REPORT_DAYS - 1));
  const end = addDays(last, 1);
  const days = nightsBetween(first, end);
  const group: ReportGroup = days <= DAILY_DAYS ? "day" : days <= WEEKLY_DAYS ? "week" : "month";
  return { from: dayString(first), to: dayString(last), start: first, end, days, group };
}

/** The bucket a day falls in: the day itself, the Monday of its week, or "YYYY-MM". */
export function bucketOf(day: string, group: ReportGroup): string {
  if (group === "month") return day.slice(0, 7);
  if (group === "day") return day;
  const date = dayOf(day)!;
  return dayString(addDays(date, -((date.getUTCDay() + 6) % 7)));
}

/** Every bucket of the range in order, so quiet days show as 0. */
export function reportBuckets(range: RoomReportRange): string[] {
  const keys: string[] = [];
  for (let index = 0; index < range.days; index += 1) {
    const key = bucketOf(dayString(addDays(range.start, index)), range.group);
    if (keys[keys.length - 1] !== key) keys.push(key);
  }
  return keys;
}

/** Nights of a stay that fall inside the range. */
export function nightsInRange(checkIn: Date, checkOut: Date, range: RoomReportRange): number {
  const from = checkIn > range.start ? checkIn : range.start;
  const to = checkOut < range.end ? checkOut : range.end;
  return Math.max(0, nightsBetween(from, to));
}
