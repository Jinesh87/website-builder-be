/**
 * Website content stored in JSON columns. Mirrors frontend/src/site-kit/types.ts;
 * keep the two in sync until the kit moves into a shared package.
 */

import type { ShowcaseData } from "./showcase.types.js";

export type ImageRef = { url: string; alt: string };
export const LINK_ACTION_TYPES = ["link", "download", "video"] as const;
export const LINK_ICON_POSITIONS = ["left", "right"] as const;

/** Mirrors LinkRef in frontend/src/site-kit/types.ts; fields missing here are dropped on save. */
export type LinkRef = {
  label: string;
  href: string;
  actionType?: (typeof LINK_ACTION_TYPES)[number];
  downloadFileName?: string;
  videoUrl?: string;
  videoTitle?: string;
  icon?: string;
  iconImage?: ImageRef;
  iconPosition?: (typeof LINK_ICON_POSITIONS)[number];
  /** Show only the icon; the label stays as the link's name for screen readers. */
  iconOnly?: boolean;
  openInNewTab?: boolean;
};

/** Mirrors FONTS in frontend/src/site-kit/fonts.ts. Keys are stored in site data; only ever append. */
export const FONT_KEYS = [
  "inter",
  "geist",
  "manrope",
  "plus-jakarta-sans",
  "dm-sans",
  "outfit",
  "sora",
  "figtree",
  "onest",
  "urbanist",
  "lexend",
  "rubik",
  "open-sans",
  "roboto",
  "montserrat",
  "raleway",
  "nunito",
  "work-sans",
  "mulish",
  "poppins",
  "plex-sans",
  "system",
  "space-grotesk",
  "bricolage-grotesque",
  "syne",
  "unbounded",
  "archivo",
  "playfair-display",
  "lora",
  "fraunces",
  "merriweather",
  "eb-garamond",
  "cormorant",
  "marcellus",
  "mukta",
  "source-serif-4",
  "noto-serif",
  "serif",
  "jetbrains-mono",
  "fira-code",
  "roboto-mono",
  "mono",
] as const;
export const BUTTON_STYLES = ["filled", "outline"] as const;
export const CARD_STYLES = ["border", "shadow", "flat"] as const;
export const RADIUS_SIZES = ["none", "sm", "md", "lg"] as const;
export const SPACING_SIZES = ["compact", "normal", "relaxed"] as const;
export const HEADER_DESIGNS = [
  "logo-left",
  "centered",
  "classical",
  "minimalist",
  "comprehensive",
  "floating",
  "transparent",
  "glass-dock",
  "split-stacked",
  "mega-menu-grid",
  "side-drawer",
  "headline-ticker",
  "vintage-editorial",
  "boutique",
  "contact-topbar",
  "call-now",
  "contact-stacked",
  "centered-phone",
] as const;
export const FOOTER_DESIGNS = [
  "columns",
  "simple",
  "mega",
  "newsletter",
  "split",
  "inline",
  "centered",
  "cta-banner",
] as const;
export const HERO_VARIANTS = [
  "centered",
  "split",
  "split-left",
  "background-image",
  "video-bg",
  "gradient",
  "curved-bottom",
  "soft-card",
  "minimal-typography",
  "floating-cards",
  "asymmetric",
  "curved-carousel",
  "campaign-banner",
  "vintage-editorial",
  "vintage-sunburst",
  "arch-collage",
  "registration-form",
] as const;
export const HERO_ALIGNS = ["left", "center", "right"] as const;
export const HERO_ALIGN_ELEMENTS = ["badge", "heading", "subheading", "description", "actions", "trustedBy"] as const;
export const HERO_BUTTON_SHAPES = ["square", "soft", "rounded", "pill", "oval", "custom"] as const;
export const HERO_BUTTON_RADIUS_MAX = 48;
export const CARDS_VARIANTS = [
  "product-classic",
  "image-overlay",
  "horizontal-split",
  "minimal-accent",
  "floating-panel",
  "floating-icon",
  "dos-donts",
  "film-vault",
  "polaroid-grid",
] as const;
export const CARDS_CHECKLIST_ICONS = ["check", "cross", "x"] as const;
export const CARDS_CHECKLIST_MAX = 30;
export const CARDS_CARD_STYLES = ["bordered", "shadow", "flat", "glass", "elevated"] as const;
export const CARDS_CORNERS = ["square", "soft", "rounded", "large", "custom"] as const;
export const CARDS_BUTTON_VARIANTS = ["filled", "outline", "soft", "ghost", "link"] as const;
export const CARDS_BUTTON_SIZES = ["sm", "md", "lg"] as const;
export const CARDS_IMAGE_ASPECTS = ["16:9", "4:3", "1:1", "3:4", "auto"] as const;
export const CARDS_HOVER_EFFECTS = ["none", "lift", "zoom", "glow"] as const;
export const CARDS_HEADER_LAYOUTS = ["center", "left", "split"] as const;
export const CARDS_DESCRIPTION_LINES_MAX = 8;
export const CARDS_RADIUS_MAX = 48;
export const CARDS_ICON_PLACEMENTS = ["inline", "float-seam", "float-top"] as const;
export const CARDS_ICON_ALIGNS = ["left", "center", "right"] as const;
export const CARDS_ICON_VARIANTS = ["filled", "soft", "outline", "surface"] as const;
export const CARDS_ICON_SHAPES = ["rounded", "square", "circle", "custom"] as const;
export const CARDS_ICON_SIZES = ["sm", "md", "lg", "xl"] as const;
export const SECTION_BACKGROUNDS = ["default", "surface", "primary", "dark"] as const;
export const SECTION_SPACINGS = ["none", "compact", "default", "relaxed"] as const;
export const SECTION_ALIGNMENTS = ["center", "left", "right"] as const;
export const ICON_NAMES = [
  "check",
  "star",
  "bolt",
  "shield",
  "heart",
  "chat",
  "gear",
  "user",
  "mail",
  "phone",
  "chart",
  "clock",
  "tools",
  "bell",
  "wallet",
  "pointer",
  "help",
  "sparkles",
  "rocket",
  "layers",
  "box",
  "lock",
  "cloud",
  "code",
] as const;
export const SECTION_TYPES = [
  "header",
  "footer",
  "hero",
  "features",
  "services",
  "cards",
  "testimonials",
  "faq",
  "cta",
  "contact",
  "text",
  "gallery",
  "logos",
  "split",
  "stats",
  "pricing",
  "media",
  "team",
  "carousel",
  "marquee",
  "auth",
  "custom",
  "blog",
  "blog_detail",
  "products",
  "product_detail",
  "account",
  "imported_html",
  "showcase",
  "support_tickets",
  "support_track",
  "support_portal",
  "booking",
  "language_switcher",
  "rooms",
  "room_search",
] as const;

