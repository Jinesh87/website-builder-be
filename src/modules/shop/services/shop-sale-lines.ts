import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { priceOrderLine } from "../utils/shop-order-pricing.js";
import { getReservedQty } from "../utils/shop-stock-hold.js";

export type SaleLineInput = {
  variantId: string;
  quantity: number;
  /** Accounts invoices: a price agreed with the customer instead of the item's own (same GST basis as the item). */
  pricePaise?: number | null;
};

export type SaleLine = {
  productId: string;
  variantId: string;
  productName: string;
  variantName: string;
  isService: boolean;
  quantity: number;
  onHand: number;
  /** Base (cost) price per unit, snapshotted onto the order item. */
  unitCostPaise: number | null;
  pricing: ReturnType<typeof priceOrderLine>;
};

/**
 * Prices the lines of a sale rung up by the owner (POS till, Accounts invoice) and checks stock, less
 * units held by online checkouts. Repeated variants are merged. Services need `allowServices` and have no stock.
 * A quotation sells nothing yet, so it turns `checkStock` off.
 */
export async function priceSaleLines(
  websiteId: string,
  items: SaleLineInput[],
  { allowServices = false, checkStock = true }: { allowServices?: boolean; checkStock?: boolean } = {},
): Promise<SaleLine[]> {
  const wanted = new Map<string, { quantity: number; pricePaise: number | null }>();
  for (const item of items) {
    const row = wanted.get(item.variantId);
    if (row) row.quantity += item.quantity;
    else wanted.set(item.variantId, { quantity: item.quantity, pricePaise: item.pricePaise ?? null });
  }

  const variants = await prisma.productVariant.findMany({
    where: { id: { in: [...wanted.keys()] }, product: { websiteId, ...(allowServices ? {} : { isService: false }) } },
    include: {
      product: {
        select: {
          id: true,
          name: true,
          isService: true,
          gstPercent: true,
          priceIncludesGst: true,
          website: { select: { shopGstPercent: true, shopPriceIncludesGst: true } },
        },
      },
    },
  });
  if (variants.length !== wanted.size) {
    throw new AppError(400, "An item is no longer for sale. Refresh and add it again.", "VARIANT_NOT_FOUND");
  }

  const lines: SaleLine[] = [];
  for (const variant of variants) {
    const { quantity, pricePaise } = wanted.get(variant.id)!;
    if (checkStock && !variant.product.isService) {
      const available = variant.quantity - (await getReservedQty(websiteId, variant.id));
      if (quantity > available) {
        const label = `${variant.product.name} (${variant.name})`;
        throw new AppError(
          400,
          available > 0 ? `Only ${available} of ${label} available.` : `${label} is out of stock.`,
          "INSUFFICIENT_STOCK",
        );
      }
    }
    lines.push({
      productId: variant.product.id,
      variantId: variant.id,
      productName: variant.product.name,
      variantName: variant.name,
      isService: variant.product.isService,
      quantity,
      onHand: variant.quantity,
      unitCostPaise: variant.costPaise,
      pricing: priceOrderLine(variant.product, variant.product.website, pricePaise ?? variant.pricePaise, quantity),
    });
  }
  return lines;
}

/** What turning a line into an order item needs. Accounts lines typed on the bill have no product or variant. */
export type OrderableLine = Omit<SaleLine, "productId" | "variantId" | "isService" | "onHand"> & {
  productId: string | null;
  variantId: string | null;
};

/** The lines as order items to create. */
export function saleOrderItems(lines: OrderableLine[]) {
  return lines.map((line) => ({
    productId: line.productId,
    variantId: line.variantId,
    productName: line.productName,
    variantName: line.variantName,
    unitPricePaise: line.pricing.unitPayable,
    quantity: line.quantity,
    lineTotalPaise: line.pricing.lineTotal,
    gstPercent: line.pricing.gst.gstPercent,
    priceIncludesGst: line.pricing.gst.priceIncludesGst,
    taxablePaise: line.pricing.taxablePaise,
    gstPaise: line.pricing.gstPaise,
    unitCostPaise: line.unitCostPaise,
  })) satisfies Prisma.ShopOrderItemUncheckedCreateWithoutOrderInput[];
}

export type SaleDiscount = { type: "amount" | "percent"; value: number } | null | undefined;

/** A sale's discount in whole paise, never more than its total. */
export function saleDiscount(discount: SaleDiscount, listAmountPaise: number): number {
  if (!discount || discount.value <= 0) return 0;
  const amount =
    discount.type === "percent" ? Math.round((listAmountPaise * Math.min(100, discount.value)) / 100) : Math.round(discount.value);
  if (amount > listAmountPaise) {
    throw new AppError(400, "The discount is more than the total.", "DISCOUNT_TOO_HIGH");
  }
  return amount;
}
