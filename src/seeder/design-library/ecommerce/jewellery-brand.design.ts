/**
 * Jewellery Brand design blocks, made by the website builder's HTML import from the Jewellery Brand design
 * (Jewellery-Brand.zip). Generated data: change it in the editor and re-export rather than by hand.
 * Collections and portfolio lists are filled from admin on the live site (modules/jewellery); the shop grid from the
 * live shop (site-kit/shop-design-hooks).
 */
import { env } from "../../../config/env.js";
import type { TemplateFooter, TemplateHeader, TemplateSection } from "../../../modules/websites/types/template.types.js";

const ASSETS = `${env.FRONTEND_URL}/template-assets/jewellery-brand`;

/** Public URL of one of the design's pictures (frontend public/template-assets/jewellery-brand). */
export const jewelAsset = (file: string) => `${ASSETS}/${file}`;

type Blocks = Record<string, TemplateSection[]>;

/** Imported design blocks; {{JEWEL_ASSETS}} marks where each picture lives. */
const DESIGN = {
 "header": {
  "design": "logo-left",
  "logo": {
   "url": "{{JEWEL_ASSETS}}/images/logo.svg",
   "alt": "Aurelle Atelier"
  },
  "menu": [
   {
    "label": "About",
    "href": "/about"
   },
   {
    "label": "Designer",
    "href": "/designer"
   },
   {
    "label": "Collections",
    "href": "/collections"
   },
   {
    "label": "Portfolio",
    "href": "/portfolio"
   },
   {
    "label": "Gallery",
    "href": "/gallery"
   },
   {
    "label": "Shop",
    "href": "/shop"
   },
   {
    "label": "Custom design",
    "href": "/custom"
   },
   {
    "label": "Contact",
    "href": "/contact"
   }
  ],
  "sticky": true,
  "hidden": false,
  "imported": {
   "title": "Site header",
   "html": "<header class=\"hd\"><div class=\"hd-in\">\n <a class=\"logo\" href=\"/\" aria-label=\"Home\"><img class=\"jw-mark\" src=\"{{JEWEL_ASSETS}}/images/logo.svg\" width=\"40\" height=\"40\" alt=\"\" data-wb-media-key=\"m0\"><span data-wb-text-id=\"t0\">Aurelle Atelier</span></a>\n <nav class=\"nav\" aria-label=\"Main\" data-wb-nav=\"\" data-wb-nav-open-class=\"open\"><button class=\"ib nav-x\" aria-label=\"Close menu\" type=\"button\" data-wb-nav-toggle=\"\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\"></path></svg></button>\n  <a href=\"/about\" data-wb-text-id=\"t1\">About</a><a href=\"/designer\" data-wb-text-id=\"t2\">Designer</a><a href=\"/collections\" data-wb-text-id=\"t3\">Collections</a><a href=\"/portfolio\" data-wb-text-id=\"t4\">Portfolio</a><a href=\"/gallery\" data-wb-text-id=\"t5\">Gallery</a><a href=\"/shop\" data-wb-text-id=\"t6\">Shop</a><a href=\"/custom\" data-wb-text-id=\"t7\">Custom design</a><a href=\"/contact\" data-wb-text-id=\"t8\">Contact</a>\n </nav>\n <div class=\"hd-act\">\n  <a class=\"ib\" href=\"/account?panel=wishlist\" aria-label=\"Wishlist\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z\"></path></svg></a>\n  <a class=\"ib\" href=\"/account\" aria-label=\"Account\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"></circle><path d=\"M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6\"></path></svg></a>\n  <a class=\"ib\" href=\"/account?panel=cart\" aria-label=\"Shopping bag\" data-wb-cart-summary=\"\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 8h14l-1 12H6L5 8z\"></path><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"></path></svg><b data-wb-cart-summary-count=\"\" data-wb-text-id=\"t9\">0</b></a>\n  <a class=\"btn ghost sm hide-m\" href=\"/custom\" data-wb-text-id=\"t10\">Commission a piece</a>\n  <button class=\"ib burger\" aria-label=\"Open menu\" type=\"button\" data-wb-nav-toggle=\"\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 7h18M3 12h18M3 17h18\"></path></svg></button>\n </div>\n</div></header>",
   "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439184407{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439184407[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439184407[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439184407 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439184407{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439184407 a{color:inherit}\n.wb-site .wbi-786439184407 img{max-width:100%}\n.wb-site .wbi-786439184407 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439184407 .sm{font-size:14.5px}\n.wb-site .wbi-786439184407 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 24px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 14.5px/1 var(--fb);letter-spacing:.02em;text-decoration:none;cursor:pointer;border-radius:0;transition:background .3s,color .3s,border-color .3s;white-space:nowrap}\n.wb-site .wbi-786439184407 .btn:hover{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-786439184407 .btn.ghost{background:transparent;color:inherit;border-color:currentColor}\n.wb-site .wbi-786439184407 .btn.ghost:hover{border-color:var(--gold);color:var(--gi)}\n.wb-site .wbi-786439184407 .btn.sm{min-height:40px;padding:0 16px;font-size:13.5px}\n.wb-site .wbi-786439184407 .hd{position:sticky;top:0;z-index:40;background:color-mix(in srgb,var(--bg) 96%,transparent);border-bottom:1px solid var(--line);transition:background .5s,color .5s,border-color .5s}\n.wb-site .wbi-786439184407 .hd-in{max-width:1320px;margin:auto;display:flex;align-items:center;gap:24px;padding:0 max(4cqw,16px);min-height:76px}\n.wb-site .wbi-786439184407 .logo{display:flex;align-items:center;gap:12px;text-decoration:none;font-family:var(--fh);font-size:26px;font-weight:500;white-space:nowrap;line-height:1}\n.wb-site .wbi-786439184407 .logo .jw-mark{width:40px;height:40px;flex:none}\n.wb-site .wbi-786439184407 .nav{display:flex;gap:26px;margin-left:auto;align-items:center}\n.wb-site .wbi-786439184407 .nav a{text-decoration:none;font-size:14.5px;padding:6px 0;border-bottom:1px solid transparent;white-space:nowrap}\n.wb-site .wbi-786439184407 .nav a:hover{border-color:var(--gold)}\n.wb-site .wbi-786439184407 .hd-act{display:flex;align-items:center;gap:4px}\n.wb-site .wbi-786439184407 .ib{width:44px;height:44px;display:grid;place-items:center;background:none;border:0;color:inherit;cursor:pointer;position:relative;text-decoration:none;border-radius:50%;flex:none}\n.wb-site .wbi-786439184407 .ib:hover{color:var(--gi)}\n.wb-site .wbi-786439184407 .ib b{position:absolute;top:4px;right:2px;min-width:18px;height:18px;border-radius:9px;background:var(--gold);color:#1b1815;font:600 11px/18px var(--fb);text-align:center;padding:0 4px}\n.wb-site .wbi-786439184407 .burger, .wb-site .wbi-786439184407 .nav-x{display:none}\n@container wb-site (max-width:1180px){.wb-site .wbi-786439184407 .burger{display:grid}\n.wb-site .wbi-786439184407 .hide-m{display:none}\n.wb-site .wbi-786439184407 .nav{color:var(--ink);position:fixed;inset:0 0 0 auto;width:min(360px,88cqw);flex-direction:column;align-items:stretch;gap:0;background:var(--bg);padding:84px 28px 28px;transform:translateX(105%);visibility:hidden;transition:transform .4s,visibility .4s;z-index:60;box-shadow:-20px 0 60px rgba(0,0,0,.18);margin:0;overflow:auto}\n.wb-site .wbi-786439184407 .nav a{font-family:var(--fh);font-size:26px;padding:12px 0;border-bottom:1px solid var(--line)}\n.wb-site .wbi-786439184407 .nav-x{display:grid;position:absolute;top:16px;right:16px}\n.wb-site .wbi-786439184407 .menu-open .nav{transform:none;visibility:visible}\n.wb-site .wbi-786439184407 .hd-act{margin-left:auto}}\n@container wb-site (max-width:420px){.wb-site .wbi-786439184407 .logo{font-size:21px}\n.wb-site .wbi-786439184407 .logo .jw-mark{display:none}}\n.wb-site .wbi-786439184407 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439184407 *, .wb-site .wbi-786439184407 *::before, .wb-site .wbi-786439184407 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439184407{color-scheme:light}\n@container wb-site (max-width:1180px){.wb-site .wbi-786439184407 .nav.open{transform:none;visibility:visible}}",
   "scope": "wbi-786439184407",
   "texts": [
    {
     "id": "t0",
     "label": "Text",
     "value": "Aurelle Atelier"
    },
    {
     "id": "t1",
     "label": "Link",
     "value": "About"
    },
    {
     "id": "t2",
     "label": "Link",
     "value": "Designer"
    },
    {
     "id": "t3",
     "label": "Link",
     "value": "Collections"
    },
    {
     "id": "t4",
     "label": "Link",
     "value": "Portfolio"
    },
    {
     "id": "t5",
     "label": "Link",
     "value": "Gallery"
    },
    {
     "id": "t6",
     "label": "Link",
     "value": "Shop"
    },
    {
     "id": "t7",
     "label": "Link",
     "value": "Custom design"
    },
    {
     "id": "t8",
     "label": "Link",
     "value": "Contact"
    },
    {
     "id": "t9",
     "label": "Bold text",
     "value": "0"
    },
    {
     "id": "t10",
     "label": "Link",
     "value": "Commission a piece"
    }
   ],
   "mediaSlots": [
    {
     "key": "m0",
     "kind": "image",
     "url": "{{JEWEL_ASSETS}}/images/logo.svg"
    }
   ]
  }
 },
 "footer": {
  "design": "simple",
  "columns": [],
  "social": [],
  "hidden": false,
  "imported": {
   "title": "Site footer",
   "html": "<footer class=\"ft\">\n <div class=\"ft-in\">\n  <div><a class=\"logo\" href=\"/\"><img class=\"jw-mark\" src=\"{{JEWEL_ASSETS}}/images/logo-light.svg\" width=\"40\" height=\"40\" alt=\"\" data-wb-media-key=\"m0\"><span data-wb-text-id=\"t0\">Aurelle Atelier</span></a><p data-wb-text-id=\"t1\">An independent fine-jewellery studio by designer Ananya Rao, creating sketch-led rings, bridal pieces and one-of-a-kind commissions.</p><div class=\"soc\"><a href=\"https://www.instagram.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Instagram\"><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"></rect><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><circle cx=\"17.5\" cy=\"6.5\" r=\".6\" fill=\"currentColor\"></circle></svg></a><a href=\"https://www.pinterest.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Pinterest\"><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M10.5 20l2-8.5M10 14.5c.5 1 1.4 1.5 2.5 1.5 2.2 0 3.5-2 3.5-4.2C16 9.3 14.2 7.5 12 7.5S8 9.2 8 11.5c0 .9.3 1.6.8 2\"></path></svg></a><a href=\"https://www.linkedin.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"LinkedIn\"><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"></rect><path d=\"M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6s2.2.9 2.2 2.6V16\"></path></svg></a></div></div>\n  <div><h4 data-wb-text-id=\"t2\">Explore</h4><div><a href=\"/about\" data-wb-text-id=\"t3\">About</a><a href=\"/designer\" data-wb-text-id=\"t4\">Designer</a><a href=\"/collections\" data-wb-text-id=\"t5\">Collections</a><a href=\"/portfolio\" data-wb-text-id=\"t6\">Portfolio</a><a href=\"/gallery\" data-wb-text-id=\"t7\">Gallery</a><a href=\"/shop\" data-wb-text-id=\"t8\">Shop</a><a href=\"/custom\" data-wb-text-id=\"t9\">Custom design</a></div></div>\n  <div><h4 data-wb-text-id=\"t10\">Studio</h4><div><a href=\"mailto:studio@aurelle.example\" data-wb-text-id=\"t11\">studio@aurelle.example</a><a href=\"tel:+919800000000\" data-wb-text-id=\"t12\">+91 98000 00000</a><a href=\"https://wa.me/919800000000\" target=\"_blank\" rel=\"noopener noreferrer\" data-wb-text-id=\"t13\">WhatsApp</a><a href=\"/contact\" data-wb-text-id=\"t14\">Visit &amp; contact</a></div></div>\n  <div><h4 data-wb-text-id=\"t15\">Visit</h4><div><p data-wb-text-id=\"t16\">Studio 4, 12th Main, Indiranagar, Bengaluru 560038</p><p data-wb-text-id=\"t17\">Tue–Sat, 11 am – 7 pm · by appointment</p><a href=\"https://www.google.com/maps/search/?api=1&amp;query=Indiranagar+Bengaluru\" target=\"_blank\" rel=\"noopener noreferrer\" data-wb-text-id=\"t18\">Open in Google Maps ↗</a></div></div>\n </div>\n <div class=\"ft-b\"><span data-wb-text-id=\"t19\">© Aurelle Atelier</span><span><a href=\"/privacy-policy\" data-wb-text-id=\"t20\">Privacy policy</a> · <a href=\"/terms-of-service\" data-wb-text-id=\"t21\">Terms &amp; conditions</a> · <a href=\"/refund-policy\" data-wb-text-id=\"t22\">Refunds</a> · <a href=\"/account?panel=orders\" data-wb-text-id=\"t23\">Track my order</a></span></div>\n</footer>",
   "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-78643978c576{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-78643978c576[data-theme=light]{color-scheme:light}\n.wb-site .wbi-78643978c576[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-78643978c576 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-78643978c576{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-78643978c576 h4{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-78643978c576 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-78643978c576 a{color:inherit}\n.wb-site .wbi-78643978c576 img{max-width:100%}\n.wb-site .wbi-78643978c576 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-78643978c576 .logo{display:flex;align-items:center;gap:12px;text-decoration:none;font-family:var(--fh);font-size:26px;font-weight:500;white-space:nowrap;line-height:1}\n.wb-site .wbi-78643978c576 .logo .jw-mark{width:40px;height:40px;flex:none}\n@container wb-site (max-width:420px){.wb-site .wbi-78643978c576 .logo{font-size:21px}\n.wb-site .wbi-78643978c576 .logo .jw-mark{display:none}}\n.wb-site .wbi-78643978c576 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-78643978c576 .ft{background-color:var(--deep);color:var(--odm);padding:72px max(5cqw,18px) 28px}\n.wb-site .wbi-78643978c576 .ft-in{max-width:1240px;margin:auto;display:grid;grid-template-columns:minmax(0,1.4fr) repeat(3,minmax(0,1fr));gap:40px}\n.wb-site .wbi-78643978c576 .ft .logo{color:var(--od);margin-bottom:16px}\n.wb-site .wbi-78643978c576 .ft h4{font-family:var(--fb);font-size:14.5px;font-weight:500;color:var(--od);margin-bottom:12px}\n.wb-site .wbi-78643978c576 .ft a{text-decoration:none;display:block;padding:5px 0;color:var(--odm)}\n.wb-site .wbi-78643978c576 .ft a:hover{color:var(--gold)}\n.wb-site .wbi-78643978c576 .ft p{font-size:15px}\n.wb-site .wbi-78643978c576 .ft-b{max-width:1240px;margin:56px auto 0;padding-top:22px;border-top:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;font-size:13.5px}\n.wb-site .wbi-78643978c576 .ft-b a{display:inline}\n@container wb-site (max-width:800px){.wb-site .wbi-78643978c576 .ft-in{grid-template-columns:repeat(2,minmax(0,1fr))}\n.wb-site .wbi-78643978c576 .ft-in>:first-child{grid-column:1/-1}}\n.wb-site .wbi-78643978c576 .soc{display:flex;gap:4px;flex-wrap:wrap}\n.wb-site .wbi-78643978c576 .soc a{display:grid!important;place-items:center;width:44px;height:44px;border:1px solid var(--line);border-radius:50%;padding:0!important}\n.wb-site .wbi-78643978c576 .ft .soc a{border-color:rgba(255,255,255,.18)}\n.wb-site .wbi-78643978c576 .ft{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-78643978c576 *, .wb-site .wbi-78643978c576 *::before, .wb-site .wbi-78643978c576 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-78643978c576{color-scheme:light}",
   "scope": "wbi-78643978c576",
   "texts": [
    {
     "id": "t0",
     "label": "Text",
     "value": "Aurelle Atelier"
    },
    {
     "id": "t1",
     "label": "Paragraph",
     "value": "An independent fine-jewellery studio by designer Ananya Rao, creating sketch-led rings, bridal pieces and one-of-a-kind commissions."
    },
    {
     "id": "t2",
     "label": "Subheading",
     "value": "Explore"
    },
    {
     "id": "t3",
     "label": "Link",
     "value": "About"
    },
    {
     "id": "t4",
     "label": "Link",
     "value": "Designer"
    },
    {
     "id": "t5",
     "label": "Link",
     "value": "Collections"
    },
    {
     "id": "t6",
     "label": "Link",
     "value": "Portfolio"
    },
    {
     "id": "t7",
     "label": "Link",
     "value": "Gallery"
    },
    {
     "id": "t8",
     "label": "Link",
     "value": "Shop"
    },
    {
     "id": "t9",
     "label": "Link",
     "value": "Custom design"
    },
    {
     "id": "t10",
     "label": "Subheading",
     "value": "Studio"
    },
    {
     "id": "t11",
     "label": "Link",
     "value": "studio@aurelle.example"
    },
    {
     "id": "t12",
     "label": "Link",
     "value": "+91 98000 00000"
    },
    {
     "id": "t13",
     "label": "Link",
     "value": "WhatsApp"
    },
    {
     "id": "t14",
     "label": "Link",
     "value": "Visit & contact"
    },
    {
     "id": "t15",
     "label": "Subheading",
     "value": "Visit"
    },
    {
     "id": "t16",
     "label": "Paragraph",
     "value": "Studio 4, 12th Main, Indiranagar, Bengaluru 560038"
    },
    {
     "id": "t17",
     "label": "Paragraph",
     "value": "Tue–Sat, 11 am – 7 pm · by appointment"
    },
    {
     "id": "t18",
     "label": "Link",
     "value": "Open in Google Maps ↗"
    },
    {
     "id": "t19",
     "label": "Text",
     "value": "© Aurelle Atelier"
    },
    {
     "id": "t20",
     "label": "Link",
     "value": "Privacy policy"
    },
    {
     "id": "t21",
     "label": "Link",
     "value": "Terms & conditions"
    },
    {
     "id": "t22",
     "label": "Link",
     "value": "Refunds"
    },
    {
     "id": "t23",
     "label": "Link",
     "value": "Track my order"
    }
   ],
   "mediaSlots": [
    {
     "key": "m0",
     "kind": "image",
     "url": "{{JEWEL_ASSETS}}/images/logo-light.svg"
    }
   ]
  }
 },
 "blocks": {
  "home": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Jewellery that begins as a pencil line",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"hero\"><div class=\"hero-in\"><div class=\"hero-tx\"><p class=\"kick\" data-wb-text-id=\"t0\">Fine jewellery · Bengaluru</p><h1 data-wb-text-id=\"t1\">Jewellery that begins as a pencil line</h1><p class=\"lead\" data-wb-text-id=\"t2\">Sketch-led rings, bridal heirlooms and one-of-a-kind commissions, designed and finished by hand.</p><div class=\"btns\"><a class=\"btn gold\" href=\"/collections\" data-wb-text-id=\"t3\">Explore the collection</a><a class=\"btn ghost\" href=\"/custom\" data-wb-text-id=\"t4\">Commission a piece</a></div></div><div class=\"hero-pic\"><img src=\"{{JEWEL_ASSETS}}/images/hero.svg\" alt=\"Aurelle Atelier signature jewellery\" data-wb-media-key=\"m0\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864393f9a38{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864393f9a38[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864393f9a38[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864393f9a38 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864393f9a38{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864393f9a38 h1{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864393f9a38 h1{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864393f9a38 h1{font-size:clamp(40px,6cqw,78px)}\n.wb-site .wbi-7864393f9a38 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864393f9a38 a{color:inherit}\n.wb-site .wbi-7864393f9a38 img{max-width:100%}\n.wb-site .wbi-7864393f9a38 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864393f9a38 .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-7864393f9a38 .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-7864393f9a38 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 24px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 14.5px/1 var(--fb);letter-spacing:.02em;text-decoration:none;cursor:pointer;border-radius:0;transition:background .3s,color .3s,border-color .3s;white-space:nowrap}\n.wb-site .wbi-7864393f9a38 .btn:hover{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-7864393f9a38 .btn.gold{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-7864393f9a38 .btn.gold:hover{background:transparent;color:var(--gold)}\n.wb-site .wbi-7864393f9a38 .btn.ghost{background:transparent;color:inherit;border-color:currentColor}\n.wb-site .wbi-7864393f9a38 .btn.ghost:hover{border-color:var(--gold);color:var(--gi)}\n.wb-site .wbi-7864393f9a38 .btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}\n.wb-site .wbi-7864393f9a38 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864393f9a38 .hero{background-color:var(--deep);color:var(--od)}\n.wb-site .wbi-7864393f9a38 .hero-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);min-height:min(86vh,800px)}\n.wb-site .wbi-7864393f9a38 .hero-tx{align-self:center;padding:clamp(48px,7cqw,110px) max(5cqw,18px)}\n.wb-site .wbi-7864393f9a38 .hero h1{color:#f6efe3}\n.wb-site .wbi-7864393f9a38 .hero .lead{color:var(--odm);max-width:46ch}\n.wb-site .wbi-7864393f9a38 .hero .kick{color:var(--gold)}\n.wb-site .wbi-7864393f9a38 .hero-pic{position:relative;min-height:420px;overflow:hidden}\n.wb-site .wbi-7864393f9a38 .hero-pic>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:wbi-786439-kb 26s ease-in-out infinite alternate}\n@keyframes wbi-786439-kb{to{transform:scale(1.08) translateY(-1.5%)}}\n.wb-site .wbi-7864393f9a38 .hero-pic::after{content:'';position:absolute;inset:clamp(14px,2.2cqw,30px);border:1px solid color-mix(in srgb,var(--gold) 50%,transparent);pointer-events:none}\n@container wb-site (max-width:820px){.wb-site .wbi-7864393f9a38 .hero-in{grid-template-columns:minmax(0,1fr)}\n.wb-site .wbi-7864393f9a38 .hero-pic{min-height:70cqw}}\n.wb-site .wbi-7864393f9a38 .hero-tx>*{animation:wbi-786439-up 1.2s cubic-bezier(.2,.7,.2,1) both}\n.wb-site .wbi-7864393f9a38 .hero-tx>:nth-child(2){animation-delay:.12s}\n.wb-site .wbi-7864393f9a38 .hero-tx>:nth-child(3){animation-delay:.24s}\n.wb-site .wbi-7864393f9a38 .hero-tx>:nth-child(4){animation-delay:.36s}\n@keyframes wbi-786439-up{from{opacity:0;transform:translateY(28px)}}\n.wb-site .wbi-7864393f9a38 .hero{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}\n.wb-site .wbi-7864393f9a38 .btn.gold{position:relative;overflow:hidden;isolation:isolate}\n.wb-site .wbi-7864393f9a38 .btn.gold::after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);transform:translateX(-120%);animation:wbi-786439-shine 5s ease-in-out 2.5s infinite;pointer-events:none}\n@keyframes wbi-786439-shine{0%,62%{transform:translateX(-120%)}100%{transform:translateX(120%)}}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864393f9a38 *, .wb-site .wbi-7864393f9a38 *::before, .wb-site .wbi-7864393f9a38 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864393f9a38{color-scheme:light}",
     "scope": "wbi-7864393f9a38",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Fine jewellery · Bengaluru"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Jewellery that begins as a pencil line"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Sketch-led rings, bridal heirlooms and one-of-a-kind commissions, designed and finished by hand."
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Explore the collection"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Commission a piece"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/hero.svg",
       "alt": "Aurelle Atelier signature jewellery"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Home block 2",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"mq\"><div><div class=\"g\"><span data-wb-text-id=\"t0\">Designed by hand in Bengaluru</span><span class=\"dm\">✦</span><span data-wb-text-id=\"t1\">Recycled gold</span><span class=\"dm\">✦</span><span data-wb-text-id=\"t2\">Certified gemstones</span><span class=\"dm\">✦</span><span data-wb-text-id=\"t3\">Made to order in your size</span><span class=\"dm\">✦</span><span data-wb-text-id=\"t4\">Lifetime care &amp; polishing</span><span class=\"dm\">✦</span></div><div class=\"g\" aria-hidden=\"true\"><span data-wb-text-id=\"t5\">Designed by hand in Bengaluru</span><span class=\"dm\">✦</span><span data-wb-text-id=\"t6\">Recycled gold</span><span class=\"dm\">✦</span><span data-wb-text-id=\"t7\">Certified gemstones</span><span class=\"dm\">✦</span><span data-wb-text-id=\"t8\">Made to order in your size</span><span class=\"dm\">✦</span><span data-wb-text-id=\"t9\">Lifetime care &amp; polishing</span><span class=\"dm\">✦</span></div></div></div></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439a3477f{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439a3477f[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439a3477f[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439a3477f *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439a3477f{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439a3477f :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439a3477f .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-786439a3477f .mq{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}\n.wb-site .wbi-786439a3477f .mq{overflow:hidden;background-color:var(--deep);border-top:1px solid rgba(255,255,255,.08);padding:20px 0}\n.wb-site .wbi-786439a3477f .mq>div{display:flex;width:max-content;animation:wbi-786439-mq 50s linear infinite}\n.wb-site .wbi-786439a3477f .mq .g{display:flex;align-items:center}\n.wb-site .wbi-786439a3477f .mq span{font-family:var(--fh);font-style:italic;font-size:clamp(19px,2cqw,24px);padding:0 26px;white-space:nowrap;color:#efe4cf}\n.wb-site .wbi-786439a3477f .mq .dm{font-style:normal;font-size:13px;color:var(--gold);padding:0}\n@keyframes wbi-786439-mq{to{transform:translateX(-50%)}}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439a3477f *, .wb-site .wbi-786439a3477f *::before, .wb-site .wbi-786439a3477f *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439a3477f{color-scheme:light}",
     "scope": "wbi-786439a3477f",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Designed by hand in Bengaluru"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "Recycled gold"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Certified gemstones"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Made to order in your size"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Lifetime care & polishing"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Designed by hand in Bengaluru"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Recycled gold"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Certified gemstones"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Made to order in your size"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Lifetime care & polishing"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Home block 3",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap\"><div class=\"orn\" aria-hidden=\"true\"><i></i><svg width=\"14\" height=\"14\" viewBox=\"0 0 14 14\"><path d=\"M7 0L8.6 5.4L14 7L8.6 8.6L7 14L5.4 8.6L0 7L5.4 5.4Z\" fill=\"currentColor\"></path></svg><i></i></div><p class=\"kick c\" data-wb-text-id=\"t0\">Fine jewellery, drawn by hand</p><p class=\"statement\" data-wb-text-id=\"t1\">Every Aurelle piece begins as a pencil line in a sketchbook — a curve borrowed from a temple doorway, the way monsoon rain gathers on a leaf. We turn those lines into small, wearable heirlooms, made slowly in our Bengaluru studio.</p><p class=\"sig\" data-wb-text-id=\"t2\">— Ananya Rao, founder &amp; jewellery designer</p></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864390e3b14{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864390e3b14[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864390e3b14[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864390e3b14 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864390e3b14{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864390e3b14 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864390e3b14 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864390e3b14 .c{text-align:center}\n.wb-site .wbi-7864390e3b14 .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-7864390e3b14 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864390e3b14 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864390e3b14 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864390e3b14 .statement{font-family:var(--fh);font-size:clamp(26px,3.3cqw,42px);line-height:1.3;max-width:32ch;margin:0 auto;text-align:center}\n.wb-site .wbi-7864390e3b14 .sig{text-align:center;margin:24px auto 0;color:var(--mute);font-style:italic}\n.wb-site .wbi-7864390e3b14 .orn{display:flex;align-items:center;justify-content:center;gap:14px;color:var(--gold);margin:0 auto 22px}\n.wb-site .wbi-7864390e3b14 .orn i{width:clamp(40px,8cqw,90px);height:1px;background:linear-gradient(90deg,transparent,currentColor)}\n.wb-site .wbi-7864390e3b14 .orn svg~i{background:linear-gradient(90deg,currentColor,transparent)}\n.wb-site .wbi-7864390e3b14 .orn svg{animation:wbi-786439-spark 4s ease-in-out infinite}\n@keyframes wbi-786439-spark{50%{transform:rotate(45deg) scale(.8);opacity:.6}}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864390e3b14 *, .wb-site .wbi-7864390e3b14 *::before, .wb-site .wbi-7864390e3b14 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864390e3b14{color-scheme:light}",
     "scope": "wbi-7864390e3b14",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Fine jewellery, drawn by hand"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Every Aurelle piece begins as a pencil line in a sketchbook — a curve borrowed from a temple doorway, the way monsoon rain gathers on a leaf. We turn those lines into small, wearable heirlooms, made slowly in our Bengaluru studio."
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "— Ananya Rao, founder & jewellery designer"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Ananya Rao",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt\"><div class=\"wrap split\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/pages/designer.svg\" alt=\"Ananya Rao\" data-wb-media-key=\"m0\"></div><div><p class=\"kick\" data-wb-text-id=\"t0\">Discover the designer</p><h2 data-wb-text-id=\"t1\">Ananya Rao</h2><p class=\"mute\" data-wb-text-id=\"t2\">Founder &amp; jewellery designer</p><p data-wb-text-id=\"t3\">I design jewellery that feels like it was always meant to be yours — quiet, considered, and made to be worn every day for decades.</p><p class=\"mute\" data-wb-text-id=\"t4\">Sketch-led fine jewellery, bridal commissions and coloured-gemstone settings.</p><a class=\"lnk\" href=\"/designer\" data-wb-text-id=\"t5\">Meet Ananya</a></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-78643964e6cc{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-78643964e6cc[data-theme=light]{color-scheme:light}\n.wb-site .wbi-78643964e6cc[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-78643964e6cc *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-78643964e6cc{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-78643964e6cc h2{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-78643964e6cc h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-78643964e6cc h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-78643964e6cc p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-78643964e6cc a{color:inherit}\n.wb-site .wbi-78643964e6cc img{max-width:100%}\n.wb-site .wbi-78643964e6cc :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-78643964e6cc .mute{color:var(--mute)}\n.wb-site .wbi-78643964e6cc .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-78643964e6cc .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-78643964e6cc .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-78643964e6cc .alt{background:var(--alt)}\n.wb-site .wbi-78643964e6cc .lnk{display:inline-block;text-decoration:none;font-weight:500;border-bottom:1px solid var(--gold);padding-bottom:3px;margin-top:10px;transition:color .3s,letter-spacing .4s}\n.wb-site .wbi-78643964e6cc .lnk:hover{color:var(--gi);letter-spacing:.02em}\n.wb-site .wbi-78643964e6cc .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-78643964e6cc .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-78643964e6cc .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-78643964e6cc .split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,6cqw,96px);align-items:center}\n@container wb-site (max-width:760px){.wb-site .wbi-78643964e6cc .split{grid-template-columns:minmax(0,1fr)}}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-78643964e6cc *, .wb-site .wbi-78643964e6cc *::before, .wb-site .wbi-78643964e6cc *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-78643964e6cc{color-scheme:light}",
     "scope": "wbi-78643964e6cc",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Discover the designer"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Ananya Rao"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Founder & jewellery designer"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "I design jewellery that feels like it was always meant to be yours — quiet, considered, and made to be worn every day for decades."
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Sketch-led fine jewellery, bridal commissions and coloured-gemstone settings."
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Meet Ananya"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/pages/designer.svg",
       "alt": "Ananya Rao"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Featured collections",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap\"><div class=\"sec-h\"><div><h2 data-wb-text-id=\"t0\">Featured collections</h2><p class=\"mute\" data-wb-text-id=\"t1\">Each collection grows from one idea, explored through sketches, models and finished pieces.</p></div></div><div class=\"rail\" aria-label=\"Collections\" data-wb-jw-collections=\"all\"><a class=\"cc\" href=\"/collection-lumiere\" data-wb-jw-c=\"\" data-wb-jw-c-link=\"\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/collections/lumiere.svg\" alt=\"Lumière collection\" data-wb-jw-c-image=\"\" data-wb-media-key=\"m0\"></div><span class=\"cat\" data-wb-jw-c-category=\"\" data-wb-text-id=\"t2\">Rings</span><h3 data-wb-jw-c-name=\"\" data-wb-text-id=\"t3\">Lumière</h3><p data-wb-jw-c-desc=\"\" data-wb-text-id=\"t4\">Solitaires and slender bands that catch morning light.</p></a></div><a class=\"lnk\" href=\"/collections\" data-wb-text-id=\"t5\">View all collections</a></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439da0e5b{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439da0e5b[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439da0e5b[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439da0e5b *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439da0e5b{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439da0e5b h2, .wb-site .wbi-786439da0e5b h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-786439da0e5b h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-786439da0e5b h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-786439da0e5b h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-786439da0e5b p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-786439da0e5b a{color:inherit}\n.wb-site .wbi-786439da0e5b img{max-width:100%}\n.wb-site .wbi-786439da0e5b :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439da0e5b .mute{color:var(--mute)}\n.wb-site .wbi-786439da0e5b .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-786439da0e5b .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-786439da0e5b .lnk{display:inline-block;text-decoration:none;font-weight:500;border-bottom:1px solid var(--gold);padding-bottom:3px;margin-top:10px;transition:color .3s,letter-spacing .4s}\n.wb-site .wbi-786439da0e5b .lnk:hover{color:var(--gi);letter-spacing:.02em}\n.wb-site .wbi-786439da0e5b .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-786439da0e5b .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-786439da0e5b a:hover .ph>img{transform:scale(1.045)}\n.wb-site .wbi-786439da0e5b .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-786439da0e5b .sec-h{display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:clamp(28px,4cqw,48px)}\n.wb-site .wbi-786439da0e5b .sec-h p{margin:0}\n.wb-site .wbi-786439da0e5b .sec-h h2{margin:0 0 8px}\n.wb-site .wbi-786439da0e5b .cat{font-size:13.5px;color:var(--mute);display:block;margin:14px 0 4px}\n.wb-site .wbi-786439da0e5b .cc{text-decoration:none;display:block}\n.wb-site .wbi-786439da0e5b .cc h3{margin:0 0 6px}\n.wb-site .wbi-786439da0e5b .cc p{font-size:15px;color:var(--mute);margin:0}\n.wb-site .wbi-786439da0e5b .rail{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(260px,calc((100% - 64px)/3.3));gap:32px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:18px;scrollbar-width:thin}\n.wb-site .wbi-786439da0e5b .rail>*{scroll-snap-align:start}\n@container wb-site (max-width:600px){.wb-site .wbi-786439da0e5b .rail{grid-auto-columns:80%;gap:18px}}\n.wb-site .wbi-786439da0e5b .cc .ph::after{content:'';position:absolute;inset:20px;border:1px solid rgba(255,255,255,0);transition:border-color .8s,inset .8s;pointer-events:none}\n.wb-site .wbi-786439da0e5b a:hover .ph::after{border-color:rgba(255,255,255,.8);inset:12px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439da0e5b *, .wb-site .wbi-786439da0e5b *::before, .wb-site .wbi-786439da0e5b *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439da0e5b{color-scheme:light}",
     "scope": "wbi-786439da0e5b",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Featured collections"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Each collection grows from one idea, explored through sketches, models and finished pieces."
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Rings"
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "Lumière"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Solitaires and slender bands that catch morning light."
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "View all collections"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/collections/lumiere.svg",
       "alt": "Lumière collection"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Signature designs",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt\"><div class=\"wrap\"><div class=\"sec-h\"><div><h2 data-wb-text-id=\"t0\">Signature designs</h2><p class=\"mute\" data-wb-text-id=\"t1\">The pieces that define the studio.</p></div></div><div class=\"sig-grid\" data-wb-jw-projects=\"featured\" data-wb-jw-limit=\"3\"><a class=\"pc\" href=\"/project-lumiere-solitaire\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph \"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/lumiere-solitaire-1.svg\" alt=\"Lumière Solitaire\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m0\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t2\">Finished Jewellery</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t3\">Lumière Solitaire</h3></a></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439c38342{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439c38342[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439c38342[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439c38342 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439c38342{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439c38342 h2, .wb-site .wbi-786439c38342 h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-786439c38342 h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-786439c38342 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-786439c38342 h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-786439c38342 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-786439c38342 a{color:inherit}\n.wb-site .wbi-786439c38342 img{max-width:100%}\n.wb-site .wbi-786439c38342 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439c38342 .mute{color:var(--mute)}\n.wb-site .wbi-786439c38342 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-786439c38342 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-786439c38342 .alt{background:var(--alt)}\n.wb-site .wbi-786439c38342 .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-786439c38342 .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-786439c38342 a:hover .ph>img{transform:scale(1.045)}\n.wb-site .wbi-786439c38342 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-786439c38342 .sec-h{display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:clamp(28px,4cqw,48px)}\n.wb-site .wbi-786439c38342 .sec-h p{margin:0}\n.wb-site .wbi-786439c38342 .sec-h h2{margin:0 0 8px}\n.wb-site .wbi-786439c38342 .cat{font-size:13.5px;color:var(--mute);display:block;margin:14px 0 4px}\n.wb-site .wbi-786439c38342 .pc{text-decoration:none;display:block}\n.wb-site .wbi-786439c38342 .pc h3{margin:0 0 6px}\n.wb-site .wbi-786439c38342 .sig-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:clamp(18px,2.4cqw,34px)}\n.wb-site .wbi-786439c38342 .sig-grid>:first-child{grid-row:span 2;display:flex;flex-direction:column}\n.wb-site .wbi-786439c38342 .sig-grid>:first-child .ph{flex:1;aspect-ratio:auto;min-height:440px}\n@container wb-site (max-width:700px){.wb-site .wbi-786439c38342 .sig-grid{grid-template-columns:minmax(0,1fr)}\n.wb-site .wbi-786439c38342 .sig-grid>:first-child{grid-row:auto}\n.wb-site .wbi-786439c38342 .sig-grid>:first-child .ph{aspect-ratio:4/5;min-height:0}}\n.wb-site .wbi-786439c38342 .pc .ph::after{content:'';position:absolute;inset:20px;border:1px solid rgba(255,255,255,0);transition:border-color .8s,inset .8s;pointer-events:none}\n.wb-site .wbi-786439c38342 a:hover .ph::after{border-color:rgba(255,255,255,.8);inset:12px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439c38342 *, .wb-site .wbi-786439c38342 *::before, .wb-site .wbi-786439c38342 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439c38342{color-scheme:light}",
     "scope": "wbi-786439c38342",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Signature designs"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "The pieces that define the studio."
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Finished Jewellery"
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "Lumière Solitaire"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/lumiere-solitaire-1.svg",
       "alt": "Lumière Solitaire"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Latest creations",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap\"><div class=\"sec-h\"><div><h2 data-wb-text-id=\"t0\">Latest creations</h2><p class=\"mute\" data-wb-text-id=\"t1\">Fresh from the sketchbook and the bench.</p></div><a class=\"lnk\" href=\"/portfolio\" data-wb-text-id=\"t2\">See everything</a></div><div class=\"grid g4\" data-wb-jw-projects=\"latest\" data-wb-jw-limit=\"4\"><a class=\"pc\" href=\"/project-from-sketch-to-setting\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph \"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/from-sketch-to-setting-1.svg\" alt=\"From Sketch to Setting\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m0\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t3\">Design Process</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t4\">From Sketch to Setting</h3></a></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864392a6962{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864392a6962[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864392a6962[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864392a6962 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864392a6962{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864392a6962 h2, .wb-site .wbi-7864392a6962 h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864392a6962 h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864392a6962 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864392a6962 h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-7864392a6962 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864392a6962 a{color:inherit}\n.wb-site .wbi-7864392a6962 img{max-width:100%}\n.wb-site .wbi-7864392a6962 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864392a6962 .mute{color:var(--mute)}\n.wb-site .wbi-7864392a6962 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864392a6962 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864392a6962 .lnk{display:inline-block;text-decoration:none;font-weight:500;border-bottom:1px solid var(--gold);padding-bottom:3px;margin-top:10px;transition:color .3s,letter-spacing .4s}\n.wb-site .wbi-7864392a6962 .lnk:hover{color:var(--gi);letter-spacing:.02em}\n.wb-site .wbi-7864392a6962 .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-7864392a6962 .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-7864392a6962 a:hover .ph>img{transform:scale(1.045)}\n.wb-site .wbi-7864392a6962 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864392a6962 .sec-h{display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:clamp(28px,4cqw,48px)}\n.wb-site .wbi-7864392a6962 .sec-h p{margin:0}\n.wb-site .wbi-7864392a6962 .sec-h h2{margin:0 0 8px}\n.wb-site .wbi-7864392a6962 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,var(--min,260px)),1fr));gap:clamp(18px,2.4cqw,34px)}\n.wb-site .wbi-7864392a6962 .g4{--min:220px}\n.wb-site .wbi-7864392a6962 .cat{font-size:13.5px;color:var(--mute);display:block;margin:14px 0 4px}\n.wb-site .wbi-7864392a6962 .pc{text-decoration:none;display:block}\n.wb-site .wbi-7864392a6962 .pc h3{margin:0 0 6px}\n.wb-site .wbi-7864392a6962 .pc .ph::after{content:'';position:absolute;inset:20px;border:1px solid rgba(255,255,255,0);transition:border-color .8s,inset .8s;pointer-events:none}\n.wb-site .wbi-7864392a6962 a:hover .ph::after{border-color:rgba(255,255,255,.8);inset:12px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864392a6962 *, .wb-site .wbi-7864392a6962 *::before, .wb-site .wbi-7864392a6962 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864392a6962{color-scheme:light}",
     "scope": "wbi-7864392a6962",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Latest creations"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Fresh from the sketchbook and the bench."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "See everything"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Design Process"
      },
      {
       "id": "t4",
       "label": "Subheading",
       "value": "From Sketch to Setting"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/from-sketch-to-setting-1.svg",
       "alt": "From Sketch to Setting"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "From first line to finished piece",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt2\"><div class=\"wrap\"><div class=\"sec-h\"><div><p class=\"kick\" data-wb-text-id=\"t0\">Design portfolio</p><h2 data-wb-text-id=\"t1\">From first line to finished piece</h2><p class=\"mute\" data-wb-text-id=\"t2\">Sketches, CAD models, experiments and finished pieces — the full range of the studio’s design work.</p></div><a class=\"btn ghost\" href=\"/portfolio\" data-wb-text-id=\"t3\">Open the portfolio</a></div><div class=\"trio\" data-wb-jw-projects=\"all\" data-wb-jw-limit=\"3\"><a href=\"/project-rain-hoop-study\" style=\"text-decoration:none\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><figure><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/rain-hoop-study-1.svg\" alt=\"Rain Hoop Study\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m0\"></div><figcaption><i data-wb-jw-p-category=\"\" style=\"font-style:inherit\" data-wb-text-id=\"t4\">Finished Jewellery</i><span data-wb-jw-p-title=\"\" data-wb-text-id=\"t5\">Lumière Solitaire</span></figcaption></figure></a></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864395c0cf4{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864395c0cf4[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864395c0cf4[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864395c0cf4 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864395c0cf4{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864395c0cf4 h2{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864395c0cf4 h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864395c0cf4 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864395c0cf4 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864395c0cf4 a{color:inherit}\n.wb-site .wbi-7864395c0cf4 img{max-width:100%}\n.wb-site .wbi-7864395c0cf4 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864395c0cf4 .mute{color:var(--mute)}\n.wb-site .wbi-7864395c0cf4 .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-7864395c0cf4 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864395c0cf4 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864395c0cf4 .alt2{background:var(--alt2)}\n.wb-site .wbi-7864395c0cf4 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 24px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 14.5px/1 var(--fb);letter-spacing:.02em;text-decoration:none;cursor:pointer;border-radius:0;transition:background .3s,color .3s,border-color .3s;white-space:nowrap}\n.wb-site .wbi-7864395c0cf4 .btn:hover{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-7864395c0cf4 .btn.ghost{background:transparent;color:inherit;border-color:currentColor}\n.wb-site .wbi-7864395c0cf4 .btn.ghost:hover{border-color:var(--gold);color:var(--gi)}\n.wb-site .wbi-7864395c0cf4 .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-7864395c0cf4 .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-7864395c0cf4 a:hover .ph>img{transform:scale(1.045)}\n.wb-site .wbi-7864395c0cf4 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864395c0cf4 .sec-h{display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:clamp(28px,4cqw,48px)}\n.wb-site .wbi-7864395c0cf4 .sec-h p{margin:0}\n.wb-site .wbi-7864395c0cf4 .sec-h h2{margin:0 0 8px}\n.wb-site .wbi-7864395c0cf4 .trio{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,2cqw,28px)}\n.wb-site .wbi-7864395c0cf4 .trio figure{margin:0}\n.wb-site .wbi-7864395c0cf4 .trio figcaption{font-family:var(--fh);font-size:22px;margin-top:12px}\n.wb-site .wbi-7864395c0cf4 .trio figcaption span{display:block;font:14px var(--fb);color:var(--mute)}\n@container wb-site (max-width:600px){.wb-site .wbi-7864395c0cf4 .trio{grid-template-columns:minmax(0,1fr)}}\n.wb-site .wbi-7864395c0cf4 a:hover .ph::after{border-color:rgba(255,255,255,.8);inset:12px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864395c0cf4 *, .wb-site .wbi-7864395c0cf4 *::before, .wb-site .wbi-7864395c0cf4 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864395c0cf4{color-scheme:light}\n.wb-site .wbi-7864395c0cf4 .trio figcaption i{display:block}",
     "scope": "wbi-7864395c0cf4",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Design portfolio"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "From first line to finished piece"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Sketches, CAD models, experiments and finished pieces — the full range of the studio’s design work."
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Open the portfolio"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Finished Jewellery"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Lumière Solitaire"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/rain-hoop-study-1.svg",
       "alt": "Rain Hoop Study"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Made slowly, at our own bench",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap split\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/pages/workshop-bench.svg\" alt=\"The workshop bench\" data-wb-media-key=\"m0\"></div><div><p class=\"kick\" data-wb-text-id=\"t0\">Craftsmanship</p><h2 data-wb-text-id=\"t1\">Made slowly, at our own bench</h2><p data-wb-text-id=\"t2\">Pieces are cast by a trusted family workshop and finished, set and polished at our own bench. We use recycled gold where possible, certified stones, and we hallmark everything we sell.</p><div class=\"steps\"><div><h3 data-wb-text-id=\"t3\">Sketch</h3><p data-wb-text-id=\"t4\">Dozens of pencil profiles before one is chosen.</p></div><div><h3 data-wb-text-id=\"t5\">Model</h3><p data-wb-text-id=\"t6\">Refined in CAD, printed and tried on.</p></div><div><h3 data-wb-text-id=\"t7\">Make</h3><p data-wb-text-id=\"t8\">Cast in recycled metal, set by hand.</p></div><div><h3 data-wb-text-id=\"t9\">Finish</h3><p data-wb-text-id=\"t10\">Polished, hallmarked and checked twice.</p></div></div></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864398f5b8a{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864398f5b8a[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864398f5b8a[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864398f5b8a *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864398f5b8a{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864398f5b8a h2, .wb-site .wbi-7864398f5b8a h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864398f5b8a h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864398f5b8a h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864398f5b8a h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-7864398f5b8a p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864398f5b8a img{max-width:100%}\n.wb-site .wbi-7864398f5b8a :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864398f5b8a .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-7864398f5b8a .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864398f5b8a .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864398f5b8a .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-7864398f5b8a .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-7864398f5b8a .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864398f5b8a .split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,6cqw,96px);align-items:center}\n@container wb-site (max-width:760px){.wb-site .wbi-7864398f5b8a .split{grid-template-columns:minmax(0,1fr)}}\n.wb-site .wbi-7864398f5b8a .steps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 36px;margin-top:30px}\n.wb-site .wbi-7864398f5b8a .steps h3{margin-bottom:6px}\n.wb-site .wbi-7864398f5b8a .steps p{font-size:15.5px;color:var(--mute);margin:0}\n@container wb-site (max-width:500px){.wb-site .wbi-7864398f5b8a .steps{grid-template-columns:minmax(0,1fr)}}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864398f5b8a *, .wb-site .wbi-7864398f5b8a *::before, .wb-site .wbi-7864398f5b8a *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864398f5b8a{color-scheme:light}",
     "scope": "wbi-7864398f5b8a",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Craftsmanship"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Made slowly, at our own bench"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Pieces are cast by a trusted family workshop and finished, set and polished at our own bench. We use recycled gold where possible, certified stones, and we hallmark everything we sell."
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "Sketch"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Dozens of pencil profiles before one is chosen."
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Model"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Refined in CAD, printed and tried on."
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Make"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Cast in recycled metal, set by hand."
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Finish"
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "Polished, hallmarked and checked twice."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/pages/workshop-bench.svg",
       "alt": "The workshop bench"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "A piece designed only for you",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band deep\"><div class=\"wrap split rev\"><div class=\"ph r11\"><img src=\"{{JEWEL_ASSETS}}/images/pages/custom-sketch.svg\" alt=\"Custom design sketch\" data-wb-media-key=\"m0\"></div><div><p class=\"kick\" data-wb-text-id=\"t0\">Custom jewellery</p><h2 data-wb-text-id=\"t1\">A piece designed only for you</h2><p class=\"lead\" data-wb-text-id=\"t2\">Tell us about the piece you imagine. We will reply within two working days with ideas, a timeline and an estimate.</p><p class=\"mute\" data-wb-text-id=\"t3\">Engagement rings · bridal sets · redesigning inherited gold · gifts</p><div class=\"btns\"><a class=\"btn gold\" href=\"/custom\" data-wb-text-id=\"t4\">Start a custom enquiry</a><a class=\"btn ghost\" href=\"https://wa.me/919800000000\" target=\"_blank\" rel=\"noopener noreferrer\" data-wb-text-id=\"t5\">Chat on WhatsApp</a></div></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864390c2a7c{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864390c2a7c[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864390c2a7c[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864390c2a7c *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864390c2a7c{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864390c2a7c h2{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864390c2a7c h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864390c2a7c h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864390c2a7c p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864390c2a7c a{color:inherit}\n.wb-site .wbi-7864390c2a7c img{max-width:100%}\n.wb-site .wbi-7864390c2a7c :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864390c2a7c .mute{color:var(--mute)}\n.wb-site .wbi-7864390c2a7c .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-7864390c2a7c .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-7864390c2a7c .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864390c2a7c .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864390c2a7c .deep{background-color:var(--deep);color:var(--od)}\n.wb-site .wbi-7864390c2a7c .deep .kick{color:var(--gold)}\n.wb-site .wbi-7864390c2a7c .deep .mute, .wb-site .wbi-7864390c2a7c .deep .lead{color:var(--odm)}\n.wb-site .wbi-7864390c2a7c .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 24px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 14.5px/1 var(--fb);letter-spacing:.02em;text-decoration:none;cursor:pointer;border-radius:0;transition:background .3s,color .3s,border-color .3s;white-space:nowrap}\n.wb-site .wbi-7864390c2a7c .btn:hover{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-7864390c2a7c .btn.gold{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-7864390c2a7c .btn.gold:hover{background:transparent;color:var(--gold)}\n.wb-site .wbi-7864390c2a7c .btn.ghost{background:transparent;color:inherit;border-color:currentColor}\n.wb-site .wbi-7864390c2a7c .btn.ghost:hover{border-color:var(--gold);color:var(--gi)}\n.wb-site .wbi-7864390c2a7c .btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}\n.wb-site .wbi-7864390c2a7c .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-7864390c2a7c .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-7864390c2a7c .r11{aspect-ratio:1}\n.wb-site .wbi-7864390c2a7c .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864390c2a7c .split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,6cqw,96px);align-items:center}\n.wb-site .wbi-7864390c2a7c .split.rev>:first-child{order:2}\n@container wb-site (max-width:760px){.wb-site .wbi-7864390c2a7c .split{grid-template-columns:minmax(0,1fr)}\n.wb-site .wbi-7864390c2a7c .split.rev>:first-child{order:0}}\n.wb-site .wbi-7864390c2a7c .deep{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}\n.wb-site .wbi-7864390c2a7c .btn.gold{position:relative;overflow:hidden;isolation:isolate}\n.wb-site .wbi-7864390c2a7c .btn.gold::after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);transform:translateX(-120%);animation:wbi-786439-shine 5s ease-in-out 2.5s infinite;pointer-events:none}\n@keyframes wbi-786439-shine{0%,62%{transform:translateX(-120%)}100%{transform:translateX(120%)}}\n.wb-site .wbi-7864390c2a7c .rev{padding:18px 0;border-bottom:1px solid var(--line)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864390c2a7c *, .wb-site .wbi-7864390c2a7c *::before, .wb-site .wbi-7864390c2a7c *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864390c2a7c{color-scheme:light}",
     "scope": "wbi-7864390c2a7c",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Custom jewellery"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "A piece designed only for you"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Tell us about the piece you imagine. We will reply within two working days with ideas, a timeline and an estimate."
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Engagement rings · bridal sets · redesigning inherited gold · gifts"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Start a custom enquiry"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Chat on WhatsApp"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/pages/custom-sketch.svg",
       "alt": "Custom design sketch"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Small heirlooms, drawn by hand",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt\"><div class=\"wrap narrow c\"><p class=\"kick\" data-wb-text-id=\"t0\">Our story</p><h2 data-wb-text-id=\"t1\">Small heirlooms, drawn by hand</h2><p class=\"lead\" data-wb-text-id=\"t2\">Ananya started taking commissions from friends in her final year of design school. One engagement ring became five, then a bridal set, then a waiting list. Aurelle was founded in 2024 so that each of those pieces could have a proper home — and a proper process.</p><a class=\"lnk\" href=\"/about\" data-wb-text-id=\"t3\">Read the brand story</a></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439efdaf2{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439efdaf2[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439efdaf2[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439efdaf2 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439efdaf2{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439efdaf2 h2{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-786439efdaf2 h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-786439efdaf2 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-786439efdaf2 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-786439efdaf2 a{color:inherit}\n.wb-site .wbi-786439efdaf2 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439efdaf2 .c{text-align:center}\n.wb-site .wbi-786439efdaf2 .c p{margin-inline:auto}\n.wb-site .wbi-786439efdaf2 .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-786439efdaf2 .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-786439efdaf2 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-786439efdaf2 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-786439efdaf2 .narrow{max-width:760px;margin:0 auto}\n.wb-site .wbi-786439efdaf2 .alt{background:var(--alt)}\n.wb-site .wbi-786439efdaf2 .lnk{display:inline-block;text-decoration:none;font-weight:500;border-bottom:1px solid var(--gold);padding-bottom:3px;margin-top:10px;transition:color .3s,letter-spacing .4s}\n.wb-site .wbi-786439efdaf2 .lnk:hover{color:var(--gi);letter-spacing:.02em}\n.wb-site .wbi-786439efdaf2 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439efdaf2 *, .wb-site .wbi-786439efdaf2 *::before, .wb-site .wbi-786439efdaf2 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439efdaf2{color-scheme:light}",
     "scope": "wbi-786439efdaf2",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Our story"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Small heirlooms, drawn by hand"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Ananya started taking commissions from friends in her final year of design school. One engagement ring became five, then a bridal set, then a waiting list. Aurelle was founded in 2024 so that each of those pieces could have a proper home — and a proper process."
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Read the brand story"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Kind words",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band deep\"><div class=\"wrap\"><div class=\"sec-h\"><div><h2 data-wb-text-id=\"t0\">Kind words</h2><p class=\"mute\" data-wb-text-id=\"t1\">From the people who wear our work.</p></div></div><div class=\"tqs\"><figure class=\"tq\"><q data-wb-text-id=\"t2\">Ananya turned my mother’s saree border into a choker I will pass to my daughter. Seeing the sketches evolve was half the joy.</q><b data-wb-text-id=\"t3\">Priya S.</b><span data-wb-text-id=\"t4\">Bride, Varnam choker commission</span></figure><figure class=\"tq\"><q data-wb-text-id=\"t5\">Clear about every cost and patient with every question. The ring is exactly what I could not describe.</q><b data-wb-text-id=\"t6\">Karthik M.</b><span data-wb-text-id=\"t7\">Engagement ring client</span></figure><figure class=\"tq\"><q data-wb-text-id=\"t8\">Light enough to forget I am wearing them, beautiful enough that strangers ask about them.</q><b data-wb-text-id=\"t9\">Leela D.</b><span data-wb-text-id=\"t10\">Monsoon Drop earrings</span></figure></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864391091d1{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864391091d1[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864391091d1[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864391091d1 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864391091d1{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864391091d1 h2{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864391091d1 h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864391091d1 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864391091d1 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864391091d1 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864391091d1 .mute{color:var(--mute)}\n.wb-site .wbi-7864391091d1 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864391091d1 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864391091d1 .deep{background-color:var(--deep);color:var(--od)}\n.wb-site .wbi-7864391091d1 .deep .mute{color:var(--odm)}\n.wb-site .wbi-7864391091d1 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864391091d1 .sec-h{display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:clamp(28px,4cqw,48px)}\n.wb-site .wbi-7864391091d1 .sec-h p{margin:0}\n.wb-site .wbi-7864391091d1 .sec-h h2{margin:0 0 8px}\n.wb-site .wbi-7864391091d1 .tqs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:clamp(18px,3cqw,40px)}\n.wb-site .wbi-7864391091d1 .tq{border-top:1px solid var(--gold);padding-top:24px;margin:0}\n.wb-site .wbi-7864391091d1 .tq q{font-family:var(--fh);font-style:italic;font-size:23px;line-height:1.4;display:block;margin-bottom:18px;quotes:none}\n.wb-site .wbi-7864391091d1 .tq b{font-weight:500;display:block}\n.wb-site .wbi-7864391091d1 .tq span{font-size:14px;color:var(--mute)}\n.wb-site .wbi-7864391091d1 .tq q::before{content:'\\201C';display:block;font-size:76px;line-height:.5;color:var(--gold);margin:18px 0 4px;font-style:normal}\n.wb-site .wbi-7864391091d1 .deep .tq{border-color:color-mix(in srgb,var(--gold) 60%,transparent)}\n.wb-site .wbi-7864391091d1 .deep .tq span{color:var(--odm)}\n.wb-site .wbi-7864391091d1 .deep .tq b{color:var(--od)}\n.wb-site .wbi-7864391091d1 .deep{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864391091d1 *, .wb-site .wbi-7864391091d1 *::before, .wb-site .wbi-7864391091d1 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864391091d1{color-scheme:light}",
     "scope": "wbi-7864391091d1",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Kind words"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "From the people who wear our work."
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Ananya turned my mother’s saree border into a choker I will pass to my daughter. Seeing the sketches evolve was half the joy."
      },
      {
       "id": "t3",
       "label": "Bold text",
       "value": "Priya S."
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Bride, Varnam choker commission"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Clear about every cost and patient with every question. The ring is exactly what I could not describe."
      },
      {
       "id": "t6",
       "label": "Bold text",
       "value": "Karthik M."
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Engagement ring client"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Light enough to forget I am wearing them, beautiful enough that strangers ask about them."
      },
      {
       "id": "t9",
       "label": "Bold text",
       "value": "Leela D."
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Monsoon Drop earrings"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Follow the studio",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt2\"><div class=\"wrap\"><div class=\"sec-h\"><div><h2 data-wb-text-id=\"t0\">Follow the studio</h2><p class=\"mute\" data-wb-text-id=\"t1\">New sketches and bench notes every week on @aurelle.atelier</p></div><a class=\"btn ghost\" href=\"https://www.instagram.com/\" target=\"_blank\" rel=\"noopener noreferrer\" data-wb-text-id=\"t2\"><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"></rect><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><circle cx=\"17.5\" cy=\"6.5\" r=\".6\" fill=\"currentColor\"></circle></svg> Instagram</a></div><div class=\"insta\"><a href=\"https://www.instagram.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Lumière on ivory linen on Instagram\"><div class=\"ph r11\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/lumiere-on-ivory-linen.svg\" alt=\"Lumière on ivory linen\" data-wb-media-key=\"m0\"></div></a><a href=\"https://www.instagram.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"The bench, mid-week on Instagram\"><div class=\"ph r11\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/the-bench-mid-week.svg\" alt=\"The bench, mid-week\" data-wb-media-key=\"m1\"></div></a><a href=\"https://www.instagram.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Varnam choker on velvet on Instagram\"><div class=\"ph r11\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/varnam-choker-on-velvet.svg\" alt=\"Varnam choker on velvet\" data-wb-media-key=\"m2\"></div></a><a href=\"https://www.instagram.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Early profile sketches on Instagram\"><div class=\"ph r11\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/early-profile-sketches.svg\" alt=\"Early profile sketches\" data-wb-media-key=\"m3\"></div></a><a href=\"https://www.instagram.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Graduate showcase stand on Instagram\"><div class=\"ph r11\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/graduate-showcase-stand.svg\" alt=\"Graduate showcase stand\" data-wb-media-key=\"m4\"></div></a><a href=\"https://www.instagram.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"CAD review before casting on Instagram\"><div class=\"ph r11\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/cad-review-before-casting.svg\" alt=\"CAD review before casting\" data-wb-media-key=\"m5\"></div></a></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-78643998c06e{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-78643998c06e[data-theme=light]{color-scheme:light}\n.wb-site .wbi-78643998c06e[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-78643998c06e *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-78643998c06e{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-78643998c06e h2{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-78643998c06e h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-78643998c06e h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-78643998c06e p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-78643998c06e a{color:inherit}\n.wb-site .wbi-78643998c06e img{max-width:100%}\n.wb-site .wbi-78643998c06e :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-78643998c06e .mute{color:var(--mute)}\n.wb-site .wbi-78643998c06e .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-78643998c06e .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-78643998c06e .alt2{background:var(--alt2)}\n.wb-site .wbi-78643998c06e .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 24px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 14.5px/1 var(--fb);letter-spacing:.02em;text-decoration:none;cursor:pointer;border-radius:0;transition:background .3s,color .3s,border-color .3s;white-space:nowrap}\n.wb-site .wbi-78643998c06e .btn:hover{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-78643998c06e .btn.ghost{background:transparent;color:inherit;border-color:currentColor}\n.wb-site .wbi-78643998c06e .btn.ghost:hover{border-color:var(--gold);color:var(--gi)}\n.wb-site .wbi-78643998c06e .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-78643998c06e .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-78643998c06e a:hover .ph>img{transform:scale(1.045)}\n.wb-site .wbi-78643998c06e .r11{aspect-ratio:1}\n.wb-site .wbi-78643998c06e .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-78643998c06e .sec-h{display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:clamp(28px,4cqw,48px)}\n.wb-site .wbi-78643998c06e .sec-h p{margin:0}\n.wb-site .wbi-78643998c06e .sec-h h2{margin:0 0 8px}\n.wb-site .wbi-78643998c06e .insta{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}\n@container wb-site (max-width:700px){.wb-site .wbi-78643998c06e .insta{grid-template-columns:repeat(3,minmax(0,1fr))}}\n.wb-site .wbi-78643998c06e a:hover .ph::after{border-color:rgba(255,255,255,.8);inset:12px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-78643998c06e *, .wb-site .wbi-78643998c06e *::before, .wb-site .wbi-78643998c06e *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-78643998c06e{color-scheme:light}",
     "scope": "wbi-78643998c06e",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Follow the studio"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "New sketches and bench notes every week on @aurelle.atelier"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Instagram"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/lumiere-on-ivory-linen.svg",
       "alt": "Lumière on ivory linen"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/the-bench-mid-week.svg",
       "alt": "The bench, mid-week"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/varnam-choker-on-velvet.svg",
       "alt": "Varnam choker on velvet"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/early-profile-sketches.svg",
       "alt": "Early profile sketches"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/graduate-showcase-stand.svg",
       "alt": "Graduate showcase stand"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/cad-review-before-casting.svg",
       "alt": "CAD review before casting"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Come and see the work in person",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap split\"><div><p class=\"kick\" data-wb-text-id=\"t0\">Visit or write</p><h2 data-wb-text-id=\"t1\">Come and see the work in person</h2><ul class=\"info\"><li><span data-wb-text-id=\"t2\">Studio</span><span data-wb-text-id=\"t3\">Studio 4, 12th Main, Indiranagar, Bengaluru 560038</span></li><li><span data-wb-text-id=\"t4\">Hours</span><span data-wb-text-id=\"t5\">Tue–Sat, 11 am – 7 pm · by appointment</span></li><li><span data-wb-text-id=\"t6\">Email</span><a href=\"mailto:studio@aurelle.example\" data-wb-text-id=\"t7\">studio@aurelle.example</a></li><li><span data-wb-text-id=\"t8\">Phone</span><a href=\"tel:+919800000000\" data-wb-text-id=\"t9\">+91 98000 00000</a></li></ul><div class=\"soc\"><a href=\"https://www.instagram.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Instagram\"><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"></rect><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><circle cx=\"17.5\" cy=\"6.5\" r=\".6\" fill=\"currentColor\"></circle></svg></a><a href=\"https://www.pinterest.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Pinterest\"><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M10.5 20l2-8.5M10 14.5c.5 1 1.4 1.5 2.5 1.5 2.2 0 3.5-2 3.5-4.2C16 9.3 14.2 7.5 12 7.5S8 9.2 8 11.5c0 .9.3 1.6.8 2\"></path></svg></a><a href=\"https://www.linkedin.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"LinkedIn\"><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"></rect><path d=\"M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6s2.2.9 2.2 2.6V16\"></path></svg></a></div></div><div class=\"cform\"><h3 data-wb-text-id=\"t10\">Send a message</h3><form data-wb-imported-form=\"\" data-wb-form-index=\"0\"><div class=\"f \"><label for=\"f_name\" data-wb-text-id=\"t11\">Your name <span class=\"req\">*</span></label><input type=\"text\" id=\"f_name\" name=\"name\" required=\"\" value=\"\"></div><div class=\"f \"><label for=\"f_email\" data-wb-text-id=\"t12\">Email address <span class=\"req\">*</span></label><input type=\"email\" id=\"f_email\" name=\"email\" required=\"\" value=\"\"></div><div class=\"f \"><label for=\"f_msg\" data-wb-text-id=\"t13\">Message <span class=\"req\">*</span></label><textarea id=\"f_msg\" name=\"msg\" required=\"\" rows=\"4\"></textarea></div><button class=\"btn\" type=\"submit\" data-wb-text-id=\"t14\">Send message</button><input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864396cd04a{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864396cd04a[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864396cd04a[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864396cd04a *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864396cd04a{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864396cd04a h2, .wb-site .wbi-7864396cd04a h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864396cd04a h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864396cd04a h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864396cd04a h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-7864396cd04a p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864396cd04a a{color:inherit}\n.wb-site .wbi-7864396cd04a :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864396cd04a .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-7864396cd04a .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864396cd04a .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864396cd04a .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 24px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 14.5px/1 var(--fb);letter-spacing:.02em;text-decoration:none;cursor:pointer;border-radius:0;transition:background .3s,color .3s,border-color .3s;white-space:nowrap}\n.wb-site .wbi-7864396cd04a .btn:hover{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-7864396cd04a .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864396cd04a .soc{display:flex;gap:4px;flex-wrap:wrap}\n.wb-site .wbi-7864396cd04a .soc a{display:grid!important;place-items:center;width:44px;height:44px;border:1px solid var(--line);border-radius:50%;padding:0!important}\n.wb-site .wbi-7864396cd04a .split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,6cqw,96px);align-items:center}\n@container wb-site (max-width:760px){.wb-site .wbi-7864396cd04a .split{grid-template-columns:minmax(0,1fr)}}\n.wb-site .wbi-7864396cd04a .cform{background:var(--card);border:1px solid var(--line);padding:clamp(20px,3cqw,40px)}\n.wb-site .wbi-7864396cd04a .info{list-style:none;padding:0;margin:0 0 24px}\n.wb-site .wbi-7864396cd04a .info li{display:grid;grid-template-columns:110px minmax(0,1fr);gap:14px;padding:14px 0;border-bottom:1px solid var(--line)}\n.wb-site .wbi-7864396cd04a .info li>span:first-child{color:var(--mute);font-size:14.5px}\n.wb-site .wbi-7864396cd04a .f{display:grid;gap:6px;margin-bottom:18px}\n.wb-site .wbi-7864396cd04a .f label{font-size:14.5px;font-weight:500}\n.wb-site .wbi-7864396cd04a input, .wb-site .wbi-7864396cd04a textarea{font:16px/1.4 var(--fb);color:var(--ink);background:var(--card);border:1px solid color-mix(in srgb,var(--brown) 35%,transparent);border-radius:2px;padding:11px 13px;min-height:46px;width:100%}\n.wb-site .wbi-7864396cd04a textarea{resize:vertical}\n.wb-site .wbi-7864396cd04a input:focus, .wb-site .wbi-7864396cd04a textarea:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px color-mix(in srgb,var(--gold) 24%,transparent)}\n.wb-site .wbi-7864396cd04a .req{color:var(--gi)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864396cd04a *, .wb-site .wbi-7864396cd04a *::before, .wb-site .wbi-7864396cd04a *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864396cd04a{color-scheme:light}",
     "scope": "wbi-7864396cd04a",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Visit or write"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Come and see the work in person"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Studio"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Studio 4, 12th Main, Indiranagar, Bengaluru 560038"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Hours"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Tue–Sat, 11 am – 7 pm · by appointment"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Email"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "studio@aurelle.example"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Phone"
      },
      {
       "id": "t9",
       "label": "Link",
       "value": "+91 98000 00000"
      },
      {
       "id": "t10",
       "label": "Subheading",
       "value": "Send a message"
      },
      {
       "id": "t11",
       "label": "Label",
       "value": "Your name"
      },
      {
       "id": "t12",
       "label": "Label",
       "value": "Email address"
      },
      {
       "id": "t13",
       "label": "Label",
       "value": "Message"
      },
      {
       "id": "t14",
       "label": "Button",
       "value": "Send message"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Letters from the studio",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band deep\"><div class=\"wrap narrow c\"><h2 data-wb-text-id=\"t0\">Letters from the studio</h2><p class=\"lead\" data-wb-text-id=\"t1\">New collections, sketchbook pages and open commission dates — about once a month.</p><form class=\"news\" data-wb-imported-form=\"\" data-wb-form-index=\"0\"><div class=\"f \"><label for=\"f_email\" data-wb-text-id=\"t2\">Email address <span class=\"req\">*</span></label><input type=\"email\" id=\"f_email\" name=\"email\" required=\"\" placeholder=\"you@example.com\" value=\"\"></div><button class=\"btn gold\" style=\"align-self:start;margin-top:29px\" type=\"submit\" data-wb-text-id=\"t3\">Subscribe</button><input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864397df1e6{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864397df1e6[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864397df1e6[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864397df1e6 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864397df1e6{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864397df1e6 h2{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864397df1e6 h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864397df1e6 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864397df1e6 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864397df1e6 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864397df1e6 .c{text-align:center}\n.wb-site .wbi-7864397df1e6 .c p{margin-inline:auto}\n.wb-site .wbi-7864397df1e6 .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-7864397df1e6 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864397df1e6 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864397df1e6 .narrow{max-width:760px;margin:0 auto}\n.wb-site .wbi-7864397df1e6 .deep{background-color:var(--deep);color:var(--od)}\n.wb-site .wbi-7864397df1e6 .deep .lead{color:var(--odm)}\n.wb-site .wbi-7864397df1e6 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 24px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 14.5px/1 var(--fb);letter-spacing:.02em;text-decoration:none;cursor:pointer;border-radius:0;transition:background .3s,color .3s,border-color .3s;white-space:nowrap}\n.wb-site .wbi-7864397df1e6 .btn:hover{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-7864397df1e6 .btn.gold{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-7864397df1e6 .btn.gold:hover{background:transparent;color:var(--gold)}\n.wb-site .wbi-7864397df1e6 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864397df1e6 .news{display:flex;gap:10px;max-width:520px;margin:24px auto 0}\n.wb-site .wbi-7864397df1e6 .news .f{flex:1;margin:0}\n@container wb-site (max-width:480px){.wb-site .wbi-7864397df1e6 .news{flex-direction:column}}\n.wb-site .wbi-7864397df1e6 .deep{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}\n.wb-site .wbi-7864397df1e6 .btn.gold{position:relative;overflow:hidden;isolation:isolate}\n.wb-site .wbi-7864397df1e6 .btn.gold::after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);transform:translateX(-120%);animation:wbi-786439-shine 5s ease-in-out 2.5s infinite;pointer-events:none}\n@keyframes wbi-786439-shine{0%,62%{transform:translateX(-120%)}100%{transform:translateX(120%)}}\n.wb-site .wbi-7864397df1e6 .f{display:grid;gap:6px;margin-bottom:18px}\n.wb-site .wbi-7864397df1e6 .f label{font-size:14.5px;font-weight:500}\n.wb-site .wbi-7864397df1e6 input{font:16px/1.4 var(--fb);color:var(--ink);background:var(--card);border:1px solid color-mix(in srgb,var(--brown) 35%,transparent);border-radius:2px;padding:11px 13px;min-height:46px;width:100%}\n.wb-site .wbi-7864397df1e6 input:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px color-mix(in srgb,var(--gold) 24%,transparent)}\n.wb-site .wbi-7864397df1e6 .req{color:var(--gi)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864397df1e6 *, .wb-site .wbi-7864397df1e6 *::before, .wb-site .wbi-7864397df1e6 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864397df1e6{color-scheme:light}",
     "scope": "wbi-7864397df1e6",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Letters from the studio"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "New collections, sketchbook pages and open commission dates — about once a month."
      },
      {
       "id": "t2",
       "label": "Label",
       "value": "Email address"
      },
      {
       "id": "t3",
       "label": "Button",
       "value": "Subscribe"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "about": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Small heirlooms, drawn by hand",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt phd\"><div class=\"wrap split\"><div><p class=\"kick\" data-wb-text-id=\"t0\">About Aurelle Atelier</p><h1 data-wb-text-id=\"t1\">Small heirlooms, drawn by hand</h1><p class=\"lead\" data-wb-text-id=\"t2\">Aurelle Atelier began on the last page of a design-school sketchbook. Today it is a small studio making fine jewellery the slow way — from pencil, to model, to the bench.</p></div><div class=\"ph r169\"><img src=\"{{JEWEL_ASSETS}}/images/pages/about-hero.svg\" alt=\"\" data-wb-media-key=\"m0\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-78643944f19b{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-78643944f19b[data-theme=light]{color-scheme:light}\n.wb-site .wbi-78643944f19b[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-78643944f19b *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-78643944f19b{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-78643944f19b h1{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-78643944f19b h1{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-78643944f19b h1{font-size:clamp(40px,6cqw,78px)}\n.wb-site .wbi-78643944f19b p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-78643944f19b img{max-width:100%}\n.wb-site .wbi-78643944f19b :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-78643944f19b .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-78643944f19b .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-78643944f19b .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-78643944f19b .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-78643944f19b .alt{background:var(--alt)}\n.wb-site .wbi-78643944f19b .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-78643944f19b .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-78643944f19b .r169{aspect-ratio:16/10}\n.wb-site .wbi-78643944f19b .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-78643944f19b .split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,6cqw,96px);align-items:center}\n@container wb-site (max-width:760px){.wb-site .wbi-78643944f19b .split{grid-template-columns:minmax(0,1fr)}}\n.wb-site .wbi-78643944f19b .phd .wrap{align-items:end}\n.wb-site .wbi-78643944f19b .phd h1{margin-bottom:.3em}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-78643944f19b *, .wb-site .wbi-78643944f19b *::before, .wb-site .wbi-78643944f19b *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-78643944f19b{color-scheme:light}",
     "scope": "wbi-78643944f19b",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "About Aurelle Atelier"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Small heirlooms, drawn by hand"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Aurelle Atelier began on the last page of a design-school sketchbook. Today it is a small studio making fine jewellery the slow way — from pencil, to model, to the bench."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/pages/about-hero.svg"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Our philosophy",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap split rev\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/pages/about-sketch.svg\" alt=\"Design sketch\" data-wb-media-key=\"m0\"></div><div><h2 data-wb-text-id=\"t0\">Our philosophy</h2><p data-wb-text-id=\"t1\">We believe jewellery should be worn, not stored. Every piece is designed for daily life first and occasions second, with settings that protect stones and shapes that sit comfortably for years.</p><h3 class=\"mt\" data-wb-text-id=\"t2\">The inspiration</h3><p data-wb-text-id=\"t3\">Our collections come from things we see every day in South India: temple doorways, rain trees, the borders of old sarees, the shine of a brass lamp at dusk.</p></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864398abdf9{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864398abdf9[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864398abdf9[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864398abdf9 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864398abdf9{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864398abdf9 h2, .wb-site .wbi-7864398abdf9 h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864398abdf9 h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864398abdf9 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864398abdf9 h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-7864398abdf9 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864398abdf9 img{max-width:100%}\n.wb-site .wbi-7864398abdf9 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864398abdf9 .mt{margin-top:28px}\n.wb-site .wbi-7864398abdf9 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864398abdf9 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864398abdf9 .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-7864398abdf9 .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-7864398abdf9 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864398abdf9 .split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,6cqw,96px);align-items:center}\n.wb-site .wbi-7864398abdf9 .split.rev>:first-child{order:2}\n@container wb-site (max-width:760px){.wb-site .wbi-7864398abdf9 .split{grid-template-columns:minmax(0,1fr)}\n.wb-site .wbi-7864398abdf9 .split.rev>:first-child{order:0}}\n.wb-site .wbi-7864398abdf9 .rev{padding:18px 0;border-bottom:1px solid var(--line)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864398abdf9 *, .wb-site .wbi-7864398abdf9 *::before, .wb-site .wbi-7864398abdf9 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864398abdf9{color-scheme:light}",
     "scope": "wbi-7864398abdf9",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Our philosophy"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "We believe jewellery should be worn, not stored. Every piece is designed for daily life first and occasions second, with settings that protect stones and shapes that sit comfortably for years."
      },
      {
       "id": "t2",
       "label": "Subheading",
       "value": "The inspiration"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Our collections come from things we see every day in South India: temple doorways, rain trees, the borders of old sarees, the shine of a brass lamp at dusk."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/pages/about-sketch.svg",
       "alt": "Design sketch"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "How Aurelle Atelier began",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt\"><div class=\"wrap narrow\"><p class=\"kick\" data-wb-text-id=\"t0\">The designer’s journey</p><h2 data-wb-text-id=\"t1\">How Aurelle Atelier began</h2><p class=\"lead\" data-wb-text-id=\"t2\">Ananya started taking commissions from friends in her final year of design school. One engagement ring became five, then a bridal set, then a waiting list. Aurelle was founded in 2024 so that each of those pieces could have a proper home — and a proper process.</p><a class=\"lnk\" href=\"/designer\" data-wb-text-id=\"t3\">Meet Ananya Rao</a></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864394597b4{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864394597b4[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864394597b4[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864394597b4 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864394597b4{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864394597b4 h2{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864394597b4 h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864394597b4 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864394597b4 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864394597b4 a{color:inherit}\n.wb-site .wbi-7864394597b4 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864394597b4 .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-7864394597b4 .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-7864394597b4 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864394597b4 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864394597b4 .narrow{max-width:760px;margin:0 auto}\n.wb-site .wbi-7864394597b4 .alt{background:var(--alt)}\n.wb-site .wbi-7864394597b4 .lnk{display:inline-block;text-decoration:none;font-weight:500;border-bottom:1px solid var(--gold);padding-bottom:3px;margin-top:10px;transition:color .3s,letter-spacing .4s}\n.wb-site .wbi-7864394597b4 .lnk:hover{color:var(--gi);letter-spacing:.02em}\n.wb-site .wbi-7864394597b4 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864394597b4 *, .wb-site .wbi-7864394597b4 *::before, .wb-site .wbi-7864394597b4 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864394597b4{color-scheme:light}",
     "scope": "wbi-7864394597b4",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "The designer’s journey"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "How Aurelle Atelier began"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Ananya started taking commissions from friends in her final year of design school. One engagement ring became five, then a bridal set, then a waiting list. Aurelle was founded in 2024 so that each of those pieces could have a proper home — and a proper process."
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Meet Ananya Rao"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Design approach",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap split\"><div><h2 data-wb-text-id=\"t0\">Design approach</h2><p data-wb-text-id=\"t1\">Every design starts on paper. We sketch dozens of profiles, refine one in CAD, print and try it on, and only then cast in precious metal. Clients see each stage and can change direction at any point.</p><h2 class=\"mt\" data-wb-text-id=\"t2\">Craftsmanship</h2><p data-wb-text-id=\"t3\">Pieces are cast by a trusted family workshop and finished, set and polished at our own bench. We use recycled gold where possible, certified stones, and we hallmark everything we sell.</p></div><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/pages/workshop-bench.svg\" alt=\"The workshop bench\" data-wb-media-key=\"m0\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864391f52e8{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864391f52e8[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864391f52e8[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864391f52e8 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864391f52e8{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864391f52e8 h2{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864391f52e8 h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864391f52e8 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864391f52e8 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864391f52e8 img{max-width:100%}\n.wb-site .wbi-7864391f52e8 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864391f52e8 .mt{margin-top:28px}\n.wb-site .wbi-7864391f52e8 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864391f52e8 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864391f52e8 .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-7864391f52e8 .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-7864391f52e8 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864391f52e8 .split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,6cqw,96px);align-items:center}\n@container wb-site (max-width:760px){.wb-site .wbi-7864391f52e8 .split{grid-template-columns:minmax(0,1fr)}}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864391f52e8 *, .wb-site .wbi-7864391f52e8 *::before, .wb-site .wbi-7864391f52e8 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864391f52e8{color-scheme:light}",
     "scope": "wbi-7864391f52e8",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Design approach"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Every design starts on paper. We sketch dozens of profiles, refine one in CAD, print and try it on, and only then cast in precious metal. Clients see each stage and can change direction at any point."
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Craftsmanship"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Pieces are cast by a trusted family workshop and finished, set and polished at our own bench. We use recycled gold where possible, certified stones, and we hallmark everything we sell."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/pages/workshop-bench.svg",
       "alt": "The workshop bench"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "What we value",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt2\"><div class=\"wrap\"><h2 data-wb-text-id=\"t0\">What we value</h2><div class=\"vals\"><div><h3 data-wb-text-id=\"t1\">Drawn by hand</h3><p data-wb-text-id=\"t2\">Every design begins as a pencil sketch, never a template.</p></div><div><h3 data-wb-text-id=\"t3\">Made to last</h3><p data-wb-text-id=\"t4\">Sturdy settings and honest metal weights, built for decades of wear.</p></div><div><h3 data-wb-text-id=\"t5\">Honest materials</h3><p data-wb-text-id=\"t6\">Recycled metals where possible, certified and clearly described stones.</p></div><div><h3 data-wb-text-id=\"t7\">Made with you</h3><p data-wb-text-id=\"t8\">Custom clients see every stage, from sketch to final polish.</p></div></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864395dc8c8{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864395dc8c8[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864395dc8c8[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864395dc8c8 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864395dc8c8{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864395dc8c8 h2, .wb-site .wbi-7864395dc8c8 h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864395dc8c8 h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864395dc8c8 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864395dc8c8 h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-7864395dc8c8 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864395dc8c8 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864395dc8c8 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864395dc8c8 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864395dc8c8 .alt2{background:var(--alt2)}\n.wb-site .wbi-7864395dc8c8 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864395dc8c8 .vals{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:32px;margin-top:20px}\n.wb-site .wbi-7864395dc8c8 .vals h3{font-size:24px}\n.wb-site .wbi-7864395dc8c8 .vals p{color:var(--mute);font-size:15.5px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864395dc8c8 *, .wb-site .wbi-7864395dc8c8 *::before, .wb-site .wbi-7864395dc8c8 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864395dc8c8{color-scheme:light}",
     "scope": "wbi-7864395dc8c8",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "What we value"
      },
      {
       "id": "t1",
       "label": "Subheading",
       "value": "Drawn by hand"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Every design begins as a pencil sketch, never a template."
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "Made to last"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Sturdy settings and honest metal weights, built for decades of wear."
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Honest materials"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Recycled metals where possible, certified and clearly described stones."
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Made with you"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Custom clients see every stage, from sketch to final polish."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "About block 6",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band deep\"><div class=\"wrap narrow c\"><div class=\"orn\" aria-hidden=\"true\"><i></i><svg width=\"14\" height=\"14\" viewBox=\"0 0 14 14\"><path d=\"M7 0L8.6 5.4L14 7L8.6 8.6L7 14L5.4 8.6L0 7L5.4 5.4Z\" fill=\"currentColor\"></path></svg><i></i></div><p class=\"kick\" data-wb-text-id=\"t0\">Our vision</p><p class=\"statement\" data-wb-text-id=\"t1\">To build a jewellery house where every piece carries the hand of its maker — and where young designers can learn, launch and grow.</p><div class=\"btns\" style=\"justify-content:center\"><a class=\"btn gold\" href=\"/collections\" data-wb-text-id=\"t2\">Explore the collections</a></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864393ae224{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864393ae224[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864393ae224[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864393ae224 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864393ae224{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864393ae224 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864393ae224 a{color:inherit}\n.wb-site .wbi-7864393ae224 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864393ae224 .c{text-align:center}\n.wb-site .wbi-7864393ae224 .c p{margin-inline:auto}\n.wb-site .wbi-7864393ae224 .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-7864393ae224 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864393ae224 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864393ae224 .narrow{max-width:760px;margin:0 auto}\n.wb-site .wbi-7864393ae224 .deep{background-color:var(--deep);color:var(--od)}\n.wb-site .wbi-7864393ae224 .deep .kick{color:var(--gold)}\n.wb-site .wbi-7864393ae224 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 24px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 14.5px/1 var(--fb);letter-spacing:.02em;text-decoration:none;cursor:pointer;border-radius:0;transition:background .3s,color .3s,border-color .3s;white-space:nowrap}\n.wb-site .wbi-7864393ae224 .btn:hover{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-7864393ae224 .btn.gold{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-7864393ae224 .btn.gold:hover{background:transparent;color:var(--gold)}\n.wb-site .wbi-7864393ae224 .btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}\n.wb-site .wbi-7864393ae224 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864393ae224 .statement{font-family:var(--fh);font-size:clamp(26px,3.3cqw,42px);line-height:1.3;max-width:32ch;margin:0 auto;text-align:center}\n.wb-site .wbi-7864393ae224 .deep{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}\n.wb-site .wbi-7864393ae224 .orn{display:flex;align-items:center;justify-content:center;gap:14px;color:var(--gold);margin:0 auto 22px}\n.wb-site .wbi-7864393ae224 .orn i{width:clamp(40px,8cqw,90px);height:1px;background:linear-gradient(90deg,transparent,currentColor)}\n.wb-site .wbi-7864393ae224 .orn svg~i{background:linear-gradient(90deg,currentColor,transparent)}\n.wb-site .wbi-7864393ae224 .orn svg{animation:wbi-786439-spark 4s ease-in-out infinite}\n@keyframes wbi-786439-spark{50%{transform:rotate(45deg) scale(.8);opacity:.6}}\n.wb-site .wbi-7864393ae224 .btn.gold{position:relative;overflow:hidden;isolation:isolate}\n.wb-site .wbi-7864393ae224 .btn.gold::after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);transform:translateX(-120%);animation:wbi-786439-shine 5s ease-in-out 2.5s infinite;pointer-events:none}\n@keyframes wbi-786439-shine{0%,62%{transform:translateX(-120%)}100%{transform:translateX(120%)}}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864393ae224 *, .wb-site .wbi-7864393ae224 *::before, .wb-site .wbi-7864393ae224 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864393ae224{color-scheme:light}",
     "scope": "wbi-7864393ae224",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Our vision"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "To build a jewellery house where every piece carries the hand of its maker — and where young designers can learn, launch and grow."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Explore the collections"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "designer": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Ananya Rao",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt\"><div class=\"wrap split\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/pages/designer.svg\" alt=\"Portrait of Ananya Rao\" data-wb-media-key=\"m0\"></div><div><p class=\"kick\" data-wb-text-id=\"t0\">The designer</p><h1 data-wb-text-id=\"t1\">Ananya Rao</h1><p class=\"mute\" data-wb-text-id=\"t2\">Founder &amp; jewellery designer · Aurelle Atelier</p><p class=\"lead\" data-wb-text-id=\"t3\">I design jewellery that feels like it was always meant to be yours — quiet, considered, and made to be worn every day for decades.</p><div class=\"soc\"><a href=\"https://www.instagram.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Instagram\"><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"></rect><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><circle cx=\"17.5\" cy=\"6.5\" r=\".6\" fill=\"currentColor\"></circle></svg></a><a href=\"https://www.pinterest.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Pinterest\"><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M10.5 20l2-8.5M10 14.5c.5 1 1.4 1.5 2.5 1.5 2.2 0 3.5-2 3.5-4.2C16 9.3 14.2 7.5 12 7.5S8 9.2 8 11.5c0 .9.3 1.6.8 2\"></path></svg></a><a href=\"https://www.linkedin.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"LinkedIn\"><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"></rect><path d=\"M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6s2.2.9 2.2 2.6V16\"></path></svg></a></div></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864394da3d3{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864394da3d3[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864394da3d3[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864394da3d3 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864394da3d3{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864394da3d3 h1{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864394da3d3 h1{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864394da3d3 h1{font-size:clamp(40px,6cqw,78px)}\n.wb-site .wbi-7864394da3d3 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864394da3d3 a{color:inherit}\n.wb-site .wbi-7864394da3d3 img{max-width:100%}\n.wb-site .wbi-7864394da3d3 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864394da3d3 .mute{color:var(--mute)}\n.wb-site .wbi-7864394da3d3 .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-7864394da3d3 .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-7864394da3d3 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864394da3d3 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864394da3d3 .alt{background:var(--alt)}\n.wb-site .wbi-7864394da3d3 .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-7864394da3d3 .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-7864394da3d3 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864394da3d3 .soc{display:flex;gap:4px;flex-wrap:wrap}\n.wb-site .wbi-7864394da3d3 .soc a{display:grid!important;place-items:center;width:44px;height:44px;border:1px solid var(--line);border-radius:50%;padding:0!important}\n.wb-site .wbi-7864394da3d3 .split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,6cqw,96px);align-items:center}\n@container wb-site (max-width:760px){.wb-site .wbi-7864394da3d3 .split{grid-template-columns:minmax(0,1fr)}}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864394da3d3 *, .wb-site .wbi-7864394da3d3 *::before, .wb-site .wbi-7864394da3d3 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864394da3d3{color-scheme:light}",
     "scope": "wbi-7864394da3d3",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "The designer"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Ananya Rao"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Founder & jewellery designer · Aurelle Atelier"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "I design jewellery that feels like it was always meant to be yours — quiet, considered, and made to be worn every day for decades."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/pages/designer.svg",
       "alt": "Portrait of Ananya Rao"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Education",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap split\"><div><h2 data-wb-text-id=\"t0\">Education</h2><ul class=\"info\"><li><span data-wb-text-id=\"t1\">Studied</span><span data-wb-text-id=\"t2\">Bachelor of Design, Jewellery &amp; Accessory Design (2020–2024)</span></li><li><span data-wb-text-id=\"t3\">Studied</span><span data-wb-text-id=\"t4\">Certificate in CAD for Jewellery — Rhino &amp; MatrixGold (2023)</span></li><li><span data-wb-text-id=\"t5\">Studied</span><span data-wb-text-id=\"t6\">Foundation course in Gemmology (2022)</span></li></ul><h3 data-wb-text-id=\"t7\">Specialisation</h3><p data-wb-text-id=\"t8\">Sketch-led fine jewellery, bridal commissions and coloured-gemstone settings.</p></div><div><h2 data-wb-text-id=\"t9\">Skills &amp; expertise</h2><div class=\"chips\"><span class=\"chk\" data-wb-text-id=\"t10\">Hand sketching &amp; gouache rendering</span><span class=\"chk\" data-wb-text-id=\"t11\">CAD modelling</span><span class=\"chk\" data-wb-text-id=\"t12\">3D printing &amp; casting prep</span><span class=\"chk\" data-wb-text-id=\"t13\">Stone selection</span><span class=\"chk\" data-wb-text-id=\"t14\">Bench work &amp; finishing</span><span class=\"chk\" data-wb-text-id=\"t15\">Collection development</span></div><h3 class=\"mt\" data-wb-text-id=\"t16\">Achievements</h3><ul><li style=\"margin-bottom:8px\" data-wb-text-id=\"t17\">Graduation collection “Monsoon” chosen for the final-year showcase</li><li style=\"margin-bottom:8px\" data-wb-text-id=\"t18\">Finalist in a national emerging jewellery designer competition (2024)</li><li style=\"margin-bottom:8px\" data-wb-text-id=\"t19\">More than 40 custom bridal and engagement commissions</li></ul></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439ce3bd6{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439ce3bd6[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439ce3bd6[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439ce3bd6 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439ce3bd6{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439ce3bd6 h2, .wb-site .wbi-786439ce3bd6 h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-786439ce3bd6 h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-786439ce3bd6 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-786439ce3bd6 h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-786439ce3bd6 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-786439ce3bd6 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439ce3bd6 .mt{margin-top:28px}\n.wb-site .wbi-786439ce3bd6 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-786439ce3bd6 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-786439ce3bd6 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-786439ce3bd6 .split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,6cqw,96px);align-items:center}\n@container wb-site (max-width:760px){.wb-site .wbi-786439ce3bd6 .split{grid-template-columns:minmax(0,1fr)}}\n.wb-site .wbi-786439ce3bd6 .chips{display:flex;flex-wrap:wrap;gap:8px}\n.wb-site .wbi-786439ce3bd6 .chk{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:40px;cursor:pointer;font-size:14.5px}\n.wb-site .wbi-786439ce3bd6 .info{list-style:none;padding:0;margin:0 0 24px}\n.wb-site .wbi-786439ce3bd6 .info li{display:grid;grid-template-columns:110px minmax(0,1fr);gap:14px;padding:14px 0;border-bottom:1px solid var(--line)}\n.wb-site .wbi-786439ce3bd6 .info li>span:first-child{color:var(--mute);font-size:14.5px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439ce3bd6 *, .wb-site .wbi-786439ce3bd6 *::before, .wb-site .wbi-786439ce3bd6 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439ce3bd6{color-scheme:light}",
     "scope": "wbi-786439ce3bd6",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Education"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "Studied"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Bachelor of Design, Jewellery & Accessory Design (2020–2024)"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Studied"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Certificate in CAD for Jewellery — Rhino & MatrixGold (2023)"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Studied"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Foundation course in Gemmology (2022)"
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Specialisation"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Sketch-led fine jewellery, bridal commissions and coloured-gemstone settings."
      },
      {
       "id": "t9",
       "label": "Heading",
       "value": "Skills & expertise"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Hand sketching & gouache rendering"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "CAD modelling"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "3D printing & casting prep"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "Stone selection"
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "Bench work & finishing"
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Collection development"
      },
      {
       "id": "t16",
       "label": "Subheading",
       "value": "Achievements"
      },
      {
       "id": "t17",
       "label": "List item",
       "value": "Graduation collection “Monsoon” chosen for the final-year showcase"
      },
      {
       "id": "t18",
       "label": "List item",
       "value": "Finalist in a national emerging jewellery designer competition (2024)"
      },
      {
       "id": "t19",
       "label": "List item",
       "value": "More than 40 custom bridal and engagement commissions"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Designer block 3",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band deep\"><div class=\"wrap narrow c\"><div class=\"orn\" aria-hidden=\"true\"><i></i><svg width=\"14\" height=\"14\" viewBox=\"0 0 14 14\"><path d=\"M7 0L8.6 5.4L14 7L8.6 8.6L7 14L5.4 8.6L0 7L5.4 5.4Z\" fill=\"currentColor\"></path></svg><i></i></div><p class=\"kick\" data-wb-text-id=\"t0\">Creative philosophy</p><p class=\"statement\" data-wb-text-id=\"t1\">“Restraint is a design decision. I would rather one stone sit perfectly than ten compete for attention.”</p></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439f04d25{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439f04d25[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439f04d25[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439f04d25 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439f04d25{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439f04d25 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-786439f04d25 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439f04d25 .c{text-align:center}\n.wb-site .wbi-786439f04d25 .c p{margin-inline:auto}\n.wb-site .wbi-786439f04d25 .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-786439f04d25 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-786439f04d25 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-786439f04d25 .narrow{max-width:760px;margin:0 auto}\n.wb-site .wbi-786439f04d25 .deep{background-color:var(--deep);color:var(--od)}\n.wb-site .wbi-786439f04d25 .deep .kick{color:var(--gold)}\n.wb-site .wbi-786439f04d25 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-786439f04d25 .statement{font-family:var(--fh);font-size:clamp(26px,3.3cqw,42px);line-height:1.3;max-width:32ch;margin:0 auto;text-align:center}\n.wb-site .wbi-786439f04d25 .deep{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}\n.wb-site .wbi-786439f04d25 .orn{display:flex;align-items:center;justify-content:center;gap:14px;color:var(--gold);margin:0 auto 22px}\n.wb-site .wbi-786439f04d25 .orn i{width:clamp(40px,8cqw,90px);height:1px;background:linear-gradient(90deg,transparent,currentColor)}\n.wb-site .wbi-786439f04d25 .orn svg~i{background:linear-gradient(90deg,currentColor,transparent)}\n.wb-site .wbi-786439f04d25 .orn svg{animation:wbi-786439-spark 4s ease-in-out infinite}\n@keyframes wbi-786439-spark{50%{transform:rotate(45deg) scale(.8);opacity:.6}}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439f04d25 *, .wb-site .wbi-786439f04d25 *::before, .wb-site .wbi-786439f04d25 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439f04d25{color-scheme:light}",
     "scope": "wbi-786439f04d25",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Creative philosophy"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "“Restraint is a design decision. I would rather one stone sit perfectly than ten compete for attention.”"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Where the ideas come from",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt\"><div class=\"wrap split rev\"><div class=\"ph r11\"><img src=\"{{JEWEL_ASSETS}}/images/pages/designer-inspiration.svg\" alt=\"Sketchbook page\" data-wb-media-key=\"m0\"></div><div><h2 data-wb-text-id=\"t0\">Where the ideas come from</h2><p class=\"lead\" data-wb-text-id=\"t1\">South Indian temple architecture, monsoon light, pressed botanicals and the quiet geometry of old brass vessels.</p><div class=\"btns\"><a class=\"btn\" href=\"/portfolio\" data-wb-text-id=\"t2\">See the portfolio</a><a class=\"btn ghost\" href=\"/custom\" data-wb-text-id=\"t3\">Work with Ananya</a></div></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864394deb78{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864394deb78[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864394deb78[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864394deb78 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864394deb78{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864394deb78 h2{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864394deb78 h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864394deb78 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864394deb78 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864394deb78 a{color:inherit}\n.wb-site .wbi-7864394deb78 img{max-width:100%}\n.wb-site .wbi-7864394deb78 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864394deb78 .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-7864394deb78 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864394deb78 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864394deb78 .alt{background:var(--alt)}\n.wb-site .wbi-7864394deb78 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 24px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 14.5px/1 var(--fb);letter-spacing:.02em;text-decoration:none;cursor:pointer;border-radius:0;transition:background .3s,color .3s,border-color .3s;white-space:nowrap}\n.wb-site .wbi-7864394deb78 .btn:hover{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-7864394deb78 .btn.ghost{background:transparent;color:inherit;border-color:currentColor}\n.wb-site .wbi-7864394deb78 .btn.ghost:hover{border-color:var(--gold);color:var(--gi)}\n.wb-site .wbi-7864394deb78 .btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}\n.wb-site .wbi-7864394deb78 .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-7864394deb78 .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-7864394deb78 .r11{aspect-ratio:1}\n.wb-site .wbi-7864394deb78 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864394deb78 .split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,6cqw,96px);align-items:center}\n.wb-site .wbi-7864394deb78 .split.rev>:first-child{order:2}\n@container wb-site (max-width:760px){.wb-site .wbi-7864394deb78 .split{grid-template-columns:minmax(0,1fr)}\n.wb-site .wbi-7864394deb78 .split.rev>:first-child{order:0}}\n.wb-site .wbi-7864394deb78 .rev{padding:18px 0;border-bottom:1px solid var(--line)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864394deb78 *, .wb-site .wbi-7864394deb78 *::before, .wb-site .wbi-7864394deb78 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864394deb78{color-scheme:light}",
     "scope": "wbi-7864394deb78",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Where the ideas come from"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "South Indian temple architecture, monsoon light, pressed botanicals and the quiet geometry of old brass vessels."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "See the portfolio"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Work with Ananya"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/pages/designer-inspiration.svg",
       "alt": "Sketchbook page"
      }
     ]
    }
   }
  ],
  "collections": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Jewellery collections",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt phd\"><div class=\"wrap\"><div><p class=\"kick\" data-wb-text-id=\"t0\">Collections</p><h1 data-wb-text-id=\"t1\">Jewellery collections</h1><p class=\"lead\" data-wb-text-id=\"t2\">Each collection grows from one idea, explored through sketches, models and finished pieces.</p></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-78643943d4ef{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-78643943d4ef[data-theme=light]{color-scheme:light}\n.wb-site .wbi-78643943d4ef[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-78643943d4ef *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-78643943d4ef{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-78643943d4ef h1{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-78643943d4ef h1{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-78643943d4ef h1{font-size:clamp(40px,6cqw,78px)}\n.wb-site .wbi-78643943d4ef p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-78643943d4ef :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-78643943d4ef .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-78643943d4ef .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-78643943d4ef .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-78643943d4ef .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-78643943d4ef .alt{background:var(--alt)}\n.wb-site .wbi-78643943d4ef .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-78643943d4ef .phd .wrap{align-items:end}\n.wb-site .wbi-78643943d4ef .phd h1{margin-bottom:.3em}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-78643943d4ef *, .wb-site .wbi-78643943d4ef *::before, .wb-site .wbi-78643943d4ef *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-78643943d4ef{color-scheme:light}",
     "scope": "wbi-78643943d4ef",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Collections"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Jewellery collections"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Each collection grows from one idea, explored through sketches, models and finished pieces."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Lumière",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap\"><div class=\"chips\" aria-label=\"Filter by category\" data-wb-filter-chips=\"collections\"><button class=\"chip\" aria-pressed=\"true\" type=\"button\" data-wb-filter-chip=\"\" data-wb-text-id=\"t0\">All</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Rings\" data-wb-text-id=\"t1\">Rings</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Necklaces\" data-wb-text-id=\"t2\">Necklaces</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Earrings\" data-wb-text-id=\"t3\">Earrings</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Bangles\" data-wb-text-id=\"t4\">Bangles</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Bridal Jewellery\" data-wb-text-id=\"t5\">Bridal Jewellery</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Gemstone Jewellery\" data-wb-text-id=\"t6\">Gemstone Jewellery</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Pearl Jewellery\" data-wb-text-id=\"t7\">Pearl Jewellery</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Handmade Jewellery\" data-wb-text-id=\"t8\">Handmade Jewellery</button></div><div class=\"grid mt\" data-wb-jw-collections=\"all\" data-wb-filter=\"collections\"><a class=\"cc\" href=\"/collection-lumiere\" data-wb-jw-c=\"\" data-wb-jw-c-link=\"\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/collections/lumiere.svg\" alt=\"Lumière collection\" data-wb-jw-c-image=\"\" data-wb-media-key=\"m0\"></div><span class=\"cat\" data-wb-jw-c-category=\"\" data-wb-text-id=\"t9\">Rings</span><h3 data-wb-jw-c-name=\"\" data-wb-text-id=\"t10\">Lumière</h3><p data-wb-jw-c-desc=\"\" data-wb-text-id=\"t11\">Solitaires and slender bands that catch morning light.</p></a></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864399c5646{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864399c5646[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864399c5646[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864399c5646 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864399c5646{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864399c5646 h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864399c5646 h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-7864399c5646 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864399c5646 a{color:inherit}\n.wb-site .wbi-7864399c5646 img{max-width:100%}\n.wb-site .wbi-7864399c5646 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864399c5646 .mt{margin-top:28px}\n.wb-site .wbi-7864399c5646 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864399c5646 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864399c5646 .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-7864399c5646 .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-7864399c5646 a:hover .ph>img{transform:scale(1.045)}\n.wb-site .wbi-7864399c5646 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864399c5646 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,var(--min,260px)),1fr));gap:clamp(18px,2.4cqw,34px)}\n.wb-site .wbi-7864399c5646 .cat{font-size:13.5px;color:var(--mute);display:block;margin:14px 0 4px}\n.wb-site .wbi-7864399c5646 .cc{text-decoration:none;display:block}\n.wb-site .wbi-7864399c5646 .cc h3{margin:0 0 6px}\n.wb-site .wbi-7864399c5646 .cc p{font-size:15px;color:var(--mute);margin:0}\n.wb-site .wbi-7864399c5646 .cc .ph::after{content:'';position:absolute;inset:20px;border:1px solid rgba(255,255,255,0);transition:border-color .8s,inset .8s;pointer-events:none}\n.wb-site .wbi-7864399c5646 a:hover .ph::after{border-color:rgba(255,255,255,.8);inset:12px}\n.wb-site .wbi-7864399c5646 .chips{display:flex;flex-wrap:wrap;gap:8px}\n.wb-site .wbi-7864399c5646 .chip{min-height:42px;padding:0 18px;border:1px solid var(--line);background:transparent;color:inherit;font:14px var(--fb);cursor:pointer;border-radius:40px}\n.wb-site .wbi-7864399c5646 .chip:hover{border-color:var(--gold)}\n.wb-site .wbi-7864399c5646 .chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864399c5646 *, .wb-site .wbi-7864399c5646 *::before, .wb-site .wbi-7864399c5646 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864399c5646{color-scheme:light}\n.wb-site .wbi-7864399c5646 .chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}",
     "scope": "wbi-7864399c5646",
     "texts": [
      {
       "id": "t0",
       "label": "Button",
       "value": "All"
      },
      {
       "id": "t1",
       "label": "Button",
       "value": "Rings"
      },
      {
       "id": "t2",
       "label": "Button",
       "value": "Necklaces"
      },
      {
       "id": "t3",
       "label": "Button",
       "value": "Earrings"
      },
      {
       "id": "t4",
       "label": "Button",
       "value": "Bangles"
      },
      {
       "id": "t5",
       "label": "Button",
       "value": "Bridal Jewellery"
      },
      {
       "id": "t6",
       "label": "Button",
       "value": "Gemstone Jewellery"
      },
      {
       "id": "t7",
       "label": "Button",
       "value": "Pearl Jewellery"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Handmade Jewellery"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Rings"
      },
      {
       "id": "t10",
       "label": "Subheading",
       "value": "Lumière"
      },
      {
       "id": "t11",
       "label": "Paragraph",
       "value": "Solitaires and slender bands that catch morning light."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/collections/lumiere.svg",
       "alt": "Lumière collection"
      }
     ]
    }
   }
  ],
  "collection": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Lumière",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt\"><div class=\"wrap split\" data-wb-jw-cp=\"\"><div><a class=\"back\" href=\"/collections\" data-wb-text-id=\"t0\">← All collections</a><p class=\"kick mt\" data-wb-jw-cp-category=\"\" data-wb-text-id=\"t1\">Rings</p><h1 data-wb-jw-cp-name=\"\" data-wb-text-id=\"t2\">Lumière</h1><p class=\"lead\" data-wb-jw-cp-desc=\"\" data-wb-text-id=\"t3\">Solitaires and slender bands that catch morning light.</p><p class=\"mute\" data-wb-jw-cp-count=\"\" data-wb-text-id=\"t4\">3 designs</p></div><div class=\"ph r169\"><img src=\"{{JEWEL_ASSETS}}/images/collections/lumiere.svg\" alt=\"Lumière\" data-wb-jw-cp-image=\"\" data-wb-media-key=\"m0\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439e3aac7{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439e3aac7[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439e3aac7[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439e3aac7 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439e3aac7{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439e3aac7 h1{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-786439e3aac7 h1{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-786439e3aac7 h1{font-size:clamp(40px,6cqw,78px)}\n.wb-site .wbi-786439e3aac7 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-786439e3aac7 a{color:inherit}\n.wb-site .wbi-786439e3aac7 img{max-width:100%}\n.wb-site .wbi-786439e3aac7 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439e3aac7 .mute{color:var(--mute)}\n.wb-site .wbi-786439e3aac7 .mt{margin-top:28px}\n.wb-site .wbi-786439e3aac7 .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-786439e3aac7 .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-786439e3aac7 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-786439e3aac7 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-786439e3aac7 .alt{background:var(--alt)}\n.wb-site .wbi-786439e3aac7 .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-786439e3aac7 .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-786439e3aac7 .r169{aspect-ratio:16/10}\n.wb-site .wbi-786439e3aac7 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-786439e3aac7 .split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,6cqw,96px);align-items:center}\n@container wb-site (max-width:760px){.wb-site .wbi-786439e3aac7 .split{grid-template-columns:minmax(0,1fr)}}\n.wb-site .wbi-786439e3aac7 .back{text-decoration:none;font-size:14.5px;color:var(--mute)}\n.wb-site .wbi-786439e3aac7 .back:hover{color:var(--gi)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439e3aac7 *, .wb-site .wbi-786439e3aac7 *::before, .wb-site .wbi-786439e3aac7 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439e3aac7{color-scheme:light}",
     "scope": "wbi-786439e3aac7",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "← All collections"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Rings"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Lumière"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Solitaires and slender bands that catch morning light."
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "3 designs"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/collections/lumiere.svg",
       "alt": "Lumière"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Designs in this collection",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap\"><h2 data-wb-text-id=\"t0\">Designs in this collection</h2><div class=\"grid mt\" data-wb-jw-projects=\"collection\"><a class=\"pc\" href=\"/project-lumiere-solitaire\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/lumiere-solitaire-1.svg\" alt=\"Lumière Solitaire\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m0\"></div><span class=\"cat\" data-wb-jw-p-catdate=\"\" data-wb-text-id=\"t1\">Finished Jewellery · 18 Nov 2025</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t2\">Lumière Solitaire</h3><p class=\"mute sm\" style=\"margin:0 0 8px\" data-wb-jw-p-materials=\"\" data-wb-text-id=\"t3\">18k yellow gold, lab-grown diamond 1.2 ct</p><span class=\"pill ok\" data-wb-jw-p-shop=\"\" data-wb-text-id=\"t4\">In the shop · ₹48,500</span></a></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864395a0f02{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864395a0f02[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864395a0f02[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864395a0f02 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864395a0f02{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864395a0f02 h2, .wb-site .wbi-7864395a0f02 h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864395a0f02 h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864395a0f02 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864395a0f02 h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-7864395a0f02 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864395a0f02 a{color:inherit}\n.wb-site .wbi-7864395a0f02 img{max-width:100%}\n.wb-site .wbi-7864395a0f02 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864395a0f02 .mute{color:var(--mute)}\n.wb-site .wbi-7864395a0f02 .sm{font-size:14.5px}\n.wb-site .wbi-7864395a0f02 .mt{margin-top:28px}\n.wb-site .wbi-7864395a0f02 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864395a0f02 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864395a0f02 .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-7864395a0f02 .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-7864395a0f02 a:hover .ph>img{transform:scale(1.045)}\n.wb-site .wbi-7864395a0f02 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864395a0f02 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,var(--min,260px)),1fr));gap:clamp(18px,2.4cqw,34px)}\n.wb-site .wbi-7864395a0f02 .cat{font-size:13.5px;color:var(--mute);display:block;margin:14px 0 4px}\n.wb-site .wbi-7864395a0f02 .pc{text-decoration:none;display:block}\n.wb-site .wbi-7864395a0f02 .pc h3{margin:0 0 6px}\n.wb-site .wbi-7864395a0f02 .pc .ph::after{content:'';position:absolute;inset:20px;border:1px solid rgba(255,255,255,0);transition:border-color .8s,inset .8s;pointer-events:none}\n.wb-site .wbi-7864395a0f02 a:hover .ph::after{border-color:rgba(255,255,255,.8);inset:12px}\n.wb-site .wbi-7864395a0f02 .pill{display:inline-block;padding:3px 11px;border-radius:20px;font-size:12.5px;background:var(--alt2);white-space:nowrap}\n.wb-site .wbi-7864395a0f02 .pill.ok{background:#d8e5d1;color:#2c4724}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864395a0f02 *, .wb-site .wbi-7864395a0f02 *::before, .wb-site .wbi-7864395a0f02 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864395a0f02{color-scheme:light}",
     "scope": "wbi-7864395a0f02",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Designs in this collection"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "Finished Jewellery · 18 Nov 2025"
      },
      {
       "id": "t2",
       "label": "Subheading",
       "value": "Lumière Solitaire"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "18k yellow gold, lab-grown diamond 1.2 ct"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "In the shop · ₹48,500"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/lumiere-solitaire-1.svg",
       "alt": "Lumière Solitaire"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "More collections",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt\"><div class=\"wrap\"><h2 data-wb-text-id=\"t0\">More collections</h2><div class=\"grid g4 mt\" data-wb-jw-collections=\"others\" data-wb-jw-limit=\"4\"><a class=\"cc\" href=\"/collection-monsoon-drops\" data-wb-jw-c=\"\" data-wb-jw-c-link=\"\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/collections/monsoon-drops.svg\" alt=\"Monsoon Drops collection\" data-wb-jw-c-image=\"\" data-wb-media-key=\"m0\"></div><span class=\"cat\" data-wb-jw-c-category=\"\" data-wb-text-id=\"t1\">Earrings</span><h3 data-wb-jw-c-name=\"\" data-wb-text-id=\"t2\">Monsoon Drops</h3><p data-wb-jw-c-desc=\"\" data-wb-text-id=\"t3\">Weightless drops and hoops that move like rain.</p></a></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439367a36{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439367a36[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439367a36[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439367a36 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439367a36{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439367a36 h2, .wb-site .wbi-786439367a36 h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-786439367a36 h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-786439367a36 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-786439367a36 h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-786439367a36 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-786439367a36 a{color:inherit}\n.wb-site .wbi-786439367a36 img{max-width:100%}\n.wb-site .wbi-786439367a36 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439367a36 .mt{margin-top:28px}\n.wb-site .wbi-786439367a36 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-786439367a36 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-786439367a36 .alt{background:var(--alt)}\n.wb-site .wbi-786439367a36 .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-786439367a36 .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-786439367a36 a:hover .ph>img{transform:scale(1.045)}\n.wb-site .wbi-786439367a36 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-786439367a36 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,var(--min,260px)),1fr));gap:clamp(18px,2.4cqw,34px)}\n.wb-site .wbi-786439367a36 .g4{--min:220px}\n.wb-site .wbi-786439367a36 .cat{font-size:13.5px;color:var(--mute);display:block;margin:14px 0 4px}\n.wb-site .wbi-786439367a36 .cc{text-decoration:none;display:block}\n.wb-site .wbi-786439367a36 .cc h3{margin:0 0 6px}\n.wb-site .wbi-786439367a36 .cc p{font-size:15px;color:var(--mute);margin:0}\n.wb-site .wbi-786439367a36 .cc .ph::after{content:'';position:absolute;inset:20px;border:1px solid rgba(255,255,255,0);transition:border-color .8s,inset .8s;pointer-events:none}\n.wb-site .wbi-786439367a36 a:hover .ph::after{border-color:rgba(255,255,255,.8);inset:12px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439367a36 *, .wb-site .wbi-786439367a36 *::before, .wb-site .wbi-786439367a36 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439367a36{color-scheme:light}",
     "scope": "wbi-786439367a36",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "More collections"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "Earrings"
      },
      {
       "id": "t2",
       "label": "Subheading",
       "value": "Monsoon Drops"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Weightless drops and hoops that move like rain."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/collections/monsoon-drops.svg",
       "alt": "Monsoon Drops collection"
      }
     ]
    }
   }
  ],
  "portfolio": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Sketches, models and finished work",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt phd\"><div class=\"wrap\"><div><p class=\"kick\" data-wb-text-id=\"t0\">Design portfolio</p><h1 data-wb-text-id=\"t1\">Sketches, models and finished work</h1><p class=\"lead\" data-wb-text-id=\"t2\">Sketches, CAD models, experiments and finished pieces — the full range of the studio’s design work.</p></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864393f3bd3{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864393f3bd3[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864393f3bd3[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864393f3bd3 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864393f3bd3{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864393f3bd3 h1{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864393f3bd3 h1{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864393f3bd3 h1{font-size:clamp(40px,6cqw,78px)}\n.wb-site .wbi-7864393f3bd3 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864393f3bd3 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864393f3bd3 .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-7864393f3bd3 .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-7864393f3bd3 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864393f3bd3 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864393f3bd3 .alt{background:var(--alt)}\n.wb-site .wbi-7864393f3bd3 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864393f3bd3 .phd .wrap{align-items:end}\n.wb-site .wbi-7864393f3bd3 .phd h1{margin-bottom:.3em}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864393f3bd3 *, .wb-site .wbi-7864393f3bd3 *::before, .wb-site .wbi-7864393f3bd3 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864393f3bd3{color-scheme:light}",
     "scope": "wbi-7864393f3bd3",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Design portfolio"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Sketches, models and finished work"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Sketches, CAD models, experiments and finished pieces — the full range of the studio’s design work."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Lumière Solitaire",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap\"><div class=\"chips\" aria-label=\"Filter by category\" data-wb-filter-chips=\"portfolio\"><button class=\"chip\" aria-pressed=\"true\" type=\"button\" data-wb-filter-chip=\"\" data-wb-text-id=\"t0\">All</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Original Sketches\" data-wb-text-id=\"t1\">Original Sketches</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Hand-drawn Illustrations\" data-wb-text-id=\"t2\">Hand-drawn Illustrations</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Concept Designs\" data-wb-text-id=\"t3\">Concept Designs</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"CAD Designs\" data-wb-text-id=\"t4\">CAD Designs</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"3D Models\" data-wb-text-id=\"t5\">3D Models</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Handmade Jewellery\" data-wb-text-id=\"t6\">Handmade Jewellery</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Finished Jewellery\" data-wb-text-id=\"t7\">Finished Jewellery</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Bridal Collections\" data-wb-text-id=\"t8\">Bridal Collections</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Experimental Designs\" data-wb-text-id=\"t9\">Experimental Designs</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Design Process\" data-wb-text-id=\"t10\">Design Process</button></div><div class=\"mt\"><div class=\"mas\" data-wb-jw-projects=\"all\" data-wb-filter=\"portfolio\"><a class=\"pc\" href=\"/project-lumiere-solitaire\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph \"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/lumiere-solitaire-1.svg\" alt=\"Lumière Solitaire\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m0\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t11\">Finished Jewellery</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t12\">Lumière Solitaire</h3></a><a class=\"pc\" href=\"/project-dawn-band-trio\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph r11\"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/dawn-band-trio-1.svg\" alt=\"Dawn Band Trio\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m1\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t13\">CAD Designs</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t14\">Dawn Band Trio</h3></a><a class=\"pc\" href=\"/project-monsoon-drop-earrings\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph r34\"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/monsoon-drop-earrings-1.svg\" alt=\"Monsoon Drop Earrings\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m2\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t15\">Finished Jewellery</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t16\">Monsoon Drop Earrings</h3></a><a class=\"pc\" href=\"/project-rain-hoop-study\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph \"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/rain-hoop-study-1.svg\" alt=\"Rain Hoop Study\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m3\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t17\">Concept Designs</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t18\">Rain Hoop Study</h3></a><a class=\"pc\" href=\"/project-varnam-bridal-choker\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph r169\"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/varnam-bridal-choker-1.svg\" alt=\"Varnam Bridal Choker\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m4\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t19\">Bridal Collections</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t20\">Varnam Bridal Choker</h3></a><a class=\"pc\" href=\"/project-kundan-pendant-illustration\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph \"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/kundan-pendant-illustration-1.svg\" alt=\"Kundan Pendant Illustration\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m5\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t21\">Hand-drawn Illustrations</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t22\">Kundan Pendant Illustration</h3></a><a class=\"pc\" href=\"/project-pearl-tide-strand\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph r11\"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/pearl-tide-strand-1.svg\" alt=\"Pearl Tide Strand\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m6\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t23\">Finished Jewellery</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t24\">Pearl Tide Strand</h3></a><a class=\"pc\" href=\"/project-kintsugi-bangle-stack\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph r34\"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/kintsugi-bangle-stack-1.svg\" alt=\"Kintsugi Bangle Stack\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m7\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t25\">Handmade Jewellery</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t26\">Kintsugi Bangle Stack</h3></a><a class=\"pc\" href=\"/project-ember-emerald-pendant\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph \"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/ember-emerald-pendant-1.svg\" alt=\"Ember Emerald Pendant\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m8\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t27\">3D Models</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t28\">Ember Emerald Pendant</h3></a><a class=\"pc\" href=\"/project-sutra-lariat\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph r169\"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/sutra-lariat-1.svg\" alt=\"Sutra Lariat\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m9\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t29\">Finished Jewellery</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t30\">Sutra Lariat</h3></a><a class=\"pc\" href=\"/project-hammered-link-bracelet\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph \"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/hammered-link-bracelet-1.svg\" alt=\"Hammered Link Bracelet\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m10\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t31\">Handmade Jewellery</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t32\">Hammered Link Bracelet</h3></a><a class=\"pc\" href=\"/project-botanical-sketchbook\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph r11\"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/botanical-sketchbook-1.svg\" alt=\"Botanical Sketchbook\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m11\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t33\">Original Sketches</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t34\">Botanical Sketchbook</h3></a><a class=\"pc\" href=\"/project-orbit-ring\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph r34\"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/orbit-ring-1.svg\" alt=\"Orbit Ring\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m12\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t35\">Experimental Designs</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t36\">Orbit Ring</h3></a><a class=\"pc\" href=\"/project-from-sketch-to-setting\" data-wb-jw-p=\"\" data-wb-jw-p-link=\"\"><div class=\"ph \"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/from-sketch-to-setting-1.svg\" alt=\"From Sketch to Setting\" data-wb-jw-p-image=\"\" data-wb-media-key=\"m13\"></div><span class=\"cat\" data-wb-jw-p-category=\"\" data-wb-text-id=\"t37\">Design Process</span><h3 data-wb-jw-p-title=\"\" data-wb-text-id=\"t38\">From Sketch to Setting</h3></a></div></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864394a7c6e{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864394a7c6e[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864394a7c6e[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864394a7c6e *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864394a7c6e{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864394a7c6e h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864394a7c6e h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-7864394a7c6e a{color:inherit}\n.wb-site .wbi-7864394a7c6e img{max-width:100%}\n.wb-site .wbi-7864394a7c6e :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864394a7c6e .mt{margin-top:28px}\n.wb-site .wbi-7864394a7c6e .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864394a7c6e .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864394a7c6e .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-7864394a7c6e .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-7864394a7c6e a:hover .ph>img{transform:scale(1.045)}\n.wb-site .wbi-7864394a7c6e .r11{aspect-ratio:1}\n.wb-site .wbi-7864394a7c6e .r34{aspect-ratio:3/4}\n.wb-site .wbi-7864394a7c6e .r169{aspect-ratio:16/10}\n.wb-site .wbi-7864394a7c6e .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864394a7c6e .cat{font-size:13.5px;color:var(--mute);display:block;margin:14px 0 4px}\n.wb-site .wbi-7864394a7c6e .pc{text-decoration:none;display:block}\n.wb-site .wbi-7864394a7c6e .pc h3{margin:0 0 6px}\n.wb-site .wbi-7864394a7c6e .pc .ph::after{content:'';position:absolute;inset:20px;border:1px solid rgba(255,255,255,0);transition:border-color .8s,inset .8s;pointer-events:none}\n.wb-site .wbi-7864394a7c6e a:hover .ph::after{border-color:rgba(255,255,255,.8);inset:12px}\n.wb-site .wbi-7864394a7c6e .chips{display:flex;flex-wrap:wrap;gap:8px}\n.wb-site .wbi-7864394a7c6e .chip{min-height:42px;padding:0 18px;border:1px solid var(--line);background:transparent;color:inherit;font:14px var(--fb);cursor:pointer;border-radius:40px}\n.wb-site .wbi-7864394a7c6e .chip:hover{border-color:var(--gold)}\n.wb-site .wbi-7864394a7c6e .chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}\n.wb-site .wbi-7864394a7c6e .mas{columns:3 280px;column-gap:30px}\n.wb-site .wbi-7864394a7c6e .mas>*{break-inside:avoid;margin-bottom:34px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864394a7c6e *, .wb-site .wbi-7864394a7c6e *::before, .wb-site .wbi-7864394a7c6e *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864394a7c6e{color-scheme:light}\n.wb-site .wbi-7864394a7c6e .chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}",
     "scope": "wbi-7864394a7c6e",
     "texts": [
      {
       "id": "t0",
       "label": "Button",
       "value": "All"
      },
      {
       "id": "t1",
       "label": "Button",
       "value": "Original Sketches"
      },
      {
       "id": "t2",
       "label": "Button",
       "value": "Hand-drawn Illustrations"
      },
      {
       "id": "t3",
       "label": "Button",
       "value": "Concept Designs"
      },
      {
       "id": "t4",
       "label": "Button",
       "value": "CAD Designs"
      },
      {
       "id": "t5",
       "label": "Button",
       "value": "3D Models"
      },
      {
       "id": "t6",
       "label": "Button",
       "value": "Handmade Jewellery"
      },
      {
       "id": "t7",
       "label": "Button",
       "value": "Finished Jewellery"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Bridal Collections"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Experimental Designs"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Design Process"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "Finished Jewellery"
      },
      {
       "id": "t12",
       "label": "Subheading",
       "value": "Lumière Solitaire"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "CAD Designs"
      },
      {
       "id": "t14",
       "label": "Subheading",
       "value": "Dawn Band Trio"
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Finished Jewellery"
      },
      {
       "id": "t16",
       "label": "Subheading",
       "value": "Monsoon Drop Earrings"
      },
      {
       "id": "t17",
       "label": "Text",
       "value": "Concept Designs"
      },
      {
       "id": "t18",
       "label": "Subheading",
       "value": "Rain Hoop Study"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "Bridal Collections"
      },
      {
       "id": "t20",
       "label": "Subheading",
       "value": "Varnam Bridal Choker"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Hand-drawn Illustrations"
      },
      {
       "id": "t22",
       "label": "Subheading",
       "value": "Kundan Pendant Illustration"
      },
      {
       "id": "t23",
       "label": "Text",
       "value": "Finished Jewellery"
      },
      {
       "id": "t24",
       "label": "Subheading",
       "value": "Pearl Tide Strand"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "Handmade Jewellery"
      },
      {
       "id": "t26",
       "label": "Subheading",
       "value": "Kintsugi Bangle Stack"
      },
      {
       "id": "t27",
       "label": "Text",
       "value": "3D Models"
      },
      {
       "id": "t28",
       "label": "Subheading",
       "value": "Ember Emerald Pendant"
      },
      {
       "id": "t29",
       "label": "Text",
       "value": "Finished Jewellery"
      },
      {
       "id": "t30",
       "label": "Subheading",
       "value": "Sutra Lariat"
      },
      {
       "id": "t31",
       "label": "Text",
       "value": "Handmade Jewellery"
      },
      {
       "id": "t32",
       "label": "Subheading",
       "value": "Hammered Link Bracelet"
      },
      {
       "id": "t33",
       "label": "Text",
       "value": "Original Sketches"
      },
      {
       "id": "t34",
       "label": "Subheading",
       "value": "Botanical Sketchbook"
      },
      {
       "id": "t35",
       "label": "Text",
       "value": "Experimental Designs"
      },
      {
       "id": "t36",
       "label": "Subheading",
       "value": "Orbit Ring"
      },
      {
       "id": "t37",
       "label": "Text",
       "value": "Design Process"
      },
      {
       "id": "t38",
       "label": "Subheading",
       "value": "From Sketch to Setting"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/lumiere-solitaire-1.svg",
       "alt": "Lumière Solitaire"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/dawn-band-trio-1.svg",
       "alt": "Dawn Band Trio"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/monsoon-drop-earrings-1.svg",
       "alt": "Monsoon Drop Earrings"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/rain-hoop-study-1.svg",
       "alt": "Rain Hoop Study"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/varnam-bridal-choker-1.svg",
       "alt": "Varnam Bridal Choker"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/kundan-pendant-illustration-1.svg",
       "alt": "Kundan Pendant Illustration"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/pearl-tide-strand-1.svg",
       "alt": "Pearl Tide Strand"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/kintsugi-bangle-stack-1.svg",
       "alt": "Kintsugi Bangle Stack"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/ember-emerald-pendant-1.svg",
       "alt": "Ember Emerald Pendant"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/sutra-lariat-1.svg",
       "alt": "Sutra Lariat"
      },
      {
       "key": "m10",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/hammered-link-bracelet-1.svg",
       "alt": "Hammered Link Bracelet"
      },
      {
       "key": "m11",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/botanical-sketchbook-1.svg",
       "alt": "Botanical Sketchbook"
      },
      {
       "key": "m12",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/orbit-ring-1.svg",
       "alt": "Orbit Ring"
      },
      {
       "key": "m13",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/from-sketch-to-setting-1.svg",
       "alt": "From Sketch to Setting"
      }
     ]
    }
   }
  ],
  "project": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Lumière Solitaire",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap\" data-wb-jw-pp=\"\"><a class=\"back\" href=\"/portfolio\" data-wb-text-id=\"t0\">← Portfolio</a><div class=\"proj\"><div data-wb-lightbox=\"\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/lumiere-solitaire-1.svg\" alt=\"Lumière Solitaire\" data-wb-jw-pp-main=\"\" data-wb-media-key=\"m0\"></div><div class=\"thumbs\" data-wb-jw-pp-thumbs=\"\"><button class=\"tbtn\" type=\"button\" data-wb-jw-pp-thumb=\"\"><span class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/portfolio/lumiere-solitaire-1.svg\" alt=\"\" data-wb-media-key=\"m1\"></span></button></div></div>\n<div><span class=\"cat\" data-wb-jw-pp-category=\"\" data-wb-text-id=\"t1\">Finished Jewellery</span><h1 data-wb-jw-pp-title=\"\" data-wb-text-id=\"t2\">Lumière Solitaire</h1><p class=\"lead\" data-wb-jw-pp-desc=\"\" data-wb-jw-pp-row=\"desc\" data-wb-text-id=\"t3\">A single oval stone held by four slender claws on a knife-edge band — designed to sit low and catch light from every side.</p><dl class=\"dl\"><dt data-wb-jw-pp-row=\"category\" data-wb-text-id=\"t4\">Category</dt><dd data-wb-jw-pp-row=\"category\" data-wb-jw-pp-category=\"\" data-wb-text-id=\"t5\">Finished Jewellery</dd><dt data-wb-jw-pp-row=\"date\" data-wb-text-id=\"t6\">Completed</dt><dd data-wb-jw-pp-row=\"date\" data-wb-jw-pp-date=\"\" data-wb-text-id=\"t7\">18 Nov 2025</dd><dt data-wb-jw-pp-row=\"materials\" data-wb-text-id=\"t8\">Materials</dt><dd data-wb-jw-pp-row=\"materials\" data-wb-jw-pp-materials=\"\" data-wb-text-id=\"t9\">18k yellow gold, lab-grown diamond 1.2 ct</dd><dt data-wb-jw-pp-row=\"collection\" data-wb-text-id=\"t10\">Collection</dt><dd data-wb-jw-pp-row=\"collection\"><a href=\"/collection-lumiere\" data-wb-jw-pp-collection=\"\" data-wb-text-id=\"t11\">Lumière</a></dd></dl>\n<h3 data-wb-jw-pp-row=\"inspiration\" data-wb-text-id=\"t12\">Design inspiration</h3><p data-wb-jw-pp-inspiration=\"\" data-wb-jw-pp-row=\"inspiration\" data-wb-text-id=\"t13\">Morning light on a still temple tank: one bright point on calm water.</p><h3 data-wb-jw-pp-row=\"process\" data-wb-text-id=\"t14\">Design process</h3><p data-wb-jw-pp-process=\"\" data-wb-jw-pp-row=\"process\" data-wb-text-id=\"t15\">Started as a page of thirty pencil profiles, narrowed to one, modelled in CAD to refine claw thickness, then cast and hand-finished.</p><div class=\"btns\"><a class=\"btn\" href=\"/custom\" data-wb-jw-pp-similar=\"\" data-wb-text-id=\"t16\">Request a similar piece</a><a class=\"btn ghost\" href=\"/shop\" data-wb-jw-pp-shop=\"\" data-wb-text-id=\"t17\">View in shop · ₹48,500</a></div></div></div>\n<nav class=\"pn\" aria-label=\"More projects\"><a href=\"/project-from-sketch-to-setting\" data-wb-jw-pp-prev=\"\" data-wb-text-id=\"t18\">← From Sketch to Setting</a><a href=\"/project-dawn-band-trio\" style=\"text-align:right\" data-wb-jw-pp-next=\"\" data-wb-text-id=\"t19\">Dawn Band Trio →</a></nav></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439e2329a{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439e2329a[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439e2329a[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439e2329a *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439e2329a{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439e2329a h1, .wb-site .wbi-786439e2329a h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-786439e2329a h1{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-786439e2329a h1{font-size:clamp(40px,6cqw,78px)}\n.wb-site .wbi-786439e2329a h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-786439e2329a p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-786439e2329a a{color:inherit}\n.wb-site .wbi-786439e2329a img{max-width:100%}\n.wb-site .wbi-786439e2329a :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439e2329a .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-786439e2329a .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-786439e2329a .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-786439e2329a .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 24px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 14.5px/1 var(--fb);letter-spacing:.02em;text-decoration:none;cursor:pointer;border-radius:0;transition:background .3s,color .3s,border-color .3s;white-space:nowrap}\n.wb-site .wbi-786439e2329a .btn:hover{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-786439e2329a .btn.ghost{background:transparent;color:inherit;border-color:currentColor}\n.wb-site .wbi-786439e2329a .btn.ghost:hover{border-color:var(--gold);color:var(--gi)}\n.wb-site .wbi-786439e2329a .btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}\n.wb-site .wbi-786439e2329a .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-786439e2329a .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-786439e2329a .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-786439e2329a .cat{font-size:13.5px;color:var(--mute);display:block;margin:14px 0 4px}\n.wb-site .wbi-786439e2329a .proj{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(28px,5cqw,72px);align-items:start;margin-top:20px}\n@container wb-site (max-width:820px){.wb-site .wbi-786439e2329a .proj{grid-template-columns:minmax(0,1fr)}}\n.wb-site .wbi-786439e2329a .thumbs{display:flex;gap:10px;margin-top:12px;flex-wrap:wrap}\n.wb-site .wbi-786439e2329a .tbtn{width:78px;padding:0;border:1px solid transparent;background:none;cursor:pointer}\n.wb-site .wbi-786439e2329a .tbtn[aria-pressed=true]{border-color:var(--gold)}\n.wb-site .wbi-786439e2329a .dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px 24px;margin:24px 0 30px;padding:20px 0;border-block:1px solid var(--line);font-size:15.5px}\n.wb-site .wbi-786439e2329a .dl dt{color:var(--mute)}\n.wb-site .wbi-786439e2329a .dl dd{margin:0}\n.wb-site .wbi-786439e2329a .back{text-decoration:none;font-size:14.5px;color:var(--mute)}\n.wb-site .wbi-786439e2329a .back:hover{color:var(--gi)}\n.wb-site .wbi-786439e2329a .pn{display:flex;justify-content:space-between;gap:20px;margin-top:64px;padding-top:24px;border-top:1px solid var(--line)}\n.wb-site .wbi-786439e2329a .pn a{text-decoration:none;font-family:var(--fh);font-size:22px}\n.wb-site .wbi-786439e2329a .pn a:hover{color:var(--gi)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439e2329a *, .wb-site .wbi-786439e2329a *::before, .wb-site .wbi-786439e2329a *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439e2329a{color-scheme:light}\n.wb-site .wbi-786439e2329a .thumbs .tbtn{cursor:zoom-in}",
     "scope": "wbi-786439e2329a",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "← Portfolio"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "Finished Jewellery"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Lumière Solitaire"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "A single oval stone held by four slender claws on a knife-edge band — designed to sit low and catch light from every side."
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Category"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Finished Jewellery"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Completed"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "18 Nov 2025"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Materials"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "18k yellow gold, lab-grown diamond 1.2 ct"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Collection"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "Lumière"
      },
      {
       "id": "t12",
       "label": "Subheading",
       "value": "Design inspiration"
      },
      {
       "id": "t13",
       "label": "Paragraph",
       "value": "Morning light on a still temple tank: one bright point on calm water."
      },
      {
       "id": "t14",
       "label": "Subheading",
       "value": "Design process"
      },
      {
       "id": "t15",
       "label": "Paragraph",
       "value": "Started as a page of thirty pencil profiles, narrowed to one, modelled in CAD to refine claw thickness, then cast and hand-finished."
      },
      {
       "id": "t16",
       "label": "Link",
       "value": "Request a similar piece"
      },
      {
       "id": "t17",
       "label": "Link",
       "value": "View in shop · ₹48,500"
      },
      {
       "id": "t18",
       "label": "Link",
       "value": "← From Sketch to Setting"
      },
      {
       "id": "t19",
       "label": "Link",
       "value": "Dawn Band Trio →"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/lumiere-solitaire-1.svg",
       "alt": "Lumière Solitaire"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/portfolio/lumiere-solitaire-1.svg"
      }
     ]
    }
   }
  ],
  "gallery": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Inside the studio",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt phd\"><div class=\"wrap\"><div><p class=\"kick\" data-wb-text-id=\"t0\">Gallery</p><h1 data-wb-text-id=\"t1\">Inside the studio</h1><p class=\"lead\" data-wb-text-id=\"t2\">Photography, styling, the workshop and the places our jewellery has been shown.</p></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864395e729b{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864395e729b[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864395e729b[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864395e729b *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864395e729b{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864395e729b h1{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864395e729b h1{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864395e729b h1{font-size:clamp(40px,6cqw,78px)}\n.wb-site .wbi-7864395e729b p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864395e729b :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864395e729b .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-7864395e729b .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-7864395e729b .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864395e729b .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864395e729b .alt{background:var(--alt)}\n.wb-site .wbi-7864395e729b .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864395e729b .phd .wrap{align-items:end}\n.wb-site .wbi-7864395e729b .phd h1{margin-bottom:.3em}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864395e729b *, .wb-site .wbi-7864395e729b *::before, .wb-site .wbi-7864395e729b *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864395e729b{color-scheme:light}",
     "scope": "wbi-7864395e729b",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Gallery"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Inside the studio"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Photography, styling, the workshop and the places our jewellery has been shown."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Gallery block 2",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap\"><div class=\"chips\" aria-label=\"Filter by category\" data-wb-filter-chips=\"gallery\"><button class=\"chip\" aria-pressed=\"true\" type=\"button\" data-wb-filter-chip=\"\" data-wb-text-id=\"t0\">All</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Jewellery Photography\" data-wb-text-id=\"t1\">Jewellery Photography</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Behind the Scenes\" data-wb-text-id=\"t2\">Behind the Scenes</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Workshop\" data-wb-text-id=\"t3\">Workshop</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Making Process\" data-wb-text-id=\"t4\">Making Process</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Product Styling\" data-wb-text-id=\"t5\">Product Styling</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Fashion Shoots\" data-wb-text-id=\"t6\">Fashion Shoots</button><button class=\"chip\" aria-pressed=\"false\" type=\"button\" data-wb-filter-chip=\"Exhibitions\" data-wb-text-id=\"t7\">Exhibitions</button></div><div class=\"mt\"><div class=\"gal\" data-wb-lightbox=\"\" data-wb-filter=\"gallery\"><button class=\"w2\" type=\"button\" data-wb-filter-item=\"Jewellery Photography\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/lumiere-on-ivory-linen.svg\" alt=\"Lumière on ivory linen\" data-wb-media-key=\"m0\"></div><span data-wb-text-id=\"t8\">Lumière on ivory linen</span></button><button class=\"\" type=\"button\" data-wb-filter-item=\"Workshop\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/the-bench-mid-week.svg\" alt=\"The bench, mid-week\" data-wb-media-key=\"m1\"></div><span data-wb-text-id=\"t9\">The bench, mid-week</span></button><button class=\"\" type=\"button\" data-wb-filter-item=\"Product Styling\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/varnam-choker-on-velvet.svg\" alt=\"Varnam choker on velvet\" data-wb-media-key=\"m2\"></div><span data-wb-text-id=\"t10\">Varnam choker on velvet</span></button><button class=\"\" type=\"button\" data-wb-filter-item=\"Making Process\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/early-profile-sketches.svg\" alt=\"Early profile sketches\" data-wb-media-key=\"m3\"></div><span data-wb-text-id=\"t11\">Early profile sketches</span></button><button class=\"\" type=\"button\" data-wb-filter-item=\"Exhibitions\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/graduate-showcase-stand.svg\" alt=\"Graduate showcase stand\" data-wb-media-key=\"m4\"></div><span data-wb-text-id=\"t12\">Graduate showcase stand</span></button><button class=\"w2\" type=\"button\" data-wb-filter-item=\"Behind the Scenes\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/cad-review-before-casting.svg\" alt=\"CAD review before casting\" data-wb-media-key=\"m5\"></div><span data-wb-text-id=\"t13\">CAD review before casting</span></button><button class=\"\" type=\"button\" data-wb-filter-item=\"Fashion Shoots\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/pearl-tide-editorial.svg\" alt=\"Pearl Tide, editorial\" data-wb-media-key=\"m6\"></div><span data-wb-text-id=\"t14\">Pearl Tide, editorial</span></button><button class=\"\" type=\"button\" data-wb-filter-item=\"Jewellery Photography\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/monsoon-hoops.svg\" alt=\"Monsoon hoops\" data-wb-media-key=\"m7\"></div><span data-wb-text-id=\"t15\">Monsoon hoops</span></button><button class=\"\" type=\"button\" data-wb-filter-item=\"Workshop\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/forging-hand-hammer-links.svg\" alt=\"Forging Hand &amp; Hammer links\" data-wb-media-key=\"m8\"></div><span data-wb-text-id=\"t16\">Forging Hand &amp; Hammer links</span></button><button class=\"\" type=\"button\" data-wb-filter-item=\"Jewellery Photography\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/ember-pendant.svg\" alt=\"Ember pendant\" data-wb-media-key=\"m9\"></div><span data-wb-text-id=\"t17\">Ember pendant</span></button><button class=\"w2\" type=\"button\" data-wb-filter-item=\"Making Process\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/necklace-length-studies.svg\" alt=\"Necklace length studies\" data-wb-media-key=\"m10\"></div><span data-wb-text-id=\"t18\">Necklace length studies</span></button><button class=\"\" type=\"button\" data-wb-filter-item=\"Exhibitions\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/pop-up-at-a-design-week.svg\" alt=\"Pop-up at a design week\" data-wb-media-key=\"m11\"></div><span data-wb-text-id=\"t19\">Pop-up at a design week</span></button><button class=\"\" type=\"button\" data-wb-filter-item=\"Product Styling\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/kintsugi-stack.svg\" alt=\"Kintsugi stack\" data-wb-media-key=\"m12\"></div><span data-wb-text-id=\"t20\">Kintsugi stack</span></button><button class=\"\" type=\"button\" data-wb-filter-item=\"Jewellery Photography\"><div class=\"ph\"><img src=\"{{JEWEL_ASSETS}}/images/gallery/sutra-lariat.svg\" alt=\"Sutra lariat\" data-wb-media-key=\"m13\"></div><span data-wb-text-id=\"t21\">Sutra lariat</span></button></div></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864399ba0da{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864399ba0da[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864399ba0da[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864399ba0da *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864399ba0da{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864399ba0da img{max-width:100%}\n.wb-site .wbi-7864399ba0da :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864399ba0da .mt{margin-top:28px}\n.wb-site .wbi-7864399ba0da .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864399ba0da .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864399ba0da .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-7864399ba0da .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-7864399ba0da .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864399ba0da .chips{display:flex;flex-wrap:wrap;gap:8px}\n.wb-site .wbi-7864399ba0da .chip{min-height:42px;padding:0 18px;border:1px solid var(--line);background:transparent;color:inherit;font:14px var(--fb);cursor:pointer;border-radius:40px}\n.wb-site .wbi-7864399ba0da .chip:hover{border-color:var(--gold)}\n.wb-site .wbi-7864399ba0da .chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}\n.wb-site .wbi-7864399ba0da .gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));grid-auto-rows:240px;gap:12px;grid-auto-flow:dense}\n.wb-site .wbi-7864399ba0da .gal button{border:0;padding:0;cursor:zoom-in;background:none;position:relative;overflow:hidden;color:#fff;text-align:left}\n.wb-site .wbi-7864399ba0da .gal .w2{grid-row:span 2}\n.wb-site .wbi-7864399ba0da .gal .ph{aspect-ratio:auto;height:100%}\n.wb-site .wbi-7864399ba0da .gal span{position:absolute;left:0;right:0;bottom:0;padding:30px 14px 12px;background:linear-gradient(transparent,rgba(0,0,0,.6));font-size:14px;opacity:0;transition:opacity .4s}\n.wb-site .wbi-7864399ba0da .gal button:hover span, .wb-site .wbi-7864399ba0da .gal button:focus-visible span{opacity:1}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864399ba0da *, .wb-site .wbi-7864399ba0da *::before, .wb-site .wbi-7864399ba0da *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864399ba0da{color-scheme:light}\n.wb-site .wbi-7864399ba0da .chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}",
     "scope": "wbi-7864399ba0da",
     "texts": [
      {
       "id": "t0",
       "label": "Button",
       "value": "All"
      },
      {
       "id": "t1",
       "label": "Button",
       "value": "Jewellery Photography"
      },
      {
       "id": "t2",
       "label": "Button",
       "value": "Behind the Scenes"
      },
      {
       "id": "t3",
       "label": "Button",
       "value": "Workshop"
      },
      {
       "id": "t4",
       "label": "Button",
       "value": "Making Process"
      },
      {
       "id": "t5",
       "label": "Button",
       "value": "Product Styling"
      },
      {
       "id": "t6",
       "label": "Button",
       "value": "Fashion Shoots"
      },
      {
       "id": "t7",
       "label": "Button",
       "value": "Exhibitions"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Lumière on ivory linen"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "The bench, mid-week"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Varnam choker on velvet"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "Early profile sketches"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Graduate showcase stand"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "CAD review before casting"
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "Pearl Tide, editorial"
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Monsoon hoops"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "Forging Hand & Hammer links"
      },
      {
       "id": "t17",
       "label": "Text",
       "value": "Ember pendant"
      },
      {
       "id": "t18",
       "label": "Text",
       "value": "Necklace length studies"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "Pop-up at a design week"
      },
      {
       "id": "t20",
       "label": "Text",
       "value": "Kintsugi stack"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Sutra lariat"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/lumiere-on-ivory-linen.svg",
       "alt": "Lumière on ivory linen"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/the-bench-mid-week.svg",
       "alt": "The bench, mid-week"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/varnam-choker-on-velvet.svg",
       "alt": "Varnam choker on velvet"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/early-profile-sketches.svg",
       "alt": "Early profile sketches"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/graduate-showcase-stand.svg",
       "alt": "Graduate showcase stand"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/cad-review-before-casting.svg",
       "alt": "CAD review before casting"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/pearl-tide-editorial.svg",
       "alt": "Pearl Tide, editorial"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/monsoon-hoops.svg",
       "alt": "Monsoon hoops"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/forging-hand-hammer-links.svg",
       "alt": "Forging Hand & Hammer links"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/ember-pendant.svg",
       "alt": "Ember pendant"
      },
      {
       "key": "m10",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/necklace-length-studies.svg",
       "alt": "Necklace length studies"
      },
      {
       "key": "m11",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/pop-up-at-a-design-week.svg",
       "alt": "Pop-up at a design week"
      },
      {
       "key": "m12",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/kintsugi-stack.svg",
       "alt": "Kintsugi stack"
      },
      {
       "key": "m13",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/gallery/sutra-lariat.svg",
       "alt": "Sutra lariat"
      }
     ]
    }
   }
  ],
  "custom": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Commission a piece of your own",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt phd\"><div class=\"wrap split\"><div><p class=\"kick\" data-wb-text-id=\"t0\">Custom jewellery</p><h1 data-wb-text-id=\"t1\">Commission a piece of your own</h1><p class=\"lead\" data-wb-text-id=\"t2\">Tell us about the piece you imagine. We will reply within two working days with ideas, a timeline and an estimate.</p></div><div class=\"ph r169\"><img src=\"{{JEWEL_ASSETS}}/images/pages/custom-sketch.svg\" alt=\"\" data-wb-media-key=\"m0\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864391beac6{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864391beac6[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864391beac6[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864391beac6 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864391beac6{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864391beac6 h1{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864391beac6 h1{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864391beac6 h1{font-size:clamp(40px,6cqw,78px)}\n.wb-site .wbi-7864391beac6 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864391beac6 img{max-width:100%}\n.wb-site .wbi-7864391beac6 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864391beac6 .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-7864391beac6 .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-7864391beac6 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864391beac6 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864391beac6 .alt{background:var(--alt)}\n.wb-site .wbi-7864391beac6 .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-7864391beac6 .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}\n.wb-site .wbi-7864391beac6 .r169{aspect-ratio:16/10}\n.wb-site .wbi-7864391beac6 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864391beac6 .split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,6cqw,96px);align-items:center}\n@container wb-site (max-width:760px){.wb-site .wbi-7864391beac6 .split{grid-template-columns:minmax(0,1fr)}}\n.wb-site .wbi-7864391beac6 .phd .wrap{align-items:end}\n.wb-site .wbi-7864391beac6 .phd h1{margin-bottom:.3em}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864391beac6 *, .wb-site .wbi-7864391beac6 *::before, .wb-site .wbi-7864391beac6 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864391beac6{color-scheme:light}",
     "scope": "wbi-7864391beac6",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Custom jewellery"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Commission a piece of your own"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Tell us about the piece you imagine. We will reply within two working days with ideas, a timeline and an estimate."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/pages/custom-sketch.svg"
      }
     ]
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "How a commission works",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap split\" style=\"align-items:start\"><div><h2 data-wb-text-id=\"t0\">How a commission works</h2><div class=\"steps\" style=\"grid-template-columns:minmax(0,1fr)\"><div><h3 data-wb-text-id=\"t1\">Share your idea</h3><p data-wb-text-id=\"t2\">Tell us the occasion, the feeling and any references — a photo, a sketch, a family piece.</p></div><div><h3 data-wb-text-id=\"t3\">See sketches</h3><p data-wb-text-id=\"t4\">We send two or three directions as hand-drawn sketches, with an estimate.</p></div><div><h3 data-wb-text-id=\"t5\">Approve the model</h3><p data-wb-text-id=\"t6\">Your chosen design is modelled in CAD and printed so you can try it on.</p></div><div><h3 data-wb-text-id=\"t7\">We make it</h3><p data-wb-text-id=\"t8\">Cast, set and finished at our bench — usually four to eight weeks.</p></div></div><p class=\"mute mt\" data-wb-text-id=\"t9\">Prefer to talk? <a href=\"https://wa.me/919800000000\" target=\"_blank\" rel=\"noopener noreferrer\" data-wb-text-id=\"t10\">WhatsApp +91 98000 00000</a></p></div>\n<div class=\"cform\"><h3 data-wb-text-id=\"t11\">Your enquiry</h3><form data-wb-imported-form=\"\" data-wb-form-index=\"0\">\n<div class=\"g2f\"><div class=\"f \"><label for=\"f_name\" data-wb-text-id=\"t12\">Your name <span class=\"req\">*</span></label><input type=\"text\" id=\"f_name\" name=\"name\" required=\"\" value=\"\"></div><div class=\"f \"><label for=\"f_email\" data-wb-text-id=\"t13\">Email address <span class=\"req\">*</span></label><input type=\"email\" id=\"f_email\" name=\"email\" required=\"\" value=\"\"></div></div>\n<div class=\"g2f\"><div class=\"f \"><label for=\"f_phone\" data-wb-text-id=\"t14\">Phone number</label><input type=\"tel\" id=\"f_phone\" name=\"phone\" value=\"\"><small class=\"hint\" data-wb-text-id=\"t15\">Include country code, e.g. +91</small></div><div class=\"f \"><label for=\"f_cat\" data-wb-text-id=\"t16\">Jewellery category <span class=\"req\">*</span></label><select id=\"f_cat\" name=\"cat\" required=\"\"><option value=\"\" selected=\"\" data-wb-text-id=\"t17\">Choose a category</option><option value=\"Rings\" data-wb-text-id=\"t18\">Rings</option><option value=\"Necklaces\" data-wb-text-id=\"t19\">Necklaces</option><option value=\"Earrings\" data-wb-text-id=\"t20\">Earrings</option><option value=\"Bracelets\" data-wb-text-id=\"t21\">Bracelets</option><option value=\"Bangles\" data-wb-text-id=\"t22\">Bangles</option><option value=\"Pendants\" data-wb-text-id=\"t23\">Pendants</option><option value=\"Bridal Jewellery\" data-wb-text-id=\"t24\">Bridal Jewellery</option><option value=\"Gemstone Jewellery\" data-wb-text-id=\"t25\">Gemstone Jewellery</option><option value=\"Pearl Jewellery\" data-wb-text-id=\"t26\">Pearl Jewellery</option><option value=\"Handmade Jewellery\" data-wb-text-id=\"t27\">Handmade Jewellery</option><option value=\"Contemporary Jewellery\" data-wb-text-id=\"t28\">Contemporary Jewellery</option><option value=\"Traditional Jewellery\" data-wb-text-id=\"t29\">Traditional Jewellery</option></select></div></div>\n<fieldset class=\"f\"><legend data-wb-text-id=\"t30\">Design preferences</legend><div class=\"chips\"><label class=\"chk\" data-wb-text-id=\"t31\"><input type=\"checkbox\" name=\"prefs\" value=\"Minimal\"> Minimal</label><label class=\"chk\" data-wb-text-id=\"t32\"><input type=\"checkbox\" name=\"prefs\" value=\"Statement\"> Statement</label><label class=\"chk\" data-wb-text-id=\"t33\"><input type=\"checkbox\" name=\"prefs\" value=\"Vintage\"> Vintage</label><label class=\"chk\" data-wb-text-id=\"t34\"><input type=\"checkbox\" name=\"prefs\" value=\"Temple\"> Temple</label><label class=\"chk\" data-wb-text-id=\"t35\"><input type=\"checkbox\" name=\"prefs\" value=\"Contemporary\"> Contemporary</label><label class=\"chk\" data-wb-text-id=\"t36\"><input type=\"checkbox\" name=\"prefs\" value=\"Floral\"> Floral</label><label class=\"chk\" data-wb-text-id=\"t37\"><input type=\"checkbox\" name=\"prefs\" value=\"Geometric\"> Geometric</label><label class=\"chk\" data-wb-text-id=\"t38\"><input type=\"checkbox\" name=\"prefs\" value=\"Everyday\"> Everyday</label></div></fieldset>\n<div class=\"g2f\"><div class=\"f \"><label for=\"f_metal\" data-wb-text-id=\"t39\">Preferred metal</label><select id=\"f_metal\" name=\"metal\"><option value=\"No preference\" data-wb-text-id=\"t40\">No preference</option><option value=\"Yellow gold\" data-wb-text-id=\"t41\">Yellow gold</option><option value=\"Rose gold\" data-wb-text-id=\"t42\">Rose gold</option><option value=\"White gold\" data-wb-text-id=\"t43\">White gold</option><option value=\"Platinum\" data-wb-text-id=\"t44\">Platinum</option><option value=\"Sterling silver\" data-wb-text-id=\"t45\">Sterling silver</option><option value=\"Oxidised silver\" data-wb-text-id=\"t46\">Oxidised silver</option></select></div><div class=\"f \"><label for=\"f_gem\" data-wb-text-id=\"t47\">Gemstone preferences</label><input type=\"text\" id=\"f_gem\" name=\"gem\" placeholder=\"e.g. emerald, lab-grown diamond\" value=\"\"></div></div>\n<div class=\"f \"><label for=\"f_budget\" data-wb-text-id=\"t48\">Budget range <span class=\"req\">*</span></label><select id=\"f_budget\" name=\"budget\" required=\"\"><option value=\"\" selected=\"\" data-wb-text-id=\"t49\">Select a range</option><option value=\"Under ₹25,000\" data-wb-text-id=\"t50\">Under ₹25,000</option><option value=\"₹25,000 – ₹50,000\" data-wb-text-id=\"t51\">₹25,000 – ₹50,000</option><option value=\"₹50,000 – ₹1,00,000\" data-wb-text-id=\"t52\">₹50,000 – ₹1,00,000</option><option value=\"₹1,00,000 – ₹2,50,000\" data-wb-text-id=\"t53\">₹1,00,000 – ₹2,50,000</option><option value=\"Above ₹2,50,000\" data-wb-text-id=\"t54\">Above ₹2,50,000</option></select></div>\n<div class=\"f \"><label for=\"f_desc\" data-wb-text-id=\"t55\">Describe your design <span class=\"req\">*</span></label><textarea id=\"f_desc\" name=\"desc\" required=\"\" placeholder=\"The occasion, the feeling you want, sizes, any dates\" rows=\"5\"></textarea></div>\n<div class=\"f\"><label for=\"f_like\" data-wb-text-id=\"t56\">Inspired by one of our designs?</label><input type=\"text\" id=\"f_like\" name=\"like\" data-wb-prefill=\"like\" placeholder=\"Design name (optional)\"><small class=\"hint\" data-wb-text-id=\"t57\">Have sketches, screenshots or photos? Send them on WhatsApp after you submit — they help a lot.</small></div>\n<button class=\"btn\" type=\"submit\" data-wb-text-id=\"t58\">Submit enquiry</button><input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864397b356e{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864397b356e[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864397b356e[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864397b356e *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864397b356e{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864397b356e h2, .wb-site .wbi-7864397b356e h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864397b356e h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864397b356e h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864397b356e h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-7864397b356e p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864397b356e a{color:inherit}\n.wb-site .wbi-7864397b356e :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864397b356e .mute{color:var(--mute)}\n.wb-site .wbi-7864397b356e .mt{margin-top:28px}\n.wb-site .wbi-7864397b356e .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864397b356e .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864397b356e .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 24px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 14.5px/1 var(--fb);letter-spacing:.02em;text-decoration:none;cursor:pointer;border-radius:0;transition:background .3s,color .3s,border-color .3s;white-space:nowrap}\n.wb-site .wbi-7864397b356e .btn:hover{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-7864397b356e .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864397b356e .split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,6cqw,96px);align-items:center}\n@container wb-site (max-width:760px){.wb-site .wbi-7864397b356e .split{grid-template-columns:minmax(0,1fr)}}\n.wb-site .wbi-7864397b356e .steps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 36px;margin-top:30px}\n.wb-site .wbi-7864397b356e .steps h3{margin-bottom:6px}\n.wb-site .wbi-7864397b356e .steps p{font-size:15.5px;color:var(--mute);margin:0}\n@container wb-site (max-width:500px){.wb-site .wbi-7864397b356e .steps{grid-template-columns:minmax(0,1fr)}}\n.wb-site .wbi-7864397b356e .chips{display:flex;flex-wrap:wrap;gap:8px}\n.wb-site .wbi-7864397b356e .chk{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:40px;cursor:pointer;font-size:14.5px}\n.wb-site .wbi-7864397b356e .cform{background:var(--card);border:1px solid var(--line);padding:clamp(20px,3cqw,40px)}\n.wb-site .wbi-7864397b356e .f{display:grid;gap:6px;margin-bottom:18px}\n.wb-site .wbi-7864397b356e .f label, .wb-site .wbi-7864397b356e .f legend{font-size:14.5px;font-weight:500}\n.wb-site .wbi-7864397b356e fieldset.f{border:0;padding:0;margin:0 0 18px}\n.wb-site .wbi-7864397b356e fieldset.f legend{margin-bottom:8px}\n.wb-site .wbi-7864397b356e input, .wb-site .wbi-7864397b356e select, .wb-site .wbi-7864397b356e textarea{font:16px/1.4 var(--fb);color:var(--ink);background:var(--card);border:1px solid color-mix(in srgb,var(--brown) 35%,transparent);border-radius:2px;padding:11px 13px;min-height:46px;width:100%}\n.wb-site .wbi-7864397b356e textarea{resize:vertical}\n.wb-site .wbi-7864397b356e input:focus, .wb-site .wbi-7864397b356e select:focus, .wb-site .wbi-7864397b356e textarea:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px color-mix(in srgb,var(--gold) 24%,transparent)}\n.wb-site .wbi-7864397b356e input[type=checkbox]{width:18px;height:18px;min-height:0;padding:0;accent-color:var(--gold);flex:none}\n.wb-site .wbi-7864397b356e .hint{color:var(--mute);font-size:13.5px}\n.wb-site .wbi-7864397b356e .req{color:var(--gi)}\n.wb-site .wbi-7864397b356e .g2f{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 18px}\n@container wb-site (max-width:600px){.wb-site .wbi-7864397b356e .g2f{grid-template-columns:minmax(0,1fr)}}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864397b356e *, .wb-site .wbi-7864397b356e *::before, .wb-site .wbi-7864397b356e *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864397b356e{color-scheme:light}",
     "scope": "wbi-7864397b356e",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "How a commission works"
      },
      {
       "id": "t1",
       "label": "Subheading",
       "value": "Share your idea"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Tell us the occasion, the feeling and any references — a photo, a sketch, a family piece."
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "See sketches"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "We send two or three directions as hand-drawn sketches, with an estimate."
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Approve the model"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Your chosen design is modelled in CAD and printed so you can try it on."
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "We make it"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Cast, set and finished at our bench — usually four to eight weeks."
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "Prefer to talk?"
      },
      {
       "id": "t10",
       "label": "Link",
       "value": "WhatsApp +91 98000 00000"
      },
      {
       "id": "t11",
       "label": "Subheading",
       "value": "Your enquiry"
      },
      {
       "id": "t12",
       "label": "Label",
       "value": "Your name"
      },
      {
       "id": "t13",
       "label": "Label",
       "value": "Email address"
      },
      {
       "id": "t14",
       "label": "Label",
       "value": "Phone number"
      },
      {
       "id": "t15",
       "label": "Small text",
       "value": "Include country code, e.g. +91"
      },
      {
       "id": "t16",
       "label": "Label",
       "value": "Jewellery category"
      },
      {
       "id": "t17",
       "label": "Option",
       "value": "Choose a category"
      },
      {
       "id": "t18",
       "label": "Option",
       "value": "Rings"
      },
      {
       "id": "t19",
       "label": "Option",
       "value": "Necklaces"
      },
      {
       "id": "t20",
       "label": "Option",
       "value": "Earrings"
      },
      {
       "id": "t21",
       "label": "Option",
       "value": "Bracelets"
      },
      {
       "id": "t22",
       "label": "Option",
       "value": "Bangles"
      },
      {
       "id": "t23",
       "label": "Option",
       "value": "Pendants"
      },
      {
       "id": "t24",
       "label": "Option",
       "value": "Bridal Jewellery"
      },
      {
       "id": "t25",
       "label": "Option",
       "value": "Gemstone Jewellery"
      },
      {
       "id": "t26",
       "label": "Option",
       "value": "Pearl Jewellery"
      },
      {
       "id": "t27",
       "label": "Option",
       "value": "Handmade Jewellery"
      },
      {
       "id": "t28",
       "label": "Option",
       "value": "Contemporary Jewellery"
      },
      {
       "id": "t29",
       "label": "Option",
       "value": "Traditional Jewellery"
      },
      {
       "id": "t30",
       "label": "Text",
       "value": "Design preferences"
      },
      {
       "id": "t31",
       "label": "Label",
       "value": "Minimal"
      },
      {
       "id": "t32",
       "label": "Label",
       "value": "Statement"
      },
      {
       "id": "t33",
       "label": "Label",
       "value": "Vintage"
      },
      {
       "id": "t34",
       "label": "Label",
       "value": "Temple"
      },
      {
       "id": "t35",
       "label": "Label",
       "value": "Contemporary"
      },
      {
       "id": "t36",
       "label": "Label",
       "value": "Floral"
      },
      {
       "id": "t37",
       "label": "Label",
       "value": "Geometric"
      },
      {
       "id": "t38",
       "label": "Label",
       "value": "Everyday"
      },
      {
       "id": "t39",
       "label": "Label",
       "value": "Preferred metal"
      },
      {
       "id": "t40",
       "label": "Option",
       "value": "No preference"
      },
      {
       "id": "t41",
       "label": "Option",
       "value": "Yellow gold"
      },
      {
       "id": "t42",
       "label": "Option",
       "value": "Rose gold"
      },
      {
       "id": "t43",
       "label": "Option",
       "value": "White gold"
      },
      {
       "id": "t44",
       "label": "Option",
       "value": "Platinum"
      },
      {
       "id": "t45",
       "label": "Option",
       "value": "Sterling silver"
      },
      {
       "id": "t46",
       "label": "Option",
       "value": "Oxidised silver"
      },
      {
       "id": "t47",
       "label": "Label",
       "value": "Gemstone preferences"
      },
      {
       "id": "t48",
       "label": "Label",
       "value": "Budget range"
      },
      {
       "id": "t49",
       "label": "Option",
       "value": "Select a range"
      },
      {
       "id": "t50",
       "label": "Option",
       "value": "Under ₹25,000"
      },
      {
       "id": "t51",
       "label": "Option",
       "value": "₹25,000 – ₹50,000"
      },
      {
       "id": "t52",
       "label": "Option",
       "value": "₹50,000 – ₹1,00,000"
      },
      {
       "id": "t53",
       "label": "Option",
       "value": "₹1,00,000 – ₹2,50,000"
      },
      {
       "id": "t54",
       "label": "Option",
       "value": "Above ₹2,50,000"
      },
      {
       "id": "t55",
       "label": "Label",
       "value": "Describe your design"
      },
      {
       "id": "t56",
       "label": "Label",
       "value": "Inspired by one of our designs?"
      },
      {
       "id": "t57",
       "label": "Small text",
       "value": "Have sketches, screenshots or photos? Send them on WhatsApp after you submit — they help a lot."
      },
      {
       "id": "t58",
       "label": "Button",
       "value": "Submit enquiry"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "contact": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Visit, call or write",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt phd\"><div class=\"wrap\"><div><p class=\"kick\" data-wb-text-id=\"t0\">Contact</p><h1 data-wb-text-id=\"t1\">Visit, call or write</h1><p class=\"lead\" data-wb-text-id=\"t2\">We reply to every message within two working days. Studio visits are by appointment.</p></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439722a13{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439722a13[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439722a13[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439722a13 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439722a13{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439722a13 h1{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-786439722a13 h1{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-786439722a13 h1{font-size:clamp(40px,6cqw,78px)}\n.wb-site .wbi-786439722a13 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-786439722a13 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439722a13 .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-786439722a13 .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-786439722a13 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-786439722a13 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-786439722a13 .alt{background:var(--alt)}\n.wb-site .wbi-786439722a13 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-786439722a13 .phd .wrap{align-items:end}\n.wb-site .wbi-786439722a13 .phd h1{margin-bottom:.3em}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439722a13 *, .wb-site .wbi-786439722a13 *::before, .wb-site .wbi-786439722a13 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439722a13{color-scheme:light}",
     "scope": "wbi-786439722a13",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Contact"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Visit, call or write"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "We reply to every message within two working days. Studio visits are by appointment."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Send a message",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap split\" style=\"align-items:start\"><div><ul class=\"info\"><li><span data-wb-text-id=\"t0\">Email</span><span><a href=\"mailto:studio@aurelle.example\" data-wb-text-id=\"t1\">studio@aurelle.example</a></span></li><li><span data-wb-text-id=\"t2\">Phone</span><span><a href=\"tel:+919800000000\" data-wb-text-id=\"t3\">+91 98000 00000</a></span></li><li><span data-wb-text-id=\"t4\">WhatsApp</span><span><a href=\"https://wa.me/919800000000\" target=\"_blank\" rel=\"noopener noreferrer\" data-wb-text-id=\"t5\">Message us · +919800000000</a></span></li><li><span data-wb-text-id=\"t6\">Studio</span><span data-wb-text-id=\"t7\">Studio 4, 12th Main, Indiranagar, Bengaluru 560038</span></li><li><span data-wb-text-id=\"t8\">Hours</span><span data-wb-text-id=\"t9\">Tue–Sat, 11 am – 7 pm · by appointment</span></li></ul>\n<div class=\"map\"><img src=\"{{JEWEL_ASSETS}}/images/pages/map.svg\" alt=\"Map of the studio area\" data-wb-media-key=\"m0\"></div><a class=\"lnk\" href=\"https://www.google.com/maps/search/?api=1&amp;query=Indiranagar+Bengaluru\" target=\"_blank\" rel=\"noopener noreferrer\" data-wb-text-id=\"t10\">Open in Google Maps ↗</a><div class=\"soc mt\"><a href=\"https://www.instagram.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Instagram\"><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"></rect><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><circle cx=\"17.5\" cy=\"6.5\" r=\".6\" fill=\"currentColor\"></circle></svg></a><a href=\"https://www.pinterest.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Pinterest\"><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M10.5 20l2-8.5M10 14.5c.5 1 1.4 1.5 2.5 1.5 2.2 0 3.5-2 3.5-4.2C16 9.3 14.2 7.5 12 7.5S8 9.2 8 11.5c0 .9.3 1.6.8 2\"></path></svg></a><a href=\"https://www.linkedin.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"LinkedIn\"><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"></rect><path d=\"M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6s2.2.9 2.2 2.6V16\"></path></svg></a></div></div><div class=\"cform\"><h3 data-wb-text-id=\"t11\">Send a message</h3><form data-wb-imported-form=\"\" data-wb-form-index=\"0\"><div class=\"f \"><label for=\"f_name\" data-wb-text-id=\"t12\">Your name <span class=\"req\">*</span></label><input type=\"text\" id=\"f_name\" name=\"name\" required=\"\" value=\"\"></div><div class=\"f \"><label for=\"f_email\" data-wb-text-id=\"t13\">Email address <span class=\"req\">*</span></label><input type=\"email\" id=\"f_email\" name=\"email\" required=\"\" value=\"\"></div><div class=\"f \"><label for=\"f_msg\" data-wb-text-id=\"t14\">Message <span class=\"req\">*</span></label><textarea id=\"f_msg\" name=\"msg\" required=\"\" rows=\"4\"></textarea></div><button class=\"btn\" type=\"submit\" data-wb-text-id=\"t15\">Send message</button><input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439cb89a3{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439cb89a3[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439cb89a3[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439cb89a3 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439cb89a3{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439cb89a3 h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-786439cb89a3 h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-786439cb89a3 a{color:inherit}\n.wb-site .wbi-786439cb89a3 img{max-width:100%}\n.wb-site .wbi-786439cb89a3 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439cb89a3 .mt{margin-top:28px}\n.wb-site .wbi-786439cb89a3 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-786439cb89a3 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-786439cb89a3 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 24px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 14.5px/1 var(--fb);letter-spacing:.02em;text-decoration:none;cursor:pointer;border-radius:0;transition:background .3s,color .3s,border-color .3s;white-space:nowrap}\n.wb-site .wbi-786439cb89a3 .btn:hover{background:var(--gold);border-color:var(--gold);color:#1b1815}\n.wb-site .wbi-786439cb89a3 .lnk{display:inline-block;text-decoration:none;font-weight:500;border-bottom:1px solid var(--gold);padding-bottom:3px;margin-top:10px;transition:color .3s,letter-spacing .4s}\n.wb-site .wbi-786439cb89a3 .lnk:hover{color:var(--gi);letter-spacing:.02em}\n.wb-site .wbi-786439cb89a3 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-786439cb89a3 .soc{display:flex;gap:4px;flex-wrap:wrap}\n.wb-site .wbi-786439cb89a3 .soc a{display:grid!important;place-items:center;width:44px;height:44px;border:1px solid var(--line);border-radius:50%;padding:0!important}\n.wb-site .wbi-786439cb89a3 .split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(32px,6cqw,96px);align-items:center}\n@container wb-site (max-width:760px){.wb-site .wbi-786439cb89a3 .split{grid-template-columns:minmax(0,1fr)}}\n.wb-site .wbi-786439cb89a3 .cform{background:var(--card);border:1px solid var(--line);padding:clamp(20px,3cqw,40px)}\n.wb-site .wbi-786439cb89a3 .info{list-style:none;padding:0;margin:0 0 24px}\n.wb-site .wbi-786439cb89a3 .info li{display:grid;grid-template-columns:110px minmax(0,1fr);gap:14px;padding:14px 0;border-bottom:1px solid var(--line)}\n.wb-site .wbi-786439cb89a3 .info li>span:first-child{color:var(--mute);font-size:14.5px}\n.wb-site .wbi-786439cb89a3 .map{position:relative;aspect-ratio:16/10;background:var(--alt2);overflow:hidden;margin-bottom:12px}\n.wb-site .wbi-786439cb89a3 .f{display:grid;gap:6px;margin-bottom:18px}\n.wb-site .wbi-786439cb89a3 .f label{font-size:14.5px;font-weight:500}\n.wb-site .wbi-786439cb89a3 input, .wb-site .wbi-786439cb89a3 textarea{font:16px/1.4 var(--fb);color:var(--ink);background:var(--card);border:1px solid color-mix(in srgb,var(--brown) 35%,transparent);border-radius:2px;padding:11px 13px;min-height:46px;width:100%}\n.wb-site .wbi-786439cb89a3 textarea{resize:vertical}\n.wb-site .wbi-786439cb89a3 input:focus, .wb-site .wbi-786439cb89a3 textarea:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px color-mix(in srgb,var(--gold) 24%,transparent)}\n.wb-site .wbi-786439cb89a3 .req{color:var(--gi)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439cb89a3 *, .wb-site .wbi-786439cb89a3 *::before, .wb-site .wbi-786439cb89a3 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439cb89a3{color-scheme:light}",
     "scope": "wbi-786439cb89a3",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Email"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "studio@aurelle.example"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Phone"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "+91 98000 00000"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "WhatsApp"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Message us · +919800000000"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Studio"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Studio 4, 12th Main, Indiranagar, Bengaluru 560038"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Hours"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Tue–Sat, 11 am – 7 pm · by appointment"
      },
      {
       "id": "t10",
       "label": "Link",
       "value": "Open in Google Maps ↗"
      },
      {
       "id": "t11",
       "label": "Subheading",
       "value": "Send a message"
      },
      {
       "id": "t12",
       "label": "Label",
       "value": "Your name"
      },
      {
       "id": "t13",
       "label": "Label",
       "value": "Email address"
      },
      {
       "id": "t14",
       "label": "Label",
       "value": "Message"
      },
      {
       "id": "t15",
       "label": "Button",
       "value": "Send message"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{JEWEL_ASSETS}}/images/pages/map.svg",
       "alt": "Map of the studio area"
      }
     ]
    }
   }
  ],
  "shop": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Pieces ready to wear",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt phd\"><div class=\"wrap\"><div><p class=\"kick\" data-wb-text-id=\"t0\">Shop</p><h1 data-wb-text-id=\"t1\">Pieces ready to wear</h1><p class=\"lead\" data-wb-text-id=\"t2\">Made in small batches. Most pieces can be made to your size — just ask.</p></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439e761af{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439e761af[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439e761af[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439e761af *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439e761af{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439e761af h1{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-786439e761af h1{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-786439e761af h1{font-size:clamp(40px,6cqw,78px)}\n.wb-site .wbi-786439e761af p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-786439e761af :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439e761af .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-786439e761af .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-786439e761af .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-786439e761af .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-786439e761af .alt{background:var(--alt)}\n.wb-site .wbi-786439e761af .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-786439e761af .phd .wrap{align-items:end}\n.wb-site .wbi-786439e761af .phd h1{margin-bottom:.3em}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439e761af *, .wb-site .wbi-786439e761af *::before, .wb-site .wbi-786439e761af *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439e761af{color-scheme:light}",
     "scope": "wbi-786439e761af",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Shop"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Pieces ready to wear"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Made in small batches. Most pieces can be made to your size — just ask."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Lumière Solitaire Ring",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap\"><div class=\"chips\" role=\"group\" aria-label=\"Filter by category\" data-wb-products-chips=\"\" data-wb-products-for=\"store\" style=\"margin-bottom:18px\"><button class=\"chip\" type=\"button\" aria-pressed=\"true\" data-wb-text-id=\"t0\">All</button></div><div class=\"tools\"><input type=\"search\" placeholder=\"Search rings, pearls, emerald…\" aria-label=\"Search the shop\" data-wb-products-search=\"\" data-wb-products-for=\"store\"><select aria-label=\"Sort\" data-wb-products-sort=\"\" data-wb-products-for=\"store\"><option value=\"feat\" data-wb-text-id=\"t1\">Featured</option><option value=\"lo\" data-wb-text-id=\"t2\">Price: low to high</option><option value=\"hi\" data-wb-text-id=\"t3\">Price: high to low</option></select></div><div class=\"grid\" data-wb-products=\"store\" data-wb-products-group=\"*\"><div class=\"prc\" data-wb-product-card=\"\"><a class=\"pc\" href=\"/shop\" data-wb-product-link=\"\"><div class=\"ph\" data-wb-product-image=\"\"></div><span class=\"cat\" data-wb-product-category=\"\" data-wb-text-id=\"t4\">Rings</span><h3 data-wb-product-name=\"\" data-wb-text-id=\"t5\">Lumière Solitaire Ring</h3><p class=\"price\" data-wb-product-price=\"\" data-wb-text-id=\"t6\">₹48,500</p></a></div></div><p class=\"mute\" data-wb-products-empty=\"\" hidden=\"\" data-wb-text-id=\"t7\">No pieces match your search.</p></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-78643957ce41{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-78643957ce41[data-theme=light]{color-scheme:light}\n.wb-site .wbi-78643957ce41[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-78643957ce41 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-78643957ce41{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-78643957ce41 h3{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-78643957ce41 h3{font-size:23px;line-height:1.2}\n.wb-site .wbi-78643957ce41 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-78643957ce41 a{color:inherit}\n.wb-site .wbi-78643957ce41 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-78643957ce41 .mute{color:var(--mute)}\n.wb-site .wbi-78643957ce41 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-78643957ce41 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-78643957ce41 .ph{position:relative;overflow:hidden;background:var(--alt2);aspect-ratio:4/5;display:block}\n.wb-site .wbi-78643957ce41 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-78643957ce41 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,var(--min,260px)),1fr));gap:clamp(18px,2.4cqw,34px)}\n.wb-site .wbi-78643957ce41 .cat{font-size:13.5px;color:var(--mute);display:block;margin:14px 0 4px}\n.wb-site .wbi-78643957ce41 .pc{text-decoration:none;display:block}\n.wb-site .wbi-78643957ce41 .pc h3{margin:0 0 6px}\n.wb-site .wbi-78643957ce41 .pc .ph::after{content:'';position:absolute;inset:20px;border:1px solid rgba(255,255,255,0);transition:border-color .8s,inset .8s;pointer-events:none}\n.wb-site .wbi-78643957ce41 a:hover .ph::after{border-color:rgba(255,255,255,.8);inset:12px}\n.wb-site .wbi-78643957ce41 .chips{display:flex;flex-wrap:wrap;gap:8px}\n.wb-site .wbi-78643957ce41 .chip{min-height:42px;padding:0 18px;border:1px solid var(--line);background:transparent;color:inherit;font:14px var(--fb);cursor:pointer;border-radius:40px}\n.wb-site .wbi-78643957ce41 .chip:hover{border-color:var(--gold)}\n.wb-site .wbi-78643957ce41 .chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}\n.wb-site .wbi-78643957ce41 input, .wb-site .wbi-78643957ce41 select{font:16px/1.4 var(--fb);color:var(--ink);background:var(--card);border:1px solid color-mix(in srgb,var(--brown) 35%,transparent);border-radius:2px;padding:11px 13px;min-height:46px;width:100%}\n.wb-site .wbi-78643957ce41 input:focus, .wb-site .wbi-78643957ce41 select:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px color-mix(in srgb,var(--gold) 24%,transparent)}\n.wb-site .wbi-78643957ce41 .prc{position:relative}\n.wb-site .wbi-78643957ce41 .price{font-size:16px;font-weight:500;white-space:nowrap}\n.wb-site .wbi-78643957ce41 .tools{display:grid;grid-template-columns:minmax(0,2fr) repeat(3,minmax(0,1fr));gap:12px;margin-bottom:16px}\n@container wb-site (max-width:760px){.wb-site .wbi-78643957ce41 .tools{grid-template-columns:repeat(2,minmax(0,1fr))}\n.wb-site .wbi-78643957ce41 .tools>:first-child{grid-column:1/-1}}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-78643957ce41 *, .wb-site .wbi-78643957ce41 *::before, .wb-site .wbi-78643957ce41 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-78643957ce41{color-scheme:light}\n.wb-site .wbi-78643957ce41 .chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}",
     "scope": "wbi-78643957ce41",
     "texts": [
      {
       "id": "t0",
       "label": "Button",
       "value": "All"
      },
      {
       "id": "t1",
       "label": "Option",
       "value": "Featured"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "Price: low to high"
      },
      {
       "id": "t3",
       "label": "Option",
       "value": "Price: high to low"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Rings"
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Lumière Solitaire Ring"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "₹48,500"
      },
      {
       "id": "t7",
       "label": "Paragraph",
       "value": "No pieces match your search."
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "privacy-policy": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Privacy policy",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt phd\"><div class=\"wrap\"><div><p class=\"kick\" data-wb-text-id=\"t0\">Legal</p><h1 data-wb-text-id=\"t1\">Privacy policy</h1><p class=\"lead\" data-wb-text-id=\"t2\">Template wording — have it reviewed for your business before launch.</p></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439b6c829{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439b6c829[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439b6c829[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439b6c829 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439b6c829{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439b6c829 h1{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-786439b6c829 h1{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-786439b6c829 h1{font-size:clamp(40px,6cqw,78px)}\n.wb-site .wbi-786439b6c829 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-786439b6c829 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439b6c829 .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-786439b6c829 .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-786439b6c829 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-786439b6c829 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-786439b6c829 .alt{background:var(--alt)}\n.wb-site .wbi-786439b6c829 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-786439b6c829 .phd .wrap{align-items:end}\n.wb-site .wbi-786439b6c829 .phd h1{margin-bottom:.3em}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439b6c829 *, .wb-site .wbi-786439b6c829 *::before, .wb-site .wbi-786439b6c829 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439b6c829{color-scheme:light}",
     "scope": "wbi-786439b6c829",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Legal"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Privacy policy"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Template wording — have it reviewed for your business before launch."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "What we collect",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap narrow legal\"><p data-wb-text-id=\"t0\">Aurelle Atelier (“we”) respects your privacy. This policy explains what we collect through this website and why.</p><h2 data-wb-text-id=\"t1\">What we collect</h2><ul><li data-wb-text-id=\"t2\">Details you send in enquiry, contact and order forms: name, email, phone, address, design preferences and reference images.</li><li data-wb-text-id=\"t3\">Newsletter email address, if you subscribe.</li><li data-wb-text-id=\"t4\">Basic technical data needed to run the website.</li></ul><h2 data-wb-text-id=\"t5\">How we use it</h2><ul><li data-wb-text-id=\"t6\">To reply to enquiries, prepare designs and estimates, and fulfil orders.</li><li data-wb-text-id=\"t7\">To send newsletters you asked for — you can unsubscribe at any time.</li></ul><h2 data-wb-text-id=\"t8\">Your rights</h2><p data-wb-text-id=\"t9\">You can ask to see, correct or delete your data by writing to studio@aurelle.example. In India this policy should follow the Digital Personal Data Protection Act, 2023 and its rules.</p><h2 data-wb-text-id=\"t10\">Contact</h2><p data-wb-text-id=\"t11\">Studio 4, 12th Main, Indiranagar, Bengaluru 560038 · studio@aurelle.example · +91 98000 00000</p></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-78643903eb8c{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-78643903eb8c[data-theme=light]{color-scheme:light}\n.wb-site .wbi-78643903eb8c[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-78643903eb8c *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-78643903eb8c{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-78643903eb8c h2{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-78643903eb8c h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-78643903eb8c h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-78643903eb8c p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-78643903eb8c :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-78643903eb8c .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-78643903eb8c .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-78643903eb8c .narrow{max-width:760px;margin:0 auto}\n.wb-site .wbi-78643903eb8c .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-78643903eb8c .legal h2{font-size:30px;margin-top:36px}\n.wb-site .wbi-78643903eb8c .legal li{margin-bottom:8px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-78643903eb8c *, .wb-site .wbi-78643903eb8c *::before, .wb-site .wbi-78643903eb8c *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-78643903eb8c{color-scheme:light}",
     "scope": "wbi-78643903eb8c",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Aurelle Atelier (“we”) respects your privacy. This policy explains what we collect through this website and why."
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "What we collect"
      },
      {
       "id": "t2",
       "label": "List item",
       "value": "Details you send in enquiry, contact and order forms: name, email, phone, address, design preferences and reference images."
      },
      {
       "id": "t3",
       "label": "List item",
       "value": "Newsletter email address, if you subscribe."
      },
      {
       "id": "t4",
       "label": "List item",
       "value": "Basic technical data needed to run the website."
      },
      {
       "id": "t5",
       "label": "Heading",
       "value": "How we use it"
      },
      {
       "id": "t6",
       "label": "List item",
       "value": "To reply to enquiries, prepare designs and estimates, and fulfil orders."
      },
      {
       "id": "t7",
       "label": "List item",
       "value": "To send newsletters you asked for — you can unsubscribe at any time."
      },
      {
       "id": "t8",
       "label": "Heading",
       "value": "Your rights"
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "You can ask to see, correct or delete your data by writing to studio@aurelle.example. In India this policy should follow the Digital Personal Data Protection Act, 2023 and its rules."
      },
      {
       "id": "t10",
       "label": "Heading",
       "value": "Contact"
      },
      {
       "id": "t11",
       "label": "Paragraph",
       "value": "Studio 4, 12th Main, Indiranagar, Bengaluru 560038 · studio@aurelle.example · +91 98000 00000"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "terms-of-service": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Terms & conditions",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band alt phd\"><div class=\"wrap\"><div><p class=\"kick\" data-wb-text-id=\"t0\">Legal</p><h1 data-wb-text-id=\"t1\">Terms &amp; conditions</h1><p class=\"lead\" data-wb-text-id=\"t2\">Template wording — have it reviewed for your business before launch.</p></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-786439daf388{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-786439daf388[data-theme=light]{color-scheme:light}\n.wb-site .wbi-786439daf388[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-786439daf388 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-786439daf388{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-786439daf388 h1{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-786439daf388 h1{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-786439daf388 h1{font-size:clamp(40px,6cqw,78px)}\n.wb-site .wbi-786439daf388 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-786439daf388 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-786439daf388 .lead{font-size:18.5px;color:var(--mute)}\n.wb-site .wbi-786439daf388 .kick{font-family:var(--fh);font-style:italic;font-size:20px;color:var(--gi);margin-bottom:.5em}\n.wb-site .wbi-786439daf388 .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-786439daf388 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-786439daf388 .alt{background:var(--alt)}\n.wb-site .wbi-786439daf388 .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-786439daf388 .phd .wrap{align-items:end}\n.wb-site .wbi-786439daf388 .phd h1{margin-bottom:.3em}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-786439daf388 *, .wb-site .wbi-786439daf388 *::before, .wb-site .wbi-786439daf388 *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-786439daf388{color-scheme:light}",
     "scope": "wbi-786439daf388",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Legal"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Terms & conditions"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Template wording — have it reviewed for your business before launch."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Designs and images",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap narrow legal\"><h2 data-wb-text-id=\"t0\">Designs and images</h2><p data-wb-text-id=\"t1\">All designs, sketches and photographs on this website belong to Aurelle Atelier and may not be copied or reproduced without permission.</p><h2 data-wb-text-id=\"t2\">Custom commissions</h2><p data-wb-text-id=\"t3\">Estimates are shared after the first consultation. Work starts after written approval of the design and the agreed advance. Custom pieces are made to order and are not returnable unless faulty.</p><h2 data-wb-text-id=\"t4\">Orders, shipping and returns</h2><ul><li data-wb-text-id=\"t5\">Prices are in Indian rupees and include applicable taxes unless stated.</li><li data-wb-text-id=\"t6\">Ready pieces ship in 3–5 working days; made-to-order pieces in 3–4 weeks.</li><li data-wb-text-id=\"t7\">Unworn ready pieces may be returned within 7 days of delivery in original packaging. Customised and engraved pieces cannot be returned.</li><li data-wb-text-id=\"t8\">Seller details and a grievance contact must be shown here under India’s Consumer Protection (E-Commerce) Rules, 2020.</li></ul><h2 data-wb-text-id=\"t9\">Contact</h2><p data-wb-text-id=\"t10\">studio@aurelle.example · +91 98000 00000</p></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap\");\n.wb-site .wbi-7864397f0def{color-scheme:light dark;--gold:#b8955a;--ivory:#faf6ee;--cream:#f3ead9;--beige:#e6d8c1;--char:#1f1c1a;--brown:#7a5c43;--fh:'Cormorant Garamond',Georgia,serif;--fb:'Jost',system-ui,sans-serif;--bg:light-dark(var(--ivory),#161412);--ink:light-dark(var(--char),#f1ebe0);--mute:light-dark(color-mix(in srgb,var(--brown) 82%,var(--char)),#bfb3a3);--gi:light-dark(color-mix(in srgb,var(--gold) 66%,var(--char)),var(--gold));--alt:light-dark(var(--cream),#1d1a17);--alt2:light-dark(var(--beige),#27231f);--card:light-dark(#fffdf9,#1c1916);--line:light-dark(color-mix(in srgb,var(--brown) 24%,transparent),rgba(241,235,224,.15));--deep:light-dark(var(--char),#0c0b0a);--od:#f4eee3;--odm:#d6cab7}\n.wb-site .wbi-7864397f0def[data-theme=light]{color-scheme:light}\n.wb-site .wbi-7864397f0def[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-7864397f0def *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-7864397f0def{background:var(--bg);color:var(--ink);font:400 16.5px/1.65 var(--fb);-webkit-font-smoothing:antialiased}\n.wb-site .wbi-7864397f0def h2{font-family:var(--fh);font-weight:500;line-height:1.08;margin:0 0 .45em;text-wrap:balance}\n.wb-site .wbi-7864397f0def h2{font-weight:400;letter-spacing:-.01em}\n.wb-site .wbi-7864397f0def h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-7864397f0def p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-7864397f0def :focus-visible{outline:2px solid var(--gold);outline-offset:3px}\n.wb-site .wbi-7864397f0def .band{padding:clamp(56px,8cqw,120px) max(5cqw,18px)}\n.wb-site .wbi-7864397f0def .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-7864397f0def .narrow{max-width:760px;margin:0 auto}\n.wb-site .wbi-7864397f0def .home:not(.scrolled):not(.menu-open) .hd{background:transparent;color:#f4eee3;border-color:rgba(255,255,255,.12)}\n.wb-site .wbi-7864397f0def .legal h2{font-size:30px;margin-top:36px}\n.wb-site .wbi-7864397f0def .legal li{margin-bottom:8px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-7864397f0def *, .wb-site .wbi-7864397f0def *::before, .wb-site .wbi-7864397f0def *::after{animation:none!important;transition:none!important;scroll-x-x-behavior:auto!important}}\n.wb-site .wbi-7864397f0def{color-scheme:light}",
     "scope": "wbi-7864397f0def",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Designs and images"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "All designs, sketches and photographs on this website belong to Aurelle Atelier and may not be copied or reproduced without permission."
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Custom commissions"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Estimates are shared after the first consultation. Work starts after written approval of the design and the agreed advance. Custom pieces are made to order and are not returnable unless faulty."
      },
      {
       "id": "t4",
       "label": "Heading",
       "value": "Orders, shipping and returns"
      },
      {
       "id": "t5",
       "label": "List item",
       "value": "Prices are in Indian rupees and include applicable taxes unless stated."
      },
      {
       "id": "t6",
       "label": "List item",
       "value": "Ready pieces ship in 3–5 working days; made-to-order pieces in 3–4 weeks."
      },
      {
       "id": "t7",
       "label": "List item",
       "value": "Unworn ready pieces may be returned within 7 days of delivery in original packaging. Customised and engraved pieces cannot be returned."
      },
      {
       "id": "t8",
       "label": "List item",
       "value": "Seller details and a grievance contact must be shown here under India’s Consumer Protection (E-Commerce) Rules, 2020."
      },
      {
       "id": "t9",
       "label": "Heading",
       "value": "Contact"
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "studio@aurelle.example · +91 98000 00000"
      }
     ],
     "mediaSlots": []
    }
   }
  ]
 }
};

export const JEWEL_DESIGN = JSON.parse(JSON.stringify(DESIGN).replaceAll("{{JEWEL_ASSETS}}", ASSETS)) as { header: TemplateHeader; footer: TemplateFooter; blocks: Blocks };
