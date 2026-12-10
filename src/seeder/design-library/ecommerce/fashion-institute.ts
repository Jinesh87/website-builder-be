import type { ThemeSettings } from "../../../modules/websites/types/site-content.types.js";
import type { TemplatePage, TemplateSection } from "../../../modules/websites/types/template.types.js";
import type { ThemeSeed } from "../themes.js";
import type { WebsiteTemplateSeed } from "../templates.js";
import { PREMIUM_BOUTIQUE } from "./premium-boutique.js";
import { FASHION_DESIGN } from "./fashion-institute.design.js";
import { FASHION_SHOP_DEFAULTS } from "./fashion-institute.products.js";

/**
 * "Fashion Institute": a fashion design and tailoring institute in the Fashion Institute design's own look (pages kept
 * as imported HTML) on top of the real shop. The online store, course fees, workshops and the application fee are
 * shop products (Shop → Products), so students pay through the shop checkout and the institute sees every payment in
 * Orders, with the student's name, phone and batch on the order line. Enquiry, admission and campus visit forms
 * arrive in Enquiries.
 */
export const FASHION_INSTITUTE_THEME: ThemeSeed = {
  name: "Atelier Ivory",
  settings: {
    fonts: { heading: "cormorant", body: "urbanist" },
    colors: {
      primary: "#1D1B19",
      secondary: "#9C7A45",
      background: "#F8F4ED",
      surface: "#ECE2D3",
      text: "#1D1B19",
      muted: "#6B645B",
    },
    radius: "none",
    cardStyle: "border",
    buttonStyle: "filled",
    containerWidth: 1240,
    sectionSpacing: "normal",
  } as ThemeSettings,
};

const { blocks } = FASHION_DESIGN;

function section(type: TemplateSection["type"], data: Record<string, unknown>, settings: Record<string, unknown> = {}): TemplateSection {
  return { type, hidden: false, settings: { background: "default", hideOnMobile: false, ...settings }, data } as TemplateSection;
}

function page(name: string, slug: string, pageType: TemplatePage["pageType"], sections: TemplateSection[] | undefined, showInNav = true): TemplatePage {
  if (!sections) throw new Error(`Fashion Institute design has no blocks for ${slug}`);
  return { name, slug, pageType, showInNav, sections };
}

const COURSES: Array<[string, string]> = [
  ["fashion-designing", "Fashion Designing"],
  ["tailoring", "Tailoring"],
  ["bridal-wear-designing", "Bridal Wear Designing"],
  ["blouse-churidar-stitching", "Blouse & Churidar Stitching"],
];
const WORKSHOPS: Array<[string, string]> = [
  ["saree-draping", "Saree Draping Styles"],
  ["blouse-masterclass", "Designer Blouse Masterclass"],
  ["upcycling", "Upcycling Old Garments"],
];

const product = page(
  "Product",
  "/product",
  "CUSTOM",
  [section("product_detail", { design: "split", backHref: "/shop", backLabel: "Online store", showStock: false, showDescription: true, showReturnPolicy: true, showCancellationPolicy: true })],
  false,
);

/** Login, account (cart, wishlist, orders and checkout) and policy pages come from the Premium template, with institute wording. */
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
    text: "Create an account to pay course fees, register for workshops and keep your receipts in one place.",
    highlights: ["Course fee receipts", "Workshop registrations", "Store orders and wishlist"],
    registerText: "Log in to see your fees, workshops and orders.",
  };
  return { ...item, data: { ...data, panel } } as TemplateSection;
});
const account = premiumPage("/account");
account.sections = account.sections.map((item) =>
  item.type === "account" ? ({ ...item, data: { ...(item.data as object), subheading: "Your course fees, workshops, orders and profile in one place." } } as TemplateSection) : item,
);
const policies = ["/refund-policy", "/privacy-policy", "/shipping-policy", "/terms-of-service"].map(premiumPage);

/** Built-in "Fashion Institute" website: courses, workshops, admissions and an online store through the shop. */
export const FASHION_INSTITUTE: WebsiteTemplateSeed = {
  key: "fashion-institute",
  name: "Fashion Institute",
  category: "E-commerce",
  description:
    "Fashion design and tailoring institute in ivory, charcoal and gold: courses with online fee payment, workshops with seat booking, online admission with application fee, student portfolio and gallery, campus visit requests and an online store with cart, checkout and student account.",
  themeName: FASHION_INSTITUTE_THEME.name,
  header: FASHION_DESIGN.header,
  footer: FASHION_DESIGN.footer,
  pages: [
    page("Home", "/", "HOME", blocks.home),
    page("About Us", "/about", "ABOUT", blocks.about),
    page("Courses", "/courses", "CUSTOM", blocks.courses),
    ...COURSES.map(([id, name]) => page(name, `/course-${id}`, "CUSTOM", blocks[`course:${id}`], false)),
    page("Student Portfolio", "/portfolio", "CUSTOM", blocks.portfolio),
    page("Gallery", "/gallery", "CUSTOM", blocks.gallery),
    page("Workshops & Events", "/workshops", "CUSTOM", blocks.workshops),
    ...WORKSHOPS.map(([id, name]) => page(name, `/workshop-${id}`, "CUSTOM", blocks[`workshop:${id}`], false)),
    page("Online Store", "/shop", "CUSTOM", blocks.shop),
    product,
    page("Contact Us", "/contact", "CONTACT", blocks.contact),
    page("Enquire", "/enquire", "CUSTOM", blocks.enquire, false),
    page("Apply", "/apply", "CUSTOM", blocks.apply, false),
    page("Campus Visit", "/visit", "CUSTOM", blocks.visit, false),
    login,
    account,
    ...policies,
  ],
  shopDefaults: FASHION_SHOP_DEFAULTS,
};
