import type { ShopGiftCardEntryKind } from "../../../generated/prisma/client.js";

/** Shop → Gift cards settings, as the dashboard reads and saves them. */
export type GiftCardSettingsView = {
  enabled: boolean;
  amountsPaise: number[];
  customAmount: boolean;
  minCustomPaise: number;
  maxCustomPaise: number;
  /** null = cards never expire. */
  validityMonths: number | null;
  cardColor: string;
  imageMediaId: string | null;
  imageUrl: string | null;
  terms: string | null;
};

export type GiftCardSettingsInput = Partial<Omit<GiftCardSettingsView, "imageUrl">>;

/** What the live site needs to sell cards; nothing secret. */
export type GiftCardShopInfo = {
  enabled: boolean;
  amountsPaise: number[];
  customAmount: boolean;
  minCustomPaise: number;
  maxCustomPaise: number;
  validityMonths: number | null;
  cardColor: string;
  imageUrl: string | null;
  terms: string | null;
  /** The shop can take online payments (Razorpay set up). */
  canBuy: boolean;
  shopName: string;
};

/**
 * What a card shows as, worked out from its state, balance and expiry:
 * scheduled → sent / issued → partly_used → used; undelivered when the email failed; expired; disabled.
 */
export type GiftCardStatus = "scheduled" | "sent" | "issued" | "undelivered" | "partly_used" | "used" | "expired" | "disabled" | "cancelled";

/** One card in a shopper's account (bought or received). */
export type GiftCardView = {
  id: string;
  /** "bought": this shopper paid for it; "received": it was sent to their email. */
  role: "bought" | "received";
  code: string;
  status: GiftCardStatus;
  statusText: string;
  initialPaise: number;
  balancePaise: number;
  recipientName: string;
  recipientEmail: string | null;
  buyerName: string | null;
  message: string | null;
  sendAt: string;
  sentAt: string | null;
  expiresAt: string | null;
  deliveryError: string | null;
  /** The buyer may still change the date (scheduled), the recipient's email or send it now. */
  canEdit: boolean;
  canSendNow: boolean;
  createdAt: string;
};

export type GiftCardAccountView = {
  shop: GiftCardShopInfo;
  /** Cards sent to the shopper, then the first page of cards they bought (newest first). */
  cards: GiftCardView[];
  /** Pass to GET /sent?cursor= for the next page of bought cards; null when there are no more. */
  sentNextCursor: string | null;
};

export type GiftCardSentPage = {
  cards: GiftCardView[];
  nextCursor: string | null;
};

export type GiftCardPurchaseInput = {
  amountPaise: number;
  recipientName: string;
  recipientEmail: string;
  message?: string;
  /** YYYY-MM-DD; missing or today = send now. */
  sendDate?: string;
};

export type GiftCardPurchaseSession = {
  giftCardId: string;
  keyId: string;
  razorpayOrderId: string;
  amountPaise: number;
  currency: string;
  businessName: string;
  prefill: { name: string; email?: string; contact?: string };
};

export type GiftCardRecipientUpdate = {
  recipientName?: string;
  recipientEmail?: string;
  sendDate?: string;
};

/** Public balance check. */
export type GiftCardCheckView = {
  code: string;
  status: GiftCardStatus;
  statusText: string;
  balancePaise: number;
  expiresAt: string | null;
  /** Can be used at checkout right now. */
  usable: boolean;
};

export type GiftCardEntryView = {
  id: string;
  kind: ShopGiftCardEntryKind;
  amountPaise: number;
  balancePaise: number;
  note: string | null;
  orderId: string | null;
  orderNumber: number | null;
  createdAt: string;
};

/** A card in the owner's list. */
export type GiftCardAdminRow = {
  id: string;
  code: string;
  source: "purchase" | "manual";
  status: GiftCardStatus;
  statusText: string;
  initialPaise: number;
  balancePaise: number;
  buyerName: string | null;
  buyerEmail: string | null;
  recipientName: string;
  recipientEmail: string | null;
  message: string | null;
  sendAt: string;
  sentAt: string | null;
  expiresAt: string | null;
  deliveryError: string | null;
  createdAt: string;
};

export type GiftCardAdminDetail = GiftCardAdminRow & { entries: GiftCardEntryView[] };

export type GiftCardSummaryView = {
  /** Cards paid for online, and their value. */
  soldCount: number;
  soldPaise: number;
  /** Cards issued by hand, and their value. */
  issuedCount: number;
  issuedPaise: number;
  /** Spent on orders (after anything given back). */
  redeemedPaise: number;
  /** Still on cards that can be used (or are waiting to be sent). */
  outstandingPaise: number;
  expiredPaise: number;
  scheduledCount: number;
};

export type GiftCardIssueInput = {
  amountPaise: number;
  recipientName: string;
  recipientEmail?: string | null;
  message?: string | null;
  /** Email the card to the recipient (needs recipientEmail). */
  sendEmail: boolean;
  sendDate?: string;
};

export type GiftCardAdminUpdate = {
  /** Turn the card off, or back on. */
  disabled?: boolean;
  /** New expiry (YYYY-MM-DD); null = never. */
  expiresOn?: string | null;
  recipientName?: string;
  recipientEmail?: string | null;
};
