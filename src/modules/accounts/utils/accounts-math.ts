/** Money and numbering rules of the Accounts module. Pure, so they can be tested without a database. */

/** Largest amount a paise column holds, with room to spare: ₹2 crore. */
export const MAX_TOTAL_PAISE = 2_000_000_000;

const pad = (value: number) => String(value).padStart(4, "0");

export const invoiceLabel = (prefix: string, number: number) => `${prefix}${pad(number)}`;
export const purchaseLabel = (number: number) => `PUR-${pad(number)}`;
/** QUO-0001 for the first version, then QUO-0001-R1, QUO-0001-R2… */
export const quotationLabel = (number: number, revision = 0) => `QUO-${pad(number)}${revision > 0 ? `-R${revision}` : ""}`;

/** The shop prints its orders as INV-1001, so an Accounts prefix must never be able to make the same number. */
export function prefixClashesWithShop(prefix: string): boolean {
  return /^INV-\d*$/i.test(prefix);
}

type Amounts = { lineTotalPaise: number; gstPercent: number; taxablePaise: number; gstPaise: number };

/**
 * Takes a discount on the whole invoice off its lines, in proportion to their totals, so each line's taxable
 * value and GST are what is really charged. The shares always add up to exactly the discount.
 */
export function spreadDiscount<T extends Amounts>(lines: T[], discountPaise: number): T[] {
  const total = lines.reduce((sum, line) => sum + line.lineTotalPaise, 0);
  if (discountPaise <= 0 || total <= 0) return lines;
  let seen = 0;
  let given = 0;
  return lines.map((line) => {
    // Cumulative rounding: every share is within a paisa of exact and the last one lands on the discount.
    seen += line.lineTotalPaise;
    const upTo = Math.round((discountPaise * seen) / total);
    const lineTotalPaise = line.lineTotalPaise - (upTo - given);
    given = upTo;
    const taxablePaise = Math.round((lineTotalPaise * 100) / (100 + line.gstPercent));
    return { ...line, lineTotalPaise, taxablePaise, gstPaise: lineTotalPaise - taxablePaise };
  });
}

/** A purchase line: cost is without GST, the tax is added on top. */
export function purchaseLine(quantity: number, unitCostPaise: number, gstPercent: number) {
  const taxablePaise = quantity * unitCostPaise;
  const gstPaise = Math.round((taxablePaise * gstPercent) / 100);
  return { taxablePaise, gstPaise, totalPaise: taxablePaise + gstPaise };
}

/**
 * What sending units back is worth, GST included: the difference between the value returned after and before,
 * so returning a line bit by bit adds up to exactly its total.
 */
export function returnValue(line: { quantity: number; totalPaise: number; alreadyReturned: number }, units: number): number {
  const upTo = (count: number) => Math.round((line.totalPaise * count) / line.quantity);
  return upTo(line.alreadyReturned + units) - upTo(line.alreadyReturned);
}
