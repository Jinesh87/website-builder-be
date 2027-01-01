import type { AssignedRoom, RoomNumberInput, RoomNumberView } from "./room-numbers.types.js";
import type { NightRate, StayQuote } from "./room-prices.types.js";

export const ROOM_KINDS = ["AC", "NON_AC"] as const;
export type RoomKind = (typeof ROOM_KINDS)[number];
export const OCCUPANCIES = ["SINGLE", "DOUBLE"] as const;
export type Occupancy = (typeof OCCUPANCIES)[number];
export const BOOKING_STATUSES = ["PAYMENT_PENDING", "CONFIRMED", "CHECKED_IN", "CHECKED_OUT", "CANCELLED", "EXPIRED"] as const;
/** Bookings that have their rooms and their money: confirmed, guest in, guest gone. */
export const STAYING_STATUSES = ["CONFIRMED", "CHECKED_IN", "CHECKED_OUT"] as const;
export const isStaying = (status: string): boolean => (STAYING_STATUSES as readonly string[]).includes(status);
export const BOOKING_SOURCES = ["WEBSITE", "DESK"] as const;
export type BookingSource = (typeof BOOKING_SOURCES)[number];
export const REFUND_STATUSES = ["PENDING", "PROCESSED", "FAILED"] as const;
export type RoomRefundStatus = (typeof REFUND_STATUSES)[number];
export type RoomBookingStatus = (typeof BOOKING_STATUSES)[number];

/** What guests pay when they book: the whole stay, an advance only, or their choice of the two. */
export const PAYMENT_MODES = ["FULL", "ADVANCE", "CHOICE"] as const;
export type PaymentMode = (typeof PAYMENT_MODES)[number];
export const PAY_PLANS = ["FULL", "ADVANCE"] as const;
export type PayPlan = (typeof PAY_PLANS)[number];
export const PAYMENT_KINDS = ["FULL", "ADVANCE", "BALANCE"] as const;
export type RoomPaymentKind = (typeof PAYMENT_KINDS)[number];
/** ONLINE is Razorpay; the rest are taken at the hotel and recorded by staff. */
export const PAYMENT_METHODS = ["ONLINE", "CASH", "UPI", "CARD", "OTHER"] as const;
export type RoomPaymentMethod = (typeof PAYMENT_METHODS)[number];
export const HOTEL_PAYMENT_METHODS = ["CASH", "UPI", "CARD", "OTHER"] as const;

/** Guests per room for each occupancy. */
export const OCCUPANCY_ADULTS: Record<Occupancy, number> = { SINGLE: 1, DOUBLE: 2 };

export type RoomTypeInput = {
  name: string;
  kind: RoomKind;
  description?: string | null;
  facilities: string[];
  images: string[];
  /** The rooms by number; how many rooms the type has follows from them. */
  rooms: RoomNumberInput[];
  singlePaise: number;
  doublePaise: number;
  maxChildren: number;
  active: boolean;
  sortOrder?: number;
};

export type RoomTypeView = Omit<RoomTypeInput, "rooms"> & { id: string; description: string | null; sortOrder: number; roomCount: number; rooms: RoomNumberView[] };

export type RoomSettingsView = {
  taxBps: number;
  checkInTime: string;
  checkOutTime: string;
  maxNights: number;
  advanceDays: number;
  policy: string | null;
  notifyEmail: string | null;
  paymentMode: PaymentMode;
  advanceBps: number;
  whatsappEnabled: boolean;
};

export type RoomSettingsInput = Partial<RoomSettingsView>;

export type StayQuery = { checkIn: string; checkOut: string; adults: number; children: number };

/** One room type as guests see it for their dates. */
export type RoomOffer = {
  id: string;
  name: string;
  kind: RoomKind;
  description: string | null;
  facilities: string[];
  images: string[];
  singlePaise: number;
  doublePaise: number;
  maxChildren: number;
  /** Rooms free on every night of the stay; null before the guest picks dates. */
  free: number | null;
  /** One room for the whole stay at that occupancy (date prices included); null before dates are picked. */
  stayPaise: { SINGLE: number; DOUBLE: number } | null;
};

/** An extra charge as guests see it. */
export type GuestExtra = { id: string; name: string; description: string | null; pricePaise: number; per: string; optional: boolean };

