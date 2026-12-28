/**
 * The revision after a job's existing ones: R03 after R01 and R02, keeping their prefix and zero padding. Uploads from
 * SketchUp use it, so a new upload is always a new revision and labels printed for an old one keep working.
 */
export function nextRevision(existing: string[]): string {
  const taken = new Set(existing.map((revision) => revision.toLowerCase()));
  let best: { prefix: string; number: number; width: number } | null = null;
  for (const revision of existing) {
    const match = /^(.*?)(\d+)$/.exec(revision);
    if (match && (!best || Number(match[2]) > best.number)) best = { prefix: match[1]!, number: Number(match[2]), width: match[2]!.length };
  }
  const next = best ?? { prefix: "R", number: existing.length, width: 2 };
  let number = next.number;
  let revision: string;
  do {
    number += 1;
    revision = `${next.prefix}${String(number).padStart(next.width, "0")}`;
  } while (taken.has(revision.toLowerCase()));
  return revision;
}
