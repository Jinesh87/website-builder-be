/**
 * Birth-star (nakshatra) days for monthly poojas. The Moon's sidereal longitude (Meeus, truncated series;
 * Lahiri ayanamsa) at 6:15 am India time decides the day's star, the way Kerala temple calendars read it.
 * Good to a few hours, so a star that changes near sunrise can land a day off; the temple can change the date.
 */
export const STARS = [
  "Ashwathi", "Bharani", "Karthika", "Rohini", "Makayiram", "Thiruvathira", "Punartham", "Pooyam", "Ayilyam",
  "Makam", "Pooram", "Uthram", "Atham", "Chithira", "Chothi", "Vishakham", "Anizham", "Thrikketta", "Moolam",
  "Pooradam", "Uthradam", "Thiruvonam", "Avittam", "Chathayam", "Pooruruttathi", "Uthrattathi", "Revathi",
] as const;

const RAD = Math.PI / 180;
const DAY_MS = 86_400_000;
/** 6:15 am IST is 00:45 UTC. */
const SUNRISE_UTC_MS = 45 * 60_000;
/** The same star comes back every ~27.3 days; the next month's day is looked for from 20 days on. */
const MIN_GAP_DAYS = 20;

const TERMS: Array<[number, number, number, number, number]> = [
  // [coefficient, D, M, M', F]
  [6.288774, 0, 0, 1, 0], [1.274027, 2, 0, -1, 0], [0.658314, 2, 0, 0, 0], [0.213618, 0, 0, 2, 0],
  [-0.185116, 0, 1, 0, 0], [-0.114332, 0, 0, 0, 2], [0.058793, 2, 0, -2, 0], [0.057066, 2, -1, -1, 0],
  [0.053322, 2, 0, 1, 0], [0.045758, 2, -1, 0, 0], [-0.040923, 0, 1, -1, 0], [-0.03472, 1, 0, 0, 0],
  [-0.030383, 0, 1, 1, 0], [0.015327, 2, 0, 0, -2], [-0.012528, 0, 0, 1, 2], [0.01098, 0, 0, 1, -2],
  [0.010675, 4, 0, -1, 0], [0.010034, 0, 0, 3, 0], [0.008548, 4, 0, -2, 0],
];

function siderealMoon(at: Date): number {
  const days = at.getTime() / DAY_MS + 2440587.5 - 2451545;
  const t = days / 36525;
  const lp = 218.3164477 + 481267.88123421 * t;
  const d = 297.8501921 + 445267.1114034 * t;
  const m = 357.5291092 + 35999.0502909 * t;
  const mp = 134.9633964 + 477198.8675055 * t;
  const f = 93.272095 + 483202.0175233 * t;
  let lon = lp;
  for (const [c, kd, km, kmp, kf] of TERMS) lon += c * Math.sin((kd * d + km * m + kmp * mp + kf * f) * RAD);
  const ayanamsa = 23.85306 + (days / 365.25) * (50.2788 / 3600);
  return (((lon - ayanamsa) % 360) + 360) % 360;
}

const dayMs = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const isoOf = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** The star of an India-time calendar day (YYYY-MM-DD), as an index into STARS. */
export function starOfDay(iso: string): number {
  return Math.floor(siderealMoon(new Date(dayMs(iso) + SUNRISE_UTC_MS)) / (360 / 27));
}

export function starIndex(name: string): number {
  return STARS.findIndex((star) => star.toLowerCase() === name.trim().toLowerCase());
}

/** The first day on or after `fromIso` with this star. */
export function nextStarDay(star: number, fromIso: string): string {
  const start = dayMs(fromIso);
  for (let i = 0; i < 40; i += 1) {
    const iso = isoOf(start + i * DAY_MS);
    if (starOfDay(iso) === star) return iso;
  }
  return fromIso;
}

/**
 * The days of a yearly booking: the booked day, then each year the star's day nearest the same date (the
 * same date when the choice isn't a star).
 */
export function yearlyDates(starName: string, firstIso: string, years: number): string[] {
  const star = starIndex(starName);
  const dates = [firstIso];
  for (let k = 1; k < years; k += 1) {
    const d = new Date(dayMs(firstIso));
    d.setUTCFullYear(d.getUTCFullYear() + k);
    const anniversary = d.getTime();
    if (star < 0) {
      dates.push(isoOf(anniversary));
      continue;
    }
    let best = isoOf(anniversary);
    for (let off = 0; off <= 14; off += 1) {
      const near = [anniversary - off * DAY_MS, anniversary + off * DAY_MS].map(isoOf).find((iso) => starOfDay(iso) === star);
      if (near) {
        best = near;
        break;
      }
    }
    dates.push(best);
  }
  return dates;
}

/**
 * The pooja days of a monthly booking: the booked day first, then each next day of the star (about every 27
 * days). A choice that isn't a star (unknown name) repeats on the same date each month.
 */
export function monthlyDates(starName: string, firstIso: string, months: number): string[] {
  const star = starIndex(starName);
  const dates = [firstIso];
  for (let k = 1; k < months; k += 1) {
    const prev = dates[k - 1];
    if (star < 0) {
      const d = new Date(dayMs(firstIso));
      d.setUTCMonth(d.getUTCMonth() + k);
      dates.push(isoOf(d.getTime()));
    } else {
      dates.push(nextStarDay(star, isoOf(dayMs(prev) + MIN_GAP_DAYS * DAY_MS)));
    }
  }
  return dates;
}
