import type { BuilderType, PageType, WebsiteStatus } from "../../../common/constants/website.js";
import type { GenerationStatus, HostingStatus } from "../../../generated/prisma/enums.js";
import type { FooterData, HeaderData, Section, ThemeSettings } from "./site-content.types.js";
import type { GenerationView } from "./website-generation.types.js";
import type { DeliverySlotsConfig } from "../../shop/utils/shop-delivery-slots.js";
import type { ShopDeliveryArea } from "../../shop/utils/shop-delivery-areas.js";

/** Compact hosting state for client dashboard / list alerts. */
export type WebsiteHostingAttention = {
  billingEnabled: boolean;
  /** Days before period end when the renew banner appears (same as email reminders). */
  reminderDays: number;
  status: HostingStatus;
  isComplimentary: boolean;
  currentPeriodEnd: string | null;
  graceEndsAt: string | null;
};

export type WebsiteSummary = {
  id: string;
  clientId: string;
  clientName: string;
  name: string;
  builderType: BuilderType;
  status: WebsiteStatus;
  subdomain: string;
  pageCount: number;
  /** Set while (or after) an AI build of this website's draft ran. */
  generationStatus: GenerationStatus | null;
  hasUnpublishedChanges: boolean;
  /** Shows SEO fields and the pre-publish SEO audit in the editor. */
  seoToolsEnabled: boolean;
  /** Lives in the internal Template Studio: designs a platform template and can't be published. */
  isTemplateStudio: boolean;
  /** Super Admin has allowed this company to use a shop. */
  shopFeatureEnabled: boolean;
  /** Client has turned the shop on for this website. */
  shopEnabled: boolean;
  /** Made from a temple template: the admin shows the Temple schedule tab. */
  hasTempleSchedule: boolean;
  /** Institute templates: Shop shows Courses and Workshops sections. */
  hasInstitute: boolean;
  /** School template: Shop shows Admissions, Campus visits and the other school sections. */
  hasSchool: boolean;
  /** Made from the Fashion Institute template before Courses / Workshops existed: Shop offers to set them up. */
  canSetUpInstitute: boolean;
  /** Jewellery Brand template: Shop shows Collections and Portfolio sections. */
  hasJewellery: boolean;
  /** Material Depot template: the product form has Technical specifications and Applications. */
  hasProductSpecs: boolean;
  /** Super Admin has allowed this company to take appointments. */
  appointmentsFeatureEnabled: boolean;
  /** The company may turn the AI chatbot on for its websites. */
  chatbotFeatureEnabled: boolean;
  languagesFeatureEnabled: boolean;
  /** The company may collect newsletter subscribers and send newsletters. */
  newsletterFeatureEnabled: boolean;
  /** The company may run loyalty points on its shops (Super Admin switch). */
  loyaltyFeatureEnabled: boolean;
  /** The company may sell gift cards on its shops (Super Admin switch). */
  giftCardFeatureEnabled: boolean;
  accountsFeatureEnabled: boolean;
  /** Keys of every module and submodule the company has on, e.g. "shop.cod". */
  activeModules: string[];
  /** Client has turned appointments on for this website (never together with the shop). */
  appointmentsEnabled: boolean;
  shopAllowGuestCheckout: boolean;
  /** In-store POS till turned on for this shop. */
  shopPosEnabled: boolean;
  /** Inclusive status ceiling for shopper cancels. Null = customers cannot cancel. */
  shopCancelUntilStatus: "paid" | "processing" | "shipped" | null;
  /** Default return window in days. Null = returns off for the shop. */
  shopReturnDays: number | null;
  /** Guideline bullets shown with the return policy. */
  shopReturnGuidelines: string[];
  /** Online shoppers may pick Cash on Delivery. */
  shopCodEnabled: boolean;
  shopShowStockCount: boolean;
  /** Hide prices shop-wide and show a request button instead of Add to cart (products can override). */
  shopPriceRequest: boolean;
  /** "request" = Request a price, "enquire" = Enquire now, "quote" = Request a quote. */
  shopPriceRequestLabel: "request" | "enquire" | "quote";
  /** Shoppers can add to cart and pay; off = no cart anywhere on the site, products are asked about instead. */
  shopCartEnabled: boolean;
  /** Quote products (every product while the cart is off) go into a quote basket sent as one enquiry. */
  shopQuoteBasket: boolean;
  /** Areas offered in the site's "Deliver to" picker. */
  shopDeliveryAreas: ShopDeliveryArea[];
  /** Delivery slot setup; null when never set. */
  shopDeliverySlots: DeliverySlotsConfig | null;
  /** Default GST percent (0–100) for products without their own override. */
  shopGstPercent: number;
  /** Default: prices include GST unless a product overrides it. */
  shopPriceIncludesGst: boolean;
  /** Null when the website has no hosting subscription. */
  hostingAttention: WebsiteHostingAttention | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type WebsiteInfo = {
  businessName: string | null;
  websiteType: string | null;
  industry: string | null;
  description: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  address: string | null;
  /** Optional GST identification number for invoices. */
  gstin: string | null;
};

export type PageView = {
  id: string;
  name: string;
  slug: string;
  pageType: PageType;
  visible: boolean;
  showInNav: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  seoKeywords: string[];
  templateKey?: string | null;
  sections: Section[];
};

export type WebsiteDraft = {
  theme: ThemeSettings;
  header: HeaderData;
  footer: FooterData;
  pages: PageView[];
  /** Send back as `expectedDraftUpdatedAt` when saving, to detect concurrent edits. */
  draftUpdatedAt: string;
};

export type WebsiteDetail = WebsiteSummary & {
  /** Primary active custom domain; the live site canonicalises to it when set. */
  customDomain: string | null;
  info: WebsiteInfo;
  draft: WebsiteDraft;
  generation: GenerationView | null;
  /**
   * Shop settings show Cash on Delivery, Delivery slots and Delivery areas: only for sites made from a template
   * that ships them (e.g. ARA Shops), or a shop that already has one of them switched on.
   */
  shopDeliveryOptions: boolean;
  /** Delivery slots and areas apply (ARA Shops-style "Deliver to" picker, or already in use). */
  shopDeliveryPicker: boolean;
  /** The editor offers "Install as phone app": template is app-ready (e.g. ARA Shops) or the site already has the setting. */
  appReady: boolean;
};

export type WebsiteListQuery = {
  search?: string;
  clientId?: string;
  status?: WebsiteStatus;
  builderType?: BuilderType;
  page: number;
  pageSize: number;
};

export type WebsiteListResult = {
  items: WebsiteSummary[];
  total: number;
  page: number;
  pageSize: number;
};

type WebsiteInfoInput = {
  [K in keyof WebsiteInfo]?: string | null;
};

export type CreateWebsiteInput = WebsiteInfoInput & {
  /** Required for Super Admin; ignored for clients (their own workspace is used). */
  clientId?: string;
  name: string;
  /** Omitted = start blank (one empty home page). */
  templateKey?: string;
  /** Overrides the template's theme. */
  themeId?: string;
  subdomain?: string;
};

export type UpdateWebsiteInput = WebsiteInfoInput & {
  name?: string;
  /** New address; the old one stops working. */
  subdomain?: string;
  seoToolsEnabled?: boolean;
  shopEnabled?: boolean;
  appointmentsEnabled?: boolean;
  shopAllowGuestCheckout?: boolean;
  shopPosEnabled?: boolean;
  /** Pass null to turn customer order cancellation off. */
  shopCancelUntilStatus?: "paid" | "processing" | "shipped" | null;
  /** Pass null to turn returns off for the shop. */
  shopReturnDays?: number | null;
  shopReturnGuidelines?: string[];
  shopGstPercent?: number;
  shopPriceIncludesGst?: boolean;
  shopCodEnabled?: boolean;
  shopShowStockCount?: boolean;
  shopPriceRequest?: boolean;
  shopPriceRequestLabel?: "request" | "enquire" | "quote";
  shopCartEnabled?: boolean;
  shopQuoteBasket?: boolean;
  shopDeliveryAreas?: ShopDeliveryArea[];
  /** Pass null to clear the slot setup. */
  shopDeliverySlots?: DeliverySlotsConfig | null;
};

export type PageInput = {
  /** Page id; omitted ids get a new UUID, new client-generated UUIDs are kept. */
  id?: string;
  name: string;
  slug: string;
  pageType: PageType;
  visible: boolean;
  showInNav: boolean;
  seoTitle?: string | null;
  seoDescription?: string | null;
  seoKeywords?: string[];
  sections: Section[];
};

export type SaveDraftInput = {
  expectedDraftUpdatedAt: string;
  theme: ThemeSettings;
  header: HeaderData;
  footer: FooterData;
  pages: PageInput[];
};

export type SavePageContentInput = {
  expectedDraftUpdatedAt: string;
  schemaVersion: number;
  sections: Section[];
};

export type PublishInput = { expectedDraftUpdatedAt: string };

/** Immutable content of a published version: everything visitors see, nothing editor-only. */
export type PublishSnapshot = {
  schemaVersion: number;
  site?: { language?: string };
  theme: ThemeSettings;
  header: HeaderData;
  footer: FooterData;
  pages: (Pick<PageView, "id" | "name" | "slug" | "pageType" | "showInNav" | "seoTitle" | "seoDescription" | "sections"> & {
    /** ISO time this page's content last changed in a publish; absent in older snapshots. */
    lastModified?: string;
    /** Absent in older snapshots. */
    seoKeywords?: string[];
  })[];
};

export type WebsiteVersionView = {
  id: string;
  version: number;
  status: "PENDING" | "SUCCEEDED" | "FAILED";
  source: "MANUAL" | "BACKUP";
  isLive: boolean;
  publishedByName: string | null;
  createdAt: string;
  completedAt: string | null;
};

export type TemplateListQuery = {
  /** Super Admin only: include this client's own templates. */
  clientId?: string;
};

export type SaveTemplateInput = { name: string; description?: string | null };

export type UpdateTemplateInput = { name?: string; description?: string | null };

export type SavedSectionView = {
  id: string;
  name: string;
  sectionType: Section["type"];
  section: Section;
  /** Shared by the platform (read-only for clients). */
  isPlatform: boolean;
  /** Set when an HTML import added this entry; it is deleted with that website. */
  sourceWebsiteId?: string | null;
  createdAt: string;
};

export type SaveSectionInput = { name: string; section: Section; fromWebsite?: boolean };

export type ThemeSummary = { id: string; name: string; settings: ThemeSettings };

export type WebsiteTemplateSummary = {
  id: string;
  key: string;
  /** Gallery sequence number (#3001, …) for platform templates; null for built-in or custom client templates. */
  number?: number | null;
  /** True for a client's own saved template; false for platform templates. */
  isCustom: boolean;
  name: string;
  category: string;
  description: string | null;
  thumbnailUrl: string | null;
  themeId: string | null;
  pages: { name: string; slug: string }[];
};

/** Read-only render of a platform template, shaped like a website draft so the site-kit can draw it. */
export type TemplatePreview = {
  template: WebsiteTemplateSummary;
  site: {
    theme: ThemeSettings;
    header: HeaderData;
    footer: FooterData;
    pages: { id: string; name: string; slug: string; sections: Section[] }[];
  };
};
