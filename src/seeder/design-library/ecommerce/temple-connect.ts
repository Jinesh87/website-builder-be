import type { ThemeSettings } from "../../../modules/websites/types/site-content.types.js";
import type { TemplatePage, TemplateSection } from "../../../modules/websites/types/template.types.js";
import type { ThemeSeed } from "../themes.js";
import type { WebsiteTemplateSeed } from "../templates.js";
import { PREMIUM_BOUTIQUE } from "./premium-boutique.js";
import { TEMPLE_DESIGN } from "./temple-connect.design.js";
import { DONATION_GROUP, POOJA_GROUP, STORE_GROUP, TEMPLE_SHOP_DEFAULTS } from "./temple-connect.products.js";

/**
 * "Temple Connect": a temple website in the Temple Connect demo's own design (header, hero, festivals, gallery,
 * community and contact blocks kept as imported HTML) on top of the real shop. Poojas, the temple store and
 * donations are shop products (Shop → Products), so devotees pay through the shop checkout and the temple sees
 * every booking in Orders. Poojas ask for the birth star; donations offer fixed amounts.
 */
export const TEMPLE_CONNECT_THEME: ThemeSeed = {
  name: "Temple Maroon",
  settings: {
    fonts: { heading: "cormorant", body: "open-sans" },
    colors: {
      primary: "#7A1526",
      secondary: "#D6A23C",
      background: "#FBF6EC",
      surface: "#F3EAD7",
      text: "#2A1712",
      muted: "#6B5A4E",
    },
    radius: "lg",
    cardStyle: "border",
    buttonStyle: "filled",
    containerWidth: 1200,
    sectionSpacing: "normal",
  } as ThemeSettings,
};

const { blocks } = TEMPLE_DESIGN;

function section(type: TemplateSection["type"], data: Record<string, unknown>, settings: Record<string, unknown> = {}): TemplateSection {
  return { type, hidden: false, settings: { background: "default", hideOnMobile: false, ...settings }, data } as TemplateSection;
}

/** A row of live products from one shelf group, in the shop's grocery-style cards (photo, name, note, price, Add). */
function productRow(
  title: string,
  categoryGroup: string,
  limit: number,
  extra: { subtitle?: string; viewAll?: { label: string; href: string } } = {},
  settings: Record<string, unknown> = {},
): TemplateSection {
  return section(
    "products",
    {
      design: "featured-grid",
      cardStyle: "fresh",
      cardButton: "single",
      title,
      layout: "grid-4",
      limit,
      categoryGroup,
      ...(extra.subtitle ? { subtitle: extra.subtitle } : {}),
      ...(extra.viewAll ? { viewAllLink: extra.viewAll } : {}),
      detailBase: "/product",
      emptyMessage: "Add products in Shop → Products to show them here.",
    },
    { spacing: "compact", ...settings },
  );
}

function page(name: string, slug: string, pageType: TemplatePage["pageType"], sections: TemplateSection[], showInNav = true): TemplatePage {
  return { name, slug, pageType, showInNav, sections };
}

// The demo's "From the temple store" heading block is replaced by the live store row's own heading.
const [hero, festivalAndNews] = blocks.home;

const home = page("Home", "/", "HOME", [
  hero!,
  productRow("Offerings devotees choose most", POOJA_GROUP, 4, { viewAll: { label: "All poojas", href: "/poojas" } }),
  festivalAndNews!,
  productRow(
    "From the temple store",
    STORE_GROUP,
    4,
    {
      subtitle: "Blessed prasadam and traditional pooja essentials, packed by temple volunteers and shipped across India.",
      viewAll: { label: "Shop all", href: "/shop" },
    },
    { background: "surface" },
  ),
]);

const poojas = page("Poojas & Seva", "/poojas", "CUSTOM", [...blocks.poojas, productRow("Book an offering", POOJA_GROUP, 12)]);

const shop = page("Shop", "/shop", "CUSTOM", [
  ...blocks.shop,
  // Aisle page: shelf groups down the side (Temple store, Poojas & Seva, Donations), a block per category.
  section("products", { design: "aisle", cardStyle: "fresh", title: "Shop by category", layout: "grid-4", detailBase: "/product", emptyMessage: "New items are on their way." }),
]);

const product = page(
  "Product",
  "/product",
  "CUSTOM",
  [section("product_detail", { design: "split", backHref: "/shop", backLabel: "Temple store", showStock: false, showDescription: true, showReturnPolicy: true, showCancellationPolicy: true })],
  false,
);

const donate = page("Donate & CSR", "/donate", "CUSTOM", [...blocks.donate, productRow("Make an offering", DONATION_GROUP, 8)]);

/** Login, account (cart and checkout) and policy pages come from the Premium template, with temple wording. */
const premiumPage = (slug: string) => {
  const found = PREMIUM_BOUTIQUE.pages.find((item) => item.slug === slug);
  if (!found) throw new Error(`Premium template has no ${slug} page`);
  return structuredClone(found);
};
const login = premiumPage("/login");
login.sections = login.sections.map((item) => {
  const data = item.data as Record<string, unknown>;
  const panel = { ...(data.panel as Record<string, unknown>), text: "Create an account to book poojas, order prasadam and keep your receipts in one place.", highlights: ["Book poojas in your star", "Track prasadam orders", "Donation receipts"], registerText: "Log in to see your poojas, orders and donations." };
  return { ...item, data: { ...data, panel } } as TemplateSection;
});
const account = premiumPage("/account");
account.sections = account.sections.map((item) =>
  item.type === "account" ? ({ ...item, data: { ...(item.data as object), subheading: "Your poojas, orders, donations and profile in one place." } } as TemplateSection) : item,
);
const policies = ["/refund-policy", "/privacy-policy", "/shipping-policy", "/terms-of-service"].map(premiumPage);

/** Built-in "Temple Connect" temple website with poojas, store and donations through the shop. */
export const TEMPLE_CONNECT: WebsiteTemplateSeed = {
  key: "temple-connect",
  name: "Temple Connect",
  category: "E-commerce",
  description:
    "Kerala temple website in maroon and gold: illustrated hero, pooja booking by birth star, temple store, donations, festival calendar, gallery and contact, with a working cart, checkout and devotee account.",
  themeName: TEMPLE_CONNECT_THEME.name,
  header: TEMPLE_DESIGN.header,
  footer: TEMPLE_DESIGN.footer,
  pages: [
    home,
    page("About", "/about", "ABOUT", blocks.about),
    poojas,
    shop,
    product,
    page("Festivals", "/festivals", "CUSTOM", blocks.festivals),
    page("Gallery", "/gallery", "CUSTOM", blocks.gallery),
    donate,
    page("Contact", "/contact", "CONTACT", blocks.contact),
    login,
    account,
    ...policies,
  ],
  shopDefaults: TEMPLE_SHOP_DEFAULTS,
};
