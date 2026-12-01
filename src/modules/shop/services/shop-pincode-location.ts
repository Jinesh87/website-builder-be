import { prisma } from "../../../config/prisma.js";
import type { GeoPoint } from "../utils/shop-delivery-distance.js";
import { geoPoint } from "../utils/shop-delivery-distance.js";
import type { QuoteAddress, ShopDeliveryRule } from "../utils/shop-delivery-pricing.js";
import { pinOf } from "../utils/shop-delivery-zones.js";

export type PincodeLocation = GeoPoint & { pincode: string; district: string; state: string };

const cache = new Map<string, PincodeLocation | null>();
const CACHE_LIMIT = 5000;

/** Where an Indian PIN code is (the centre of its post offices), or null when it isn't in the table. */
export async function locatePincode(postalCode: string | null | undefined): Promise<PincodeLocation | null> {
  const pin = pinOf(postalCode);
  if (!pin) return null;
  if (cache.has(pin)) return cache.get(pin) ?? null;
  const row = await prisma.indiaPincode.findUnique({ where: { pincode: pin } });
  const found = row ? { pincode: row.pincode, lat: row.lat, lng: row.lng, district: row.district, state: row.state } : null;
  if (cache.size >= CACHE_LIMIT) cache.clear();
  cache.set(pin, found);
  return found;
}

/**
 * The address with its location filled in the way the shop's distance rule says: the pin the shopper set
 * ("pin"), or the PIN code's centre ("pincode"). Other modes don't need a location.
 */
export async function withDeliveryLocation<A extends { postalCode?: string | null; state?: string | null; lat?: number | null; lng?: number | null }>(
  rule: ShopDeliveryRule,
  address: A,
): Promise<A & QuoteAddress> {
  if (!rule.enabled || rule.mode !== "distance") return address;
  const location = rule.locationMethod === "pin" ? geoPoint(address.lat, address.lng) : await locatePincode(address.postalCode);
  return { ...address, location: location ? { lat: location.lat, lng: location.lng } : null };
}
