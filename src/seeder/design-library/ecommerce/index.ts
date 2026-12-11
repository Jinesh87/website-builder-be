import type { ThemeSeed } from "../themes.js";
import type { WebsiteTemplateSeed } from "../templates.js";
import { PREMIUM_BOUTIQUE, PREMIUM_BOUTIQUE_THEME } from "./premium-boutique.js";
import { PANNJHA_SAREE, PANNJHA_SAREE_THEME } from "./pannjha-saree.js";
import { ARA_SHOPS, ARA_SHOPS_THEME } from "./ara-shops.js";
import { ARA_SHOPS_EXACT, ARA_SHOPS_EXACT_THEME } from "./ara-shops-exact.js";
import { TEMPLE_CONNECT, TEMPLE_CONNECT_THEME } from "./temple-connect.js";
import { FASHION_INSTITUTE, FASHION_INSTITUTE_THEME } from "./fashion-institute.js";
import { JEWELLERY_BRAND, JEWELLERY_BRAND_THEME } from "./jewellery-brand.js";

/** Full multi-page shop templates. */
export const ECOMMERCE_TEMPLATES: readonly WebsiteTemplateSeed[] = [PANNJHA_SAREE, PREMIUM_BOUTIQUE, ARA_SHOPS, ARA_SHOPS_EXACT, TEMPLE_CONNECT, FASHION_INSTITUTE, JEWELLERY_BRAND];

export const ECOMMERCE_THEMES: readonly ThemeSeed[] = [PANNJHA_SAREE_THEME, PREMIUM_BOUTIQUE_THEME, ARA_SHOPS_THEME, ARA_SHOPS_EXACT_THEME, TEMPLE_CONNECT_THEME, FASHION_INSTITUTE_THEME, JEWELLERY_BRAND_THEME];
