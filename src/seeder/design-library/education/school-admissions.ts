import type { ThemeSettings } from "../../../modules/websites/types/site-content.types.js";
import { ADMISSION_FEE, APPLICATION_FEE, FEE_CATEGORY, FEE_GROUP, payable } from "../../../modules/school/school.types.js";
import type { TemplatePage, TemplateSection } from "../../../modules/websites/types/template.types.js";
import type { BusinessTemplate } from "../business/build.js";
import { PREMIUM_BOUTIQUE } from "../ecommerce/premium-boutique.js";
import type { TemplateSampleProduct, TemplateShopDefaults } from "../templates.js";
import { SCHOOL_DESIGN } from "./school-admissions.design.js";
import { SCHOOL_CONTENT } from "./school-admissions.content.js";

/**
 * "School Admissions": a CBSE school website (pages kept as imported HTML). The school runs admissions, campus visits, seats, downloads, news and the admission letter in Shop (backend
 * modules/school); parents follow them in the Parent Portal or on Track Application. Fees are set per class there too;
 * hidden shop products carry them, so parents pay through the shop checkout and the school sees every payment, with the
 * student and class, in Orders.
 */
const { blocks } = SCHOOL_DESIGN;

const CLASSES = SCHOOL_CONTENT.classes;

const FEE_PICTURE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#dff3f2"/><path d="M200 90 60 150l140 60 140-60z" fill="#12305a"/><path d="M115 185v65c0 24 38 44 85 44s85-20 85-44v-65l-85 36z" fill="#0f8b8d"/><path d="M325 158v78" stroke="#f6b93b" stroke-width="8" stroke-linecap="round"/><circle cx="325" cy="246" r="12" fill="#f6b93b"/></svg>`;

const fee = (name: string, prices: number[], description: string): TemplateSampleProduct => ({
  name,
  category: FEE_CATEGORY,
  price: prices[0]!,
  stock: 1000,
  description,
  needsDelivery: false,
  image: { fileName: "school-admissions-fee.svg", svg: FEE_PICTURE },
  option: { name: "Class", values: CLASSES.map((c) => c.name), prices },
});

const shopDefaults: TemplateShopDefaults = {
  hideStockCount: true,
  categories: [{ name: FEE_CATEGORY, group: FEE_GROUP, sortOrder: 1 }],
  products: [
    fee(APPLICATION_FEE, CLASSES.map((c) => payable(c).application), "Paid once with the admission application. Non-refundable."),
    fee(ADMISSION_FEE, CLASSES.map((c) => payable(c).admission), "One-time fee with the registration fee included, paid after the school approves the application."),
  ],
};

function page(name: string, slug: string, pageType: TemplatePage["pageType"] = "CUSTOM", showInNav = true, block = slug.slice(1)): TemplatePage {
  const sections = blocks[block];
  if (!sections) throw new Error(`School Admissions design has no blocks for ${block}`);
  return { name, slug, pageType, showInNav, sections };
}

/** Cart, checkout and account pages come from the Premium template, with school wording. */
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
    text: "Create a parent account with the email address you apply with. Your applications show there by themselves.",
    highlights: ["Application stage and documents", "Messages with the admission office", "Fee receipts and admission letter"],
    registerText: "Log in to follow your child's admission.",
  };
  const login = { ...(data.login as object), subheading: "Log in to follow your child's admission." };
  return { ...item, data: { ...data, login, panel, successLink: { ...(data.successLink as object), href: "/parent-portal" } } } as unknown as TemplateSection;
});
const account = premiumPage("/account");
account.sections = account.sections.map((item) =>
  item.type === "account"
    ? ({
        ...item,
        data: {
          ...(item.data as object),
          subheading: "Your fee payments, receipts and profile in one place.",
          emptyOrdersText: "You haven't paid any fees yet.",
          emptyCartText: "No fees added yet.",
          guestText: "Your fee payments and profile are only shown when you are signed in.",
          showWishlist: false,
          // A school has no shop page.
          shopHref: "/pay-fees",
          shopLinkLabel: "Pay a fee",
        },
      } as unknown as TemplateSection)
    : item,
);
/** Fee names in the cart link here. */
const product: TemplatePage = {
  name: "Fee",
  slug: "/product",
  pageType: "CUSTOM",
  showInNav: false,
  sections: [
    {
      type: "product_detail",
      hidden: false,
      settings: { background: "default", hideOnMobile: false },
      data: { design: "split", backHref: "/pay-fees", backLabel: "School fees", showStock: false, showDescription: true },
    } as TemplateSection,
  ],
};

export const SCHOOL_ADMISSIONS: BusinessTemplate = {
  theme: {
    name: "School Navy",
    settings: {
      fonts: { heading: "lexend", body: "nunito" },
      colors: { primary: "#12305A", secondary: "#0F8B8D", background: "#FFFFFF", surface: "#F4F8FB", text: "#14213D", muted: "#5B6B82" },
      radius: "lg",
      cardStyle: "border",
      buttonStyle: "filled",
      containerWidth: 1240,
      sectionSpacing: "normal",
    } as ThemeSettings,
  },
  template: {
    key: "school-admissions",
    name: "School Admissions",
    category: "Education",
    description:
      "CBSE school in navy, teal and yellow: programmes from kindergarten to Class XII, step-by-step online admission with document upload, age eligibility check, application tracking, online fee payment, campus visit requests, news, gallery, transport, downloads and mandatory disclosure.",
    themeName: "School Navy",
    header: SCHOOL_DESIGN.header,
    footer: SCHOOL_DESIGN.footer,
    pages: [
      page("Home", "/", "HOME", true, "home"),
      page("About Us", "/about", "ABOUT"),
      page("Vision & Mission", "/vision-mission"),
      page("Principal's Message", "/principal-message"),
      page("School Management", "/school-management"),
      page("Faculty", "/faculty"),
      page("Academic Programmes", "/academic-programmes"),
      page("Kindergarten", "/programme-kindergarten"),
      page("Primary School", "/programme-primary"),
      page("Middle School", "/programme-middle"),
      page("Secondary School", "/programme-secondary"),
      page("Senior Secondary", "/programme-senior"),
      page("Downloads & Circulars", "/downloads"),
      page("Admission Procedure", "/admission-procedure"),
      page("Admission Eligibility", "/admission-eligibility"),
      page("Fee Structure", "/fee-structure"),
      page("Online Application", "/apply-online"),
      page("Admission Enquiry", "/admission-enquiry"),
      page("Book a Campus Visit", "/book-campus-visit"),
      page("Track Application", "/track-application"),
      page("Pay School Fees", "/pay-fees"),
      page("Parent Portal", "/parent-portal"),
      page("School Prospectus", "/prospectus"),
      page("Infrastructure & Facilities", "/infrastructure"),
      page("School Transportation", "/transport"),
      page("Sports & Activities", "/sports-activities"),
      page("Achievements", "/achievements"),
      page("News & Events", "/news-events"),
      page("Gallery", "/gallery"),
      page("Mandatory Disclosure", "/mandatory-disclosure"),
      page("Contact Us", "/contact", "CONTACT"),
      product,
      login,
      account,
      page("Privacy Policy", "/privacy-policy", "CUSTOM", false),
      page("Terms & Conditions", "/terms-of-service", "CUSTOM", false, "terms-conditions"),
      premiumPage("/refund-policy"),
    ],
    shopDefaults,
    schoolContent: SCHOOL_CONTENT,
  },
};
