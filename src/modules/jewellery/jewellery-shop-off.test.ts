import assert from "node:assert/strict";
import { test } from "node:test";
import { JEWEL_DESIGN } from "../../seeder/design-library/ecommerce/jewellery-brand.design.js";
import type { PublishSnapshot } from "../websites/types/website.types.js";
import { isShopHref, stripShopHtml, withoutShop } from "./jewellery-shop-off.js";

const { blocks } = JEWEL_DESIGN;
const html = (part: unknown) => String((part as { imported: { html: string } }).imported.html);
const pageHtml = (page: PublishSnapshot["pages"][number]) => page.sections.map((s) => (s.data as { html?: string }).html ?? "").join("");
const slugs = { "/": "home", "/about": "about", "/designer": "designer", "/collections": "collections", "/collection": "collection", "/portfolio": "portfolio", "/project": "project", "/gallery": "gallery", "/shop": "shop", "/custom": "custom" };
const snapshot = {
  header: JEWEL_DESIGN.header,
  footer: JEWEL_DESIGN.footer,
  pages: [
    ...Object.entries(slugs).map(([slug, key]) => ({ name: key, slug, sections: blocks[key] })),
    { name: "Product", slug: "/product", sections: [{ type: "product_detail", data: {} }] },
    { name: "Refunds", slug: "/refund-policy", sections: [{ type: "rich_text", data: {} }] },
  ],
} as unknown as PublishSnapshot;

test("shop, collection and portfolio links are recognised, other links are not", () => {
  for (const href of ["/shop", "/account?panel=cart", "/product/lumiere-ring", "/refund-policy", "/collections", "/collection-bridal", "/portfolio", "/project-orbit-ring"])
    assert.ok(isShopHref(href), href);
  for (const href of ["/", "/about", "/gallery", "/shopping-guide", "/custom", "/projects-archive", "/portfolios"]) assert.ok(!isShopHref(href), href);
});

test("shop off: shop, collections and portfolio pages go, the brand pages stay", () => {
  const out = withoutShop(snapshot);
  assert.deepEqual(out.pages.map((p) => p.slug), ["/", "/about", "/designer", "/gallery", "/custom"]);
});

test("shop off: Home loses its collection and design sections and the Explore button, keeps the rest", () => {
  const home = withoutShop(snapshot).pages.find((p) => p.slug === "/")!;
  assert.equal(home.sections.length, blocks.home.length - 4);
  const out = pageHtml(home);
  assert.ok(!/data-wb-jw-|href="\/(collection|portfolio|project)/.test(out));
  assert.ok(out.includes("Commission a piece") && !out.includes("Explore the collection"));
  const about = pageHtml(withoutShop(snapshot).pages.find((p) => p.slug === "/about")!);
  assert.ok(!about.includes("Explore the collections") && about.includes("Our vision"));
});

test("shop off: header and footer keep only brand links, separators stay tidy", () => {
  const out = withoutShop(snapshot);
  const header = html(out.header);
  const footer = html(out.footer);
  assert.ok(!/href="\/(shop|account|collections|portfolio)/.test(header) && !header.includes("data-wb-cart-summary"));
  assert.ok(header.includes('href="/gallery"') && header.includes('href="/custom"'));
  assert.ok(!/href="\/(shop|refund-policy|account|collections|portfolio)/.test(footer));
  assert.match(footer, /Privacy policy<\/a> · <a href="\/terms-of-service"[^>]*>Terms &amp; conditions<\/a><\/span>/);
  assert.equal(stripShopHtml('<p>A · <a href="/shop">x</a></p>'), "<p>A</p>");
});
