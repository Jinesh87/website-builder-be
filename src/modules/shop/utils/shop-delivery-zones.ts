/**
 * Delivery zones: which zone an address falls in, by PIN code or state. Pure, no database.
 * The storefront copy of this logic is in frontend/src/site-kit/shop-delivery-script.ts.
 */

/** One delivery zone as checkout needs it. */
export type ShopDeliveryZoneRule = {
  name: string;
  /** Exact 6-digit PIN codes. */
  pincodes: string[];
  /** PIN code beginnings (1–5 digits). */
  pincodePrefixes: string[];
  states: string[];
  /** Charge here, GST included. 0 = free delivery in this zone. */
  feePaise: number;
  /** Free here from this goods total. Null = the shop's free-delivery amount. */
  freeAbovePaise: number | null;
};

/** The parts of an address zones look at. */
export type DeliveryAddress = { postalCode?: string | null; state?: string | null };

/** Letters only, lower case: "Tamil Nadu", "tamilnadu" and "TAMIL-NADU" all become "tamilnadu". */
export function stateKey(state: string | null | undefined): string {
  const key = String(state ?? "").toLowerCase().replace(/[^a-z]/g, "");
  return STATE_ALIASES[key] ?? key;
}

/** Old or short names people still type, mapped to the current name's key. */
const STATE_ALIASES: Record<string, string> = {
  orissa: "odisha",
  pondicherry: "puducherry",
  pondy: "puducherry",
  uttaranchal: "uttarakhand",
  tn: "tamilnadu",
  kl: "kerala",
  ka: "karnataka",
  ap: "andhrapradesh",
  mh: "maharashtra",
  up: "uttarpradesh",
  wb: "westbengal",
  newdelhi: "delhi",
  nctofdelhi: "delhi",
  nationalcapitalterritoryofdelhi: "delhi",
  jk: "jammuandkashmir",
  jammukashmir: "jammuandkashmir",
  andamannicobar: "andamanandnicobarislands",
  andamanandnicobar: "andamanandnicobarislands",
};

/** The address's PIN code as 6 digits, or "" when it isn't one. */
export function pinOf(postalCode: string | null | undefined): string {
  const digits = String(postalCode ?? "").replace(/\s+/g, "");
  return /^\d{6}$/.test(digits) ? digits : "";
}

/**
 * The zone an address falls in, or null. An exact PIN code wins over a PIN prefix (the longest prefix
 * first), which wins over a state. Among equal matches the zone listed first wins.
 */
export function matchDeliveryZone<Z extends ShopDeliveryZoneRule>(zones: readonly Z[], address: DeliveryAddress | null | undefined): Z | null {
  if (!address) return null;
  const pin = pinOf(address.postalCode);
  const state = stateKey(address.state);
  let best: Z | null = null;
  let bestScore = 0;
  for (const zone of zones) {
    let score = 0;
    if (pin && zone.pincodes.includes(pin)) score = 100;
    else if (pin) {
      for (const prefix of zone.pincodePrefixes) {
        if (prefix && pin.startsWith(prefix)) score = Math.max(score, 10 + prefix.length);
      }
    }
    if (!score && state && zone.states.some((name) => stateKey(name) === state)) score = 1;
    if (score > bestScore) {
      best = zone;
      bestScore = score;
    }
  }
  return best;
}
