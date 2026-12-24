import type { PriceMode } from "../utils/shop-price-request.js";
import type { ProductSeoFields, ProductSeoInput } from "../utils/product-seo.js";
import type { ProductDetail } from "../utils/product-details.js";
export type ShopOptionInput = {
  name: string;
  values: string[];
  /** When on, each value is its own card on the shop page. */
  listOnShop?: boolean;
  /** Photos shared by every variant that has this value. */
  images?: { value: string; images: ShopImageInput[] }[];
};

/** One matrix of options that share a price. Overrides change a single combination. */
export type ShopOptionSetInput = {
  pricePaise: number;
  /** Base (cost) price per unit for the group; never shown to customers. */
  costPaise: number;
  options: ShopOptionInput[];
  overrides?: { key: string; pricePaise: number }[];
  /** Base price per combination key, when it differs from the group's. */
  costOverrides?: { key: string; costPaise: number }[];
  /** Optional SKU per combination key (same key as price overrides). */
  skus?: { key: string; sku: string }[];
  /** Optional printed barcode per combination key, scanned at the POS till. */
  barcodes?: { key: string; barcode: string }[];
  images?: { key: string; images: ShopImageInput[] }[];
};

export type ShopOptionView = {
  name: string;
  values: string[];
  listOnShop?: boolean;
  images?: { value: string; images: ShopImageView[] }[];
};

export type ShopOptionSetView = {
  pricePaise: number;
  /** Null on products saved before base prices existed. */
  costPaise: number | null;
  options: ShopOptionView[];
  overrides?: { key: string; pricePaise: number }[];
  costOverrides?: { key: string; costPaise: number }[];
  skus?: { key: string; sku: string }[];
  barcodes?: { key: string; barcode: string }[];
  images?: { key: string; images: ShopImageView[] }[];
};

export type ShopImageInput = {
  mediaId: string;
  alt?: string;
};

export type ShopImageView = {
  mediaId: string;
  url: string;
  alt: string;
};

export type ShopProductInput = ProductSeoInput & {
  name: string;
  description?: string;
  categoryId?: string | null;
  /** Defaults to true when omitted. Hidden from the live shop when false. */
  listed?: boolean;
  /** Whole percent 0–100. Null/omit = use the shop default. */
  gstPercent?: number | null;
  /** When true, entered prices already include GST. Null/omit = use the shop default. */
  priceIncludesGst?: boolean | null;
  /** Defaults to true when omitted. */
  returnsEnabled?: boolean;
  /** False for course fees, workshop seats and other things nobody delivers. Defaults to true. */
  needsDelivery?: boolean;
  /** Temple booking forms offer "every month" (donations also "every year") for this product. Defaults to false. */
  repeatBooking?: boolean;
  /** Details table rows (label → value); omit to keep the saved ones. */
  details?: ProductDetail[];
  /** "veg" / "nonveg" food mark; null or empty clears it. */
  diet?: ProductDiet | null;
  /** Price on the live site: "show", "request" (hidden, Request a price button) or null = the shop setting. */
  priceMode?: PriceMode | null;
  /** Null/omitted = use the shop default return window. */
  returnDays?: number | null;
  optionSets: ShopOptionSetInput[];
  images?: ShopImageInput[];
};

export type ShopCategoryInput = {
  name: string;
  /** Shelf heading on the site, e.g. "Fresh meat". Empty clears it. */
  group?: string | null;
  /** Short line under the tile, e.g. "8:00 AM". Empty clears it. */
  note?: string | null;
  sortOrder?: number;
  /** Tile photo (one of the client's images). Null clears it. */
  imageMediaId?: string | null;
  /** False hides the category and its products from the live site. */
  visible?: boolean;
};

export type ShopProductQuery = {
  search?: string;
  categoryId?: string;
  /** Comma-separated product ids: only these products (e.g. the editor's chosen featured products). */
  ids?: string;
  page?: number;
  pageSize?: number;
};

export type ShopProductPage = {
  products: ShopProductView[];
  page: number;
  pageSize: number;
  total: number;
};

/** Query string of a published product list: `q`, `cat`, `sort`, `page`, `per`. */
/** Food mark on products. */
export type ProductDiet = "veg" | "nonveg";

