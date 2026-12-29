/** Stay dates are plain "YYYY-MM-DD" days in India time; the database keeps them at UTC midnight. */
const DAY_MS = 24 * 60 * 60 * 1000;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

const indiaDay = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" });

/** Today in India, "YYYY-MM-DD". */
export const todayInIndia = (now = new Date()): string => indiaDay.format(now);

/** "2027-01-14" → that day at UTC midnight. Null for anything that isn't a real date. */
export function dayOf(value: string): Date | null {
  if (!DATE.test(value)) return null;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? null : date;
}

export const dayString = (date: Date): string => date.toISOString().slice(0, 10);

export const addDays = (date: Date, days: number): Date => new Date(date.getTime() + days * DAY_MS);

export const nightsBetween = (checkIn: Date, checkOut: Date): number => Math.round((checkOut.getTime() - checkIn.getTime()) / DAY_MS);

/** "Thu, 14 Jan 2027". */
export function dayLabel(value: Date | string): string {
  const date = typeof value === "string" ? dayOf(value) : value;
  if (!date) return String(value);
  return date.toLocaleDateString("en-IN", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

/** "12:00" → "12:00 pm". */
export function clockLabel(time: string): string {
  const [h, m] = time.split(":").map(Number);
  if (h === undefined || m === undefined || Number.isNaN(h) || Number.isNaN(m)) return time;
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}
