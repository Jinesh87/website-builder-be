import type { TempleSchedule } from "../../../modules/temple-schedule/temple-schedule.types.js";
import { festivalDaysFor, festivalSevaFor } from "./temple-connect.festival-sevas.js";
import type { TempleFestival, TempleProgramme } from "../../../modules/temple-schedule/temple-content.types.js";
import type { ThemeSettings } from "../../../modules/websites/types/site-content.types.js";
import type { TemplatePage, TemplateSection } from "../../../modules/websites/types/template.types.js";
import type { ThemeSeed } from "../themes.js";
import type { WebsiteTemplateSeed } from "../templates.js";
import { PREMIUM_BOUTIQUE } from "./premium-boutique.js";
import { env } from "../../../config/env.js";
import { TEMPLE_DESIGN } from "./temple-connect.design.js";
import { withHeroSlides } from "./temple-connect.hero-slides.js";
import { templeAbout } from "./temple-connect.about.js";

const TEMPLE_ASSETS = `${env.FRONTEND_URL}/template-assets/temple-connect`;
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

/** A festival of the starting calendar; photo and sponsors are optional (admin → Festivals). */
const fest = (date: string, name: string, description: string, button: string, image = "", sponsors: string[] = []): TempleFestival => ({
  date, moreDays: festivalDaysFor(name), name, description, button, product: festivalSevaFor(name), image, sponsors,
});

/** Starting festival calendar (the demo's); the temple edits it in admin → Festivals. */
const TEMPLE_FESTIVALS: TempleFestival[] = [
  fest("2026-12-26", "Mandala Pooja", "Close of the 41-day Mandala season with special poojas and Bhagavathi Seva.", "Sponsor ₹5,001", `${TEMPLE_ASSETS}/gallery/deepasthambham-lit.svg`, ["Mandala vilakku – Sri Narayanan & family", "Annadanam – Kokkaranikavu Devaswom"]),
  fest("2027-01-14", "Makaravilakku", "Lamps lit through the temple on Makara Sankranti evening.", "Sponsor ₹2,500"),
  fest("2027-02-12", "Annual Utsavam · Kodiyettam", "Flag hoisting begins eight days of festival, with Seeveli and cultural programmes.", "Sponsor ₹10,001", `${TEMPLE_ASSETS}/gallery/utsavam-procession.svg`, ["Day 1 – Sri Raman Nair & family", "Day 2 – Sreedevi Textiles", "Elephants – Temple Samithi"]),
  fest("2027-02-19", "Utsavam · Aarattu", "Holy procession to the temple pond and Aarattu; annadanam for all.", "Sponsor ₹10,001"),
  fest("2027-03-21", "Free health camp", "General medicine and eye check-up in the temple auditorium.", "Sponsor ₹1,001"),
  fest("2027-04-15", "Vishu Kani darshan", "Vishukkani from early morning; kaineettam for children.", "Sponsor ₹1,001"),
  fest("2027-10-08", "Navaratri begins", "Nine nights of Devi worship and music concerts.", "Sponsor ₹2,501", `${TEMPLE_ASSETS}/gallery/navaratri-kolu.svg`, []),
  fest("2027-10-16", "Vidyarambham", "Initiation of children into letters on Vijayadashami.", "Sponsor ₹501"),
];

/** A manual programme: the temple types the figures (linking a donation fund in admin makes it automatic). */
const manual = (p: Pick<TempleProgramme, "title" | "description" | "done" | "target" | "unit">): TempleProgramme => ({
  ...p,
  fundId: "",
  period: "month",
  perUnit: 0,
  offline: {},
});

/** Starting community programmes (the demo's); the temple edits them in admin → Community programmes. */
const TEMPLE_PROGRAMMES: TempleProgramme[] = [
  manual({ title: "Annadanam", description: "Free noon meal for devotees and families in need.", done: 3200, target: 4000, unit: "meals this month" }),
  manual({ title: "Vidya scholarships", description: "Fees and books for students from the village.", done: 38, target: 50, unit: "students supported" }),
  manual({ title: "Health camps", description: "Quarterly medical camps with local doctors.", done: 3, target: 4, unit: "camps this year" }),
  manual({ title: "Kavu conservation", description: "Protecting the sacred grove and pond.", done: 62, target: 100, unit: "% of plan done" }),
];

const { blocks } = TEMPLE_DESIGN;

function section(type: TemplateSection["type"], data: Record<string, unknown>, settings: Record<string, unknown> = {}): TemplateSection {
  return { type, hidden: false, settings: { background: "default", hideOnMobile: false, ...settings }, data } as TemplateSection;
}

function page(name: string, slug: string, pageType: TemplatePage["pageType"], sections: TemplateSection[], showInNav = true): TemplatePage {
  return { name, slug, pageType, showInNav, sections };
}

// The demo's own pooja cards, pooja list + booking form, store grid (search, sort, categories) and donation form are
// kept; the live page fills them from the shop's products (frontend site-kit/shop-design-hooks).
// The banner is a picture slider: temple, Devi and festivals, each with its own words (one picture = plain banner).
const [banner, ...homeRest] = blocks.home;
const home = page("Home", "/", "HOME", banner ? [withHeroSlides(banner, TEMPLE_ASSETS), ...homeRest] : blocks.home);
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
  // Call / WhatsApp buttons on every page; they show once the temple's numbers are added in the footer settings.
  footer: { ...TEMPLE_DESIGN.footer, floatingContact: { enabled: true, side: "right" } },
  pages: [
    home,
    // About as the requirement sheet asks: "Our history" (each step beside its picture), four administrators with photos, customs + timings hidden.
    page("About", "/about", "ABOUT", templeAbout(blocks.about, TEMPLE_ASSETS)),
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
  templeFestivals: TEMPLE_FESTIVALS,
  templeProgrammes: TEMPLE_PROGRAMMES,
};
