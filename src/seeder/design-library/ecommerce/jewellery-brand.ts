import type { ThemeSettings } from "../../../modules/websites/types/site-content.types.js";
import type { TemplatePage, TemplateSection } from "../../../modules/websites/types/template.types.js";
import type { ThemeSeed } from "../themes.js";
import type { WebsiteTemplateSeed } from "../templates.js";
import { PREMIUM_BOUTIQUE } from "./premium-boutique.js";
import { JEWEL_DESIGN } from "./jewellery-brand.design.js";
import { JEWELLERY_SHOP_DEFAULTS } from "./jewellery-brand.products.js";

/**
 * "Jewellery Brand": a fine-jewellery designer's brand site in the Jewellery Brand design's own look (pages kept as
 * imported HTML) on top of the real shop. Collections and the design portfolio are managed in Shop → Collections /
 * Portfolio and each gets its own page (/collection-<id>, /project-<id>); a design can link to the shop product made
 * from it. Custom-design enquiries and contact messages arrive in Enquiries.
 */
export const JEWELLERY_BRAND_THEME: ThemeSeed = {
  name: "Atelier Gold",
  settings: {
    fonts: { heading: "cormorant", body: "urbanist" },
    colors: {
      primary: "#1F1C1A",
      secondary: "#B8955A",
      background: "#FAF6EE",
      surface: "#F3EAD9",
      text: "#1F1C1A",
      muted: "#7A5C43",
    },
    radius: "none",
    cardStyle: "border",
    buttonStyle: "filled",
    containerWidth: 1240,
    sectionSpacing: "normal",
  } as ThemeSettings,
};

const { blocks } = JEWEL_DESIGN;

function section(type: TemplateSection["type"], data: Record<string, unknown>, settings: Record<string, unknown> = {}): TemplateSection {
  return { type, hidden: false, settings: { background: "default", hideOnMobile: false, ...settings }, data } as TemplateSection;
}

function page(name: string, slug: string, pageType: TemplatePage["pageType"], sections: TemplateSection[] | undefined, showInNav = true): TemplatePage {
  if (!sections) throw new Error(`Jewellery Brand design has no blocks for ${slug}`);
  return { name, slug, pageType, showInNav, sections };
}

const product = page(
  "Product",
  "/product",
  "CUSTOM",
  [section("product_detail", { design: "split", backHref: "/shop", backLabel: "Shop", showStock: true, showDescription: true, showReturnPolicy: true, showCancellationPolicy: true })],
  false,
);

/** Login, account (bag, wishlist, orders and checkout) and the refund / shipping policies come from the Premium template. */
const premiumPage = (slug: string) => {
  const found = PREMIUM_BOUTIQUE.pages.find((item) => item.slug === slug);
  if (!found) throw new Error(`Premium template has no ${slug} page`);
  return structuredClone(found);
};
const login = premiumPage("/login");
login.sections = login.sections.map((item) => {
  const data = item.data as Record<string, unknown>;
  const panel = {
    ...(data.panel as Record<string, unknown>),
    text: "Create an account to save pieces to your wishlist, check out faster and follow your orders.",
    highlights: ["Wishlist of saved pieces", "Order history and tracking", "Saved delivery address"],
    registerText: "Log in to see your wishlist and orders.",
  };
  return { ...item, data: { ...data, panel } } as TemplateSection;
});
const account = premiumPage("/account");
account.sections = account.sections.map((item) =>
  item.type === "account" ? ({ ...item, data: { ...(item.data as object), subheading: "Your orders, wishlist and saved address in one place." } } as TemplateSection) : item,
);

/** Built-in "Jewellery Brand" website: collections, design portfolio, custom commissions and an online shop. */
export const JEWELLERY_BRAND: WebsiteTemplateSeed = {
  key: "jewellery-brand",
  name: "Jewellery Brand",
  category: "E-commerce",
  description:
    "Fine-jewellery designer brand in ivory, charcoal and gold: collections and a design portfolio (sketches, CAD, finished pieces) with their own pages, designer profile, gallery, custom-design enquiries and an online shop with ring sizes, metals, cart, checkout and customer account.",
  themeName: JEWELLERY_BRAND_THEME.name,
  header: JEWEL_DESIGN.header,
  footer: JEWEL_DESIGN.footer,
  pages: [
    page("Home", "/", "HOME", blocks.home),
    page("About", "/about", "ABOUT", blocks.about),
    page("Designer", "/designer", "CUSTOM", blocks.designer),
    page("Collections", "/collections", "CUSTOM", blocks.collections),
    // One collection page and one design page: the live site shows /collection-<id> and /project-<id> with them,
    // filled with that collection / design from admin (Shop → Collections / Portfolio).
    page("Collection", "/collection", "CUSTOM", blocks.collection, false),
    page("Portfolio", "/portfolio", "CUSTOM", blocks.portfolio),
    page("Design", "/project", "CUSTOM", blocks.project, false),
    page("Gallery", "/gallery", "CUSTOM", blocks.gallery),
    page("Shop", "/shop", "CUSTOM", blocks.shop),
    product,
    page("Custom Design", "/custom", "CUSTOM", blocks.custom),
    page("Contact", "/contact", "CONTACT", blocks.contact),
    login,
    account,
    page("Privacy Policy", "/privacy-policy", "CUSTOM", blocks["privacy-policy"], false),
    page("Terms & Conditions", "/terms-of-service", "CUSTOM", blocks["terms-of-service"], false),
    premiumPage("/refund-policy"),
    premiumPage("/shipping-policy"),
  ],
  shopDefaults: JEWELLERY_SHOP_DEFAULTS,
};