/** Mirrors frontend/src/site-kit/types.ts. Stored in site data, so values are only ever appended. */
export const ACCOUNT_VARIANTS = ["sidebar-tabs", "top-tabs", "overview-cards", "minimal-list", "dark-panel"] as const;
export const ACCOUNT_PREVIEWS = ["member", "guest", "success", "order-detail"] as const;
/** Mirrors frontend ACCOUNT_SUCCESS_POPUP_VARIANTS / ACCOUNT_ORDER_DETAIL_VARIANTS; values are only ever appended. */
export const ACCOUNT_SUCCESS_POPUP_VARIANTS = ["simple", "celebration", "receipt"] as const;
export const ACCOUNT_ORDER_DETAIL_VARIANTS = ["timeline", "steps", "compact"] as const;

export type AccountData = {
  variant: (typeof ACCOUNT_VARIANTS)[number];
  /** Which state the editor canvas shows; visitors always get the real one. */
  preview?: (typeof ACCOUNT_PREVIEWS)[number];
  heading?: string;
  subheading?: string;
  showOrders?: boolean;
  showCart?: boolean;
  showProfile?: boolean;
  showPassword?: boolean;
  ordersLabel?: string;
  cartLabel?: string;
  profileLabel?: string;
  passwordLabel?: string;
  logoutLabel?: string;
  saveLabel?: string;
  emptyOrdersText?: string;
  emptyCartText?: string;
  /** Page that holds the login section, such as "/login". */
  loginHref?: string;
  /** Where the customer lands after logging out; defaults to loginHref when left empty. */
  logoutRedirectHref?: string;
  /** Page that lists the products, linked from empty states. */
  shopHref?: string;
  /** Text of that link; "Browse the shop" when empty. */
  shopLinkLabel?: string;
  /** Sends logged-out visitors straight to the login page instead of showing the prompt. */
  redirectWhenLoggedOut?: boolean;
  guestHeading?: string;
  guestText?: string;
  guestButtonLabel?: string;
  showWishlist?: boolean;
  showAddresses?: boolean;
  wishlistLabel?: string;
  addressesLabel?: string;
  successPopupVariant?: (typeof ACCOUNT_SUCCESS_POPUP_VARIANTS)[number];
  /** "fresh": full-width cart with a sticky "Bill details" checkout card. */
  cartStyle?: "standard" | "fresh";
  successHeading?: string;
  successText?: string;
  successButtonLabel?: string;
  orderDetailVariant?: (typeof ACCOUNT_ORDER_DETAIL_VARIANTS)[number];
};

export const AUTH_VARIANTS = [
  "diagonal-split",
  "gradient-spotlight",
  "illustration-frame",
  "glass-aurora",
  "dark-wave",
  "product-showcase",
  "minimal-editorial",
  "bento-grid",
  "fullbleed-sheet",
  "tabbed-compact",
] as const;
export const AUTH_VIEWS = ["login", "register", "forgot", "otp"] as const;
export const AUTH_FIELD_TYPES = [
  "text",
  "email",
  "password",
  "confirm-password",
  "tel",
  "number",
  "date",
  "select",
  "checkbox",
] as const;
export const AUTH_SOCIAL_PROVIDERS = ["google", "apple", "github", "facebook", "x", "linkedin", "microsoft"] as const;
export const AUTH_ANIMATIONS = ["none", "fade", "slide-up", "slide-side", "scale", "blur"] as const;

export type AuthField = {
  name: string;
  label: string;
  type: (typeof AUTH_FIELD_TYPES)[number];
  placeholder?: string;
  required?: boolean;
  width?: "full" | "half";
  options?: string[];
};

/** Limits for free-form "custom" sections, which the AI composes from layout blocks. */
export const CUSTOM_LIMITS = {
  maxDepth: 4,
  maxBlocks: 60,
  maxChildren: 12,
  maxListItems: 12,
} as const;
export const CUSTOM_GAPS = ["sm", "md", "lg"] as const;
export const CUSTOM_ALIGNS = ["start", "center", "end"] as const;
export const CUSTOM_CARD_TONES = ["default", "muted", "primary", "glass"] as const;
export const CUSTOM_IMAGE_ASPECTS = ["auto", "square", "video", "portrait"] as const;

export type CustomGap = (typeof CUSTOM_GAPS)[number];
export type CustomAlign = (typeof CUSTOM_ALIGNS)[number];

export type CustomBlock =
  | { type: "stack"; direction?: "column" | "row"; gap?: CustomGap; align?: CustomAlign; children: CustomBlock[] }
  | { type: "grid"; columns: 1 | 2 | 3 | 4; gap?: CustomGap; align?: "start" | "center"; children: CustomBlock[] }
  | { type: "card"; tone?: (typeof CUSTOM_CARD_TONES)[number]; children: CustomBlock[] }
  | { type: "heading"; text: string; level?: 1 | 2 | 3 }
  | { type: "text"; text: string; size?: "sm" | "md" | "lg"; muted?: boolean }
  | { type: "badge"; text: string }
  | { type: "button"; label: string; href: string; tone?: "primary" | "secondary" }
  | { type: "image"; url: string; alt: string; aspect?: (typeof CUSTOM_IMAGE_ASPECTS)[number] }
  | { type: "icon"; name: IconName }
  | { type: "list"; items: string[] };

export type CustomContainerBlock = Extract<CustomBlock, { children: CustomBlock[] }>;

/** Mirrors frontend/src/site-kit/types.ts. Stored in site data, so values are only ever appended. */
export const CONTACT_VARIANTS = ["split-form", "cards-hub", "minimal-editorial", "floating-glass", "clapper-slate", "custom"] as const;
export const CONTACT_FIELD_TYPES = ["text", "email", "tel", "textarea", "select", "radio", "checkboxes", "date", "number"] as const;
export const CONTACT_FIELD_WIDTHS = ["full", "half"] as const;
export const CONTACT_BLOCK_TYPES = ["heading", "text", "badge", "info", "form", "map", "button", "image", "divider"] as const;
export const CONTACT_INFO_KINDS = ["email", "phone", "whatsapp", "address", "hours", "link", "text"] as const;
export const CONTACT_LAYOUT_GAPS = ["sm", "md", "lg"] as const;
export const CONTACT_LAYOUT_ALIGNS = ["start", "center", "stretch"] as const;
export const CONTACT_MAP_HEIGHTS = ["sm", "md", "lg"] as const;
/** Field and block ids double as form input names and submission keys. */
export const CONTACT_ID_PATTERN = /^[a-z][a-z0-9_-]{0,39}$/;
export const CONTACT_LIMITS = {
  maxFields: 20,
  maxOptions: 12,
  maxColumns: 4,
  maxBlocksPerColumn: 12,
  maxBlocks: 32,
  maxTextValue: 500,
  maxLongValue: 5000,
} as const;

/** Forms in imported designs: longer than the contact form builder allows (e.g. a school admission application). */
export const IMPORTED_FORM_LIMITS = { maxFields: 60, maxOptions: 60 } as const;

export type ContactFieldType = (typeof CONTACT_FIELD_TYPES)[number];
export type ContactInfoKind = (typeof CONTACT_INFO_KINDS)[number];

export type ContactFormField = {
  id: string;
  type: ContactFieldType;
  label: string;
  placeholder?: string;
  required?: boolean;
  width?: (typeof CONTACT_FIELD_WIDTHS)[number];
  /** Choices of select, radio and checkboxes fields. */
  options?: string[];
};

