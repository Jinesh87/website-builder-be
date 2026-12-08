/**
 * Buyer's note on a cart line (e.g. a pooja booking: devotee name, birth star, date). Adding the same item again
 * with another note keeps both, so two bookings for different names on one line are not lost.
 */
export const CART_NOTE_MAX = 500;

export function mergeCartNote(current: string | null | undefined, added: string | null | undefined): string | null {
  const next = added?.trim() ?? "";
  const kept = current?.trim() ?? "";
  if (!next) return kept || null;
  if (!kept) return next.slice(0, CART_NOTE_MAX);
  if (kept.split(" | ").includes(next)) return kept;
  return `${kept} | ${next}`.slice(0, CART_NOTE_MAX);
}
