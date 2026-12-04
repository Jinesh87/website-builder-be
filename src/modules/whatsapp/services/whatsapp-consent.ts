/**
 * Who may turn hosting notices on WhatsApp on or off, and the default.
 *
 * - On by default whenever a phone is given (signup, the admin creating a client, adding a phone later):
 *   the forms say the number gets hosting reminders and receipts on WhatsApp.
 * - The person can always turn it off or on. Turning it off themselves (or replying STOP) is an opt-out:
 *   from then on only they can turn it on again, the Super Admin can't (Meta requires opt-outs be honoured).
 * - No phone, no notices.
 */
import { AppError } from "../../../common/errors/AppError.js";

export type WhatsAppConsent = { whatsappNotices: boolean; whatsappOptedOutAt: Date | null };
type Current = WhatsAppConsent & { phone: string | null };
type Change = { phone: string | null; whatsappNotices?: boolean };

const hasPhone = (phone: string | null | undefined) => Boolean(phone?.trim());

/** A new login: on when it has a phone. */
export function newAccountConsent(phone: string | null | undefined): WhatsAppConsent {
  return { whatsappNotices: hasPhone(phone), whatsappOptedOutAt: null };
}

/** Adding a phone where there was none turns notices on, unless the person opted out before. */
function defaultFor(current: Current, change: Change): boolean {
  return !hasPhone(current.phone) && current.whatsappOptedOutAt === null ? true : current.whatsappNotices;
}

/** The person's own change (account settings). */
export function selfConsent(current: Current, change: Change, now = new Date()): WhatsAppConsent {
  if (!hasPhone(change.phone)) {
    if (change.whatsappNotices) throw new AppError(400, "Add a phone number to get notices on WhatsApp.", "PHONE_REQUIRED");
    return { whatsappNotices: false, whatsappOptedOutAt: current.whatsappOptedOutAt };
  }
  if (change.whatsappNotices === true) return { whatsappNotices: true, whatsappOptedOutAt: null };
  if (change.whatsappNotices === false) return { whatsappNotices: false, whatsappOptedOutAt: current.whatsappOptedOutAt ?? now };
  return { whatsappNotices: defaultFor(current, change), whatsappOptedOutAt: current.whatsappOptedOutAt };
}

/** A Super Admin's change on the client page. Turning it off here isn't the client's opt-out. */
export function adminConsent(current: Current, change: Change): WhatsAppConsent {
  const optedOut = current.whatsappOptedOutAt;
  if (change.whatsappNotices === true && optedOut) {
    throw new AppError(409, "The client turned WhatsApp notices off themselves, so only they can turn them on again.", "WHATSAPP_OPTED_OUT");
  }
  if (!hasPhone(change.phone)) {
    if (change.whatsappNotices) throw new AppError(400, "Add a phone number to send notices on WhatsApp.", "PHONE_REQUIRED");
    return { whatsappNotices: false, whatsappOptedOutAt: optedOut };
  }
  if (change.whatsappNotices !== undefined) return { whatsappNotices: change.whatsappNotices, whatsappOptedOutAt: optedOut };
  return { whatsappNotices: defaultFor(current, change), whatsappOptedOutAt: optedOut };
}