type ContactBlockBase = { id: string; boxed?: boolean };

export type ContactBlock = ContactBlockBase &
  (
    | { type: "heading"; text: string; level?: 2 | 3 }
    | { type: "text"; text: string }
    | { type: "badge"; text: string }
    | { type: "info"; kind: ContactInfoKind; label?: string; value: string; icon?: IconName }
    | { type: "form" }
    | { type: "map"; query: string; height?: (typeof CONTACT_MAP_HEIGHTS)[number] }
    | { type: "button"; label: string; href: string; tone?: "primary" | "secondary" }
    | { type: "image"; image: ImageRef }
    | { type: "divider" }
  );

export type ContactColumn = {
  id: string;
  /** Share of the row out of 12. */
  width: number;
  boxed?: boolean;
  blocks: ContactBlock[];
};

export type ContactLayout = {
  columns: ContactColumn[];
  gap?: (typeof CONTACT_LAYOUT_GAPS)[number];
  align?: (typeof CONTACT_LAYOUT_ALIGNS)[number];
  /** Stacks the columns last-to-first on small screens. */
  mobileReverse?: boolean;
};

export type FontKey = (typeof FONT_KEYS)[number];
export type IconName = (typeof ICON_NAMES)[number];
export type SectionType = (typeof SECTION_TYPES)[number];
export type GridColumns = 1 | 2 | 3 | 4;

/** Lets visitors install the site on their phone like an app. Goes live on publish. */
export type SiteAppSettings = {
  enabled: boolean;
  /** Full app name; empty uses the business name. */
  name?: string;
  /** Name under the home-screen icon (max 12 letters); empty uses the app name. */
  shortName?: string;
  /** Square PNG, 512 × 512; empty uses the favicon, then the logo. */
  icon?: ImageRef;
  /** Phone status-bar colour; empty uses the theme primary colour. */
  themeColor?: string;
  /** Small "Install app" button (Android) / "Add to Home Screen" hint (iPhone). Default on. */
  installButton?: boolean;
};

export type ThemeSettings = {
  language?: string;
  /** Browser-tab icon. Unset falls back to the website logo. */
  favicon?: ImageRef;
  /** Phone app (installable PWA). Unset = the owner hasn't been asked yet; off = not an app. */
  app?: SiteAppSettings;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    muted: string;
  };
  fonts: { heading: FontKey; body: FontKey };
  buttonStyle: (typeof BUTTON_STYLES)[number];
  cardStyle: (typeof CARD_STYLES)[number];
  radius: (typeof RADIUS_SIZES)[number];
  containerWidth: number;
  sectionSpacing: (typeof SPACING_SIZES)[number];
  /** Design colour scheme (Temple Connect, frontend site-kit/design-palettes.ts); unset = the design's original colours. */
  designPalette?: "light-blue" | "green" | "saffron" | "royal-blue" | "purple" | "teal" | "custom";
  /** The owner's own two colours, used when designPalette is "custom" (#rrggbb). */
  designColors?: { main: string; accent: string };
};

export type HeaderSubMenuItem = {
  label: string;
  href: string;
  description?: string;
  badge?: string;
  icon?: string;
};

export const BRAND_DISPLAY_MODES = [
  "auto",
  "logo_left",
  "logo_right",
  "logo_top",
  "logo_only",
  "text_only",
] as const;

export type BrandDisplayMode = (typeof BRAND_DISPLAY_MODES)[number];

/** Icon badge colours of feature cards; "default" follows the theme. */
export const FEATURE_ICON_COLORS = [
  "primary",
  "secondary",
  "orange",
  "green",
  "blue",
  "yellow",
  "purple",
  "pink",
  "cyan",
  "indigo",
  "red",
  "gray",
  "none",
  "default",
] as const;

export type FeatureIconColor = (typeof FEATURE_ICON_COLORS)[number];

export type HeaderMenuItem = {
  label: string;
  href: string;
  badge?: string;
  icon?: string;
  description?: string;
  children?: HeaderSubMenuItem[];
};

export type HeaderData = {
  /** Original header/footer markup from an HTML import; when set it replaces the builder design. */
  imported?: ImportedHtmlData;
  /** Imported markup kept while the builder design is shown ("Switch back to the imported …"). */
  importedHidden?: ImportedHtmlData;
  /** Style of the site-wide header, edited through the shared header section. */
  settings?: SectionSettings;
  design: (typeof HEADER_DESIGNS)[number];
  siteName: string;
  logo?: ImageRef;
  logoDisplay?: BrandDisplayMode;
  /** Custom logo height in pixels. Default is 38px. */
  logoHeight?: number;
  logoSize?: number;
  menu: HeaderMenuItem[];
  /** Desktop position of the main navigation; falls back to settings.align, then the design's own layout. */
  navAlign?: (typeof SECTION_ALIGNMENTS)[number];
  cta?: LinkRef;
  secondaryCta?: LinkRef;
  announcement?: string;
  announcementLink?: LinkRef;
  position?: "static" | "sticky" | "fixed" | "floating";
  sticky: boolean;
  overlay?: boolean;
  showSearch?: boolean;
  showAccount?: boolean;
  showCart?: boolean;
  /** Where a multi-language site shows its language button, and how it looks. */
  languageButton?: LanguageButtonSettings;
  /** Page the boutique header's search icon opens. Unset is "/shop". */
  shopHref?: string;
  cartCount?: number;
  currency?: string;
  mobileMenuType?: "drawer" | "fullscreen" | "dropdown";
  hidden?: boolean;
  badge?: string;
  searchPlaceholder?: string;
  utilityLinks?: LinkRef[];
  tagline?: string;
  statusText?: string;
  statusColor?: "green" | "blue" | "orange" | "purple" | string;
  menuLabel?: string;
  contactLabel?: string;
  contactEmail?: string;
  phone?: string;
  phoneLabel?: string;
  phoneIcon?: "phone" | "phone-solid" | "phone-call" | "smartphone" | "headset" | "whatsapp";
  contactHours?: string;
  contactAddress?: string;
  mobileCallButton?: boolean;
  featured?: {
    badge?: string;
    title: string;
    description?: string;
    link?: LinkRef;
  };
  editorialIssue?: string;
  editorialCompany?: string;
  editorialTags?: string;
};

export type FooterNewsletter = {
  enabled?: boolean;
  title?: string;
  description?: string;
  placeholder?: string;
  buttonText?: string;
};

export type FooterCtaBanner = {
  enabled?: boolean;
  heading?: string;
  subheading?: string;
  primaryCta?: LinkRef;
  secondaryCta?: LinkRef;
};

/** Call / WhatsApp buttons pinned to the side of every page. */
export type FloatingContact = {
  enabled?: boolean;
  phone?: string;
  whatsapp?: string;
  /** First message typed into WhatsApp for the visitor. */
  message?: string;
  side?: "right" | "left";
};

export type FooterPaymentMethods = {
  enabled?: boolean;
  methods?: string[];
};

export type FooterContact = {
  title?: string;
  email?: string;
  phone?: string;
  address?: string;
  hours?: string;
};

