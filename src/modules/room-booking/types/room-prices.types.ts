/** Prices for dates and seasons, offers (discounts) and extra charges, and the full price of a stay built from them. */
import type { BookingLineInput, Occupancy } from "./room-booking.types.js";

export const EXTRA_UNITS = ["BOOKING", "NIGHT", "ROOM_NIGHT", "GUEST_NIGHT", "CHILD_NIGHT"] as const;
export type ExtraUnit = (typeof EXTRA_UNITS)[number];
export const PROMOTION_KINDS = ["PERCENT", "FLAT"] as const;
export type PromotionKind = (typeof PROMOTION_KINDS)[number];

/** A price for some nights. `to` is the last night (inclusive) as the hotel sees it. */
export type RoomRateInput = {
  name: string;
  roomTypeIds: string[];
  from: string;
  to: string;
  /** 0 = Sunday … 6 = Saturday; empty = every day. */
  weekdays: number[];
  singlePaise: number;
  doublePaise: number;
  active: boolean;
};
export type RoomRateView = RoomRateInput & { id: string };

export type PromotionInput = {
  name: string;
  /** Empty = applied by itself. */
  code: string | null;
  kind: PromotionKind;
  /** PERCENT: basis points (1000 = 10%). FLAT: paise off. */
  value: number;
  minNights: number;
  roomTypeIds: string[];
  stayFrom: string | null;
  stayTo: string | null;
  maxUses: number | null;
  active: boolean;
};
export type PromotionView = PromotionInput & { id: string; used: number };

export type RoomExtraInput = { name: string; description: string | null; pricePaise: number; per: ExtraUnit; optional: boolean; active: boolean };
export type RoomExtraView = RoomExtraInput & { id: string; sortOrder: number };

/** Nights in a row at one price. */
export type NightRate = { ratePaise: number; nights: number };

/** What a stay costs, line by line. */
export type StayQuote = {
  nights: number;
  lines: (BookingLineInput & { roomName: string; ratePaise: number; amountPaise: number; nightRates: NightRate[] })[];
  extras: { extraId: string; name: string; per: ExtraUnit; pricePaise: number; units: number; amountPaise: number; optional: boolean }[];
  roomsPaise: number;
  extrasPaise: number;
  promotion: { id: string; name: string; code: string | null } | null;
  discountPaise: number;
  taxBps: number;
  taxPaise: number;
  totalPaise: number;
  /** About the code the guest typed: why it didn't apply, or that a better offer did. */
  codeMessage: string | null;
};

/** What the quote needs to know about the stay. */
export type QuoteInput = {
  checkIn: Date;
  nights: number;
  adults: number;
  children: number;
  lines: (BookingLineInput & { roomName: string; singlePaise: number; doublePaise: number })[];
  /** Optional extras the guest ticked. */
  extraIds: string[];
  code: string | null;
  taxBps: number;
};

/** The hotel's pricing rules, loaded once per quote. */
export type PricingRules = {
  rates: { id: string; roomTypeIds: string[]; startDate: Date; endDate: Date; weekdays: number[]; singlePaise: number; doublePaise: number; createdAt: Date }[];
  promotions: {
    id: string;
    name: string;
    code: string | null;
    kind: string;
    value: number;
    minNights: number;
    roomTypeIds: string[];
    stayFrom: Date | null;
    stayTo: Date | null;
    maxUses: number | null;
    used: number;
  }[];
  extras: { id: string; name: string; pricePaise: number; per: string; optional: boolean }[];
};

export type OccupancyRates = Record<Occupancy, number>;
