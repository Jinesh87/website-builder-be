/** Money rules for bills made from a project. All amounts in paise. */

export type GstShare = { gstPercent: number; totalPaise: number };
export type ClaimLine = { id: string; description: string; quantity: number; unit: string | null; ratePaise: number; gstPercent: number; invoiced: boolean };

/**
 * Splits a GST-inclusive amount over the GST rates of the agreed work, in proportion to each rate's share,
 * so a 30% bill of a job with 18% and 5% items carries both rates. Rounding goes to the biggest share.
 */
export function splitByGst(amountPaise: number, shares: GstShare[]): GstShare[] {
  const byRate = new Map<number, number>();
  for (const share of shares) byRate.set(share.gstPercent, (byRate.get(share.gstPercent) ?? 0) + share.totalPaise);
  const total = [...byRate.values()].reduce((sum, value) => sum + value, 0);
  if (total <= 0) return [];
  const parts = [...byRate.entries()]
    .filter(([, value]) => value > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([gstPercent, value]) => ({ gstPercent, totalPaise: Math.floor((amountPaise * value) / total) }));
  parts[0].totalPaise += amountPaise - parts.reduce((sum, part) => sum + part.totalPaise, 0);
  return parts.filter((part) => part.totalPaise > 0);
}

export const percentOf = (valuePaise: number, percent: number) => Math.round((valuePaise * percent) / 100);

/** WIP: the stage's share of the price, times the work done, less what was billed for it already. */
export function wipDue(valuePaise: number, stagePercent: number, progressPercent: number, billedPaise: number): number {
  return Math.max(0, percentOf(percentOf(valuePaise, stagePercent), progressPercent) - billedPaise);
}

/** A claim line's amount with its GST. */
export const claimLineTotal = (line: Pick<ClaimLine, "quantity" | "ratePaise" | "gstPercent">) => {
  const taxable = Math.round(line.quantity * line.ratePaise);
  return taxable + Math.round((taxable * line.gstPercent) / 100);
};