export type FooterData = {
  /** Original header/footer markup from an HTML import; when set it replaces the builder design. */
  imported?: ImportedHtmlData;
  /** Imported markup kept while the builder design is shown ("Switch back to the imported …"). */
  importedHidden?: ImportedHtmlData;
  /** Style of the site-wide footer, edited through the shared footer section. */
  settings?: SectionSettings;
  design: (typeof FOOTER_DESIGNS)[number];
  siteName: string;
  logo?: ImageRef;
  logoDisplay?: BrandDisplayMode;
  /** Custom logo height in pixels. Default is 38px. */
  logoHeight?: number;
  logoSize?: number;
  tagline?: string;
  description?: string;
  /** iconLayout: icon-only links side by side ("row", default) or one per line ("stack"). */
  columns: { title: string; links: LinkRef[]; iconLayout?: "row" | "stack" }[];
  menu?: LinkRef[];
  contact?: FooterContact;
  social: LinkRef[];
  newsletter?: FooterNewsletter;
  ctaBanner?: FooterCtaBanner;
  paymentMethods?: FooterPaymentMethods;
  floatingContact?: FloatingContact;
  legalLinks?: LinkRef[];
  copyright: string;
  themeMode?: "dark" | "light" | "auto";
  hidden?: boolean;
};

export type SectionCustomColors = {
  background?: string;
  text?: string;
  primary?: string;
  muted?: string;
  border?: string;
  /** Start and end colors of gradient text (e.g. the hero's highlighted words). */
  gradientFrom?: string;
  gradientTo?: string;
  /** Background and text of cards inside the section, for layouts that have cards. */
  card?: string;
  cardText?: string;
};

export const SECTION_FONT_SIZES = [
  "small",
  "default",
  "normal",
  "medium",
  "large",
  "huge",
] as const;
export type SectionFontSize = (typeof SECTION_FONT_SIZES)[number];

export type SectionSettings = {
  background: (typeof SECTION_BACKGROUNDS)[number];
  hideOnMobile: boolean;
  hideOnDesktop?: boolean;
  spacing?: (typeof SECTION_SPACINGS)[number];
  align?: (typeof SECTION_ALIGNMENTS)[number];
  /** In-page anchor (`#pricing`); lowercase words and hyphens only. */
  anchor?: string;
  customColors?: SectionCustomColors;
  /** Overrides the theme font for this section only. */
  font?: FontKey;
  fontSize?: SectionFontSize;
  headingSize?: SectionFontSize;
  bodySize?: SectionFontSize;
  containerWidth?: string;
  headingWeight?: string;
  headingItalic?: boolean;
  bodyWeight?: string;
  bodyItalic?: boolean;
};

export type HeroFloatingCard = {
  title: string;
  subtitle?: string;
  badge?: string;
  icon?: string;
};

export type HeroRating = {
  stars?: number;
  text?: string;
  avatarCount?: number;
};

export type HeroTrustedBy = {
  label?: string;
  logos?: { label: string; url?: string }[];
};

export type CarouselSlide = {
  title: string;
  subtitle?: string;
  description?: string;
  caption?: string;
  badge?: string;
  image?: ImageRef;
  button?: LinkRef;
  secondaryButton?: LinkRef;
};

export type HeroData = {
  variant: (typeof HERO_VARIANTS)[number];
  eyebrow?: string;
  badgeIcon?: string;
  heading: string;
  highlightText?: string;
  subheading?: string;
  description?: string;
  primaryCta?: LinkRef;
  secondaryCta?: LinkRef;
  tertiaryCta?: LinkRef;
  buttons?: LinkRef[];
  mediaType?: "image" | "video" | "both";
  videoUrl?: string;
  videoAutoplay?: boolean;
  videoControls?: boolean;
  videoLoop?: boolean;
  image?: ImageRef;
  secondaryImage?: ImageRef;
  tertiaryImage?: ImageRef;
  collagePhotos?: 1 | 2 | 3;
  backgroundImage?: ImageRef;
  /** Exact hero sizes; unset values keep the layout's own. */
  sizing?: {
    height?: number;
    headingSize?: number;
    textSize?: number;
    gap?: number;
    buttonsGap?: number;
    buttonSize?: "sm" | "md" | "lg" | "xl";
    textWidth?: number;
  };
  /** background-image variant: 2+ photos crossfade behind the text. */
  backgroundSlides?: ImageRef[];
  /** Seconds per background slide; 0 = no autoplay. */
  slideInterval?: number;
  bgImagePosition?: "bottom" | "center" | "top" | "cover";
  bgOverlayType?: "dark" | "light" | "gradient" | "none";
  backgroundVideoUrl?: string;
  imagePosition?: "right" | "left" | "bottom" | "background" | "card";
  imageStyle?: "mockup" | "rounded" | "glow" | "shadow" | "plain";
  overlayOpacity?: number;
  overlayBlur?: boolean;
  minHeight?: "auto" | "compact" | "screen" | "tall";
  /** Legacy video-banner text alignment; only read by "campaign-banner", and `alignment.all` takes precedence. */
  contentAlign?: (typeof HERO_ALIGNS)[number];
  /** `all` aligns every hero element; per-element keys override it. */
  alignment?: { all?: (typeof HERO_ALIGNS)[number] } & Partial<
    Record<(typeof HERO_ALIGN_ELEMENTS)[number], (typeof HERO_ALIGNS)[number]>
  >;
  buttonShape?: (typeof HERO_BUTTON_SHAPES)[number];
  /** Corner radius in px, used only when `buttonShape` is "custom". */
  buttonRadius?: number;
  bottomShape?: "none" | "wave" | "curve" | "curved" | "slant" | "tilt" | "arch" | "normal";
  rating?: HeroRating;
  floatingCards?: HeroFloatingCard[];
  trustedBy?: HeroTrustedBy;
  carouselSpeed?: number;
  carouselDirection?: "left-to-right" | "right-to-left";
  showDoodles?: boolean;
  curveIntensity?: "none" | "subtle" | "medium" | "dramatic";
  carouselSlides?: CarouselSlide[];
  campaignStats?: { id?: string; label: string; value: string; icon?: string }[];
  campaignProgress?: {
    raisedAmount?: number | string;
    targetAmount?: number | string;
    currency?: string;
    raisedLabel?: string;
    targetLabel?: string;
    percentage?: number;
    donateButton?: LinkRef;
    registerButton?: LinkRef;
  };
  campaignTicker?: { id?: string; name: string; action: string; amount?: string; avatarIcon?: string }[];
  showCampaignTicker?: boolean;
  showCampaignCards?: boolean;
  bannerBottomShape?: "none" | "curved" | "wave" | "normal" | "slant" | "tilt" | "arch";
  bannerCurveDepth?: number;
  bottomDividerColor?: string;
  vintagePolaroids?: { image: ImageRef; caption?: string; rotation?: number }[];
  topStrip?: { left?: string; center?: string; right?: string };
  sunburstTitleWhite?: string;
  circularPortrait?: ImageRef;
  /** registration-form only: small uppercase line above the badge. */
  kicker?: string;
  heroFacts?: { label: string; value: string; highlight?: boolean }[];
  checklist?: string[];
  /** registration-form only: sign-up card that posts to the contact endpoint. */
  registrationForm?: {
    heading?: string;
    subheading?: string;
    submitLabel?: string;
    note?: string;
    fields?: ContactFormField[];
  };
};

