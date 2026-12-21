import type { TempleSchedule } from "../../modules/temple-schedule/temple-schedule.types.js";
import type { TempleFestival, TempleProgramme } from "../../modules/temple-schedule/temple-content.types.js";
import type { SchoolContent } from "../../modules/school/school.types.js";
import type { InstituteCourse, InstituteWorkshop } from "../../modules/institute/institute.types.js";
import type {
  TemplateFooter,
  TemplateHeader,
  TemplatePage,
} from "../../modules/websites/types/template.types.js";
import { BUSINESS_TEMPLATES } from "./business/index.js";
import { ECOMMERCE_TEMPLATES } from "./ecommerce/index.js";
import { EDUCATION_TEMPLATES } from "./education/index.js";
import { LANDING_TEMPLATES } from "./landing/index.js";
import { PORTFOLIO_TEMPLATES } from "./portfolio/index.js";
import type { DeliverySlotsConfig } from "../../modules/shop/utils/shop-delivery-slots.js";

/** Shop settings a website made from this template starts with (the owner can change them later). */
export type TemplateShopDefaults = {
  codEnabled?: boolean;
  /** Words on the button of products whose price is on request (Shop → Settings); default "request". */
  priceRequestLabel?: "request" | "enquire" | "quote";
  deliverySlots?: DeliverySlotsConfig;
  /** Areas for the "Deliver to" picker. */
  deliveryAreas?: { name: string; pincode?: string }[];
  /** Shop categories created with the website (name, shelf group, tile note, order). */
  categories?: { name: string; group?: string; note?: string; sortOrder?: number }[];
  /** Hide "Only N left" on the live site (services such as poojas or donations have no real stock). */
  hideStockCount?: boolean;
  /** Quote basket on: quote products are collected and sent as one enquiry (Material Depot). */
  quoteBasket?: boolean;
  /** Cart off from the start: products are asked about, never bought online. */
  noCart?: boolean;
  /** Sample products created with the website so it looks complete; the owner edits or deletes them. */
  products?: TemplateSampleProduct[];
};

/** One sample product. Price in rupees. */
export type TemplateSampleProduct = {
  name: string;
  category: string;
  price: number;
  description?: string;
  /** Units in stock for each variant. */
  stock: number;
  /** One choice the buyer makes (e.g. Birth star). Same price for every value unless `prices` says otherwise. */
  option?: { name: string; values: string[]; prices?: number[] };
  /** Further choices after `option` (e.g. Metal after Size); with them every combination has `price`. */
  moreOptions?: { name: string; values: string[] }[];
  /** Details table on the product page, e.g. [{ label: "Metal", value: "18k gold" }]. */
  details?: { label: string; value: string }[];
  /**
   * Product photo saved to the website's media library: an SVG drawing, or a photo at a public URL (the template's
   * own pictures on the frontend). Products sharing a fileName share it.
   */
  image?: { fileName: string; svg: string } | { fileName: string; url: string };
  /** False for course fees, workshop seats and the like: checkout skips the delivery address. Default true. */
  needsDelivery?: boolean;
  /** "request": the price stays hidden and the product asks for a price / quote; "show": always priced. Default follows the shop. */
  priceMode?: "show" | "request";
};

/**
 * A made-up product card the template's preview and gallery show on its product sections. Preview only:
 * websites made from the template don't get it. Super Admin adds its picture in Change pictures.
 */
export type TemplatePreviewProduct = { name: string; category: string; price: number; description: string };

export type WebsiteTemplateSeed = {
  key: string;
  name: string;
  category: string;
  description: string;
  themeName: string;
  header: TemplateHeader;
  footer: TemplateFooter;
  pages: TemplatePage[];
  shopDefaults?: TemplateShopDefaults;
  /** Cards for the preview's product sections in place of the generic samples (tee, tote, mug…). */
  previewProducts?: TemplatePreviewProduct[];
  /** Temple templates: the starting daily pooja schedule, managed in admin (Temple schedule tab). */
  templeSchedule?: TempleSchedule;
  /** Temple Connect: starting festival calendar and community programmes (admin → Festivals / Community programmes). */
  templeFestivals?: TempleFestival[];
  templeProgrammes?: TempleProgramme[];
  /** Institute templates: starting courses and workshops (admin → Shop → Courses / Workshops). */
  instituteCourses?: InstituteCourse[];
  instituteWorkshops?: InstituteWorkshop[];
  /** School template: starting classes, downloads, news and admission letter (admin → Shop → school sections). */
  schoolContent?: SchoolContent;
};

export const WEBSITE_TEMPLATE_SEEDS: WebsiteTemplateSeed[] = [
  ...BUSINESS_TEMPLATES.map((business) => business.template),
  ...EDUCATION_TEMPLATES.map((edu) => edu.template),
  ...LANDING_TEMPLATES.map((landing) => landing.template),
  ...PORTFOLIO_TEMPLATES.map((portfolio) => portfolio.template),
  ...ECOMMERCE_TEMPLATES,
];
