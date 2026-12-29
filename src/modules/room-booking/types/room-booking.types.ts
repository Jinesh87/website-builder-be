export const ROOM_KINDS = ["AC", "NON_AC"] as const;
export type RoomKind = (typeof ROOM_KINDS)[number];
export const OCCUPANCIES = ["SINGLE", "DOUBLE"] as const;
export type Occupancy = (typeof OCCUPANCIES)[number];
export const BOOKING_STATUSES = ["PAYMENT_PENDING", "CONFIRMED", "CANCELLED", "EXPIRED"] as const;
export type RoomBookingStatus = (typeof BOOKING_STATUSES)[number];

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
  rooms: RoomOffer[];
};

export type BookingLineInput = { roomTypeId: string; occupancy: Occupancy; rooms: number };

export type GuestInput = { name: string; phone: string; email: string; address?: string | null; requests?: string | null };

export type StartBookingInput = StayQuery & { lines: BookingLineInput[]; guest: GuestInput };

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
  "reference" | "status" | "checkIn" | "checkOut" | "nights" | "adults" | "children" | "guestName" | "guestEmail" | "lines" | "roomsPaise" | "taxBps" | "taxPaise" | "totalPaise"
> & { checkInTime: string; checkOutTime: string; message: string };

export type BookingListQuery = { search?: string; status?: RoomBookingStatus | "ACTIVE"; from?: string; to?: string; page?: number };
