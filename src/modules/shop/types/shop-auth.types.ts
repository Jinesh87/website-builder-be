import type { LoyaltyCustomerView } from "../../shop-loyalty/types/shop-loyalty.types.js";
import type { ShopDeliveryPublicRule } from "../services/shop-delivery.service.js";

export type ShopCustomerView = {
  id: string;
  websiteId: string;
  email: string;
  fullName: string;
  phone: string | null;
  emailVerified: boolean;
  createdAt: string;
};

export type ShopOrderStatusLabel =
  | "pending"
  | "paid"
  | "processing"
  | "shipped"
  | "delivered"
  | "failed"
  | "cancelled"
  | "returned";

export type ShopRefundStatusLabel = "none" | "pending" | "processed" | "failed";

export type ShopCancelUntilStatusLabel = "paid" | "processing" | "shipped";

export type ShopOrderSummary = {
  id: string;
  number: string;
  status: ShopOrderStatusLabel;
  refundStatus: ShopRefundStatusLabel;
  totalPaise: number;
  currency: "INR";
  createdAt: string;
  refundedAt: string | null;
  /** Shopper may cancel this order under the website's cancel policy. */
  canCancel: boolean;
  /** Shopper may return this delivered order within the return window. */
  canReturn: boolean;
  /** Inclusive deadline for a customer return, when canReturn is true. */
  returnUntil: string | null;
  /** True when payment was captured and an invoice can be downloaded. */
  canDownloadInvoice: boolean;
  /** Placed as Cash on Delivery (pay the courier). */
  cashOnDelivery?: boolean;
  /** Delivery slot picked at checkout, e.g. "Today, 1:00 PM". */
  deliverySlotLabel?: string | null;
  /** Public order-tracking token (returned after checkout when available). */
  trackToken?: string | null;
  /** First few items with a photo, for the order list. */
  thumbs?: { name: string; quantity: number; imageUrl: string | null }[];
  trackUrl?: string | null;
};

export type ShopOrderTimelineEventView = {
  id: string;
  status: string;
  actorType: string;
  note: string | null;
  createdAt: string;
};

export type ShopOrderItemView = {
  id: string;
  productName: string;
  variantName: string;
  unitPricePaise: number;
  quantity: number;
  lineTotalPaise: number;
  /** Buyer's note on the line, e.g. pooja booking details. */
  note?: string;
};

