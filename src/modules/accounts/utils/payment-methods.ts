import { ShopPosPaymentMethod } from "../../../generated/prisma/client.js";
import type { InvoicePaymentMethod } from "../types/accounts.types.js";

export const PAYMENT_METHOD: Record<InvoicePaymentMethod, ShopPosPaymentMethod> = {
  cash: ShopPosPaymentMethod.CASH,
  upi: ShopPosPaymentMethod.UPI,
  card: ShopPosPaymentMethod.CARD,
  bank: ShopPosPaymentMethod.BANK,
};

export const PAYMENT_METHOD_NAME: Record<InvoicePaymentMethod, string> = { cash: "cash", upi: "UPI", card: "card", bank: "bank transfer" };

export function paymentMethodLabel(method: ShopPosPaymentMethod): InvoicePaymentMethod {
  return method === ShopPosPaymentMethod.RAZORPAY_QR ? "upi" : (method.toLowerCase() as InvoicePaymentMethod);
}

/** A stored date-only value as YYYY-MM-DD, and back. */
export const dayText = (date: Date) => date.toISOString().slice(0, 10);
export const dayDate = (day: string) => new Date(`${day}T00:00:00Z`);

export const rupees = (paise: number) =>
  `₹${(paise / 100).toLocaleString("en-IN", { minimumFractionDigits: paise % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;
