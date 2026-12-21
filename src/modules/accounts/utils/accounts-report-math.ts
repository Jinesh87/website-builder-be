/** Sales, GST and cost of goods for the Accounts report. Pure, so it can be tested without a database. */

export type ReportOrder = {
  totalPaise: number;
  /** Paid with a gift card: part of the sale, though not in totalPaise. */
  giftCardPaise: number;
  deliveryPaise: number;
  deliveryGstPaise: number;
  items: {
    quantity: number;
    lineTotalPaise: number;
    taxablePaise: number;
    gstPaise: number;
    /** Null when no cost price was ever set. */
    unitCostPaise: number | null;
    isService: boolean;
  }[];
};

export type ReportSales = {
  count: number;
  /** Goods, services and delivery, without GST. */
  salesPaise: number;
  gstPaise: number;
  costPaise: number;
  /** Units sold with no cost price, so the profit on them is too high. Services aren't counted. */
  uncostedUnits: number;
};

export const noSales = (): ReportSales => ({ count: 0, salesPaise: 0, gstPaise: 0, costPaise: 0, uncostedUnits: 0 });

/** Adds an order. Coupons and points are shared over its lines, so sales and GST are what was really charged. */
export function addSale(totals: ReportSales, order: ReportOrder): void {
  const listTotal = order.items.reduce((sum, item) => sum + item.lineTotalPaise, 0);
  const goods = order.totalPaise + order.giftCardPaise - order.deliveryPaise;
  const share = listTotal > 0 ? goods / listTotal : 0;
  const gst = Math.round(order.items.reduce((sum, item) => sum + item.gstPaise, 0) * share);
  totals.count += 1;
  totals.gstPaise += gst + order.deliveryGstPaise;
  totals.salesPaise += goods - gst + order.deliveryPaise - order.deliveryGstPaise;
  for (const item of order.items) {
    if (item.unitCostPaise !== null) totals.costPaise += item.unitCostPaise * item.quantity;
    else if (!item.isService) totals.uncostedUnits += item.quantity;
  }
}

export function sumSales(parts: ReportSales[]): ReportSales {
  const total = noSales();
  for (const part of parts) for (const key of Object.keys(total) as (keyof ReportSales)[]) total[key] += part[key];
  return total;
}

/** A purchase less the goods sent back, with the GST in the same proportion. */
export function keptPurchase(purchase: { totalPaise: number; gstPaise: number; returnedPaise: number }): { costPaise: number; gstPaise: number } {
  const kept = purchase.totalPaise - purchase.returnedPaise;
  const gstPaise = purchase.totalPaise > 0 ? Math.round((purchase.gstPaise * kept) / purchase.totalPaise) : 0;
  return { costPaise: kept - gstPaise, gstPaise };
}
