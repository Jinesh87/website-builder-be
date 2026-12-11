import assert from "node:assert/strict";
import { test } from "node:test";
import { JEWEL_DESIGN } from "../../seeder/design-library/ecommerce/jewellery-brand.design.js";
import type { PublishSnapshot } from "../websites/types/website.types.js";
import { isShopHref, stripShopHtml, withoutShop } from "./jewellery-shop-off.js";

const { blocks } = JEWEL_DESIGN;
const html = (part: unknown) => String((part as { imported: { html: string } }).imported.html);
const snapshot = {
  header: JEWEL_DESIGN.header,
  footer: JEWEL_DESIGN.footer,
  pages: [
    ...Object.entries({ "/": "home", "/portfolio": "portfolio", "/project": "project", "/shop": "shop", "/custom": "custom" }).map(([slug, key]) => ({ name: key, slug, sections: blocks[key] })),
    { name: "Product", slug: "/product", sections: [{ type: "product_detail", data: {} }] },
    { name: "Refunds", slug: "/refund-policy", sections: [{ type: "rich_text", data: {} }] },
  ],
} as unknown as PublishSnapshot;

test("shop links are recognised, other links are not", () => {
  for (const href of ["/shop", "/account?panel=cart", "/product/lumiere-ring", "/refund-policy"]) assert.ok(isShopHref(href), href);
  for (const href of ["/project-lumiere", "/portfolio", "/shopping-guide", "/custom"]) assert.ok(!isShopHref(href), href);
});

test("shop off: shop pages go, the rest stay", () => {
  const out = withoutShop(snapshot);
  assert.deepEqual(out.pages.map((p) => p.slug), ["/", "/portfolio", "/project", "/custom"]);
});

test("shop off: header icons, Shop links and footer order links go, separators stay tidy", () => {
  const out = withoutShop(snapshot);
  const header = html(out.header);
  const footer = html(out.footer);
  assert.ok(!/href="\/(shop|account)/.test(header) && !header.includes("data-wb-cart-summary"));
  assert.ok(header.includes('href="/portfolio"') && header.includes('href="/custom"'));
  assert.ok(!/href="\/(shop|refund-policy|account)/.test(footer));
  assert.match(footer, /Privacy policy<\/a> · <a href="\/terms-of-service"[^>]*>Terms &amp; conditions<\/a><\/span>/);
});

test("shop off: the design page loses its View in shop button", () => {
  const page = withoutShop(snapshot).pages.find((p) => p.slug === "/project")!;
  const out = page.sections.map((s) => (s.data as { html?: string }).html ?? "").join("");
  assert.ok(!out.includes("data-wb-jw-pp-shop") && out.includes("data-wb-jw-pp-similar"));
  assert.equal(stripShopHtml('<p>A · <a href="/shop">x</a></p>'), "<p>A</p>");
});
