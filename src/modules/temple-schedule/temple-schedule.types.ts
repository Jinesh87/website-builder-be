/** One line of the daily pooja schedule, e.g. { time: "4:30 am", name: "Palli unarthal · temple opens" }. */
export type TempleScheduleRow = { time: string; name: string };

/**
 * A temple website's timings (Temple Connect template), stored on the website and filled into the design's
 * marked spots on the live page: the "Darshan today" hours in the top bar and the daily pooja schedule table.
 */
export type TempleSchedule = {
  /** Top bar, e.g. "5:00 am – 11:00 am · 5:00 pm – 8:00 pm". */
  darshan: string;
  /** Schedule heading, e.g. "Daily pooja schedule". */
  title: string;
  rows: TempleScheduleRow[];
  /** Line under the table, e.g. "Timings change during festivals and eclipses." Empty hides it. */
  note: string;
};

export const TEMPLE_SCHEDULE_MAX_ROWS = 40;

/** Reads a stored value; null when the website has no temple schedule (any non-temple website). */
export function readTempleSchedule(value: unknown): TempleSchedule | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const raw = value as Record<string, unknown>;
  const text = (v: unknown) => (typeof v === "string" ? v : "");
  const rows = Array.isArray(raw.rows) ? raw.rows : [];
  return {
    darshan: text(raw.darshan),
    title: text(raw.title),
    note: text(raw.note),
    rows: rows
      .filter((row): row is Record<string, unknown> => Boolean(row) && typeof row === "object")
      .map((row) => ({ time: text(row.time), name: text(row.name) }))
      .slice(0, TEMPLE_SCHEDULE_MAX_ROWS),
  };
}