export type RoomAvailability = {
  checkIn: string | null;
  checkOut: string | null;
  nights: number;
  taxBps: number;
  checkInTime: string;
  checkOutTime: string;
  policy: string | null;
  paymentMode: PaymentMode;
  advanceBps: number;
  rooms: RoomOffer[];
  extras: GuestExtra[];
  /** Some offer needs a code: the booking form shows a code box. */
  hasCodes: boolean;
  /** The hotel sends booking updates on WhatsApp: the form offers a tick box. */
  whatsapp: boolean;
};

export type BookingLineInput = { roomTypeId: string; occupancy: Occupancy; rooms: number };

export type GuestInput = { name: string; phone: string; email: string; address?: string | null; requests?: string | null; whatsappUpdates?: boolean };

/** extraIds: optional extras the guest ticked; code: an offer code they typed. */
export type PriceChoices = { extraIds?: string[]; code?: string | null };
export type StartBookingInput = StayQuery & PriceChoices & { lines: BookingLineInput[]; guest: GuestInput; payPlan?: PayPlan };
export type QuoteRequest = StayQuery & PriceChoices & { lines: BookingLineInput[] };
export type GuestQuote = StayQuote;

export type BookingCheckout = {
  bookingId: string;
  reference: string;
  keyId: string;
  razorpayOrderId: string;
  amountPaise: number;
  currency: string;
  businessName: string;
  holdExpiresAt: string;
  /** Seconds left on the hold: the payment window closes after this. */
  holdSeconds: number;
  prefill: { name: string; email: string; contact?: string };
};

export type PaymentProof = { bookingId: string; razorpayOrderId: string; razorpayPaymentId: string; razorpaySignature: string };

export type RoomPaymentView = {
  id: string;
  kind: RoomPaymentKind;
  method: RoomPaymentMethod;
  amountPaise: number;
  razorpayPaymentId: string | null;
  note: string | null;
  recordedBy: string | null;
  paidAt: string;
};

export type RoomRefundView = {
  id: string;
  /** ONLINE goes back through Razorpay; HOTEL is handed back by staff. */
  method: "ONLINE" | "HOTEL";
  amountPaise: number;
  status: RoomRefundStatus;
  razorpayRefundId: string | null;
  note: string | null;
  recordedBy: string | null;
  createdAt: string;
  processedAt: string | null;
};

export type BookingLineView = {
  roomTypeId: string;
  roomName: string;
  occupancy: Occupancy;
  rooms: number;
  /** Average per room per night; nightRates has each price when they differ. */
  ratePaise: number;
  amountPaise: number;
  nightRates: NightRate[];
};

export type BookingExtraView = { extraId: string | null; name: string; per: string; pricePaise: number; units: number; amountPaise: number };

export type RoomBookingView = {
  id: string;
  reference: string;
  status: RoomBookingStatus;
  source: BookingSource;
  checkIn: string;
  checkOut: string;
  /** Set when the guest left early: the check-out they had booked. */
  originalCheckOut: string | null;
  nights: number;
  adults: number;
  children: number;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  guestAddress: string | null;
  requests: string | null;
  lines: BookingLineView[];
  /** Room numbers given to the booking, and how many of its rooms still have none. */
  assignedRooms: AssignedRoom[];
  roomsToAssign: number;
  roomsPaise: number;
  extras: BookingExtraView[];
  extrasPaise: number;
  discountPaise: number;
  promotionName: string | null;
  promotionCode: string | null;
  taxBps: number;
  taxPaise: number;
  totalPaise: number;
  payPlan: PayPlan;
  payNowPaise: number;
  paidPaise: number;
  balancePaise: number;
  payments: RoomPaymentView[];
  refunds: RoomRefundView[];
  /** Money kept after refunds. */
  netPaidPaise: number;
  /** Paid more than the booking now costs (it got cheaper or was cancelled): can be refunded. */
  extraPaidPaise: number;
  /** PENDING while any refund is on its way, DONE once all went through, null without refunds. */
  refundState: "PENDING" | "DONE" | "FAILED" | null;
  checkedInAt: string | null;
  checkedOutAt: string | null;
  /** The guest's "pay balance" page while money is still due on a confirmed booking. */
  payLink: string | null;
  /** The guest's receipt PDF; null until the booking is confirmed. */
  receiptLink: string | null;
  razorpayPaymentId: string | null;
  paidAt: string | null;
  cancelledAt: string | null;
  cancelReason: string | null;
  refundPaise: number | null;
  staffNote: string | null;
  /** The guest agreed to updates on WhatsApp, and the updates sent so far. */
  whatsappUpdates: boolean;
  whatsappMessages: { id: string; kind: string; status: string; error: string | null; sentAt: string }[];
  createdAt: string;
};

