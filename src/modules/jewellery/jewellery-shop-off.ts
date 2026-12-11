/**
 * Jewellery websites whose shop is off (website switch or the client's shop feature). Collections and the
 * design portfolio belong to the shop, so the live site keeps only its brand pages (home, about, designer,
 * gallery, custom design, contact, privacy, terms) and drops:
 * - the shop, product, login/account and refund/shipping pages, the wishlist / account / bag icons;
 * - the collections and portfolio pages, /collection-<id> and /project-<id>, and the Home sections listing them;
 * - every link to those pages (menu, footer, buttons).
 */
import * as cheerio from "cheerio";
import type { PublishSnapshot } from "../websites/types/website.types.js";

/** Pages only a shop needs. */
const SHOP_SLUGS = new Set([
  "/shop", "/product", "/login", "/account", "/cart", "/checkout", "/wishlist", "/refund-policy", "/shipping-policy",
  "/collections", "/collection", "/portfolio", "/project",
]);
const SHOP_SECTION_TYPES = new Set(["products", "product_detail", "auth", "account", "cart", "checkout"]);
/** Sections listing collections or designs (Home's Featured collections, Signature designs…). */
const LIST_MARK = /data-wb-jw-(collections|projects|cp|pp)[ =>]|data-wb-products=/;
/** Links into those pages, e.g. "/shop", "/account?panel=cart", "/product/ring", "/collection-bridal", "/project-orbit-ring". */
const SHOP_HREF =
  /^\/(?:(?:shop|product|login|account|cart|checkout|wishlist|refund-policy|shipping-policy|portfolio)(?=$|[/?#])|(?:collections?|project)(?=$|[/?#-]))/;
const HAS_SHOP_PART =
  /href="\/(shop|product|login|account|cart|checkout|wishlist|refund-policy|shipping-policy|collection|portfolio|project)|data-wb-cart-summary|data-wb-jw-p-shop|data-wb-jw-pp-shop/;
const SEPARATOR = /\s*[·|•]\s*$/;
const LEADING_SEPARATOR = /^\s*[·|•]\s*/;

type ImportedPart = { imported?: { html?: unknown } | null; menu?: unknown };
type Page = PublishSnapshot["pages"][number];
type Section = Page["sections"][number];

export function isShopHref(href: string): boolean {
  return SHOP_HREF.test(href.trim());
}

function sectionHtml(section: Section): string | null {
  const html = (section.data as { html?: unknown } | undefined)?.html;
  return section.type === "imported_html" && typeof html === "string" ? html : null;
}

function isShopPage(page: Page): boolean {
  if (SHOP_SLUGS.has(page.slug)) return true;
  return page.sections.some((section) => SHOP_SECTION_TYPES.has(section.type));
}

/** Removes the shop links / icons from one piece of imported HTML, with the "·" between footer links. */
export function stripShopHtml(html: string): string {
  if (!HAS_SHOP_PART.test(html)) return html;
  const $ = cheerio.load(html, null, false);
  $("[data-wb-cart-summary], [data-wb-jw-p-shop], [data-wb-jw-pp-shop]").remove();
  $("a[href]").each((_, el) => {
    if (!isShopHref($(el).attr("href") ?? "")) return;
    const prev = el.prev;
    const next = el.next;
    const parent = $(el).parent();
    if (prev?.type === "text" && SEPARATOR.test(prev.data)) prev.data = prev.data.replace(SEPARATOR, "");
    else if (next?.type === "text" && LEADING_SEPARATOR.test(next.data)) next.data = next.data.replace(LEADING_SEPARATOR, "");
    $(el).remove();
    // A button row left empty ("Explore the collections" was its only button) goes too.
    if (parent.length && !parent.is("nav") && parent.children().length === 0 && !parent.text().trim()) parent.remove();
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

/** The snapshot without its shop, collections and portfolio pages, sections, links and icons. */
export function withoutShop<S extends PublishSnapshot>(snapshot: S): S {
  return {
    ...snapshot,
    header: stripPart(snapshot.header),
    footer: stripPart(snapshot.footer),
    pages: snapshot.pages
      .filter((page) => !isShopPage(page))
      .map((page) => ({
        ...page,
        sections: page.sections.flatMap((section) => {
          const html = sectionHtml(section);
          if (html === null) return [section];
          if (LIST_MARK.test(html)) return [];
          const stripped = stripShopHtml(html);
          return [stripped === html ? section : ({ ...section, data: { ...(section.data as object), html: stripped } } as Section)];
        }),
      })),
  } as S;
}
