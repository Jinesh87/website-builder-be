export const ROOM_KINDS = ["AC", "NON_AC"] as const;
export type RoomKind = (typeof ROOM_KINDS)[number];
export const OCCUPANCIES = ["SINGLE", "DOUBLE"] as const;
export type Occupancy = (typeof OCCUPANCIES)[number];
export const BOOKING_STATUSES = ["PAYMENT_PENDING", "CONFIRMED", "CANCELLED", "EXPIRED"] as const;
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
  roomCount: number;
  singlePaise: number;
  doublePaise: number;
  maxChildren: number;
  active: boolean;
  sortOrder?: number;
};

export type RoomTypeView = RoomTypeInput & { id: string; description: string | null; sortOrder: number };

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
};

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
};

export type BookingLineInput = { roomTypeId: string; occupancy: Occupancy; rooms: number };

export type GuestInput = { name: string; phone: string; email: string; address?: string | null; requests?: string | null };

export type StartBookingInput = StayQuery & { lines: BookingLineInput[]; guest: GuestInput; payPlan?: PayPlan };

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

export type BookingLineView = { roomTypeId: string; roomName: string; occupancy: Occupancy; rooms: number; ratePaise: number; amountPaise: number };

export type RoomBookingView = {
  id: string;
  reference: string;
  status: RoomBookingStatus;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  guestAddress: string | null;
  requests: string | null;
  lines: BookingLineView[];
  roomsPaise: number;
  taxBps: number;
  taxPaise: number;
  totalPaise: number;
  payPlan: PayPlan;
  payNowPaise: number;
  paidPaise: number;
  balancePaise: number;
  payments: RoomPaymentView[];
  /** The guest's "pay balance" page while money is still due on a confirmed booking. */
  payLink: string | null;
  razorpayPaymentId: string | null;
  paidAt: string | null;
  cancelledAt: string | null;
  cancelReason: string | null;
  refundPaise: number | null;
  staffNote: string | null;
  createdAt: string;
};

/** What the guest sees after paying. */
export type GuestConfirmation = Pick<
  RoomBookingView,
  "reference" | "status" | "checkIn" | "checkOut" | "nights" | "adults" | "children" | "guestName" | "guestEmail" | "lines" | "roomsPaise" | "taxBps" | "taxPaise" | "totalPaise" | "payPlan" | "paidPaise" | "balancePaise" | "payLink"
> & { checkInTime: string; checkOutTime: string; message: string };

export type BookingListQuery = { search?: string; status?: RoomBookingStatus | "ACTIVE" | "BALANCE_DUE"; from?: string; to?: string; page?: number };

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

export type RoomBlockInput = { roomTypeId: string; from: string; to: string; rooms: number; reason?: string | null };
/** to is the last blocked night (inclusive) as the hotel sees it. */
export type RoomBlockView = { id: string; roomTypeId: string; roomName: string; from: string; to: string; rooms: number; reason: string | null; createdAt: string };

/** Who is in on one night: bookings (confirmed or held) and blocks. */
export type NightDetail = {
  date: string;
  bookings: { id: string; reference: string; status: RoomBookingStatus; guestName: string; checkIn: string; checkOut: string; roomTypeId: string; roomName: string; rooms: number; held: boolean }[];
  blocks: RoomBlockView[];
};