export type ShopOrderShippingAddress = {
  label: string | null;
  fullName: string;
  phone: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

export type ShopOrderDetailView = ShopOrderSummary & {
  items: ShopOrderItemView[];
  timeline: ShopOrderTimelineEventView[];
  failureReason: string | null;
  cancelReason: string | null;
  returnReason: string | null;
  shippingAddress: ShopOrderShippingAddress | null;
  /** Coupon saving and delivery charge inside totalPaise (0 when none). */
  discountPaise: number;
  couponCode: string | null;
  /** Loyalty points used and what they took off (inside totalPaise), and what the order earns on delivery. */
  pointsUsed: number;
  pointsDiscountPaise: number;
  pointsEarned: number;
  /** Gift card that paid part of the order (already taken off totalPaise). */
  giftCardCode: string | null;
  giftCardPaise: number;
  deliveryPaise: number;
  deliveryLabel: string | null;
  paidAt: string | null;
  /** True when payment was captured and an invoice can be downloaded. */
  canDownloadInvoice: boolean;
  updatedAt: string;
};

export type ShopCheckoutPaymentMethod = "online" | "cod";

/** Delivery slot the shopper picked: the IST day (YYYY-MM-DD) and the slot's HH:MM. */
export type ShopDeliverySlotPick = { date: string; time: string };

export type ShopCheckoutStartInput = {
  addressId?: string;
  couponCode?: string;
  /** "cod" places the order as Cash on Delivery when the shop allows it. Default "online". */
  paymentMethod?: ShopCheckoutPaymentMethod;
  deliverySlot?: ShopDeliverySlotPick;
  /** Use the shopper's loyalty points (as many as the shop allows). */
  usePoints?: boolean;
  /** Pay with this gift card (as much as its balance covers). */
  giftCardCode?: string;
};

export type ShopCancelOrderInput = {
  reason: string;
};

export type ShopReturnOrderInput = {
  reason: string;
};

export type ShopCheckoutSession = {
  orderId: string;
  orderNumber: string;
  /** "cod": the order is already placed and there is no Razorpay step (keyId/razorpayOrderId are empty). */
  paymentMethod: ShopCheckoutPaymentMethod;
  deliverySlotLabel?: string;
  keyId: string;
  razorpayOrderId: string;
  amountPaise: number;
  currency: string;
  businessName: string;
  prefill: { name: string; email?: string; contact?: string };
  deliveryPaise: number;
  deliveryLabel: string | null;
  listAmountPaise?: number;
  discountPaise?: number;
  couponCode?: string;
};

export type ShopCheckoutConfirmation = {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
};

export type ShopCartItemSummary = {
  id: string;
  productId: string;
  variantId: string;
  productName: string;
  variantName: string;
  quantity: number;
  pricePaise: number;
  /** The price before an offer discount; present only while the product is on sale. */
  listPricePaise?: number;
  imageUrl?: string;
  /** True when the variant has no stock; the line stays in the cart but checkout refuses it. */
  outOfStock: boolean;
  /** False for course fees, workshop seats and the like: a cart of only these needs no address. */
  needsDelivery: boolean;
  /** Buyer's note for the line, e.g. devotee name, birth star and date for a pooja. */
  note?: string;
};

export type ShopWishlistItemSummary = {
  id: string;
  productId: string;
  variantId: string;
  productName: string;
  variantName: string;
  productSlug: string;
  categoryName: string;
  pricePaise: number;
  /** The shop hides this product's price (pricePaise is 0): show "Price on request". */
  priceOnRequest?: true;
  /** The price before an offer discount; present only while the product is on sale. */
  listPricePaise?: number;
  imageUrl?: string;
  addedAt: string;
};

export type ShopAddToCartInput = {
  variantId: string;
  quantity?: number;
  /** Buyer's note for the line (e.g. devotee name, star, date). */
  note?: string;
};

export type ShopUpdateCartItemInput = {
  quantity: number;
};

export type ShopCustomerAddressView = {
  id: string;
  label: string | null;
  fullName: string;
  phone: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
  /** Present on guest-session addresses (invoice email). */
  email?: string | null;
  /** Map pin the shopper set (distance delivery); null when not set. */
  lat: number | null;
  lng: number | null;
  updatedAt: string;
};

export type ShopCustomerAddressInput = {
  label?: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country?: string;
  isDefault?: boolean;
  /** Required when saving a guest-session address. */
  email?: string;
  /** Map pin (distance delivery). Left out = unchanged; null = cleared. */
  lat?: number | null;
  lng?: number | null;
};

export type ShopCustomerAccountView = {
  customer: ShopCustomerView;
  orders: ShopOrderSummary[];
  cartItems: ShopCartItemSummary[];
  wishlistItems: ShopWishlistItemSummary[];
  addresses: ShopCustomerAddressView[];
  /** Inclusive status ceiling for cancels on this shop. Null = cancels disabled. */
  cancelUntilStatus: ShopCancelUntilStatusLabel | null;
  /** How delivery is charged, so the cart can show it before checkout. */
  delivery: ShopDeliveryPublicRule;
  /** The shopper's loyalty points and the shop's rules; null when the shop has no points. */
  loyalty: LoyaltyCustomerView | null;
};

export type ShopAuthResult = {
  customer: ShopCustomerView;
  tokens: { accessToken: string; refreshToken: string };
  remember: boolean;
};

export type ShopVerificationDispatch = {
  email: string;
  emailSent: boolean;
  resendAvailableInSeconds: number;
};

export type ShopSignupInput = {
  email: string;
  password: string;
  fullName: string;
  phone?: string;
};

export type ShopLoginInput = {
  email: string;
  password: string;
  remember?: boolean;
};

export type ShopResetPasswordInput = {
  token: string;
  password: string;
};

export type ShopProfileUpdateInput = {
  fullName?: string;
  phone?: string;
};
