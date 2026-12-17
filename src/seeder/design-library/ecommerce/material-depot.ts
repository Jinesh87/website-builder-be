import type { ThemeSettings } from "../../../modules/websites/types/site-content.types.js";
import type { TemplatePage, TemplateSection } from "../../../modules/websites/types/template.types.js";
import type { ThemeSeed } from "../themes.js";
import type { WebsiteTemplateSeed } from "../templates.js";
import { PREMIUM_BOUTIQUE } from "./premium-boutique.js";
import { DEPOT_DESIGN } from "./material-depot.design.js";
import { DEPOT_SHOP_DEFAULTS } from "./material-depot.products.js";

/**
 * "Material Depot": a building and interior materials supplier in the Cochin Material Depot design (pages kept as
 * imported HTML) on top of the real shop. Each product either shows its price with Add to bag or asks for a quote
 * (Shop → Products → price display; Shop → Settings sets the default). Quote products go into the design's quote
 * basket (site-export quote-basket-runtime.js), which is sent from Request a Quote as one enquiry; bulk and contact
 * enquiries arrive in Enquiries too.
 */
export const MATERIAL_DEPOT_THEME: ThemeSeed = {
  name: "Depot Navy",
  settings: {
    fonts: { heading: "archivo", body: "archivo" },
    colors: {
      primary: "#10295A",
      secondary: "#F26B1D",
      background: "#FFFFFF",
      surface: "#F0F2F5",
      text: "#16213A",
      muted: "#56607A",
    },
    radius: "sm",
    cardStyle: "border",
    buttonStyle: "filled",
    containerWidth: 1280,
    sectionSpacing: "normal",
  } as ThemeSettings,
};

const { blocks } = DEPOT_DESIGN;

const CATEGORY_PAGES: Array<[string, string]> = [
  ["PVC Products & Boxes", "pvc-products"],
  ["Interior Materials", "interior-materials"],
  ["Plywood & Boards", "plywood-boards"],
  ["Laminates & Decorative Panels", "laminates-panels"],
  ["Hardware & Fittings", "hardware-fittings"],
  ["Construction Accessories", "construction-accessories"],
  ["Adhesives & Sealants", "adhesives-sealants"],
  ["Ceiling & Partition Materials", "ceiling-partition"],
  ["Electrical Accessories", "electrical-accessories"],
  ["Other Building Materials", "other-materials"],
];

function section(type: TemplateSection["type"], data: Record<string, unknown>, settings: Record<string, unknown> = {}): TemplateSection {
  return { type, hidden: false, settings: { background: "default", hideOnMobile: false, ...settings }, data } as TemplateSection;
}

function page(name: string, slug: string, pageType: TemplatePage["pageType"], sections: TemplateSection[] | undefined, showInNav = true): TemplatePage {
  if (!sections) throw new Error(`Material Depot design has no blocks for ${slug}`);
  return { name, slug, pageType, showInNav, sections };
}

/**
 * Product page from the design (gallery, option dropdowns, unit, quantity, requirements, specifications), filled with
 * the live product by site-export product-page-runtime.js. The hidden built-in product block keeps /product/<name>
 * addresses and the product's page title working.
 */
const product = page(
  "Product",
  "/product",
  "CUSTOM",
  [
    { ...section("product_detail", { design: "split", backHref: "/products", backLabel: "All products", showStock: false }), hidden: true },
    ...(blocks.product ?? []),
  ],
  false,
);

/** Login, account (cart, wishlist, orders and checkout) and the refund / shipping policies come from the Premium template. */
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
    text: "Create an account to order materials online, follow your deliveries and reorder in a few taps.",
    highlights: ["Order history and tracking", "Saved site and delivery addresses", "Faster checkout"],
    registerText: "Log in to see your bag and orders.",
  };
  return { ...item, data: { ...data, panel } } as TemplateSection;
});
const account = premiumPage("/account");
account.sections = account.sections.map((item) =>
  item.type === "account"
    ? ({
        ...item,
        data: { ...(item.data as object), subheading: "Your orders, bag and saved addresses in one place.", cartLabel: "Bag", emptyCartText: "Your bag is empty." },
      } as TemplateSection)
    : item,
);

/** Built-in "Material Depot" website: building materials catalogue with buy-online and request-a-quote products. */
export const MATERIAL_DEPOT: WebsiteTemplateSeed = {
  key: "material-depot",
  name: "Material Depot",
  category: "E-commerce",
  description:
    "Building and interior materials supplier in navy and orange: 10 material categories with their own pages, searchable catalogue, product pages with specifications, products that sell online with cart and checkout or ask for a quote instead, bulk-order enquiry form, industries served and contact page.",
  themeName: MATERIAL_DEPOT_THEME.name,
  header: DEPOT_DESIGN.header,
  footer: DEPOT_DESIGN.footer,
  pages: [
    page("Home", "/", "HOME", blocks.home),
    page("About Us", "/about", "ABOUT", blocks.about),
    page("Products", "/products", "CUSTOM", blocks.products),
    page("Product Categories", "/categories", "CUSTOM", blocks.categories),
    ...CATEGORY_PAGES.map(([name, slug]) => page(name, `/${slug}`, "CUSTOM", blocks[slug], false)),
    product,
    page("Quote Basket", "/quote-basket", "CUSTOM", blocks["quote-basket"], false),
    page("Request a Quote", "/request-quote", "CUSTOM", blocks["request-quote"], false),
    page("Wholesale & Bulk Orders", "/bulk-enquiry", "CUSTOM", blocks["bulk-enquiry"]),
    page("Industries We Serve", "/industries", "CUSTOM", blocks.industries),
    page("Contact Us", "/contact", "CONTACT", blocks.contact),
    login,
    account,
    page("Privacy Policy", "/privacy-policy", "CUSTOM", blocks["privacy-policy"], false),
    page("Terms & Conditions", "/terms-of-service", "CUSTOM", blocks["terms-and-conditions"], false),
    premiumPage("/refund-policy"),
    premiumPage("/shipping-policy"),
  ],
  shopDefaults: DEPOT_SHOP_DEFAULTS,
};
