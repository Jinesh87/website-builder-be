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

export type BookingLineView = { roomTypeId: string; roomName: string; occupancy: Occupancy; rooms: number; ratePaise: number; amountPaise: number };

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
  roomsPaise: number;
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

export type BookingListQuery = {
  search?: string;
  status?: RoomBookingStatus | "ACTIVE" | "BALANCE_DUE" | "REFUND_PENDING";
  /** Front desk views for today: arriving, leaving, or staying tonight. */
  today?: "ARRIVALS" | "DEPARTURES" | "IN_HOUSE";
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

export type DeskGuestInput = { name: string; phone: string; email?: string | null; address?: string | null; requests?: string | null };
export type DeskBookingInput = StayQuery & { lines: BookingLineInput[]; guest: DeskGuestInput; payment: DeskPayment; notifyGuest?: boolean };

/** Edit: guest details always; dates and rooms only when given. */
export type BookingEditInput = {
  guest?: DeskGuestInput;
  stay?: StayQuery & { lines: BookingLineInput[] };
};

/** Rooms free for staff: like the guest search, but past the website's rules and ignoring one booking (when editing it). */
export type DeskAvailability = { checkIn: string; checkOut: string; nights: number; taxBps: number; advanceBps: number; rooms: (RoomOffer & { roomCount: number })[] };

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

export type RoomBlockInput = { roomTypeId: string; from: string; to: string; rooms: number; reason?: string | null };
/** to is the last blocked night (inclusive) as the hotel sees it. */
export type RoomBlockView = { id: string; roomTypeId: string; roomName: string; from: string; to: string; rooms: number; reason: string | null; createdAt: string };

/** Who is in on one night: bookings (confirmed or held) and blocks. */
export type NightDetail = {
  date: string;
  bookings: { id: string; reference: string; status: RoomBookingStatus; guestName: string; checkIn: string; checkOut: string; roomTypeId: string; roomName: string; rooms: number; held: boolean }[];
  blocks: RoomBlockView[];
};
