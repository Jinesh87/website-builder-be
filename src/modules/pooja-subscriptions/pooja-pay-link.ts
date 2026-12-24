import { razorpayRequest, toRazorpayContact, type RazorpayAuth } from "../wallet/services/razorpay.client.js";

/** A Razorpay payment link (https://razorpay.com/docs/api/payments/payment-links/). */
export type RazorpayPaymentLink = { id: string; short_url: string; status: "created" | "partially_paid" | "expired" | "cancelled" | "paid" };

export function createPayLink(
  auth: RazorpayAuth,
  input: { amountPaise: number; description: string; name: string; email: string | null; phone: string | null; callbackUrl: string; notes: Record<string, string> },
): Promise<RazorpayPaymentLink> {
  const contact = toRazorpayContact(input.phone);
  return razorpayRequest<RazorpayPaymentLink>(auth, "POST", "/payment_links", {
    amount: input.amountPaise,
    currency: "INR",
    accept_partial: false,
    description: input.description.slice(0, 2048),
    customer: { name: input.name.slice(0, 100), ...(input.email ? { email: input.email } : {}), ...(contact ? { contact } : {}) },
    // Our own email carries the link; Razorpay doesn't send its own.
    notify: { sms: false, email: false },
    reminder_enable: false,
    callback_url: input.callbackUrl,
    callback_method: "get",
    notes: input.notes,
  });
}

export function fetchPayLink(auth: RazorpayAuth, id: string): Promise<RazorpayPaymentLink> {
  return razorpayRequest<RazorpayPaymentLink>(auth, "GET", `/payment_links/${encodeURIComponent(id)}`);
}