export type SectionDataMap = {
  header: HeaderData;
  footer: FooterData;
  hero: HeroData;
  features: {
    eyebrow?: string;
    heading?: string;
    intro?: string;
    variant?: "grid" | "split" | "pastel-icons" | "minimal" | "cards" | "editorial-process" | "colored-pillars" | "polaroid-grid" | "numbered-cards";
    iconStyle?: "pastel-circle" | "square-badge" | "minimal-accent" | "colored-circle" | "none";
    cardStyle?: "transparent" | "surface" | "bordered" | "glass";
    align?: "left" | "center";
    columns: GridColumns;
    mobileColumns: GridColumns;
    iconBackgroundColor?: string;
    items: {
      icon?: IconName | string;
      iconImage?: ImageRef;
      iconColor?: FeatureIconColor | string;
      iconBackgroundColor?: string;
      backgroundColor?: string;
      badge?: string;
      title: string;
      description: string;
    }[];
    splitPosition?: "left" | "right";
    splitImage?: ImageRef;
    splitCta?: LinkRef;
    secondaryCta?: LinkRef;
    bottomCta?: LinkRef;
    showDividers?: boolean;
    dividerStyle?: "inset" | "full";
    dividerColor?: string;
  };
  services: {
    heading: string;
    eyebrow?: string;
    intro?: string;
    variant?:
      | "cards-grid"
      | "bento-grid"
      | "split-showcase"
      | "interactive-list"
      | "horizontal-cards"
      | "minimal-numbered"
      | "editorial-specs"
      | "collection-cards";
    cardStyle?: "surface" | "bordered" | "flat" | "glass" | "glow" | "elevated" | "gradient";
    iconStyle?: "pastel-circle" | "square-badge" | "minimal-accent" | "colored-circle" | "glow-icon" | "none";
    imageAspect?: "16:9" | "4:3" | "1:1" | "21:9" | "auto";
    align?: "left" | "center";
    columns: GridColumns;
    mobileColumns: GridColumns;
    items: {
      title: string;
      description: string;
      badge?: string;
      badgeColor?: string;
      icon?: IconName | string;
      iconImage?: ImageRef;
      iconColor?: string;
      image?: ImageRef;
      price?: string;
      duration?: string;
      features?: string[];
      link?: LinkRef;
      secondaryLink?: LinkRef;
      backgroundColor?: string;
      featured?: boolean;
      stampHighlight?: boolean;
    }[];
    splitPosition?: "left" | "right";
    splitImage?: ImageRef;
    splitTagline?: string;
    splitCta?: LinkRef;
    secondaryCta?: LinkRef;
    bottomCta?: LinkRef;
    bottomSecondaryCta?: LinkRef;
    showBadges?: boolean;
    showIcons?: boolean;
    showImages?: boolean;
    showPrices?: boolean;
    showBullets?: boolean;
    showNumbers?: boolean;
  };
  cards: {
    variant?: (typeof CARDS_VARIANTS)[number];
    eyebrow?: string;
    heading: string;
    intro?: string;
    headerLayout?: (typeof CARDS_HEADER_LAYOUTS)[number];
    headerLink?: LinkRef;
    bottomCta?: LinkRef;
    columns: GridColumns;
    tabletColumns?: GridColumns;
    mobileColumns: GridColumns;
    mobileLayout?: "stack" | "scroll";
    gap?: "sm" | "md" | "lg";
    cardStyle?: (typeof CARDS_CARD_STYLES)[number];
    cardCorners?: (typeof CARDS_CORNERS)[number];
    cardRadius?: number;
    imageAspect?: (typeof CARDS_IMAGE_ASPECTS)[number];
    imageFit?: "cover" | "contain";
    imagePosition?: "left" | "right";
    contentAlign?: "left" | "center";
    hoverEffect?: (typeof CARDS_HOVER_EFFECTS)[number];
    descriptionLines?: number;
    clickableCards?: boolean;
    showImages?: boolean;
    showIcons?: boolean;
    showBadges?: boolean;
    showTags?: boolean;
    showDescription?: boolean;
    showPrices?: boolean;
    showNumbers?: boolean;
    defaultIcon?: string;
    iconPlacement?: (typeof CARDS_ICON_PLACEMENTS)[number];
    iconAlign?: (typeof CARDS_ICON_ALIGNS)[number];
    iconVariant?: (typeof CARDS_ICON_VARIANTS)[number];
    iconShape?: (typeof CARDS_ICON_SHAPES)[number];
    iconRadius?: number;
    iconSize?: (typeof CARDS_ICON_SIZES)[number];
    iconBgColor?: string;
    iconColor?: string;
    iconOffsetY?: number;
    button?: {
      variant?: (typeof CARDS_BUTTON_VARIANTS)[number];
      secondaryVariant?: (typeof CARDS_BUTTON_VARIANTS)[number];
      shape?: (typeof HERO_BUTTON_SHAPES)[number];
      radius?: number;
      size?: (typeof CARDS_BUTTON_SIZES)[number];
      fullWidth?: boolean;
      showArrow?: boolean;
    };
    items: {
      title: string;
      subtitle?: string;
      description?: string;
      image?: ImageRef;
      icon?: IconName | string;
      iconImage?: ImageRef;
      badge?: string;
      tags?: string[];
      price?: string;
      link?: LinkRef;
      secondaryLink?: LinkRef;
      backgroundColor?: string;
      accentColor?: string;
      iconBgColor?: string;
      iconColor?: string;
      featured?: boolean;
      checklist?: Array<string | { text: string; icon?: (typeof CARDS_CHECKLIST_ICONS)[number] }>;
      /** Optional. A YouTube link or an uploaded video file. Omit it to leave the frame without a video. */
      videoUrl?: string;
    }[];
  };
  testimonials: {
    variant?: "cards-grid" | "carousel-slider" | "marquee-wall" | "spotlight-featured" | "minimal-editorial";
    eyebrow?: string;
    heading: string;
    intro?: string;
    cardStyle?: "default" | "bordered" | "flat" | "glass" | "elevated";
    align?: "left" | "center";
    columns?: GridColumns;
    showRatings?: boolean;
    showAvatars?: boolean;
    showBadges?: boolean;
    ratingMetric?: {
      score?: string;
      label?: string;
      count?: string;
    };
    items: {
      quote: string;
      name: string;
      role?: string;
      company?: string;
      avatar?: ImageRef;
      rating?: number;
      verified?: boolean;
      badge?: string;
      highlight?: string;
    }[];
  };
  faq: {
    variant?: "accordion-classic" | "two-column-grid" | "split-sidebar" | "minimal-numbered" | "categorized-cards";
    eyebrow?: string;
    heading: string;
    intro?: string;
    cardStyle?: "default" | "bordered" | "flat" | "glass" | "elevated";
    align?: "left" | "center";
    supportCta?: {
      title?: string;
      description?: string;
      link?: LinkRef;
    };
    items: {
      question: string;
      answer: string;
      category?: string;
      badge?: string;
      isOpenDefault?: boolean;
    }[];
  };
  cta: {
    variant?:
      | "centered-card"
      | "split-visual"
      | "floating-card"
      | "minimal-editorial"
      | "vintage-story"
      | "vintage-banner"
      | "split-banner"
      | "inline-bar"
      | "newsletter";
    eyebrow?: string;
    heading: string;
    text?: string;
    italicText?: string;
    button: LinkRef;
    secondaryButton?: LinkRef;
    trustBadges?: string[];
    highlightMetric?: {
      value: string;
      label: string;
      subtext?: string;
    };
    cardStyle?: "default" | "bordered" | "flat" | "glass" | "elevated" | "contrast";
    align?: "left" | "center";
    /** "split-banner" photo. */
    image?: ImageRef;
    /** "split-banner" text panel colour. */
    panelColor?: string;
    /** "inline-bar" badge icon, e.g. "brand:whatsapp". */
    icon?: string;
    /** "newsletter" email placeholder and thank-you line. */
    placeholder?: string;
    successText?: string;
  };
  contact: {
    variant?: (typeof CONTACT_VARIANTS)[number];
    eyebrow?: string;
    heading: string;
    solidHeading?: string;
    outlineHeading?: string;
    recText?: string;
    timecode?: string;
    timecodeMode?: "live" | "static";
    text?: string;
    email?: string;
    phone?: string;
    address?: string;
    officeHours?: string;
    responseTime?: string;
    showForm: boolean;
    submitLabel: string;
    formHeading?: string;
    serviceOptions?: string[];
    budgetOptions?: string[];
    sceneTakeLabel?: string;
    socialLinksText?: string;
    channels?: {
      label: string;
      value: string;
      description?: string;
      icon?: "mail" | "phone" | "chat" | "user";
    }[];
    cardStyle?: "default" | "bordered" | "flat" | "glass" | "elevated" | "contrast";
    align?: "left" | "center";
    /** Replaces the default name, email and message fields. */
    formFields?: ContactFormField[];
    /** Columns and blocks of the "custom" variant. */
    layout?: ContactLayout;
    /** "custom" variant: shows eyebrow, heading and text above the columns. Defaults to true. */
    showHeader?: boolean;
  };
  text: { variant?: "default" | "pull-quote"; heading?: string; body: string };
  gallery: {
    eyebrow?: string;
    heading?: string;
    intro?: string;
    description?: string;
    columns: GridColumns;
    mobileColumns: GridColumns;
    images: (ImageRef & {
      name?: string;
      title?: string;
      badge?: string;
      description?: string;
      link?: string;
      /** Filter tab the photo belongs to (e.g. "Kitchen"). */
      category?: string;
    })[];
    align?: "left" | "center" | "right";
    imageAspect?: "4:3" | "1:1" | "16:9" | "3:4" | "auto";
    /** "reveal": dark overlay + centred title on hover. */
    cardStyle?: "default" | "surface" | "overlay" | "reveal";
    imageRadius?: "default" | "soft" | "pill" | "sharp";
    cta?: LinkRef;
    /** Shows "All" plus one tab per photo category. */
    filters?: boolean;
    allLabel?: string;
  };
  logos: { heading?: string; grayscale: boolean; logos: ImageRef[] };
  split: {
    eyebrow?: string;
    heading: string;
    body: string;
    bullets: string[];
    image?: ImageRef;
    imagePosition: "left" | "right";
    imageStyle?: "plain" | "polaroid" | "arch";
    imageTapeLabel?: string;
    signature?: string;
    cta?: LinkRef;
  };
  stats: { heading?: string; intro?: string; items: { value: string; label: string }[] };
  pricing: {
    variant?: "cards-grid" | "minimal-monochrome" | "spotlight-tier" | "horizontal-rows";
    eyebrow?: string;
    heading: string;
    intro?: string;
    billingCycleLabel?: string;
    discountBadge?: string;
    footerNote?: string;
    cardStyle?: "default" | "bordered" | "flat" | "glass" | "elevated" | "contrast";
    columns?: 1 | 2 | 3 | 4;
    mobileColumns?: 1 | 2;
    align?: "left" | "center";
    plans: {
      name: string;
      price: string;
      period?: string;
      originalPrice?: string;
      badge?: string;
      description?: string;
      features: string[];
      excludedFeatures?: string[];
      cta?: LinkRef;
      featured: boolean;
      highlightNote?: string;
    }[];
  };
  media: {
    heading?: string;
    caption?: string;
    kind: "image" | "video";
    image?: ImageRef;
    /** YouTube or Vimeo page URL; rendered only as a privacy-enhanced embed. */
    videoUrl?: string;
    aspect: "16:9" | "4:3" | "1:1";
    width: "contained" | "wide";
  };
  team: {
    variant?: "grid-cards" | "spotlight-featured" | "minimal-editorial" | "glass-overlay";
    eyebrow?: string;
    badge?: string;
    heading: string;
    intro?: string;
    cardStyle?: "default" | "bordered" | "flat" | "glass" | "elevated" | "contrast";
    align?: "left" | "center";
    columns: GridColumns;
    mobileColumns: GridColumns;
    members: {
      name: string;
      role?: string;
      department?: string;
      bio?: string;
      location?: string;
      photo?: ImageRef;
      tags?: string[];
      link?: LinkRef;
      socialLinks?: {
        platform: "linkedin" | "twitter" | "github" | "email" | "link";
        url: string;
      }[];
    }[];
  };
  carousel: {
    variant?:
      | "cards"
      | "hero-slider"
      | "showcase"
      | "minimal-editorial"
      | "image-gallery"
      | "image-strip"
      | "image-coverflow"
      | "curved-banner";
    eyebrow?: string;
    heading?: string;
    intro?: string;
    badge?: string;
    slides: CarouselSlide[];
    autoPlay?: boolean;
    interval?: number;
    showArrows?: boolean;
    showDots?: boolean;
    showThumbnails?: boolean;
    imageAspect?: "16:9" | "4:3" | "1:1" | "21:9" | "3:4";
    columns?: 1 | 2 | 3 | 4 | 5 | 6;
    pauseOnHover?: boolean;
    cardStyle?: "default" | "bordered" | "flat" | "glass" | "elevated" | "contrast";
    align?: "left" | "center";
  };
  marquee: {
    variant?: "ticker-text" | "cards-stream" | "pill-badges" | "dual-directional";
    eyebrow?: string;
    heading?: string;
    intro?: string;
    items: {
      text: string;
      badge?: string;
      icon?: IconName | string;
      iconImage?: ImageRef;
      link?: string;
      subtext?: string;
    }[];
    secondaryItems?: {
      text: string;
      badge?: string;
      icon?: IconName | string;
      iconImage?: ImageRef;
      link?: string;
      subtext?: string;
    }[];
    speed?: "slow" | "normal" | "fast";
    direction?: "left" | "right";
    pauseOnHover?: boolean;
    gradientFades?: boolean;
    fontSize?: "small" | "medium" | "large" | "huge";
  };
  auth: {
    variant: (typeof AUTH_VARIANTS)[number];
    defaultView?: (typeof AUTH_VIEWS)[number];
    brandName?: string;
    logo?: ImageRef;
    formPosition?: "left" | "right";
    minHeight?: "auto" | "screen";
    inputStyle?: "outline" | "filled" | "underline" | "pill";
    buttonShape?: "rounded" | "pill" | "square";
    headingSize?: "sm" | "md" | "lg";
    showLabels?: boolean;
    showFieldIcons?: boolean;
    showPasswordToggle?: boolean;
    animation?: (typeof AUTH_ANIMATIONS)[number];
    backgroundMotion?: boolean;
    colors?: { accent?: string; panel?: string; panelText?: string; card?: string };
    panel?: {
      eyebrow?: string;
      heading?: string;
      text?: string;
      registerHeading?: string;
      registerText?: string;
      image?: ImageRef;
      highlights?: string[];
      testimonial?: { quote: string; name: string; role?: string; avatar?: ImageRef };
      stats?: { value: string; label: string }[];
    };
    social: {
      enabled: boolean;
      label?: string;
      style?: "icons" | "full";
      position?: "top" | "bottom";
      showOnRegister?: boolean;
      providers: { provider: (typeof AUTH_SOCIAL_PROVIDERS)[number]; href: string }[];
    };
    login: {
      heading: string;
      subheading?: string;
      fields: AuthField[];
      submitLabel: string;
      showRemember?: boolean;
      rememberLabel?: string;
      forgotLabel?: string;
      switchPrompt?: string;
      switchLabel?: string;
    };
    register: {
      enabled: boolean;
      heading: string;
      subheading?: string;
      fields: AuthField[];
      submitLabel: string;
      showTerms?: boolean;
      termsText?: string;
      termsLink?: LinkRef;
      switchPrompt?: string;
      switchLabel?: string;
    };
    forgot: {
      enabled: boolean;
      heading: string;
      subheading?: string;
      fields: AuthField[];
      submitLabel: string;
      backLabel?: string;
      successHeading?: string;
      successText?: string;
    };
    otp: {
      enabled: boolean;
      heading: string;
      subheading?: string;
      length: 4 | 5 | 6;
      submitLabel: string;
      resendLabel?: string;
      resendSeconds?: number;
      requireOnLogin?: boolean;
      requireOnRegister?: boolean;
      requireOnForgot?: boolean;
    };
    successHeading?: string;
    successText?: string;
    successLink?: LinkRef;
    footerNote?: string;
  };
  custom: {
    width?: "contained" | "wide";
    align?: "start" | "center";
    blocks: CustomBlock[];
  };
  blog: BlogData;
  blog_detail: BlogDetailData;
  products: ProductsData;
  product_detail: ProductDetailData;
  account: AccountData;
  imported_html: ImportedHtmlData;
  showcase: ShowcaseData;
  support_tickets: SupportTicketsData;
  support_track: SupportTrackData;
  support_portal: SupportPortalData;
  booking: BookingData;
  language_switcher: LanguageSwitcherData;
  rooms: RoomsData;
  room_search: RoomSearchData;
};

