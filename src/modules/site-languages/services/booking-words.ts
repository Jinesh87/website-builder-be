import type { FilledContent } from "../../../common/utils/content-language.js";

/**
 * Words the shop's booking-form script writes on the page (frontend site-kit/shop-booking-script.ts, same keys and
 * English). They are listed on the Languages page under every page with a booking form, so Translate translates
 * them and the owner can fix them, and a translated page hands them to the script (window.__wbBookingWords).
 * {n}, {done}, {total} and {name} are filled in by the script.
 */
export const BOOKING_WORDS = {
  addPerson: "+ Add another person",
  addOffering: "+ Add another offering",
  remove: "✕ Remove",
  offering: "Offering {n}",
  person: "Person {n}",
  addMany: "Add {n} offerings to cart",
  chooseOption: "Please choose an option.",
  tooMany: "That is more than 99 at once. Choose fewer times, a smaller count, or pay each time.",
  added: "{n} offerings added to cart",
  partly: "{done} of {total} added. {name} could not be added, try again.",
  maxOfferings: "You can book up to {n} offerings at a time.",
  addedAs: "{name} added as offering {n}",
} as const;

/** A page has a booking form: an imported design's form, or the Product list's booking design. */
const HAS_BOOKING = /data-wb-booking|\\?"design\\?":\\?"booking\\?"/;

export const bookingWordsContent: FilledContent = {
  key: "booking-form",
  name: "Booking form buttons and messages",
  textsShownIn: (markup) => (HAS_BOOKING.test(markup) ? Object.values(BOOKING_WORDS) : []),
  withoutSamples: (html) => html,
};

/**
 * The script tag a translated page carries with the booking words in its language; "" when the page has no booking
 * form. A translation that lost a {placeholder} is skipped, so the script falls back to English for that line.
 */
export function bookingWordsTag(markup: string, t: (text: string) => string): string {
  if (!HAS_BOOKING.test(markup)) return "";
  const words: Record<string, string> = {};
  for (const [key, english] of Object.entries(BOOKING_WORDS)) {
    const translated = t(english);
    const keeps = (english.match(/\{\w+\}/g) ?? []).every((mark) => translated.includes(mark));
    if (translated !== english && keeps) words[key] = translated;
  }
  if (!Object.keys(words).length) return "";
  return `<script>window.__wbBookingWords=${JSON.stringify(words).replace(/</g, "\\u003c")};</script>`;
}
