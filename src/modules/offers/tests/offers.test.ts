import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { OFFERS_SCRIPT } from "../live-site-offers-script.js";
import { offerPreviewPage, offerTagsFor } from "../live-site-offers.js";
import { productSale, salePricePaise, saleUnit, type SalePricing } from "../offer-sale.js";
import { offerStatus } from "../offer.service.js";
import { createOfferSchema } from "../offer.validator.js";

const now = new Date("2026-12-15T06:30:00Z");
const hours = (n: number) => new Date(now.getTime() + n * 3_600_000);

const offer = {
  id: "8f9d1c2e-1111-4a2b-9c3d-000000000001",
  title: "Onam sale <b>30%</b> off",
  message: "All sarees",
  display: "bar",
  buttonLabel: "Shop now",
  buttonLink: "/shop",
  discountPercent: 30,
  imageUrl: null,
  startsAt: hours(-1),
  endsAt: hours(24),
};

describe("offerStatus", () => {
  it("is scheduled before the start, live inside the window and ended after", () => {
    assert.equal(offerStatus({ startsAt: hours(2), endsAt: hours(5), paused: false }, now), "scheduled");
    assert.equal(offerStatus({ startsAt: hours(-2), endsAt: hours(5), paused: false }, now), "live");
    assert.equal(offerStatus({ startsAt: hours(-5), endsAt: hours(-1), paused: false }, now), "ended");
  });

  it("shows paused only while the offer hasn't ended", () => {
    assert.equal(offerStatus({ startsAt: hours(-2), endsAt: hours(5), paused: true }, now), "paused");
    assert.equal(offerStatus({ startsAt: hours(-5), endsAt: hours(-1), paused: true }, now), "ended");
  });
});

