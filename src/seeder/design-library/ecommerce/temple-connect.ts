import type { TempleSchedule } from "../../../modules/temple-schedule/temple-schedule.types.js";
import type { ThemeSettings } from "../../../modules/websites/types/site-content.types.js";
import type { TemplatePage, TemplateSection } from "../../../modules/websites/types/template.types.js";
import type { ThemeSeed } from "../themes.js";
import type { WebsiteTemplateSeed } from "../templates.js";
import { PREMIUM_BOUTIQUE } from "./premium-boutique.js";
import { TEMPLE_DESIGN } from "./temple-connect.design.js";
import { TEMPLE_SHOP_DEFAULTS } from "./temple-connect.products.js";

/**
 * "Temple Connect": a temple website in the Temple Connect demo's own design (header, hero, festivals, gallery,
 * community and contact blocks kept as imported HTML) on top of the real shop. Poojas, the temple store and
 * donations are shop products (Shop → Products), so devotees pay through the shop checkout and the temple sees
 * every booking in Orders. Poojas ask for the birth star; donations offer fixed amounts. The pooja and donation forms save the devotee's name,
 * date and prasadam choice with the cart line, so the temple sees them on the order.
 */
export const TEMPLE_CONNECT_THEME: ThemeSeed = {
  name: "Temple Maroon",
  settings: {
    fonts: { heading: "marcellus", body: "mukta" },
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

/** Starting timings (the demo's); the temple edits them in admin → Temple schedule. */
const TEMPLE_SCHEDULE: TempleSchedule = {
  darshan: "5:00 am – 11:00 am · 5:00 pm – 8:00 pm",
  title: "Daily pooja schedule",
  rows: [
    { time: "4:30 am", name: "Palli unarthal · temple opens" },
    { time: "5:00 am", name: "Nirmalyam darshan" },
    { time: "5:30 am", name: "Abhishekam & Usha pooja" },
    { time: "7:30 am", name: "Ethirthu pooja" },
    { time: "10:30 am", name: "Ucha pooja" },
    { time: "11:00 am", name: "Nada closes" },
    { time: "5:00 pm", name: "Nada opens" },
    { time: "6:30 pm", name: "Deeparadhana" },
    { time: "7:30 pm", name: "Athazha pooja · nada closes" },
  ],
  note: "Timings change during festivals and eclipses.",
};

const { blocks } = TEMPLE_DESIGN;

function section(type: TemplateSection["type"], data: Record<string, unknown>, settings: Record<string, unknown> = {}): TemplateSection {
  return { type, hidden: false, settings: { background: "default", hideOnMobile: false, ...settings }, data } as TemplateSection;
}

function page(name: string, slug: string, pageType: TemplatePage["pageType"], sections: TemplateSection[], showInNav = true): TemplatePage {
  return { name, slug, pageType, showInNav, sections };
}

// The demo's own pooja cards, pooja list + booking form, store grid (search, sort, categories) and donation form are
// kept; the live page fills them from the shop's products (frontend site-kit/shop-design-hooks).
const home = page("Home", "/", "HOME", blocks.home);
const poojas = page("Poojas & Seva", "/poojas", "CUSTOM", blocks.poojas);
const shop = page("Shop", "/shop", "CUSTOM", blocks.shop);

const product = page(
  "Product",
  "/product",
  "CUSTOM",
  [section("product_detail", { design: "split", backHref: "/shop", backLabel: "Temple store", showStock: false, showDescription: true, showReturnPolicy: true, showCancellationPolicy: true })],
  false,
);

const donate = page("Donate & CSR", "/donate", "CUSTOM", blocks.donate);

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
  templeSchedule: TEMPLE_SCHEDULE,
};
