/**
 * Jewellery websites whose shop is off (website switch or the client's shop feature): the live site keeps
 * its collections, portfolio, gallery and contact pages, and drops everything about buying — the shop,
 * product, login/account and refund/shipping pages, the wishlist / account / bag icons and the links to them.
 */
import * as cheerio from "cheerio";
import type { PublishSnapshot } from "../websites/types/website.types.js";

/** Pages only a shop needs. */
const SHOP_SLUGS = new Set(["/shop", "/product", "/login", "/account", "/cart", "/checkout", "/wishlist", "/refund-policy", "/shipping-policy"]);
const SHOP_SECTION_TYPES = new Set(["products", "product_detail", "auth", "account", "cart", "checkout"]);
/** Links into those pages, e.g. "/shop", "/account?panel=cart", "/product/lumiere-solitaire-ring". */
const SHOP_HREF = /^\/(shop|product|login|account|cart|checkout|wishlist|refund-policy|shipping-policy)(?=$|[/?#])/;
const SEPARATOR = /\s*[·|•]\s*$/;
const LEADING_SEPARATOR = /^\s*[·|•]\s*/;

type ImportedPart = { imported?: { html?: unknown } | null; menu?: unknown };
type Section = PublishSnapshot["pages"][number]["sections"][number];

export function isShopHref(href: string): boolean {
  return SHOP_HREF.test(href.trim());
}

function isShopPage(page: PublishSnapshot["pages"][number]): boolean {
  if (SHOP_SLUGS.has(page.slug)) return true;
  return page.sections.some((section: Section) => {
    if (SHOP_SECTION_TYPES.has(section.type)) return true;
    const html = (section.data as { html?: unknown } | undefined)?.html;
    return section.type === "imported_html" && typeof html === "string" && html.includes("data-wb-products=");
  });
}

/** Removes the shop links / icons from one piece of imported HTML, with the "·" between footer links. */
export function stripShopHtml(html: string): string {
  if (!/href="\/(shop|product|login|account|cart|checkout|wishlist|refund-policy|shipping-policy)|data-wb-cart-summary|data-wb-jw-p-shop|data-wb-jw-pp-shop/.test(html)) return html;
  const $ = cheerio.load(html, null, false);
  $("[data-wb-cart-summary], [data-wb-jw-p-shop], [data-wb-jw-pp-shop]").remove();
  $("a[href]").each((_, el) => {
    if (!isShopHref($(el).attr("href") ?? "")) return;
    const prev = el.prev;
    const next = el.next;
    if (prev?.type === "text" && SEPARATOR.test(prev.data)) prev.data = prev.data.replace(SEPARATOR, "");
    else if (next?.type === "text" && LEADING_SEPARATOR.test(next.data)) next.data = next.data.replace(LEADING_SEPARATOR, "");
    $(el).remove();
  });
  return $.html();
}

function stripPart<T>(part: T): T {
  if (!part || typeof part !== "object") return part;
  const value = part as ImportedPart;
  const html = value.imported?.html;
  const menu = Array.isArray(value.menu)
    ? value.menu.filter((item) => !isShopHref(String((item as { href?: unknown })?.href ?? "")))
    : value.menu;
  return {
    ...value,
    ...(Array.isArray(value.menu) ? { menu } : {}),
    ...(typeof html === "string" ? { imported: { ...value.imported, html: stripShopHtml(html) } } : {}),
  } as T;
}

/** The snapshot without its shop pages, links and icons. */
export function withoutShop<S extends PublishSnapshot>(snapshot: S): S {
  return {
    ...snapshot,
    header: stripPart(snapshot.header),
    footer: stripPart(snapshot.footer),
    pages: snapshot.pages
      .filter((page) => !isShopPage(page))
      .map((page) => ({
        ...page,
        sections: page.sections.map((section) => {
          const data = section.data as { html?: unknown } | undefined;
          if (section.type !== "imported_html" || typeof data?.html !== "string") return section;
          const html = stripShopHtml(data.html);
          return html === data.html ? section : ({ ...section, data: { ...data, html } } as typeof section);
        }),
      })),
  } as S;
}