/** Mirrors frontend support-tickets-types.ts; values are only ever appended. */
export const SUPPORT_TICKETS_VARIANTS = ["card", "split", "help-centre", "compact", "banner"] as const;
export const LANGUAGE_BUTTON_POSITIONS = ["auto", "header", "floating-left", "floating-right", "footer", "manual"] as const;
export const LANGUAGE_LABEL_STYLES = ["name", "code"] as const;
export const LANGUAGE_SWITCHER_VARIANTS = ["dropdown", "inline"] as const;

/** Site-wide language button, kept on the site header. Mirrors frontend language-switcher-types.ts. */
export type LanguageButtonSettings = {
  /** Unset is "auto". "manual" shows it only in Language switcher blocks. */
  position?: (typeof LANGUAGE_BUTTON_POSITIONS)[number];
  label?: (typeof LANGUAGE_LABEL_STYLES)[number];
  /** Globe icon; unset is on. */
  icon?: boolean;
};

/** "Language switcher" block: the language menu wherever the owner places it. */
export type LanguageSwitcherData = {
  variant?: (typeof LANGUAGE_SWITCHER_VARIANTS)[number];
  align?: "left" | "center" | "right";
  label?: (typeof LANGUAGE_LABEL_STYLES)[number];
  icon?: boolean;
  heading?: string;
};

