/**
 * A discount on a whole Accounts invoice or quotation is spread over its lines when it is saved, so each line's
 * taxable value and GST are what is really charged. Printed and on screen, though, a line should show its real
 * price: these give that line as it was before the discount, so the discount can be shown as its own row.
 */
export type DiscountedLine = {
  quantity: number;
  /** Price of one unit, GST included, before the discount. */
  unitPricePaise: number;
  /** Line total after its share of the discount. */
  lineTotalPaise: number;
  gstPercent: number;
  taxablePaise: number;
  gstPaise: number;
};

export type LineAmounts = { taxablePaise: number; gstPaise: number; totalPaise: number };

/** The line before the discount. A line that had no share of a discount comes back exactly as saved. */
export function lineBeforeDiscount(line: DiscountedLine): LineAmounts {
  const totalPaise = line.unitPricePaise * line.quantity;
  if (totalPaise === line.lineTotalPaise) {
    return { taxablePaise: line.taxablePaise, gstPaise: line.gstPaise, totalPaise };
  }
  const taxablePaise = Math.round((totalPaise * 100) / (100 + line.gstPercent));
  return { taxablePaise, gstPaise: totalPaise - taxablePaise, totalPaise };
}
