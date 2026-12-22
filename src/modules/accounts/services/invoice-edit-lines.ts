import type { Prisma } from "../../../generated/prisma/client.js";
import type { ShopGstDefaults } from "../../shop/utils/shop-gst.js";
import type { InvoiceDetail } from "../types/accounts.types.js";
import { itemInclude, toItem } from "./accounts-items.service.js";

type LineWithProduct = Prisma.ShopOrderItemGetPayload<{ include: { product: { include: typeof itemInclude } } }>;

/** What the edit form needs to show a saved line: the item it is now, or typed when its item is gone. */
export function editableLine(line: LineWithProduct, shop: ShopGstDefaults): Pick<InvoiceDetail["items"][number], "typed" | "current"> {
  if (!line.product) return { typed: true, current: null };
  // The shop's product form makes variants anew, so fall back to the one with the same name.
  const variant =
    line.product.variants.find((row) => row.id === line.variantId) ??
    line.product.variants.find((row) => row.name.toLowerCase() === line.variantName.toLowerCase());
  return { typed: false, current: variant ? { item: toItem(line.product, shop), variantId: variant.id } : null };
}
