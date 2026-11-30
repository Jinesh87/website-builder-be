import type { Prisma } from "../../../generated/prisma/client.js";

/** One area in the site's "Deliver to" picker; pincode is the 6-digit PIN, when given. */
export type ShopDeliveryArea = { name: string; pincode?: string };

/** Stored delivery areas (websites.shopDeliveryAreas), skipping bad rows. */
export function readDeliveryAreas(value: Prisma.JsonValue | null | undefined): ShopDeliveryArea[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return [];
    const row = entry as Record<string, unknown>;
    const name = typeof row.name === "string" ? row.name.trim() : "";
    if (!name) return [];
    const pincode = typeof row.pincode === "string" && /^\d{6}$/.test(row.pincode.trim()) ? row.pincode.trim() : "";
    return [{ name, ...(pincode ? { pincode } : {}) }];
  });
}