describe("offerTagsFor", () => {
  it("is empty without offers", () => {
    assert.equal(offerTagsFor([], { primary: "#123456" }), "");
  });

  it("escapes text, keeps the window on the element and starts hidden", () => {
    const html = offerTagsFor([offer], { primary: "#123456" });
    assert.match(html, /Onam sale &lt;b&gt;30%&lt;\/b&gt; off/);
    assert.match(html, new RegExp(`data-start="${offer.startsAt.getTime()}" data-end="${offer.endsAt.getTime()}" hidden`));
    assert.match(html, /<span class="wbo-tag">30% off<\/span>/);
    assert.match(html, /href="\/shop">Shop now/);
    assert.match(html, /--wbo-primary:#123456/);
  });

  it("opens outside links in a new tab and renders popups as dialogs", () => {
    const html = offerTagsFor([{ ...offer, display: "popup", buttonLink: "https://example.com/x" }], { primary: "red;}</style>" });
    assert.match(html, /role="dialog"/);
    assert.match(html, /target="_blank" rel="noopener"/);
    assert.match(html, /--wbo-primary:#2563eb/);
  });

  it("uses the offer's own design and ignores broken ones", () => {
    const design = { look: "gradient", position: "corner", shape: "round", size: "large", imagePlace: "top", color: "#ffd54a", textColor: null, buttonColor: null, countdown: true };
    const html = offerTagsFor([{ ...offer, design }], { primary: "#123456" });
    assert.match(html, /class="wbo-item wbo-bar wbo-corner wbo-gradient wbo-round wbo-s-large wbo-a-slide wbo-be-none" style="--wbo-c:#ffd54a;--wbo-on:#111827;--wbo-b:#111827;--wbo-bt:#ffffff"/);
    assert.match(html, /data-wbo-left/);
    assert.match(offerTagsFor([{ ...offer, design: { ...design, color: "red;}" } }], { primary: "#123456" }), /class="wbo-item wbo-bar wbo-solid wbo-rounded wbo-s-medium wbo-a-slide wbo-be-none" style=""/);
  });

  it("previews without a script and already open", () => {
    const html = offerPreviewPage({ ...offer, display: "popup" }, { primary: "#123456" });
    assert.ok(!html.includes("<script"));
    assert.match(html, /wbo-pop wbo-light[^>]*data-end="\d+" role="dialog"/);
  });

  it("ships a script the browser can parse", () => {
    assert.doesNotThrow(() => new Function(OFFERS_SCRIPT));
  });
});

describe("createOfferSchema", () => {
  const valid = { title: "Sale", startsAt: hours(0).toISOString(), endsAt: hours(5).toISOString() };

  it("fills defaults and clears empty optional fields", () => {
    const { value, error } = createOfferSchema.validate({ ...valid, message: "", buttonLink: "" });
    assert.equal(error, undefined);
    assert.equal(value.display, "bar");
    assert.equal(value.design, null);
    assert.equal(value.paused, false);
    assert.equal(value.message, null);
    assert.equal(value.buttonLink, null);
  });

  it("rejects links that are neither site paths nor http(s)", () => {
    assert.ok(createOfferSchema.validate({ ...valid, buttonLabel: "Go", buttonLink: "javascript:alert(1)" }).error);
  });

  it("takes a 1–90% discount and defaults it to none, covering all products", () => {
    const { value } = createOfferSchema.validate(valid);
    assert.equal(value.discountPercent, null);
    assert.equal(value.appliesTo, "all");
    assert.deepEqual(value.productIds, []);
    assert.ok(createOfferSchema.validate({ ...valid, discountPercent: 0 }).error);
    assert.ok(createOfferSchema.validate({ ...valid, discountPercent: 95 }).error);
    assert.ok(createOfferSchema.validate({ ...valid, discountPercent: 12.5 }).error);
    assert.ok(createOfferSchema.validate({ ...valid, appliesTo: "brands" }).error);
    assert.ok(createOfferSchema.validate({ ...valid, productIds: ["not-an-id"] }).error);
  });
});

describe("sale prices", () => {
  const CAT = "c0000000-0000-4000-8000-000000000001";
  const P1 = "a0000000-0000-4000-8000-000000000001";
  const P2 = "a0000000-0000-4000-8000-000000000002";
  const rule = (percent: number, appliesTo: "all" | "categories" | "products", ids: string[] = []) => ({
    offerId: `o${percent}`, title: `${percent}% sale`, percent, appliesTo, ids: new Set(ids), endsAt: hours(5),
  });
  const shirt = { id: P1, categoryId: CAT };
  const mug = { id: P2, categoryId: null };

  it("leaves prices alone without a live discount", () => {
    assert.equal(salePricePaise({ rules: [] }, shirt, 100000), 100000);
    assert.equal(productSale({ rules: [] }, shirt), null);
  });

  it("discounts everything, a category or picked products", () => {
    assert.equal(salePricePaise({ rules: [rule(20, "all")] }, mug, 100000), 80000);
    const byCategory: SalePricing = { rules: [rule(25, "categories", [CAT])] };
    assert.equal(salePricePaise(byCategory, shirt, 100000), 75000);
    assert.equal(salePricePaise(byCategory, mug, 100000), 100000);
    const byProduct: SalePricing = { rules: [rule(10, "products", [P2])] };
    assert.equal(salePricePaise(byProduct, mug, 99900), 89910);
    assert.equal(salePricePaise(byProduct, shirt, 99900), 99900);
  });

  it("uses the biggest discount when offers overlap (never stacks)", () => {
    const sale: SalePricing = { rules: [rule(10, "all"), rule(30, "categories", [CAT])] };
    assert.equal(salePricePaise(sale, shirt, 100000), 70000);
    assert.equal(salePricePaise(sale, mug, 100000), 90000);
    assert.equal(productSale(sale, shirt)?.percent, 30);
  });

  it("rounds to whole paise and shows the list price only when it's lower", () => {
    assert.equal(salePricePaise({ rules: [rule(33, "all")] }, mug, 999), 669);
    const withGst = (paise: number) => Math.round(paise * 1.05);
    assert.deepEqual(saleUnit({ rules: [rule(20, "all")] }, mug, 100000, withGst), { pricePaise: 84000, listPricePaise: 105000 });
    assert.deepEqual(saleUnit({ rules: [] }, mug, 100000, withGst), { pricePaise: 105000 });
  });
});
