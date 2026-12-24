const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** All days of a festival, earliest first: its date and its other days. */
export function festivalAllDays(f: { date: string; moreDays?: string[] }): string[] {
  return [...new Set([f.date, ...(f.moreDays ?? [])])].sort();
}

/** "24, 25 & 26 Dec 2026" or "30 Dec 2026, 2 & 5 Jan 2027": the days, grouped by month. */
export function festivalDaysLine(days: string[]): string {
  const groups: { key: string; label: string; nums: number[] }[] = [];
  for (const iso of days) {
    const [y, m, n] = iso.split("-").map(Number);
    const key = `${y}-${m}`;
    let g = groups.find((x) => x.key === key);
    if (!g) groups.push((g = { key, label: `${MONTHS[(m ?? 1) - 1]} ${y}`, nums: [] }));
    g.nums.push(n ?? 0);
  }
  const join = (nums: number[]) => (nums.length < 2 ? String(nums[0]) : `${nums.slice(0, -1).join(", ")} & ${nums.at(-1)}`);
  return groups.map((g) => `${join(g.nums)} ${g.label}`).join(", ");
}
