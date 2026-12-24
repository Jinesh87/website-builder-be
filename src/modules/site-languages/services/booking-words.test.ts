import { test } from "node:test";
import assert from "node:assert/strict";
import { BOOKING_WORDS, bookingWordsContent, bookingWordsTag } from "./booking-words.js";
import { siteTextGroups } from "./site-text-groups.js";

const ML: Record<string, string> = {
  "+ Add another person": "+ മറ്റൊരാളെ ചേർക്കുക",
  "Offering {n}": "വഴിപാട് {n}",
  // Lost its placeholder: left to English.
  "Person {n}": "വ്യക്തി",
};
const t = (text: string) => ML[text] ?? text;
const FORM = JSON.stringify([{ type: "imported_html", data: { html: '<form data-wb-booking="">' } }]);

test("pages with a booking form list the form's words; other pages don't", () => {
  assert.deepEqual(bookingWordsContent.textsShownIn(FORM), Object.values(BOOKING_WORDS));
  assert.deepEqual(bookingWordsContent.textsShownIn(JSON.stringify([{ type: "products", data: { design: "booking" } }])).length, Object.keys(BOOKING_WORDS).length);
  assert.deepEqual(bookingWordsContent.textsShownIn(JSON.stringify([{ type: "text", data: { title: "Hi" } }])), []);
});

test("a translated page hands over the translated words that kept their placeholders", () => {
  const tag = bookingWordsTag(FORM, t);
  const words = JSON.parse(tag.replace(/^<script>window.__wbBookingWords=/, "").replace(/;<\/script>$/, ""));
  assert.deepEqual(words, { addPerson: "+ മറ്റൊരാളെ ചേർക്കുക", offering: "വഴിപാട് {n}" });
  assert.equal(bookingWordsTag(JSON.stringify([]), t), "");
});

test("the Languages page lists the booking words under the page with the form and in their own row", () => {
  const snapshot = { theme: {}, header: {}, footer: {}, pages: [{ id: "p1", name: "Poojas", slug: "/poojas", sections: [{ id: "s", type: "imported_html", data: { html: '<form data-wb-booking=""></form>' } }] }] };
  const groups = siteTextGroups({ snapshot, translateMenu: true });
  assert.ok(groups.find((group) => group.key === "p1")?.texts.includes("+ Add another person"));
  assert.ok(groups.find((group) => group.key === "booking-form")?.texts.includes("+ Add another offering"));
});