export const SUPPORT_TRACK_VARIANTS = ["light", "brand"] as const;

/** The live "Raise a ticket" form section. */
export type SupportTicketsData = {
  variant?: (typeof SUPPORT_TICKETS_VARIANTS)[number];
  heading?: string;
  text?: string;
  submitLabel?: string;
  successHeading?: string;
  successText?: string;
  showMyTicketsLink?: boolean;
  stepsHeading?: string;
  steps?: { title: string; text?: string }[];
  contactEmail?: string;
  contactPhone?: string;
  hours?: string;
  tilesHeading?: string;
  otherTileLabel?: string;
};

/** Mirrors frontend support-tickets-types.ts; values are only ever appended. */
export const SUPPORT_PORTAL_VARIANTS = ["classic", "dashboard", "sidebar", "timeline", "minimal"] as const;
export const SUPPORT_PORTAL_PREVIEWS = ["signin", "code", "list", "ticket", "new"] as const;

/** The Support portal: sign in with an emailed code, then My tickets. */
export type SupportPortalData = {
  variant?: (typeof SUPPORT_PORTAL_VARIANTS)[number];
  /** Which state the editor canvas shows; visitors always get the real one. */
  preview?: (typeof SUPPORT_PORTAL_PREVIEWS)[number];
  heading?: string;
  text?: string;
  signInHeading?: string;
  signInText?: string;
};

/** Mirrors frontend booking-types.ts; values are only ever appended. */
export const BOOKING_VARIANTS = ["split", "stacked"] as const;

/** Mirrors frontend room-booking-types.ts; values are only ever appended. */
export const ROOMS_VARIANTS = ["cards", "rows", "gallery", "compact", "engine", "luxury", "dark"] as const;
export const ROOM_SEARCH_VARIANTS = ["bar", "card", "photo", "slim"] as const;
export const ROOM_FILTER_POSITIONS = ["top", "side"] as const;

/** "Room booking": search, free rooms, guest details, payment and confirmation in one section. */
export type RoomsData = {
  variant?: (typeof ROOMS_VARIANTS)[number];
  heading?: string;
  text?: string;
  searchLabel?: string;
  continueLabel?: string;
  payLabel?: string;
  /** Guest filters; a missing key counts as on. */
  filters?: { kind?: boolean; price?: boolean; facilities?: boolean; fits?: boolean; soldOut?: boolean };
  filterPosition?: (typeof ROOM_FILTER_POSITIONS)[number];
};

