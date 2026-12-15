import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { designedNewsletterEmail, type EmailBrand } from "../newsletter-designs.js";
import type { CampaignContent } from "../newsletter.types.js";

const brand: EmailBrand = { siteName: "Rock Footwear", siteUrl: "https://rock.example", color: "#0f7b6c", logoUrl: null };

function content(over: Partial<CampaignContent> = {}): CampaignContent {
  return {
    subject: "Festive sale",
    heading: "Flat 20% off",
    body: "First paragraph.\n\nSecond paragraph.",
    buttonLabel: "Shop now",
    buttonUrl: "https://rock.example/shop",
    couponCode: "ONAM20",
    eventDetails: "Sat 21 Dec, 6 pm · Kochi",
    ...over,
  };
}

const render = (over: Partial<CampaignContent>) => designedNewsletterEmail({ brand, content: content(over), unsubscribeUrl: "https://api.example/u/t" });

describe("designedNewsletterEmail", () => {
  it("draws the coupon box only in the promotion design", () => {
    assert.match(render({ design: "promotion" }).html, /ONAM20/);
    assert.match(render({ design: "promotion" }).text, /Use code: ONAM20/);
    assert.doesNotMatch(render({ design: "newsletter" }).html, /ONAM20/);
  });

  it("shows the when-and-where line only in the event design", () => {
    assert.match(render({ design: "event" }).html, /Sat 21 Dec, 6 pm · Kochi/);
    assert.doesNotMatch(render({ design: "announcement" }).html, /Kochi/);
  });

  it("uses the brand colour for the button, with readable text on it", () => {
    const html = render({ design: "newsletter" }).html;
    assert.match(html, /background:#0f7b6c;color:#ffffff/);
    const light = designedNewsletterEmail({ brand: { ...brand, color: "#fde047" }, content: content(), unsubscribeUrl: "x" }).html;
    assert.match(light, /background:#fde047;color:#111827/);
  });

  it("falls back to the plain design and a dark colour for unknown values", () => {
    const html = designedNewsletterEmail({ brand: { ...brand, color: "red;x:y" }, content: content({ design: "nope" }), unsubscribeUrl: "x" }).html;
    assert.match(html, /background:#111827/);
    assert.doesNotMatch(html, /red;x:y/);
  });

  it("keeps the personal design plain: no logo, button or coloured band, signed with the site name", () => {
    const html = designedNewsletterEmail({ brand: { ...brand, logoUrl: "https://cdn.example/logo.png" }, content: content({ design: "personal" }), unsubscribeUrl: "https://api.example/u/t" }).html;
    assert.doesNotMatch(html, /logo\.png|#0f7b6c|padding:13px/);
    assert.match(html, /<a href="https:\/\/rock\.example\/shop" style="color:#1a56db;">Shop now<\/a>/);
    assert.match(html, />Rock Footwear<\/p>/);
    assert.match(html, /https:\/\/api\.example\/u\/t/);
  });

  it("escapes what the owner writes and keeps the unsubscribe link", () => {
    const email = render({ heading: "<script>alert(1)</script>", body: "Tom & Jerry" });
    assert.doesNotMatch(email.html, /<script>/);
    assert.match(email.html, /Tom &amp; Jerry/);
    assert.match(email.html, /https:\/\/api\.example\/u\/t/);
    assert.equal(email.subject, "Festive sale");
  });

  describe("custom HTML", () => {
    const custom = (html: string) => render({ design: "custom", customHtml: html });

    it("removes scripts, forms, event handlers and javascript: links but keeps the design", () => {
      const email = custom(
        `<html><head><style>.x{color:red}</style></head><body><h1 class="x" onclick="steal()">Sale</h1><script>alert(1)</script><form><input name="card"></form><a href="javascript:alert(1)">bad</a><a href="https://rock.example/shop">Shop</a><img src="data:image/png;base64,AAAA"><iframe src="https://evil.example"></iframe></body></html>`,
      );
      assert.match(email.html, /<style>\.x\{color:red\}<\/style>/);
      assert.match(email.html, /<h1 class="x">Sale<\/h1>/);
      assert.doesNotMatch(email.html, /<script|<form|<input|onclick|javascript:|<iframe/i);
      assert.match(email.html, /<a href="https:\/\/rock\.example\/shop">Shop<\/a>/);
      assert.match(email.html, /src="data:image\/png/);
    });

    it("adds an unsubscribe footer when the HTML has no {{unsubscribe_url}}", () => {
      const email = custom("<p>Hello</p>");
      assert.match(email.html, /<a href="https:\/\/api\.example\/u\/t"[^>]*>Unsubscribe<\/a>/);
      assert.match(email.html, /subscribed on <a href="https:\/\/rock\.example"/);
    });

    it("fills in {{unsubscribe_url}} where the owner put it, without a second footer", () => {
      const email = custom('<p>Hello</p><a href="{{ unsubscribe_url }}">Stop these emails</a>');
      assert.match(email.html, /<a href="https:\/\/api\.example\/u\/t">Stop these emails<\/a>/);
      assert.doesNotMatch(email.html, /subscribed on|unsubscribe_url/);
    });

    it("makes a plain-text version with the links written out", () => {
      const { text } = custom('<html><head><title>T</title><style>p{}</style></head><body><h1>Big sale</h1><p>Line one<br>Line two</p><a href="https://rock.example/shop">Shop now</a></body></html>');
      assert.match(text, /^Big sale\n/);
      assert.match(text, /Line one\nLine two/);
      assert.match(text, /Shop now \(https:\/\/rock\.example\/shop\)/);
      assert.match(text, /Unsubscribe \(https:\/\/api\.example\/u\/t\)/);
      assert.doesNotMatch(text, /p\{\}|^T$/m);
    });
  });
});
