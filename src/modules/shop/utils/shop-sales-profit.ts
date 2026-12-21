import type { SalesChannelTotals } from "../types/shop-sales.types.js";

type OrderValue = { totalPaise: number; giftCardPaise: number };

type CostedOrder = OrderValue & {
  deliveryPaise: number;
  items: {
    quantity: number;
    lineTotalPaise: number;
    taxablePaise: number;
    unitCostPaise: number | null;
    variant: { costPaise: number | null } | null;
  }[];
};

/** What the order was worth. A gift card is a way of paying, not a discount, but totalPaise leaves it out. */
export function orderValuePaise(order: OrderValue): number {
  return order.totalPaise + order.giftCardPaise;
}

/**
 * Adds an order's net sales, cost and profit. An order-level discount is shared across its lines
 * in proportion to their totals. Orders placed before base prices existed use the variant's current one.
 */
export function addProfit(
  totals: Pick<SalesChannelTotals, "netSalesPaise" | "costPaise" | "profitPaise" | "uncostedItems">,
  order: CostedOrder,
): void {
  const listTotal = order.items.reduce((sum, item) => sum + item.lineTotalPaise, 0);
  // Delivery is not a product sale, so only the goods part of the order is shared across the lines.
  const share = listTotal > 0 ? (orderValuePaise(order) - order.deliveryPaise) / listTotal : 0;
  for (const item of order.items) {
    const net = Math.round(item.taxablePaise * share);
    totals.netSalesPaise += net;
    const unitCost = item.unitCostPaise ?? item.variant?.costPaise ?? null;
    if (unitCost === null) {
      totals.uncostedItems += item.quantity;
      continue;
    }
    totals.costPaise += unitCost * item.quantity;
    totals.profitPaise += net - unitCost * item.quantity;
  }
}
