/** Country code added to numbers typed without one. Clients are in India. */
const DEFAULT_COUNTRY_CODE = "91";

/**
 * A phone number as WhatsApp's API wants it: digits only, with the country code ("919876543210").
 * Accepts what people type: "+91 98765 43210", "098765-43210", "9876543210". Null when it can't be a number.
 */
export function toWhatsAppNumber(phone: string | null | undefined): string | null {
  if (!phone) return null;
  const trimmed = phone.trim();
  let digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("+")) return digits.length >= 8 && digits.length <= 15 ? digits : null;
  if (digits.startsWith("00")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = DEFAULT_COUNTRY_CODE + digits.slice(1);
  else if (digits.length === 10) digits = DEFAULT_COUNTRY_CODE + digits;
  return digits.length >= 11 && digits.length <= 15 ? digits : null;
}

/** "919876543210" → "+91 ••••• 43210", for logs and the admin page. */
export function maskWhatsAppNumber(digits: string): string {
  return `+${digits.slice(0, digits.length - 10)} ••••• ${digits.slice(-5)}`;
}
