/**
 * Distance delivery: how far an address is from the shop and what that distance costs. Pure, no database.
 * The storefront copy of this logic is in frontend/src/site-kit/shop-delivery-script.ts.
 */

export type GeoPoint = { lat: number; lng: number };

/** One price band: up to this many km (road), this charge (GST included). */
export type DistanceBand = { uptoKm: number; feePaise: number };

/**
 * bands: the first band the distance fits in; beyond the last band there is no delivery.
 * perKm: basePaise covers the first baseKm, then perKmPaise for every started km after that.
 */
export type DistancePricing =
  | { kind: "bands"; bands: DistanceBand[] }
  | { kind: "perKm"; baseKm: number; basePaise: number; perKmPaise: number };

export const DEFAULT_ROAD_FACTOR = 1.3;

/** A usable map point inside India (roughly), or null. */
export function geoPoint(lat: unknown, lng: unknown): GeoPoint | null {
  const la = typeof lat === "number" ? lat : Number.NaN;
  const ln = typeof lng === "number" ? lng : Number.NaN;
  if (!Number.isFinite(la) || !Number.isFinite(ln)) return null;
  if (la < 6 || la > 37.5 || ln < 68 || ln > 97.5) return null;
  return { lat: la, lng: ln };
}

/** Straight-line distance in km. */
export function straightKm(a: GeoPoint, b: GeoPoint): number {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Estimated road distance in km, to one decimal: straight line × road factor. */
export function roadKm(a: GeoPoint, b: GeoPoint, roadFactor: number): number {
  const factor = Number.isFinite(roadFactor) && roadFactor >= 1 ? roadFactor : DEFAULT_ROAD_FACTOR;
  return Math.round(straightKm(a, b) * factor * 10) / 10;
}

/** The charge for a road distance, or null when the pricing doesn't reach that far. */
export function distanceFeePaise(pricing: DistancePricing, km: number): number | null {
  if (pricing.kind === "bands") {
    const bands = [...pricing.bands].sort((x, y) => x.uptoKm - y.uptoKm);
    const band = bands.find((entry) => km <= entry.uptoKm);
    return band ? Math.max(0, Math.round(band.feePaise)) : null;
  }
  const extraKm = Math.max(0, Math.ceil(km - pricing.baseKm - 1e-9));
  return Math.max(0, Math.round(pricing.basePaise + extraKm * pricing.perKmPaise));
}

/** Read stored pricing (JSON), skipping anything malformed. */
export function readDistancePricing(value: unknown): DistancePricing | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const row = value as Record<string, unknown>;
  const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : null);
  if (row.kind === "bands" && Array.isArray(row.bands)) {
    const bands = row.bands.flatMap((entry) => {
      const band = entry as Record<string, unknown>;
      const uptoKm = num(band?.uptoKm);
      const feePaise = num(band?.feePaise);
      return uptoKm != null && uptoKm > 0 && feePaise != null ? [{ uptoKm, feePaise: Math.round(feePaise) }] : [];
    });
    return bands.length ? { kind: "bands", bands: bands.sort((x, y) => x.uptoKm - y.uptoKm) } : null;
  }
  if (row.kind === "perKm") {
    const baseKm = num(row.baseKm);
    const basePaise = num(row.basePaise);
    const perKmPaise = num(row.perKmPaise);
    if (baseKm == null || basePaise == null || perKmPaise == null) return null;
    return { kind: "perKm", baseKm, basePaise: Math.round(basePaise), perKmPaise: Math.round(perKmPaise) };
  }
  return null;
}
