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
  deliverySlots?: DeliverySlotsConfig;
  /** Areas for the "Deliver to" picker. */
  deliveryAreas?: { name: string; pincode?: string }[];
  /** Shop categories created with the website (name, shelf group, tile note, order). */
  categories?: { name: string; group?: string; note?: string; sortOrder?: number }[];
};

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
};

export const WEBSITE_TEMPLATE_SEEDS: WebsiteTemplateSeed[] = [
  ...BUSINESS_TEMPLATES.map((business) => business.template),
  ...EDUCATION_TEMPLATES.map((edu) => edu.template),
  ...LANDING_TEMPLATES.map((landing) => landing.template),
  ...PORTFOLIO_TEMPLATES.map((portfolio) => portfolio.template),
  ...ECOMMERCE_TEMPLATES,
];