/** What the guest sees after paying. */
export type GuestConfirmation = Pick<
  RoomBookingView,
  "reference" | "status" | "checkIn" | "checkOut" | "nights" | "adults" | "children" | "guestName" | "guestEmail" | "lines" | "assignedRooms" | "roomsPaise" | "extras" | "extrasPaise" | "discountPaise" | "promotionName" | "taxBps" | "taxPaise" | "totalPaise" | "payPlan" | "paidPaise" | "balancePaise" | "payLink" | "receiptLink"
> & { checkInTime: string; checkOutTime: string; message: string };

export type BookingListQuery = {
  search?: string;
  status?: RoomBookingStatus | "ACTIVE" | "BALANCE_DUE" | "REFUND_PENDING";
  /** Front desk views for today: arriving, leaving, or staying tonight. */
  today?: "ARRIVALS" | "DEPARTURES" | "IN_HOUSE";
  /** Bookings with this room type, or that were given this room number. */
  roomTypeId?: string;
  roomId?: string;
  from?: string;
  to?: string;
  page?: number;
};

export type TodayCounts = { date: string; arrivals: number; departures: number; inHouse: number };

/** Refund chosen by staff: online payments go back first, the rest is handed back at the hotel. */
export type RefundInput = { amountPaise: number; note?: string | null };
export type CancelInput = { reason?: string | null; notifyGuest: boolean; refundPaise?: number };

/** How a desk booking is paid. */
export type DeskPayment =
  | { mode: "DESK"; amountPaise: number; method: (typeof HOTEL_PAYMENT_METHODS)[number]; note?: string | null }
  | { mode: "LINK"; plan: PayPlan }
  | { mode: "LATER" };

export type DeskGuestInput = { name: string; phone: string; email?: string | null; address?: string | null; requests?: string | null; whatsappUpdates?: boolean };
export type DeskBookingInput = StayQuery & PriceChoices & { lines: BookingLineInput[]; guest: DeskGuestInput; payment: DeskPayment; notifyGuest?: boolean };

/** Edit: guest details always; dates and rooms only when given. */
export type BookingEditInput = {
  guest?: DeskGuestInput;
  stay?: StayQuery & PriceChoices & { lines: BookingLineInput[] };
};

/** Rooms free for staff: like the guest search, but past the website's rules and ignoring one booking (when editing it). */
export type DeskAvailability = {
  checkIn: string;
  checkOut: string;
  nights: number;
  taxBps: number;
  advanceBps: number;
  rooms: (RoomOffer & { roomCount: number })[];
  extras: GuestExtra[];
  /** Guest updates on WhatsApp are on: the form offers a tick box. */
  whatsapp: boolean;
};

export type HotelPaymentInput = { amountPaise: number; method: (typeof HOTEL_PAYMENT_METHODS)[number]; note?: string | null };

/** What the guest's "pay balance" page shows. */
export type BalanceView = {
  siteName: string;
  reference: string;
  guestName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  rooms: string;
  totalPaise: number;
  paidPaise: number;
  balancePaise: number;
  /** What the pay button takes now: the advance when that isn't paid yet, else the whole balance. */
  dueNowPaise: number;
  dueIsAdvance: boolean;
  status: RoomBookingStatus;
};

export type BalanceCheckout = Omit<BookingCheckout, "bookingId" | "holdExpiresAt" | "holdSeconds">;

/** One room type's nights in the calendar. */
export type CalendarNight = { booked: number; held: number; blocked: number; free: number };
export type RoomCalendar = {
  from: string;
  days: string[];
  types: { id: string; name: string; kind: RoomKind; roomCount: number; active: boolean; nights: CalendarNight[] }[];
};

/** roomIds blocks those rooms by number (rooms then follows from them); without them a count is blocked. */
export type RoomBlockInput = { roomTypeId: string; from: string; to: string; rooms?: number; roomIds?: string[]; reason?: string | null };
/** to is the last blocked night (inclusive) as the hotel sees it. */
export type RoomBlockView = {
  id: string;
  roomTypeId: string;
  roomName: string;
  from: string;
  to: string;
  rooms: number;
  /** The blocked room numbers, when blocked by number. */
  numbers: string[];
  reason: string | null;
  createdAt: string;
};

/** Who is in on one night: bookings (confirmed or held) and blocks. */
export type NightDetail = {
  date: string;
  bookings: { id: string; reference: string; status: RoomBookingStatus; guestName: string; checkIn: string; checkOut: string; roomTypeId: string; roomName: string; rooms: number; held: boolean }[];
  blocks: RoomBlockView[];
};