export type PublicShopListQuery = {
  /** "veg" or "nonveg": only products with that food mark. */
  diet?: ProductDiet;
  search?: string;
  category?: string;
  /** Category shelf group (Shop → Category), e.g. "Ready to eat". */
  group?: string;
  sort?: string;
  page?: number;
  pageSize?: number;
};

export type PublicShopList = {
  search: string;
  category: string;
  sort: "featured" | "price-low" | "price-high" | "name";
  page: number;
  pageSize: number;
  total: number;
  categories: string[];
  /** Selected shelf group ("" = none). */
  group?: string;
  /** Selected food mark ("" = both). */
  diet?: ProductDiet | "";
  /** Whether this list has both veg and non-veg products (shows the Veg / Non-veg filter). */
  hasDiet?: boolean;
  /** Categories with products, in site order, with their shelf group and tile note. */
  categoryInfo?: { name: string; group: string | null; note: string | null }[];
};

export type ShopVariantView = {
  id: string;
  name: string;
  sku: string | null;
  barcode: string | null;
  pricePaise: number;
  /** Base (cost) price; null on products saved before base prices existed. */
  costPaise: number | null;
  sortOrder: number;
  quantity: number;
  images: ShopImageView[];
};

export type ShopCategoryView = {
  id: string;
  name: string;
  slug: string;
  productCount: number;
  group: string | null;
  note: string | null;
  sortOrder: number;
  imageMediaId: string | null;
  imageUrl: string | null;
  /** False: hidden from the live site (category, its tile/menu link and its products). */
  visible: boolean;
};

export type ShopProductView = ProductSeoFields & {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  categoryId: string | null;
  categoryName: string;
  listed: boolean;
  /** Null = use the shop default GST percent. */
  gstPercent: number | null;
  /** Null = use the shop default include/add GST mode. */
  priceIncludesGst: boolean | null;
  returnsEnabled: boolean;
  /** False: nothing to deliver, so a cart of only these needs no address. */
  needsDelivery: boolean;
  /** Temple booking forms offer "every month" / "every year" for it. */
  repeatBooking: boolean;
  details: ProductDetail[];
  /** Null = use the shop default return window. */
  returnDays: number | null;
  diet: ProductDiet | null;
  /** Null = the shop setting (Shop settings → Request a price). */
  priceMode: PriceMode | null;
  optionSets: ShopOptionSetView[];
  images: ShopImageView[];
  variants: ShopVariantView[];
  updatedAt: string;
};

/** What a published product section renders. Prices stay in paise. */
export type PublicShopImage = { url: string; alt: string };

export type PublicShopVariant = {
  id: string;
  name: string;
  pricePaise: number;
  /** The price before an offer discount; present only while the product is on sale. */
  listPricePaise?: number;
  quantity: number;
  images: PublicShopImage[];
  options: { name: string; value: string; list?: boolean }[];
};

export type PublicShopProduct = {
  id: string;
  /** Present when the booking form may offer "every month" / "every year". */
  repeatBooking?: true;
  name: string;
  slug: string;
  description: string | null;
  /** Search engine title and description for the product page; absent when not set. */
  seoTitle?: string;
  seoDescription?: string;
  categoryName: string;
  /** A live offer discounting this product; absent when it isn't on sale. */
  sale?: { label: string; percent: number; endsAt: string };
  /** The category's shelf group, e.g. "Fresh meat"; absent when it has none. */
  categoryGroup?: string;
  /** Details table rows (metal, purity, …); absent when there are none. */
  details?: ProductDetail[];
  /** Veg / non-veg food mark; absent when not set. */
  diet?: ProductDiet;
  gstPercent: number;
  priceIncludesGst: boolean;
  /** Effective return window for this product. Null = returns not offered. */
  returnDays: number | null;
  images: PublicShopImage[];
  variants: PublicShopVariant[];
  /** Set when the shop hides stock numbers: say "In stock" instead of "12 in stock". */
  hideStockCount?: true;
  /** Price on request: variant prices are 0 and the site shows this button instead of Add to cart. */
  priceRequest?: { label: string };
  /** Daily slot stock refills every day, so the site offers no "Notify me when it's back". */
  noStockAlerts?: true;
};