/** "Room search bar": dates and guests that open the Room booking page with them filled in. */
export type RoomSearchData = {
  variant?: (typeof ROOM_SEARCH_VARIANTS)[number];
  /** Photo behind the box (photo design). */
  backgroundImage?: ImageRef;
  heading?: string;
  text?: string;
  buttonLabel?: string;
  /** The page with the Room booking section, e.g. "/rooms". */
  targetPath?: string;
};

/** "Booking calendar": open appointment times for every visitor; sign-in only to book. */
export type BookingData = {
  variant?: (typeof BOOKING_VARIANTS)[number];
  heading?: string;
  text?: string;
  myLinkLabel?: string;
};

/** Slim "Track my tickets" band linking to My tickets. */
export type SupportTrackData = {
  variant?: (typeof SUPPORT_TRACK_VARIANTS)[number];
  heading?: string;
  text?: string;
  buttonLabel?: string;
};

/** One editable text node extracted from an imported HTML page. */
export type ImportedHtmlText = {
  id: string;
  label: string;
  value: string;
};

/** Replaceable image/video reference from an imported HTML page. */
export type ImportedHtmlMediaSlot = {
  key: string;
  kind: "image" | "video";
  url: string;
  alt?: string;
};

/** Full-fidelity HTML import: sanitized markup + scoped CSS + editable fields. */
export type ImportedHtmlData = {
  title?: string;
  /** Sanitized markup; editable nodes carry data-wb-text-id / data-wb-media-key. */
  html: string;
  /** Stylesheet already scoped under `.wb-site .{scope}` and reduced to this block's rules. */
  css?: string;
  /** Scope class shared by every block from the same import (`wbi-…`). */
  scope?: string;
  /** Set on the imported site header/footer blocks. */
  chrome?: "header" | "footer";
  texts?: ImportedHtmlText[];
  mediaSlots?: ImportedHtmlMediaSlot[];
};

export const BLOG_DETAIL_DESIGNS = [
  "minimalist-editorial",
  "split-hero",
  "immersive-dark",
  "magazine-classic",
  "newsletter-tech",
  "floating-card",
  "sticky-sidebar",
  "swiss-brutalist",
  "visual-story",
  "glassmorphism-deck",
] as const;

export type BlogDetailDesign = (typeof BLOG_DETAIL_DESIGNS)[number];

export const BLOG_SOCIAL_PLATFORMS = [
  "facebook",
  "instagram",
  "twitter",
  "linkedin",
  "youtube",
  "tiktok",
  "threads",
  "pinterest",
  "whatsapp",
  "telegram",
  "github",
  "website",
  "email",
] as const;

export const BLOG_SHARE_PLATFORMS = [
  "twitter",
  "linkedin",
  "facebook",
  "whatsapp",
  "telegram",
  "pinterest",
  "email",
  "copy",
] as const;

type BlogSocialLink = {
  platform: (typeof BLOG_SOCIAL_PLATFORMS)[number];
  url: string;
};

export type BlogPostItem = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: ImageRef;
  category: string;
  authorName: string;
  authorAvatar?: ImageRef;
  date: string;
  readTime: string;
  featured?: boolean;
  readMoreLabel?: string;
};

export type ProductsData = {
  /** "aisle": a side menu of category groups, then one block per category (heading, note, product cards). */
  design?: "classic-grid" | "editorial" | "compact" | "showcase" | "featured-grid" | "aisle" | "rows" | "menu" | "booking";
  /** "booking": the booking form's words and fields (frontend BOOKING_FORM_DEFAULTS when unset). */
  booking?: Record<string, string | boolean | undefined>;
  /** "aisle": text after each category note on its badge. */
  noteSuffix?: string;
  /** Product card look. "fresh" = grocery cards (tag, description, price with an Add button). */
  cardStyle?: "standard" | "fresh";
  /** "featured-grid" without picks: only products in these categories (by name). */
  categories?: string[];
  /** "featured-grid" without picks: only products whose category is in this shelf group; falls back to categories. */
  categoryGroup?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  layout?: "grid-3" | "grid-2" | "grid-4";
  /** "featured-grid": products shown (4, 8 or 12), view-all link and badge on the first `badgeCount` cards. */
  limit?: number;
  viewAllLink?: LinkRef;
  badgeLabel?: string;
  badgeCount?: number;
  cardButton?: "single" | "cart-buy";
  /** "featured-grid": hand-picked product per card, in order. */
  picks?: { productId: string; badge?: string }[];
  showSearch?: boolean;
  showCategoryFilter?: boolean;
  showSort?: boolean;
  showCartIcon?: boolean;
  /** Address of the page that holds the product detail section, such as "/product". */
  detailBase?: string;
  emptyMessage?: string;
};

export type ProductDetailData = {
  design?: "split" | "gallery-focus" | "editorial" | "compact" | "accordion" | "showroom" | "boutique";
  backLabel?: string;
  backHref?: string;
  showDescription?: boolean;
  showStock?: boolean;
  /** Shows the shop's order cancellation policy under the description. */
  showCancellationPolicy?: boolean;
  /** Shows the product return policy under the description. */
  showReturnPolicy?: boolean;
  /** Shows active cart-wide and product coupons on the detail page. */
  showCoupons?: boolean;
  /** Shows the delivery charge from Shop → Delivery near the price. Unset shows it. */
  showDeliveryNote?: boolean;
  /** Extra delivery line the shop adds, such as "Ships in 2–3 days". */
  deliveryNote?: string;
};

export type BlogData = {
  variant?: "default" | "vintage-journal" | "inset-cards";
  eyebrow?: string;
  title: string;
  italicTitle?: string;
  subtitle?: string;
  categories: string[];
  layout?: "grid-3" | "grid-2" | "magazine";
  showNewsletterCard?: boolean;
  newsletterTitle?: string;
  newsletterDescription?: string;
  newsletterPlaceholder?: string;
  newsletterButtonText?: string;
  posts: BlogPostItem[];
};

export type BlogContentSection = {
  heading?: string;
  subheading?: string;
  paragraphs: string[];
  quote?: string;
  quoteAuthor?: string;
  callout?: string;
  image?: ImageRef;
};

export type BlogDetailData = {
  design: BlogDetailDesign;
  title: string;
  subtitle?: string;
  category: string;
  date: string;
  authorName: string;
  authorRole?: string;
  authorAvatar?: ImageRef;
  authorBio?: string;
  authorSocialLinks?: BlogSocialLink[];
  readTime: string;
  coverImage?: ImageRef;
  coverImageCaption?: string;
  content: BlogContentSection[];
  tags: string[];
  showShareButtons?: boolean;
  sharePlatforms?: (typeof BLOG_SHARE_PLATFORMS)[number][];
  socialLinks?: BlogSocialLink[];
  socialLinksTitle?: string;
  showAuthorBio?: boolean;
  showNewsletter?: boolean;
  newsletterTitle?: string;
  newsletterDescription?: string;
};

export type SectionOf<T extends SectionType> = T extends SectionType
  ? { id: string; type: T; hidden: boolean; settings: SectionSettings; data: SectionDataMap[T] }
  : never;

export type Section = SectionOf<SectionType>;
