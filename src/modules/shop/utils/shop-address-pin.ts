import { geoPoint } from "./shop-delivery-distance.js";

/** The map pin to save on an address: left out = keep what's there; null or outside India = clear it. */
export function addressPinData(input: { lat?: number | null; lng?: number | null }): { lat?: number | null; lng?: number | null } {
  if (input.lat === undefined && input.lng === undefined) return {};
  const point = geoPoint(input.lat, input.lng);
  return { lat: point?.lat ?? null, lng: point?.lng ?? null };
}
