import assert from "node:assert/strict";
import { test } from "node:test";
import { parseWebhook } from "../../whatsapp/services/whatsapp-webhook.js";
import {
  cardCountProblem,
  DEFAULT_TEXT,
  offerMetaName,
  offerSendComponents,
  offerTemplateComponents,
  offerTextProblem,
  productLinkSuffix,
  STOP_BUTTON_TEXT,
} from "./shop-whatsapp-offer-template.js";
import { firstImageId } from "./shop-whatsapp-image.js";
import { offerRecipients, priceTextFor } from "./shop-whatsapp-offers.service.js";

type Component = { type: string; text?: string; cards?: { components: Component[] }[]; buttons?: { type: string; text: string; url?: string }[] };

const single = { kind: "SINGLE" as const, cardCount: 1, ...DEFAULT_TEXT.SINGLE };
const carousel = { kind: "CAROUSEL" as const, cardCount: 3, ...DEFAULT_TEXT.CAROUSEL };
const message = { customerName: "Priya  Sharma", shopName: "Fresh Mart", offerText: "Flat 20% off\n\ntoday   with code MANGO20" };
const product = (n: number) => ({ name: `Mango ${n}\n(1 kg)`, priceText: `₹${n}00`, imageId: `IMG${n}`, linkSuffix: `product/mango-${n}` });

test("single-product template: photo, text with numbered slots, footer, Buy now and Stop offers", () => {
  const components = offerTemplateComponents(single, "https://shop.example.in", "H") as Component[];
  assert.deepEqual(components.map((c) => c.type), ["HEADER", "BODY", "FOOTER", "BUTTONS"]);
  assert.match(components[1]!.text!, /^Hi \{\{1\}\}, here's today's offer from \{\{2\}\}\./);
  assert.equal(components[3]!.buttons![0]!.url, "https://shop.example.in/{{1}}");
  assert.deepEqual(components[3]!.buttons![1], { type: "QUICK_REPLY", text: STOP_BUTTON_TEXT });
});

test("carousel template: intro text and the same card repeated cardCount times", () => {
  const components = offerTemplateComponents(carousel, "https://shop.example.in", "H") as Component[];
  assert.deepEqual(components.map((c) => c.type), ["BODY", "CAROUSEL"]);
  assert.equal(components[1]!.cards!.length, 3);
  assert.deepEqual(components[1]!.cards![0]!.components.map((c) => c.type), ["HEADER", "BODY", "BUTTONS"]);
  assert.equal(components[1]!.cards![0]!.components[1]!.text, "*{{1}}*\nOffer price: {{2}} only.");
});

test("single-product send fills the photo, one-line values and the product link", () => {
  const sent = offerSendComponents(single, message, [product(3)]) as { type: string; parameters: { text?: string; image?: { id: string } }[] }[];
  assert.equal(sent[0]!.parameters[0]!.image!.id, "IMG3");
  assert.deepEqual(sent[1]!.parameters.map((p) => p.text), ["Priya", "Fresh Mart", "Mango 3 (1 kg)", "₹300", "Flat 20% off today with code MANGO20"]);
  assert.deepEqual(sent[2], { type: "button", sub_type: "url", index: "0", parameters: [{ type: "text", text: "product/mango-3" }] });
});

test("carousel send has one card per product, in order", () => {
  const sent = offerSendComponents(carousel, message, [product(1), product(2), product(3)]) as any[];
  assert.deepEqual(sent[0].parameters.map((p: any) => p.text), ["Priya", "Fresh Mart", "Flat 20% off today with code MANGO20"]);
  assert.equal(sent[1].type, "carousel");
  assert.deepEqual(sent[1].cards.map((card: any) => card.card_index), [0, 1, 2]);
  assert.deepEqual(sent[1].cards[1].components[1].parameters.map((p: any) => p.text), ["Mango 2 (1 kg)", "₹200"]);
  assert.equal(sent[1].cards[2].components[2].parameters[0].text, "product/mango-3");
});

test("text rules: known placeholders only, card text short, card count per kind", () => {
  assert.equal(offerTextProblem("SINGLE", DEFAULT_TEXT.SINGLE.body, null), null);
  assert.equal(offerTextProblem("CAROUSEL", DEFAULT_TEXT.CAROUSEL.body, DEFAULT_TEXT.CAROUSEL.cardBody), null);
  assert.match(offerTextProblem("CAROUSEL", "Hi {name}, see {product} today.", "x")!, /Unknown placeholder \{product\}/);
  assert.match(offerTextProblem("CAROUSEL", "Hi {name}, deals.", "x".repeat(161))!, /^Card text: Keep the message under 160/);
  assert.equal(cardCountProblem("SINGLE", 1), null);
  assert.ok(cardCountProblem("CAROUSEL", 1));
  assert.ok(cardCountProblem("CAROUSEL", 11));
  assert.equal(offerMetaName("ab12cd34-5678-4000-8000-000000000000", 2), "offer_ab12cd34_v2");
});

test("links, prices and recipients", () => {
  assert.equal(productLinkSuffix("/shop/item/", "mango pack"), "shop/item/mango%20pack");
  assert.equal(productLinkSuffix("", "mango"), "product/mango");
  assert.equal(priceTextFor([34900]), "₹349");
  assert.equal(priceTextFor([19900, 34950]), "from ₹199");
  const recipients = offerRecipients([
    { id: "a", fullName: "A", phone: "98765 43210" },
    { id: "b", fullName: "B", phone: "+91 98765-43210" },
    { id: "c", fullName: "C", phone: "123" },
    { id: "d", fullName: "D", phone: null },
  ]);
  assert.deepEqual(recipients, [{ customerId: "a", name: "A", to: "919876543210" }]);
});

test("the offer photo is the product's first photo, else a variant's", () => {
  assert.equal(firstImageId({ images: [{ mediaId: "p1" }], variants: [{ images: [{ mediaId: "v1" }] }] }), "p1");
  assert.equal(firstImageId({ images: [], variants: [{ images: [] }, { images: [{ mediaId: "v2" }] }] }), "v2");
  assert.equal(firstImageId({ images: null }), null);
});

test("tapping Stop offers counts as an opt-out", () => {
  const parsed = parseWebhook({
    object: "whatsapp_business_account",
    entry: [{ changes: [{ field: "messages", value: { messages: [{ from: "919876543210", type: "button", button: { text: "Stop offers" } }] } }] }],
  });
  assert.deepEqual(parsed.optOuts, ["919876543210"]);
});
