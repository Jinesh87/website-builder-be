/**
 * Material Depot design blocks, made by the website builder's HTML import from the Cochin Material Depot design
 * (cochin-material-depot-html.zip). Generated data: change it in the editor and re-export rather than by hand.
 * Product grids are filled from the live shop (site-kit/shop-design-hooks).
 */
import { env } from "../../../config/env.js";
import type { TemplateFooter, TemplateHeader, TemplateSection } from "../../../modules/websites/types/template.types.js";

const ASSETS = `${env.FRONTEND_URL}/template-assets/material-depot`;

/** Public URL of one of the design's pictures (frontend public/template-assets/material-depot). */
export const depotAsset = (file: string) => `${ASSETS}/${file}`;

type Blocks = Record<string, TemplateSection[]>;

/** Imported design blocks; {{CMD_ASSETS}} marks where each picture lives. */
const DESIGN = {
 "header": {
  "design": "logo-left",
  "siteName": "Cochin Material Depot",
  "logo": {
   "url": "{{CMD_ASSETS}}/images/logo/logo.svg",
   "alt": "Cochin Material Depot"
  },
  "menu": [
   {
    "label": "Home",
    "href": "/"
   },
   {
    "label": "About Us",
    "href": "/about"
   },
   {
    "label": "Products",
    "href": "/products"
   },
   {
    "label": "Product Categories",
    "href": "/categories"
   },
   {
    "label": "PVC Products & Boxes",
    "href": "/pvc-products"
   },
   {
    "label": "Interior Materials",
    "href": "/interior-materials"
   },
   {
    "label": "Plywood & Boards",
    "href": "/plywood-boards"
   },
   {
    "label": "Laminates & Decorative Panels",
    "href": "/laminates-panels"
   },
   {
    "label": "Hardware & Fittings",
    "href": "/hardware-fittings"
   },
   {
    "label": "Construction Accessories",
    "href": "/construction-accessories"
   },
   {
    "label": "Adhesives & Sealants",
    "href": "/adhesives-sealants"
   },
   {
    "label": "Ceiling & Partition Materials",
    "href": "/ceiling-partition"
   },
   {
    "label": "Electrical Accessories",
    "href": "/electrical-accessories"
   },
   {
    "label": "Other Building Materials",
    "href": "/other-materials"
   },
   {
    "label": "Wholesale & Bulk Orders",
    "href": "/bulk-enquiry"
   },
   {
    "label": "Industries We Serve",
    "href": "/industries"
   },
   {
    "label": "Request a Quote",
    "href": "/request-quote"
   },
   {
    "label": "Contact Us",
    "href": "/contact"
   }
  ],
  "sticky": true,
  "hidden": false,
  "imported": {
   "title": "Site header",
   "html": "<a class=\"skip-link\" href=\"#main\" data-wb-text-id=\"t0\">Skip to content</a>\n<div class=\"top-bar\">\n  <ul class=\"wrap\">\n    <li><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z\"></path></svg><a href=\"tel:+919847000000\"><span class=\"\" data-wb-text-id=\"t1\">+91 98470 00000</span></a></li>\n    <li><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 20l1.3-4A8.500 8.500 0 1 1 8.500 19z\"></path><path d=\"M9 8.500c0 4 2.500 6.500 6.500 6.500l.8-1.800-2.200-1.200-1 .9c-1-.5-1.700-1.200-2.200-2.200l.9-1-1.200-2.200z\"></path></svg><a href=\"https://wa.me/919847000000\"><span class=\"\" data-wb-text-id=\"t2\">+91 98470 00000</span></a></li>\n    <li><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"1\"></rect><path d=\"m3 7 9 6 9-6\"></path></svg><a href=\"mailto:sales@example.com\"><span class=\"\" data-wb-text-id=\"t3\">sales@example.com</span></a></li>\n    <li><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z\"></path><circle cx=\"12\" cy=\"10\" r=\"2.500\"></circle></svg><span class=\"\" data-wb-text-id=\"t4\">Kochi, Kerala</span></li>\n    <li><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7v5l3 2\"></path></svg><span class=\"\" data-wb-text-id=\"t5\">Mon to Sat, 9 am to 7 pm</span></li>\n  </ul>\n</div>\n<header class=\"site-header\">\n  <div class=\"wrap header-main\">\n    <a class=\"logo\" href=\"/\"><img src=\"{{CMD_ASSETS}}/images/logo/logo.svg\" alt=\"Cochin Material Depot\" width=\"344\" height=\"64\" data-wb-media-key=\"m0\"></a>\n    <form class=\"search\" role=\"search\" data-wb-search-to=\"/products\">\n      <label class=\"visually-hidden\" for=\"site-search\" data-wb-text-id=\"t6\">Search materials</label>\n      <input id=\"site-search\" name=\"q\" type=\"search\" placeholder=\"Search plywood, PVC boxes, panels\" autocomplete=\"off\">\n      <button type=\"submit\" aria-label=\"Search\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg></button>\n      \n    </form>\n    <a class=\"header-icon header-whatsapp\" href=\"https://wa.me/919847000000?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20building%20materials.\" target=\"_blank\" rel=\"noopener noreferrer\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 20l1.3-4A8.500 8.500 0 1 1 8.500 19z\"></path><path d=\"M9 8.500c0 4 2.500 6.500 6.500 6.500l.8-1.800-2.200-1.200-1 .9c-1-.5-1.700-1.200-2.200-2.200l.9-1-1.200-2.200z\"></path></svg><span class=\"header-label\" data-wb-text-id=\"t7\">WhatsApp</span></a>\n    <a class=\"header-icon\" href=\"/account\" aria-label=\"My account\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"></circle><path d=\"M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6\"></path></svg><span class=\"header-label\" data-wb-text-id=\"t8\">Account</span></a><a class=\"header-icon\" href=\"/quote-basket\" aria-label=\"Quote basket\" data-wb-quote-link=\"\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9h18l-2 11H5zM8 9l3-6M16 9l-3-6M9 13v3M15 13v3\"></path></svg><span class=\"header-label\" data-wb-text-id=\"t9\">Quote basket</span><span class=\"count\" data-wb-quote-count=\"\" data-wb-quote-add-label=\"Add to quote\" data-wb-text-id=\"t10\">0</span></a><a class=\"header-icon\" href=\"/account?panel=cart\" aria-label=\"Bag\" data-wb-cart-summary=\"\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 8h12l-1 12H7z\"></path><path d=\"M9 8a3 3 0 0 1 6 0\"></path></svg><span class=\"header-label\" data-wb-text-id=\"t11\">Bag</span><span class=\"count\" data-wb-cart-summary-count=\"\" data-wb-text-id=\"t12\">0</span></a>\n    <a class=\"btn\" href=\"/request-quote\" data-wb-text-id=\"t13\">Request a Quote</a>\n    <button class=\"menu-toggle\" type=\"button\" aria-label=\"Open menu\" data-wb-nav-toggle=\"\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 6h18M3 12h18M3 18h18\"></path></svg></button>\n  </div>\n  <nav class=\"main-nav\" aria-label=\"Main\" data-wb-nav=\"\" data-wb-nav-open-class=\"is-open\">\n    <ul class=\"wrap\">\n        <li><a href=\"/\" data-wb-text-id=\"t14\">Home</a></li>\n        <li><a href=\"/about\" data-wb-text-id=\"t15\">About Us</a></li>\n        <li><a href=\"/products\" data-wb-text-id=\"t16\">Products</a></li>\n        <li><a href=\"/categories\" data-wb-text-id=\"t17\">Product Categories</a>\n          <ul class=\"sub-menu\">\n            <li><a href=\"/pvc-products\" data-wb-text-id=\"t18\">PVC Products &amp; Boxes</a></li>\n            <li><a href=\"/interior-materials\" data-wb-text-id=\"t19\">Interior Materials</a></li>\n            <li><a href=\"/plywood-boards\" data-wb-text-id=\"t20\">Plywood &amp; Boards</a></li>\n            <li><a href=\"/laminates-panels\" data-wb-text-id=\"t21\">Laminates &amp; Decorative Panels</a></li>\n            <li><a href=\"/hardware-fittings\" data-wb-text-id=\"t22\">Hardware &amp; Fittings</a></li>\n            <li><a href=\"/construction-accessories\" data-wb-text-id=\"t23\">Construction Accessories</a></li>\n            <li><a href=\"/adhesives-sealants\" data-wb-text-id=\"t24\">Adhesives &amp; Sealants</a></li>\n            <li><a href=\"/ceiling-partition\" data-wb-text-id=\"t25\">Ceiling &amp; Partition Materials</a></li>\n            <li><a href=\"/electrical-accessories\" data-wb-text-id=\"t26\">Electrical Accessories</a></li>\n            <li><a href=\"/other-materials\" data-wb-text-id=\"t27\">Other Building Materials</a></li>\n          </ul>\n        </li>\n        <li><a href=\"/bulk-enquiry\" data-wb-text-id=\"t28\">Wholesale &amp; Bulk Orders</a></li>\n        <li><a href=\"/industries\" data-wb-text-id=\"t29\">Industries We Serve</a></li>\n        <li><a href=\"/request-quote\" data-wb-text-id=\"t30\">Request a Quote</a></li>\n        <li><a href=\"/contact\" data-wb-text-id=\"t31\">Contact Us</a></li>\n    </ul>\n  </nav>\n<div class=\"toast\" role=\"status\" data-wb-quote-toast=\"\" hidden=\"\"><span data-wb-text-id=\"t32\">Added to your quote basket</span><a href=\"/quote-basket\" data-wb-text-id=\"t33\">View basket</a></div></header>",
   "css": ".wb-site .wbi-3275a15acc75{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a15acc75 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a15acc75{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a15acc75 a{color: inherit;}\n.wb-site .wbi-3275a15acc75 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a15acc75 ul{list-style: none; margin: 0; padding: 0;}\n.wb-site .wbi-3275a15acc75 button, .wb-site .wbi-3275a15acc75 input{font: inherit; color: inherit;}\n.wb-site .wbi-3275a15acc75 [hidden]{display: none !important;}\n.wb-site .wbi-3275a15acc75 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a15acc75 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a15acc75 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a15acc75 .visually-hidden{position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%);}\n.wb-site .wbi-3275a15acc75 .skip-link{position: absolute; left: 12px; top: -60px; z-index: 99; background: var(--yellow); padding: 12px 18px;}\n.wb-site .wbi-3275a15acc75 .skip-link:focus{top: 8px;}\n.wb-site .wbi-3275a15acc75 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a15acc75 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a15acc75 .top-bar{background: var(--navy-deep); color: #dbe2f0; font-size: 14px;}\n.wb-site .wbi-3275a15acc75 .top-bar ul{display: flex; flex-wrap: wrap; gap: 4px 26px; padding-block: 8px;}\n.wb-site .wbi-3275a15acc75 .top-bar li{display: flex; align-items: center; gap: 7px;}\n.wb-site .wbi-3275a15acc75 .top-bar li:last-child{margin-left: auto;}\n.wb-site .wbi-3275a15acc75 .top-bar a{text-decoration: none;}\n.wb-site .wbi-3275a15acc75 .top-bar .icon{width: 17px; height: 17px; color: var(--yellow);}\n.wb-site .wbi-3275a15acc75 .site-header{position: sticky; top: 0; z-index: 30; background: #fff; box-shadow: 0 2px 10px rgba(10, 27, 61, .09);}\n.wb-site .wbi-3275a15acc75 .header-main{display: flex; align-items: center; gap: clamp(12px, 2.4cqw, 34px); padding-block: 14px;}\n.wb-site .wbi-3275a15acc75 .logo{flex: none;}\n.wb-site .wbi-3275a15acc75 .logo img{width: 232px;}\n.wb-site .wbi-3275a15acc75 .search{position: relative; flex: 1;}\n.wb-site .wbi-3275a15acc75 .search input{width: 100%; min-height: 48px; padding: 10px 52px 10px 16px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; font-size: 16px;}\n.wb-site .wbi-3275a15acc75 .search button{position: absolute; right: 0; top: 0; width: 48px; height: 48px; display: grid; place-items: center; border: 0; border-radius: 0 var(--radius) var(--radius) 0; background: var(--navy); color: #fff; cursor: pointer;}\n.wb-site .wbi-3275a15acc75 .header-icon{position: relative; flex: none; display: flex; align-items: center; gap: 8px; min-height: 48px; padding-inline: 4px; font-size: 15px; font-weight: 650; text-decoration: none;}\n.wb-site .wbi-3275a15acc75 .header-icon .icon{width: 27px; height: 27px;}\n.wb-site .wbi-3275a15acc75 .count{display: inline-grid; place-items: center; min-width: 24px; height: 24px; padding-inline: 6px; border-radius: 12px; background: var(--yellow); color: var(--navy-deep); font-size: 14px; font-weight: 750;}\n.wb-site .wbi-3275a15acc75 .main-nav{background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a15acc75 .main-nav > ul{display: flex; gap: clamp(4px, 1cqw, 14px);}\n.wb-site .wbi-3275a15acc75 .main-nav li{position: relative;}\n.wb-site .wbi-3275a15acc75 .main-nav a{display: block; padding: 13px 10px 10px; border-bottom: 3px solid transparent; font-size: 15px; font-weight: 600; text-decoration: none; white-space: nowrap;}\n.wb-site .wbi-3275a15acc75 .main-nav > ul > li:first-child > a{margin-left: -10px;}\n.wb-site .wbi-3275a15acc75 .main-nav a:hover{border-color: #5874ac;}\n.wb-site .wbi-3275a15acc75 .main-nav a[aria-current]{border-color: var(--yellow);}\n.wb-site .wbi-3275a15acc75 .sub-menu{position: absolute; left: 0; top: 100%; width: 520px; display: none; grid-template-columns: 1fr 1fr; padding: 12px; background: #fff; color: var(--ink); box-shadow: 0 18px 44px rgba(10, 27, 61, .28); border-radius: 0 0 var(--radius) var(--radius);}\n.wb-site .wbi-3275a15acc75 .sub-menu a{padding: 10px 12px; border: 0; white-space: normal; border-radius: 3px;}\n.wb-site .wbi-3275a15acc75 .sub-menu a:hover{background: var(--light);}\n.wb-site .wbi-3275a15acc75 li:hover > .sub-menu, .wb-site .wbi-3275a15acc75 li:focus-within > .sub-menu{display: grid;}\n.wb-site .wbi-3275a15acc75 .menu-toggle{display: none; width: 46px; height: 46px; place-items: center; border: 0; background: none; cursor: pointer;}\n.wb-site .wbi-3275a15acc75 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a15acc75 label{display: block; margin-bottom: 6px; font-size: 15px; font-weight: 620;}\n.wb-site .wbi-3275a15acc75 .toast{position: fixed; left: 50%; bottom: 30px; z-index: 60; transform: translateX(-50%); display: flex; align-items: center; gap: 16px; width: max-content; max-width: calc(100cqw - 32px); padding: 10px 18px; border-radius: var(--radius); background: var(--navy-deep); color: #fff; box-shadow: 0 12px 40px rgba(0, 0, 0, .4);}\n.wb-site .wbi-3275a15acc75 .toast a{color: var(--yellow);}\n.wb-site .wbi-3275a15acc75 .toast a{padding-block: 10px; font-weight: 650;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a15acc75 .menu-toggle{display: grid;}\n.wb-site .wbi-3275a15acc75 .header-main .btn{display: none;}\n.wb-site .wbi-3275a15acc75 .main-nav{display: none; position: absolute; inset: 100% 0 auto; max-height: calc(100vh - 80px); overflow: auto;}\n.wb-site .wbi-3275a15acc75 .main-nav.is-open{display: block;}\n.wb-site .wbi-3275a15acc75 .main-nav > ul{display: block; padding-block: 8px 18px;}\n.wb-site .wbi-3275a15acc75 .main-nav a, .wb-site .wbi-3275a15acc75 .main-nav > ul > li:first-child > a{margin: 0; padding: 14px 0; border: 0; border-top: 1px solid #2c4780; font-size: 18px;}\n.wb-site .wbi-3275a15acc75 .main-nav a[aria-current]{color: var(--yellow);}\n.wb-site .wbi-3275a15acc75 .sub-menu, .wb-site .wbi-3275a15acc75 li:hover > .sub-menu, .wb-site .wbi-3275a15acc75 li:focus-within > .sub-menu{display: none;}\n.wb-site .wbi-3275a15acc75 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a15acc75 .top-bar ul{flex-wrap: nowrap; justify-content: space-between; gap: 12px; font-size: 13px;}\n.wb-site .wbi-3275a15acc75 .top-bar li{white-space: nowrap;}\n.wb-site .wbi-3275a15acc75 .top-bar li:nth-child(n+3){display: none;}\n.wb-site .wbi-3275a15acc75 .header-main{flex-wrap: wrap; gap: 8px; padding-block: 9px;}\n.wb-site .wbi-3275a15acc75 .logo{margin-right: auto;}\n.wb-site .wbi-3275a15acc75 .logo img{width: 184px;}\n.wb-site .wbi-3275a15acc75 .search{order: 5; flex: 1 0 100%;}\n.wb-site .wbi-3275a15acc75 .header-icon .header-label, .wb-site .wbi-3275a15acc75 .header-whatsapp{display: none;}\n.wb-site .wbi-3275a15acc75 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a15acc75 .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a15acc75 .toast{bottom: 76px;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a15acc75 *, .wb-site .wbi-3275a15acc75 *::before, .wb-site .wbi-3275a15acc75 *::after{animation: none !important; transition: none !important;}}\n@media print{.wb-site .wbi-3275a15acc75 .top-bar, .wb-site .wbi-3275a15acc75 .site-header{display: none !important;}}\n.wb-site .wbi-3275a15acc75{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}\n@container wb-site (min-width:761px) and (max-width:1280px){.wb-site .wbi-3275a15acc75 .header-icon .header-label{display:none}.wb-site .wbi-3275a15acc75 .header-main .search{min-width:220px}}\n@container wb-site (max-width:480px){.wb-site .wbi-3275a15acc75 .header-main{gap:4px!important}\n.wb-site .wbi-3275a15acc75 .header-main .logo img{width:128px!important;height:auto!important}}",
   "scope": "wbi-3275a15acc75",
   "texts": [
    {
     "id": "t0",
     "label": "Link",
     "value": "Skip to content"
    },
    {
     "id": "t1",
     "label": "Text",
     "value": "+91 98470 00000"
    },
    {
     "id": "t2",
     "label": "Text",
     "value": "+91 98470 00000"
    },
    {
     "id": "t3",
     "label": "Text",
     "value": "sales@example.com"
    },
    {
     "id": "t4",
     "label": "Text",
     "value": "Kochi, Kerala"
    },
    {
     "id": "t5",
     "label": "Text",
     "value": "Mon to Sat, 9 am to 7 pm"
    },
    {
     "id": "t6",
     "label": "Label",
     "value": "Search materials"
    },
    {
     "id": "t7",
     "label": "Text",
     "value": "WhatsApp"
    },
    {
     "id": "t8",
     "label": "Text",
     "value": "Account"
    },
    {
     "id": "t9",
     "label": "Text",
     "value": "Quote basket"
    },
    {
     "id": "t10",
     "label": "Text",
     "value": "0"
    },
    {
     "id": "t11",
     "label": "Text",
     "value": "Bag"
    },
    {
     "id": "t12",
     "label": "Text",
     "value": "0"
    },
    {
     "id": "t13",
     "label": "Link",
     "value": "Request a Quote"
    },
    {
     "id": "t14",
     "label": "Link",
     "value": "Home"
    },
    {
     "id": "t15",
     "label": "Link",
     "value": "About Us"
    },
    {
     "id": "t16",
     "label": "Link",
     "value": "Products"
    },
    {
     "id": "t17",
     "label": "Link",
     "value": "Product Categories"
    },
    {
     "id": "t18",
     "label": "Link",
     "value": "PVC Products & Boxes"
    },
    {
     "id": "t19",
     "label": "Link",
     "value": "Interior Materials"
    },
    {
     "id": "t20",
     "label": "Link",
     "value": "Plywood & Boards"
    },
    {
     "id": "t21",
     "label": "Link",
     "value": "Laminates & Decorative Panels"
    },
    {
     "id": "t22",
     "label": "Link",
     "value": "Hardware & Fittings"
    },
    {
     "id": "t23",
     "label": "Link",
     "value": "Construction Accessories"
    },
    {
     "id": "t24",
     "label": "Link",
     "value": "Adhesives & Sealants"
    },
    {
     "id": "t25",
     "label": "Link",
     "value": "Ceiling & Partition Materials"
    },
    {
     "id": "t26",
     "label": "Link",
     "value": "Electrical Accessories"
    },
    {
     "id": "t27",
     "label": "Link",
     "value": "Other Building Materials"
    },
    {
     "id": "t28",
     "label": "Link",
     "value": "Wholesale & Bulk Orders"
    },
    {
     "id": "t29",
     "label": "Link",
     "value": "Industries We Serve"
    },
    {
     "id": "t30",
     "label": "Link",
     "value": "Request a Quote"
    },
    {
     "id": "t31",
     "label": "Link",
     "value": "Contact Us"
    },
    {
     "id": "t32",
     "label": "Text",
     "value": "Added to your quote basket"
    },
    {
     "id": "t33",
     "label": "Link",
     "value": "View basket"
    }
   ],
   "mediaSlots": [
    {
     "key": "m0",
     "kind": "image",
     "url": "{{CMD_ASSETS}}/images/logo/logo.svg",
     "alt": "Cochin Material Depot"
    }
   ]
  }
 },
 "footer": {
  "design": "simple",
  "siteName": "Cochin Material Depot",
  "columns": [],
  "social": [],
  "copyright": "© 2026 Cochin Material Depot",
  "hidden": false,
  "imported": {
   "title": "Site footer",
   "html": "<footer class=\"site-footer\">\n  <div class=\"wrap\">\n    <div class=\"footer-grid\">\n      <div>\n        <img class=\"footer-logo\" src=\"{{CMD_ASSETS}}/images/logo/logo-tagline-white.svg\" alt=\"Cochin Material Depot. Building Better. Supplying Smarter.\" width=\"344\" height=\"98\" data-wb-media-key=\"m0\">\n        <p style=\"margin-block: 18px 20px\" data-wb-text-id=\"t0\">Construction and interior materials, sourced by enquiry for projects, dealers and homes.</p>\n        <a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t1\">Send a bulk enquiry</a>\n      </div>\n      <div>\n        <h3 data-wb-text-id=\"t2\">Quick links</h3>\n        <ul>\n          <li><a href=\"/about\" data-wb-text-id=\"t3\">About Us</a></li>\n          <li><a href=\"/products\" data-wb-text-id=\"t4\">Products</a></li>\n          <li><a href=\"/industries\" data-wb-text-id=\"t5\">Industries We Serve</a></li>\n          <li><a href=\"/quote-basket\" data-wb-quote-link=\"\" data-wb-text-id=\"t6\">Quote basket</a></li><li><a href=\"/account?panel=cart\" data-wb-cart-link=\"\" data-wb-text-id=\"t7\">Bag</a></li>\n          <li><a href=\"/account?panel=orders\" data-wb-text-id=\"t8\">My orders</a></li>\n          <li><a href=\"/contact\" data-wb-text-id=\"t9\">Contact Us</a></li>\n        </ul>\n      </div>\n      <div>\n        <h3 data-wb-text-id=\"t10\">Product categories</h3>\n        <ul>\n          <li><a href=\"/pvc-products\" data-wb-text-id=\"t11\">PVC Products &amp; Boxes</a></li>\n          <li><a href=\"/interior-materials\" data-wb-text-id=\"t12\">Interior Materials</a></li>\n          <li><a href=\"/plywood-boards\" data-wb-text-id=\"t13\">Plywood &amp; Boards</a></li>\n          <li><a href=\"/laminates-panels\" data-wb-text-id=\"t14\">Laminates &amp; Decorative Panels</a></li>\n          <li><a href=\"/hardware-fittings\" data-wb-text-id=\"t15\">Hardware &amp; Fittings</a></li>\n          <li><a href=\"/construction-accessories\" data-wb-text-id=\"t16\">Construction Accessories</a></li>\n          <li><a href=\"/adhesives-sealants\" data-wb-text-id=\"t17\">Adhesives &amp; Sealants</a></li>\n          <li><a href=\"/ceiling-partition\" data-wb-text-id=\"t18\">Ceiling &amp; Partition Materials</a></li>\n          <li><a href=\"/electrical-accessories\" data-wb-text-id=\"t19\">Electrical Accessories</a></li>\n          <li><a href=\"/other-materials\" data-wb-text-id=\"t20\">Other Building Materials</a></li>\n        </ul>\n      </div>\n      <div>\n        <h3 data-wb-text-id=\"t21\">Contact</h3>\n        <ul class=\"footer-contact\">\n          <li><span class=\"\" data-wb-text-id=\"t22\">+91 98470 00000</span></li>\n          <li><span class=\"\" data-wb-text-id=\"t23\">+91 98470 00000</span></li>\n          <li><span class=\"\" data-wb-text-id=\"t24\">sales@example.com</span></li>\n          <li><span class=\"\" data-wb-text-id=\"t25\">Kochi, Kerala</span></li>\n        </ul>\n        <div class=\"map-slot\"><span data-wb-text-id=\"t26\">Google Maps embed goes here</span></div>\n      </div>\n    </div>\n    <div class=\"footer-end\">\n      <span data-wb-text-id=\"t27\">© Cochin Material Depot</span>\n      <a href=\"#\" data-wb-text-id=\"t28\">Facebook</a><a href=\"#\" data-wb-text-id=\"t29\">Instagram</a><a href=\"#\" data-wb-text-id=\"t30\">LinkedIn</a>\n      <a href=\"/privacy-policy\" data-wb-text-id=\"t31\">Privacy Policy</a><a href=\"/terms-of-service\" data-wb-text-id=\"t32\">Terms and Conditions</a><a href=\"/refund-policy\" data-wb-text-id=\"t33\">Refunds</a><a href=\"/shipping-policy\" data-wb-text-id=\"t34\">Shipping</a>\n    </div>\n  </div>\n</footer>\n<a class=\"float-whatsapp\" href=\"https://wa.me/919847000000?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20building%20materials.\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Enquire on WhatsApp\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 20l1.3-4A8.500 8.500 0 1 1 8.500 19z\"></path><path d=\"M9 8.500c0 4 2.500 6.500 6.500 6.500l.8-1.800-2.200-1.200-1 .9c-1-.5-1.700-1.200-2.200-2.200l.9-1-1.200-2.200z\"></path></svg></a>\n<div class=\"mobile-bar\">\n  <a href=\"tel:+919847000000\" data-wb-text-id=\"t35\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z\"></path></svg>Call</a>\n  <a href=\"https://wa.me/919847000000?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20building%20materials.\" target=\"_blank\" rel=\"noopener noreferrer\" data-wb-text-id=\"t36\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 20l1.3-4A8.500 8.500 0 1 1 8.500 19z\"></path><path d=\"M9 8.500c0 4 2.500 6.500 6.500 6.500l.8-1.800-2.200-1.200-1 .9c-1-.5-1.700-1.200-2.200-2.200l.9-1-1.200-2.200z\"></path></svg>WhatsApp</a>\n  <a href=\"/request-quote\" data-wb-text-id=\"t37\">Request a Quote</a>\n</div>",
   "css": ".wb-site .wbi-3275a16a5a5a{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a16a5a5a *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a16a5a5a{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a16a5a5a h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a16a5a5a h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a16a5a5a p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a16a5a5a a{color: inherit;}\n.wb-site .wbi-3275a16a5a5a img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a16a5a5a ul{list-style: none; margin: 0; padding: 0;}\n.wb-site .wbi-3275a16a5a5a :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a16a5a5a .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a16a5a5a .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a16a5a5a .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a16a5a5a .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a16a5a5a .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a16a5a5a .map-slot{display: grid; place-content: center; justify-items: center; gap: 8px; min-height: 230px; margin-top: 18px; padding: 20px; border: 1.5px dashed var(--field); border-radius: var(--radius); background: #fff; color: var(--muted); text-align: center;}\n.wb-site .wbi-3275a16a5a5a .site-footer{background: var(--navy-deep); color: #c9d3e6;}\n.wb-site .wbi-3275a16a5a5a .footer-grid{display: grid; grid-template-columns: 1.5fr 1fr 1.25fr 1.35fr; gap: 36px; padding-block: 58px 38px;}\n.wb-site .wbi-3275a16a5a5a .site-footer h3{margin-bottom: 10px; color: #fff; font-size: 16px;}\n.wb-site .wbi-3275a16a5a5a .site-footer li a{display: inline-block; padding-block: 5px; text-decoration: none;}\n.wb-site .wbi-3275a16a5a5a .site-footer li a:hover{color: #fff; text-decoration: underline; text-underline-offset: 4px;}\n.wb-site .wbi-3275a16a5a5a .site-footer .footer-logo{width: 240px;}\n.wb-site .wbi-3275a16a5a5a .site-footer .map-slot{min-height: 104px; margin-top: 14px; background: none; border-color: #5c6f99; color: #c9d3e6; font-size: 14px;}\n.wb-site .wbi-3275a16a5a5a .footer-contact li{padding-block: 5px;}\n.wb-site .wbi-3275a16a5a5a .footer-end{display: flex; flex-wrap: wrap; gap: 8px 24px; padding-block: 20px 24px; border-top: 1px solid #2a3d69; font-size: 14px;}\n.wb-site .wbi-3275a16a5a5a .footer-end span{margin-right: auto;}\n.wb-site .wbi-3275a16a5a5a .float-whatsapp{position: fixed; right: 20px; bottom: 20px; z-index: 25; display: grid; place-items: center; width: 58px; height: 58px; border-radius: 50%; background: #12794a; color: #fff; box-shadow: 0 8px 24px rgba(0, 0, 0, .3);}\n.wb-site .wbi-3275a16a5a5a .float-whatsapp .icon{width: 30px; height: 30px;}\n.wb-site .wbi-3275a16a5a5a .mobile-bar{display: none;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a16a5a5a .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a16a5a5a .footer-grid{grid-template-columns: 1fr 1fr;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a16a5a5a .site-footer{padding-bottom: 62px;}\n.wb-site .wbi-3275a16a5a5a .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a16a5a5a .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a16a5a5a .float-whatsapp{display: none;}\n.wb-site .wbi-3275a16a5a5a .mobile-bar{position: fixed; inset: auto 0 0; z-index: 35; display: grid; grid-template-columns: .75fr 1.2fr 1.45fr; background: #fff; box-shadow: 0 -4px 18px rgba(10, 27, 61, .2);}\n.wb-site .wbi-3275a16a5a5a .mobile-bar a{white-space: nowrap; display: flex; align-items: center; justify-content: center; gap: 7px; min-height: 60px; font-size: 15px; font-weight: 700; text-decoration: none;}\n.wb-site .wbi-3275a16a5a5a .mobile-bar a:last-child{background: var(--orange); color: var(--navy-deep);}}\n@container wb-site (max-width: 380px){.wb-site .wbi-3275a16a5a5a .mobile-bar a{font-size: 14px; gap: 5px;}\n.wb-site .wbi-3275a16a5a5a .mobile-bar .icon{width: 20px; height: 20px;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a16a5a5a .footer-grid{grid-template-columns: minmax(0, 1fr);}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a16a5a5a *, .wb-site .wbi-3275a16a5a5a *::before, .wb-site .wbi-3275a16a5a5a *::after{animation: none !important; transition: none !important;}}\n@media print{.wb-site .wbi-3275a16a5a5a .site-footer, .wb-site .wbi-3275a16a5a5a .float-whatsapp, .wb-site .wbi-3275a16a5a5a .mobile-bar{display: none !important;}}\n.wb-site .wbi-3275a16a5a5a{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
   "scope": "wbi-3275a16a5a5a",
   "texts": [
    {
     "id": "t0",
     "label": "Paragraph",
     "value": "Construction and interior materials, sourced by enquiry for projects, dealers and homes."
    },
    {
     "id": "t1",
     "label": "Link",
     "value": "Send a bulk enquiry"
    },
    {
     "id": "t2",
     "label": "Subheading",
     "value": "Quick links"
    },
    {
     "id": "t3",
     "label": "Link",
     "value": "About Us"
    },
    {
     "id": "t4",
     "label": "Link",
     "value": "Products"
    },
    {
     "id": "t5",
     "label": "Link",
     "value": "Industries We Serve"
    },
    {
     "id": "t6",
     "label": "Link",
     "value": "Quote basket"
    },
    {
     "id": "t7",
     "label": "Link",
     "value": "Bag"
    },
    {
     "id": "t8",
     "label": "Link",
     "value": "My orders"
    },
    {
     "id": "t9",
     "label": "Link",
     "value": "Contact Us"
    },
    {
     "id": "t10",
     "label": "Subheading",
     "value": "Product categories"
    },
    {
     "id": "t11",
     "label": "Link",
     "value": "PVC Products & Boxes"
    },
    {
     "id": "t12",
     "label": "Link",
     "value": "Interior Materials"
    },
    {
     "id": "t13",
     "label": "Link",
     "value": "Plywood & Boards"
    },
    {
     "id": "t14",
     "label": "Link",
     "value": "Laminates & Decorative Panels"
    },
    {
     "id": "t15",
     "label": "Link",
     "value": "Hardware & Fittings"
    },
    {
     "id": "t16",
     "label": "Link",
     "value": "Construction Accessories"
    },
    {
     "id": "t17",
     "label": "Link",
     "value": "Adhesives & Sealants"
    },
    {
     "id": "t18",
     "label": "Link",
     "value": "Ceiling & Partition Materials"
    },
    {
     "id": "t19",
     "label": "Link",
     "value": "Electrical Accessories"
    },
    {
     "id": "t20",
     "label": "Link",
     "value": "Other Building Materials"
    },
    {
     "id": "t21",
     "label": "Subheading",
     "value": "Contact"
    },
    {
     "id": "t22",
     "label": "Text",
     "value": "+91 98470 00000"
    },
    {
     "id": "t23",
     "label": "Text",
     "value": "+91 98470 00000"
    },
    {
     "id": "t24",
     "label": "Text",
     "value": "sales@example.com"
    },
    {
     "id": "t25",
     "label": "Text",
     "value": "Kochi, Kerala"
    },
    {
     "id": "t26",
     "label": "Text",
     "value": "Google Maps embed goes here"
    },
    {
     "id": "t27",
     "label": "Text",
     "value": "© Cochin Material Depot"
    },
    {
     "id": "t28",
     "label": "Link",
     "value": "Facebook"
    },
    {
     "id": "t29",
     "label": "Link",
     "value": "Instagram"
    },
    {
     "id": "t30",
     "label": "Link",
     "value": "LinkedIn"
    },
    {
     "id": "t31",
     "label": "Link",
     "value": "Privacy Policy"
    },
    {
     "id": "t32",
     "label": "Link",
     "value": "Terms and Conditions"
    },
    {
     "id": "t33",
     "label": "Link",
     "value": "Refunds"
    },
    {
     "id": "t34",
     "label": "Link",
     "value": "Shipping"
    },
    {
     "id": "t35",
     "label": "Link",
     "value": "Call"
    },
    {
     "id": "t36",
     "label": "Link",
     "value": "WhatsApp"
    },
    {
     "id": "t37",
     "label": "Link",
     "value": "Request a Quote"
    }
   ],
   "mediaSlots": [
    {
     "key": "m0",
     "kind": "image",
     "url": "{{CMD_ASSETS}}/images/logo/logo-tagline-white.svg",
     "alt": "Cochin Material Depot. Building Better. Supplying Smarter."
    }
   ]
  }
 },
 "blocks": {
  "home": [
   {
    "id": "518effb7-37bb-4a9a-b587-9e7b03189921",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Everything You Need to Build Better",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"hero\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/hero-materials-yard.jpg\" alt=\"Covered yard with cement pallets, bricks, steel bundles and pipes\" width=\"1920\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"wrap\">\n    <h1 data-wb-text-id=\"t0\">Everything You Need to Build Better</h1>\n    <p data-wb-text-id=\"t1\">Discover a wide range of construction and interior materials for residential, commercial and professional project requirements.</p>\n    <div class=\"btn-row\">\n      <a class=\"btn\" href=\"/products\" data-wb-text-id=\"t2\">Explore Products</a>\n      <a class=\"btn btn-outline\" href=\"/bulk-enquiry\" data-wb-text-id=\"t3\">Request a Bulk Quote</a>\n    </div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1e26040{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1e26040 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1e26040{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1e26040 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1e26040 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1e26040 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1e26040 a{color: inherit;}\n.wb-site .wbi-3275a1e26040 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1e26040 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1e26040 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1e26040 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1e26040 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1e26040 .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a1e26040 .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a1e26040 .btn-row{display: flex; flex-wrap: wrap; gap: 12px;}\n.wb-site .wbi-3275a1e26040 .hero{position: relative; isolation: isolate; overflow: hidden; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1e26040 .hero > img{position: absolute; z-index: -2; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 60% 58%; animation: wbi-3275a1-hero-in 1.4s ease-out;}\n.wb-site .wbi-3275a1e26040 .hero::after{content: \"\"; position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg, rgba(10, 27, 61, .96) 0, rgba(12, 32, 72, .86) 34%, rgba(16, 41, 90, .14) 68%, rgba(16, 41, 90, 0) 82%);}\n.wb-site .wbi-3275a1e26040 .hero .wrap{padding-block: clamp(64px, 9.5cqw, 140px);}\n.wb-site .wbi-3275a1e26040 .hero h1{color: #fff; max-width: 10.5em; font-size: clamp(36px, 5.2cqw, 66px); line-height: 1.02;}\n.wb-site .wbi-3275a1e26040 .hero p{width: min(100%, 490px); margin-block: 20px 30px; font-size: clamp(17px, 1.5cqw, 20px); color: #e8edf7;}\n@keyframes wbi-3275a1-hero-in{from { transform: scale(1.05); } to { transform: none; }}\n.wb-site .wbi-3275a1e26040 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1e26040 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1e26040 .hero > img{object-position: 74% 60%;}\n.wb-site .wbi-3275a1e26040 .hero::after{background: linear-gradient(0deg, rgba(10, 27, 61, .2), rgba(10, 27, 61, .84) 46%, rgba(10, 27, 61, .94));}\n.wb-site .wbi-3275a1e26040 .hero .wrap{padding-block: 46px 130px;}\n.wb-site .wbi-3275a1e26040 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1e26040 .product-grid:not(.is-list) .product-body p{display: none;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a1e26040 .hero .btn{width: 100%;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1e26040 *, .wb-site .wbi-3275a1e26040 *::before, .wb-site .wbi-3275a1e26040 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1e26040{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1e26040",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Everything You Need to Build Better"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Discover a wide range of construction and interior materials for residential, commercial and professional project requirements."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Explore Products"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Request a Bulk Quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/hero-materials-yard.jpg",
       "alt": "Covered yard with cement pallets, bricks, steel bundles and pipes"
      }
     ]
    }
   },
   {
    "id": "64cdb565-3a9f-41e5-ad01-66cdd32a5065",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Product categories",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Product categories</h2>\n    \n  </div>\n  <a class=\"text-link\" href=\"/categories\" data-wb-text-id=\"t1\">All categories</a>\n</div>\n<div class=\"category-grid\">\n<a class=\"category-card\" href=\"/pvc-products\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"PVC Products &amp; Boxes\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"><span data-wb-text-id=\"t2\">PVC Products &amp; Boxes</span></a>\n<a class=\"category-card is-orange\" href=\"/interior-materials\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg\" alt=\"Interior Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"><span data-wb-text-id=\"t3\">Interior Materials</span></a>\n<a class=\"category-card\" href=\"/plywood-boards\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg\" alt=\"Plywood &amp; Boards\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"><span data-wb-text-id=\"t4\">Plywood &amp; Boards</span></a>\n<a class=\"category-card is-yellow\" href=\"/laminates-panels\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"Laminates &amp; Decorative Panels\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"><span data-wb-text-id=\"t5\">Laminates &amp; Decorative Panels</span></a>\n<a class=\"category-card\" href=\"/hardware-fittings\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"Hardware &amp; Fittings\" width=\"960\" height=\"720\" data-wb-media-key=\"m4\"><span data-wb-text-id=\"t6\">Hardware &amp; Fittings</span></a>\n<a class=\"category-card is-yellow\" href=\"/construction-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg\" alt=\"Construction Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m5\"><span data-wb-text-id=\"t7\">Construction Accessories</span></a>\n<a class=\"category-card\" href=\"/adhesives-sealants\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg\" alt=\"Adhesives &amp; Sealants\" width=\"960\" height=\"720\" data-wb-media-key=\"m6\"><span data-wb-text-id=\"t8\">Adhesives &amp; Sealants</span></a>\n<a class=\"category-card is-orange\" href=\"/ceiling-partition\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"Ceiling &amp; Partition Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m7\"><span data-wb-text-id=\"t9\">Ceiling &amp; Partition Materials</span></a>\n<a class=\"category-card\" href=\"/electrical-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg\" alt=\"Electrical Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m8\"><span data-wb-text-id=\"t10\">Electrical Accessories</span></a>\n<a class=\"category-card is-yellow\" href=\"/other-materials\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"Other Building Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m9\"><span data-wb-text-id=\"t11\">Other Building Materials</span></a>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a123cc02{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a123cc02 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a123cc02{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a123cc02 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a123cc02 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a123cc02 a{color: inherit;}\n.wb-site .wbi-3275a123cc02 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a123cc02 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a123cc02 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a123cc02 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a123cc02 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a123cc02 .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a123cc02 .category-grid{display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px;}\n.wb-site .wbi-3275a123cc02 .category-card{display: flex; flex-direction: column; overflow: hidden; border-radius: var(--radius); text-decoration: none; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a123cc02 .category-card img{width: 100%; aspect-ratio: 1; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a123cc02 .category-card:hover img{transform: scale(1.05);}\n.wb-site .wbi-3275a123cc02 .category-card span{position: relative; flex: 1; display: flex; align-items: center; min-height: 72px; padding: 13px 15px; background: inherit; font-size: 17px; font-weight: 700; line-height: 1.25;}\n.wb-site .wbi-3275a123cc02 .category-card.is-orange{background: var(--orange); color: var(--navy-deep);}\n.wb-site .wbi-3275a123cc02 .category-card.is-yellow{background: var(--yellow); color: var(--navy-deep);}\n.wb-site .wbi-3275a123cc02 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a123cc02 .category-grid{grid-template-columns: repeat(4, minmax(0, 1fr));}\n.wb-site .wbi-3275a123cc02 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a123cc02 .category-grid{grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a123cc02 .category-card span{font-size: 15px; padding: 11px 12px; min-height: 64px;}\n.wb-site .wbi-3275a123cc02 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a123cc02 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a123cc02 *, .wb-site .wbi-3275a123cc02 *::before, .wb-site .wbi-3275a123cc02 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a123cc02{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a123cc02",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Product categories"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "All categories"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "Other Building Materials"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg",
       "alt": "PVC Products & Boxes"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg",
       "alt": "Interior Materials"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg",
       "alt": "Plywood & Boards"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg",
       "alt": "Laminates & Decorative Panels"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg",
       "alt": "Hardware & Fittings"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg",
       "alt": "Construction Accessories"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg",
       "alt": "Adhesives & Sealants"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg",
       "alt": "Ceiling & Partition Materials"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg",
       "alt": "Electrical Accessories"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg",
       "alt": "Other Building Materials"
      }
     ]
    }
   },
   {
    "id": "592a1732-239b-4614-a849-92b27a679849",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "For contractors, builders and interior designers",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"promo\">\n  <div class=\"promo-text\">\n    <h2 data-wb-text-id=\"t0\">For contractors, builders and interior designers</h2>\n    <p data-wb-text-id=\"t1\">List boards, panels, hardware and finishes for the whole project, and ask for one combined quotation.</p>\n    <a class=\"btn btn-navy\" href=\"/industries\" data-wb-text-id=\"t2\">See who we serve</a>\n  </div>\n  <img src=\"{{CMD_ASSETS}}/images/banners/interior-fit-out.jpg\" alt=\"Interior under completion with fluted oak panels, a marble counter and sample boards\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n</section></main>",
     "css": ".wb-site .wbi-3275a1ad41ff{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1ad41ff *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1ad41ff{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1ad41ff h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1ad41ff h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1ad41ff p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1ad41ff a{color: inherit;}\n.wb-site .wbi-3275a1ad41ff img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1ad41ff :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1ad41ff .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1ad41ff .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1ad41ff .btn-navy{background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1ad41ff .btn-navy:hover{background: #1d3f80;}\n.wb-site .wbi-3275a1ad41ff .promo{display: grid; grid-template-columns: 1fr 1.25fr; background: var(--yellow);}\n.wb-site .wbi-3275a1ad41ff .promo > img{width: 100%; height: 100%; min-height: 320px; object-fit: cover;}\n.wb-site .wbi-3275a1ad41ff .promo-text{padding: clamp(36px, 4.6cqw, 70px) clamp(16px, 4cqw, 60px) clamp(36px, 4.6cqw, 70px) max(clamp(16px, 3cqw, 32px), calc((100cqw - var(--wrap)) / 2)); align-self: center;}\n.wb-site .wbi-3275a1ad41ff .promo-text p{margin-block: 14px 24px; font-size: 18px;}\n.wb-site .wbi-3275a1ad41ff .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1ad41ff .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1ad41ff .promo{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1ad41ff .promo > img{height: 250px; min-height: 0;}\n.wb-site .wbi-3275a1ad41ff .promo > img{order: -1;}\n.wb-site .wbi-3275a1ad41ff .promo-text{padding: 36px 16px;}\n.wb-site .wbi-3275a1ad41ff .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1ad41ff .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1ad41ff *, .wb-site .wbi-3275a1ad41ff *::before, .wb-site .wbi-3275a1ad41ff *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1ad41ff{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1ad41ff",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "For contractors, builders and interior designers"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "List boards, panels, hardware and finishes for the whole project, and ask for one combined quotation."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "See who we serve"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/interior-fit-out.jpg",
       "alt": "Interior under completion with fluted oak panels, a marble counter and sample boards"
      }
     ]
    }
   },
   {
    "id": "2651c84a-c524-43d4-854d-7a693323f560",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Featured products",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section bg-light\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Featured products</h2>\n    <p data-wb-text-id=\"t1\">Sample catalogue for demonstration.</p>\n  </div>\n  <a class=\"text-link\" href=\"/products\" data-wb-text-id=\"t2\">All products</a>\n</div>\n<div class=\"product-grid\" data-wb-products=\"home-1\" data-wb-products-detail=\"/product\" data-wb-products-group=\"*\" data-wb-products-limit=\"8\">\n<article class=\"product-card\" data-wb-product-card=\"\">\n  <a class=\"product-image\" href=\"/product/pvc-interior-box\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t3\">PVC Products &amp; Boxes</span>\n    <h3><a href=\"/product/pvc-interior-box\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t4\">PVC Interior Box</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t5\">Lidded PVC box with knock-out entries on every side.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t6\">Unit: Pieces or Cartons</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t7\">₹45</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t8\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t9\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t10\">Request quote</button><a class=\"text-link\" href=\"/product/pvc-interior-box\" data-wb-product-link=\"\" data-wb-text-id=\"t11\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/decorative-laminate-sheet\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t12\">Laminates &amp; Decorative Panels</span>\n    <h3><a href=\"/product/decorative-laminate-sheet\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t13\">Decorative Laminate Sheet</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t14\">Wood, solid and marble looks for furniture faces.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t15\">Unit: Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t16\">₹1,100</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t17\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t18\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t19\">Request quote</button><a class=\"text-link\" href=\"/product/decorative-laminate-sheet\" data-wb-product-link=\"\" data-wb-text-id=\"t20\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/fluted-wall-panel\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/wall-panels-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t21\">Laminates &amp; Decorative Panels</span>\n    <h3><a href=\"/product/fluted-wall-panel\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t22\">Fluted Wall Panel</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t23\">Ribbed panel that adds depth to feature walls.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t24\">Unit: Panels or Square feet</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t25\">₹180</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t26\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t27\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t28\">Request quote</button><a class=\"text-link\" href=\"/product/fluted-wall-panel\" data-wb-product-link=\"\" data-wb-text-id=\"t29\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/bwp-plywood\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/plywood-timber-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t30\">Plywood &amp; Boards</span>\n    <h3><a href=\"/product/bwp-plywood\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t31\">BWP Plywood</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t32\">Boiling-water-proof plywood for kitchens and wet areas.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t33\">Unit: Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t34\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t35\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\" data-wb-text-id=\"t36\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" data-wb-text-id=\"t37\">Request quote</button><a class=\"text-link\" href=\"/product/bwp-plywood\" data-wb-product-link=\"\" data-wb-text-id=\"t38\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/modular-switches-sockets\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m4\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t39\">Electrical Accessories</span>\n    <h3><a href=\"/product/modular-switches-sockets\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t40\">Modular Switches &amp; Sockets</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t41\">Modular plates in white and graphite.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t42\">Unit: Pieces or Sets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t43\">₹85</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t44\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t45\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t46\">Request quote</button><a class=\"text-link\" href=\"/product/modular-switches-sockets\" data-wb-product-link=\"\" data-wb-text-id=\"t47\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/cabinet-handles-hinges\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m5\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t48\">Hardware &amp; Fittings</span>\n    <h3><a href=\"/product/cabinet-handles-hinges\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t49\">Cabinet Handles &amp; Hinges</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t50\">Handles, knobs and hinges in four finishes.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t51\">Unit: Pieces or Sets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t52\">₹180</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t53\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t54\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t55\">Request quote</button><a class=\"text-link\" href=\"/product/cabinet-handles-hinges\" data-wb-product-link=\"\" data-wb-text-id=\"t56\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/wood-adhesive\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m6\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t57\">Adhesives &amp; Sealants</span>\n    <h3><a href=\"/product/wood-adhesive\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t58\">Wood Adhesive</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t59\">White adhesive for plywood, laminate and joinery.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t60\">Unit: Packs or Buckets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t61\">₹420</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t62\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t63\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t64\">Request quote</button><a class=\"text-link\" href=\"/product/wood-adhesive\" data-wb-product-link=\"\" data-wb-text-id=\"t65\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/gypsum-board\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m7\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t66\">Ceiling &amp; Partition Materials</span>\n    <h3><a href=\"/product/gypsum-board\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t67\">Gypsum Board</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t68\">Boards for false ceilings and dry partitions.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t69\">Unit: Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t70\">₹480</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t71\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t72\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t73\">Request quote</button><a class=\"text-link\" href=\"/product/gypsum-board\" data-wb-product-link=\"\" data-wb-text-id=\"t74\">View Details</a>\n    </div>\n  </div>\n</article>\n</div><p class=\"product-empty\" data-wb-products-empty=\"\" hidden=\"\" data-wb-text-id=\"t75\">No products match your search.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a14ad6a0{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a14ad6a0 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a14ad6a0{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a14ad6a0 h2, .wb-site .wbi-3275a14ad6a0 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a14ad6a0 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a14ad6a0 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a14ad6a0 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a14ad6a0 a{color: inherit;}\n.wb-site .wbi-3275a14ad6a0 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a14ad6a0 button{font: inherit; color: inherit;}\n.wb-site .wbi-3275a14ad6a0 [hidden]{display: none !important;}\n.wb-site .wbi-3275a14ad6a0 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a14ad6a0 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a14ad6a0 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a14ad6a0 .bg-light{background: var(--light);}\n.wb-site .wbi-3275a14ad6a0 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a14ad6a0 .section-head p{margin-top: 10px; color: var(--muted);}\n.wb-site .wbi-3275a14ad6a0 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a14ad6a0 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a14ad6a0 .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a14ad6a0 .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a14ad6a0 .btn-small{min-height: 44px; padding: 8px 14px; font-size: 15px;}\n.wb-site .wbi-3275a14ad6a0 .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a14ad6a0 .product-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a14ad6a0 .product-card{display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; transition: box-shadow .2s;}\n.wb-site .wbi-3275a14ad6a0 .product-card:hover{box-shadow: 0 12px 30px rgba(10, 27, 61, .14);}\n.wb-site .wbi-3275a14ad6a0 .product-image{display: block; overflow: hidden; background: #d6d8da;}\n.wb-site .wbi-3275a14ad6a0 .product-image img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a14ad6a0 .product-card:hover .product-image img{transform: scale(1.035);}\n.wb-site .wbi-3275a14ad6a0 .product-body{flex: 1; display: flex; flex-direction: column; gap: 5px; padding: 15px 16px 16px;}\n.wb-site .wbi-3275a14ad6a0 .product-category{font-size: 14px; font-weight: 600; color: var(--orange-text);}\n.wb-site .wbi-3275a14ad6a0 .product-body h3 a{text-decoration: none;}\n.wb-site .wbi-3275a14ad6a0 .product-body h3 a:hover{text-decoration: underline; text-underline-offset: 3px;}\n.wb-site .wbi-3275a14ad6a0 .product-body p{color: var(--muted); font-size: 15px; line-height: 1.45;}\n.wb-site .wbi-3275a14ad6a0 .product-unit{font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a14ad6a0 .product-price{margin-top: auto; padding-top: 8px; font-weight: 700; color: var(--navy);}\n.wb-site .wbi-3275a14ad6a0 .product-actions{display: grid; gap: 8px; margin-top: 6px;}\n.wb-site .wbi-3275a14ad6a0 .product-actions .text-link{justify-self: start; padding-bottom: 0; font-size: 15px;}\n.wb-site .wbi-3275a14ad6a0 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a14ad6a0 .product-grid.is-list .product-card{display: grid; grid-template-columns: 230px 1fr;}\n.wb-site .wbi-3275a14ad6a0 .product-grid.is-list .product-image img{height: 100%;}\n.wb-site .wbi-3275a14ad6a0 .product-grid.is-list .product-body{display: grid; grid-template-columns: 1fr 200px; column-gap: 24px; align-content: center;}\n.wb-site .wbi-3275a14ad6a0 .product-grid.is-list .product-body > *{grid-column: 1; margin-top: 0;}\n.wb-site .wbi-3275a14ad6a0 .product-grid.is-list .product-actions{grid-column: 2; grid-row: 1 / 7; align-self: center;}\n.wb-site .wbi-3275a14ad6a0 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a14ad6a0 .product-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a14ad6a0 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a14ad6a0 .product-grid, .wb-site .wbi-3275a14ad6a0 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a14ad6a0 .product-grid .product-body{padding: 12px;}\n.wb-site .wbi-3275a14ad6a0 .product-body h3{font-size: 16px;}\n.wb-site .wbi-3275a14ad6a0 .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a14ad6a0 .product-actions .btn{padding-inline: 6px;}\n.wb-site .wbi-3275a14ad6a0 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a14ad6a0 .product-grid.is-list .product-card{grid-template-columns: 110px 1fr;}\n.wb-site .wbi-3275a14ad6a0 .product-grid.is-list .product-body{display: flex;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a14ad6a0 *, .wb-site .wbi-3275a14ad6a0 *::before, .wb-site .wbi-3275a14ad6a0 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a14ad6a0{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}\n.wb-site .wbi-3275a14ad6a0 .product-was{display:block;color:var(--muted);font-size:.85em;font-weight:500}\n.wb-site .wbi-3275a14ad6a0 .product-was[hidden], .wb-site .wbi-3275a14ad6a0 .product-empty[hidden]{display:none}",
     "scope": "wbi-3275a14ad6a0",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Featured products"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Sample catalogue for demonstration."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "All products"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "PVC Interior Box"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Lidded PVC box with knock-out entries on every side."
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Unit: Pieces or Cartons"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "₹45"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t13",
       "label": "Link",
       "value": "Decorative Laminate Sheet"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Wood, solid and marble looks for furniture faces."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Unit: Sheets"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "₹1,100"
      },
      {
       "id": "t17",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t18",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t19",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t20",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t22",
       "label": "Link",
       "value": "Fluted Wall Panel"
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "Ribbed panel that adds depth to feature walls."
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "Unit: Panels or Square feet"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "₹180"
      },
      {
       "id": "t26",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t27",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t28",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t29",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t30",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t31",
       "label": "Link",
       "value": "BWP Plywood"
      },
      {
       "id": "t32",
       "label": "Paragraph",
       "value": "Boiling-water-proof plywood for kitchens and wet areas."
      },
      {
       "id": "t33",
       "label": "Text",
       "value": "Unit: Sheets"
      },
      {
       "id": "t34",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t35",
       "label": "Button",
       "value": "Add to quote"
      },
      {
       "id": "t36",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t37",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t38",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t39",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t40",
       "label": "Link",
       "value": "Modular Switches & Sockets"
      },
      {
       "id": "t41",
       "label": "Paragraph",
       "value": "Modular plates in white and graphite."
      },
      {
       "id": "t42",
       "label": "Text",
       "value": "Unit: Pieces or Sets"
      },
      {
       "id": "t43",
       "label": "Text",
       "value": "₹85"
      },
      {
       "id": "t44",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t45",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t46",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t47",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t48",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t49",
       "label": "Link",
       "value": "Cabinet Handles & Hinges"
      },
      {
       "id": "t50",
       "label": "Paragraph",
       "value": "Handles, knobs and hinges in four finishes."
      },
      {
       "id": "t51",
       "label": "Text",
       "value": "Unit: Pieces or Sets"
      },
      {
       "id": "t52",
       "label": "Text",
       "value": "₹180"
      },
      {
       "id": "t53",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t54",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t55",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t56",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t57",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t58",
       "label": "Link",
       "value": "Wood Adhesive"
      },
      {
       "id": "t59",
       "label": "Paragraph",
       "value": "White adhesive for plywood, laminate and joinery."
      },
      {
       "id": "t60",
       "label": "Text",
       "value": "Unit: Packs or Buckets"
      },
      {
       "id": "t61",
       "label": "Text",
       "value": "₹420"
      },
      {
       "id": "t62",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t63",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t64",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t65",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t66",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t67",
       "label": "Link",
       "value": "Gypsum Board"
      },
      {
       "id": "t68",
       "label": "Paragraph",
       "value": "Boards for false ceilings and dry partitions."
      },
      {
       "id": "t69",
       "label": "Text",
       "value": "Unit: Sheets"
      },
      {
       "id": "t70",
       "label": "Text",
       "value": "₹480"
      },
      {
       "id": "t71",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t72",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t73",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t74",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t75",
       "label": "Paragraph",
       "value": "No products match your search."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-2.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/wall-panels-1.jpg"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/plywood-timber-1.jpg"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-2.jpg"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-2.jpg"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg"
      }
     ]
    }
   },
   {
    "id": "56686c71-76a0-4fe8-9dcf-779ec6bb28ad",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Planning a Large Project? Get a Custom Bulk Quote.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"bulk\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/construction-site.jpg\" alt=\"Concrete building frame with scaffolding and a tower crane\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"bulk-text\">\n    <h2 data-wb-text-id=\"t0\">Planning a Large Project? Get a Custom Bulk Quote.</h2>\n    <div class=\"bulk-options\">\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t1\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg>Bulk product requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t2\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"1\"></rect><path d=\"M9 4V2.500h6V4M8.500 10h7M8.500 14h7\"></path></svg>Multiple product enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t3\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 21h18M5 21V8l7-4v17M12 9h7v12M8.500 10v0M8.500 14v0M15.500 13v0M15.500 17v0\"></path></svg>Project-based requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t4\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 10v11h16V10M3 10l2-7h14l2 7zM9 21v-6h6v6\"></path></svg>Dealer enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t5\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17h18v2H3zM5 17v-2a7 7 0 0 1 14 0v2M10 13V5h4v8\"></path></svg>Contractor enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t6\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4\"></path></svg>Recurring supply enquiries</a>\n    </div>\n    <a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t7\">Request Bulk Quote</a>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1b72b82{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1b72b82 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1b72b82{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1b72b82 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1b72b82 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1b72b82 a{color: inherit;}\n.wb-site .wbi-3275a1b72b82 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1b72b82 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1b72b82 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1b72b82 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1b72b82 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1b72b82 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1b72b82 .bulk{display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1b72b82 .bulk h2{color: #fff;}\n.wb-site .wbi-3275a1b72b82 .bulk > img{width: 100%; height: 100%; min-height: 320px; object-fit: cover;}\n.wb-site .wbi-3275a1b72b82 .bulk-text{padding: clamp(46px, 6cqw, 88px) max(clamp(16px, 3cqw, 32px), calc((100cqw - var(--wrap)) / 2)) clamp(46px, 6cqw, 88px) clamp(16px, 4cqw, 60px);}\n.wb-site .wbi-3275a1b72b82 .bulk-options{display: grid; grid-template-columns: 1fr 1fr; gap: 0 26px; margin-block: 26px 30px;}\n.wb-site .wbi-3275a1b72b82 .bulk-options a{display: flex; align-items: center; gap: 12px; min-height: 60px; border-top: 1px solid #3a5288; text-decoration: none; font-weight: 600; line-height: 1.3;}\n.wb-site .wbi-3275a1b72b82 .bulk-options a:hover{color: var(--yellow);}\n.wb-site .wbi-3275a1b72b82 .bulk-options .icon{color: var(--yellow);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1b72b82 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1b72b82 .bulk-options{grid-template-columns: 1fr;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1b72b82 .bulk{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1b72b82 .bulk > img{height: 250px; min-height: 0;}\n.wb-site .wbi-3275a1b72b82 .bulk-text{padding: 36px 16px;}\n.wb-site .wbi-3275a1b72b82 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1b72b82 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1b72b82 *, .wb-site .wbi-3275a1b72b82 *::before, .wb-site .wbi-3275a1b72b82 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1b72b82{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1b72b82",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Planning a Large Project? Get a Custom Bulk Quote."
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Bulk product requirements"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Multiple product enquiries"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Project-based requirements"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Dealer enquiries"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Contractor enquiries"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Recurring supply enquiries"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Request Bulk Quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/construction-site.jpg",
       "alt": "Concrete building frame with scaffolding and a tower crane"
      }
     ]
    }
   },
   {
    "id": "c1a04832-c79c-4298-81c9-43d3a67bf629",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Industries we serve",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Industries we serve</h2>\n    \n  </div>\n  <a class=\"text-link\" href=\"/industries\" data-wb-text-id=\"t1\">All industries</a>\n</div>\n<div class=\"industry-grid\">\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/construction-companies.jpg\" alt=\"Construction Companies\" width=\"1080\" height=\"720\" data-wb-media-key=\"m0\"><div><h3 data-wb-text-id=\"t2\">Construction Companies</h3><p data-wb-text-id=\"t3\">Project quantities across structure, services and finishing, requested in one list.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/interior-design.jpg\" alt=\"Interior Design Firms\" width=\"1080\" height=\"720\" data-wb-media-key=\"m1\"><div><h3 data-wb-text-id=\"t4\">Interior Design Firms</h3><p data-wb-text-id=\"t5\">Panels, laminates, tiles and fittings matched to a design scheme.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/architects.jpg\" alt=\"Architects\" width=\"1080\" height=\"720\" data-wb-media-key=\"m2\"><div><h3 data-wb-text-id=\"t6\">Architects</h3><p data-wb-text-id=\"t7\">Compare sizes, finishes and materials while you specify.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/builders-developers.jpg\" alt=\"Builders &amp; Developers\" width=\"1080\" height=\"720\" data-wb-media-key=\"m3\"><div><h3 data-wb-text-id=\"t8\">Builders &amp; Developers</h3><p data-wb-text-id=\"t9\">Recurring supply planned around each phase of a development.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/contractors.jpg\" alt=\"Contractors\" width=\"1080\" height=\"720\" data-wb-media-key=\"m4\"><div><h3 data-wb-text-id=\"t10\">Contractors</h3><p data-wb-text-id=\"t11\">Send a BOQ from site and receive a combined quotation.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/retail-dealers.jpg\" alt=\"Retail Dealers\" width=\"1080\" height=\"720\" data-wb-media-key=\"m5\"><div><h3 data-wb-text-id=\"t12\">Retail Dealers</h3><p data-wb-text-id=\"t13\">Enquire about carton and pack quantities for your shop.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/furniture-manufacturers.jpg\" alt=\"Furniture Manufacturers\" width=\"1080\" height=\"720\" data-wb-media-key=\"m6\"><div><h3 data-wb-text-id=\"t14\">Furniture Manufacturers</h3><p data-wb-text-id=\"t15\">Boards, laminates, adhesives and cabinet hardware together.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/homeowners.jpg\" alt=\"Homeowners\" width=\"1080\" height=\"720\" data-wb-media-key=\"m7\"><div><h3 data-wb-text-id=\"t16\">Homeowners</h3><p data-wb-text-id=\"t17\">Small quantities for a new home, a renovation or one room.</p></div></a>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a16dd036{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a16dd036 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a16dd036{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a16dd036 h2, .wb-site .wbi-3275a16dd036 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a16dd036 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a16dd036 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a16dd036 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a16dd036 a{color: inherit;}\n.wb-site .wbi-3275a16dd036 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a16dd036 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a16dd036 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a16dd036 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a16dd036 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a16dd036 .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a16dd036 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a16dd036 .industry-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a16dd036 .industry-card{position: relative; display: flex; flex-direction: column; overflow: hidden; border-radius: var(--radius); background: var(--light); text-decoration: none;}\n.wb-site .wbi-3275a16dd036 .industry-card img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a16dd036 .industry-card:hover img{transform: scale(1.04);}\n.wb-site .wbi-3275a16dd036 .industry-card div{position: relative; flex: 1; padding: 16px 18px 20px; background: var(--light); border-top: 5px solid var(--navy);}\n.wb-site .wbi-3275a16dd036 .industry-card:nth-child(3n+2) div{border-color: var(--orange);}\n.wb-site .wbi-3275a16dd036 .industry-card:nth-child(3n) div{border-color: var(--yellow);}\n.wb-site .wbi-3275a16dd036 .industry-card p{margin-top: 5px; color: var(--muted); font-size: 15px;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a16dd036 .industry-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a16dd036 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a16dd036 .industry-grid{grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a16dd036 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a16dd036 .product-grid:not(.is-list) .product-body p{display: none;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a16dd036 .industry-grid{gap: 10px;}\n.wb-site .wbi-3275a16dd036 .industry-card div{padding: 13px;}\n.wb-site .wbi-3275a16dd036 .industry-card p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a16dd036 *, .wb-site .wbi-3275a16dd036 *::before, .wb-site .wbi-3275a16dd036 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a16dd036{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a16dd036",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Industries we serve"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "All industries"
      },
      {
       "id": "t2",
       "label": "Subheading",
       "value": "Construction Companies"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Project quantities across structure, services and finishing, requested in one list."
      },
      {
       "id": "t4",
       "label": "Subheading",
       "value": "Interior Design Firms"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Panels, laminates, tiles and fittings matched to a design scheme."
      },
      {
       "id": "t6",
       "label": "Subheading",
       "value": "Architects"
      },
      {
       "id": "t7",
       "label": "Paragraph",
       "value": "Compare sizes, finishes and materials while you specify."
      },
      {
       "id": "t8",
       "label": "Subheading",
       "value": "Builders & Developers"
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "Recurring supply planned around each phase of a development."
      },
      {
       "id": "t10",
       "label": "Subheading",
       "value": "Contractors"
      },
      {
       "id": "t11",
       "label": "Paragraph",
       "value": "Send a BOQ from site and receive a combined quotation."
      },
      {
       "id": "t12",
       "label": "Subheading",
       "value": "Retail Dealers"
      },
      {
       "id": "t13",
       "label": "Paragraph",
       "value": "Enquire about carton and pack quantities for your shop."
      },
      {
       "id": "t14",
       "label": "Subheading",
       "value": "Furniture Manufacturers"
      },
      {
       "id": "t15",
       "label": "Paragraph",
       "value": "Boards, laminates, adhesives and cabinet hardware together."
      },
      {
       "id": "t16",
       "label": "Subheading",
       "value": "Homeowners"
      },
      {
       "id": "t17",
       "label": "Paragraph",
       "value": "Small quantities for a new home, a renovation or one room."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/construction-companies.jpg",
       "alt": "Construction Companies"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/interior-design.jpg",
       "alt": "Interior Design Firms"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/architects.jpg",
       "alt": "Architects"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/builders-developers.jpg",
       "alt": "Builders & Developers"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/contractors.jpg",
       "alt": "Contractors"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/retail-dealers.jpg",
       "alt": "Retail Dealers"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/furniture-manufacturers.jpg",
       "alt": "Furniture Manufacturers"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/homeowners.jpg",
       "alt": "Homeowners"
      }
     ]
    }
   },
   {
    "id": "9027e245-69d2-468b-bf17-d1197814fea7",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "How it works",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section bg-yellow\">\n  <div class=\"wrap\">\n    <div class=\"section-head\"><h2 data-wb-text-id=\"t0\">How it works</h2></div>\n    <ol class=\"process\">\n      <li><span class=\"process-icon\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg></span><h3 data-wb-text-id=\"t1\">Browse</h3><p data-wb-text-id=\"t2\">Find products and choose sizes, colours and finishes.</p></li>\n      <li><span class=\"process-icon\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"1\"></rect><path d=\"M8.500 7h7M9 12h0M12 12h0M15 12h0M9 16h0M12 16h0M15 16h0\"></path></svg></span><h3 data-wb-text-id=\"t3\">Set quantities</h3><p data-wb-text-id=\"t4\">Enter the quantity and unit for each item.</p></li>\n      <li><span class=\"process-icon\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M21 3 3 10l7 3 3 7zM21 3 10 13\"></path></svg></span><h3 data-wb-text-id=\"t5\">Submit</h3><p data-wb-text-id=\"t6\">Send the basket as one quotation request.</p></li>\n      <li><span class=\"process-icon\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 2h9l4 4v16H6zM15 2v4h4M9 11h7M9 15h7M9 19h4\"></path></svg></span><h3 data-wb-text-id=\"t7\">Receive a quotation</h3><p data-wb-text-id=\"t8\">Our team replies with a customised quotation.</p></li>\n    </ol>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1241bb1{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1241bb1 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1241bb1{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1241bb1 h2, .wb-site .wbi-3275a1241bb1 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1241bb1 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1241bb1 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1241bb1 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1241bb1 ol{list-style: none; margin: 0; padding: 0;}\n.wb-site .wbi-3275a1241bb1 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1241bb1 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1241bb1 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1241bb1 .bg-yellow{background: var(--yellow);}\n.wb-site .wbi-3275a1241bb1 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a1241bb1 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1241bb1 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1241bb1 .process{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; counter-reset: step;}\n.wb-site .wbi-3275a1241bb1 .process li{position: relative; counter-increment: step;}\n.wb-site .wbi-3275a1241bb1 .process li:not(:last-child)::after{content: \"\"; position: absolute; left: 84px; right: -14px; top: 35px; border-top: 3px dashed var(--navy);}\n.wb-site .wbi-3275a1241bb1 .process-icon{display: grid; place-items: center; width: 72px; height: 72px; border-radius: var(--radius); background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1241bb1 .process-icon .icon{width: 34px; height: 34px;}\n.wb-site .wbi-3275a1241bb1 .process h3{margin-top: 16px; font-size: 20px;}\n.wb-site .wbi-3275a1241bb1 .process h3::before{content: counter(step) \". \";}\n.wb-site .wbi-3275a1241bb1 .process p{margin-top: 5px; color: var(--ink);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1241bb1 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1241bb1 .process{grid-template-columns: 1fr 1fr;}\n.wb-site .wbi-3275a1241bb1 .process li:nth-child(2)::after{display: none;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1241bb1 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1241bb1 .product-grid:not(.is-list) .product-body p{display: none;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a1241bb1 .process{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1241bb1 .process li{display: grid; grid-template-columns: 72px 1fr; column-gap: 16px;}\n.wb-site .wbi-3275a1241bb1 .process li::after{display: none;}\n.wb-site .wbi-3275a1241bb1 .process h3{margin-top: 4px;}\n.wb-site .wbi-3275a1241bb1 .process-icon{grid-row: 1 / 3;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1241bb1 *, .wb-site .wbi-3275a1241bb1 *::before, .wb-site .wbi-3275a1241bb1 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1241bb1{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1241bb1",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "How it works"
      },
      {
       "id": "t1",
       "label": "Subheading",
       "value": "Browse"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Find products and choose sizes, colours and finishes."
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "Set quantities"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Enter the quantity and unit for each item."
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Submit"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Send the basket as one quotation request."
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Receive a quotation"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Our team replies with a customised quotation."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "053d8fcb-0172-4ab2-9016-0905a8c2b1a2",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Why choose us",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"benefits\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/materials-depot.jpg\" alt=\"Pallets of cement and stacked bricks in a covered yard\" width=\"1280\" height=\"960\" data-wb-media-key=\"m0\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Why choose us</h2>\n    <div class=\"benefit-list\">\n      <div><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z\"></path></svg><h3 data-wb-text-id=\"t1\">Wide product selection</h3><p data-wb-text-id=\"t2\">Structure, interiors, fittings and finishes in one catalogue.</p></div>\n      <div><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 12V3h9l9 9-9 9z\"></path><circle cx=\"7.500\" cy=\"7.500\" r=\"1.300\"></circle></svg><h3 data-wb-text-id=\"t3\">Wholesale and retail enquiries</h3><p data-wb-text-id=\"t4\">Ask for a full load or a single box.</p></div>\n      <div><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 2h9l4 4v16H6zM15 2v4h4M9 11h7M9 15h7M9 19h4\"></path></svg><h3 data-wb-text-id=\"t5\">Customised quotations</h3><p data-wb-text-id=\"t6\">Priced for your items, quantity and location.</p></div>\n      <div><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg><h3 data-wb-text-id=\"t7\">Project-based sourcing</h3><p data-wb-text-id=\"t8\">Send one list for the whole project.</p></div>\n      <div><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 4h16v12H10l-5 4v-4H4zM8 9h8M8 12h5\"></path></svg><h3 data-wb-text-id=\"t9\">Dedicated customer assistance</h3><p data-wb-text-id=\"t10\">Ask about a product by form, phone or WhatsApp.</p></div>\n      <div><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg><h3 data-wb-text-id=\"t11\">Convenient product discovery</h3><p data-wb-text-id=\"t12\">Search and filter by material, size and finish.</p></div>\n    </div>\n  </div>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1048985{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1048985 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1048985{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1048985 h2, .wb-site .wbi-3275a1048985 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1048985 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1048985 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1048985 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1048985 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1048985 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1048985 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1048985 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1048985 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1048985 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1048985 .benefits{display: grid; grid-template-columns: 5fr 7fr; gap: clamp(26px, 4cqw, 60px);}\n.wb-site .wbi-3275a1048985 .benefits > img{width: 100%; height: 100%; min-height: 280px; object-fit: cover; border-radius: var(--radius);}\n.wb-site .wbi-3275a1048985 .benefit-list{display: grid; grid-template-columns: 1fr 1fr; gap: 26px 34px; margin-top: 30px;}\n.wb-site .wbi-3275a1048985 .benefit-list .icon{width: 32px; height: 32px; margin-bottom: 9px; color: var(--orange-text);}\n.wb-site .wbi-3275a1048985 .benefit-list p{margin-top: 4px; color: var(--muted);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1048985 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1048985 .benefits{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1048985 .benefits > img{max-height: 360px;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1048985 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1048985 .product-grid:not(.is-list) .product-body p{display: none;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a1048985 .benefit-list{grid-template-columns: minmax(0, 1fr);}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1048985 *, .wb-site .wbi-3275a1048985 *::before, .wb-site .wbi-3275a1048985 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1048985{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1048985",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Why choose us"
      },
      {
       "id": "t1",
       "label": "Subheading",
       "value": "Wide product selection"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Structure, interiors, fittings and finishes in one catalogue."
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "Wholesale and retail enquiries"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Ask for a full load or a single box."
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Customised quotations"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Priced for your items, quantity and location."
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Project-based sourcing"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Send one list for the whole project."
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Dedicated customer assistance"
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "Ask about a product by form, phone or WhatsApp."
      },
      {
       "id": "t11",
       "label": "Subheading",
       "value": "Convenient product discovery"
      },
      {
       "id": "t12",
       "label": "Paragraph",
       "value": "Search and filter by material, size and finish."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/materials-depot.jpg",
       "alt": "Pallets of cement and stacked bricks in a covered yard"
      }
     ]
    }
   },
   {
    "id": "c545bc1b-f3f6-4fc2-9a61-bbf84201b64d",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Brands and suppliers",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section bg-light\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Brands and suppliers</h2>\n    <p data-wb-text-id=\"t1\">Optional section. Replace each space with a confirmed manufacturer or supplier logo.</p>\n  </div>\n  \n</div>\n<div class=\"brand-grid\">\n  <div class=\"brand-slot\" data-wb-text-id=\"t2\">Brand logo</div>\n  <div class=\"brand-slot\" data-wb-text-id=\"t3\">Brand logo</div>\n  <div class=\"brand-slot\" data-wb-text-id=\"t4\">Brand logo</div>\n  <div class=\"brand-slot\" data-wb-text-id=\"t5\">Brand logo</div>\n  <div class=\"brand-slot\" data-wb-text-id=\"t6\">Brand logo</div>\n  <div class=\"brand-slot\" data-wb-text-id=\"t7\">Brand logo</div>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1a12268{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1a12268 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1a12268{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1a12268 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1a12268 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1a12268 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1a12268 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1a12268 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1a12268 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1a12268 .bg-light{background: var(--light);}\n.wb-site .wbi-3275a1a12268 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a1a12268 .section-head p{margin-top: 10px; color: var(--muted);}\n.wb-site .wbi-3275a1a12268 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1a12268 .brand-grid{display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 14px;}\n.wb-site .wbi-3275a1a12268 .brand-slot{display: grid; place-content: center; aspect-ratio: 8 / 4.6; border: 1.5px dashed var(--field); border-radius: var(--radius); background: #fff; color: var(--muted); font-size: 15px; text-align: center;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1a12268 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1a12268 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1a12268 .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a1a12268 .brand-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1a12268 *, .wb-site .wbi-3275a1a12268 *::before, .wb-site .wbi-3275a1a12268 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1a12268{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1a12268",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Brands and suppliers"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Optional section. Replace each space with a confirmed manufacturer or supplier logo."
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Brand logo"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Brand logo"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Brand logo"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Brand logo"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Brand logo"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Brand logo"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "86d56194-6b04-406f-80c4-0cd63408c81c",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Send a quick enquiry",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"two-col\">\n  <form class=\"card\" data-wb-imported-form=\"\" data-wb-form-index=\"0\">\n  <h3 style=\"margin-bottom: 18px\" data-wb-text-id=\"t0\">Send a quick enquiry</h3>\n  <div class=\"form-grid\">\n<div class=\"field\">\n  <label for=\"name\" data-wb-text-id=\"t1\">Customer name</label>\n  <input type=\"text\" id=\"name\" name=\"name\" required=\"\" autocomplete=\"name\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"company\" data-wb-text-id=\"t2\">Company name <span class=\"optional\" data-wb-text-id=\"t3\">(optional)</span></label>\n  <input type=\"text\" id=\"company\" name=\"company\" autocomplete=\"organization\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"mobile\" data-wb-text-id=\"t4\">Mobile number</label>\n  <input type=\"tel\" id=\"mobile\" name=\"mobile\" required=\"\" inputmode=\"tel\" autocomplete=\"tel\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"email\" data-wb-text-id=\"t5\">Email address</label>\n  <input type=\"email\" id=\"email\" name=\"email\" required=\"\" autocomplete=\"email\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"requirement\" data-wb-text-id=\"t6\">Product requirement</label>\n  <input type=\"text\" id=\"requirement\" name=\"requirement\" required=\"\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"quantity\" data-wb-text-id=\"t7\">Required quantity</label>\n  <input type=\"text\" id=\"quantity\" name=\"quantity\" required=\"\" placeholder=\"For example, 50 sheets\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field full\">\n  <label for=\"location\" data-wb-text-id=\"t8\">Delivery location</label>\n  <input type=\"text\" required=\"\" name=\"field\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field full\">\n  <label for=\"notes\" data-wb-text-id=\"t9\">Additional requirements <span class=\"optional\" data-wb-text-id=\"t10\">(optional)</span></label>\n  <textarea id=\"notes\" name=\"notes\" rows=\"4\"></textarea>\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n    <div class=\"full\"><button class=\"btn\" type=\"submit\" data-wb-text-id=\"t11\">Send enquiry</button></div>\n  </div>\n<input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form>\n  <div>\n    <h2 style=\"margin-bottom: 20px\" data-wb-text-id=\"t12\">Common questions</h2>\n    <div class=\"faq\">\n  <details open=\"\">\n    <summary data-wb-text-id=\"t13\">Are prices shown on the website?</summary>\n    <p data-wb-text-id=\"t14\">Products are quoted by quantity, specification and delivery location. Add items to your quote basket and submit them together to ask for a price.</p>\n  </details>\n  <details>\n    <summary data-wb-text-id=\"t15\">Can I request several products in one enquiry?</summary>\n    <p data-wb-text-id=\"t16\">Yes. Add every product to the quote basket, set the quantity and unit for each one, then submit a single request.</p>\n  </details>\n  <details>\n    <summary data-wb-text-id=\"t17\">Can I send a BOQ instead of choosing products?</summary>\n    <p data-wb-text-id=\"t18\">Yes. The bulk enquiry page accepts a typed list or an attached document.</p>\n  </details>\n  <details>\n    <summary data-wb-text-id=\"t19\">Can homeowners send an enquiry for a small quantity?</summary>\n    <p data-wb-text-id=\"t20\">Yes. Enter the quantity you need. The team will confirm whether a minimum order applies.</p>\n  </details>\n  <details>\n    <summary data-wb-text-id=\"t21\">Do I pay online?</summary>\n    <p data-wb-text-id=\"t22\">No. The website collects your requirements only. Payment and delivery terms are agreed with you after the quotation.</p>\n  </details>\n</div>\n  </div>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1153ca6{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1153ca6 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1153ca6{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1153ca6 h2, .wb-site .wbi-3275a1153ca6 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1153ca6 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1153ca6 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1153ca6 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1153ca6 button, .wb-site .wbi-3275a1153ca6 input, .wb-site .wbi-3275a1153ca6 textarea{font: inherit; color: inherit;}\n.wb-site .wbi-3275a1153ca6 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1153ca6 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1153ca6 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1153ca6 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1153ca6 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1153ca6 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1153ca6 .two-col{display: grid; grid-template-columns: 7fr 5fr; gap: clamp(26px, 4cqw, 60px); align-items: start;}\n.wb-site .wbi-3275a1153ca6 .faq details{border-top: 1px solid var(--line);}\n.wb-site .wbi-3275a1153ca6 .faq details:last-child{border-bottom: 1px solid var(--line);}\n.wb-site .wbi-3275a1153ca6 .faq summary{display: flex; justify-content: space-between; align-items: center; gap: 16px; padding-block: 17px; font-weight: 650; font-size: 17px; cursor: pointer; list-style: none;}\n.wb-site .wbi-3275a1153ca6 .faq summary::-webkit-details-marker{display: none;}\n.wb-site .wbi-3275a1153ca6 .faq summary::after{content: \"+\"; font-size: 26px; line-height: 1; color: var(--orange-text);}\n.wb-site .wbi-3275a1153ca6 .faq [open] summary::after{content: \"\\2212\";}\n.wb-site .wbi-3275a1153ca6 .faq details p{padding-bottom: 18px; color: var(--muted);}\n.wb-site .wbi-3275a1153ca6 label{display: block; margin-bottom: 6px; font-size: 15px; font-weight: 620;}\n.wb-site .wbi-3275a1153ca6 .optional{font-weight: 400; color: var(--muted);}\n.wb-site .wbi-3275a1153ca6 .field input, .wb-site .wbi-3275a1153ca6 .field textarea{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a1153ca6 .field textarea{min-height: 108px; resize: vertical;}\n.wb-site .wbi-3275a1153ca6 .field input::file-selector-button{margin-right: 12px; padding: 9px 14px; border: 0; border-radius: 3px; background: var(--navy); color: #fff; font: inherit; font-weight: 650; cursor: pointer;}\n.wb-site .wbi-3275a1153ca6 .field-error{margin-top: 5px; color: #a51c0c; font-size: 14px; font-weight: 600;}\n.wb-site .wbi-3275a1153ca6 .field-error:empty{display: none;}\n.wb-site .wbi-3275a1153ca6 .form-grid{display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 20px;}\n.wb-site .wbi-3275a1153ca6 .form-grid .full{grid-column: 1 / -1;}\n.wb-site .wbi-3275a1153ca6 .card{padding: clamp(18px, 2.4cqw, 30px); border: 1px solid var(--line); border-radius: var(--radius); background: #fff;}\n.wb-site .wbi-3275a1153ca6 .card > h3{font-size: 20px;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1153ca6 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1153ca6 .two-col{grid-template-columns: minmax(0, 1fr);}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1153ca6 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1153ca6 .product-grid:not(.is-list) .product-body p{display: none;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a1153ca6 .form-grid{grid-template-columns: minmax(0, 1fr);}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1153ca6 *, .wb-site .wbi-3275a1153ca6 *::before, .wb-site .wbi-3275a1153ca6 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1153ca6{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1153ca6",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Send a quick enquiry"
      },
      {
       "id": "t1",
       "label": "Label",
       "value": "Customer name"
      },
      {
       "id": "t2",
       "label": "Label",
       "value": "Company name"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t4",
       "label": "Label",
       "value": "Mobile number"
      },
      {
       "id": "t5",
       "label": "Label",
       "value": "Email address"
      },
      {
       "id": "t6",
       "label": "Label",
       "value": "Product requirement"
      },
      {
       "id": "t7",
       "label": "Label",
       "value": "Required quantity"
      },
      {
       "id": "t8",
       "label": "Label",
       "value": "Delivery location"
      },
      {
       "id": "t9",
       "label": "Label",
       "value": "Additional requirements"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t11",
       "label": "Button",
       "value": "Send enquiry"
      },
      {
       "id": "t12",
       "label": "Heading",
       "value": "Common questions"
      },
      {
       "id": "t13",
       "label": "Question",
       "value": "Are prices shown on the website?"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Products are quoted by quantity, specification and delivery location. Add items to your quote basket and submit them together to ask for a price."
      },
      {
       "id": "t15",
       "label": "Question",
       "value": "Can I request several products in one enquiry?"
      },
      {
       "id": "t16",
       "label": "Paragraph",
       "value": "Yes. Add every product to the quote basket, set the quantity and unit for each one, then submit a single request."
      },
      {
       "id": "t17",
       "label": "Question",
       "value": "Can I send a BOQ instead of choosing products?"
      },
      {
       "id": "t18",
       "label": "Paragraph",
       "value": "Yes. The bulk enquiry page accepts a typed list or an attached document."
      },
      {
       "id": "t19",
       "label": "Question",
       "value": "Can homeowners send an enquiry for a small quantity?"
      },
      {
       "id": "t20",
       "label": "Paragraph",
       "value": "Yes. Enter the quantity you need. The team will confirm whether a minimum order applies."
      },
      {
       "id": "t21",
       "label": "Question",
       "value": "Do I pay online?"
      },
      {
       "id": "t22",
       "label": "Paragraph",
       "value": "No. The website collects your requirements only. Payment and delivery terms are agreed with you after the quotation."
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "about": [
   {
    "id": "1712c55f-a078-450a-8b29-dafd1b2f9792",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "About Cochin Material Depot",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"page-head has-image\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/materials-depot.jpg\" alt=\"\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"wrap\">\n    <h1 data-wb-text-id=\"t0\">About Cochin Material Depot</h1>\n    <p data-wb-text-id=\"t1\">Construction and interior materials for professional projects and individual homes.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a170cb9b{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a170cb9b *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a170cb9b{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a170cb9b h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a170cb9b h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a170cb9b p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a170cb9b img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a170cb9b :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a170cb9b .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a170cb9b .page-head{position: relative; isolation: isolate; overflow: hidden; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a170cb9b .page-head h1{color: #fff;}\n.wb-site .wbi-3275a170cb9b .page-head p{margin-top: 12px; color: #dbe2f0;}\n.wb-site .wbi-3275a170cb9b .page-head .wrap{padding-block: clamp(30px, 4cqw, 54px);}\n.wb-site .wbi-3275a170cb9b .page-head.has-image > img{position: absolute; z-index: -2; inset: 0; width: 100%; height: 100%; object-fit: cover;}\n.wb-site .wbi-3275a170cb9b .page-head.has-image::after{content: \"\"; position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg, rgba(10, 27, 61, .96) 22%, rgba(16, 41, 90, .28));}\n.wb-site .wbi-3275a170cb9b .page-head.has-image .wrap{padding-block: clamp(58px, 8cqw, 116px);}\n.wb-site .wbi-3275a170cb9b .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a170cb9b .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a170cb9b .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a170cb9b .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a170cb9b *, .wb-site .wbi-3275a170cb9b *::before, .wb-site .wbi-3275a170cb9b *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a170cb9b{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a170cb9b",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "About Cochin Material Depot"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Construction and interior materials for professional projects and individual homes."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/materials-depot.jpg"
      }
     ]
    }
   },
   {
    "id": "a3513996-8e69-44d7-9fb0-f986be706ef1",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "One place to source the whole project",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"two-col\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">One place to source the whole project</h2>\n    <p class=\"lead\" style=\"margin-top: 18px\" data-wb-text-id=\"t1\">A project rarely needs one product. Boards need laminate, adhesive, hinges and handles. Ceilings need channels, sheets and fixings. We bring these materials into one catalogue, so you can request them together.</p>\n    <p style=\"margin-top: 14px\" data-wb-text-id=\"t2\">Every enquiry is quoted for the items, quantities and delivery location you give us. Builders can send a complete BOQ, and homeowners can ask about a single room.</p>\n    <div class=\"btn-row\" style=\"margin-top: 26px\"><a class=\"btn\" href=\"/products\" data-wb-text-id=\"t3\">Explore Products</a><a class=\"btn btn-outline\" href=\"/contact\" data-wb-text-id=\"t4\">Contact Us</a></div>\n  </div>\n  <div class=\"card\" style=\"border-style: dashed\"><h3 data-wb-text-id=\"t5\">Company story</h3><p class=\"muted\" style=\"margin-top: 10px\" data-wb-text-id=\"t6\">Add confirmed details here: year of establishment, ownership, team, warehouse and service area. No claims have been made in this template.</p></div>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a136f5e0{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a136f5e0 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a136f5e0{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a136f5e0 h2, .wb-site .wbi-3275a136f5e0 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a136f5e0 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a136f5e0 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a136f5e0 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a136f5e0 a{color: inherit;}\n.wb-site .wbi-3275a136f5e0 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a136f5e0 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a136f5e0 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a136f5e0 .lead{font-size: 18px;}\n.wb-site .wbi-3275a136f5e0 .muted{color: var(--muted);}\n.wb-site .wbi-3275a136f5e0 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a136f5e0 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a136f5e0 .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a136f5e0 .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a136f5e0 .btn-row{display: flex; flex-wrap: wrap; gap: 12px;}\n.wb-site .wbi-3275a136f5e0 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a136f5e0 .two-col{display: grid; grid-template-columns: 7fr 5fr; gap: clamp(26px, 4cqw, 60px); align-items: start;}\n.wb-site .wbi-3275a136f5e0 .card{padding: clamp(18px, 2.4cqw, 30px); border: 1px solid var(--line); border-radius: var(--radius); background: #fff;}\n.wb-site .wbi-3275a136f5e0 .card > h3{font-size: 20px;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a136f5e0 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a136f5e0 .two-col{grid-template-columns: minmax(0, 1fr);}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a136f5e0 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a136f5e0 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a136f5e0 *, .wb-site .wbi-3275a136f5e0 *::before, .wb-site .wbi-3275a136f5e0 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a136f5e0{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a136f5e0",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "One place to source the whole project"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "A project rarely needs one product. Boards need laminate, adhesive, hinges and handles. Ceilings need channels, sheets and fixings. We bring these materials into one catalogue, so you can request them together."
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Every enquiry is quoted for the items, quantities and delivery location you give us. Builders can send a complete BOQ, and homeowners can ask about a single room."
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Explore Products"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Contact Us"
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Company story"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Add confirmed details here: year of establishment, ownership, team, warehouse and service area. No claims have been made in this template."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "5288c638-d560-4d35-9112-d12eb0c5d966",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Wholesale and retail, side by side",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section bg-light\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Wholesale and retail, side by side</h2>\n    \n  </div>\n  \n</div>\n<div class=\"category-list\">\n  <div class=\"category-row\"><img src=\"{{CMD_ASSETS}}/images/industries/contractors.jpg\" alt=\"Scaffolding on a building site\" width=\"1080\" height=\"720\" data-wb-media-key=\"m0\"><div><h3 data-wb-text-id=\"t1\">Business customers</h3><p data-wb-text-id=\"t2\">Builders, contractors, architects, interior designers, dealers, furniture makers and procurement teams.</p><a class=\"text-link\" href=\"/bulk-enquiry\" data-wb-text-id=\"t3\">Send a bulk enquiry</a></div></div>\n  <div class=\"category-row\"><img src=\"{{CMD_ASSETS}}/images/industries/homeowners.jpg\" alt=\"Two-storey family house\" width=\"1080\" height=\"720\" data-wb-media-key=\"m1\"><div><h3 data-wb-text-id=\"t4\">Individual customers</h3><p data-wb-text-id=\"t5\">Homeowners building, renovating or finishing a single room with smaller quantities.</p><a class=\"text-link\" href=\"/products\" data-wb-text-id=\"t6\">Browse products</a></div></div>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1de6e93{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1de6e93 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1de6e93{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1de6e93 h2, .wb-site .wbi-3275a1de6e93 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1de6e93 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1de6e93 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1de6e93 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1de6e93 a{color: inherit;}\n.wb-site .wbi-3275a1de6e93 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1de6e93 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1de6e93 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1de6e93 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1de6e93 .bg-light{background: var(--light);}\n.wb-site .wbi-3275a1de6e93 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a1de6e93 .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a1de6e93 .category-list{display: grid; grid-template-columns: 1fr 1fr; gap: 18px;}\n.wb-site .wbi-3275a1de6e93 .category-row{display: grid; grid-template-columns: 210px 1fr; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff;}\n.wb-site .wbi-3275a1de6e93 .category-row img{width: 100%; height: 100%; min-height: 190px; object-fit: cover;}\n.wb-site .wbi-3275a1de6e93 .category-row > div{padding: 20px;}\n.wb-site .wbi-3275a1de6e93 .category-row p{margin-block: 7px 8px; color: var(--muted); font-size: 15px;}\n.wb-site .wbi-3275a1de6e93 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1de6e93 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1de6e93 .category-list{grid-template-columns: minmax(0, 1fr);}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1de6e93 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1de6e93 .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a1de6e93 .category-row{grid-template-columns: 116px 1fr;}\n.wb-site .wbi-3275a1de6e93 .category-row > div{padding: 14px;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1de6e93 *, .wb-site .wbi-3275a1de6e93 *::before, .wb-site .wbi-3275a1de6e93 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1de6e93{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1de6e93",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Wholesale and retail, side by side"
      },
      {
       "id": "t1",
       "label": "Subheading",
       "value": "Business customers"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Builders, contractors, architects, interior designers, dealers, furniture makers and procurement teams."
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Send a bulk enquiry"
      },
      {
       "id": "t4",
       "label": "Subheading",
       "value": "Individual customers"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Homeowners building, renovating or finishing a single room with smaller quantities."
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Browse products"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/contractors.jpg",
       "alt": "Scaffolding on a building site"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/homeowners.jpg",
       "alt": "Two-storey family house"
      }
     ]
    }
   },
   {
    "id": "a3fcb713-8eba-4e99-aced-97be6ba15741",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "How it works",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section bg-yellow\">\n  <div class=\"wrap\">\n    <div class=\"section-head\"><h2 data-wb-text-id=\"t0\">How it works</h2></div>\n    <ol class=\"process\">\n      <li><span class=\"process-icon\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg></span><h3 data-wb-text-id=\"t1\">Browse</h3><p data-wb-text-id=\"t2\">Find products and choose sizes, colours and finishes.</p></li>\n      <li><span class=\"process-icon\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"1\"></rect><path d=\"M8.500 7h7M9 12h0M12 12h0M15 12h0M9 16h0M12 16h0M15 16h0\"></path></svg></span><h3 data-wb-text-id=\"t3\">Set quantities</h3><p data-wb-text-id=\"t4\">Enter the quantity and unit for each item.</p></li>\n      <li><span class=\"process-icon\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M21 3 3 10l7 3 3 7zM21 3 10 13\"></path></svg></span><h3 data-wb-text-id=\"t5\">Submit</h3><p data-wb-text-id=\"t6\">Send the basket as one quotation request.</p></li>\n      <li><span class=\"process-icon\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 2h9l4 4v16H6zM15 2v4h4M9 11h7M9 15h7M9 19h4\"></path></svg></span><h3 data-wb-text-id=\"t7\">Receive a quotation</h3><p data-wb-text-id=\"t8\">Our team replies with a customised quotation.</p></li>\n    </ol>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a184bee0{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a184bee0 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a184bee0{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a184bee0 h2, .wb-site .wbi-3275a184bee0 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a184bee0 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a184bee0 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a184bee0 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a184bee0 ol{list-style: none; margin: 0; padding: 0;}\n.wb-site .wbi-3275a184bee0 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a184bee0 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a184bee0 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a184bee0 .bg-yellow{background: var(--yellow);}\n.wb-site .wbi-3275a184bee0 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a184bee0 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a184bee0 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a184bee0 .process{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; counter-reset: step;}\n.wb-site .wbi-3275a184bee0 .process li{position: relative; counter-increment: step;}\n.wb-site .wbi-3275a184bee0 .process li:not(:last-child)::after{content: \"\"; position: absolute; left: 84px; right: -14px; top: 35px; border-top: 3px dashed var(--navy);}\n.wb-site .wbi-3275a184bee0 .process-icon{display: grid; place-items: center; width: 72px; height: 72px; border-radius: var(--radius); background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a184bee0 .process-icon .icon{width: 34px; height: 34px;}\n.wb-site .wbi-3275a184bee0 .process h3{margin-top: 16px; font-size: 20px;}\n.wb-site .wbi-3275a184bee0 .process h3::before{content: counter(step) \". \";}\n.wb-site .wbi-3275a184bee0 .process p{margin-top: 5px; color: var(--ink);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a184bee0 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a184bee0 .process{grid-template-columns: 1fr 1fr;}\n.wb-site .wbi-3275a184bee0 .process li:nth-child(2)::after{display: none;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a184bee0 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a184bee0 .product-grid:not(.is-list) .product-body p{display: none;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a184bee0 .process{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a184bee0 .process li{display: grid; grid-template-columns: 72px 1fr; column-gap: 16px;}\n.wb-site .wbi-3275a184bee0 .process li::after{display: none;}\n.wb-site .wbi-3275a184bee0 .process h3{margin-top: 4px;}\n.wb-site .wbi-3275a184bee0 .process-icon{grid-row: 1 / 3;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a184bee0 *, .wb-site .wbi-3275a184bee0 *::before, .wb-site .wbi-3275a184bee0 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a184bee0{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a184bee0",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "How it works"
      },
      {
       "id": "t1",
       "label": "Subheading",
       "value": "Browse"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Find products and choose sizes, colours and finishes."
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "Set quantities"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Enter the quantity and unit for each item."
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Submit"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Send the basket as one quotation request."
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Receive a quotation"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Our team replies with a customised quotation."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "47fb750c-f799-4af7-84ef-6c2129bc4839",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Why choose us",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"benefits\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/materials-depot.jpg\" alt=\"Pallets of cement and stacked bricks in a covered yard\" width=\"1280\" height=\"960\" data-wb-media-key=\"m0\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Why choose us</h2>\n    <div class=\"benefit-list\">\n      <div><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z\"></path></svg><h3 data-wb-text-id=\"t1\">Wide product selection</h3><p data-wb-text-id=\"t2\">Structure, interiors, fittings and finishes in one catalogue.</p></div>\n      <div><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 12V3h9l9 9-9 9z\"></path><circle cx=\"7.500\" cy=\"7.500\" r=\"1.300\"></circle></svg><h3 data-wb-text-id=\"t3\">Wholesale and retail enquiries</h3><p data-wb-text-id=\"t4\">Ask for a full load or a single box.</p></div>\n      <div><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 2h9l4 4v16H6zM15 2v4h4M9 11h7M9 15h7M9 19h4\"></path></svg><h3 data-wb-text-id=\"t5\">Customised quotations</h3><p data-wb-text-id=\"t6\">Priced for your items, quantity and location.</p></div>\n      <div><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg><h3 data-wb-text-id=\"t7\">Project-based sourcing</h3><p data-wb-text-id=\"t8\">Send one list for the whole project.</p></div>\n      <div><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 4h16v12H10l-5 4v-4H4zM8 9h8M8 12h5\"></path></svg><h3 data-wb-text-id=\"t9\">Dedicated customer assistance</h3><p data-wb-text-id=\"t10\">Ask about a product by form, phone or WhatsApp.</p></div>\n      <div><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg><h3 data-wb-text-id=\"t11\">Convenient product discovery</h3><p data-wb-text-id=\"t12\">Search and filter by material, size and finish.</p></div>\n    </div>\n  </div>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1a6f3bd{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1a6f3bd *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1a6f3bd{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1a6f3bd h2, .wb-site .wbi-3275a1a6f3bd h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1a6f3bd h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1a6f3bd h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1a6f3bd p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1a6f3bd img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1a6f3bd :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1a6f3bd .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1a6f3bd .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1a6f3bd .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1a6f3bd .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1a6f3bd .benefits{display: grid; grid-template-columns: 5fr 7fr; gap: clamp(26px, 4cqw, 60px);}\n.wb-site .wbi-3275a1a6f3bd .benefits > img{width: 100%; height: 100%; min-height: 280px; object-fit: cover; border-radius: var(--radius);}\n.wb-site .wbi-3275a1a6f3bd .benefit-list{display: grid; grid-template-columns: 1fr 1fr; gap: 26px 34px; margin-top: 30px;}\n.wb-site .wbi-3275a1a6f3bd .benefit-list .icon{width: 32px; height: 32px; margin-bottom: 9px; color: var(--orange-text);}\n.wb-site .wbi-3275a1a6f3bd .benefit-list p{margin-top: 4px; color: var(--muted);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1a6f3bd .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1a6f3bd .benefits{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1a6f3bd .benefits > img{max-height: 360px;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1a6f3bd .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1a6f3bd .product-grid:not(.is-list) .product-body p{display: none;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a1a6f3bd .benefit-list{grid-template-columns: minmax(0, 1fr);}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1a6f3bd *, .wb-site .wbi-3275a1a6f3bd *::before, .wb-site .wbi-3275a1a6f3bd *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1a6f3bd{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1a6f3bd",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Why choose us"
      },
      {
       "id": "t1",
       "label": "Subheading",
       "value": "Wide product selection"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Structure, interiors, fittings and finishes in one catalogue."
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "Wholesale and retail enquiries"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Ask for a full load or a single box."
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Customised quotations"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Priced for your items, quantity and location."
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Project-based sourcing"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Send one list for the whole project."
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Dedicated customer assistance"
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "Ask about a product by form, phone or WhatsApp."
      },
      {
       "id": "t11",
       "label": "Subheading",
       "value": "Convenient product discovery"
      },
      {
       "id": "t12",
       "label": "Paragraph",
       "value": "Search and filter by material, size and finish."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/materials-depot.jpg",
       "alt": "Pallets of cement and stacked bricks in a covered yard"
      }
     ]
    }
   }
  ],
  "products": [
   {
    "id": "f92c335c-b73c-4c95-ab3c-ddafb9af14a3",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Product catalogue",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"page-head\">\n  \n  <div class=\"wrap\">\n    <h1 data-wb-text-id=\"t0\">Product catalogue</h1>\n    <p data-wb-text-id=\"t1\">Filter by material, size and finish, then add items to your quote basket.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1ce28a4{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1ce28a4 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1ce28a4{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1ce28a4 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1ce28a4 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1ce28a4 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1ce28a4 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1ce28a4 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1ce28a4 .page-head{position: relative; isolation: isolate; overflow: hidden; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1ce28a4 .page-head h1{color: #fff;}\n.wb-site .wbi-3275a1ce28a4 .page-head p{margin-top: 12px; color: #dbe2f0;}\n.wb-site .wbi-3275a1ce28a4 .page-head .wrap{padding-block: clamp(30px, 4cqw, 54px);}\n.wb-site .wbi-3275a1ce28a4 .page-head.has-image::after{content: \"\"; position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg, rgba(10, 27, 61, .96) 22%, rgba(16, 41, 90, .28));}\n.wb-site .wbi-3275a1ce28a4 .page-head.has-image .wrap{padding-block: clamp(58px, 8cqw, 116px);}\n.wb-site .wbi-3275a1ce28a4 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1ce28a4 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1ce28a4 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1ce28a4 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1ce28a4 *, .wb-site .wbi-3275a1ce28a4 *::before, .wb-site .wbi-3275a1ce28a4 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1ce28a4{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1ce28a4",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Product catalogue"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Filter by material, size and finish, then add items to your quote basket."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "359e589a-b6c8-4227-a04e-4e26b4366a58",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "PVC Interior Box",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap catalogue\">\n    <details class=\"filters\" open=\"\">\n      <summary data-wb-text-id=\"t0\">Filters</summary>\n      <div class=\"field\" style=\"margin-bottom: 14px\"><label data-wb-text-id=\"t1\">Search products</label><input type=\"search\" placeholder=\"Name, material or size\" data-wb-products-search=\"\" data-wb-products-for=\"products-1\"></div>\n\n\n\n\n\n\n    </details>\n    <div>\n<div class=\"toolbar\">\n  \n  <div>\n    \n    <select aria-label=\"Sort products\" data-wb-products-sort=\"\" data-wb-products-for=\"products-1\"><option value=\"\" data-wb-text-id=\"t2\">Featured</option><option value=\"lo\" data-wb-text-id=\"t3\">Price: low to high</option><option value=\"hi\" data-wb-text-id=\"t4\">Price: high to low</option></select>\n    \n  </div>\n</div>\n<div class=\"chips\" data-wb-products-chips=\"\" data-wb-products-for=\"products-1\"><button type=\"button\" aria-pressed=\"true\" data-wb-text-id=\"t5\">All</button></div>\n<div class=\"product-grid\" data-wb-products=\"products-1\" data-wb-products-detail=\"/product\" data-wb-products-group=\"*\">\n<article class=\"product-card\" data-wb-product-card=\"\">\n  <a class=\"product-image\" href=\"/product/pvc-interior-box\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t6\">PVC Products &amp; Boxes</span>\n    <h3><a href=\"/product/pvc-interior-box\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t7\">PVC Interior Box</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t8\">Lidded PVC box with knock-out entries on every side.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t9\">Unit: Pieces or Cartons</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t10\">₹45</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t11\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t12\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t13\">Request quote</button><a class=\"text-link\" href=\"/product/pvc-interior-box\" data-wb-product-link=\"\" data-wb-text-id=\"t14\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/pvc-junction-box\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t15\">PVC Products &amp; Boxes</span>\n    <h3><a href=\"/product/pvc-junction-box\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t16\">PVC Junction Box</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t17\">Stackable junction boxes in mixed sizes.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t18\">Unit: Pieces or Cartons</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t19\">₹35</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t20\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t21\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t22\">Request quote</button><a class=\"text-link\" href=\"/product/pvc-junction-box\" data-wb-product-link=\"\" data-wb-text-id=\"t23\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/pvc-cable-trunking\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-trunking-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t24\">PVC Products &amp; Boxes</span>\n    <h3><a href=\"/product/pvc-cable-trunking\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t25\">PVC Cable Trunking</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t26\">Open-channel trunking for surface cable runs.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t27\">Unit: Lengths or Metres</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t28\">₹120</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t29\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t30\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t31\">Request quote</button><a class=\"text-link\" href=\"/product/pvc-cable-trunking\" data-wb-product-link=\"\" data-wb-text-id=\"t32\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/pvc-pipe\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-pipes-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t33\">PVC Products &amp; Boxes</span>\n    <h3><a href=\"/product/pvc-pipe\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t34\">PVC Pipe</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t35\">Straight pipe lengths with matching bends.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t36\">Unit: Lengths or Metres</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t37\">₹260</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t38\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t39\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t40\">Request quote</button><a class=\"text-link\" href=\"/product/pvc-pipe\" data-wb-product-link=\"\" data-wb-text-id=\"t41\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/stone-look-wall-slab\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m4\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t42\">Interior Materials</span>\n    <h3><a href=\"/product/stone-look-wall-slab\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t43\">Stone-Look Wall Slab</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t44\">Large-format slab with natural stone veining.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t45\">Unit: Square feet or Boxes</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t46\">₹95</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t47\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t48\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t49\">Request quote</button><a class=\"text-link\" href=\"/product/stone-look-wall-slab\" data-wb-product-link=\"\" data-wb-text-id=\"t50\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/vitrified-floor-tile\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m5\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t51\">Interior Materials</span>\n    <h3><a href=\"/product/vitrified-floor-tile\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t52\">Vitrified Floor Tile</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t53\">Square floor tile with a polished face.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t54\">Unit: Square feet or Boxes</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t55\">₹65</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t56\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t57\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t58\">Request quote</button><a class=\"text-link\" href=\"/product/vitrified-floor-tile\" data-wb-product-link=\"\" data-wb-text-id=\"t59\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/interior-exterior-paint\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/paints-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m6\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t60\">Interior Materials</span>\n    <h3><a href=\"/product/interior-exterior-paint\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t61\">Interior &amp; Exterior Paint</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t62\">Water-based paint in bucket and tin sizes.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t63\">Unit: Buckets or Litres</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t64\">₹2,450</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t65\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t66\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t67\">Request quote</button><a class=\"text-link\" href=\"/product/interior-exterior-paint\" data-wb-product-link=\"\" data-wb-text-id=\"t68\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/waterproof-coating\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/paints-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m7\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t69\">Interior Materials</span>\n    <h3><a href=\"/product/waterproof-coating\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t70\">Waterproof Coating</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t71\">Flexible coating for wet areas and terraces.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t72\">Unit: Buckets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t73\">₹3,200</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t74\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t75\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t76\">Request quote</button><a class=\"text-link\" href=\"/product/waterproof-coating\" data-wb-product-link=\"\" data-wb-text-id=\"t77\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/bwp-plywood\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/plywood-timber-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m8\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t78\">Plywood &amp; Boards</span>\n    <h3><a href=\"/product/bwp-plywood\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t79\">BWP Plywood</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t80\">Boiling-water-proof plywood for kitchens and wet areas.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t81\">Unit: Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t82\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t83\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\" data-wb-text-id=\"t84\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" data-wb-text-id=\"t85\">Request quote</button><a class=\"text-link\" href=\"/product/bwp-plywood\" data-wb-product-link=\"\" data-wb-text-id=\"t86\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/veneered-mdf-board\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m9\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t87\">Plywood &amp; Boards</span>\n    <h3><a href=\"/product/veneered-mdf-board\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t88\">Veneered MDF Board</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t89\">Smooth MDF core with a wood veneer face.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t90\">Unit: Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t91\">₹2,800</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t92\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t93\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t94\">Request quote</button><a class=\"text-link\" href=\"/product/veneered-mdf-board\" data-wb-product-link=\"\" data-wb-text-id=\"t95\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/plain-mdf-board\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m10\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t96\">Plywood &amp; Boards</span>\n    <h3><a href=\"/product/plain-mdf-board\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t97\">Plain MDF Board</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t98\">Uniform board for routing, painting and lamination.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t99\">Unit: Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t100\">₹1,350</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t101\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t102\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t103\">Request quote</button><a class=\"text-link\" href=\"/product/plain-mdf-board\" data-wb-product-link=\"\" data-wb-text-id=\"t104\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/shuttering-boards-timber\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/plywood-timber-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m11\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t105\">Plywood &amp; Boards</span>\n    <h3><a href=\"/product/shuttering-boards-timber\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t106\">Shuttering Boards &amp; Timber</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t107\">Boards and planed timber for concrete formwork.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t108\">Unit: Sheets or Cubic feet</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t109\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t110\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\" data-wb-text-id=\"t111\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" data-wb-text-id=\"t112\">Request quote</button><a class=\"text-link\" href=\"/product/shuttering-boards-timber\" data-wb-product-link=\"\" data-wb-text-id=\"t113\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/decorative-laminate-sheet\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m12\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t114\">Laminates &amp; Decorative Panels</span>\n    <h3><a href=\"/product/decorative-laminate-sheet\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t115\">Decorative Laminate Sheet</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t116\">Wood, solid and marble looks for furniture faces.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t117\">Unit: Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t118\">₹1,100</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t119\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t120\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t121\">Request quote</button><a class=\"text-link\" href=\"/product/decorative-laminate-sheet\" data-wb-product-link=\"\" data-wb-text-id=\"t122\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/laminate-colour-set\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m13\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t123\">Laminates &amp; Decorative Panels</span>\n    <h3><a href=\"/product/laminate-colour-set\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t124\">Laminate Colour Set</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t125\">Compare finishes before ordering full sheets.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t126\">Unit: Sets or Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t127\">₹450</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t128\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t129\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t130\">Request quote</button><a class=\"text-link\" href=\"/product/laminate-colour-set\" data-wb-product-link=\"\" data-wb-text-id=\"t131\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/fluted-wall-panel\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/wall-panels-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m14\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t132\">Laminates &amp; Decorative Panels</span>\n    <h3><a href=\"/product/fluted-wall-panel\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t133\">Fluted Wall Panel</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t134\">Ribbed panel that adds depth to feature walls.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t135\">Unit: Panels or Square feet</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t136\">₹180</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t137\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t138\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t139\">Request quote</button><a class=\"text-link\" href=\"/product/fluted-wall-panel\" data-wb-product-link=\"\" data-wb-text-id=\"t140\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/decorative-panel\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/wall-panels-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m15\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t141\">Laminates &amp; Decorative Panels</span>\n    <h3><a href=\"/product/decorative-panel\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t142\">Decorative Panel</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t143\">Coordinated panel finishes for walls and counters.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t144\">Unit: Sheets or Panels</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t145\">₹1,650</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t146\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t147\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t148\">Request quote</button><a class=\"text-link\" href=\"/product/decorative-panel\" data-wb-product-link=\"\" data-wb-text-id=\"t149\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/cabinet-handles-hinges\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m16\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t150\">Hardware &amp; Fittings</span>\n    <h3><a href=\"/product/cabinet-handles-hinges\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t151\">Cabinet Handles &amp; Hinges</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t152\">Handles, knobs and hinges in four finishes.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t153\">Unit: Pieces or Sets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t154\">₹180</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t155\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t156\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t157\">Request quote</button><a class=\"text-link\" href=\"/product/cabinet-handles-hinges\" data-wb-product-link=\"\" data-wb-text-id=\"t158\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/hardware-fittings\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/bolts-fixings-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m17\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t159\">Hardware &amp; Fittings</span>\n    <h3><a href=\"/product/hardware-fittings\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t160\">Hardware Fittings</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t161\">Assorted bolts, nuts and washers.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t162\">Unit: Pieces or Packs</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t163\">₹25</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t164\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t165\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t166\">Request quote</button><a class=\"text-link\" href=\"/product/hardware-fittings\" data-wb-product-link=\"\" data-wb-text-id=\"t167\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/hex-bolt\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/bolts-fixings-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m18\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t168\">Hardware &amp; Fittings</span>\n    <h3><a href=\"/product/hex-bolt\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t169\">Hex Bolt</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t170\">Hexagon head bolts for structural connections.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t171\">Unit: Pieces or Kilograms</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t172\">₹12</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t173\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t174\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t175\">Request quote</button><a class=\"text-link\" href=\"/product/hex-bolt\" data-wb-product-link=\"\" data-wb-text-id=\"t176\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/cover-blocks-spacers\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m19\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t177\">Construction Accessories</span>\n    <h3><a href=\"/product/cover-blocks-spacers\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t178\">Cover Blocks &amp; Spacers</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t179\">Keep reinforcement at the correct cover.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t180\">Unit: Pieces or Bags</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t181\">₹6</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t182\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t183\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t184\">Request quote</button><a class=\"text-link\" href=\"/product/cover-blocks-spacers\" data-wb-product-link=\"\" data-wb-text-id=\"t185\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/binding-wire\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m20\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t186\">Construction Accessories</span>\n    <h3><a href=\"/product/binding-wire\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t187\">Binding Wire</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t188\">Soft wire for tying reinforcement.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t189\">Unit: Kilograms or Coils</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t190\">₹95</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t191\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t192\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t193\">Request quote</button><a class=\"text-link\" href=\"/product/binding-wire\" data-wb-product-link=\"\" data-wb-text-id=\"t194\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/welded-wire-mesh\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/wire-mesh-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m21\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t195\">Construction Accessories</span>\n    <h3><a href=\"/product/welded-wire-mesh\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t196\">Welded Wire Mesh</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t197\">Flat mesh sheets for slabs and screeds.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t198\">Unit: Sheets or Square feet</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t199\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t200\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\" data-wb-text-id=\"t201\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" data-wb-text-id=\"t202\">Request quote</button><a class=\"text-link\" href=\"/product/welded-wire-mesh\" data-wb-product-link=\"\" data-wb-text-id=\"t203\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/wood-adhesive\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m22\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t204\">Adhesives &amp; Sealants</span>\n    <h3><a href=\"/product/wood-adhesive\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t205\">Wood Adhesive</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t206\">White adhesive for plywood, laminate and joinery.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t207\">Unit: Packs or Buckets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t208\">₹420</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t209\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t210\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t211\">Request quote</button><a class=\"text-link\" href=\"/product/wood-adhesive\" data-wb-product-link=\"\" data-wb-text-id=\"t212\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/silicone-acrylic-sealant\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m23\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t213\">Adhesives &amp; Sealants</span>\n    <h3><a href=\"/product/silicone-acrylic-sealant\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t214\">Silicone &amp; Acrylic Sealant</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t215\">Cartridge sealants for joints and gaps.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t216\">Unit: Cartridges or Cartons</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t217\">₹260</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t218\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t219\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t220\">Request quote</button><a class=\"text-link\" href=\"/product/silicone-acrylic-sealant\" data-wb-product-link=\"\" data-wb-text-id=\"t221\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/bonding-agent-admixture\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/construction-chemicals-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m24\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t222\">Adhesives &amp; Sealants</span>\n    <h3><a href=\"/product/bonding-agent-admixture\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t223\">Bonding Agent &amp; Admixture</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t224\">Liquid additives for concrete and repairs.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t225\">Unit: Cans</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t226\">₹550</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t227\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t228\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t229\">Request quote</button><a class=\"text-link\" href=\"/product/bonding-agent-admixture\" data-wb-product-link=\"\" data-wb-text-id=\"t230\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/gypsum-board\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m25\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t231\">Ceiling &amp; Partition Materials</span>\n    <h3><a href=\"/product/gypsum-board\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t232\">Gypsum Board</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t233\">Boards for false ceilings and dry partitions.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t234\">Unit: Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t235\">₹480</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t236\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t237\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t238\">Request quote</button><a class=\"text-link\" href=\"/product/gypsum-board\" data-wb-product-link=\"\" data-wb-text-id=\"t239\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/ceiling-partition-channel\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m26\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t240\">Ceiling &amp; Partition Materials</span>\n    <h3><a href=\"/product/ceiling-partition-channel\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t241\">Ceiling &amp; Partition Channel</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t242\">Galvanised sections for ceiling and wall frames.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t243\">Unit: Lengths or Bundles</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t244\">₹140</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t245\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t246\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t247\">Request quote</button><a class=\"text-link\" href=\"/product/ceiling-partition-channel\" data-wb-product-link=\"\" data-wb-text-id=\"t248\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/modular-switches-sockets\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m27\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t249\">Electrical Accessories</span>\n    <h3><a href=\"/product/modular-switches-sockets\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t250\">Modular Switches &amp; Sockets</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t251\">Modular plates in white and graphite.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t252\">Unit: Pieces or Sets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t253\">₹85</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t254\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t255\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t256\">Request quote</button><a class=\"text-link\" href=\"/product/modular-switches-sockets\" data-wb-product-link=\"\" data-wb-text-id=\"t257\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/copper-building-wire\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/copper-wire-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m28\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t258\">Electrical Accessories</span>\n    <h3><a href=\"/product/copper-building-wire\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t259\">Copper Building Wire</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t260\">Insulated copper wire in five colours.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t261\">Unit: Coils</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t262\">₹1,950</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t263\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t264\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t265\">Request quote</button><a class=\"text-link\" href=\"/product/copper-building-wire\" data-wb-product-link=\"\" data-wb-text-id=\"t266\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/cement\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m29\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t267\">Other Building Materials</span>\n    <h3><a href=\"/product/cement\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t268\">Cement</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t269\">Bagged cement for concrete, masonry and plaster.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t270\">Unit: Bags or Tonnes</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t271\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t272\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\" data-wb-text-id=\"t273\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" data-wb-text-id=\"t274\">Request quote</button><a class=\"text-link\" href=\"/product/cement\" data-wb-product-link=\"\" data-wb-text-id=\"t275\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/tmt-steel-bar\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/tmt-steel-bars-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m30\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t276\">Other Building Materials</span>\n    <h3><a href=\"/product/tmt-steel-bar\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t277\">TMT Steel Bar</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t278\">Ribbed reinforcement bars by diameter and grade.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t279\">Unit: Kilograms or Tonnes</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t280\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t281\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\" data-wb-text-id=\"t282\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" data-wb-text-id=\"t283\">Request quote</button><a class=\"text-link\" href=\"/product/tmt-steel-bar\" data-wb-product-link=\"\" data-wb-text-id=\"t284\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/clay-brick\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/clay-bricks-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m31\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t285\">Other Building Materials</span>\n    <h3><a href=\"/product/clay-brick\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t286\">Clay Brick</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t287\">Fired clay bricks for load-bearing walls.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t288\">Unit: Pieces or Loads</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t289\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t290\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\" data-wb-text-id=\"t291\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" data-wb-text-id=\"t292\">Request quote</button><a class=\"text-link\" href=\"/product/clay-brick\" data-wb-product-link=\"\" data-wb-text-id=\"t293\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/aac-block\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/aac-blocks-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m32\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t294\">Other Building Materials</span>\n    <h3><a href=\"/product/aac-block\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t295\">AAC Block</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t296\">Lightweight blocks for quick partition walls.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t297\">Unit: Pieces or Cubic metres</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t298\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t299\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\">Request quote</button><a class=\"text-link\" href=\"/product/aac-block\" data-wb-product-link=\"\">View Details</a>\n    </div>\n  </div>\n</article>\n</div><p class=\"product-empty\" data-wb-products-empty=\"\" hidden=\"\">No products match your search.</p>\n<div class=\"empty-state\" data-no-results=\"\" hidden=\"\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg><h2>No matching products</h2><p>Remove a filter, or describe what you need and the team will check.</p><a class=\"btn\" href=\"/bulk-enquiry\">Describe your requirement</a></div>\n\n    </div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1a29152{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1a29152 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1a29152{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1a29152 h2, .wb-site .wbi-3275a1a29152 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1a29152 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1a29152 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1a29152 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1a29152 a{color: inherit;}\n.wb-site .wbi-3275a1a29152 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1a29152 button, .wb-site .wbi-3275a1a29152 input, .wb-site .wbi-3275a1a29152 select{font: inherit; color: inherit;}\n.wb-site .wbi-3275a1a29152 [hidden]{display: none !important;}\n.wb-site .wbi-3275a1a29152 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1a29152 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1a29152 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1a29152 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1a29152 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1a29152 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1a29152 .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a1a29152 .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a1a29152 .btn-small{min-height: 44px; padding: 8px 14px; font-size: 15px;}\n.wb-site .wbi-3275a1a29152 .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a1a29152 .product-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a1a29152 .product-card{display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; transition: box-shadow .2s;}\n.wb-site .wbi-3275a1a29152 .product-card:hover{box-shadow: 0 12px 30px rgba(10, 27, 61, .14);}\n.wb-site .wbi-3275a1a29152 .product-image{display: block; overflow: hidden; background: #d6d8da;}\n.wb-site .wbi-3275a1a29152 .product-image img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a1a29152 .product-card:hover .product-image img{transform: scale(1.035);}\n.wb-site .wbi-3275a1a29152 .product-body{flex: 1; display: flex; flex-direction: column; gap: 5px; padding: 15px 16px 16px;}\n.wb-site .wbi-3275a1a29152 .product-category{font-size: 14px; font-weight: 600; color: var(--orange-text);}\n.wb-site .wbi-3275a1a29152 .product-body h3 a{text-decoration: none;}\n.wb-site .wbi-3275a1a29152 .product-body h3 a:hover{text-decoration: underline; text-underline-offset: 3px;}\n.wb-site .wbi-3275a1a29152 .product-body p{color: var(--muted); font-size: 15px; line-height: 1.45;}\n.wb-site .wbi-3275a1a29152 .product-unit{font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a1a29152 .product-price{margin-top: auto; padding-top: 8px; font-weight: 700; color: var(--navy);}\n.wb-site .wbi-3275a1a29152 .product-actions{display: grid; gap: 8px; margin-top: 6px;}\n.wb-site .wbi-3275a1a29152 .product-actions .text-link{justify-self: start; padding-bottom: 0; font-size: 15px;}\n.wb-site .wbi-3275a1a29152 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a1a29152 .product-grid.is-list .product-card{display: grid; grid-template-columns: 230px 1fr;}\n.wb-site .wbi-3275a1a29152 .product-grid.is-list .product-image img{height: 100%;}\n.wb-site .wbi-3275a1a29152 .product-grid.is-list .product-body{display: grid; grid-template-columns: 1fr 200px; column-gap: 24px; align-content: center;}\n.wb-site .wbi-3275a1a29152 .product-grid.is-list .product-body > *{grid-column: 1; margin-top: 0;}\n.wb-site .wbi-3275a1a29152 .product-grid.is-list .product-actions{grid-column: 2; grid-row: 1 / 7; align-self: center;}\n.wb-site .wbi-3275a1a29152 .catalogue{display: grid; grid-template-columns: 250px 1fr; gap: 34px; align-items: start;}\n.wb-site .wbi-3275a1a29152 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1a29152 .filters > summary{display: none; padding: 12px 16px; border-radius: var(--radius); background: var(--light); font-weight: 700; cursor: pointer;}\n.wb-site .wbi-3275a1a29152 .toolbar{display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px;}\n.wb-site .wbi-3275a1a29152 .toolbar > div{display: flex; gap: 10px;}\n.wb-site .wbi-3275a1a29152 .toolbar select{width: auto;}\n.wb-site .wbi-3275a1a29152 .chips{display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px;}\n.wb-site .wbi-3275a1a29152 .chips button{min-height: 44px; padding: 8px 14px; border: 0; border-radius: var(--radius); background: var(--light); font-size: 15px; font-weight: 600; cursor: pointer;}\n.wb-site .wbi-3275a1a29152 .chips button:hover{background: var(--line);}\n.wb-site .wbi-3275a1a29152 .chips [aria-pressed=\"true\"]{background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1a29152 label{display: block; margin-bottom: 6px; font-size: 15px; font-weight: 620;}\n.wb-site .wbi-3275a1a29152 .field input, .wb-site .wbi-3275a1a29152 .toolbar select{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a1a29152 .toolbar select{width: auto;}\n.wb-site .wbi-3275a1a29152 .toolbar select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a1a29152 .field input::file-selector-button{margin-right: 12px; padding: 9px 14px; border: 0; border-radius: 3px; background: var(--navy); color: #fff; font: inherit; font-weight: 650; cursor: pointer;}\n.wb-site .wbi-3275a1a29152 .empty-state{display: grid; justify-items: center; gap: 14px; padding: 60px 16px; border-radius: var(--radius); background: var(--light); text-align: center;}\n.wb-site .wbi-3275a1a29152 .empty-state .icon{width: 46px; height: 46px; color: var(--orange-text);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1a29152 .product-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1a29152 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1a29152 .catalogue{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1a29152 .catalogue{gap: 12px;}\n.wb-site .wbi-3275a1a29152 .filters > summary{display: block;}\n.wb-site .wbi-3275a1a29152 .product-grid, .wb-site .wbi-3275a1a29152 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1a29152 .product-grid .product-body{padding: 12px;}\n.wb-site .wbi-3275a1a29152 .product-body h3{font-size: 16px;}\n.wb-site .wbi-3275a1a29152 .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a1a29152 .product-actions .btn{padding-inline: 6px;}\n.wb-site .wbi-3275a1a29152 .product-grid.is-list, .wb-site .wbi-3275a1a29152 .catalogue .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a1a29152 .product-grid.is-list .product-card{grid-template-columns: 110px 1fr;}\n.wb-site .wbi-3275a1a29152 .product-grid.is-list .product-body{display: flex;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1a29152 *, .wb-site .wbi-3275a1a29152 *::before, .wb-site .wbi-3275a1a29152 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1a29152{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}\n.wb-site .wbi-3275a1a29152 .product-was{display:block;color:var(--muted);font-size:.85em;font-weight:500}\n.wb-site .wbi-3275a1a29152 .product-was[hidden], .wb-site .wbi-3275a1a29152 .product-empty[hidden]{display:none}\n.wb-site .wbi-3275a1a29152 .chips [aria-pressed=true]{background:var(--navy);color:#fff;border-color:var(--navy)}",
     "scope": "wbi-3275a1a29152",
     "texts": [
      {
       "id": "t0",
       "label": "Question",
       "value": "Filters"
      },
      {
       "id": "t1",
       "label": "Label",
       "value": "Search products"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "Featured"
      },
      {
       "id": "t3",
       "label": "Option",
       "value": "Price: low to high"
      },
      {
       "id": "t4",
       "label": "Option",
       "value": "Price: high to low"
      },
      {
       "id": "t5",
       "label": "Button",
       "value": "All"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "PVC Interior Box"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Lidded PVC box with knock-out entries on every side."
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Unit: Pieces or Cartons"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "₹45"
      },
      {
       "id": "t11",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t12",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t13",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t14",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t16",
       "label": "Link",
       "value": "PVC Junction Box"
      },
      {
       "id": "t17",
       "label": "Paragraph",
       "value": "Stackable junction boxes in mixed sizes."
      },
      {
       "id": "t18",
       "label": "Text",
       "value": "Unit: Pieces or Cartons"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "₹35"
      },
      {
       "id": "t20",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t21",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t22",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t23",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t25",
       "label": "Link",
       "value": "PVC Cable Trunking"
      },
      {
       "id": "t26",
       "label": "Paragraph",
       "value": "Open-channel trunking for surface cable runs."
      },
      {
       "id": "t27",
       "label": "Text",
       "value": "Unit: Lengths or Metres"
      },
      {
       "id": "t28",
       "label": "Text",
       "value": "₹120"
      },
      {
       "id": "t29",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t30",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t31",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t32",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t33",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t34",
       "label": "Link",
       "value": "PVC Pipe"
      },
      {
       "id": "t35",
       "label": "Paragraph",
       "value": "Straight pipe lengths with matching bends."
      },
      {
       "id": "t36",
       "label": "Text",
       "value": "Unit: Lengths or Metres"
      },
      {
       "id": "t37",
       "label": "Text",
       "value": "₹260"
      },
      {
       "id": "t38",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t39",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t40",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t41",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t42",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t43",
       "label": "Link",
       "value": "Stone-Look Wall Slab"
      },
      {
       "id": "t44",
       "label": "Paragraph",
       "value": "Large-format slab with natural stone veining."
      },
      {
       "id": "t45",
       "label": "Text",
       "value": "Unit: Square feet or Boxes"
      },
      {
       "id": "t46",
       "label": "Text",
       "value": "₹95"
      },
      {
       "id": "t47",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t48",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t49",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t50",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t51",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t52",
       "label": "Link",
       "value": "Vitrified Floor Tile"
      },
      {
       "id": "t53",
       "label": "Paragraph",
       "value": "Square floor tile with a polished face."
      },
      {
       "id": "t54",
       "label": "Text",
       "value": "Unit: Square feet or Boxes"
      },
      {
       "id": "t55",
       "label": "Text",
       "value": "₹65"
      },
      {
       "id": "t56",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t57",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t58",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t59",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t60",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t61",
       "label": "Link",
       "value": "Interior & Exterior Paint"
      },
      {
       "id": "t62",
       "label": "Paragraph",
       "value": "Water-based paint in bucket and tin sizes."
      },
      {
       "id": "t63",
       "label": "Text",
       "value": "Unit: Buckets or Litres"
      },
      {
       "id": "t64",
       "label": "Text",
       "value": "₹2,450"
      },
      {
       "id": "t65",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t66",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t67",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t68",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t69",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t70",
       "label": "Link",
       "value": "Waterproof Coating"
      },
      {
       "id": "t71",
       "label": "Paragraph",
       "value": "Flexible coating for wet areas and terraces."
      },
      {
       "id": "t72",
       "label": "Text",
       "value": "Unit: Buckets"
      },
      {
       "id": "t73",
       "label": "Text",
       "value": "₹3,200"
      },
      {
       "id": "t74",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t75",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t76",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t77",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t78",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t79",
       "label": "Link",
       "value": "BWP Plywood"
      },
      {
       "id": "t80",
       "label": "Paragraph",
       "value": "Boiling-water-proof plywood for kitchens and wet areas."
      },
      {
       "id": "t81",
       "label": "Text",
       "value": "Unit: Sheets"
      },
      {
       "id": "t82",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t83",
       "label": "Button",
       "value": "Add to quote"
      },
      {
       "id": "t84",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t85",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t86",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t87",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t88",
       "label": "Link",
       "value": "Veneered MDF Board"
      },
      {
       "id": "t89",
       "label": "Paragraph",
       "value": "Smooth MDF core with a wood veneer face."
      },
      {
       "id": "t90",
       "label": "Text",
       "value": "Unit: Sheets"
      },
      {
       "id": "t91",
       "label": "Text",
       "value": "₹2,800"
      },
      {
       "id": "t92",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t93",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t94",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t95",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t96",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t97",
       "label": "Link",
       "value": "Plain MDF Board"
      },
      {
       "id": "t98",
       "label": "Paragraph",
       "value": "Uniform board for routing, painting and lamination."
      },
      {
       "id": "t99",
       "label": "Text",
       "value": "Unit: Sheets"
      },
      {
       "id": "t100",
       "label": "Text",
       "value": "₹1,350"
      },
      {
       "id": "t101",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t102",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t103",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t104",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t105",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t106",
       "label": "Link",
       "value": "Shuttering Boards & Timber"
      },
      {
       "id": "t107",
       "label": "Paragraph",
       "value": "Boards and planed timber for concrete formwork."
      },
      {
       "id": "t108",
       "label": "Text",
       "value": "Unit: Sheets or Cubic feet"
      },
      {
       "id": "t109",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t110",
       "label": "Button",
       "value": "Add to quote"
      },
      {
       "id": "t111",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t112",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t113",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t114",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t115",
       "label": "Link",
       "value": "Decorative Laminate Sheet"
      },
      {
       "id": "t116",
       "label": "Paragraph",
       "value": "Wood, solid and marble looks for furniture faces."
      },
      {
       "id": "t117",
       "label": "Text",
       "value": "Unit: Sheets"
      },
      {
       "id": "t118",
       "label": "Text",
       "value": "₹1,100"
      },
      {
       "id": "t119",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t120",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t121",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t122",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t123",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t124",
       "label": "Link",
       "value": "Laminate Colour Set"
      },
      {
       "id": "t125",
       "label": "Paragraph",
       "value": "Compare finishes before ordering full sheets."
      },
      {
       "id": "t126",
       "label": "Text",
       "value": "Unit: Sets or Sheets"
      },
      {
       "id": "t127",
       "label": "Text",
       "value": "₹450"
      },
      {
       "id": "t128",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t129",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t130",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t131",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t132",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t133",
       "label": "Link",
       "value": "Fluted Wall Panel"
      },
      {
       "id": "t134",
       "label": "Paragraph",
       "value": "Ribbed panel that adds depth to feature walls."
      },
      {
       "id": "t135",
       "label": "Text",
       "value": "Unit: Panels or Square feet"
      },
      {
       "id": "t136",
       "label": "Text",
       "value": "₹180"
      },
      {
       "id": "t137",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t138",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t139",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t140",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t141",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t142",
       "label": "Link",
       "value": "Decorative Panel"
      },
      {
       "id": "t143",
       "label": "Paragraph",
       "value": "Coordinated panel finishes for walls and counters."
      },
      {
       "id": "t144",
       "label": "Text",
       "value": "Unit: Sheets or Panels"
      },
      {
       "id": "t145",
       "label": "Text",
       "value": "₹1,650"
      },
      {
       "id": "t146",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t147",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t148",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t149",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t150",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t151",
       "label": "Link",
       "value": "Cabinet Handles & Hinges"
      },
      {
       "id": "t152",
       "label": "Paragraph",
       "value": "Handles, knobs and hinges in four finishes."
      },
      {
       "id": "t153",
       "label": "Text",
       "value": "Unit: Pieces or Sets"
      },
      {
       "id": "t154",
       "label": "Text",
       "value": "₹180"
      },
      {
       "id": "t155",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t156",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t157",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t158",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t159",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t160",
       "label": "Link",
       "value": "Hardware Fittings"
      },
      {
       "id": "t161",
       "label": "Paragraph",
       "value": "Assorted bolts, nuts and washers."
      },
      {
       "id": "t162",
       "label": "Text",
       "value": "Unit: Pieces or Packs"
      },
      {
       "id": "t163",
       "label": "Text",
       "value": "₹25"
      },
      {
       "id": "t164",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t165",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t166",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t167",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t168",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t169",
       "label": "Link",
       "value": "Hex Bolt"
      },
      {
       "id": "t170",
       "label": "Paragraph",
       "value": "Hexagon head bolts for structural connections."
      },
      {
       "id": "t171",
       "label": "Text",
       "value": "Unit: Pieces or Kilograms"
      },
      {
       "id": "t172",
       "label": "Text",
       "value": "₹12"
      },
      {
       "id": "t173",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t174",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t175",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t176",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t177",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t178",
       "label": "Link",
       "value": "Cover Blocks & Spacers"
      },
      {
       "id": "t179",
       "label": "Paragraph",
       "value": "Keep reinforcement at the correct cover."
      },
      {
       "id": "t180",
       "label": "Text",
       "value": "Unit: Pieces or Bags"
      },
      {
       "id": "t181",
       "label": "Text",
       "value": "₹6"
      },
      {
       "id": "t182",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t183",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t184",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t185",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t186",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t187",
       "label": "Link",
       "value": "Binding Wire"
      },
      {
       "id": "t188",
       "label": "Paragraph",
       "value": "Soft wire for tying reinforcement."
      },
      {
       "id": "t189",
       "label": "Text",
       "value": "Unit: Kilograms or Coils"
      },
      {
       "id": "t190",
       "label": "Text",
       "value": "₹95"
      },
      {
       "id": "t191",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t192",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t193",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t194",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t195",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t196",
       "label": "Link",
       "value": "Welded Wire Mesh"
      },
      {
       "id": "t197",
       "label": "Paragraph",
       "value": "Flat mesh sheets for slabs and screeds."
      },
      {
       "id": "t198",
       "label": "Text",
       "value": "Unit: Sheets or Square feet"
      },
      {
       "id": "t199",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t200",
       "label": "Button",
       "value": "Add to quote"
      },
      {
       "id": "t201",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t202",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t203",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t204",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t205",
       "label": "Link",
       "value": "Wood Adhesive"
      },
      {
       "id": "t206",
       "label": "Paragraph",
       "value": "White adhesive for plywood, laminate and joinery."
      },
      {
       "id": "t207",
       "label": "Text",
       "value": "Unit: Packs or Buckets"
      },
      {
       "id": "t208",
       "label": "Text",
       "value": "₹420"
      },
      {
       "id": "t209",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t210",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t211",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t212",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t213",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t214",
       "label": "Link",
       "value": "Silicone & Acrylic Sealant"
      },
      {
       "id": "t215",
       "label": "Paragraph",
       "value": "Cartridge sealants for joints and gaps."
      },
      {
       "id": "t216",
       "label": "Text",
       "value": "Unit: Cartridges or Cartons"
      },
      {
       "id": "t217",
       "label": "Text",
       "value": "₹260"
      },
      {
       "id": "t218",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t219",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t220",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t221",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t222",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t223",
       "label": "Link",
       "value": "Bonding Agent & Admixture"
      },
      {
       "id": "t224",
       "label": "Paragraph",
       "value": "Liquid additives for concrete and repairs."
      },
      {
       "id": "t225",
       "label": "Text",
       "value": "Unit: Cans"
      },
      {
       "id": "t226",
       "label": "Text",
       "value": "₹550"
      },
      {
       "id": "t227",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t228",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t229",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t230",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t231",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t232",
       "label": "Link",
       "value": "Gypsum Board"
      },
      {
       "id": "t233",
       "label": "Paragraph",
       "value": "Boards for false ceilings and dry partitions."
      },
      {
       "id": "t234",
       "label": "Text",
       "value": "Unit: Sheets"
      },
      {
       "id": "t235",
       "label": "Text",
       "value": "₹480"
      },
      {
       "id": "t236",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t237",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t238",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t239",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t240",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t241",
       "label": "Link",
       "value": "Ceiling & Partition Channel"
      },
      {
       "id": "t242",
       "label": "Paragraph",
       "value": "Galvanised sections for ceiling and wall frames."
      },
      {
       "id": "t243",
       "label": "Text",
       "value": "Unit: Lengths or Bundles"
      },
      {
       "id": "t244",
       "label": "Text",
       "value": "₹140"
      },
      {
       "id": "t245",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t246",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t247",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t248",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t249",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t250",
       "label": "Link",
       "value": "Modular Switches & Sockets"
      },
      {
       "id": "t251",
       "label": "Paragraph",
       "value": "Modular plates in white and graphite."
      },
      {
       "id": "t252",
       "label": "Text",
       "value": "Unit: Pieces or Sets"
      },
      {
       "id": "t253",
       "label": "Text",
       "value": "₹85"
      },
      {
       "id": "t254",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t255",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t256",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t257",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t258",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t259",
       "label": "Link",
       "value": "Copper Building Wire"
      },
      {
       "id": "t260",
       "label": "Paragraph",
       "value": "Insulated copper wire in five colours."
      },
      {
       "id": "t261",
       "label": "Text",
       "value": "Unit: Coils"
      },
      {
       "id": "t262",
       "label": "Text",
       "value": "₹1,950"
      },
      {
       "id": "t263",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t264",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t265",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t266",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t267",
       "label": "Text",
       "value": "Other Building Materials"
      },
      {
       "id": "t268",
       "label": "Link",
       "value": "Cement"
      },
      {
       "id": "t269",
       "label": "Paragraph",
       "value": "Bagged cement for concrete, masonry and plaster."
      },
      {
       "id": "t270",
       "label": "Text",
       "value": "Unit: Bags or Tonnes"
      },
      {
       "id": "t271",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t272",
       "label": "Button",
       "value": "Add to quote"
      },
      {
       "id": "t273",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t274",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t275",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t276",
       "label": "Text",
       "value": "Other Building Materials"
      },
      {
       "id": "t277",
       "label": "Link",
       "value": "TMT Steel Bar"
      },
      {
       "id": "t278",
       "label": "Paragraph",
       "value": "Ribbed reinforcement bars by diameter and grade."
      },
      {
       "id": "t279",
       "label": "Text",
       "value": "Unit: Kilograms or Tonnes"
      },
      {
       "id": "t280",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t281",
       "label": "Button",
       "value": "Add to quote"
      },
      {
       "id": "t282",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t283",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t284",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t285",
       "label": "Text",
       "value": "Other Building Materials"
      },
      {
       "id": "t286",
       "label": "Link",
       "value": "Clay Brick"
      },
      {
       "id": "t287",
       "label": "Paragraph",
       "value": "Fired clay bricks for load-bearing walls."
      },
      {
       "id": "t288",
       "label": "Text",
       "value": "Unit: Pieces or Loads"
      },
      {
       "id": "t289",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t290",
       "label": "Button",
       "value": "Add to quote"
      },
      {
       "id": "t291",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t292",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t293",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t294",
       "label": "Text",
       "value": "Other Building Materials"
      },
      {
       "id": "t295",
       "label": "Link",
       "value": "AAC Block"
      },
      {
       "id": "t296",
       "label": "Paragraph",
       "value": "Lightweight blocks for quick partition walls."
      },
      {
       "id": "t297",
       "label": "Text",
       "value": "Unit: Pieces or Cubic metres"
      },
      {
       "id": "t298",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t299",
       "label": "Button",
       "value": "Add to quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-2.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-trunking-1.jpg"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-pipes-1.jpg"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-2.jpg"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/paints-1.jpg"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/paints-2.jpg"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/plywood-timber-1.jpg"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg"
      },
      {
       "key": "m10",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-2.jpg"
      },
      {
       "key": "m11",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/plywood-timber-2.jpg"
      },
      {
       "key": "m12",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg"
      },
      {
       "key": "m13",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-2.jpg"
      },
      {
       "key": "m14",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/wall-panels-1.jpg"
      },
      {
       "key": "m15",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/wall-panels-2.jpg"
      },
      {
       "key": "m16",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg"
      },
      {
       "key": "m17",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/bolts-fixings-1.jpg"
      },
      {
       "key": "m18",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/bolts-fixings-2.jpg"
      },
      {
       "key": "m19",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-1.jpg"
      },
      {
       "key": "m20",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg"
      },
      {
       "key": "m21",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/wire-mesh-1.jpg"
      },
      {
       "key": "m22",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-2.jpg"
      },
      {
       "key": "m23",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg"
      },
      {
       "key": "m24",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/construction-chemicals-2.jpg"
      },
      {
       "key": "m25",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg"
      },
      {
       "key": "m26",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-2.jpg"
      },
      {
       "key": "m27",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-2.jpg"
      },
      {
       "key": "m28",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/copper-wire-1.jpg"
      },
      {
       "key": "m29",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg"
      },
      {
       "key": "m30",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tmt-steel-bars-2.jpg"
      },
      {
       "key": "m31",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/clay-bricks-1.jpg"
      },
      {
       "key": "m32",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/aac-blocks-1.jpg"
      }
     ]
    }
   }
  ],
  "product": [
   {
    "id": "66ac1f32-1c6c-4bc8-a85a-1e2954ec60c2",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Product block 1",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><nav class=\"breadcrumb wrap\" aria-label=\"Breadcrumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a> <span>/</span> <a href=\"/products\" data-wb-text-id=\"t1\">Products</a> <span>/</span> <a href=\"/products\" data-wb-pd-crumb-category=\"\" data-wb-text-id=\"t2\">PVC Products &amp; Boxes</a> <span>/</span> <span data-wb-pd-crumb=\"\" data-wb-text-id=\"t3\">PVC Interior Box</span></nav></main>",
     "css": ".wb-site .wbi-3275a1035ca3{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1035ca3 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1035ca3{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1035ca3 a{color: inherit;}\n.wb-site .wbi-3275a1035ca3 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1035ca3 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1035ca3 .breadcrumb{display: flex; flex-wrap: wrap; gap: 8px; padding-block: 16px; font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a1035ca3 .breadcrumb a{text-underline-offset: 3px;}\n.wb-site .wbi-3275a1035ca3 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1035ca3 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1035ca3 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1035ca3 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1035ca3 *, .wb-site .wbi-3275a1035ca3 *::before, .wb-site .wbi-3275a1035ca3 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1035ca3{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1035ca3",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Products"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "PVC Interior Box"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "cb1ad003-5b23-466c-b956-4c70a956cf4f",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "PVC Interior Box",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap product-detail\" style=\"padding-bottom: 70px\" data-wb-pd=\"\">\n    <div class=\"gallery\">\n      <div class=\"gallery-main\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-2.jpg\" alt=\"PVC Interior Box\" width=\"960\" height=\"720\" data-wb-pd-image=\"\" data-wb-media-key=\"m0\"></div>\n      <div class=\"gallery-thumbs\" data-wb-pd-thumbs=\"\">\n        <button type=\"button\" data-gallery=\"assets/images/products/pvc-boxes-2.jpg\" aria-pressed=\"true\" aria-label=\"Image 1\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"></button>\n        <button type=\"button\" data-gallery=\"assets/images/products/pvc-boxes-1.jpg\" aria-pressed=\"false\" aria-label=\"Image 2\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"></button>\n      </div>\n    </div>\n    <div class=\"product-info\" data-wb-pd-info=\"\">\n      <div>\n        <a class=\"product-category\" href=\"/products\" data-wb-pd-category=\"\" data-wb-text-id=\"t0\">PVC Products &amp; Boxes</a>\n        <h1 data-wb-pd-name=\"\" data-wb-text-id=\"t1\">PVC Interior Box</h1>\n        \n      </div>\n      <p data-wb-pd-desc=\"\" data-wb-text-id=\"t2\">Rigid PVC box with a screw-down lid and knock-out entries. Suits concealed and surface-mounted interior work where connections need to stay accessible.</p>\n      <p class=\"product-price lead\" data-wb-pd-price=\"\" data-wb-text-id=\"t3\">Contact for Pricing</p>\n      <div class=\"option-grid\">\n<div class=\"field\" data-wb-pd-option=\"\">\n  <label for=\"opt-size\" data-wb-text-id=\"t4\">Size</label>\n  <select id=\"opt-size\">\n    <option value=\"\" data-wb-text-id=\"t5\">Select size</option>\n    <option data-wb-text-id=\"t6\">75 × 75 mm</option>\n    <option data-wb-text-id=\"t7\">100 × 100 mm</option>\n    <option data-wb-text-id=\"t8\">150 × 150 mm</option>\n    <option data-wb-text-id=\"t9\">200 × 200 mm</option>\n  </select>\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\" data-wb-pd-option=\"\">\n  <label for=\"opt-colour\" data-wb-text-id=\"t10\">Colour</label>\n  <select id=\"opt-colour\">\n    <option value=\"\" data-wb-text-id=\"t11\">Select colour</option>\n    <option data-wb-text-id=\"t12\">White</option>\n    <option data-wb-text-id=\"t13\">Grey</option>\n  </select>\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\" data-wb-pd-unit-field=\"\">\n  <label for=\"unit\" data-wb-text-id=\"t14\">Unit</label>\n  <select id=\"unit\" name=\"unit\" data-wb-pd-unit=\"\"><option data-wb-text-id=\"t15\">Pieces</option><option data-wb-text-id=\"t16\">Cartons</option></select>\n</div>\n<div>\n  <label for=\"quantity\" data-wb-text-id=\"t17\">Required quantity</label>\n  <div class=\"quantity\"><button type=\"button\" data-step=\"-1\" aria-label=\"Decrease quantity\">−</button><input id=\"quantity\" name=\"quantity\" type=\"number\" min=\"1\" step=\"1\" value=\"100\" inputmode=\"numeric\" data-wb-pd-qty=\"\"><button type=\"button\" data-step=\"1\" aria-label=\"Increase quantity\">+</button></div>\n</div>\n      </div>\n      <div class=\"field\"><label for=\"note\" data-wb-text-id=\"t18\">Additional requirements <span class=\"optional\" data-wb-text-id=\"t19\">(optional)</span></label><textarea id=\"note\" name=\"note\" rows=\"3\" data-wb-pd-note=\"\"></textarea></div>\n      <div class=\"btn-row\"><button class=\"btn\" type=\"button\" data-wb-pd-action=\"buy\" hidden=\"\" data-wb-text-id=\"t20\">Buy now</button><button class=\"btn btn-navy\" type=\"button\" data-wb-pd-action=\"cart\" hidden=\"\" data-wb-text-id=\"t21\">Add to cart</button>\n        <button class=\"btn\" type=\"button\" data-wb-pd-action=\"quote\" data-wb-text-id=\"t22\">Request a Quote</button>\n        <button class=\"btn btn-navy\" type=\"button\" data-wb-pd-action=\"add-quote\" data-wb-text-id=\"t23\">Add to Quote</button>\n        <button class=\"btn btn-outline\" type=\"button\" data-wb-pd-action=\"whatsapp\" data-wb-text-id=\"t24\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 20l1.3-4A8.500 8.500 0 1 1 8.500 19z\"></path><path d=\"M9 8.500c0 4 2.500 6.500 6.500 6.500l.8-1.800-2.200-1.200-1 .9c-1-.5-1.700-1.200-2.200-2.200l.9-1-1.200-2.200z\"></path></svg>Enquire via WhatsApp</button>\n      </div><p class=\"field-error\" role=\"alert\" data-wb-pd-status=\"\"></p>\n    </div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1a7a3a2{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1a7a3a2 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1a7a3a2{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1a7a3a2 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1a7a3a2 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1a7a3a2 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1a7a3a2 a{color: inherit;}\n.wb-site .wbi-3275a1a7a3a2 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1a7a3a2 button, .wb-site .wbi-3275a1a7a3a2 input, .wb-site .wbi-3275a1a7a3a2 select, .wb-site .wbi-3275a1a7a3a2 textarea{font: inherit; color: inherit;}\n.wb-site .wbi-3275a1a7a3a2 [hidden]{display: none !important;}\n.wb-site .wbi-3275a1a7a3a2 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1a7a3a2 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1a7a3a2 .lead{font-size: 18px;}\n.wb-site .wbi-3275a1a7a3a2 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1a7a3a2 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1a7a3a2 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1a7a3a2 .btn-navy{background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1a7a3a2 .btn-navy:hover{background: #1d3f80;}\n.wb-site .wbi-3275a1a7a3a2 .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a1a7a3a2 .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a1a7a3a2 .btn-row{display: flex; flex-wrap: wrap; gap: 12px;}\n.wb-site .wbi-3275a1a7a3a2 .product-category{font-size: 14px; font-weight: 600; color: var(--orange-text);}\n.wb-site .wbi-3275a1a7a3a2 .product-price{margin-top: auto; padding-top: 8px; font-weight: 700; color: var(--navy);}\n.wb-site .wbi-3275a1a7a3a2 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1a7a3a2 .product-detail{display: grid; grid-template-columns: 7fr 6fr; gap: clamp(24px, 4cqw, 56px); align-items: start;}\n.wb-site .wbi-3275a1a7a3a2 .gallery-main{overflow: hidden; border-radius: var(--radius); background: #d6d8da;}\n.wb-site .wbi-3275a1a7a3a2 .gallery-main img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover;}\n.wb-site .wbi-3275a1a7a3a2 .gallery-thumbs{display: flex; gap: 10px; margin-top: 12px;}\n.wb-site .wbi-3275a1a7a3a2 .gallery-thumbs button{width: 104px; padding: 0; border: 0; border-radius: var(--radius); background: none; box-shadow: 0 0 0 1px var(--line); overflow: hidden; cursor: pointer;}\n.wb-site .wbi-3275a1a7a3a2 .gallery-thumbs [aria-pressed=\"true\"]{box-shadow: 0 0 0 3px var(--orange);}\n.wb-site .wbi-3275a1a7a3a2 .product-info{display: grid; gap: 18px;}\n.wb-site .wbi-3275a1a7a3a2 .product-info h1{font-size: clamp(28px, 3.4cqw, 42px); margin-block: 4px 8px;}\n.wb-site .wbi-3275a1a7a3a2 .option-grid{display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px;}\n.wb-site .wbi-3275a1a7a3a2 .quantity{display: inline-flex; width: 100%; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff;}\n.wb-site .wbi-3275a1a7a3a2 .quantity button{width: 48px; height: 46px; flex: none; border: 0; background: none; font-size: 22px; cursor: pointer;}\n.wb-site .wbi-3275a1a7a3a2 .quantity button:hover{background: var(--light);}\n.wb-site .wbi-3275a1a7a3a2 .quantity input{min-height: 46px !important; padding: 0 !important; border: 0 !important; border-radius: 0 !important; text-align: center; font-size: 18px !important; font-weight: 700; appearance: textfield;}\n.wb-site .wbi-3275a1a7a3a2 .quantity input::-webkit-inner-spin-button{appearance: none;}\n.wb-site .wbi-3275a1a7a3a2 label{display: block; margin-bottom: 6px; font-size: 15px; font-weight: 620;}\n.wb-site .wbi-3275a1a7a3a2 .optional{font-weight: 400; color: var(--muted);}\n.wb-site .wbi-3275a1a7a3a2 .field select, .wb-site .wbi-3275a1a7a3a2 .field textarea{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a1a7a3a2 .field select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a1a7a3a2 .field textarea{min-height: 108px; resize: vertical;}\n.wb-site .wbi-3275a1a7a3a2 .field-error{margin-top: 5px; color: #a51c0c; font-size: 14px; font-weight: 600;}\n.wb-site .wbi-3275a1a7a3a2 .field-error:empty{display: none;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1a7a3a2 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1a7a3a2 .product-detail{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1a7a3a2 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1a7a3a2 .product-grid:not(.is-list) .product-body p{display: none;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a1a7a3a2 .option-grid{gap: 12px;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1a7a3a2 *, .wb-site .wbi-3275a1a7a3a2 *::before, .wb-site .wbi-3275a1a7a3a2 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1a7a3a2 [data-wb-pd] [hidden]{display:none!important}\n.wb-site .wbi-3275a1a7a3a2{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1a7a3a2",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "PVC Interior Box"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Rigid PVC box with a screw-down lid and knock-out entries. Suits concealed and surface-mounted interior work where connections need to stay accessible."
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Contact for Pricing"
      },
      {
       "id": "t4",
       "label": "Label",
       "value": "Size"
      },
      {
       "id": "t5",
       "label": "Option",
       "value": "Select size"
      },
      {
       "id": "t6",
       "label": "Option",
       "value": "75 × 75 mm"
      },
      {
       "id": "t7",
       "label": "Option",
       "value": "100 × 100 mm"
      },
      {
       "id": "t8",
       "label": "Option",
       "value": "150 × 150 mm"
      },
      {
       "id": "t9",
       "label": "Option",
       "value": "200 × 200 mm"
      },
      {
       "id": "t10",
       "label": "Label",
       "value": "Colour"
      },
      {
       "id": "t11",
       "label": "Option",
       "value": "Select colour"
      },
      {
       "id": "t12",
       "label": "Option",
       "value": "White"
      },
      {
       "id": "t13",
       "label": "Option",
       "value": "Grey"
      },
      {
       "id": "t14",
       "label": "Label",
       "value": "Unit"
      },
      {
       "id": "t15",
       "label": "Option",
       "value": "Pieces"
      },
      {
       "id": "t16",
       "label": "Option",
       "value": "Cartons"
      },
      {
       "id": "t17",
       "label": "Label",
       "value": "Required quantity"
      },
      {
       "id": "t18",
       "label": "Label",
       "value": "Additional requirements"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t20",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t21",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t22",
       "label": "Button",
       "value": "Request a Quote"
      },
      {
       "id": "t23",
       "label": "Button",
       "value": "Add to Quote"
      },
      {
       "id": "t24",
       "label": "Button",
       "value": "Enquire via WhatsApp"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-2.jpg",
       "alt": "PVC Interior Box"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-2.jpg"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg"
      }
     ]
    }
   },
   {
    "id": "620ddde6-6023-455d-a245-d698e3d21152",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Technical specifications",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section bg-light\" data-wb-pd-specs-section=\"\">\n  <div class=\"wrap\">\n<div class=\"two-col\">\n  <div>\n    <h2 style=\"font-size: 28px; margin-bottom: 18px\" data-wb-text-id=\"t0\">Technical specifications</h2>\n    <table class=\"spec-table\"><tbody data-wb-pd-specs=\"\">\n      <tr><th scope=\"row\" data-wb-text-id=\"t1\">Product code</th><td data-wb-text-id=\"t2\">DEMO-PVC-001</td></tr>\n      <tr><th scope=\"row\" data-wb-text-id=\"t3\">Category</th><td data-wb-text-id=\"t4\">PVC Products &amp; Boxes</td></tr>\n      <tr><th scope=\"row\" data-wb-text-id=\"t5\">Brand</th><td data-wb-text-id=\"t6\">Sample Brand A</td></tr>\n      <tr><th scope=\"row\" data-wb-text-id=\"t7\">Material</th><td data-wb-text-id=\"t8\">PVC</td></tr>\n      <tr><th scope=\"row\" data-wb-text-id=\"t9\">Available sizes</th><td data-wb-text-id=\"t10\">75 × 75 mm, 100 × 100 mm, 150 × 150 mm, 200 × 200 mm</td></tr>\n      <tr><th scope=\"row\" data-wb-text-id=\"t11\">Available colours</th><td data-wb-text-id=\"t12\">White, Grey</td></tr>\n      <tr><th scope=\"row\" data-wb-text-id=\"t13\">Cover</th><td data-wb-text-id=\"t14\">Screw-fixed lid</td></tr>\n      <tr><th scope=\"row\" data-wb-text-id=\"t15\">Entries</th><td data-wb-text-id=\"t16\">Knock-outs on four sides</td></tr>\n      <tr><th scope=\"row\" data-wb-text-id=\"t17\">Unit of measurement</th><td data-wb-text-id=\"t18\">Pieces, Cartons</td></tr>\n      <tr><th scope=\"row\" data-wb-text-id=\"t19\">Minimum order quantity</th><td data-wb-text-id=\"t20\">To be confirmed</td></tr>\n    </tbody></table>\n  </div>\n  <div data-wb-pd-apps-box=\"\">\n    <h2 style=\"font-size: 28px; margin-bottom: 18px\" data-wb-text-id=\"t21\">Applications</h2>\n    <ul class=\"tick-list\" data-wb-pd-apps=\"\"><li data-wb-text-id=\"t22\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m4 12 5 5L20 6\"></path></svg>Interior wiring points</li><li data-wb-text-id=\"t23\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m4 12 5 5L20 6\"></path></svg>Concealed service access</li><li data-wb-text-id=\"t24\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m4 12 5 5L20 6\"></path></svg>Partition and ceiling work</li></ul>\n  </div>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1311897{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1311897 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1311897{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1311897 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1311897 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1311897 ul{list-style: none; margin: 0; padding: 0;}\n.wb-site .wbi-3275a1311897 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1311897 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1311897 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1311897 .bg-light{background: var(--light);}\n.wb-site .wbi-3275a1311897 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1311897 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1311897 .spec-table{width: 100%; border-collapse: collapse;}\n.wb-site .wbi-3275a1311897 .spec-table th, .wb-site .wbi-3275a1311897 .spec-table td{padding: 13px 14px 13px 0; border-top: 1px solid var(--line); text-align: left; vertical-align: top;}\n.wb-site .wbi-3275a1311897 .spec-table th{width: 38%; font-weight: 650;}\n.wb-site .wbi-3275a1311897 .tick-list li{display: flex; gap: 11px; padding-block: 11px; border-top: 1px solid var(--line);}\n.wb-site .wbi-3275a1311897 .tick-list .icon{width: 21px; height: 21px; margin-top: 2px; color: var(--orange-text);}\n.wb-site .wbi-3275a1311897 .two-col{display: grid; grid-template-columns: 7fr 5fr; gap: clamp(26px, 4cqw, 60px); align-items: start;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1311897 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1311897 .two-col{grid-template-columns: minmax(0, 1fr);}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1311897 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1311897 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1311897 *, .wb-site .wbi-3275a1311897 *::before, .wb-site .wbi-3275a1311897 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1311897{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1311897",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Technical specifications"
      },
      {
       "id": "t1",
       "label": "Table heading",
       "value": "Product code"
      },
      {
       "id": "t2",
       "label": "Table cell",
       "value": "DEMO-PVC-001"
      },
      {
       "id": "t3",
       "label": "Table heading",
       "value": "Category"
      },
      {
       "id": "t4",
       "label": "Table cell",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t5",
       "label": "Table heading",
       "value": "Brand"
      },
      {
       "id": "t6",
       "label": "Table cell",
       "value": "Sample Brand A"
      },
      {
       "id": "t7",
       "label": "Table heading",
       "value": "Material"
      },
      {
       "id": "t8",
       "label": "Table cell",
       "value": "PVC"
      },
      {
       "id": "t9",
       "label": "Table heading",
       "value": "Available sizes"
      },
      {
       "id": "t10",
       "label": "Table cell",
       "value": "75 × 75 mm, 100 × 100 mm, 150 × 150 mm, 200 × 200 mm"
      },
      {
       "id": "t11",
       "label": "Table heading",
       "value": "Available colours"
      },
      {
       "id": "t12",
       "label": "Table cell",
       "value": "White, Grey"
      },
      {
       "id": "t13",
       "label": "Table heading",
       "value": "Cover"
      },
      {
       "id": "t14",
       "label": "Table cell",
       "value": "Screw-fixed lid"
      },
      {
       "id": "t15",
       "label": "Table heading",
       "value": "Entries"
      },
      {
       "id": "t16",
       "label": "Table cell",
       "value": "Knock-outs on four sides"
      },
      {
       "id": "t17",
       "label": "Table heading",
       "value": "Unit of measurement"
      },
      {
       "id": "t18",
       "label": "Table cell",
       "value": "Pieces, Cartons"
      },
      {
       "id": "t19",
       "label": "Table heading",
       "value": "Minimum order quantity"
      },
      {
       "id": "t20",
       "label": "Table cell",
       "value": "To be confirmed"
      },
      {
       "id": "t21",
       "label": "Heading",
       "value": "Applications"
      },
      {
       "id": "t22",
       "label": "List item",
       "value": "Interior wiring points"
      },
      {
       "id": "t23",
       "label": "List item",
       "value": "Concealed service access"
      },
      {
       "id": "t24",
       "label": "List item",
       "value": "Partition and ceiling work"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "aaf26601-995c-4ae7-9c18-ca64450ec201",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "More products",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">More products</h2>\n    \n  </div>\n  \n</div>\n<div class=\"product-grid\" data-wb-products=\"product-1\" data-wb-products-detail=\"/product\" data-wb-products-limit=\"5\" data-wb-products-wait=\"\">\n<article class=\"product-card\" data-wb-product-card=\"\">\n  <a class=\"product-image\" href=\"/product/pvc-junction-box\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t1\">PVC Products &amp; Boxes</span>\n    <h3><a href=\"/product/pvc-junction-box\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t2\">PVC Junction Box</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t3\">Stackable junction boxes in mixed sizes.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t4\">Unit: Pieces or Cartons</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t5\">₹35</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t6\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t7\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t8\">Request quote</button><a class=\"text-link\" href=\"/product/pvc-junction-box\" data-wb-product-link=\"\" data-wb-text-id=\"t9\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/pvc-cable-trunking\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-trunking-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t10\">PVC Products &amp; Boxes</span>\n    <h3><a href=\"/product/pvc-cable-trunking\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t11\">PVC Cable Trunking</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t12\">Open-channel trunking for surface cable runs.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t13\">Unit: Lengths or Metres</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t14\">₹120</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t15\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t16\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t17\">Request quote</button><a class=\"text-link\" href=\"/product/pvc-cable-trunking\" data-wb-product-link=\"\" data-wb-text-id=\"t18\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/pvc-pipe\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-pipes-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t19\">PVC Products &amp; Boxes</span>\n    <h3><a href=\"/product/pvc-pipe\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t20\">PVC Pipe</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t21\">Straight pipe lengths with matching bends.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t22\">Unit: Lengths or Metres</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t23\">₹260</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t24\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t25\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t26\">Request quote</button><a class=\"text-link\" href=\"/product/pvc-pipe\" data-wb-product-link=\"\" data-wb-text-id=\"t27\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/decorative-laminate-sheet\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t28\">Laminates &amp; Decorative Panels</span>\n    <h3><a href=\"/product/decorative-laminate-sheet\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t29\">Decorative Laminate Sheet</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t30\">Wood, solid and marble looks for furniture faces.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t31\">Unit: Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t32\">₹1,100</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t33\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t34\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t35\">Request quote</button><a class=\"text-link\" href=\"/product/decorative-laminate-sheet\" data-wb-product-link=\"\" data-wb-text-id=\"t36\">View Details</a>\n    </div>\n  </div>\n</article>\n</div><p class=\"product-empty\" data-wb-products-empty=\"\" hidden=\"\" data-wb-text-id=\"t37\">No products match your search.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a11fb0bb{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a11fb0bb *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a11fb0bb{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a11fb0bb h2, .wb-site .wbi-3275a11fb0bb h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a11fb0bb h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a11fb0bb h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a11fb0bb p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a11fb0bb a{color: inherit;}\n.wb-site .wbi-3275a11fb0bb img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a11fb0bb button{font: inherit; color: inherit;}\n.wb-site .wbi-3275a11fb0bb [hidden]{display: none !important;}\n.wb-site .wbi-3275a11fb0bb :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a11fb0bb .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a11fb0bb .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a11fb0bb .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a11fb0bb .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a11fb0bb .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a11fb0bb .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a11fb0bb .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a11fb0bb .btn-small{min-height: 44px; padding: 8px 14px; font-size: 15px;}\n.wb-site .wbi-3275a11fb0bb .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a11fb0bb .product-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a11fb0bb .product-card{display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; transition: box-shadow .2s;}\n.wb-site .wbi-3275a11fb0bb .product-card:hover{box-shadow: 0 12px 30px rgba(10, 27, 61, .14);}\n.wb-site .wbi-3275a11fb0bb .product-image{display: block; overflow: hidden; background: #d6d8da;}\n.wb-site .wbi-3275a11fb0bb .product-image img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a11fb0bb .product-card:hover .product-image img{transform: scale(1.035);}\n.wb-site .wbi-3275a11fb0bb .product-body{flex: 1; display: flex; flex-direction: column; gap: 5px; padding: 15px 16px 16px;}\n.wb-site .wbi-3275a11fb0bb .product-category{font-size: 14px; font-weight: 600; color: var(--orange-text);}\n.wb-site .wbi-3275a11fb0bb .product-body h3 a{text-decoration: none;}\n.wb-site .wbi-3275a11fb0bb .product-body h3 a:hover{text-decoration: underline; text-underline-offset: 3px;}\n.wb-site .wbi-3275a11fb0bb .product-body p{color: var(--muted); font-size: 15px; line-height: 1.45;}\n.wb-site .wbi-3275a11fb0bb .product-unit{font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a11fb0bb .product-price{margin-top: auto; padding-top: 8px; font-weight: 700; color: var(--navy);}\n.wb-site .wbi-3275a11fb0bb .product-actions{display: grid; gap: 8px; margin-top: 6px;}\n.wb-site .wbi-3275a11fb0bb .product-actions .text-link{justify-self: start; padding-bottom: 0; font-size: 15px;}\n.wb-site .wbi-3275a11fb0bb .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a11fb0bb .product-grid.is-list .product-card{display: grid; grid-template-columns: 230px 1fr;}\n.wb-site .wbi-3275a11fb0bb .product-grid.is-list .product-image img{height: 100%;}\n.wb-site .wbi-3275a11fb0bb .product-grid.is-list .product-body{display: grid; grid-template-columns: 1fr 200px; column-gap: 24px; align-content: center;}\n.wb-site .wbi-3275a11fb0bb .product-grid.is-list .product-body > *{grid-column: 1; margin-top: 0;}\n.wb-site .wbi-3275a11fb0bb .product-grid.is-list .product-actions{grid-column: 2; grid-row: 1 / 7; align-self: center;}\n.wb-site .wbi-3275a11fb0bb .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a11fb0bb .product-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a11fb0bb .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a11fb0bb .product-grid, .wb-site .wbi-3275a11fb0bb .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a11fb0bb .product-grid .product-body{padding: 12px;}\n.wb-site .wbi-3275a11fb0bb .product-body h3{font-size: 16px;}\n.wb-site .wbi-3275a11fb0bb .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a11fb0bb .product-actions .btn{padding-inline: 6px;}\n.wb-site .wbi-3275a11fb0bb .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a11fb0bb .product-grid.is-list .product-card{grid-template-columns: 110px 1fr;}\n.wb-site .wbi-3275a11fb0bb .product-grid.is-list .product-body{display: flex;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a11fb0bb *, .wb-site .wbi-3275a11fb0bb *::before, .wb-site .wbi-3275a11fb0bb *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a11fb0bb{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}\n.wb-site .wbi-3275a11fb0bb .product-was{display:block;color:var(--muted);font-size:.85em;font-weight:500}\n.wb-site .wbi-3275a11fb0bb .product-was[hidden], .wb-site .wbi-3275a11fb0bb .product-empty[hidden]{display:none}",
     "scope": "wbi-3275a11fb0bb",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "More products"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "PVC Junction Box"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Stackable junction boxes in mixed sizes."
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Unit: Pieces or Cartons"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "₹35"
      },
      {
       "id": "t6",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t7",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t9",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "PVC Cable Trunking"
      },
      {
       "id": "t12",
       "label": "Paragraph",
       "value": "Open-channel trunking for surface cable runs."
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "Unit: Lengths or Metres"
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "₹120"
      },
      {
       "id": "t15",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t16",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t17",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t18",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t20",
       "label": "Link",
       "value": "PVC Pipe"
      },
      {
       "id": "t21",
       "label": "Paragraph",
       "value": "Straight pipe lengths with matching bends."
      },
      {
       "id": "t22",
       "label": "Text",
       "value": "Unit: Lengths or Metres"
      },
      {
       "id": "t23",
       "label": "Text",
       "value": "₹260"
      },
      {
       "id": "t24",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t25",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t26",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t27",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t28",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t29",
       "label": "Link",
       "value": "Decorative Laminate Sheet"
      },
      {
       "id": "t30",
       "label": "Paragraph",
       "value": "Wood, solid and marble looks for furniture faces."
      },
      {
       "id": "t31",
       "label": "Text",
       "value": "Unit: Sheets"
      },
      {
       "id": "t32",
       "label": "Text",
       "value": "₹1,100"
      },
      {
       "id": "t33",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t34",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t35",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t36",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t37",
       "label": "Paragraph",
       "value": "No products match your search."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-trunking-1.jpg"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-pipes-1.jpg"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg"
      }
     ]
    }
   }
  ],
  "categories": [
   {
    "id": "9015d42a-004b-4e4b-8ba7-6b72acbf6740",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Product categories",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"page-head\">\n  \n  <div class=\"wrap\">\n    <h1 data-wb-text-id=\"t0\">Product categories</h1>\n    <p data-wb-text-id=\"t1\">Choose a category to see products, sizes and finishes.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1524a59{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1524a59 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1524a59{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1524a59 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1524a59 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1524a59 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1524a59 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1524a59 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1524a59 .page-head{position: relative; isolation: isolate; overflow: hidden; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1524a59 .page-head h1{color: #fff;}\n.wb-site .wbi-3275a1524a59 .page-head p{margin-top: 12px; color: #dbe2f0;}\n.wb-site .wbi-3275a1524a59 .page-head .wrap{padding-block: clamp(30px, 4cqw, 54px);}\n.wb-site .wbi-3275a1524a59 .page-head.has-image::after{content: \"\"; position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg, rgba(10, 27, 61, .96) 22%, rgba(16, 41, 90, .28));}\n.wb-site .wbi-3275a1524a59 .page-head.has-image .wrap{padding-block: clamp(58px, 8cqw, 116px);}\n.wb-site .wbi-3275a1524a59 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1524a59 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1524a59 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1524a59 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1524a59 *, .wb-site .wbi-3275a1524a59 *::before, .wb-site .wbi-3275a1524a59 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1524a59{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1524a59",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Product categories"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Choose a category to see products, sizes and finishes."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "22c4fb32-3ced-41b8-8dc2-4ad1f5c12704",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "PVC Products & Boxes",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section bg-light\">\n  <div class=\"wrap\">\n<div class=\"category-list\">\n<article class=\"category-row\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"PVC Products &amp; Boxes\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t0\">PVC Products &amp; Boxes</h2><p data-wb-text-id=\"t1\">PVC boxes, trunking and pipes for concealed and surface work.</p><a class=\"text-link\" href=\"/pvc-products\" data-wb-text-id=\"t2\">View 4 products</a></div></article>\n<article class=\"category-row\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg\" alt=\"Interior Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t3\">Interior Materials</h2><p data-wb-text-id=\"t4\">Tiles, slabs and paints for floors, walls and finished rooms.</p><a class=\"text-link\" href=\"/interior-materials\" data-wb-text-id=\"t5\">View 4 products</a></div></article>\n<article class=\"category-row\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg\" alt=\"Plywood &amp; Boards\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t6\">Plywood &amp; Boards</h2><p data-wb-text-id=\"t7\">Plywood, faced boards and shuttering sheets for joinery and site use.</p><a class=\"text-link\" href=\"/plywood-boards\" data-wb-text-id=\"t8\">View 4 products</a></div></article>\n<article class=\"category-row\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"Laminates &amp; Decorative Panels\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t9\">Laminates &amp; Decorative Panels</h2><p data-wb-text-id=\"t10\">Laminate sheets and fluted panels for furniture and feature walls.</p><a class=\"text-link\" href=\"/laminates-panels\" data-wb-text-id=\"t11\">View 4 products</a></div></article>\n<article class=\"category-row\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"Hardware &amp; Fittings\" width=\"960\" height=\"720\" data-wb-media-key=\"m4\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t12\">Hardware &amp; Fittings</h2><p data-wb-text-id=\"t13\">Handles, hinges, bolts and fixings for furniture and structures.</p><a class=\"text-link\" href=\"/hardware-fittings\" data-wb-text-id=\"t14\">View 3 products</a></div></article>\n<article class=\"category-row\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg\" alt=\"Construction Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m5\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t15\">Construction Accessories</h2><p data-wb-text-id=\"t16\">Cover blocks, spacers, binding wire and mesh for reinforced concrete.</p><a class=\"text-link\" href=\"/construction-accessories\" data-wb-text-id=\"t17\">View 3 products</a></div></article>\n<article class=\"category-row\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg\" alt=\"Adhesives &amp; Sealants\" width=\"960\" height=\"720\" data-wb-media-key=\"m6\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t18\">Adhesives &amp; Sealants</h2><p data-wb-text-id=\"t19\">Wood adhesives, sealants and bonding agents for site and workshop.</p><a class=\"text-link\" href=\"/adhesives-sealants\" data-wb-text-id=\"t20\">View 3 products</a></div></article>\n<article class=\"category-row\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"Ceiling &amp; Partition Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m7\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t21\">Ceiling &amp; Partition Materials</h2><p data-wb-text-id=\"t22\">Gypsum boards and metal sections for ceilings and dry walls.</p><a class=\"text-link\" href=\"/ceiling-partition\" data-wb-text-id=\"t23\">View 2 products</a></div></article>\n<article class=\"category-row\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg\" alt=\"Electrical Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m8\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t24\">Electrical Accessories</h2><p data-wb-text-id=\"t25\">Switches, sockets and building wires for homes and offices.</p><a class=\"text-link\" href=\"/electrical-accessories\" data-wb-text-id=\"t26\">View 2 products</a></div></article>\n<article class=\"category-row\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"Other Building Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m9\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t27\">Other Building Materials</h2><p data-wb-text-id=\"t28\">Cement, steel bars, bricks and blocks for structural work.</p><a class=\"text-link\" href=\"/other-materials\" data-wb-text-id=\"t29\">View 4 products</a></div></article>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a164b87f{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a164b87f *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a164b87f{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a164b87f h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a164b87f h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a164b87f p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a164b87f a{color: inherit;}\n.wb-site .wbi-3275a164b87f img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a164b87f :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a164b87f .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a164b87f .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a164b87f .bg-light{background: var(--light);}\n.wb-site .wbi-3275a164b87f .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a164b87f .category-list{display: grid; grid-template-columns: 1fr 1fr; gap: 18px;}\n.wb-site .wbi-3275a164b87f .category-row{display: grid; grid-template-columns: 210px 1fr; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff;}\n.wb-site .wbi-3275a164b87f .category-row img{width: 100%; height: 100%; min-height: 190px; object-fit: cover;}\n.wb-site .wbi-3275a164b87f .category-row > div{padding: 20px;}\n.wb-site .wbi-3275a164b87f .category-row p{margin-block: 7px 8px; color: var(--muted); font-size: 15px;}\n.wb-site .wbi-3275a164b87f .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a164b87f .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a164b87f .category-list{grid-template-columns: minmax(0, 1fr);}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a164b87f .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a164b87f .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a164b87f .category-row{grid-template-columns: 116px 1fr;}\n.wb-site .wbi-3275a164b87f .category-row > div{padding: 14px;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a164b87f *, .wb-site .wbi-3275a164b87f *::before, .wb-site .wbi-3275a164b87f *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a164b87f{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a164b87f",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "PVC boxes, trunking and pipes for concealed and surface work."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "View 4 products"
      },
      {
       "id": "t3",
       "label": "Heading",
       "value": "Interior Materials"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Tiles, slabs and paints for floors, walls and finished rooms."
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "View 4 products"
      },
      {
       "id": "t6",
       "label": "Heading",
       "value": "Plywood & Boards"
      },
      {
       "id": "t7",
       "label": "Paragraph",
       "value": "Plywood, faced boards and shuttering sheets for joinery and site use."
      },
      {
       "id": "t8",
       "label": "Link",
       "value": "View 4 products"
      },
      {
       "id": "t9",
       "label": "Heading",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "Laminate sheets and fluted panels for furniture and feature walls."
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "View 4 products"
      },
      {
       "id": "t12",
       "label": "Heading",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t13",
       "label": "Paragraph",
       "value": "Handles, hinges, bolts and fixings for furniture and structures."
      },
      {
       "id": "t14",
       "label": "Link",
       "value": "View 3 products"
      },
      {
       "id": "t15",
       "label": "Heading",
       "value": "Construction Accessories"
      },
      {
       "id": "t16",
       "label": "Paragraph",
       "value": "Cover blocks, spacers, binding wire and mesh for reinforced concrete."
      },
      {
       "id": "t17",
       "label": "Link",
       "value": "View 3 products"
      },
      {
       "id": "t18",
       "label": "Heading",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t19",
       "label": "Paragraph",
       "value": "Wood adhesives, sealants and bonding agents for site and workshop."
      },
      {
       "id": "t20",
       "label": "Link",
       "value": "View 3 products"
      },
      {
       "id": "t21",
       "label": "Heading",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t22",
       "label": "Paragraph",
       "value": "Gypsum boards and metal sections for ceilings and dry walls."
      },
      {
       "id": "t23",
       "label": "Link",
       "value": "View 2 products"
      },
      {
       "id": "t24",
       "label": "Heading",
       "value": "Electrical Accessories"
      },
      {
       "id": "t25",
       "label": "Paragraph",
       "value": "Switches, sockets and building wires for homes and offices."
      },
      {
       "id": "t26",
       "label": "Link",
       "value": "View 2 products"
      },
      {
       "id": "t27",
       "label": "Heading",
       "value": "Other Building Materials"
      },
      {
       "id": "t28",
       "label": "Paragraph",
       "value": "Cement, steel bars, bricks and blocks for structural work."
      },
      {
       "id": "t29",
       "label": "Link",
       "value": "View 4 products"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg",
       "alt": "PVC Products & Boxes"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg",
       "alt": "Interior Materials"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg",
       "alt": "Plywood & Boards"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg",
       "alt": "Laminates & Decorative Panels"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg",
       "alt": "Hardware & Fittings"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg",
       "alt": "Construction Accessories"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg",
       "alt": "Adhesives & Sealants"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg",
       "alt": "Ceiling & Partition Materials"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg",
       "alt": "Electrical Accessories"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg",
       "alt": "Other Building Materials"
      }
     ]
    }
   },
   {
    "id": "2d20d22e-161a-4a3b-a9f8-85f73685b7a7",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Planning a Large Project? Get a Custom Bulk Quote.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"bulk\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/construction-site.jpg\" alt=\"Concrete building frame with scaffolding and a tower crane\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"bulk-text\">\n    <h2 data-wb-text-id=\"t0\">Planning a Large Project? Get a Custom Bulk Quote.</h2>\n    <div class=\"bulk-options\">\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t1\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg>Bulk product requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t2\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"1\"></rect><path d=\"M9 4V2.500h6V4M8.500 10h7M8.500 14h7\"></path></svg>Multiple product enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t3\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 21h18M5 21V8l7-4v17M12 9h7v12M8.500 10v0M8.500 14v0M15.500 13v0M15.500 17v0\"></path></svg>Project-based requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t4\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 10v11h16V10M3 10l2-7h14l2 7zM9 21v-6h6v6\"></path></svg>Dealer enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t5\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17h18v2H3zM5 17v-2a7 7 0 0 1 14 0v2M10 13V5h4v8\"></path></svg>Contractor enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t6\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4\"></path></svg>Recurring supply enquiries</a>\n    </div>\n    <a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t7\">Request Bulk Quote</a>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1a323ed{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1a323ed *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1a323ed{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1a323ed h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1a323ed h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1a323ed a{color: inherit;}\n.wb-site .wbi-3275a1a323ed img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1a323ed :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1a323ed .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1a323ed .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1a323ed .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1a323ed .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1a323ed .bulk{display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1a323ed .bulk h2{color: #fff;}\n.wb-site .wbi-3275a1a323ed .bulk > img{width: 100%; height: 100%; min-height: 320px; object-fit: cover;}\n.wb-site .wbi-3275a1a323ed .bulk-text{padding: clamp(46px, 6cqw, 88px) max(clamp(16px, 3cqw, 32px), calc((100cqw - var(--wrap)) / 2)) clamp(46px, 6cqw, 88px) clamp(16px, 4cqw, 60px);}\n.wb-site .wbi-3275a1a323ed .bulk-options{display: grid; grid-template-columns: 1fr 1fr; gap: 0 26px; margin-block: 26px 30px;}\n.wb-site .wbi-3275a1a323ed .bulk-options a{display: flex; align-items: center; gap: 12px; min-height: 60px; border-top: 1px solid #3a5288; text-decoration: none; font-weight: 600; line-height: 1.3;}\n.wb-site .wbi-3275a1a323ed .bulk-options a:hover{color: var(--yellow);}\n.wb-site .wbi-3275a1a323ed .bulk-options .icon{color: var(--yellow);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1a323ed .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1a323ed .bulk-options{grid-template-columns: 1fr;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1a323ed .bulk{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1a323ed .bulk > img{height: 250px; min-height: 0;}\n.wb-site .wbi-3275a1a323ed .bulk-text{padding: 36px 16px;}\n.wb-site .wbi-3275a1a323ed .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1a323ed .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1a323ed *, .wb-site .wbi-3275a1a323ed *::before, .wb-site .wbi-3275a1a323ed *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1a323ed{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1a323ed",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Planning a Large Project? Get a Custom Bulk Quote."
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Bulk product requirements"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Multiple product enquiries"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Project-based requirements"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Dealer enquiries"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Contractor enquiries"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Recurring supply enquiries"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Request Bulk Quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/construction-site.jpg",
       "alt": "Concrete building frame with scaffolding and a tower crane"
      }
     ]
    }
   }
  ],
  "quote-basket": [
   {
    "id": "4758a1af-02cb-4bf1-b9a4-6461370974c1",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Quote basket",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"page-head\">\n  \n  <div class=\"wrap\">\n    <h1 data-wb-text-id=\"t0\">Quote basket</h1>\n    <p data-wb-text-id=\"t1\">Check specifications and quantities, then submit everything as one request.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1805c87{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1805c87 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1805c87{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1805c87 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1805c87 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1805c87 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1805c87 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1805c87 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1805c87 .page-head{position: relative; isolation: isolate; overflow: hidden; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1805c87 .page-head h1{color: #fff;}\n.wb-site .wbi-3275a1805c87 .page-head p{margin-top: 12px; color: #dbe2f0;}\n.wb-site .wbi-3275a1805c87 .page-head .wrap{padding-block: clamp(30px, 4cqw, 54px);}\n.wb-site .wbi-3275a1805c87 .page-head.has-image::after{content: \"\"; position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg, rgba(10, 27, 61, .96) 22%, rgba(16, 41, 90, .28));}\n.wb-site .wbi-3275a1805c87 .page-head.has-image .wrap{padding-block: clamp(58px, 8cqw, 116px);}\n.wb-site .wbi-3275a1805c87 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1805c87 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1805c87 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1805c87 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1805c87 *, .wb-site .wbi-3275a1805c87 *::before, .wb-site .wbi-3275a1805c87 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1805c87{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1805c87",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Quote basket"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Check specifications and quantities, then submit everything as one request."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "55f077ae-7fba-4d4a-94ee-4bb803372502",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Your quote basket is empty",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div data-wb-quote-basket=\"\" data-wb-quote-detail=\"/product\">\n<div class=\"empty-state\" data-wb-quote-empty=\"\" hidden=\"\"><h2 data-wb-text-id=\"t0\">Your quote basket is empty</h2><p data-wb-text-id=\"t1\">Add products with the quantity you need, or send a complete list.</p><div class=\"btn-row\"><a class=\"btn\" href=\"/products\" data-wb-text-id=\"t2\">Explore Products</a><a class=\"btn btn-outline\" href=\"/bulk-enquiry\" data-wb-text-id=\"t3\">Send a material list</a></div></div>\n<div class=\"with-sidebar\" data-wb-quote-filled=\"\"><div data-wb-quote-lines=\"\">\n<article class=\"basket-line\" data-wb-quote-line=\"\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"\" data-wb-quote-image=\"\" data-wb-media-key=\"m0\"><div>\n<div class=\"basket-top\"><div><h3><a href=\"/product/cement\" data-wb-quote-link=\"\" data-wb-quote-name=\"\" data-wb-text-id=\"t4\">Cement</a></h3><span class=\"small muted\" data-wb-quote-category=\"\" data-wb-text-id=\"t5\">Other Building Materials</span></div></div>\n<div class=\"basket-fields\">\n<div class=\"field\" data-wb-quote-spec=\"\"><label data-wb-text-id=\"t6\">Grade</label><select><option value=\"\" data-wb-text-id=\"t7\">Select</option><option data-wb-text-id=\"t8\">PPC</option><option data-wb-text-id=\"t9\">OPC 43</option><option selected=\"\" data-wb-text-id=\"t10\">OPC 53</option></select></div>\n<div class=\"field\"><label data-wb-text-id=\"t11\">Quantity</label><input type=\"number\" min=\"1\" inputmode=\"numeric\" value=\"200\" data-wb-quote-qty=\"\"></div>\n<div class=\"field\"><label data-wb-text-id=\"t12\">Unit</label><select data-wb-quote-unit=\"\"><option selected=\"\" data-wb-text-id=\"t13\">Bags</option><option data-wb-text-id=\"t14\">Tonnes</option></select></div>\n</div>\n<div class=\"field basket-note\"><label data-wb-text-id=\"t15\">Product requirements <span class=\"optional\" data-wb-text-id=\"t16\">(optional)</span></label><input type=\"text\" value=\"Delivery in two lots\" data-wb-quote-note=\"\"></div>\n<button class=\"link-button\" type=\"button\" data-wb-quote-remove=\"\" data-wb-text-id=\"t17\">Remove</button></div></article>\n<article class=\"basket-line\" data-wb-quote-line=\"\"><img src=\"{{CMD_ASSETS}}/images/products/tmt-steel-bars-2.jpg\" alt=\"\" data-wb-quote-image=\"\" data-wb-media-key=\"m1\"><div>\n<div class=\"basket-top\"><div><h3><a href=\"/product/tmt-steel-bar\" data-wb-quote-link=\"\" data-wb-quote-name=\"\" data-wb-text-id=\"t18\">TMT Steel Bar</a></h3><span class=\"small muted\" data-wb-quote-category=\"\" data-wb-text-id=\"t19\">Other Building Materials</span></div></div>\n<div class=\"basket-fields\">\n<div class=\"field\" data-wb-quote-spec=\"\"><label data-wb-text-id=\"t20\">Diameter</label><select><option value=\"\" data-wb-text-id=\"t21\">Select</option><option data-wb-text-id=\"t22\">8 mm</option><option data-wb-text-id=\"t23\">10 mm</option><option data-wb-text-id=\"t24\">12 mm</option><option data-wb-text-id=\"t25\">16 mm</option><option data-wb-text-id=\"t26\">20 mm</option></select></div>\n<div class=\"field\"><label data-wb-text-id=\"t27\">Quantity</label><input type=\"number\" min=\"1\" inputmode=\"numeric\" value=\"2\" data-wb-quote-qty=\"\"></div>\n<div class=\"field\"><label data-wb-text-id=\"t28\">Unit</label><select data-wb-quote-unit=\"\"><option data-wb-text-id=\"t29\">Kilograms</option><option selected=\"\" data-wb-text-id=\"t30\">Tonnes</option></select></div>\n</div>\n<div class=\"field basket-note\"><label data-wb-text-id=\"t31\">Product requirements <span class=\"optional\" data-wb-text-id=\"t32\">(optional)</span></label><input type=\"text\" value=\"\" data-wb-quote-note=\"\"></div>\n<button class=\"link-button\" type=\"button\" data-wb-quote-remove=\"\" data-wb-text-id=\"t33\">Remove</button></div></article>\n</div><aside class=\"sidebar\"><div class=\"card\"><h3 data-wb-quote-total=\"\" data-wb-text-id=\"t34\">2 products</h3><p class=\"muted\" data-wb-quote-status=\"\" data-wb-text-id=\"t35\">1 product has a specification still to select. You can also leave it for the team to advise.</p><a class=\"btn\" href=\"/request-quote\" data-wb-text-id=\"t36\">Request a Quote</a><a class=\"btn btn-outline\" href=\"/products\" data-wb-text-id=\"t37\">Continue browsing</a></div></aside></div>\n</div>\n\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a133daff{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a133daff *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a133daff{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a133daff h2, .wb-site .wbi-3275a133daff h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a133daff h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a133daff h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a133daff p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a133daff a{color: inherit;}\n.wb-site .wbi-3275a133daff img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a133daff button, .wb-site .wbi-3275a133daff input, .wb-site .wbi-3275a133daff select{font: inherit; color: inherit;}\n.wb-site .wbi-3275a133daff [hidden]{display: none !important;}\n.wb-site .wbi-3275a133daff :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a133daff .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a133daff .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a133daff .muted{color: var(--muted);}\n.wb-site .wbi-3275a133daff .small{font-size: 14px;}\n.wb-site .wbi-3275a133daff .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a133daff .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a133daff .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a133daff .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a133daff .btn-row{display: flex; flex-wrap: wrap; gap: 12px;}\n.wb-site .wbi-3275a133daff .link-button{min-height: 44px; padding: 0 4px; border: 0; background: none; font-weight: 650; text-decoration: underline; text-underline-offset: 4px; cursor: pointer;}\n.wb-site .wbi-3275a133daff .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a133daff label{display: block; margin-bottom: 6px; font-size: 15px; font-weight: 620;}\n.wb-site .wbi-3275a133daff .optional{font-weight: 400; color: var(--muted);}\n.wb-site .wbi-3275a133daff .field input, .wb-site .wbi-3275a133daff .field select{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a133daff .field select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a133daff .field input::file-selector-button{margin-right: 12px; padding: 9px 14px; border: 0; border-radius: 3px; background: var(--navy); color: #fff; font: inherit; font-weight: 650; cursor: pointer;}\n.wb-site .wbi-3275a133daff .card{padding: clamp(18px, 2.4cqw, 30px); border: 1px solid var(--line); border-radius: var(--radius); background: #fff;}\n.wb-site .wbi-3275a133daff .card > h3{font-size: 20px;}\n.wb-site .wbi-3275a133daff .with-sidebar{display: grid; grid-template-columns: 1fr 360px; gap: 36px; align-items: start;}\n.wb-site .wbi-3275a133daff .sidebar{position: sticky; top: 150px; display: grid; gap: 16px;}\n.wb-site .wbi-3275a133daff .sidebar .card{display: grid; gap: 14px;}\n.wb-site .wbi-3275a133daff .basket-line{display: grid; grid-template-columns: 140px 1fr; gap: 18px; padding-block: 22px; border-top: 1px solid var(--line);}\n.wb-site .wbi-3275a133daff .basket-line > img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: var(--radius);}\n.wb-site .wbi-3275a133daff .basket-top{display: flex; justify-content: space-between; align-items: start; gap: 12px;}\n.wb-site .wbi-3275a133daff .basket-fields{display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; margin-block: 12px;}\n.wb-site .wbi-3275a133daff .basket-fields label, .wb-site .wbi-3275a133daff .basket-note label{font-size: 14px; margin-bottom: 4px;}\n.wb-site .wbi-3275a133daff .empty-state{display: grid; justify-items: center; gap: 14px; padding: 60px 16px; border-radius: var(--radius); background: var(--light); text-align: center;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a133daff .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a133daff .with-sidebar{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a133daff .sidebar{position: static;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a133daff .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a133daff .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a133daff .basket-line{grid-template-columns: 90px 1fr; gap: 12px;}\n.wb-site .wbi-3275a133daff .basket-line > div{display: contents;}\n.wb-site .wbi-3275a133daff .basket-fields, .wb-site .wbi-3275a133daff .basket-note, .wb-site .wbi-3275a133daff .basket-line .link-button{grid-column: 1 / -1; margin: 0;}\n.wb-site .wbi-3275a133daff .basket-line .link-button{justify-self: start;}\n.wb-site .wbi-3275a133daff .basket-fields{grid-template-columns: 1fr 1fr;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a133daff *, .wb-site .wbi-3275a133daff *::before, .wb-site .wbi-3275a133daff *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a133daff{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a133daff",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Your quote basket is empty"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Add products with the quantity you need, or send a complete list."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Explore Products"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Send a material list"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Cement"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Other Building Materials"
      },
      {
       "id": "t6",
       "label": "Label",
       "value": "Grade"
      },
      {
       "id": "t7",
       "label": "Option",
       "value": "Select"
      },
      {
       "id": "t8",
       "label": "Option",
       "value": "PPC"
      },
      {
       "id": "t9",
       "label": "Option",
       "value": "OPC 43"
      },
      {
       "id": "t10",
       "label": "Option",
       "value": "OPC 53"
      },
      {
       "id": "t11",
       "label": "Label",
       "value": "Quantity"
      },
      {
       "id": "t12",
       "label": "Label",
       "value": "Unit"
      },
      {
       "id": "t13",
       "label": "Option",
       "value": "Bags"
      },
      {
       "id": "t14",
       "label": "Option",
       "value": "Tonnes"
      },
      {
       "id": "t15",
       "label": "Label",
       "value": "Product requirements"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t17",
       "label": "Button",
       "value": "Remove"
      },
      {
       "id": "t18",
       "label": "Link",
       "value": "TMT Steel Bar"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "Other Building Materials"
      },
      {
       "id": "t20",
       "label": "Label",
       "value": "Diameter"
      },
      {
       "id": "t21",
       "label": "Option",
       "value": "Select"
      },
      {
       "id": "t22",
       "label": "Option",
       "value": "8 mm"
      },
      {
       "id": "t23",
       "label": "Option",
       "value": "10 mm"
      },
      {
       "id": "t24",
       "label": "Option",
       "value": "12 mm"
      },
      {
       "id": "t25",
       "label": "Option",
       "value": "16 mm"
      },
      {
       "id": "t26",
       "label": "Option",
       "value": "20 mm"
      },
      {
       "id": "t27",
       "label": "Label",
       "value": "Quantity"
      },
      {
       "id": "t28",
       "label": "Label",
       "value": "Unit"
      },
      {
       "id": "t29",
       "label": "Option",
       "value": "Kilograms"
      },
      {
       "id": "t30",
       "label": "Option",
       "value": "Tonnes"
      },
      {
       "id": "t31",
       "label": "Label",
       "value": "Product requirements"
      },
      {
       "id": "t32",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t33",
       "label": "Button",
       "value": "Remove"
      },
      {
       "id": "t34",
       "label": "Subheading",
       "value": "2 products"
      },
      {
       "id": "t35",
       "label": "Paragraph",
       "value": "1 product has a specification still to select. You can also leave it for the team to advise."
      },
      {
       "id": "t36",
       "label": "Link",
       "value": "Request a Quote"
      },
      {
       "id": "t37",
       "label": "Link",
       "value": "Continue browsing"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tmt-steel-bars-2.jpg"
      }
     ]
    }
   }
  ],
  "request-quote": [
   {
    "id": "df5d346c-1264-4b69-b3ff-cc362cefdea6",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Request a quote",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"page-head\">\n  \n  <div class=\"wrap\">\n    <h1 data-wb-text-id=\"t0\">Request a quote</h1>\n    <p data-wb-text-id=\"t1\">Your details, your project and your product list. No payment is taken.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1a05064{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1a05064 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1a05064{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1a05064 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1a05064 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1a05064 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1a05064 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1a05064 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1a05064 .page-head{position: relative; isolation: isolate; overflow: hidden; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1a05064 .page-head h1{color: #fff;}\n.wb-site .wbi-3275a1a05064 .page-head p{margin-top: 12px; color: #dbe2f0;}\n.wb-site .wbi-3275a1a05064 .page-head .wrap{padding-block: clamp(30px, 4cqw, 54px);}\n.wb-site .wbi-3275a1a05064 .page-head.has-image::after{content: \"\"; position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg, rgba(10, 27, 61, .96) 22%, rgba(16, 41, 90, .28));}\n.wb-site .wbi-3275a1a05064 .page-head.has-image .wrap{padding-block: clamp(58px, 8cqw, 116px);}\n.wb-site .wbi-3275a1a05064 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1a05064 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1a05064 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1a05064 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1a05064 *, .wb-site .wbi-3275a1a05064 *::before, .wb-site .wbi-3275a1a05064 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1a05064{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1a05064",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Request a quote"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Your details, your project and your product list. No payment is taken."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "705c1ebf-5dc3-4560-a2bf-55b8044faac8",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Customer information",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"with-sidebar\">\n<form data-wb-quote-form=\"\">\n  <div class=\"form-block\">\n    <h2 data-wb-text-id=\"t0\">Customer information</h2>\n    <div class=\"form-grid\">\n<div class=\"field\">\n  <label for=\"name\" data-wb-text-id=\"t1\">Customer name</label>\n  <input type=\"text\" id=\"name\" name=\"name\" required=\"\" autocomplete=\"name\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div>\n  <span class=\"label\" data-wb-text-id=\"t2\">Customer type</span>\n  <div class=\"choice\" role=\"radiogroup\" aria-labelledby=\"ctype\"><label><input type=\"radio\" name=\"customerType\" value=\"Business\" checked=\"\"><span data-wb-text-id=\"t3\">Business</span></label><label><input type=\"radio\" name=\"customerType\" value=\"Individual\"><span data-wb-text-id=\"t4\">Individual</span></label></div>\n</div>\n<div data-wb-quote-business=\"\"><div class=\"field\">\n  <label for=\"company\" data-wb-text-id=\"t5\">Company name</label>\n  <input type=\"text\" id=\"company\" name=\"company\" required=\"\" autocomplete=\"organization\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n</div>\n<div data-wb-quote-business=\"\"><div class=\"field\">\n  <label for=\"businessType\" data-wb-text-id=\"t6\">Business type</label>\n  <select id=\"businessType\" name=\"businessType\" required=\"\">\n    <option value=\"\" data-wb-text-id=\"t7\">Select</option>\n    <option data-wb-text-id=\"t8\">Construction company</option>\n    <option data-wb-text-id=\"t9\">Interior designer</option>\n    <option data-wb-text-id=\"t10\">Architect</option>\n    <option data-wb-text-id=\"t11\">Builder or developer</option>\n    <option data-wb-text-id=\"t12\">Contractor</option>\n    <option data-wb-text-id=\"t13\">Retail dealer</option>\n    <option data-wb-text-id=\"t14\">Furniture manufacturer or carpenter</option>\n    <option data-wb-text-id=\"t15\">Project procurement team</option>\n    <option data-wb-text-id=\"t16\">Other business</option>\n  </select>\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n</div>\n<div class=\"field\">\n  <label for=\"mobile\" data-wb-text-id=\"t17\">Mobile number</label>\n  <input type=\"tel\" id=\"mobile\" name=\"mobile\" required=\"\" inputmode=\"tel\" autocomplete=\"tel\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"whatsapp\" data-wb-text-id=\"t18\">WhatsApp number <span class=\"optional\" data-wb-text-id=\"t19\">(optional)</span></label>\n  <input type=\"tel\" id=\"whatsapp\" name=\"whatsapp\" inputmode=\"tel\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"email\" data-wb-text-id=\"t20\">Email address</label>\n  <input type=\"email\" id=\"email\" name=\"email\" required=\"\" autocomplete=\"email\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div data-wb-quote-business=\"\"><div class=\"field\">\n  <label for=\"gst\" data-wb-text-id=\"t21\">GST number <span class=\"optional\" data-wb-text-id=\"t22\">(optional)</span></label>\n  <input type=\"text\" id=\"gst\" name=\"gst\" maxlength=\"15\" autocapitalize=\"characters\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n</div>\n    </div>\n  </div>\n  <div class=\"form-block\">\n    <h2 data-wb-text-id=\"t23\">Project information</h2>\n    <div class=\"form-grid\">\n<div class=\"field\">\n  <label for=\"project\" data-wb-text-id=\"t24\">Project name <span class=\"optional\" data-wb-text-id=\"t25\">(optional)</span></label>\n  <input type=\"text\" id=\"project\" name=\"project\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"date\" data-wb-text-id=\"t26\">Required delivery date <span class=\"optional\" data-wb-text-id=\"t27\">(optional)</span></label>\n  <input type=\"date\" id=\"date\" name=\"date\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field full\">\n  <label for=\"location\" data-wb-text-id=\"t28\">Delivery location</label>\n  <input type=\"text\" name=\"deliveryLocation\" required=\"\" placeholder=\"Area, town and PIN code\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field full\">\n  <label for=\"notes\" data-wb-text-id=\"t29\">Additional instructions <span class=\"optional\" data-wb-text-id=\"t30\">(optional)</span></label>\n  <textarea id=\"notes\" name=\"notes\" rows=\"4\"></textarea>\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n    </div>\n  </div>\n  <div class=\"form-block\">\n    <h2 data-wb-text-id=\"t31\">Attachments</h2>\n<div class=\"field\">\n  <label for=\"files\" data-wb-text-id=\"t32\">Material list, BOQ, Excel, PDF or photographs <span class=\"optional\" data-wb-text-id=\"t33\">(optional)</span></label>\n  <input type=\"file\" id=\"files\" name=\"files\" accept=\".pdf,.xls,.xlsx,.csv,.doc,.docx,.dwg,.dxf,.zip,image/*\" multiple=\"\" data-wb-file-label=\"Material list, BOQ, Excel, PDF or photographs\">\n  <p class=\"field-hint\" data-wb-text-id=\"t34\">Up to 10 MB for each file.</p>\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n  </div>\n  <div class=\"form-block\"><button class=\"btn\" type=\"submit\" data-wb-text-id=\"t35\">Submit Quotation Request</button></div>\n</form>\n<aside class=\"sidebar\"><div class=\"card\" data-wb-quote-summary=\"\"><h3 data-wb-text-id=\"t36\">Products in this request</h3>\n<ul class=\"summary-list\" data-wb-quote-summary-list=\"\"><li data-wb-quote-summary-line=\"\"><span><b data-wb-quote-name=\"\" data-wb-text-id=\"t37\">Cement</b><small data-wb-quote-spec-text=\"\" data-wb-text-id=\"t38\">Grade: OPC 53 · Delivery in two lots</small></span><span><span data-wb-quote-qty-text=\"\" data-wb-text-id=\"t39\">200</span><small data-wb-quote-unit-text=\"\" data-wb-text-id=\"t40\">Bags</small></span></li><li data-wb-quote-summary-line=\"\"><span><b data-wb-quote-name=\"\" data-wb-text-id=\"t41\">TMT Steel Bar</b><small data-wb-quote-spec-text=\"\" data-wb-text-id=\"t42\">Diameter: to be selected</small></span><span><span data-wb-quote-qty-text=\"\" data-wb-text-id=\"t43\">2</span><small data-wb-quote-unit-text=\"\" data-wb-text-id=\"t44\">Tonnes</small></span></li></ul>\n<a class=\"text-link\" href=\"/quote-basket\" data-wb-quote-summary-edit=\"\" data-wb-text-id=\"t45\">Edit quote basket</a>\n<div data-wb-quote-summary-empty=\"\" hidden=\"\"><p class=\"muted\" data-wb-text-id=\"t46\">No products added yet. You can still describe what you need in the instructions.</p><a class=\"btn btn-navy\" href=\"/products\" data-wb-text-id=\"t47\">Explore Products</a></div></div></aside>\n</div><div data-wb-quote-done=\"\" hidden=\"\">\n<div class=\"two-col\">\n  <div>\n    <h1 data-wb-text-id=\"t48\">Enquiry submitted</h1>\n    <p style=\"margin-top: 18px\" data-wb-text-id=\"t49\">Your enquiry reference number</p>\n    <span class=\"reference\" data-wb-quote-reference=\"\" data-wb-text-id=\"t50\">ENQ-0001</span>\n    <p class=\"lead\" style=\"margin-block: 18px 26px\" data-wb-text-id=\"t51\">Thank you for submitting your requirements. Our team will review your enquiry and contact you with a customised quotation.</p>\n    <div class=\"btn-row\"><a class=\"btn\" href=\"/products\" data-wb-text-id=\"t52\">Continue browsing</a><a class=\"btn btn-outline\" href=\"/contact\" data-wb-text-id=\"t53\">Contact us</a></div>\n    \n  </div>\n  <div class=\"card\" data-wb-quote-done-summary=\"\"><h3 data-wb-text-id=\"t54\">Summary</h3></div>\n</div>\n  </div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a19825c0{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a19825c0 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a19825c0{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a19825c0 h1, .wb-site .wbi-3275a19825c0 h2, .wb-site .wbi-3275a19825c0 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a19825c0 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a19825c0 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a19825c0 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a19825c0 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a19825c0 a{color: inherit;}\n.wb-site .wbi-3275a19825c0 ul{list-style: none; margin: 0; padding: 0;}\n.wb-site .wbi-3275a19825c0 button, .wb-site .wbi-3275a19825c0 input, .wb-site .wbi-3275a19825c0 select, .wb-site .wbi-3275a19825c0 textarea{font: inherit; color: inherit;}\n.wb-site .wbi-3275a19825c0 [hidden]{display: none !important;}\n.wb-site .wbi-3275a19825c0 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a19825c0 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a19825c0 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a19825c0 .lead{font-size: 18px;}\n.wb-site .wbi-3275a19825c0 .muted{color: var(--muted);}\n.wb-site .wbi-3275a19825c0 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a19825c0 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a19825c0 .btn-navy{background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a19825c0 .btn-navy:hover{background: #1d3f80;}\n.wb-site .wbi-3275a19825c0 .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a19825c0 .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a19825c0 .btn-row{display: flex; flex-wrap: wrap; gap: 12px;}\n.wb-site .wbi-3275a19825c0 .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a19825c0 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a19825c0 .two-col{display: grid; grid-template-columns: 7fr 5fr; gap: clamp(26px, 4cqw, 60px); align-items: start;}\n.wb-site .wbi-3275a19825c0 label, .wb-site .wbi-3275a19825c0 .label{display: block; margin-bottom: 6px; font-size: 15px; font-weight: 620;}\n.wb-site .wbi-3275a19825c0 .optional{font-weight: 400; color: var(--muted);}\n.wb-site .wbi-3275a19825c0 .field input, .wb-site .wbi-3275a19825c0 .field select, .wb-site .wbi-3275a19825c0 .field textarea{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a19825c0 .field select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a19825c0 .field textarea{min-height: 108px; resize: vertical;}\n.wb-site .wbi-3275a19825c0 .field input[type=\"file\"]{padding: 13px; border-style: dashed; font-size: 15px;}\n.wb-site .wbi-3275a19825c0 .field input::file-selector-button{margin-right: 12px; padding: 9px 14px; border: 0; border-radius: 3px; background: var(--navy); color: #fff; font: inherit; font-weight: 650; cursor: pointer;}\n.wb-site .wbi-3275a19825c0 .field-error{margin-top: 5px; color: #a51c0c; font-size: 14px; font-weight: 600;}\n.wb-site .wbi-3275a19825c0 .field-error:empty{display: none;}\n.wb-site .wbi-3275a19825c0 .field-hint{margin-top: 5px; font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a19825c0 .form-grid{display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 20px;}\n.wb-site .wbi-3275a19825c0 .form-grid .full{grid-column: 1 / -1;}\n.wb-site .wbi-3275a19825c0 .form-block + .form-block{margin-top: 38px;}\n.wb-site .wbi-3275a19825c0 .form-block > h2{margin-bottom: 18px; font-size: 24px;}\n.wb-site .wbi-3275a19825c0 .choice{display: flex; flex-wrap: wrap; gap: 8px;}\n.wb-site .wbi-3275a19825c0 .choice label{margin: 0;}\n.wb-site .wbi-3275a19825c0 .choice input{position: absolute; opacity: 0;}\n.wb-site .wbi-3275a19825c0 .choice span{display: grid; place-items: center; min-height: 48px; padding: 6px 20px; border: 1.5px solid var(--field); border-radius: var(--radius); font-weight: 600; cursor: pointer;}\n.wb-site .wbi-3275a19825c0 .choice input:checked + span{border-color: var(--navy); background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a19825c0 .choice input:focus-visible + span{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a19825c0 .card{padding: clamp(18px, 2.4cqw, 30px); border: 1px solid var(--line); border-radius: var(--radius); background: #fff;}\n.wb-site .wbi-3275a19825c0 .card > h3{font-size: 20px;}\n.wb-site .wbi-3275a19825c0 .with-sidebar{display: grid; grid-template-columns: 1fr 360px; gap: 36px; align-items: start;}\n.wb-site .wbi-3275a19825c0 .sidebar{position: sticky; top: 150px; display: grid; gap: 16px;}\n.wb-site .wbi-3275a19825c0 .sidebar .card{display: grid; gap: 14px;}\n.wb-site .wbi-3275a19825c0 .summary-list li{display: flex; justify-content: space-between; gap: 14px; padding-block: 11px; border-top: 1px solid var(--line);}\n.wb-site .wbi-3275a19825c0 .summary-list li > :last-child{text-align: right; white-space: nowrap;}\n.wb-site .wbi-3275a19825c0 .summary-list small{display: block; color: var(--muted); font-size: 14px;}\n.wb-site .wbi-3275a19825c0 .reference{display: inline-block; margin-block: 8px 4px; padding: 10px 18px; border-radius: var(--radius); background: var(--yellow); color: var(--navy-deep); font-size: 24px; font-weight: 750;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a19825c0 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a19825c0 .with-sidebar, .wb-site .wbi-3275a19825c0 .two-col{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a19825c0 .sidebar{position: static;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a19825c0 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a19825c0 .product-grid:not(.is-list) .product-body p{display: none;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a19825c0 .form-grid{grid-template-columns: minmax(0, 1fr);}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a19825c0 *, .wb-site .wbi-3275a19825c0 *::before, .wb-site .wbi-3275a19825c0 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a19825c0{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a19825c0",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Customer information"
      },
      {
       "id": "t1",
       "label": "Label",
       "value": "Customer name"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Customer type"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Business"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Individual"
      },
      {
       "id": "t5",
       "label": "Label",
       "value": "Company name"
      },
      {
       "id": "t6",
       "label": "Label",
       "value": "Business type"
      },
      {
       "id": "t7",
       "label": "Option",
       "value": "Select"
      },
      {
       "id": "t8",
       "label": "Option",
       "value": "Construction company"
      },
      {
       "id": "t9",
       "label": "Option",
       "value": "Interior designer"
      },
      {
       "id": "t10",
       "label": "Option",
       "value": "Architect"
      },
      {
       "id": "t11",
       "label": "Option",
       "value": "Builder or developer"
      },
      {
       "id": "t12",
       "label": "Option",
       "value": "Contractor"
      },
      {
       "id": "t13",
       "label": "Option",
       "value": "Retail dealer"
      },
      {
       "id": "t14",
       "label": "Option",
       "value": "Furniture manufacturer or carpenter"
      },
      {
       "id": "t15",
       "label": "Option",
       "value": "Project procurement team"
      },
      {
       "id": "t16",
       "label": "Option",
       "value": "Other business"
      },
      {
       "id": "t17",
       "label": "Label",
       "value": "Mobile number"
      },
      {
       "id": "t18",
       "label": "Label",
       "value": "WhatsApp number"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t20",
       "label": "Label",
       "value": "Email address"
      },
      {
       "id": "t21",
       "label": "Label",
       "value": "GST number"
      },
      {
       "id": "t22",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t23",
       "label": "Heading",
       "value": "Project information"
      },
      {
       "id": "t24",
       "label": "Label",
       "value": "Project name"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t26",
       "label": "Label",
       "value": "Required delivery date"
      },
      {
       "id": "t27",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t28",
       "label": "Label",
       "value": "Delivery location"
      },
      {
       "id": "t29",
       "label": "Label",
       "value": "Additional instructions"
      },
      {
       "id": "t30",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t31",
       "label": "Heading",
       "value": "Attachments"
      },
      {
       "id": "t32",
       "label": "Label",
       "value": "Material list, BOQ, Excel, PDF or photographs"
      },
      {
       "id": "t33",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t34",
       "label": "Paragraph",
       "value": "Up to 10 MB for each file."
      },
      {
       "id": "t35",
       "label": "Button",
       "value": "Submit Quotation Request"
      },
      {
       "id": "t36",
       "label": "Subheading",
       "value": "Products in this request"
      },
      {
       "id": "t37",
       "label": "Bold text",
       "value": "Cement"
      },
      {
       "id": "t38",
       "label": "Small text",
       "value": "Grade: OPC 53 · Delivery in two lots"
      },
      {
       "id": "t39",
       "label": "Text",
       "value": "200"
      },
      {
       "id": "t40",
       "label": "Small text",
       "value": "Bags"
      },
      {
       "id": "t41",
       "label": "Bold text",
       "value": "TMT Steel Bar"
      },
      {
       "id": "t42",
       "label": "Small text",
       "value": "Diameter: to be selected"
      },
      {
       "id": "t43",
       "label": "Text",
       "value": "2"
      },
      {
       "id": "t44",
       "label": "Small text",
       "value": "Tonnes"
      },
      {
       "id": "t45",
       "label": "Link",
       "value": "Edit quote basket"
      },
      {
       "id": "t46",
       "label": "Paragraph",
       "value": "No products added yet. You can still describe what you need in the instructions."
      },
      {
       "id": "t47",
       "label": "Link",
       "value": "Explore Products"
      },
      {
       "id": "t48",
       "label": "Heading",
       "value": "Enquiry submitted"
      },
      {
       "id": "t49",
       "label": "Paragraph",
       "value": "Your enquiry reference number"
      },
      {
       "id": "t50",
       "label": "Text",
       "value": "ENQ-0001"
      },
      {
       "id": "t51",
       "label": "Paragraph",
       "value": "Thank you for submitting your requirements. Our team will review your enquiry and contact you with a customised quotation."
      },
      {
       "id": "t52",
       "label": "Link",
       "value": "Continue browsing"
      },
      {
       "id": "t53",
       "label": "Link",
       "value": "Contact us"
      },
      {
       "id": "t54",
       "label": "Subheading",
       "value": "Summary"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "bulk-enquiry": [
   {
    "id": "40127737-b713-4491-b052-ff9d2d2dc556",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Wholesale and bulk orders",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"page-head has-image\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/construction-site.jpg\" alt=\"\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"wrap\">\n    <h1 data-wb-text-id=\"t0\">Wholesale and bulk orders</h1>\n    <p data-wb-text-id=\"t1\">Already have a material list? Send it directly and skip the catalogue.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1a37e68{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1a37e68 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1a37e68{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1a37e68 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1a37e68 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1a37e68 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1a37e68 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1a37e68 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1a37e68 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1a37e68 .page-head{position: relative; isolation: isolate; overflow: hidden; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1a37e68 .page-head h1{color: #fff;}\n.wb-site .wbi-3275a1a37e68 .page-head p{margin-top: 12px; color: #dbe2f0;}\n.wb-site .wbi-3275a1a37e68 .page-head .wrap{padding-block: clamp(30px, 4cqw, 54px);}\n.wb-site .wbi-3275a1a37e68 .page-head.has-image > img{position: absolute; z-index: -2; inset: 0; width: 100%; height: 100%; object-fit: cover;}\n.wb-site .wbi-3275a1a37e68 .page-head.has-image::after{content: \"\"; position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg, rgba(10, 27, 61, .96) 22%, rgba(16, 41, 90, .28));}\n.wb-site .wbi-3275a1a37e68 .page-head.has-image .wrap{padding-block: clamp(58px, 8cqw, 116px);}\n.wb-site .wbi-3275a1a37e68 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1a37e68 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1a37e68 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1a37e68 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1a37e68 *, .wb-site .wbi-3275a1a37e68 *::before, .wb-site .wbi-3275a1a37e68 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1a37e68{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1a37e68",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Wholesale and bulk orders"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Already have a material list? Send it directly and skip the catalogue."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/construction-site.jpg"
      }
     ]
    }
   },
   {
    "id": "ec12e905-7a14-41e2-a08b-8c65a3b889a7",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Your requirement",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"with-sidebar\">\n<form data-wb-imported-form=\"\" data-wb-form-index=\"0\">\n  <div class=\"form-block\">\n    <h2 data-wb-text-id=\"t0\">Your requirement</h2>\n    <div class=\"form-grid\">\n<div class=\"field full\">\n  <label for=\"enquiryType\" data-wb-text-id=\"t1\">Enquiry type</label>\n  <select id=\"enquiryType\" name=\"enquirytype\" required=\"\">\n    <option value=\"\" data-wb-text-id=\"t2\">Select</option>\n    <option data-wb-text-id=\"t3\">Bulk product requirements</option>\n    <option data-wb-text-id=\"t4\">Multiple product enquiries</option>\n    <option data-wb-text-id=\"t5\">Project-based requirements</option>\n    <option data-wb-text-id=\"t6\">Dealer enquiries</option>\n    <option data-wb-text-id=\"t7\">Contractor enquiries</option>\n    <option data-wb-text-id=\"t8\">Recurring supply enquiries</option>\n  </select>\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field full\">\n  <label for=\"requirement\" data-wb-text-id=\"t9\">Material list <span class=\"optional\" data-wb-text-id=\"t10\">(optional)</span></label>\n  <textarea id=\"requirement\" name=\"requirement\" style=\"min-height: 190px\" placeholder=\"One item per line, for example:\nBWP plywood 18 mm, 60 sheets\nGypsum board 12.5 mm, 200 sheets\" rows=\"4\"></textarea>\n  <p class=\"field-hint\" data-wb-text-id=\"t11\">Type your list here, attach a document below, or do both.</p>\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"listFile\" data-wb-text-id=\"t12\">Material requirement document <span class=\"optional\" data-wb-text-id=\"t13\">(optional)</span></label>\n  <input type=\"file\" id=\"listFile\" name=\"listFile\" accept=\".pdf,.xls,.xlsx,.csv,.doc,.docx,.dwg,.dxf,.zip,image/*\" multiple=\"\" data-wb-file-label=\"Material requirement document\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"boqFile\" data-wb-text-id=\"t14\">Bill of Quantities (BOQ) <span class=\"optional\" data-wb-text-id=\"t15\">(optional)</span></label>\n  <input type=\"file\" id=\"boqFile\" name=\"boqFile\" accept=\".pdf,.xls,.xlsx,.csv,.doc,.docx,.dwg,.dxf,.zip,image/*\" multiple=\"\" data-wb-file-label=\"Bill of Quantities (BOQ)\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n    </div>\n  </div>\n  <div class=\"form-block\">\n    <h2 data-wb-text-id=\"t16\">Project details</h2>\n    <div class=\"form-grid\">\n<div class=\"field\">\n  <label for=\"project\" data-wb-text-id=\"t17\">Project name <span class=\"optional\" data-wb-text-id=\"t18\">(optional)</span></label>\n  <input type=\"text\" id=\"project\" name=\"project\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"date\" data-wb-text-id=\"t19\">Required delivery date <span class=\"optional\" data-wb-text-id=\"t20\">(optional)</span></label>\n  <input type=\"date\" id=\"date\" name=\"date\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field full\">\n  <label for=\"location\" data-wb-text-id=\"t21\">Delivery location</label>\n  <input type=\"text\" required=\"\" placeholder=\"Area, town and PIN code\" name=\"area_town_and_pin_code\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field full\">\n  <label for=\"notes\" data-wb-text-id=\"t22\">Additional requirements <span class=\"optional\" data-wb-text-id=\"t23\">(optional)</span></label>\n  <textarea id=\"notes\" name=\"notes\" rows=\"4\"></textarea>\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n    </div>\n  </div>\n  <div class=\"form-block\">\n    <h2 data-wb-text-id=\"t24\">Contact details</h2>\n    <div class=\"form-grid\">\n<div class=\"field\">\n  <label for=\"name\" data-wb-text-id=\"t25\">Contact name</label>\n  <input type=\"text\" id=\"name\" name=\"name\" required=\"\" autocomplete=\"name\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"company\" data-wb-text-id=\"t26\">Company name <span class=\"optional\" data-wb-text-id=\"t27\">(optional)</span></label>\n  <input type=\"text\" id=\"company\" name=\"company\" autocomplete=\"organization\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"mobile\" data-wb-text-id=\"t28\">Mobile number</label>\n  <input type=\"tel\" id=\"mobile\" name=\"mobile\" required=\"\" inputmode=\"tel\" autocomplete=\"tel\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"email\" data-wb-text-id=\"t29\">Email address</label>\n  <input type=\"email\" id=\"email\" name=\"email\" required=\"\" autocomplete=\"email\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<label class=\"check full\" data-wb-text-id=\"t30\"><input type=\"checkbox\" name=\"callback\" value=\"Yes\">Call me back about this requirement</label>\n      <div class=\"full\"><button class=\"btn\" type=\"submit\" data-wb-text-id=\"t31\">Submit Bulk Requirement</button></div>\n    </div>\n  </div>\n<input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form>\n<aside class=\"sidebar\">\n  <div class=\"card\"><h3 data-wb-text-id=\"t32\">What to include</h3><ul class=\"tick-list\"><li data-wb-text-id=\"t33\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m4 12 5 5L20 6\"></path></svg>Product name and material</li><li data-wb-text-id=\"t34\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m4 12 5 5L20 6\"></path></svg>Size, thickness, grade or finish</li><li data-wb-text-id=\"t35\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m4 12 5 5L20 6\"></path></svg>Quantity and unit</li><li data-wb-text-id=\"t36\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m4 12 5 5L20 6\"></path></svg>Delivery location and date</li></ul></div>\n  <div class=\"card\"><h3 data-wb-text-id=\"t37\">Prefer to pick products?</h3><p class=\"muted\" data-wb-text-id=\"t38\">Choose sizes and finishes from the catalogue and submit them together.</p><a class=\"btn btn-navy\" href=\"/products\" data-wb-text-id=\"t39\">Explore Products</a></div>\n</aside>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a18a375d{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a18a375d *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a18a375d{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a18a375d h2, .wb-site .wbi-3275a18a375d h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a18a375d h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a18a375d h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a18a375d p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a18a375d a{color: inherit;}\n.wb-site .wbi-3275a18a375d ul{list-style: none; margin: 0; padding: 0;}\n.wb-site .wbi-3275a18a375d button, .wb-site .wbi-3275a18a375d input, .wb-site .wbi-3275a18a375d select, .wb-site .wbi-3275a18a375d textarea{font: inherit; color: inherit;}\n.wb-site .wbi-3275a18a375d :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a18a375d .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a18a375d .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a18a375d .muted{color: var(--muted);}\n.wb-site .wbi-3275a18a375d .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a18a375d .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a18a375d .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a18a375d .btn-navy{background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a18a375d .btn-navy:hover{background: #1d3f80;}\n.wb-site .wbi-3275a18a375d .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a18a375d .check{display: flex; align-items: center; gap: 10px; min-height: 35px; margin: 0; font-weight: 450; cursor: pointer;}\n.wb-site .wbi-3275a18a375d .check input{width: 19px; height: 19px; flex: none; accent-color: var(--navy);}\n.wb-site .wbi-3275a18a375d .tick-list li{display: flex; gap: 11px; padding-block: 11px; border-top: 1px solid var(--line);}\n.wb-site .wbi-3275a18a375d .tick-list .icon{width: 21px; height: 21px; margin-top: 2px; color: var(--orange-text);}\n.wb-site .wbi-3275a18a375d label{display: block; margin-bottom: 6px; font-size: 15px; font-weight: 620;}\n.wb-site .wbi-3275a18a375d .optional{font-weight: 400; color: var(--muted);}\n.wb-site .wbi-3275a18a375d .field input, .wb-site .wbi-3275a18a375d .field select, .wb-site .wbi-3275a18a375d .field textarea{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a18a375d .field select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a18a375d .field textarea{min-height: 108px; resize: vertical;}\n.wb-site .wbi-3275a18a375d .field input[type=\"file\"]{padding: 13px; border-style: dashed; font-size: 15px;}\n.wb-site .wbi-3275a18a375d .field input::file-selector-button{margin-right: 12px; padding: 9px 14px; border: 0; border-radius: 3px; background: var(--navy); color: #fff; font: inherit; font-weight: 650; cursor: pointer;}\n.wb-site .wbi-3275a18a375d .field-error{margin-top: 5px; color: #a51c0c; font-size: 14px; font-weight: 600;}\n.wb-site .wbi-3275a18a375d .field-error:empty{display: none;}\n.wb-site .wbi-3275a18a375d .field-hint{margin-top: 5px; font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a18a375d .form-grid{display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 20px;}\n.wb-site .wbi-3275a18a375d .form-grid .full{grid-column: 1 / -1;}\n.wb-site .wbi-3275a18a375d .form-block + .form-block{margin-top: 38px;}\n.wb-site .wbi-3275a18a375d .form-block > h2{margin-bottom: 18px; font-size: 24px;}\n.wb-site .wbi-3275a18a375d .card{padding: clamp(18px, 2.4cqw, 30px); border: 1px solid var(--line); border-radius: var(--radius); background: #fff;}\n.wb-site .wbi-3275a18a375d .card > h3{font-size: 20px;}\n.wb-site .wbi-3275a18a375d .with-sidebar{display: grid; grid-template-columns: 1fr 360px; gap: 36px; align-items: start;}\n.wb-site .wbi-3275a18a375d .sidebar{position: sticky; top: 150px; display: grid; gap: 16px;}\n.wb-site .wbi-3275a18a375d .sidebar .card{display: grid; gap: 14px;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a18a375d .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a18a375d .with-sidebar{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a18a375d .sidebar{position: static;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a18a375d .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a18a375d .product-grid:not(.is-list) .product-body p{display: none;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a18a375d .form-grid{grid-template-columns: minmax(0, 1fr);}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a18a375d *, .wb-site .wbi-3275a18a375d *::before, .wb-site .wbi-3275a18a375d *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a18a375d{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a18a375d",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Your requirement"
      },
      {
       "id": "t1",
       "label": "Label",
       "value": "Enquiry type"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "Select"
      },
      {
       "id": "t3",
       "label": "Option",
       "value": "Bulk product requirements"
      },
      {
       "id": "t4",
       "label": "Option",
       "value": "Multiple product enquiries"
      },
      {
       "id": "t5",
       "label": "Option",
       "value": "Project-based requirements"
      },
      {
       "id": "t6",
       "label": "Option",
       "value": "Dealer enquiries"
      },
      {
       "id": "t7",
       "label": "Option",
       "value": "Contractor enquiries"
      },
      {
       "id": "t8",
       "label": "Option",
       "value": "Recurring supply enquiries"
      },
      {
       "id": "t9",
       "label": "Label",
       "value": "Material list"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t11",
       "label": "Paragraph",
       "value": "Type your list here, attach a document below, or do both."
      },
      {
       "id": "t12",
       "label": "Label",
       "value": "Material requirement document"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t14",
       "label": "Label",
       "value": "Bill of Quantities (BOQ)"
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t16",
       "label": "Heading",
       "value": "Project details"
      },
      {
       "id": "t17",
       "label": "Label",
       "value": "Project name"
      },
      {
       "id": "t18",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t19",
       "label": "Label",
       "value": "Required delivery date"
      },
      {
       "id": "t20",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t21",
       "label": "Label",
       "value": "Delivery location"
      },
      {
       "id": "t22",
       "label": "Label",
       "value": "Additional requirements"
      },
      {
       "id": "t23",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t24",
       "label": "Heading",
       "value": "Contact details"
      },
      {
       "id": "t25",
       "label": "Label",
       "value": "Contact name"
      },
      {
       "id": "t26",
       "label": "Label",
       "value": "Company name"
      },
      {
       "id": "t27",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t28",
       "label": "Label",
       "value": "Mobile number"
      },
      {
       "id": "t29",
       "label": "Label",
       "value": "Email address"
      },
      {
       "id": "t30",
       "label": "Label",
       "value": "Call me back about this requirement"
      },
      {
       "id": "t31",
       "label": "Button",
       "value": "Submit Bulk Requirement"
      },
      {
       "id": "t32",
       "label": "Subheading",
       "value": "What to include"
      },
      {
       "id": "t33",
       "label": "List item",
       "value": "Product name and material"
      },
      {
       "id": "t34",
       "label": "List item",
       "value": "Size, thickness, grade or finish"
      },
      {
       "id": "t35",
       "label": "List item",
       "value": "Quantity and unit"
      },
      {
       "id": "t36",
       "label": "List item",
       "value": "Delivery location and date"
      },
      {
       "id": "t37",
       "label": "Subheading",
       "value": "Prefer to pick products?"
      },
      {
       "id": "t38",
       "label": "Paragraph",
       "value": "Choose sizes and finishes from the catalogue and submit them together."
      },
      {
       "id": "t39",
       "label": "Link",
       "value": "Explore Products"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "27dde874-af88-46b4-8544-e06f565648f7",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Suited to project buyers",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section bg-light\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Suited to project buyers</h2>\n    \n  </div>\n  \n</div>\n<div class=\"industry-grid\">\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/construction-companies.jpg\" alt=\"Construction Companies\" width=\"1080\" height=\"720\" data-wb-media-key=\"m0\"><div><h3 data-wb-text-id=\"t1\">Construction Companies</h3><p data-wb-text-id=\"t2\">Project quantities across structure, services and finishing, requested in one list.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/interior-design.jpg\" alt=\"Interior Design Firms\" width=\"1080\" height=\"720\" data-wb-media-key=\"m1\"><div><h3 data-wb-text-id=\"t3\">Interior Design Firms</h3><p data-wb-text-id=\"t4\">Panels, laminates, tiles and fittings matched to a design scheme.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/architects.jpg\" alt=\"Architects\" width=\"1080\" height=\"720\" data-wb-media-key=\"m2\"><div><h3 data-wb-text-id=\"t5\">Architects</h3><p data-wb-text-id=\"t6\">Compare sizes, finishes and materials while you specify.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/builders-developers.jpg\" alt=\"Builders &amp; Developers\" width=\"1080\" height=\"720\" data-wb-media-key=\"m3\"><div><h3 data-wb-text-id=\"t7\">Builders &amp; Developers</h3><p data-wb-text-id=\"t8\">Recurring supply planned around each phase of a development.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/contractors.jpg\" alt=\"Contractors\" width=\"1080\" height=\"720\" data-wb-media-key=\"m4\"><div><h3 data-wb-text-id=\"t9\">Contractors</h3><p data-wb-text-id=\"t10\">Send a BOQ from site and receive a combined quotation.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/retail-dealers.jpg\" alt=\"Retail Dealers\" width=\"1080\" height=\"720\" data-wb-media-key=\"m5\"><div><h3 data-wb-text-id=\"t11\">Retail Dealers</h3><p data-wb-text-id=\"t12\">Enquire about carton and pack quantities for your shop.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/furniture-manufacturers.jpg\" alt=\"Furniture Manufacturers\" width=\"1080\" height=\"720\" data-wb-media-key=\"m6\"><div><h3 data-wb-text-id=\"t13\">Furniture Manufacturers</h3><p data-wb-text-id=\"t14\">Boards, laminates, adhesives and cabinet hardware together.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/homeowners.jpg\" alt=\"Homeowners\" width=\"1080\" height=\"720\" data-wb-media-key=\"m7\"><div><h3 data-wb-text-id=\"t15\">Homeowners</h3><p data-wb-text-id=\"t16\">Small quantities for a new home, a renovation or one room.</p></div></a>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1fc17e2{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1fc17e2 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1fc17e2{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1fc17e2 h2, .wb-site .wbi-3275a1fc17e2 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1fc17e2 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1fc17e2 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1fc17e2 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1fc17e2 a{color: inherit;}\n.wb-site .wbi-3275a1fc17e2 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1fc17e2 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1fc17e2 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1fc17e2 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1fc17e2 .bg-light{background: var(--light);}\n.wb-site .wbi-3275a1fc17e2 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a1fc17e2 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1fc17e2 .industry-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a1fc17e2 .industry-card{position: relative; display: flex; flex-direction: column; overflow: hidden; border-radius: var(--radius); background: var(--light); text-decoration: none;}\n.wb-site .wbi-3275a1fc17e2 .industry-card img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a1fc17e2 .industry-card:hover img{transform: scale(1.04);}\n.wb-site .wbi-3275a1fc17e2 .industry-card div{position: relative; flex: 1; padding: 16px 18px 20px; background: var(--light); border-top: 5px solid var(--navy);}\n.wb-site .wbi-3275a1fc17e2 .industry-card:nth-child(3n+2) div{border-color: var(--orange);}\n.wb-site .wbi-3275a1fc17e2 .industry-card:nth-child(3n) div{border-color: var(--yellow);}\n.wb-site .wbi-3275a1fc17e2 .industry-card p{margin-top: 5px; color: var(--muted); font-size: 15px;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1fc17e2 .industry-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1fc17e2 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1fc17e2 .industry-grid{grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1fc17e2 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1fc17e2 .product-grid:not(.is-list) .product-body p{display: none;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a1fc17e2 .industry-grid{gap: 10px;}\n.wb-site .wbi-3275a1fc17e2 .industry-card div{padding: 13px;}\n.wb-site .wbi-3275a1fc17e2 .industry-card p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1fc17e2 *, .wb-site .wbi-3275a1fc17e2 *::before, .wb-site .wbi-3275a1fc17e2 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1fc17e2{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1fc17e2",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Suited to project buyers"
      },
      {
       "id": "t1",
       "label": "Subheading",
       "value": "Construction Companies"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Project quantities across structure, services and finishing, requested in one list."
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "Interior Design Firms"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Panels, laminates, tiles and fittings matched to a design scheme."
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Architects"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Compare sizes, finishes and materials while you specify."
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Builders & Developers"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Recurring supply planned around each phase of a development."
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Contractors"
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "Send a BOQ from site and receive a combined quotation."
      },
      {
       "id": "t11",
       "label": "Subheading",
       "value": "Retail Dealers"
      },
      {
       "id": "t12",
       "label": "Paragraph",
       "value": "Enquire about carton and pack quantities for your shop."
      },
      {
       "id": "t13",
       "label": "Subheading",
       "value": "Furniture Manufacturers"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Boards, laminates, adhesives and cabinet hardware together."
      },
      {
       "id": "t15",
       "label": "Subheading",
       "value": "Homeowners"
      },
      {
       "id": "t16",
       "label": "Paragraph",
       "value": "Small quantities for a new home, a renovation or one room."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/construction-companies.jpg",
       "alt": "Construction Companies"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/interior-design.jpg",
       "alt": "Interior Design Firms"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/architects.jpg",
       "alt": "Architects"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/builders-developers.jpg",
       "alt": "Builders & Developers"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/contractors.jpg",
       "alt": "Contractors"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/retail-dealers.jpg",
       "alt": "Retail Dealers"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/furniture-manufacturers.jpg",
       "alt": "Furniture Manufacturers"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/homeowners.jpg",
       "alt": "Homeowners"
      }
     ]
    }
   }
  ],
  "industries": [
   {
    "id": "95a861e3-0071-45da-9891-cfc57b4bb7b4",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Industries we serve",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"page-head has-image\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/interior-fit-out.jpg\" alt=\"\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"wrap\">\n    <h1 data-wb-text-id=\"t0\">Industries we serve</h1>\n    <p data-wb-text-id=\"t1\">Choose the description that fits you to start a quotation.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1d7a662{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1d7a662 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1d7a662{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1d7a662 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1d7a662 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1d7a662 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1d7a662 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1d7a662 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1d7a662 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1d7a662 .page-head{position: relative; isolation: isolate; overflow: hidden; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1d7a662 .page-head h1{color: #fff;}\n.wb-site .wbi-3275a1d7a662 .page-head p{margin-top: 12px; color: #dbe2f0;}\n.wb-site .wbi-3275a1d7a662 .page-head .wrap{padding-block: clamp(30px, 4cqw, 54px);}\n.wb-site .wbi-3275a1d7a662 .page-head.has-image > img{position: absolute; z-index: -2; inset: 0; width: 100%; height: 100%; object-fit: cover;}\n.wb-site .wbi-3275a1d7a662 .page-head.has-image::after{content: \"\"; position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg, rgba(10, 27, 61, .96) 22%, rgba(16, 41, 90, .28));}\n.wb-site .wbi-3275a1d7a662 .page-head.has-image .wrap{padding-block: clamp(58px, 8cqw, 116px);}\n.wb-site .wbi-3275a1d7a662 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1d7a662 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1d7a662 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1d7a662 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1d7a662 *, .wb-site .wbi-3275a1d7a662 *::before, .wb-site .wbi-3275a1d7a662 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1d7a662{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1d7a662",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Industries we serve"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Choose the description that fits you to start a quotation."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/interior-fit-out.jpg"
      }
     ]
    }
   },
   {
    "id": "79446085-7552-43c0-be38-7e1805b9b683",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Construction Companies",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"industry-grid\">\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/construction-companies.jpg\" alt=\"Construction Companies\" width=\"1080\" height=\"720\" data-wb-media-key=\"m0\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t0\">Construction Companies</h2><p data-wb-text-id=\"t1\">Project quantities across structure, services and finishing, requested in one list.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/interior-design.jpg\" alt=\"Interior Design Firms\" width=\"1080\" height=\"720\" data-wb-media-key=\"m1\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t2\">Interior Design Firms</h2><p data-wb-text-id=\"t3\">Panels, laminates, tiles and fittings matched to a design scheme.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/architects.jpg\" alt=\"Architects\" width=\"1080\" height=\"720\" data-wb-media-key=\"m2\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t4\">Architects</h2><p data-wb-text-id=\"t5\">Compare sizes, finishes and materials while you specify.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/builders-developers.jpg\" alt=\"Builders &amp; Developers\" width=\"1080\" height=\"720\" data-wb-media-key=\"m3\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t6\">Builders &amp; Developers</h2><p data-wb-text-id=\"t7\">Recurring supply planned around each phase of a development.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/contractors.jpg\" alt=\"Contractors\" width=\"1080\" height=\"720\" data-wb-media-key=\"m4\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t8\">Contractors</h2><p data-wb-text-id=\"t9\">Send a BOQ from site and receive a combined quotation.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/retail-dealers.jpg\" alt=\"Retail Dealers\" width=\"1080\" height=\"720\" data-wb-media-key=\"m5\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t10\">Retail Dealers</h2><p data-wb-text-id=\"t11\">Enquire about carton and pack quantities for your shop.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/furniture-manufacturers.jpg\" alt=\"Furniture Manufacturers\" width=\"1080\" height=\"720\" data-wb-media-key=\"m6\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t12\">Furniture Manufacturers</h2><p data-wb-text-id=\"t13\">Boards, laminates, adhesives and cabinet hardware together.</p></div></a>\n<a class=\"industry-card\" href=\"/request-quote\"><img src=\"{{CMD_ASSETS}}/images/industries/homeowners.jpg\" alt=\"Homeowners\" width=\"1080\" height=\"720\" data-wb-media-key=\"m7\"><div><h2 style=\"font-size: 20px\" data-wb-text-id=\"t14\">Homeowners</h2><p data-wb-text-id=\"t15\">Small quantities for a new home, a renovation or one room.</p></div></a>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a10808a4{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a10808a4 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a10808a4{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a10808a4 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a10808a4 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a10808a4 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a10808a4 a{color: inherit;}\n.wb-site .wbi-3275a10808a4 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a10808a4 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a10808a4 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a10808a4 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a10808a4 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a10808a4 .industry-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a10808a4 .industry-card{position: relative; display: flex; flex-direction: column; overflow: hidden; border-radius: var(--radius); background: var(--light); text-decoration: none;}\n.wb-site .wbi-3275a10808a4 .industry-card img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a10808a4 .industry-card:hover img{transform: scale(1.04);}\n.wb-site .wbi-3275a10808a4 .industry-card div{position: relative; flex: 1; padding: 16px 18px 20px; background: var(--light); border-top: 5px solid var(--navy);}\n.wb-site .wbi-3275a10808a4 .industry-card:nth-child(3n+2) div{border-color: var(--orange);}\n.wb-site .wbi-3275a10808a4 .industry-card:nth-child(3n) div{border-color: var(--yellow);}\n.wb-site .wbi-3275a10808a4 .industry-card p{margin-top: 5px; color: var(--muted); font-size: 15px;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a10808a4 .industry-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a10808a4 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a10808a4 .industry-grid{grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a10808a4 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a10808a4 .product-grid:not(.is-list) .product-body p{display: none;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a10808a4 .industry-grid{gap: 10px;}\n.wb-site .wbi-3275a10808a4 .industry-card div{padding: 13px;}\n.wb-site .wbi-3275a10808a4 .industry-card p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a10808a4 *, .wb-site .wbi-3275a10808a4 *::before, .wb-site .wbi-3275a10808a4 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a10808a4{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a10808a4",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Construction Companies"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Project quantities across structure, services and finishing, requested in one list."
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Interior Design Firms"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Panels, laminates, tiles and fittings matched to a design scheme."
      },
      {
       "id": "t4",
       "label": "Heading",
       "value": "Architects"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Compare sizes, finishes and materials while you specify."
      },
      {
       "id": "t6",
       "label": "Heading",
       "value": "Builders & Developers"
      },
      {
       "id": "t7",
       "label": "Paragraph",
       "value": "Recurring supply planned around each phase of a development."
      },
      {
       "id": "t8",
       "label": "Heading",
       "value": "Contractors"
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "Send a BOQ from site and receive a combined quotation."
      },
      {
       "id": "t10",
       "label": "Heading",
       "value": "Retail Dealers"
      },
      {
       "id": "t11",
       "label": "Paragraph",
       "value": "Enquire about carton and pack quantities for your shop."
      },
      {
       "id": "t12",
       "label": "Heading",
       "value": "Furniture Manufacturers"
      },
      {
       "id": "t13",
       "label": "Paragraph",
       "value": "Boards, laminates, adhesives and cabinet hardware together."
      },
      {
       "id": "t14",
       "label": "Heading",
       "value": "Homeowners"
      },
      {
       "id": "t15",
       "label": "Paragraph",
       "value": "Small quantities for a new home, a renovation or one room."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/construction-companies.jpg",
       "alt": "Construction Companies"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/interior-design.jpg",
       "alt": "Interior Design Firms"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/architects.jpg",
       "alt": "Architects"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/builders-developers.jpg",
       "alt": "Builders & Developers"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/contractors.jpg",
       "alt": "Contractors"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/retail-dealers.jpg",
       "alt": "Retail Dealers"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/furniture-manufacturers.jpg",
       "alt": "Furniture Manufacturers"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/industries/homeowners.jpg",
       "alt": "Homeowners"
      }
     ]
    }
   },
   {
    "id": "76f12126-cbf1-45a4-80b9-3c723cd75177",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "How it works",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section bg-yellow\">\n  <div class=\"wrap\">\n    <div class=\"section-head\"><h2 data-wb-text-id=\"t0\">How it works</h2></div>\n    <ol class=\"process\">\n      <li><span class=\"process-icon\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg></span><h3 data-wb-text-id=\"t1\">Browse</h3><p data-wb-text-id=\"t2\">Find products and choose sizes, colours and finishes.</p></li>\n      <li><span class=\"process-icon\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"1\"></rect><path d=\"M8.500 7h7M9 12h0M12 12h0M15 12h0M9 16h0M12 16h0M15 16h0\"></path></svg></span><h3 data-wb-text-id=\"t3\">Set quantities</h3><p data-wb-text-id=\"t4\">Enter the quantity and unit for each item.</p></li>\n      <li><span class=\"process-icon\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M21 3 3 10l7 3 3 7zM21 3 10 13\"></path></svg></span><h3 data-wb-text-id=\"t5\">Submit</h3><p data-wb-text-id=\"t6\">Send the basket as one quotation request.</p></li>\n      <li><span class=\"process-icon\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 2h9l4 4v16H6zM15 2v4h4M9 11h7M9 15h7M9 19h4\"></path></svg></span><h3 data-wb-text-id=\"t7\">Receive a quotation</h3><p data-wb-text-id=\"t8\">Our team replies with a customised quotation.</p></li>\n    </ol>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1198fe7{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1198fe7 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1198fe7{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1198fe7 h2, .wb-site .wbi-3275a1198fe7 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1198fe7 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1198fe7 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1198fe7 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1198fe7 ol{list-style: none; margin: 0; padding: 0;}\n.wb-site .wbi-3275a1198fe7 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1198fe7 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1198fe7 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1198fe7 .bg-yellow{background: var(--yellow);}\n.wb-site .wbi-3275a1198fe7 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a1198fe7 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1198fe7 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1198fe7 .process{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; counter-reset: step;}\n.wb-site .wbi-3275a1198fe7 .process li{position: relative; counter-increment: step;}\n.wb-site .wbi-3275a1198fe7 .process li:not(:last-child)::after{content: \"\"; position: absolute; left: 84px; right: -14px; top: 35px; border-top: 3px dashed var(--navy);}\n.wb-site .wbi-3275a1198fe7 .process-icon{display: grid; place-items: center; width: 72px; height: 72px; border-radius: var(--radius); background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1198fe7 .process-icon .icon{width: 34px; height: 34px;}\n.wb-site .wbi-3275a1198fe7 .process h3{margin-top: 16px; font-size: 20px;}\n.wb-site .wbi-3275a1198fe7 .process h3::before{content: counter(step) \". \";}\n.wb-site .wbi-3275a1198fe7 .process p{margin-top: 5px; color: var(--ink);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1198fe7 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1198fe7 .process{grid-template-columns: 1fr 1fr;}\n.wb-site .wbi-3275a1198fe7 .process li:nth-child(2)::after{display: none;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1198fe7 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1198fe7 .product-grid:not(.is-list) .product-body p{display: none;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a1198fe7 .process{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1198fe7 .process li{display: grid; grid-template-columns: 72px 1fr; column-gap: 16px;}\n.wb-site .wbi-3275a1198fe7 .process li::after{display: none;}\n.wb-site .wbi-3275a1198fe7 .process h3{margin-top: 4px;}\n.wb-site .wbi-3275a1198fe7 .process-icon{grid-row: 1 / 3;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1198fe7 *, .wb-site .wbi-3275a1198fe7 *::before, .wb-site .wbi-3275a1198fe7 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1198fe7{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1198fe7",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "How it works"
      },
      {
       "id": "t1",
       "label": "Subheading",
       "value": "Browse"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Find products and choose sizes, colours and finishes."
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "Set quantities"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Enter the quantity and unit for each item."
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Submit"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Send the basket as one quotation request."
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Receive a quotation"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Our team replies with a customised quotation."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "b8e8e2de-7ac6-465d-b20d-560caf28e3b1",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Planning a Large Project? Get a Custom Bulk Quote.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"bulk\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/hero-materials-yard.jpg\" alt=\"Covered materials yard\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"bulk-text\">\n    <h2 data-wb-text-id=\"t0\">Planning a Large Project? Get a Custom Bulk Quote.</h2>\n    <div class=\"bulk-options\">\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t1\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg>Bulk product requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t2\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"1\"></rect><path d=\"M9 4V2.500h6V4M8.500 10h7M8.500 14h7\"></path></svg>Multiple product enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t3\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 21h18M5 21V8l7-4v17M12 9h7v12M8.500 10v0M8.500 14v0M15.500 13v0M15.500 17v0\"></path></svg>Project-based requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t4\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 10v11h16V10M3 10l2-7h14l2 7zM9 21v-6h6v6\"></path></svg>Dealer enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t5\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17h18v2H3zM5 17v-2a7 7 0 0 1 14 0v2M10 13V5h4v8\"></path></svg>Contractor enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t6\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4\"></path></svg>Recurring supply enquiries</a>\n    </div>\n    <a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t7\">Request Bulk Quote</a>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a113e398{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a113e398 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a113e398{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a113e398 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a113e398 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a113e398 a{color: inherit;}\n.wb-site .wbi-3275a113e398 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a113e398 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a113e398 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a113e398 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a113e398 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a113e398 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a113e398 .bulk{display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a113e398 .bulk h2{color: #fff;}\n.wb-site .wbi-3275a113e398 .bulk > img{width: 100%; height: 100%; min-height: 320px; object-fit: cover;}\n.wb-site .wbi-3275a113e398 .bulk-text{padding: clamp(46px, 6cqw, 88px) max(clamp(16px, 3cqw, 32px), calc((100cqw - var(--wrap)) / 2)) clamp(46px, 6cqw, 88px) clamp(16px, 4cqw, 60px);}\n.wb-site .wbi-3275a113e398 .bulk-options{display: grid; grid-template-columns: 1fr 1fr; gap: 0 26px; margin-block: 26px 30px;}\n.wb-site .wbi-3275a113e398 .bulk-options a{display: flex; align-items: center; gap: 12px; min-height: 60px; border-top: 1px solid #3a5288; text-decoration: none; font-weight: 600; line-height: 1.3;}\n.wb-site .wbi-3275a113e398 .bulk-options a:hover{color: var(--yellow);}\n.wb-site .wbi-3275a113e398 .bulk-options .icon{color: var(--yellow);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a113e398 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a113e398 .bulk-options{grid-template-columns: 1fr;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a113e398 .bulk{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a113e398 .bulk > img{height: 250px; min-height: 0;}\n.wb-site .wbi-3275a113e398 .bulk-text{padding: 36px 16px;}\n.wb-site .wbi-3275a113e398 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a113e398 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a113e398 *, .wb-site .wbi-3275a113e398 *::before, .wb-site .wbi-3275a113e398 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a113e398{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a113e398",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Planning a Large Project? Get a Custom Bulk Quote."
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Bulk product requirements"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Multiple product enquiries"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Project-based requirements"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Dealer enquiries"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Contractor enquiries"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Recurring supply enquiries"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Request Bulk Quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/hero-materials-yard.jpg",
       "alt": "Covered materials yard"
      }
     ]
    }
   }
  ],
  "contact": [
   {
    "id": "d8919634-e9a7-4ee5-b6c0-3c936a2aca99",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Contact us",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"page-head\">\n  \n  <div class=\"wrap\">\n    <h1 data-wb-text-id=\"t0\">Contact us</h1>\n    <p data-wb-text-id=\"t1\">Ask about a product, a quantity or a quotation.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1c38d35{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1c38d35 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1c38d35{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1c38d35 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1c38d35 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1c38d35 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1c38d35 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1c38d35 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1c38d35 .page-head{position: relative; isolation: isolate; overflow: hidden; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1c38d35 .page-head h1{color: #fff;}\n.wb-site .wbi-3275a1c38d35 .page-head p{margin-top: 12px; color: #dbe2f0;}\n.wb-site .wbi-3275a1c38d35 .page-head .wrap{padding-block: clamp(30px, 4cqw, 54px);}\n.wb-site .wbi-3275a1c38d35 .page-head.has-image::after{content: \"\"; position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg, rgba(10, 27, 61, .96) 22%, rgba(16, 41, 90, .28));}\n.wb-site .wbi-3275a1c38d35 .page-head.has-image .wrap{padding-block: clamp(58px, 8cqw, 116px);}\n.wb-site .wbi-3275a1c38d35 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1c38d35 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1c38d35 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1c38d35 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1c38d35 *, .wb-site .wbi-3275a1c38d35 *::before, .wb-site .wbi-3275a1c38d35 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1c38d35{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1c38d35",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Contact us"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Ask about a product, a quantity or a quotation."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "ad3dfc05-dc0f-4f6a-87fa-bf1135adf728",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Send a quick enquiry",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"two-col\">\n  <form class=\"card\" data-wb-imported-form=\"\" data-wb-form-index=\"0\">\n  <h3 style=\"margin-bottom: 18px\" data-wb-text-id=\"t0\">Send a quick enquiry</h3>\n  <div class=\"form-grid\">\n<div class=\"field\">\n  <label for=\"name\" data-wb-text-id=\"t1\">Customer name</label>\n  <input type=\"text\" id=\"name\" name=\"name\" required=\"\" autocomplete=\"name\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"company\" data-wb-text-id=\"t2\">Company name <span class=\"optional\" data-wb-text-id=\"t3\">(optional)</span></label>\n  <input type=\"text\" id=\"company\" name=\"company\" autocomplete=\"organization\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"mobile\" data-wb-text-id=\"t4\">Mobile number</label>\n  <input type=\"tel\" id=\"mobile\" name=\"mobile\" required=\"\" inputmode=\"tel\" autocomplete=\"tel\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"email\" data-wb-text-id=\"t5\">Email address</label>\n  <input type=\"email\" id=\"email\" name=\"email\" required=\"\" autocomplete=\"email\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"requirement\" data-wb-text-id=\"t6\">Product requirement</label>\n  <input type=\"text\" id=\"requirement\" name=\"requirement\" required=\"\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field\">\n  <label for=\"quantity\" data-wb-text-id=\"t7\">Required quantity</label>\n  <input type=\"text\" id=\"quantity\" name=\"quantity\" required=\"\" placeholder=\"For example, 50 sheets\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field full\">\n  <label for=\"location\" data-wb-text-id=\"t8\">Delivery location</label>\n  <input type=\"text\" required=\"\" name=\"field\">\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n<div class=\"field full\">\n  <label for=\"notes\" data-wb-text-id=\"t9\">Additional requirements <span class=\"optional\" data-wb-text-id=\"t10\">(optional)</span></label>\n  <textarea id=\"notes\" name=\"notes\" rows=\"4\"></textarea>\n  <p class=\"field-error\" role=\"alert\"></p>\n</div>\n    <div class=\"full\"><button class=\"btn\" type=\"submit\" data-wb-text-id=\"t11\">Send enquiry</button></div>\n  </div>\n<input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form>\n  <div>\n    <h2 style=\"font-size: 26px; margin-bottom: 16px\" data-wb-text-id=\"t12\">Business details</h2>\n    <ul class=\"contact-list\">\n      <li><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z\"></path></svg><b data-wb-text-id=\"t13\">Telephone</b><a href=\"tel:+919847000000\"><span class=\"\" data-wb-text-id=\"t14\">+91 98470 00000</span></a></li>\n      <li><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 20l1.3-4A8.500 8.500 0 1 1 8.500 19z\"></path><path d=\"M9 8.500c0 4 2.500 6.500 6.500 6.500l.8-1.800-2.200-1.200-1 .9c-1-.5-1.700-1.200-2.200-2.200l.9-1-1.200-2.200z\"></path></svg><b data-wb-text-id=\"t15\">WhatsApp</b><span class=\"\" data-wb-text-id=\"t16\">+91 98470 00000</span></li>\n      <li><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"1\"></rect><path d=\"m3 7 9 6 9-6\"></path></svg><b data-wb-text-id=\"t17\">Email</b><a href=\"mailto:sales@example.com\"><span class=\"\" data-wb-text-id=\"t18\">sales@example.com</span></a></li>\n      <li><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z\"></path><circle cx=\"12\" cy=\"10\" r=\"2.500\"></circle></svg><b data-wb-text-id=\"t19\">Location</b><span class=\"\" data-wb-text-id=\"t20\">Kochi, Kerala</span></li>\n      <li><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7v5l3 2\"></path></svg><b data-wb-text-id=\"t21\">Hours</b><span class=\"\" data-wb-text-id=\"t22\">Mon to Sat, 9 am to 7 pm</span></li>\n    </ul>\n    <div class=\"map-slot\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z\"></path><circle cx=\"12\" cy=\"10\" r=\"2.500\"></circle></svg><span data-wb-text-id=\"t23\">Google Maps embed goes here</span></div>\n  </div>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1580f8a{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1580f8a *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1580f8a{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1580f8a h2, .wb-site .wbi-3275a1580f8a h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1580f8a h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1580f8a h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1580f8a p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1580f8a a{color: inherit;}\n.wb-site .wbi-3275a1580f8a ul{list-style: none; margin: 0; padding: 0;}\n.wb-site .wbi-3275a1580f8a button, .wb-site .wbi-3275a1580f8a input, .wb-site .wbi-3275a1580f8a textarea{font: inherit; color: inherit;}\n.wb-site .wbi-3275a1580f8a :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1580f8a .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1580f8a .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1580f8a .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1580f8a .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1580f8a .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1580f8a .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1580f8a .two-col{display: grid; grid-template-columns: 7fr 5fr; gap: clamp(26px, 4cqw, 60px); align-items: start;}\n.wb-site .wbi-3275a1580f8a label{display: block; margin-bottom: 6px; font-size: 15px; font-weight: 620;}\n.wb-site .wbi-3275a1580f8a .optional{font-weight: 400; color: var(--muted);}\n.wb-site .wbi-3275a1580f8a .field input, .wb-site .wbi-3275a1580f8a .field textarea{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a1580f8a .field textarea{min-height: 108px; resize: vertical;}\n.wb-site .wbi-3275a1580f8a .field input::file-selector-button{margin-right: 12px; padding: 9px 14px; border: 0; border-radius: 3px; background: var(--navy); color: #fff; font: inherit; font-weight: 650; cursor: pointer;}\n.wb-site .wbi-3275a1580f8a .field-error{margin-top: 5px; color: #a51c0c; font-size: 14px; font-weight: 600;}\n.wb-site .wbi-3275a1580f8a .field-error:empty{display: none;}\n.wb-site .wbi-3275a1580f8a .form-grid{display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 20px;}\n.wb-site .wbi-3275a1580f8a .form-grid .full{grid-column: 1 / -1;}\n.wb-site .wbi-3275a1580f8a .card{padding: clamp(18px, 2.4cqw, 30px); border: 1px solid var(--line); border-radius: var(--radius); background: #fff;}\n.wb-site .wbi-3275a1580f8a .card > h3{font-size: 20px;}\n.wb-site .wbi-3275a1580f8a .contact-list li{display: grid; grid-template-columns: 30px 120px 1fr; gap: 8px; align-items: center; padding-block: 14px; border-top: 1px solid var(--line);}\n.wb-site .wbi-3275a1580f8a .contact-list .icon{color: var(--orange-text);}\n.wb-site .wbi-3275a1580f8a .contact-list b{font-weight: 650;}\n.wb-site .wbi-3275a1580f8a .map-slot{display: grid; place-content: center; justify-items: center; gap: 8px; min-height: 230px; margin-top: 18px; padding: 20px; border: 1.5px dashed var(--field); border-radius: var(--radius); background: #fff; color: var(--muted); text-align: center;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1580f8a .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1580f8a .two-col{grid-template-columns: minmax(0, 1fr);}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1580f8a .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1580f8a .product-grid:not(.is-list) .product-body p{display: none;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-3275a1580f8a .form-grid{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1580f8a .contact-list li{grid-template-columns: 30px 1fr;}\n.wb-site .wbi-3275a1580f8a .contact-list li > :last-child{grid-column: 2;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1580f8a *, .wb-site .wbi-3275a1580f8a *::before, .wb-site .wbi-3275a1580f8a *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1580f8a{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1580f8a",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Send a quick enquiry"
      },
      {
       "id": "t1",
       "label": "Label",
       "value": "Customer name"
      },
      {
       "id": "t2",
       "label": "Label",
       "value": "Company name"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t4",
       "label": "Label",
       "value": "Mobile number"
      },
      {
       "id": "t5",
       "label": "Label",
       "value": "Email address"
      },
      {
       "id": "t6",
       "label": "Label",
       "value": "Product requirement"
      },
      {
       "id": "t7",
       "label": "Label",
       "value": "Required quantity"
      },
      {
       "id": "t8",
       "label": "Label",
       "value": "Delivery location"
      },
      {
       "id": "t9",
       "label": "Label",
       "value": "Additional requirements"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t11",
       "label": "Button",
       "value": "Send enquiry"
      },
      {
       "id": "t12",
       "label": "Heading",
       "value": "Business details"
      },
      {
       "id": "t13",
       "label": "Bold text",
       "value": "Telephone"
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "+91 98470 00000"
      },
      {
       "id": "t15",
       "label": "Bold text",
       "value": "WhatsApp"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "+91 98470 00000"
      },
      {
       "id": "t17",
       "label": "Bold text",
       "value": "Email"
      },
      {
       "id": "t18",
       "label": "Text",
       "value": "sales@example.com"
      },
      {
       "id": "t19",
       "label": "Bold text",
       "value": "Location"
      },
      {
       "id": "t20",
       "label": "Text",
       "value": "Kochi, Kerala"
      },
      {
       "id": "t21",
       "label": "Bold text",
       "value": "Hours"
      },
      {
       "id": "t22",
       "label": "Text",
       "value": "Mon to Sat, 9 am to 7 pm"
      },
      {
       "id": "t23",
       "label": "Text",
       "value": "Google Maps embed goes here"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "4ceb679e-6c1a-434b-b0d8-6dcb2b48e017",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Common questions",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section bg-light\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Common questions</h2>\n    \n  </div>\n  \n</div>\n<div class=\"faq\">\n  <details open=\"\">\n    <summary data-wb-text-id=\"t1\">Are prices shown on the website?</summary>\n    <p data-wb-text-id=\"t2\">Products are quoted by quantity, specification and delivery location. Add items to your quote basket and submit them together to ask for a price.</p>\n  </details>\n  <details>\n    <summary data-wb-text-id=\"t3\">Can I request several products in one enquiry?</summary>\n    <p data-wb-text-id=\"t4\">Yes. Add every product to the quote basket, set the quantity and unit for each one, then submit a single request.</p>\n  </details>\n  <details>\n    <summary data-wb-text-id=\"t5\">Can I send a BOQ instead of choosing products?</summary>\n    <p data-wb-text-id=\"t6\">Yes. The bulk enquiry page accepts a typed list or an attached document.</p>\n  </details>\n  <details>\n    <summary data-wb-text-id=\"t7\">Can homeowners send an enquiry for a small quantity?</summary>\n    <p data-wb-text-id=\"t8\">Yes. Enter the quantity you need. The team will confirm whether a minimum order applies.</p>\n  </details>\n  <details>\n    <summary data-wb-text-id=\"t9\">Do I pay online?</summary>\n    <p data-wb-text-id=\"t10\">No. The website collects your requirements only. Payment and delivery terms are agreed with you after the quotation.</p>\n  </details>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1387952{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1387952 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1387952{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1387952 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1387952 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1387952 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1387952 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1387952 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1387952 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1387952 .bg-light{background: var(--light);}\n.wb-site .wbi-3275a1387952 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a1387952 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1387952 .faq details{border-top: 1px solid var(--line);}\n.wb-site .wbi-3275a1387952 .faq details:last-child{border-bottom: 1px solid var(--line);}\n.wb-site .wbi-3275a1387952 .faq summary{display: flex; justify-content: space-between; align-items: center; gap: 16px; padding-block: 17px; font-weight: 650; font-size: 17px; cursor: pointer; list-style: none;}\n.wb-site .wbi-3275a1387952 .faq summary::-webkit-details-marker{display: none;}\n.wb-site .wbi-3275a1387952 .faq summary::after{content: \"+\"; font-size: 26px; line-height: 1; color: var(--orange-text);}\n.wb-site .wbi-3275a1387952 .faq [open] summary::after{content: \"\\2212\";}\n.wb-site .wbi-3275a1387952 .faq details p{padding-bottom: 18px; color: var(--muted);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1387952 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1387952 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1387952 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1387952 *, .wb-site .wbi-3275a1387952 *::before, .wb-site .wbi-3275a1387952 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1387952{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1387952",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Common questions"
      },
      {
       "id": "t1",
       "label": "Question",
       "value": "Are prices shown on the website?"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Products are quoted by quantity, specification and delivery location. Add items to your quote basket and submit them together to ask for a price."
      },
      {
       "id": "t3",
       "label": "Question",
       "value": "Can I request several products in one enquiry?"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Yes. Add every product to the quote basket, set the quantity and unit for each one, then submit a single request."
      },
      {
       "id": "t5",
       "label": "Question",
       "value": "Can I send a BOQ instead of choosing products?"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Yes. The bulk enquiry page accepts a typed list or an attached document."
      },
      {
       "id": "t7",
       "label": "Question",
       "value": "Can homeowners send an enquiry for a small quantity?"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Yes. Enter the quantity you need. The team will confirm whether a minimum order applies."
      },
      {
       "id": "t9",
       "label": "Question",
       "value": "Do I pay online?"
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "No. The website collects your requirements only. Payment and delivery terms are agreed with you after the quotation."
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "privacy-policy": [
   {
    "id": "809a1501-8bac-47f1-9f89-0e018d075315",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Privacy Policy",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"page-head\">\n  \n  <div class=\"wrap\">\n    <h1 data-wb-text-id=\"t0\">Privacy Policy</h1>\n    <p data-wb-text-id=\"t1\">Draft structure. The final text needs to be supplied and approved by the business.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1dbb7e6{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1dbb7e6 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1dbb7e6{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1dbb7e6 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1dbb7e6 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1dbb7e6 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1dbb7e6 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1dbb7e6 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1dbb7e6 .page-head{position: relative; isolation: isolate; overflow: hidden; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1dbb7e6 .page-head h1{color: #fff;}\n.wb-site .wbi-3275a1dbb7e6 .page-head p{margin-top: 12px; color: #dbe2f0;}\n.wb-site .wbi-3275a1dbb7e6 .page-head .wrap{padding-block: clamp(30px, 4cqw, 54px);}\n.wb-site .wbi-3275a1dbb7e6 .page-head.has-image::after{content: \"\"; position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg, rgba(10, 27, 61, .96) 22%, rgba(16, 41, 90, .28));}\n.wb-site .wbi-3275a1dbb7e6 .page-head.has-image .wrap{padding-block: clamp(58px, 8cqw, 116px);}\n.wb-site .wbi-3275a1dbb7e6 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1dbb7e6 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1dbb7e6 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1dbb7e6 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1dbb7e6 *, .wb-site .wbi-3275a1dbb7e6 *::before, .wb-site .wbi-3275a1dbb7e6 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1dbb7e6{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1dbb7e6",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Privacy Policy"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Draft structure. The final text needs to be supplied and approved by the business."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "d7f45ab2-a1c5-4e5f-ac4e-78e2d53d1024",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Information collected",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<h2 style=\"font-size: 24px; margin-top: 28px\" data-wb-text-id=\"t0\">Information collected</h2>\n<p class=\"muted\" style=\"margin-top: 8px\" data-wb-text-id=\"t1\">List the enquiry form fields, uploaded documents and any analytics used.</p>\n<h2 style=\"font-size: 24px; margin-top: 28px\" data-wb-text-id=\"t2\">How it is used</h2>\n<p class=\"muted\" style=\"margin-top: 8px\" data-wb-text-id=\"t3\">Explain how enquiries are reviewed and quoted.</p>\n<h2 style=\"font-size: 24px; margin-top: 28px\" data-wb-text-id=\"t4\">Sharing</h2>\n<p class=\"muted\" style=\"margin-top: 8px\" data-wb-text-id=\"t5\">State whether details are shared with suppliers or delivery partners.</p>\n<h2 style=\"font-size: 24px; margin-top: 28px\" data-wb-text-id=\"t6\">Storage and deletion</h2>\n<p class=\"muted\" style=\"margin-top: 8px\" data-wb-text-id=\"t7\">State how long enquiries are kept and how a customer can ask for removal.</p>\n<h2 style=\"font-size: 24px; margin-top: 28px\" data-wb-text-id=\"t8\">Contact</h2>\n<p class=\"muted\" style=\"margin-top: 8px\" data-wb-text-id=\"t9\">Add the person or email address for privacy questions.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a16722aa{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a16722aa *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a16722aa{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a16722aa h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a16722aa h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a16722aa p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a16722aa :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a16722aa .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a16722aa .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a16722aa .muted{color: var(--muted);}\n.wb-site .wbi-3275a16722aa .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a16722aa .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a16722aa .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a16722aa .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a16722aa *, .wb-site .wbi-3275a16722aa *::before, .wb-site .wbi-3275a16722aa *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a16722aa{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a16722aa",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Information collected"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "List the enquiry form fields, uploaded documents and any analytics used."
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "How it is used"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Explain how enquiries are reviewed and quoted."
      },
      {
       "id": "t4",
       "label": "Heading",
       "value": "Sharing"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "State whether details are shared with suppliers or delivery partners."
      },
      {
       "id": "t6",
       "label": "Heading",
       "value": "Storage and deletion"
      },
      {
       "id": "t7",
       "label": "Paragraph",
       "value": "State how long enquiries are kept and how a customer can ask for removal."
      },
      {
       "id": "t8",
       "label": "Heading",
       "value": "Contact"
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "Add the person or email address for privacy questions."
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "terms-and-conditions": [
   {
    "id": "6bf1c19b-9575-4852-b2c0-119f031ae54a",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Terms and Conditions",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"page-head\">\n  \n  <div class=\"wrap\">\n    <h1 data-wb-text-id=\"t0\">Terms and Conditions</h1>\n    <p data-wb-text-id=\"t1\">Draft structure. The final text needs to be supplied and approved by the business.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a10d9712{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a10d9712 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a10d9712{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a10d9712 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a10d9712 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a10d9712 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a10d9712 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a10d9712 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a10d9712 .page-head{position: relative; isolation: isolate; overflow: hidden; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a10d9712 .page-head h1{color: #fff;}\n.wb-site .wbi-3275a10d9712 .page-head p{margin-top: 12px; color: #dbe2f0;}\n.wb-site .wbi-3275a10d9712 .page-head .wrap{padding-block: clamp(30px, 4cqw, 54px);}\n.wb-site .wbi-3275a10d9712 .page-head.has-image::after{content: \"\"; position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg, rgba(10, 27, 61, .96) 22%, rgba(16, 41, 90, .28));}\n.wb-site .wbi-3275a10d9712 .page-head.has-image .wrap{padding-block: clamp(58px, 8cqw, 116px);}\n.wb-site .wbi-3275a10d9712 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a10d9712 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a10d9712 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a10d9712 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a10d9712 *, .wb-site .wbi-3275a10d9712 *::before, .wb-site .wbi-3275a10d9712 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a10d9712{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a10d9712",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Terms and Conditions"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Draft structure. The final text needs to be supplied and approved by the business."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "7e7d660f-c768-4896-a808-7b3dbc5be275",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Quotations",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<h2 style=\"font-size: 24px; margin-top: 28px\" data-wb-text-id=\"t0\">Quotations</h2>\n<p class=\"muted\" style=\"margin-top: 8px\" data-wb-text-id=\"t1\">State the validity period and how a quotation is accepted.</p>\n<h2 style=\"font-size: 24px; margin-top: 28px\" data-wb-text-id=\"t2\">Prices and taxes</h2>\n<p class=\"muted\" style=\"margin-top: 8px\" data-wb-text-id=\"t3\">Explain GST, delivery charges and price changes.</p>\n<h2 style=\"font-size: 24px; margin-top: 28px\" data-wb-text-id=\"t4\">Product information</h2>\n<p class=\"muted\" style=\"margin-top: 8px\" data-wb-text-id=\"t5\">Explain that images and colours are indicative.</p>\n<h2 style=\"font-size: 24px; margin-top: 28px\" data-wb-text-id=\"t6\">Orders and delivery</h2>\n<p class=\"muted\" style=\"margin-top: 8px\" data-wb-text-id=\"t7\">Add confirmed order, delivery and unloading terms.</p>\n<h2 style=\"font-size: 24px; margin-top: 28px\" data-wb-text-id=\"t8\">Returns</h2>\n<p class=\"muted\" style=\"margin-top: 8px\" data-wb-text-id=\"t9\">Add the return and damage policy.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a15c1c15{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a15c1c15 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a15c1c15{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a15c1c15 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a15c1c15 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a15c1c15 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a15c1c15 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a15c1c15 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a15c1c15 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a15c1c15 .muted{color: var(--muted);}\n.wb-site .wbi-3275a15c1c15 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a15c1c15 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a15c1c15 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a15c1c15 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a15c1c15 *, .wb-site .wbi-3275a15c1c15 *::before, .wb-site .wbi-3275a15c1c15 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a15c1c15{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a15c1c15",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Quotations"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "State the validity period and how a quotation is accepted."
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Prices and taxes"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Explain GST, delivery charges and price changes."
      },
      {
       "id": "t4",
       "label": "Heading",
       "value": "Product information"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Explain that images and colours are indicative."
      },
      {
       "id": "t6",
       "label": "Heading",
       "value": "Orders and delivery"
      },
      {
       "id": "t7",
       "label": "Paragraph",
       "value": "Add confirmed order, delivery and unloading terms."
      },
      {
       "id": "t8",
       "label": "Heading",
       "value": "Returns"
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "Add the return and damage policy."
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "adhesives-sealants": [
   {
    "id": "7de8e9f3-5c07-4e8f-b4e3-e0afbcc06ce5",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Adhesives Sealants block 1",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><nav class=\"breadcrumb wrap\" aria-label=\"Breadcrumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a> <span>/</span> <a href=\"/categories\" data-wb-text-id=\"t1\">Product Categories</a> <span>/</span> <span data-wb-text-id=\"t2\">Adhesives &amp; Sealants</span></nav></main>",
     "css": ".wb-site .wbi-3275a1c33b4e{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1c33b4e *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1c33b4e{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1c33b4e a{color: inherit;}\n.wb-site .wbi-3275a1c33b4e :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1c33b4e .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1c33b4e .breadcrumb{display: flex; flex-wrap: wrap; gap: 8px; padding-block: 16px; font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a1c33b4e .breadcrumb a{text-underline-offset: 3px;}\n.wb-site .wbi-3275a1c33b4e .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1c33b4e .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1c33b4e .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1c33b4e .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1c33b4e *, .wb-site .wbi-3275a1c33b4e *::before, .wb-site .wbi-3275a1c33b4e *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1c33b4e{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1c33b4e",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Product Categories"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Adhesives & Sealants"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "777b4b0e-67dc-49b4-b26d-0fa21e19370e",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Adhesives & Sealants",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-block: 8px 30px\">\n    <h1 data-wb-text-id=\"t0\">Adhesives &amp; Sealants</h1>\n    <p class=\"lead muted\" style=\"margin-top: 12px\" data-wb-text-id=\"t1\">Wood adhesives, sealants and bonding agents for site and workshop.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1d99ec8{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1d99ec8 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1d99ec8{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1d99ec8 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1d99ec8 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1d99ec8 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1d99ec8 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1d99ec8 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1d99ec8 .lead{font-size: 18px;}\n.wb-site .wbi-3275a1d99ec8 .muted{color: var(--muted);}\n.wb-site .wbi-3275a1d99ec8 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1d99ec8 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1d99ec8 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1d99ec8 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1d99ec8 *, .wb-site .wbi-3275a1d99ec8 *::before, .wb-site .wbi-3275a1d99ec8 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1d99ec8{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1d99ec8",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Wood adhesives, sealants and bonding agents for site and workshop."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "22bcc830-5ccf-4cac-badc-23bc6709175f",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Wood Adhesive",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-bottom: 70px\">\n\n<div class=\"toolbar\">\n  \n  <div>\n    \n    <select aria-label=\"Sort products\" data-wb-products-sort=\"\" data-wb-products-for=\"adhesives-sealants-1\"><option value=\"\" data-wb-text-id=\"t0\">Featured</option><option value=\"lo\" data-wb-text-id=\"t1\">Price: low to high</option><option value=\"hi\" data-wb-text-id=\"t2\">Price: high to low</option></select>\n    \n  </div>\n</div>\n<div class=\"product-grid\" data-wb-products=\"adhesives-sealants-1\" data-wb-products-detail=\"/product\" data-wb-products-categories=\"Adhesives &amp; Sealants\">\n<article class=\"product-card\" data-wb-product-card=\"\">\n  <a class=\"product-image\" href=\"/product/wood-adhesive\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t3\">Adhesives &amp; Sealants</span>\n    <h3><a href=\"/product/wood-adhesive\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t4\">Wood Adhesive</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t5\">White adhesive for plywood, laminate and joinery.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t6\">Unit: Packs or Buckets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t7\">₹420</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t8\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t9\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t10\">Request quote</button><a class=\"text-link\" href=\"/product/wood-adhesive\" data-wb-product-link=\"\" data-wb-text-id=\"t11\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/silicone-acrylic-sealant\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t12\">Adhesives &amp; Sealants</span>\n    <h3><a href=\"/product/silicone-acrylic-sealant\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t13\">Silicone &amp; Acrylic Sealant</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t14\">Cartridge sealants for joints and gaps.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t15\">Unit: Cartridges or Cartons</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t16\">₹260</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t17\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t18\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t19\">Request quote</button><a class=\"text-link\" href=\"/product/silicone-acrylic-sealant\" data-wb-product-link=\"\" data-wb-text-id=\"t20\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/bonding-agent-admixture\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/construction-chemicals-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t21\">Adhesives &amp; Sealants</span>\n    <h3><a href=\"/product/bonding-agent-admixture\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t22\">Bonding Agent &amp; Admixture</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t23\">Liquid additives for concrete and repairs.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t24\">Unit: Cans</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t25\">₹550</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t26\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t27\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t28\">Request quote</button><a class=\"text-link\" href=\"/product/bonding-agent-admixture\" data-wb-product-link=\"\" data-wb-text-id=\"t29\">View Details</a>\n    </div>\n  </div>\n</article>\n</div><p class=\"product-empty\" data-wb-products-empty=\"\" hidden=\"\" data-wb-text-id=\"t30\">No products match your search.</p>\n<div class=\"empty-state\" data-no-results=\"\" hidden=\"\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg><h2 data-wb-text-id=\"t31\">No matching products</h2><p data-wb-text-id=\"t32\">Remove a filter, or describe what you need and the team will check.</p><a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t33\">Describe your requirement</a></div>\n\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a14898f6{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a14898f6 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a14898f6{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a14898f6 h2, .wb-site .wbi-3275a14898f6 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a14898f6 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a14898f6 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a14898f6 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a14898f6 a{color: inherit;}\n.wb-site .wbi-3275a14898f6 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a14898f6 button, .wb-site .wbi-3275a14898f6 select{font: inherit; color: inherit;}\n.wb-site .wbi-3275a14898f6 [hidden]{display: none !important;}\n.wb-site .wbi-3275a14898f6 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a14898f6 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a14898f6 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a14898f6 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a14898f6 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a14898f6 .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a14898f6 .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a14898f6 .btn-small{min-height: 44px; padding: 8px 14px; font-size: 15px;}\n.wb-site .wbi-3275a14898f6 .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a14898f6 .product-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a14898f6 .product-card{display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; transition: box-shadow .2s;}\n.wb-site .wbi-3275a14898f6 .product-card:hover{box-shadow: 0 12px 30px rgba(10, 27, 61, .14);}\n.wb-site .wbi-3275a14898f6 .product-image{display: block; overflow: hidden; background: #d6d8da;}\n.wb-site .wbi-3275a14898f6 .product-image img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a14898f6 .product-card:hover .product-image img{transform: scale(1.035);}\n.wb-site .wbi-3275a14898f6 .product-body{flex: 1; display: flex; flex-direction: column; gap: 5px; padding: 15px 16px 16px;}\n.wb-site .wbi-3275a14898f6 .product-category{font-size: 14px; font-weight: 600; color: var(--orange-text);}\n.wb-site .wbi-3275a14898f6 .product-body h3 a{text-decoration: none;}\n.wb-site .wbi-3275a14898f6 .product-body h3 a:hover{text-decoration: underline; text-underline-offset: 3px;}\n.wb-site .wbi-3275a14898f6 .product-body p{color: var(--muted); font-size: 15px; line-height: 1.45;}\n.wb-site .wbi-3275a14898f6 .product-unit{font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a14898f6 .product-price{margin-top: auto; padding-top: 8px; font-weight: 700; color: var(--navy);}\n.wb-site .wbi-3275a14898f6 .product-actions{display: grid; gap: 8px; margin-top: 6px;}\n.wb-site .wbi-3275a14898f6 .product-actions .text-link{justify-self: start; padding-bottom: 0; font-size: 15px;}\n.wb-site .wbi-3275a14898f6 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a14898f6 .product-grid.is-list .product-card{display: grid; grid-template-columns: 230px 1fr;}\n.wb-site .wbi-3275a14898f6 .product-grid.is-list .product-image img{height: 100%;}\n.wb-site .wbi-3275a14898f6 .product-grid.is-list .product-body{display: grid; grid-template-columns: 1fr 200px; column-gap: 24px; align-content: center;}\n.wb-site .wbi-3275a14898f6 .product-grid.is-list .product-body > *{grid-column: 1; margin-top: 0;}\n.wb-site .wbi-3275a14898f6 .product-grid.is-list .product-actions{grid-column: 2; grid-row: 1 / 7; align-self: center;}\n.wb-site .wbi-3275a14898f6 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a14898f6 .toolbar{display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px;}\n.wb-site .wbi-3275a14898f6 .toolbar > div{display: flex; gap: 10px;}\n.wb-site .wbi-3275a14898f6 .toolbar select{width: auto;}\n.wb-site .wbi-3275a14898f6 .toolbar select{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a14898f6 .toolbar select{width: auto;}\n.wb-site .wbi-3275a14898f6 .toolbar select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a14898f6 .empty-state{display: grid; justify-items: center; gap: 14px; padding: 60px 16px; border-radius: var(--radius); background: var(--light); text-align: center;}\n.wb-site .wbi-3275a14898f6 .empty-state .icon{width: 46px; height: 46px; color: var(--orange-text);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a14898f6 .product-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a14898f6 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a14898f6 .product-grid, .wb-site .wbi-3275a14898f6 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a14898f6 .product-grid .product-body{padding: 12px;}\n.wb-site .wbi-3275a14898f6 .product-body h3{font-size: 16px;}\n.wb-site .wbi-3275a14898f6 .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a14898f6 .product-actions .btn{padding-inline: 6px;}\n.wb-site .wbi-3275a14898f6 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a14898f6 .product-grid.is-list .product-card{grid-template-columns: 110px 1fr;}\n.wb-site .wbi-3275a14898f6 .product-grid.is-list .product-body{display: flex;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a14898f6 *, .wb-site .wbi-3275a14898f6 *::before, .wb-site .wbi-3275a14898f6 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a14898f6{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}\n.wb-site .wbi-3275a14898f6 .product-was{display:block;color:var(--muted);font-size:.85em;font-weight:500}\n.wb-site .wbi-3275a14898f6 .product-was[hidden], .wb-site .wbi-3275a14898f6 .product-empty[hidden]{display:none}",
     "scope": "wbi-3275a14898f6",
     "texts": [
      {
       "id": "t0",
       "label": "Option",
       "value": "Featured"
      },
      {
       "id": "t1",
       "label": "Option",
       "value": "Price: low to high"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "Price: high to low"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Wood Adhesive"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "White adhesive for plywood, laminate and joinery."
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Unit: Packs or Buckets"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "₹420"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t13",
       "label": "Link",
       "value": "Silicone & Acrylic Sealant"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Cartridge sealants for joints and gaps."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Unit: Cartridges or Cartons"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "₹260"
      },
      {
       "id": "t17",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t18",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t19",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t20",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t22",
       "label": "Link",
       "value": "Bonding Agent & Admixture"
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "Liquid additives for concrete and repairs."
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "Unit: Cans"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "₹550"
      },
      {
       "id": "t26",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t27",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t28",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t29",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t30",
       "label": "Paragraph",
       "value": "No products match your search."
      },
      {
       "id": "t31",
       "label": "Heading",
       "value": "No matching products"
      },
      {
       "id": "t32",
       "label": "Paragraph",
       "value": "Remove a filter, or describe what you need and the team will check."
      },
      {
       "id": "t33",
       "label": "Link",
       "value": "Describe your requirement"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-2.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/construction-chemicals-2.jpg"
      }
     ]
    }
   },
   {
    "id": "f23f3f1f-751a-4a1b-8df2-132eed2b372a",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Planning a Large Project? Get a Custom Bulk Quote.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"bulk\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/construction-site.jpg\" alt=\"Concrete building frame with scaffolding and a tower crane\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"bulk-text\">\n    <h2 data-wb-text-id=\"t0\">Planning a Large Project? Get a Custom Bulk Quote.</h2>\n    <div class=\"bulk-options\">\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t1\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg>Bulk product requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t2\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"1\"></rect><path d=\"M9 4V2.500h6V4M8.500 10h7M8.500 14h7\"></path></svg>Multiple product enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t3\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 21h18M5 21V8l7-4v17M12 9h7v12M8.500 10v0M8.500 14v0M15.500 13v0M15.500 17v0\"></path></svg>Project-based requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t4\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 10v11h16V10M3 10l2-7h14l2 7zM9 21v-6h6v6\"></path></svg>Dealer enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t5\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17h18v2H3zM5 17v-2a7 7 0 0 1 14 0v2M10 13V5h4v8\"></path></svg>Contractor enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t6\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4\"></path></svg>Recurring supply enquiries</a>\n    </div>\n    <a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t7\">Request Bulk Quote</a>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1b4218d{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1b4218d *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1b4218d{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1b4218d h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1b4218d h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1b4218d a{color: inherit;}\n.wb-site .wbi-3275a1b4218d img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1b4218d :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1b4218d .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1b4218d .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1b4218d .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1b4218d .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1b4218d .bulk{display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1b4218d .bulk h2{color: #fff;}\n.wb-site .wbi-3275a1b4218d .bulk > img{width: 100%; height: 100%; min-height: 320px; object-fit: cover;}\n.wb-site .wbi-3275a1b4218d .bulk-text{padding: clamp(46px, 6cqw, 88px) max(clamp(16px, 3cqw, 32px), calc((100cqw - var(--wrap)) / 2)) clamp(46px, 6cqw, 88px) clamp(16px, 4cqw, 60px);}\n.wb-site .wbi-3275a1b4218d .bulk-options{display: grid; grid-template-columns: 1fr 1fr; gap: 0 26px; margin-block: 26px 30px;}\n.wb-site .wbi-3275a1b4218d .bulk-options a{display: flex; align-items: center; gap: 12px; min-height: 60px; border-top: 1px solid #3a5288; text-decoration: none; font-weight: 600; line-height: 1.3;}\n.wb-site .wbi-3275a1b4218d .bulk-options a:hover{color: var(--yellow);}\n.wb-site .wbi-3275a1b4218d .bulk-options .icon{color: var(--yellow);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1b4218d .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1b4218d .bulk-options{grid-template-columns: 1fr;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1b4218d .bulk{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1b4218d .bulk > img{height: 250px; min-height: 0;}\n.wb-site .wbi-3275a1b4218d .bulk-text{padding: 36px 16px;}\n.wb-site .wbi-3275a1b4218d .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1b4218d .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1b4218d *, .wb-site .wbi-3275a1b4218d *::before, .wb-site .wbi-3275a1b4218d *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1b4218d{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1b4218d",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Planning a Large Project? Get a Custom Bulk Quote."
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Bulk product requirements"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Multiple product enquiries"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Project-based requirements"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Dealer enquiries"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Contractor enquiries"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Recurring supply enquiries"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Request Bulk Quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/construction-site.jpg",
       "alt": "Concrete building frame with scaffolding and a tower crane"
      }
     ]
    }
   },
   {
    "id": "a227c58a-fea5-43ef-a26a-16e0e34c810a",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Other categories",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Other categories</h2>\n    \n  </div>\n  \n</div>\n<div class=\"category-grid\">\n<a class=\"category-card\" href=\"/pvc-products\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"PVC Products &amp; Boxes\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"><span data-wb-text-id=\"t1\">PVC Products &amp; Boxes</span></a>\n<a class=\"category-card is-orange\" href=\"/interior-materials\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg\" alt=\"Interior Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"><span data-wb-text-id=\"t2\">Interior Materials</span></a>\n<a class=\"category-card\" href=\"/plywood-boards\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg\" alt=\"Plywood &amp; Boards\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"><span data-wb-text-id=\"t3\">Plywood &amp; Boards</span></a>\n<a class=\"category-card is-yellow\" href=\"/laminates-panels\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"Laminates &amp; Decorative Panels\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"><span data-wb-text-id=\"t4\">Laminates &amp; Decorative Panels</span></a>\n<a class=\"category-card\" href=\"/hardware-fittings\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"Hardware &amp; Fittings\" width=\"960\" height=\"720\" data-wb-media-key=\"m4\"><span data-wb-text-id=\"t5\">Hardware &amp; Fittings</span></a>\n<a class=\"category-card is-yellow\" href=\"/construction-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg\" alt=\"Construction Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m5\"><span data-wb-text-id=\"t6\">Construction Accessories</span></a>\n<a class=\"category-card\" href=\"/adhesives-sealants\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg\" alt=\"Adhesives &amp; Sealants\" width=\"960\" height=\"720\" data-wb-media-key=\"m6\"><span data-wb-text-id=\"t7\">Adhesives &amp; Sealants</span></a>\n<a class=\"category-card is-orange\" href=\"/ceiling-partition\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"Ceiling &amp; Partition Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m7\"><span data-wb-text-id=\"t8\">Ceiling &amp; Partition Materials</span></a>\n<a class=\"category-card\" href=\"/electrical-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg\" alt=\"Electrical Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m8\"><span data-wb-text-id=\"t9\">Electrical Accessories</span></a>\n<a class=\"category-card is-yellow\" href=\"/other-materials\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"Other Building Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m9\"><span data-wb-text-id=\"t10\">Other Building Materials</span></a>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1424d6d{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1424d6d *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1424d6d{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1424d6d h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1424d6d h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1424d6d a{color: inherit;}\n.wb-site .wbi-3275a1424d6d img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1424d6d :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1424d6d .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1424d6d .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1424d6d .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a1424d6d .category-grid{display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px;}\n.wb-site .wbi-3275a1424d6d .category-card{display: flex; flex-direction: column; overflow: hidden; border-radius: var(--radius); text-decoration: none; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1424d6d .category-card img{width: 100%; aspect-ratio: 1; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a1424d6d .category-card:hover img{transform: scale(1.05);}\n.wb-site .wbi-3275a1424d6d .category-card span{position: relative; flex: 1; display: flex; align-items: center; min-height: 72px; padding: 13px 15px; background: inherit; font-size: 17px; font-weight: 700; line-height: 1.25;}\n.wb-site .wbi-3275a1424d6d .category-card.is-orange{background: var(--orange); color: var(--navy-deep);}\n.wb-site .wbi-3275a1424d6d .category-card.is-yellow{background: var(--yellow); color: var(--navy-deep);}\n.wb-site .wbi-3275a1424d6d .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1424d6d .category-grid{grid-template-columns: repeat(4, minmax(0, 1fr));}\n.wb-site .wbi-3275a1424d6d .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1424d6d .category-grid{grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1424d6d .category-card span{font-size: 15px; padding: 11px 12px; min-height: 64px;}\n.wb-site .wbi-3275a1424d6d .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1424d6d .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1424d6d *, .wb-site .wbi-3275a1424d6d *::before, .wb-site .wbi-3275a1424d6d *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1424d6d{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1424d6d",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Other categories"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Other Building Materials"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg",
       "alt": "PVC Products & Boxes"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg",
       "alt": "Interior Materials"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg",
       "alt": "Plywood & Boards"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg",
       "alt": "Laminates & Decorative Panels"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg",
       "alt": "Hardware & Fittings"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg",
       "alt": "Construction Accessories"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg",
       "alt": "Adhesives & Sealants"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg",
       "alt": "Ceiling & Partition Materials"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg",
       "alt": "Electrical Accessories"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg",
       "alt": "Other Building Materials"
      }
     ]
    }
   }
  ],
  "ceiling-partition": [
   {
    "id": "bb2f75d4-ee0f-418c-a89c-75bddef115ef",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Ceiling Partition block 1",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><nav class=\"breadcrumb wrap\" aria-label=\"Breadcrumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a> <span>/</span> <a href=\"/categories\" data-wb-text-id=\"t1\">Product Categories</a> <span>/</span> <span data-wb-text-id=\"t2\">Ceiling &amp; Partition Materials</span></nav></main>",
     "css": ".wb-site .wbi-3275a123a7ae{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a123a7ae *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a123a7ae{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a123a7ae a{color: inherit;}\n.wb-site .wbi-3275a123a7ae :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a123a7ae .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a123a7ae .breadcrumb{display: flex; flex-wrap: wrap; gap: 8px; padding-block: 16px; font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a123a7ae .breadcrumb a{text-underline-offset: 3px;}\n.wb-site .wbi-3275a123a7ae .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a123a7ae .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a123a7ae .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a123a7ae .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a123a7ae *, .wb-site .wbi-3275a123a7ae *::before, .wb-site .wbi-3275a123a7ae *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a123a7ae{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a123a7ae",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Product Categories"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "c73d6c06-3c9f-43af-adae-c4df41bd7d1b",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Ceiling & Partition Materials",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-block: 8px 30px\">\n    <h1 data-wb-text-id=\"t0\">Ceiling &amp; Partition Materials</h1>\n    <p class=\"lead muted\" style=\"margin-top: 12px\" data-wb-text-id=\"t1\">Gypsum boards and metal sections for ceilings and dry walls.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1f721ed{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1f721ed *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1f721ed{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1f721ed h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1f721ed h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1f721ed p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1f721ed :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1f721ed .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1f721ed .lead{font-size: 18px;}\n.wb-site .wbi-3275a1f721ed .muted{color: var(--muted);}\n.wb-site .wbi-3275a1f721ed .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1f721ed .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1f721ed .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1f721ed .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1f721ed *, .wb-site .wbi-3275a1f721ed *::before, .wb-site .wbi-3275a1f721ed *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1f721ed{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1f721ed",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Gypsum boards and metal sections for ceilings and dry walls."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "90935a6d-f635-4751-a8b4-6465631c1979",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Gypsum Board",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-bottom: 70px\">\n\n<div class=\"toolbar\">\n  \n  <div>\n    \n    <select aria-label=\"Sort products\" data-wb-products-sort=\"\" data-wb-products-for=\"ceiling-partition-1\"><option value=\"\" data-wb-text-id=\"t0\">Featured</option><option value=\"lo\" data-wb-text-id=\"t1\">Price: low to high</option><option value=\"hi\" data-wb-text-id=\"t2\">Price: high to low</option></select>\n    \n  </div>\n</div>\n<div class=\"product-grid\" data-wb-products=\"ceiling-partition-1\" data-wb-products-detail=\"/product\" data-wb-products-categories=\"Ceiling &amp; Partition Materials\">\n<article class=\"product-card\" data-wb-product-card=\"\">\n  <a class=\"product-image\" href=\"/product/gypsum-board\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t3\">Ceiling &amp; Partition Materials</span>\n    <h3><a href=\"/product/gypsum-board\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t4\">Gypsum Board</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t5\">Boards for false ceilings and dry partitions.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t6\">Unit: Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t7\">₹480</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t8\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t9\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t10\">Request quote</button><a class=\"text-link\" href=\"/product/gypsum-board\" data-wb-product-link=\"\" data-wb-text-id=\"t11\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/ceiling-partition-channel\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t12\">Ceiling &amp; Partition Materials</span>\n    <h3><a href=\"/product/ceiling-partition-channel\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t13\">Ceiling &amp; Partition Channel</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t14\">Galvanised sections for ceiling and wall frames.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t15\">Unit: Lengths or Bundles</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t16\">₹140</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t17\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t18\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t19\">Request quote</button><a class=\"text-link\" href=\"/product/ceiling-partition-channel\" data-wb-product-link=\"\" data-wb-text-id=\"t20\">View Details</a>\n    </div>\n  </div>\n</article>\n</div><p class=\"product-empty\" data-wb-products-empty=\"\" hidden=\"\" data-wb-text-id=\"t21\">No products match your search.</p>\n<div class=\"empty-state\" data-no-results=\"\" hidden=\"\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg><h2 data-wb-text-id=\"t22\">No matching products</h2><p data-wb-text-id=\"t23\">Remove a filter, or describe what you need and the team will check.</p><a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t24\">Describe your requirement</a></div>\n\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a120efe0{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a120efe0 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a120efe0{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a120efe0 h2, .wb-site .wbi-3275a120efe0 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a120efe0 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a120efe0 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a120efe0 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a120efe0 a{color: inherit;}\n.wb-site .wbi-3275a120efe0 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a120efe0 button, .wb-site .wbi-3275a120efe0 select{font: inherit; color: inherit;}\n.wb-site .wbi-3275a120efe0 [hidden]{display: none !important;}\n.wb-site .wbi-3275a120efe0 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a120efe0 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a120efe0 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a120efe0 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a120efe0 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a120efe0 .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a120efe0 .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a120efe0 .btn-small{min-height: 44px; padding: 8px 14px; font-size: 15px;}\n.wb-site .wbi-3275a120efe0 .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a120efe0 .product-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a120efe0 .product-card{display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; transition: box-shadow .2s;}\n.wb-site .wbi-3275a120efe0 .product-card:hover{box-shadow: 0 12px 30px rgba(10, 27, 61, .14);}\n.wb-site .wbi-3275a120efe0 .product-image{display: block; overflow: hidden; background: #d6d8da;}\n.wb-site .wbi-3275a120efe0 .product-image img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a120efe0 .product-card:hover .product-image img{transform: scale(1.035);}\n.wb-site .wbi-3275a120efe0 .product-body{flex: 1; display: flex; flex-direction: column; gap: 5px; padding: 15px 16px 16px;}\n.wb-site .wbi-3275a120efe0 .product-category{font-size: 14px; font-weight: 600; color: var(--orange-text);}\n.wb-site .wbi-3275a120efe0 .product-body h3 a{text-decoration: none;}\n.wb-site .wbi-3275a120efe0 .product-body h3 a:hover{text-decoration: underline; text-underline-offset: 3px;}\n.wb-site .wbi-3275a120efe0 .product-body p{color: var(--muted); font-size: 15px; line-height: 1.45;}\n.wb-site .wbi-3275a120efe0 .product-unit{font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a120efe0 .product-price{margin-top: auto; padding-top: 8px; font-weight: 700; color: var(--navy);}\n.wb-site .wbi-3275a120efe0 .product-actions{display: grid; gap: 8px; margin-top: 6px;}\n.wb-site .wbi-3275a120efe0 .product-actions .text-link{justify-self: start; padding-bottom: 0; font-size: 15px;}\n.wb-site .wbi-3275a120efe0 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a120efe0 .product-grid.is-list .product-card{display: grid; grid-template-columns: 230px 1fr;}\n.wb-site .wbi-3275a120efe0 .product-grid.is-list .product-image img{height: 100%;}\n.wb-site .wbi-3275a120efe0 .product-grid.is-list .product-body{display: grid; grid-template-columns: 1fr 200px; column-gap: 24px; align-content: center;}\n.wb-site .wbi-3275a120efe0 .product-grid.is-list .product-body > *{grid-column: 1; margin-top: 0;}\n.wb-site .wbi-3275a120efe0 .product-grid.is-list .product-actions{grid-column: 2; grid-row: 1 / 7; align-self: center;}\n.wb-site .wbi-3275a120efe0 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a120efe0 .toolbar{display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px;}\n.wb-site .wbi-3275a120efe0 .toolbar > div{display: flex; gap: 10px;}\n.wb-site .wbi-3275a120efe0 .toolbar select{width: auto;}\n.wb-site .wbi-3275a120efe0 .toolbar select{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a120efe0 .toolbar select{width: auto;}\n.wb-site .wbi-3275a120efe0 .toolbar select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a120efe0 .empty-state{display: grid; justify-items: center; gap: 14px; padding: 60px 16px; border-radius: var(--radius); background: var(--light); text-align: center;}\n.wb-site .wbi-3275a120efe0 .empty-state .icon{width: 46px; height: 46px; color: var(--orange-text);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a120efe0 .product-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a120efe0 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a120efe0 .product-grid, .wb-site .wbi-3275a120efe0 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a120efe0 .product-grid .product-body{padding: 12px;}\n.wb-site .wbi-3275a120efe0 .product-body h3{font-size: 16px;}\n.wb-site .wbi-3275a120efe0 .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a120efe0 .product-actions .btn{padding-inline: 6px;}\n.wb-site .wbi-3275a120efe0 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a120efe0 .product-grid.is-list .product-card{grid-template-columns: 110px 1fr;}\n.wb-site .wbi-3275a120efe0 .product-grid.is-list .product-body{display: flex;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a120efe0 *, .wb-site .wbi-3275a120efe0 *::before, .wb-site .wbi-3275a120efe0 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a120efe0{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}\n.wb-site .wbi-3275a120efe0 .product-was{display:block;color:var(--muted);font-size:.85em;font-weight:500}\n.wb-site .wbi-3275a120efe0 .product-was[hidden], .wb-site .wbi-3275a120efe0 .product-empty[hidden]{display:none}",
     "scope": "wbi-3275a120efe0",
     "texts": [
      {
       "id": "t0",
       "label": "Option",
       "value": "Featured"
      },
      {
       "id": "t1",
       "label": "Option",
       "value": "Price: low to high"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "Price: high to low"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Gypsum Board"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Boards for false ceilings and dry partitions."
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Unit: Sheets"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "₹480"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t13",
       "label": "Link",
       "value": "Ceiling & Partition Channel"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Galvanised sections for ceiling and wall frames."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Unit: Lengths or Bundles"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "₹140"
      },
      {
       "id": "t17",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t18",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t19",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t20",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t21",
       "label": "Paragraph",
       "value": "No products match your search."
      },
      {
       "id": "t22",
       "label": "Heading",
       "value": "No matching products"
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "Remove a filter, or describe what you need and the team will check."
      },
      {
       "id": "t24",
       "label": "Link",
       "value": "Describe your requirement"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-2.jpg"
      }
     ]
    }
   },
   {
    "id": "f1016bc2-58b6-4aa7-8760-13d88763816c",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Planning a Large Project? Get a Custom Bulk Quote.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"bulk\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/construction-site.jpg\" alt=\"Concrete building frame with scaffolding and a tower crane\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"bulk-text\">\n    <h2 data-wb-text-id=\"t0\">Planning a Large Project? Get a Custom Bulk Quote.</h2>\n    <div class=\"bulk-options\">\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t1\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg>Bulk product requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t2\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"1\"></rect><path d=\"M9 4V2.500h6V4M8.500 10h7M8.500 14h7\"></path></svg>Multiple product enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t3\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 21h18M5 21V8l7-4v17M12 9h7v12M8.500 10v0M8.500 14v0M15.500 13v0M15.500 17v0\"></path></svg>Project-based requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t4\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 10v11h16V10M3 10l2-7h14l2 7zM9 21v-6h6v6\"></path></svg>Dealer enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t5\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17h18v2H3zM5 17v-2a7 7 0 0 1 14 0v2M10 13V5h4v8\"></path></svg>Contractor enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t6\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4\"></path></svg>Recurring supply enquiries</a>\n    </div>\n    <a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t7\">Request Bulk Quote</a>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a110be20{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a110be20 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a110be20{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a110be20 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a110be20 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a110be20 a{color: inherit;}\n.wb-site .wbi-3275a110be20 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a110be20 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a110be20 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a110be20 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a110be20 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a110be20 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a110be20 .bulk{display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a110be20 .bulk h2{color: #fff;}\n.wb-site .wbi-3275a110be20 .bulk > img{width: 100%; height: 100%; min-height: 320px; object-fit: cover;}\n.wb-site .wbi-3275a110be20 .bulk-text{padding: clamp(46px, 6cqw, 88px) max(clamp(16px, 3cqw, 32px), calc((100cqw - var(--wrap)) / 2)) clamp(46px, 6cqw, 88px) clamp(16px, 4cqw, 60px);}\n.wb-site .wbi-3275a110be20 .bulk-options{display: grid; grid-template-columns: 1fr 1fr; gap: 0 26px; margin-block: 26px 30px;}\n.wb-site .wbi-3275a110be20 .bulk-options a{display: flex; align-items: center; gap: 12px; min-height: 60px; border-top: 1px solid #3a5288; text-decoration: none; font-weight: 600; line-height: 1.3;}\n.wb-site .wbi-3275a110be20 .bulk-options a:hover{color: var(--yellow);}\n.wb-site .wbi-3275a110be20 .bulk-options .icon{color: var(--yellow);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a110be20 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a110be20 .bulk-options{grid-template-columns: 1fr;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a110be20 .bulk{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a110be20 .bulk > img{height: 250px; min-height: 0;}\n.wb-site .wbi-3275a110be20 .bulk-text{padding: 36px 16px;}\n.wb-site .wbi-3275a110be20 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a110be20 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a110be20 *, .wb-site .wbi-3275a110be20 *::before, .wb-site .wbi-3275a110be20 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a110be20{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a110be20",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Planning a Large Project? Get a Custom Bulk Quote."
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Bulk product requirements"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Multiple product enquiries"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Project-based requirements"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Dealer enquiries"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Contractor enquiries"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Recurring supply enquiries"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Request Bulk Quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/construction-site.jpg",
       "alt": "Concrete building frame with scaffolding and a tower crane"
      }
     ]
    }
   },
   {
    "id": "11151fcc-ed46-45cc-9a7b-fccc5c0ae8fc",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Other categories",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Other categories</h2>\n    \n  </div>\n  \n</div>\n<div class=\"category-grid\">\n<a class=\"category-card\" href=\"/pvc-products\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"PVC Products &amp; Boxes\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"><span data-wb-text-id=\"t1\">PVC Products &amp; Boxes</span></a>\n<a class=\"category-card is-orange\" href=\"/interior-materials\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg\" alt=\"Interior Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"><span data-wb-text-id=\"t2\">Interior Materials</span></a>\n<a class=\"category-card\" href=\"/plywood-boards\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg\" alt=\"Plywood &amp; Boards\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"><span data-wb-text-id=\"t3\">Plywood &amp; Boards</span></a>\n<a class=\"category-card is-yellow\" href=\"/laminates-panels\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"Laminates &amp; Decorative Panels\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"><span data-wb-text-id=\"t4\">Laminates &amp; Decorative Panels</span></a>\n<a class=\"category-card\" href=\"/hardware-fittings\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"Hardware &amp; Fittings\" width=\"960\" height=\"720\" data-wb-media-key=\"m4\"><span data-wb-text-id=\"t5\">Hardware &amp; Fittings</span></a>\n<a class=\"category-card is-yellow\" href=\"/construction-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg\" alt=\"Construction Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m5\"><span data-wb-text-id=\"t6\">Construction Accessories</span></a>\n<a class=\"category-card\" href=\"/adhesives-sealants\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg\" alt=\"Adhesives &amp; Sealants\" width=\"960\" height=\"720\" data-wb-media-key=\"m6\"><span data-wb-text-id=\"t7\">Adhesives &amp; Sealants</span></a>\n<a class=\"category-card is-orange\" href=\"/ceiling-partition\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"Ceiling &amp; Partition Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m7\"><span data-wb-text-id=\"t8\">Ceiling &amp; Partition Materials</span></a>\n<a class=\"category-card\" href=\"/electrical-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg\" alt=\"Electrical Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m8\"><span data-wb-text-id=\"t9\">Electrical Accessories</span></a>\n<a class=\"category-card is-yellow\" href=\"/other-materials\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"Other Building Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m9\"><span data-wb-text-id=\"t10\">Other Building Materials</span></a>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1ec4492{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1ec4492 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1ec4492{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1ec4492 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1ec4492 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1ec4492 a{color: inherit;}\n.wb-site .wbi-3275a1ec4492 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1ec4492 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1ec4492 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1ec4492 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1ec4492 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a1ec4492 .category-grid{display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px;}\n.wb-site .wbi-3275a1ec4492 .category-card{display: flex; flex-direction: column; overflow: hidden; border-radius: var(--radius); text-decoration: none; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1ec4492 .category-card img{width: 100%; aspect-ratio: 1; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a1ec4492 .category-card:hover img{transform: scale(1.05);}\n.wb-site .wbi-3275a1ec4492 .category-card span{position: relative; flex: 1; display: flex; align-items: center; min-height: 72px; padding: 13px 15px; background: inherit; font-size: 17px; font-weight: 700; line-height: 1.25;}\n.wb-site .wbi-3275a1ec4492 .category-card.is-orange{background: var(--orange); color: var(--navy-deep);}\n.wb-site .wbi-3275a1ec4492 .category-card.is-yellow{background: var(--yellow); color: var(--navy-deep);}\n.wb-site .wbi-3275a1ec4492 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1ec4492 .category-grid{grid-template-columns: repeat(4, minmax(0, 1fr));}\n.wb-site .wbi-3275a1ec4492 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1ec4492 .category-grid{grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1ec4492 .category-card span{font-size: 15px; padding: 11px 12px; min-height: 64px;}\n.wb-site .wbi-3275a1ec4492 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1ec4492 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1ec4492 *, .wb-site .wbi-3275a1ec4492 *::before, .wb-site .wbi-3275a1ec4492 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1ec4492{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1ec4492",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Other categories"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Other Building Materials"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg",
       "alt": "PVC Products & Boxes"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg",
       "alt": "Interior Materials"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg",
       "alt": "Plywood & Boards"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg",
       "alt": "Laminates & Decorative Panels"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg",
       "alt": "Hardware & Fittings"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg",
       "alt": "Construction Accessories"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg",
       "alt": "Adhesives & Sealants"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg",
       "alt": "Ceiling & Partition Materials"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg",
       "alt": "Electrical Accessories"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg",
       "alt": "Other Building Materials"
      }
     ]
    }
   }
  ],
  "construction-accessories": [
   {
    "id": "8e62b47d-9620-4eab-aad7-9852f3cb15ff",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Construction Accessories block 1",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><nav class=\"breadcrumb wrap\" aria-label=\"Breadcrumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a> <span>/</span> <a href=\"/categories\" data-wb-text-id=\"t1\">Product Categories</a> <span>/</span> <span data-wb-text-id=\"t2\">Construction Accessories</span></nav></main>",
     "css": ".wb-site .wbi-3275a16dd436{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a16dd436 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a16dd436{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a16dd436 a{color: inherit;}\n.wb-site .wbi-3275a16dd436 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a16dd436 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a16dd436 .breadcrumb{display: flex; flex-wrap: wrap; gap: 8px; padding-block: 16px; font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a16dd436 .breadcrumb a{text-underline-offset: 3px;}\n.wb-site .wbi-3275a16dd436 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a16dd436 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a16dd436 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a16dd436 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a16dd436 *, .wb-site .wbi-3275a16dd436 *::before, .wb-site .wbi-3275a16dd436 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a16dd436{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a16dd436",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Product Categories"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Construction Accessories"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "0c69b4cc-1a95-4476-a6ff-20cd1e4811f3",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Construction Accessories",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-block: 8px 30px\">\n    <h1 data-wb-text-id=\"t0\">Construction Accessories</h1>\n    <p class=\"lead muted\" style=\"margin-top: 12px\" data-wb-text-id=\"t1\">Cover blocks, spacers, binding wire and mesh for reinforced concrete.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a192a405{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a192a405 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a192a405{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a192a405 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a192a405 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a192a405 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a192a405 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a192a405 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a192a405 .lead{font-size: 18px;}\n.wb-site .wbi-3275a192a405 .muted{color: var(--muted);}\n.wb-site .wbi-3275a192a405 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a192a405 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a192a405 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a192a405 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a192a405 *, .wb-site .wbi-3275a192a405 *::before, .wb-site .wbi-3275a192a405 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a192a405{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a192a405",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Construction Accessories"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Cover blocks, spacers, binding wire and mesh for reinforced concrete."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "61c774ed-7076-4d7a-9730-a450e5412266",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Cover Blocks & Spacers",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-bottom: 70px\">\n\n<div class=\"toolbar\">\n  \n  <div>\n    \n    <select aria-label=\"Sort products\" data-wb-products-sort=\"\" data-wb-products-for=\"construction-accessories-1\"><option value=\"\" data-wb-text-id=\"t0\">Featured</option><option value=\"lo\" data-wb-text-id=\"t1\">Price: low to high</option><option value=\"hi\" data-wb-text-id=\"t2\">Price: high to low</option></select>\n    \n  </div>\n</div>\n<div class=\"product-grid\" data-wb-products=\"construction-accessories-1\" data-wb-products-detail=\"/product\" data-wb-products-categories=\"Construction Accessories\">\n<article class=\"product-card\" data-wb-product-card=\"\">\n  <a class=\"product-image\" href=\"/product/cover-blocks-spacers\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t3\">Construction Accessories</span>\n    <h3><a href=\"/product/cover-blocks-spacers\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t4\">Cover Blocks &amp; Spacers</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t5\">Keep reinforcement at the correct cover.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t6\">Unit: Pieces or Bags</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t7\">₹6</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t8\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t9\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t10\">Request quote</button><a class=\"text-link\" href=\"/product/cover-blocks-spacers\" data-wb-product-link=\"\" data-wb-text-id=\"t11\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/binding-wire\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t12\">Construction Accessories</span>\n    <h3><a href=\"/product/binding-wire\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t13\">Binding Wire</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t14\">Soft wire for tying reinforcement.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t15\">Unit: Kilograms or Coils</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t16\">₹95</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t17\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t18\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t19\">Request quote</button><a class=\"text-link\" href=\"/product/binding-wire\" data-wb-product-link=\"\" data-wb-text-id=\"t20\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/welded-wire-mesh\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/wire-mesh-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t21\">Construction Accessories</span>\n    <h3><a href=\"/product/welded-wire-mesh\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t22\">Welded Wire Mesh</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t23\">Flat mesh sheets for slabs and screeds.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t24\">Unit: Sheets or Square feet</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t25\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t26\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\" data-wb-text-id=\"t27\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" data-wb-text-id=\"t28\">Request quote</button><a class=\"text-link\" href=\"/product/welded-wire-mesh\" data-wb-product-link=\"\" data-wb-text-id=\"t29\">View Details</a>\n    </div>\n  </div>\n</article>\n</div><p class=\"product-empty\" data-wb-products-empty=\"\" hidden=\"\" data-wb-text-id=\"t30\">No products match your search.</p>\n<div class=\"empty-state\" data-no-results=\"\" hidden=\"\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg><h2 data-wb-text-id=\"t31\">No matching products</h2><p data-wb-text-id=\"t32\">Remove a filter, or describe what you need and the team will check.</p><a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t33\">Describe your requirement</a></div>\n\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1cdc0e6{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1cdc0e6 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1cdc0e6{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1cdc0e6 h2, .wb-site .wbi-3275a1cdc0e6 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1cdc0e6 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1cdc0e6 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1cdc0e6 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1cdc0e6 a{color: inherit;}\n.wb-site .wbi-3275a1cdc0e6 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1cdc0e6 button, .wb-site .wbi-3275a1cdc0e6 select{font: inherit; color: inherit;}\n.wb-site .wbi-3275a1cdc0e6 [hidden]{display: none !important;}\n.wb-site .wbi-3275a1cdc0e6 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1cdc0e6 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1cdc0e6 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1cdc0e6 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1cdc0e6 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1cdc0e6 .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a1cdc0e6 .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a1cdc0e6 .btn-small{min-height: 44px; padding: 8px 14px; font-size: 15px;}\n.wb-site .wbi-3275a1cdc0e6 .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a1cdc0e6 .product-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a1cdc0e6 .product-card{display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; transition: box-shadow .2s;}\n.wb-site .wbi-3275a1cdc0e6 .product-card:hover{box-shadow: 0 12px 30px rgba(10, 27, 61, .14);}\n.wb-site .wbi-3275a1cdc0e6 .product-image{display: block; overflow: hidden; background: #d6d8da;}\n.wb-site .wbi-3275a1cdc0e6 .product-image img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a1cdc0e6 .product-card:hover .product-image img{transform: scale(1.035);}\n.wb-site .wbi-3275a1cdc0e6 .product-body{flex: 1; display: flex; flex-direction: column; gap: 5px; padding: 15px 16px 16px;}\n.wb-site .wbi-3275a1cdc0e6 .product-category{font-size: 14px; font-weight: 600; color: var(--orange-text);}\n.wb-site .wbi-3275a1cdc0e6 .product-body h3 a{text-decoration: none;}\n.wb-site .wbi-3275a1cdc0e6 .product-body h3 a:hover{text-decoration: underline; text-underline-offset: 3px;}\n.wb-site .wbi-3275a1cdc0e6 .product-body p{color: var(--muted); font-size: 15px; line-height: 1.45;}\n.wb-site .wbi-3275a1cdc0e6 .product-unit{font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a1cdc0e6 .product-price{margin-top: auto; padding-top: 8px; font-weight: 700; color: var(--navy);}\n.wb-site .wbi-3275a1cdc0e6 .product-actions{display: grid; gap: 8px; margin-top: 6px;}\n.wb-site .wbi-3275a1cdc0e6 .product-actions .text-link{justify-self: start; padding-bottom: 0; font-size: 15px;}\n.wb-site .wbi-3275a1cdc0e6 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a1cdc0e6 .product-grid.is-list .product-card{display: grid; grid-template-columns: 230px 1fr;}\n.wb-site .wbi-3275a1cdc0e6 .product-grid.is-list .product-image img{height: 100%;}\n.wb-site .wbi-3275a1cdc0e6 .product-grid.is-list .product-body{display: grid; grid-template-columns: 1fr 200px; column-gap: 24px; align-content: center;}\n.wb-site .wbi-3275a1cdc0e6 .product-grid.is-list .product-body > *{grid-column: 1; margin-top: 0;}\n.wb-site .wbi-3275a1cdc0e6 .product-grid.is-list .product-actions{grid-column: 2; grid-row: 1 / 7; align-self: center;}\n.wb-site .wbi-3275a1cdc0e6 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1cdc0e6 .toolbar{display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px;}\n.wb-site .wbi-3275a1cdc0e6 .toolbar > div{display: flex; gap: 10px;}\n.wb-site .wbi-3275a1cdc0e6 .toolbar select{width: auto;}\n.wb-site .wbi-3275a1cdc0e6 .toolbar select{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a1cdc0e6 .toolbar select{width: auto;}\n.wb-site .wbi-3275a1cdc0e6 .toolbar select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a1cdc0e6 .empty-state{display: grid; justify-items: center; gap: 14px; padding: 60px 16px; border-radius: var(--radius); background: var(--light); text-align: center;}\n.wb-site .wbi-3275a1cdc0e6 .empty-state .icon{width: 46px; height: 46px; color: var(--orange-text);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1cdc0e6 .product-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1cdc0e6 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1cdc0e6 .product-grid, .wb-site .wbi-3275a1cdc0e6 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1cdc0e6 .product-grid .product-body{padding: 12px;}\n.wb-site .wbi-3275a1cdc0e6 .product-body h3{font-size: 16px;}\n.wb-site .wbi-3275a1cdc0e6 .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a1cdc0e6 .product-actions .btn{padding-inline: 6px;}\n.wb-site .wbi-3275a1cdc0e6 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a1cdc0e6 .product-grid.is-list .product-card{grid-template-columns: 110px 1fr;}\n.wb-site .wbi-3275a1cdc0e6 .product-grid.is-list .product-body{display: flex;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1cdc0e6 *, .wb-site .wbi-3275a1cdc0e6 *::before, .wb-site .wbi-3275a1cdc0e6 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1cdc0e6{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}\n.wb-site .wbi-3275a1cdc0e6 .product-was{display:block;color:var(--muted);font-size:.85em;font-weight:500}\n.wb-site .wbi-3275a1cdc0e6 .product-was[hidden], .wb-site .wbi-3275a1cdc0e6 .product-empty[hidden]{display:none}",
     "scope": "wbi-3275a1cdc0e6",
     "texts": [
      {
       "id": "t0",
       "label": "Option",
       "value": "Featured"
      },
      {
       "id": "t1",
       "label": "Option",
       "value": "Price: low to high"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "Price: high to low"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Cover Blocks & Spacers"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Keep reinforcement at the correct cover."
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Unit: Pieces or Bags"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "₹6"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t13",
       "label": "Link",
       "value": "Binding Wire"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Soft wire for tying reinforcement."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Unit: Kilograms or Coils"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "₹95"
      },
      {
       "id": "t17",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t18",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t19",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t20",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t22",
       "label": "Link",
       "value": "Welded Wire Mesh"
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "Flat mesh sheets for slabs and screeds."
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "Unit: Sheets or Square feet"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t26",
       "label": "Button",
       "value": "Add to quote"
      },
      {
       "id": "t27",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t28",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t29",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t30",
       "label": "Paragraph",
       "value": "No products match your search."
      },
      {
       "id": "t31",
       "label": "Heading",
       "value": "No matching products"
      },
      {
       "id": "t32",
       "label": "Paragraph",
       "value": "Remove a filter, or describe what you need and the team will check."
      },
      {
       "id": "t33",
       "label": "Link",
       "value": "Describe your requirement"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-1.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/wire-mesh-1.jpg"
      }
     ]
    }
   },
   {
    "id": "b6011858-1d8e-4ca0-880c-69487fb6996e",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Planning a Large Project? Get a Custom Bulk Quote.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"bulk\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/construction-site.jpg\" alt=\"Concrete building frame with scaffolding and a tower crane\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"bulk-text\">\n    <h2 data-wb-text-id=\"t0\">Planning a Large Project? Get a Custom Bulk Quote.</h2>\n    <div class=\"bulk-options\">\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t1\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg>Bulk product requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t2\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"1\"></rect><path d=\"M9 4V2.500h6V4M8.500 10h7M8.500 14h7\"></path></svg>Multiple product enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t3\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 21h18M5 21V8l7-4v17M12 9h7v12M8.500 10v0M8.500 14v0M15.500 13v0M15.500 17v0\"></path></svg>Project-based requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t4\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 10v11h16V10M3 10l2-7h14l2 7zM9 21v-6h6v6\"></path></svg>Dealer enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t5\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17h18v2H3zM5 17v-2a7 7 0 0 1 14 0v2M10 13V5h4v8\"></path></svg>Contractor enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t6\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4\"></path></svg>Recurring supply enquiries</a>\n    </div>\n    <a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t7\">Request Bulk Quote</a>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1e3b848{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1e3b848 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1e3b848{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1e3b848 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1e3b848 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1e3b848 a{color: inherit;}\n.wb-site .wbi-3275a1e3b848 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1e3b848 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1e3b848 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1e3b848 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1e3b848 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1e3b848 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1e3b848 .bulk{display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1e3b848 .bulk h2{color: #fff;}\n.wb-site .wbi-3275a1e3b848 .bulk > img{width: 100%; height: 100%; min-height: 320px; object-fit: cover;}\n.wb-site .wbi-3275a1e3b848 .bulk-text{padding: clamp(46px, 6cqw, 88px) max(clamp(16px, 3cqw, 32px), calc((100cqw - var(--wrap)) / 2)) clamp(46px, 6cqw, 88px) clamp(16px, 4cqw, 60px);}\n.wb-site .wbi-3275a1e3b848 .bulk-options{display: grid; grid-template-columns: 1fr 1fr; gap: 0 26px; margin-block: 26px 30px;}\n.wb-site .wbi-3275a1e3b848 .bulk-options a{display: flex; align-items: center; gap: 12px; min-height: 60px; border-top: 1px solid #3a5288; text-decoration: none; font-weight: 600; line-height: 1.3;}\n.wb-site .wbi-3275a1e3b848 .bulk-options a:hover{color: var(--yellow);}\n.wb-site .wbi-3275a1e3b848 .bulk-options .icon{color: var(--yellow);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1e3b848 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1e3b848 .bulk-options{grid-template-columns: 1fr;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1e3b848 .bulk{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1e3b848 .bulk > img{height: 250px; min-height: 0;}\n.wb-site .wbi-3275a1e3b848 .bulk-text{padding: 36px 16px;}\n.wb-site .wbi-3275a1e3b848 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1e3b848 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1e3b848 *, .wb-site .wbi-3275a1e3b848 *::before, .wb-site .wbi-3275a1e3b848 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1e3b848{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1e3b848",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Planning a Large Project? Get a Custom Bulk Quote."
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Bulk product requirements"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Multiple product enquiries"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Project-based requirements"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Dealer enquiries"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Contractor enquiries"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Recurring supply enquiries"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Request Bulk Quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/construction-site.jpg",
       "alt": "Concrete building frame with scaffolding and a tower crane"
      }
     ]
    }
   },
   {
    "id": "21440f5d-b6fe-4020-967b-5b296ecb78bf",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Other categories",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Other categories</h2>\n    \n  </div>\n  \n</div>\n<div class=\"category-grid\">\n<a class=\"category-card\" href=\"/pvc-products\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"PVC Products &amp; Boxes\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"><span data-wb-text-id=\"t1\">PVC Products &amp; Boxes</span></a>\n<a class=\"category-card is-orange\" href=\"/interior-materials\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg\" alt=\"Interior Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"><span data-wb-text-id=\"t2\">Interior Materials</span></a>\n<a class=\"category-card\" href=\"/plywood-boards\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg\" alt=\"Plywood &amp; Boards\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"><span data-wb-text-id=\"t3\">Plywood &amp; Boards</span></a>\n<a class=\"category-card is-yellow\" href=\"/laminates-panels\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"Laminates &amp; Decorative Panels\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"><span data-wb-text-id=\"t4\">Laminates &amp; Decorative Panels</span></a>\n<a class=\"category-card\" href=\"/hardware-fittings\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"Hardware &amp; Fittings\" width=\"960\" height=\"720\" data-wb-media-key=\"m4\"><span data-wb-text-id=\"t5\">Hardware &amp; Fittings</span></a>\n<a class=\"category-card is-yellow\" href=\"/construction-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg\" alt=\"Construction Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m5\"><span data-wb-text-id=\"t6\">Construction Accessories</span></a>\n<a class=\"category-card\" href=\"/adhesives-sealants\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg\" alt=\"Adhesives &amp; Sealants\" width=\"960\" height=\"720\" data-wb-media-key=\"m6\"><span data-wb-text-id=\"t7\">Adhesives &amp; Sealants</span></a>\n<a class=\"category-card is-orange\" href=\"/ceiling-partition\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"Ceiling &amp; Partition Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m7\"><span data-wb-text-id=\"t8\">Ceiling &amp; Partition Materials</span></a>\n<a class=\"category-card\" href=\"/electrical-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg\" alt=\"Electrical Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m8\"><span data-wb-text-id=\"t9\">Electrical Accessories</span></a>\n<a class=\"category-card is-yellow\" href=\"/other-materials\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"Other Building Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m9\"><span data-wb-text-id=\"t10\">Other Building Materials</span></a>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a136fe0d{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a136fe0d *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a136fe0d{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a136fe0d h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a136fe0d h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a136fe0d a{color: inherit;}\n.wb-site .wbi-3275a136fe0d img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a136fe0d :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a136fe0d .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a136fe0d .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a136fe0d .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a136fe0d .category-grid{display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px;}\n.wb-site .wbi-3275a136fe0d .category-card{display: flex; flex-direction: column; overflow: hidden; border-radius: var(--radius); text-decoration: none; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a136fe0d .category-card img{width: 100%; aspect-ratio: 1; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a136fe0d .category-card:hover img{transform: scale(1.05);}\n.wb-site .wbi-3275a136fe0d .category-card span{position: relative; flex: 1; display: flex; align-items: center; min-height: 72px; padding: 13px 15px; background: inherit; font-size: 17px; font-weight: 700; line-height: 1.25;}\n.wb-site .wbi-3275a136fe0d .category-card.is-orange{background: var(--orange); color: var(--navy-deep);}\n.wb-site .wbi-3275a136fe0d .category-card.is-yellow{background: var(--yellow); color: var(--navy-deep);}\n.wb-site .wbi-3275a136fe0d .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a136fe0d .category-grid{grid-template-columns: repeat(4, minmax(0, 1fr));}\n.wb-site .wbi-3275a136fe0d .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a136fe0d .category-grid{grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a136fe0d .category-card span{font-size: 15px; padding: 11px 12px; min-height: 64px;}\n.wb-site .wbi-3275a136fe0d .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a136fe0d .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a136fe0d *, .wb-site .wbi-3275a136fe0d *::before, .wb-site .wbi-3275a136fe0d *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a136fe0d{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a136fe0d",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Other categories"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Other Building Materials"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg",
       "alt": "PVC Products & Boxes"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg",
       "alt": "Interior Materials"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg",
       "alt": "Plywood & Boards"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg",
       "alt": "Laminates & Decorative Panels"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg",
       "alt": "Hardware & Fittings"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg",
       "alt": "Construction Accessories"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg",
       "alt": "Adhesives & Sealants"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg",
       "alt": "Ceiling & Partition Materials"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg",
       "alt": "Electrical Accessories"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg",
       "alt": "Other Building Materials"
      }
     ]
    }
   }
  ],
  "electrical-accessories": [
   {
    "id": "cc0d1d67-4419-4d57-a59b-48acf536e707",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Electrical Accessories block 1",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><nav class=\"breadcrumb wrap\" aria-label=\"Breadcrumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a> <span>/</span> <a href=\"/categories\" data-wb-text-id=\"t1\">Product Categories</a> <span>/</span> <span data-wb-text-id=\"t2\">Electrical Accessories</span></nav></main>",
     "css": ".wb-site .wbi-3275a121400d{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a121400d *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a121400d{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a121400d a{color: inherit;}\n.wb-site .wbi-3275a121400d :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a121400d .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a121400d .breadcrumb{display: flex; flex-wrap: wrap; gap: 8px; padding-block: 16px; font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a121400d .breadcrumb a{text-underline-offset: 3px;}\n.wb-site .wbi-3275a121400d .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a121400d .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a121400d .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a121400d .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a121400d *, .wb-site .wbi-3275a121400d *::before, .wb-site .wbi-3275a121400d *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a121400d{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a121400d",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Product Categories"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Electrical Accessories"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "20e629ba-ac14-4759-a929-0f8eb2e9cbb6",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Electrical Accessories",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-block: 8px 30px\">\n    <h1 data-wb-text-id=\"t0\">Electrical Accessories</h1>\n    <p class=\"lead muted\" style=\"margin-top: 12px\" data-wb-text-id=\"t1\">Switches, sockets and building wires for homes and offices.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1000db3{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1000db3 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1000db3{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1000db3 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1000db3 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1000db3 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1000db3 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1000db3 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1000db3 .lead{font-size: 18px;}\n.wb-site .wbi-3275a1000db3 .muted{color: var(--muted);}\n.wb-site .wbi-3275a1000db3 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1000db3 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1000db3 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1000db3 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1000db3 *, .wb-site .wbi-3275a1000db3 *::before, .wb-site .wbi-3275a1000db3 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1000db3{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1000db3",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Electrical Accessories"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Switches, sockets and building wires for homes and offices."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "6beb5967-8049-4121-bf83-82b1d4e9df3d",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Modular Switches & Sockets",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-bottom: 70px\">\n\n<div class=\"toolbar\">\n  \n  <div>\n    \n    <select aria-label=\"Sort products\" data-wb-products-sort=\"\" data-wb-products-for=\"electrical-accessories-1\"><option value=\"\" data-wb-text-id=\"t0\">Featured</option><option value=\"lo\" data-wb-text-id=\"t1\">Price: low to high</option><option value=\"hi\" data-wb-text-id=\"t2\">Price: high to low</option></select>\n    \n  </div>\n</div>\n<div class=\"product-grid\" data-wb-products=\"electrical-accessories-1\" data-wb-products-detail=\"/product\" data-wb-products-categories=\"Electrical Accessories\">\n<article class=\"product-card\" data-wb-product-card=\"\">\n  <a class=\"product-image\" href=\"/product/modular-switches-sockets\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t3\">Electrical Accessories</span>\n    <h3><a href=\"/product/modular-switches-sockets\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t4\">Modular Switches &amp; Sockets</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t5\">Modular plates in white and graphite.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t6\">Unit: Pieces or Sets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t7\">₹85</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t8\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t9\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t10\">Request quote</button><a class=\"text-link\" href=\"/product/modular-switches-sockets\" data-wb-product-link=\"\" data-wb-text-id=\"t11\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/copper-building-wire\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/copper-wire-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t12\">Electrical Accessories</span>\n    <h3><a href=\"/product/copper-building-wire\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t13\">Copper Building Wire</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t14\">Insulated copper wire in five colours.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t15\">Unit: Coils</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t16\">₹1,950</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t17\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t18\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t19\">Request quote</button><a class=\"text-link\" href=\"/product/copper-building-wire\" data-wb-product-link=\"\" data-wb-text-id=\"t20\">View Details</a>\n    </div>\n  </div>\n</article>\n</div><p class=\"product-empty\" data-wb-products-empty=\"\" hidden=\"\" data-wb-text-id=\"t21\">No products match your search.</p>\n<div class=\"empty-state\" data-no-results=\"\" hidden=\"\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg><h2 data-wb-text-id=\"t22\">No matching products</h2><p data-wb-text-id=\"t23\">Remove a filter, or describe what you need and the team will check.</p><a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t24\">Describe your requirement</a></div>\n\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1cdd81a{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1cdd81a *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1cdd81a{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1cdd81a h2, .wb-site .wbi-3275a1cdd81a h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1cdd81a h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1cdd81a h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1cdd81a p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1cdd81a a{color: inherit;}\n.wb-site .wbi-3275a1cdd81a img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1cdd81a button, .wb-site .wbi-3275a1cdd81a select{font: inherit; color: inherit;}\n.wb-site .wbi-3275a1cdd81a [hidden]{display: none !important;}\n.wb-site .wbi-3275a1cdd81a :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1cdd81a .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1cdd81a .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1cdd81a .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1cdd81a .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1cdd81a .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a1cdd81a .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a1cdd81a .btn-small{min-height: 44px; padding: 8px 14px; font-size: 15px;}\n.wb-site .wbi-3275a1cdd81a .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a1cdd81a .product-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a1cdd81a .product-card{display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; transition: box-shadow .2s;}\n.wb-site .wbi-3275a1cdd81a .product-card:hover{box-shadow: 0 12px 30px rgba(10, 27, 61, .14);}\n.wb-site .wbi-3275a1cdd81a .product-image{display: block; overflow: hidden; background: #d6d8da;}\n.wb-site .wbi-3275a1cdd81a .product-image img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a1cdd81a .product-card:hover .product-image img{transform: scale(1.035);}\n.wb-site .wbi-3275a1cdd81a .product-body{flex: 1; display: flex; flex-direction: column; gap: 5px; padding: 15px 16px 16px;}\n.wb-site .wbi-3275a1cdd81a .product-category{font-size: 14px; font-weight: 600; color: var(--orange-text);}\n.wb-site .wbi-3275a1cdd81a .product-body h3 a{text-decoration: none;}\n.wb-site .wbi-3275a1cdd81a .product-body h3 a:hover{text-decoration: underline; text-underline-offset: 3px;}\n.wb-site .wbi-3275a1cdd81a .product-body p{color: var(--muted); font-size: 15px; line-height: 1.45;}\n.wb-site .wbi-3275a1cdd81a .product-unit{font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a1cdd81a .product-price{margin-top: auto; padding-top: 8px; font-weight: 700; color: var(--navy);}\n.wb-site .wbi-3275a1cdd81a .product-actions{display: grid; gap: 8px; margin-top: 6px;}\n.wb-site .wbi-3275a1cdd81a .product-actions .text-link{justify-self: start; padding-bottom: 0; font-size: 15px;}\n.wb-site .wbi-3275a1cdd81a .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a1cdd81a .product-grid.is-list .product-card{display: grid; grid-template-columns: 230px 1fr;}\n.wb-site .wbi-3275a1cdd81a .product-grid.is-list .product-image img{height: 100%;}\n.wb-site .wbi-3275a1cdd81a .product-grid.is-list .product-body{display: grid; grid-template-columns: 1fr 200px; column-gap: 24px; align-content: center;}\n.wb-site .wbi-3275a1cdd81a .product-grid.is-list .product-body > *{grid-column: 1; margin-top: 0;}\n.wb-site .wbi-3275a1cdd81a .product-grid.is-list .product-actions{grid-column: 2; grid-row: 1 / 7; align-self: center;}\n.wb-site .wbi-3275a1cdd81a .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1cdd81a .toolbar{display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px;}\n.wb-site .wbi-3275a1cdd81a .toolbar > div{display: flex; gap: 10px;}\n.wb-site .wbi-3275a1cdd81a .toolbar select{width: auto;}\n.wb-site .wbi-3275a1cdd81a .toolbar select{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a1cdd81a .toolbar select{width: auto;}\n.wb-site .wbi-3275a1cdd81a .toolbar select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a1cdd81a .empty-state{display: grid; justify-items: center; gap: 14px; padding: 60px 16px; border-radius: var(--radius); background: var(--light); text-align: center;}\n.wb-site .wbi-3275a1cdd81a .empty-state .icon{width: 46px; height: 46px; color: var(--orange-text);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1cdd81a .product-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1cdd81a .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1cdd81a .product-grid, .wb-site .wbi-3275a1cdd81a .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1cdd81a .product-grid .product-body{padding: 12px;}\n.wb-site .wbi-3275a1cdd81a .product-body h3{font-size: 16px;}\n.wb-site .wbi-3275a1cdd81a .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a1cdd81a .product-actions .btn{padding-inline: 6px;}\n.wb-site .wbi-3275a1cdd81a .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a1cdd81a .product-grid.is-list .product-card{grid-template-columns: 110px 1fr;}\n.wb-site .wbi-3275a1cdd81a .product-grid.is-list .product-body{display: flex;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1cdd81a *, .wb-site .wbi-3275a1cdd81a *::before, .wb-site .wbi-3275a1cdd81a *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1cdd81a{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}\n.wb-site .wbi-3275a1cdd81a .product-was{display:block;color:var(--muted);font-size:.85em;font-weight:500}\n.wb-site .wbi-3275a1cdd81a .product-was[hidden], .wb-site .wbi-3275a1cdd81a .product-empty[hidden]{display:none}",
     "scope": "wbi-3275a1cdd81a",
     "texts": [
      {
       "id": "t0",
       "label": "Option",
       "value": "Featured"
      },
      {
       "id": "t1",
       "label": "Option",
       "value": "Price: low to high"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "Price: high to low"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Modular Switches & Sockets"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Modular plates in white and graphite."
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Unit: Pieces or Sets"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "₹85"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t13",
       "label": "Link",
       "value": "Copper Building Wire"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Insulated copper wire in five colours."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Unit: Coils"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "₹1,950"
      },
      {
       "id": "t17",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t18",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t19",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t20",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t21",
       "label": "Paragraph",
       "value": "No products match your search."
      },
      {
       "id": "t22",
       "label": "Heading",
       "value": "No matching products"
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "Remove a filter, or describe what you need and the team will check."
      },
      {
       "id": "t24",
       "label": "Link",
       "value": "Describe your requirement"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-2.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/copper-wire-1.jpg"
      }
     ]
    }
   },
   {
    "id": "4a27cc33-7e73-4345-aa98-1ea9a6ef280a",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Planning a Large Project? Get a Custom Bulk Quote.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"bulk\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/construction-site.jpg\" alt=\"Concrete building frame with scaffolding and a tower crane\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"bulk-text\">\n    <h2 data-wb-text-id=\"t0\">Planning a Large Project? Get a Custom Bulk Quote.</h2>\n    <div class=\"bulk-options\">\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t1\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg>Bulk product requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t2\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"1\"></rect><path d=\"M9 4V2.500h6V4M8.500 10h7M8.500 14h7\"></path></svg>Multiple product enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t3\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 21h18M5 21V8l7-4v17M12 9h7v12M8.500 10v0M8.500 14v0M15.500 13v0M15.500 17v0\"></path></svg>Project-based requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t4\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 10v11h16V10M3 10l2-7h14l2 7zM9 21v-6h6v6\"></path></svg>Dealer enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t5\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17h18v2H3zM5 17v-2a7 7 0 0 1 14 0v2M10 13V5h4v8\"></path></svg>Contractor enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t6\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4\"></path></svg>Recurring supply enquiries</a>\n    </div>\n    <a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t7\">Request Bulk Quote</a>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1151368{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1151368 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1151368{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1151368 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1151368 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1151368 a{color: inherit;}\n.wb-site .wbi-3275a1151368 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1151368 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1151368 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1151368 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1151368 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1151368 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1151368 .bulk{display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1151368 .bulk h2{color: #fff;}\n.wb-site .wbi-3275a1151368 .bulk > img{width: 100%; height: 100%; min-height: 320px; object-fit: cover;}\n.wb-site .wbi-3275a1151368 .bulk-text{padding: clamp(46px, 6cqw, 88px) max(clamp(16px, 3cqw, 32px), calc((100cqw - var(--wrap)) / 2)) clamp(46px, 6cqw, 88px) clamp(16px, 4cqw, 60px);}\n.wb-site .wbi-3275a1151368 .bulk-options{display: grid; grid-template-columns: 1fr 1fr; gap: 0 26px; margin-block: 26px 30px;}\n.wb-site .wbi-3275a1151368 .bulk-options a{display: flex; align-items: center; gap: 12px; min-height: 60px; border-top: 1px solid #3a5288; text-decoration: none; font-weight: 600; line-height: 1.3;}\n.wb-site .wbi-3275a1151368 .bulk-options a:hover{color: var(--yellow);}\n.wb-site .wbi-3275a1151368 .bulk-options .icon{color: var(--yellow);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1151368 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1151368 .bulk-options{grid-template-columns: 1fr;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1151368 .bulk{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1151368 .bulk > img{height: 250px; min-height: 0;}\n.wb-site .wbi-3275a1151368 .bulk-text{padding: 36px 16px;}\n.wb-site .wbi-3275a1151368 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1151368 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1151368 *, .wb-site .wbi-3275a1151368 *::before, .wb-site .wbi-3275a1151368 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1151368{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1151368",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Planning a Large Project? Get a Custom Bulk Quote."
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Bulk product requirements"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Multiple product enquiries"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Project-based requirements"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Dealer enquiries"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Contractor enquiries"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Recurring supply enquiries"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Request Bulk Quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/construction-site.jpg",
       "alt": "Concrete building frame with scaffolding and a tower crane"
      }
     ]
    }
   },
   {
    "id": "e0d308c6-d154-474d-936e-d08be7e7d2f8",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Other categories",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Other categories</h2>\n    \n  </div>\n  \n</div>\n<div class=\"category-grid\">\n<a class=\"category-card\" href=\"/pvc-products\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"PVC Products &amp; Boxes\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"><span data-wb-text-id=\"t1\">PVC Products &amp; Boxes</span></a>\n<a class=\"category-card is-orange\" href=\"/interior-materials\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg\" alt=\"Interior Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"><span data-wb-text-id=\"t2\">Interior Materials</span></a>\n<a class=\"category-card\" href=\"/plywood-boards\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg\" alt=\"Plywood &amp; Boards\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"><span data-wb-text-id=\"t3\">Plywood &amp; Boards</span></a>\n<a class=\"category-card is-yellow\" href=\"/laminates-panels\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"Laminates &amp; Decorative Panels\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"><span data-wb-text-id=\"t4\">Laminates &amp; Decorative Panels</span></a>\n<a class=\"category-card\" href=\"/hardware-fittings\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"Hardware &amp; Fittings\" width=\"960\" height=\"720\" data-wb-media-key=\"m4\"><span data-wb-text-id=\"t5\">Hardware &amp; Fittings</span></a>\n<a class=\"category-card is-yellow\" href=\"/construction-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg\" alt=\"Construction Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m5\"><span data-wb-text-id=\"t6\">Construction Accessories</span></a>\n<a class=\"category-card\" href=\"/adhesives-sealants\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg\" alt=\"Adhesives &amp; Sealants\" width=\"960\" height=\"720\" data-wb-media-key=\"m6\"><span data-wb-text-id=\"t7\">Adhesives &amp; Sealants</span></a>\n<a class=\"category-card is-orange\" href=\"/ceiling-partition\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"Ceiling &amp; Partition Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m7\"><span data-wb-text-id=\"t8\">Ceiling &amp; Partition Materials</span></a>\n<a class=\"category-card\" href=\"/electrical-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg\" alt=\"Electrical Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m8\"><span data-wb-text-id=\"t9\">Electrical Accessories</span></a>\n<a class=\"category-card is-yellow\" href=\"/other-materials\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"Other Building Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m9\"><span data-wb-text-id=\"t10\">Other Building Materials</span></a>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1bddd5e{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1bddd5e *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1bddd5e{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1bddd5e h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1bddd5e h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1bddd5e a{color: inherit;}\n.wb-site .wbi-3275a1bddd5e img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1bddd5e :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1bddd5e .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1bddd5e .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1bddd5e .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a1bddd5e .category-grid{display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px;}\n.wb-site .wbi-3275a1bddd5e .category-card{display: flex; flex-direction: column; overflow: hidden; border-radius: var(--radius); text-decoration: none; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1bddd5e .category-card img{width: 100%; aspect-ratio: 1; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a1bddd5e .category-card:hover img{transform: scale(1.05);}\n.wb-site .wbi-3275a1bddd5e .category-card span{position: relative; flex: 1; display: flex; align-items: center; min-height: 72px; padding: 13px 15px; background: inherit; font-size: 17px; font-weight: 700; line-height: 1.25;}\n.wb-site .wbi-3275a1bddd5e .category-card.is-orange{background: var(--orange); color: var(--navy-deep);}\n.wb-site .wbi-3275a1bddd5e .category-card.is-yellow{background: var(--yellow); color: var(--navy-deep);}\n.wb-site .wbi-3275a1bddd5e .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1bddd5e .category-grid{grid-template-columns: repeat(4, minmax(0, 1fr));}\n.wb-site .wbi-3275a1bddd5e .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1bddd5e .category-grid{grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1bddd5e .category-card span{font-size: 15px; padding: 11px 12px; min-height: 64px;}\n.wb-site .wbi-3275a1bddd5e .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1bddd5e .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1bddd5e *, .wb-site .wbi-3275a1bddd5e *::before, .wb-site .wbi-3275a1bddd5e *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1bddd5e{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1bddd5e",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Other categories"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Other Building Materials"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg",
       "alt": "PVC Products & Boxes"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg",
       "alt": "Interior Materials"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg",
       "alt": "Plywood & Boards"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg",
       "alt": "Laminates & Decorative Panels"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg",
       "alt": "Hardware & Fittings"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg",
       "alt": "Construction Accessories"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg",
       "alt": "Adhesives & Sealants"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg",
       "alt": "Ceiling & Partition Materials"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg",
       "alt": "Electrical Accessories"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg",
       "alt": "Other Building Materials"
      }
     ]
    }
   }
  ],
  "hardware-fittings": [
   {
    "id": "e6d701c7-3849-42a3-9104-bc8cc4b0d93b",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Hardware Fittings block 1",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><nav class=\"breadcrumb wrap\" aria-label=\"Breadcrumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a> <span>/</span> <a href=\"/categories\" data-wb-text-id=\"t1\">Product Categories</a> <span>/</span> <span data-wb-text-id=\"t2\">Hardware &amp; Fittings</span></nav></main>",
     "css": ".wb-site .wbi-3275a195371d{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a195371d *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a195371d{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a195371d a{color: inherit;}\n.wb-site .wbi-3275a195371d :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a195371d .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a195371d .breadcrumb{display: flex; flex-wrap: wrap; gap: 8px; padding-block: 16px; font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a195371d .breadcrumb a{text-underline-offset: 3px;}\n.wb-site .wbi-3275a195371d .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a195371d .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a195371d .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a195371d .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a195371d *, .wb-site .wbi-3275a195371d *::before, .wb-site .wbi-3275a195371d *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a195371d{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a195371d",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Product Categories"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Hardware & Fittings"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "84b2eecf-d912-41b3-ae9a-d8e51a9dbca5",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Hardware & Fittings",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-block: 8px 30px\">\n    <h1 data-wb-text-id=\"t0\">Hardware &amp; Fittings</h1>\n    <p class=\"lead muted\" style=\"margin-top: 12px\" data-wb-text-id=\"t1\">Handles, hinges, bolts and fixings for furniture and structures.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a141f59c{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a141f59c *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a141f59c{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a141f59c h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a141f59c h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a141f59c p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a141f59c :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a141f59c .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a141f59c .lead{font-size: 18px;}\n.wb-site .wbi-3275a141f59c .muted{color: var(--muted);}\n.wb-site .wbi-3275a141f59c .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a141f59c .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a141f59c .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a141f59c .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a141f59c *, .wb-site .wbi-3275a141f59c *::before, .wb-site .wbi-3275a141f59c *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a141f59c{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a141f59c",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Handles, hinges, bolts and fixings for furniture and structures."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "228205be-4e5d-4a11-85c5-451bab2c1981",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Cabinet Handles & Hinges",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-bottom: 70px\">\n\n<div class=\"toolbar\">\n  \n  <div>\n    \n    <select aria-label=\"Sort products\" data-wb-products-sort=\"\" data-wb-products-for=\"hardware-fittings-1\"><option value=\"\" data-wb-text-id=\"t0\">Featured</option><option value=\"lo\" data-wb-text-id=\"t1\">Price: low to high</option><option value=\"hi\" data-wb-text-id=\"t2\">Price: high to low</option></select>\n    \n  </div>\n</div>\n<div class=\"product-grid\" data-wb-products=\"hardware-fittings-1\" data-wb-products-detail=\"/product\" data-wb-products-categories=\"Hardware &amp; Fittings\">\n<article class=\"product-card\" data-wb-product-card=\"\">\n  <a class=\"product-image\" href=\"/product/cabinet-handles-hinges\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t3\">Hardware &amp; Fittings</span>\n    <h3><a href=\"/product/cabinet-handles-hinges\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t4\">Cabinet Handles &amp; Hinges</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t5\">Handles, knobs and hinges in four finishes.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t6\">Unit: Pieces or Sets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t7\">₹180</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t8\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t9\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t10\">Request quote</button><a class=\"text-link\" href=\"/product/cabinet-handles-hinges\" data-wb-product-link=\"\" data-wb-text-id=\"t11\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/hardware-fittings\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/bolts-fixings-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t12\">Hardware &amp; Fittings</span>\n    <h3><a href=\"/product/hardware-fittings\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t13\">Hardware Fittings</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t14\">Assorted bolts, nuts and washers.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t15\">Unit: Pieces or Packs</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t16\">₹25</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t17\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t18\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t19\">Request quote</button><a class=\"text-link\" href=\"/product/hardware-fittings\" data-wb-product-link=\"\" data-wb-text-id=\"t20\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/hex-bolt\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/bolts-fixings-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t21\">Hardware &amp; Fittings</span>\n    <h3><a href=\"/product/hex-bolt\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t22\">Hex Bolt</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t23\">Hexagon head bolts for structural connections.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t24\">Unit: Pieces or Kilograms</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t25\">₹12</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t26\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t27\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t28\">Request quote</button><a class=\"text-link\" href=\"/product/hex-bolt\" data-wb-product-link=\"\" data-wb-text-id=\"t29\">View Details</a>\n    </div>\n  </div>\n</article>\n</div><p class=\"product-empty\" data-wb-products-empty=\"\" hidden=\"\" data-wb-text-id=\"t30\">No products match your search.</p>\n<div class=\"empty-state\" data-no-results=\"\" hidden=\"\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg><h2 data-wb-text-id=\"t31\">No matching products</h2><p data-wb-text-id=\"t32\">Remove a filter, or describe what you need and the team will check.</p><a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t33\">Describe your requirement</a></div>\n\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1499a28{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1499a28 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1499a28{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1499a28 h2, .wb-site .wbi-3275a1499a28 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1499a28 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1499a28 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1499a28 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1499a28 a{color: inherit;}\n.wb-site .wbi-3275a1499a28 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1499a28 button, .wb-site .wbi-3275a1499a28 select{font: inherit; color: inherit;}\n.wb-site .wbi-3275a1499a28 [hidden]{display: none !important;}\n.wb-site .wbi-3275a1499a28 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1499a28 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1499a28 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1499a28 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1499a28 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1499a28 .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a1499a28 .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a1499a28 .btn-small{min-height: 44px; padding: 8px 14px; font-size: 15px;}\n.wb-site .wbi-3275a1499a28 .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a1499a28 .product-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a1499a28 .product-card{display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; transition: box-shadow .2s;}\n.wb-site .wbi-3275a1499a28 .product-card:hover{box-shadow: 0 12px 30px rgba(10, 27, 61, .14);}\n.wb-site .wbi-3275a1499a28 .product-image{display: block; overflow: hidden; background: #d6d8da;}\n.wb-site .wbi-3275a1499a28 .product-image img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a1499a28 .product-card:hover .product-image img{transform: scale(1.035);}\n.wb-site .wbi-3275a1499a28 .product-body{flex: 1; display: flex; flex-direction: column; gap: 5px; padding: 15px 16px 16px;}\n.wb-site .wbi-3275a1499a28 .product-category{font-size: 14px; font-weight: 600; color: var(--orange-text);}\n.wb-site .wbi-3275a1499a28 .product-body h3 a{text-decoration: none;}\n.wb-site .wbi-3275a1499a28 .product-body h3 a:hover{text-decoration: underline; text-underline-offset: 3px;}\n.wb-site .wbi-3275a1499a28 .product-body p{color: var(--muted); font-size: 15px; line-height: 1.45;}\n.wb-site .wbi-3275a1499a28 .product-unit{font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a1499a28 .product-price{margin-top: auto; padding-top: 8px; font-weight: 700; color: var(--navy);}\n.wb-site .wbi-3275a1499a28 .product-actions{display: grid; gap: 8px; margin-top: 6px;}\n.wb-site .wbi-3275a1499a28 .product-actions .text-link{justify-self: start; padding-bottom: 0; font-size: 15px;}\n.wb-site .wbi-3275a1499a28 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a1499a28 .product-grid.is-list .product-card{display: grid; grid-template-columns: 230px 1fr;}\n.wb-site .wbi-3275a1499a28 .product-grid.is-list .product-image img{height: 100%;}\n.wb-site .wbi-3275a1499a28 .product-grid.is-list .product-body{display: grid; grid-template-columns: 1fr 200px; column-gap: 24px; align-content: center;}\n.wb-site .wbi-3275a1499a28 .product-grid.is-list .product-body > *{grid-column: 1; margin-top: 0;}\n.wb-site .wbi-3275a1499a28 .product-grid.is-list .product-actions{grid-column: 2; grid-row: 1 / 7; align-self: center;}\n.wb-site .wbi-3275a1499a28 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1499a28 .toolbar{display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px;}\n.wb-site .wbi-3275a1499a28 .toolbar > div{display: flex; gap: 10px;}\n.wb-site .wbi-3275a1499a28 .toolbar select{width: auto;}\n.wb-site .wbi-3275a1499a28 .toolbar select{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a1499a28 .toolbar select{width: auto;}\n.wb-site .wbi-3275a1499a28 .toolbar select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a1499a28 .empty-state{display: grid; justify-items: center; gap: 14px; padding: 60px 16px; border-radius: var(--radius); background: var(--light); text-align: center;}\n.wb-site .wbi-3275a1499a28 .empty-state .icon{width: 46px; height: 46px; color: var(--orange-text);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1499a28 .product-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1499a28 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1499a28 .product-grid, .wb-site .wbi-3275a1499a28 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1499a28 .product-grid .product-body{padding: 12px;}\n.wb-site .wbi-3275a1499a28 .product-body h3{font-size: 16px;}\n.wb-site .wbi-3275a1499a28 .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a1499a28 .product-actions .btn{padding-inline: 6px;}\n.wb-site .wbi-3275a1499a28 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a1499a28 .product-grid.is-list .product-card{grid-template-columns: 110px 1fr;}\n.wb-site .wbi-3275a1499a28 .product-grid.is-list .product-body{display: flex;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1499a28 *, .wb-site .wbi-3275a1499a28 *::before, .wb-site .wbi-3275a1499a28 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1499a28{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}\n.wb-site .wbi-3275a1499a28 .product-was{display:block;color:var(--muted);font-size:.85em;font-weight:500}\n.wb-site .wbi-3275a1499a28 .product-was[hidden], .wb-site .wbi-3275a1499a28 .product-empty[hidden]{display:none}",
     "scope": "wbi-3275a1499a28",
     "texts": [
      {
       "id": "t0",
       "label": "Option",
       "value": "Featured"
      },
      {
       "id": "t1",
       "label": "Option",
       "value": "Price: low to high"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "Price: high to low"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Cabinet Handles & Hinges"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Handles, knobs and hinges in four finishes."
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Unit: Pieces or Sets"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "₹180"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t13",
       "label": "Link",
       "value": "Hardware Fittings"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Assorted bolts, nuts and washers."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Unit: Pieces or Packs"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "₹25"
      },
      {
       "id": "t17",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t18",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t19",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t20",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t22",
       "label": "Link",
       "value": "Hex Bolt"
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "Hexagon head bolts for structural connections."
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "Unit: Pieces or Kilograms"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "₹12"
      },
      {
       "id": "t26",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t27",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t28",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t29",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t30",
       "label": "Paragraph",
       "value": "No products match your search."
      },
      {
       "id": "t31",
       "label": "Heading",
       "value": "No matching products"
      },
      {
       "id": "t32",
       "label": "Paragraph",
       "value": "Remove a filter, or describe what you need and the team will check."
      },
      {
       "id": "t33",
       "label": "Link",
       "value": "Describe your requirement"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/bolts-fixings-1.jpg"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/bolts-fixings-2.jpg"
      }
     ]
    }
   },
   {
    "id": "5f67d590-8805-4cdf-b6d4-bee54837b4b4",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Planning a Large Project? Get a Custom Bulk Quote.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"bulk\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/construction-site.jpg\" alt=\"Concrete building frame with scaffolding and a tower crane\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"bulk-text\">\n    <h2 data-wb-text-id=\"t0\">Planning a Large Project? Get a Custom Bulk Quote.</h2>\n    <div class=\"bulk-options\">\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t1\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg>Bulk product requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t2\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"1\"></rect><path d=\"M9 4V2.500h6V4M8.500 10h7M8.500 14h7\"></path></svg>Multiple product enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t3\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 21h18M5 21V8l7-4v17M12 9h7v12M8.500 10v0M8.500 14v0M15.500 13v0M15.500 17v0\"></path></svg>Project-based requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t4\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 10v11h16V10M3 10l2-7h14l2 7zM9 21v-6h6v6\"></path></svg>Dealer enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t5\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17h18v2H3zM5 17v-2a7 7 0 0 1 14 0v2M10 13V5h4v8\"></path></svg>Contractor enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t6\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4\"></path></svg>Recurring supply enquiries</a>\n    </div>\n    <a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t7\">Request Bulk Quote</a>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1f0e087{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1f0e087 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1f0e087{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1f0e087 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1f0e087 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1f0e087 a{color: inherit;}\n.wb-site .wbi-3275a1f0e087 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1f0e087 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1f0e087 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1f0e087 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1f0e087 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1f0e087 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1f0e087 .bulk{display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1f0e087 .bulk h2{color: #fff;}\n.wb-site .wbi-3275a1f0e087 .bulk > img{width: 100%; height: 100%; min-height: 320px; object-fit: cover;}\n.wb-site .wbi-3275a1f0e087 .bulk-text{padding: clamp(46px, 6cqw, 88px) max(clamp(16px, 3cqw, 32px), calc((100cqw - var(--wrap)) / 2)) clamp(46px, 6cqw, 88px) clamp(16px, 4cqw, 60px);}\n.wb-site .wbi-3275a1f0e087 .bulk-options{display: grid; grid-template-columns: 1fr 1fr; gap: 0 26px; margin-block: 26px 30px;}\n.wb-site .wbi-3275a1f0e087 .bulk-options a{display: flex; align-items: center; gap: 12px; min-height: 60px; border-top: 1px solid #3a5288; text-decoration: none; font-weight: 600; line-height: 1.3;}\n.wb-site .wbi-3275a1f0e087 .bulk-options a:hover{color: var(--yellow);}\n.wb-site .wbi-3275a1f0e087 .bulk-options .icon{color: var(--yellow);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1f0e087 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1f0e087 .bulk-options{grid-template-columns: 1fr;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1f0e087 .bulk{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1f0e087 .bulk > img{height: 250px; min-height: 0;}\n.wb-site .wbi-3275a1f0e087 .bulk-text{padding: 36px 16px;}\n.wb-site .wbi-3275a1f0e087 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1f0e087 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1f0e087 *, .wb-site .wbi-3275a1f0e087 *::before, .wb-site .wbi-3275a1f0e087 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1f0e087{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1f0e087",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Planning a Large Project? Get a Custom Bulk Quote."
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Bulk product requirements"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Multiple product enquiries"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Project-based requirements"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Dealer enquiries"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Contractor enquiries"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Recurring supply enquiries"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Request Bulk Quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/construction-site.jpg",
       "alt": "Concrete building frame with scaffolding and a tower crane"
      }
     ]
    }
   },
   {
    "id": "a0308389-7bf3-4876-a40b-0fbc1d8ad8a5",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Other categories",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Other categories</h2>\n    \n  </div>\n  \n</div>\n<div class=\"category-grid\">\n<a class=\"category-card\" href=\"/pvc-products\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"PVC Products &amp; Boxes\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"><span data-wb-text-id=\"t1\">PVC Products &amp; Boxes</span></a>\n<a class=\"category-card is-orange\" href=\"/interior-materials\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg\" alt=\"Interior Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"><span data-wb-text-id=\"t2\">Interior Materials</span></a>\n<a class=\"category-card\" href=\"/plywood-boards\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg\" alt=\"Plywood &amp; Boards\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"><span data-wb-text-id=\"t3\">Plywood &amp; Boards</span></a>\n<a class=\"category-card is-yellow\" href=\"/laminates-panels\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"Laminates &amp; Decorative Panels\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"><span data-wb-text-id=\"t4\">Laminates &amp; Decorative Panels</span></a>\n<a class=\"category-card\" href=\"/hardware-fittings\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"Hardware &amp; Fittings\" width=\"960\" height=\"720\" data-wb-media-key=\"m4\"><span data-wb-text-id=\"t5\">Hardware &amp; Fittings</span></a>\n<a class=\"category-card is-yellow\" href=\"/construction-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg\" alt=\"Construction Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m5\"><span data-wb-text-id=\"t6\">Construction Accessories</span></a>\n<a class=\"category-card\" href=\"/adhesives-sealants\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg\" alt=\"Adhesives &amp; Sealants\" width=\"960\" height=\"720\" data-wb-media-key=\"m6\"><span data-wb-text-id=\"t7\">Adhesives &amp; Sealants</span></a>\n<a class=\"category-card is-orange\" href=\"/ceiling-partition\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"Ceiling &amp; Partition Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m7\"><span data-wb-text-id=\"t8\">Ceiling &amp; Partition Materials</span></a>\n<a class=\"category-card\" href=\"/electrical-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg\" alt=\"Electrical Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m8\"><span data-wb-text-id=\"t9\">Electrical Accessories</span></a>\n<a class=\"category-card is-yellow\" href=\"/other-materials\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"Other Building Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m9\"><span data-wb-text-id=\"t10\">Other Building Materials</span></a>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1ca5b02{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1ca5b02 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1ca5b02{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1ca5b02 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1ca5b02 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1ca5b02 a{color: inherit;}\n.wb-site .wbi-3275a1ca5b02 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1ca5b02 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1ca5b02 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1ca5b02 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a1ca5b02 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a1ca5b02 .category-grid{display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px;}\n.wb-site .wbi-3275a1ca5b02 .category-card{display: flex; flex-direction: column; overflow: hidden; border-radius: var(--radius); text-decoration: none; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1ca5b02 .category-card img{width: 100%; aspect-ratio: 1; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a1ca5b02 .category-card:hover img{transform: scale(1.05);}\n.wb-site .wbi-3275a1ca5b02 .category-card span{position: relative; flex: 1; display: flex; align-items: center; min-height: 72px; padding: 13px 15px; background: inherit; font-size: 17px; font-weight: 700; line-height: 1.25;}\n.wb-site .wbi-3275a1ca5b02 .category-card.is-orange{background: var(--orange); color: var(--navy-deep);}\n.wb-site .wbi-3275a1ca5b02 .category-card.is-yellow{background: var(--yellow); color: var(--navy-deep);}\n.wb-site .wbi-3275a1ca5b02 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1ca5b02 .category-grid{grid-template-columns: repeat(4, minmax(0, 1fr));}\n.wb-site .wbi-3275a1ca5b02 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1ca5b02 .category-grid{grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1ca5b02 .category-card span{font-size: 15px; padding: 11px 12px; min-height: 64px;}\n.wb-site .wbi-3275a1ca5b02 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1ca5b02 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1ca5b02 *, .wb-site .wbi-3275a1ca5b02 *::before, .wb-site .wbi-3275a1ca5b02 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1ca5b02{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1ca5b02",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Other categories"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Other Building Materials"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg",
       "alt": "PVC Products & Boxes"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg",
       "alt": "Interior Materials"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg",
       "alt": "Plywood & Boards"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg",
       "alt": "Laminates & Decorative Panels"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg",
       "alt": "Hardware & Fittings"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg",
       "alt": "Construction Accessories"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg",
       "alt": "Adhesives & Sealants"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg",
       "alt": "Ceiling & Partition Materials"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg",
       "alt": "Electrical Accessories"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg",
       "alt": "Other Building Materials"
      }
     ]
    }
   }
  ],
  "interior-materials": [
   {
    "id": "ff4f88e6-82c0-4884-85c4-126d05894252",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Interior Materials block 1",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><nav class=\"breadcrumb wrap\" aria-label=\"Breadcrumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a> <span>/</span> <a href=\"/categories\" data-wb-text-id=\"t1\">Product Categories</a> <span>/</span> <span data-wb-text-id=\"t2\">Interior Materials</span></nav></main>",
     "css": ".wb-site .wbi-3275a1e7501e{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1e7501e *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1e7501e{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1e7501e a{color: inherit;}\n.wb-site .wbi-3275a1e7501e :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1e7501e .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1e7501e .breadcrumb{display: flex; flex-wrap: wrap; gap: 8px; padding-block: 16px; font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a1e7501e .breadcrumb a{text-underline-offset: 3px;}\n.wb-site .wbi-3275a1e7501e .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1e7501e .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1e7501e .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1e7501e .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1e7501e *, .wb-site .wbi-3275a1e7501e *::before, .wb-site .wbi-3275a1e7501e *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1e7501e{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1e7501e",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Product Categories"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Interior Materials"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "36b00d4e-9831-44cd-872c-ac742772cc68",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Interior Materials",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-block: 8px 30px\">\n    <h1 data-wb-text-id=\"t0\">Interior Materials</h1>\n    <p class=\"lead muted\" style=\"margin-top: 12px\" data-wb-text-id=\"t1\">Tiles, slabs and paints for floors, walls and finished rooms.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a11903ff{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a11903ff *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a11903ff{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a11903ff h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a11903ff h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a11903ff p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a11903ff :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a11903ff .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a11903ff .lead{font-size: 18px;}\n.wb-site .wbi-3275a11903ff .muted{color: var(--muted);}\n.wb-site .wbi-3275a11903ff .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a11903ff .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a11903ff .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a11903ff .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a11903ff *, .wb-site .wbi-3275a11903ff *::before, .wb-site .wbi-3275a11903ff *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a11903ff{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a11903ff",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Interior Materials"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Tiles, slabs and paints for floors, walls and finished rooms."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "6736b84b-843b-4010-9584-1bf76680be48",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Stone-Look Wall Slab",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-bottom: 70px\">\n\n<div class=\"toolbar\">\n  \n  <div>\n    \n    <select aria-label=\"Sort products\" data-wb-products-sort=\"\" data-wb-products-for=\"interior-materials-1\"><option value=\"\" data-wb-text-id=\"t0\">Featured</option><option value=\"lo\" data-wb-text-id=\"t1\">Price: low to high</option><option value=\"hi\" data-wb-text-id=\"t2\">Price: high to low</option></select>\n    \n  </div>\n</div>\n<div class=\"product-grid\" data-wb-products=\"interior-materials-1\" data-wb-products-detail=\"/product\" data-wb-products-categories=\"Interior Materials\">\n<article class=\"product-card\" data-wb-product-card=\"\">\n  <a class=\"product-image\" href=\"/product/stone-look-wall-slab\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t3\">Interior Materials</span>\n    <h3><a href=\"/product/stone-look-wall-slab\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t4\">Stone-Look Wall Slab</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t5\">Large-format slab with natural stone veining.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t6\">Unit: Square feet or Boxes</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t7\">₹95</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t8\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t9\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t10\">Request quote</button><a class=\"text-link\" href=\"/product/stone-look-wall-slab\" data-wb-product-link=\"\" data-wb-text-id=\"t11\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/vitrified-floor-tile\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t12\">Interior Materials</span>\n    <h3><a href=\"/product/vitrified-floor-tile\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t13\">Vitrified Floor Tile</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t14\">Square floor tile with a polished face.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t15\">Unit: Square feet or Boxes</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t16\">₹65</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t17\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t18\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t19\">Request quote</button><a class=\"text-link\" href=\"/product/vitrified-floor-tile\" data-wb-product-link=\"\" data-wb-text-id=\"t20\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/interior-exterior-paint\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/paints-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t21\">Interior Materials</span>\n    <h3><a href=\"/product/interior-exterior-paint\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t22\">Interior &amp; Exterior Paint</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t23\">Water-based paint in bucket and tin sizes.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t24\">Unit: Buckets or Litres</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t25\">₹2,450</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t26\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t27\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t28\">Request quote</button><a class=\"text-link\" href=\"/product/interior-exterior-paint\" data-wb-product-link=\"\" data-wb-text-id=\"t29\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/waterproof-coating\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/paints-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t30\">Interior Materials</span>\n    <h3><a href=\"/product/waterproof-coating\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t31\">Waterproof Coating</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t32\">Flexible coating for wet areas and terraces.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t33\">Unit: Buckets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t34\">₹3,200</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t35\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t36\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t37\">Request quote</button><a class=\"text-link\" href=\"/product/waterproof-coating\" data-wb-product-link=\"\" data-wb-text-id=\"t38\">View Details</a>\n    </div>\n  </div>\n</article>\n</div><p class=\"product-empty\" data-wb-products-empty=\"\" hidden=\"\" data-wb-text-id=\"t39\">No products match your search.</p>\n<div class=\"empty-state\" data-no-results=\"\" hidden=\"\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg><h2 data-wb-text-id=\"t40\">No matching products</h2><p data-wb-text-id=\"t41\">Remove a filter, or describe what you need and the team will check.</p><a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t42\">Describe your requirement</a></div>\n\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a15c97e4{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a15c97e4 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a15c97e4{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a15c97e4 h2, .wb-site .wbi-3275a15c97e4 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a15c97e4 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a15c97e4 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a15c97e4 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a15c97e4 a{color: inherit;}\n.wb-site .wbi-3275a15c97e4 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a15c97e4 button, .wb-site .wbi-3275a15c97e4 select{font: inherit; color: inherit;}\n.wb-site .wbi-3275a15c97e4 [hidden]{display: none !important;}\n.wb-site .wbi-3275a15c97e4 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a15c97e4 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a15c97e4 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a15c97e4 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a15c97e4 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a15c97e4 .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a15c97e4 .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a15c97e4 .btn-small{min-height: 44px; padding: 8px 14px; font-size: 15px;}\n.wb-site .wbi-3275a15c97e4 .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a15c97e4 .product-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a15c97e4 .product-card{display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; transition: box-shadow .2s;}\n.wb-site .wbi-3275a15c97e4 .product-card:hover{box-shadow: 0 12px 30px rgba(10, 27, 61, .14);}\n.wb-site .wbi-3275a15c97e4 .product-image{display: block; overflow: hidden; background: #d6d8da;}\n.wb-site .wbi-3275a15c97e4 .product-image img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a15c97e4 .product-card:hover .product-image img{transform: scale(1.035);}\n.wb-site .wbi-3275a15c97e4 .product-body{flex: 1; display: flex; flex-direction: column; gap: 5px; padding: 15px 16px 16px;}\n.wb-site .wbi-3275a15c97e4 .product-category{font-size: 14px; font-weight: 600; color: var(--orange-text);}\n.wb-site .wbi-3275a15c97e4 .product-body h3 a{text-decoration: none;}\n.wb-site .wbi-3275a15c97e4 .product-body h3 a:hover{text-decoration: underline; text-underline-offset: 3px;}\n.wb-site .wbi-3275a15c97e4 .product-body p{color: var(--muted); font-size: 15px; line-height: 1.45;}\n.wb-site .wbi-3275a15c97e4 .product-unit{font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a15c97e4 .product-price{margin-top: auto; padding-top: 8px; font-weight: 700; color: var(--navy);}\n.wb-site .wbi-3275a15c97e4 .product-actions{display: grid; gap: 8px; margin-top: 6px;}\n.wb-site .wbi-3275a15c97e4 .product-actions .text-link{justify-self: start; padding-bottom: 0; font-size: 15px;}\n.wb-site .wbi-3275a15c97e4 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a15c97e4 .product-grid.is-list .product-card{display: grid; grid-template-columns: 230px 1fr;}\n.wb-site .wbi-3275a15c97e4 .product-grid.is-list .product-image img{height: 100%;}\n.wb-site .wbi-3275a15c97e4 .product-grid.is-list .product-body{display: grid; grid-template-columns: 1fr 200px; column-gap: 24px; align-content: center;}\n.wb-site .wbi-3275a15c97e4 .product-grid.is-list .product-body > *{grid-column: 1; margin-top: 0;}\n.wb-site .wbi-3275a15c97e4 .product-grid.is-list .product-actions{grid-column: 2; grid-row: 1 / 7; align-self: center;}\n.wb-site .wbi-3275a15c97e4 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a15c97e4 .toolbar{display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px;}\n.wb-site .wbi-3275a15c97e4 .toolbar > div{display: flex; gap: 10px;}\n.wb-site .wbi-3275a15c97e4 .toolbar select{width: auto;}\n.wb-site .wbi-3275a15c97e4 .toolbar select{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a15c97e4 .toolbar select{width: auto;}\n.wb-site .wbi-3275a15c97e4 .toolbar select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a15c97e4 .empty-state{display: grid; justify-items: center; gap: 14px; padding: 60px 16px; border-radius: var(--radius); background: var(--light); text-align: center;}\n.wb-site .wbi-3275a15c97e4 .empty-state .icon{width: 46px; height: 46px; color: var(--orange-text);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a15c97e4 .product-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a15c97e4 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a15c97e4 .product-grid, .wb-site .wbi-3275a15c97e4 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a15c97e4 .product-grid .product-body{padding: 12px;}\n.wb-site .wbi-3275a15c97e4 .product-body h3{font-size: 16px;}\n.wb-site .wbi-3275a15c97e4 .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a15c97e4 .product-actions .btn{padding-inline: 6px;}\n.wb-site .wbi-3275a15c97e4 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a15c97e4 .product-grid.is-list .product-card{grid-template-columns: 110px 1fr;}\n.wb-site .wbi-3275a15c97e4 .product-grid.is-list .product-body{display: flex;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a15c97e4 *, .wb-site .wbi-3275a15c97e4 *::before, .wb-site .wbi-3275a15c97e4 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a15c97e4{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}\n.wb-site .wbi-3275a15c97e4 .product-was{display:block;color:var(--muted);font-size:.85em;font-weight:500}\n.wb-site .wbi-3275a15c97e4 .product-was[hidden], .wb-site .wbi-3275a15c97e4 .product-empty[hidden]{display:none}",
     "scope": "wbi-3275a15c97e4",
     "texts": [
      {
       "id": "t0",
       "label": "Option",
       "value": "Featured"
      },
      {
       "id": "t1",
       "label": "Option",
       "value": "Price: low to high"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "Price: high to low"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Stone-Look Wall Slab"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Large-format slab with natural stone veining."
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Unit: Square feet or Boxes"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "₹95"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t13",
       "label": "Link",
       "value": "Vitrified Floor Tile"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Square floor tile with a polished face."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Unit: Square feet or Boxes"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "₹65"
      },
      {
       "id": "t17",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t18",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t19",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t20",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t22",
       "label": "Link",
       "value": "Interior & Exterior Paint"
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "Water-based paint in bucket and tin sizes."
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "Unit: Buckets or Litres"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "₹2,450"
      },
      {
       "id": "t26",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t27",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t28",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t29",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t30",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t31",
       "label": "Link",
       "value": "Waterproof Coating"
      },
      {
       "id": "t32",
       "label": "Paragraph",
       "value": "Flexible coating for wet areas and terraces."
      },
      {
       "id": "t33",
       "label": "Text",
       "value": "Unit: Buckets"
      },
      {
       "id": "t34",
       "label": "Text",
       "value": "₹3,200"
      },
      {
       "id": "t35",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t36",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t37",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t38",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t39",
       "label": "Paragraph",
       "value": "No products match your search."
      },
      {
       "id": "t40",
       "label": "Heading",
       "value": "No matching products"
      },
      {
       "id": "t41",
       "label": "Paragraph",
       "value": "Remove a filter, or describe what you need and the team will check."
      },
      {
       "id": "t42",
       "label": "Link",
       "value": "Describe your requirement"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-2.jpg"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/paints-1.jpg"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/paints-2.jpg"
      }
     ]
    }
   },
   {
    "id": "22c1c76e-29c2-4703-b531-83e4fa203fde",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Planning a Large Project? Get a Custom Bulk Quote.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"bulk\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/construction-site.jpg\" alt=\"Concrete building frame with scaffolding and a tower crane\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"bulk-text\">\n    <h2 data-wb-text-id=\"t0\">Planning a Large Project? Get a Custom Bulk Quote.</h2>\n    <div class=\"bulk-options\">\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t1\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg>Bulk product requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t2\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"1\"></rect><path d=\"M9 4V2.500h6V4M8.500 10h7M8.500 14h7\"></path></svg>Multiple product enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t3\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 21h18M5 21V8l7-4v17M12 9h7v12M8.500 10v0M8.500 14v0M15.500 13v0M15.500 17v0\"></path></svg>Project-based requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t4\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 10v11h16V10M3 10l2-7h14l2 7zM9 21v-6h6v6\"></path></svg>Dealer enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t5\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17h18v2H3zM5 17v-2a7 7 0 0 1 14 0v2M10 13V5h4v8\"></path></svg>Contractor enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t6\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4\"></path></svg>Recurring supply enquiries</a>\n    </div>\n    <a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t7\">Request Bulk Quote</a>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a10cb1fe{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a10cb1fe *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a10cb1fe{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a10cb1fe h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a10cb1fe h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a10cb1fe a{color: inherit;}\n.wb-site .wbi-3275a10cb1fe img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a10cb1fe :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a10cb1fe .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a10cb1fe .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a10cb1fe .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a10cb1fe .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a10cb1fe .bulk{display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a10cb1fe .bulk h2{color: #fff;}\n.wb-site .wbi-3275a10cb1fe .bulk > img{width: 100%; height: 100%; min-height: 320px; object-fit: cover;}\n.wb-site .wbi-3275a10cb1fe .bulk-text{padding: clamp(46px, 6cqw, 88px) max(clamp(16px, 3cqw, 32px), calc((100cqw - var(--wrap)) / 2)) clamp(46px, 6cqw, 88px) clamp(16px, 4cqw, 60px);}\n.wb-site .wbi-3275a10cb1fe .bulk-options{display: grid; grid-template-columns: 1fr 1fr; gap: 0 26px; margin-block: 26px 30px;}\n.wb-site .wbi-3275a10cb1fe .bulk-options a{display: flex; align-items: center; gap: 12px; min-height: 60px; border-top: 1px solid #3a5288; text-decoration: none; font-weight: 600; line-height: 1.3;}\n.wb-site .wbi-3275a10cb1fe .bulk-options a:hover{color: var(--yellow);}\n.wb-site .wbi-3275a10cb1fe .bulk-options .icon{color: var(--yellow);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a10cb1fe .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a10cb1fe .bulk-options{grid-template-columns: 1fr;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a10cb1fe .bulk{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a10cb1fe .bulk > img{height: 250px; min-height: 0;}\n.wb-site .wbi-3275a10cb1fe .bulk-text{padding: 36px 16px;}\n.wb-site .wbi-3275a10cb1fe .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a10cb1fe .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a10cb1fe *, .wb-site .wbi-3275a10cb1fe *::before, .wb-site .wbi-3275a10cb1fe *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a10cb1fe{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a10cb1fe",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Planning a Large Project? Get a Custom Bulk Quote."
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Bulk product requirements"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Multiple product enquiries"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Project-based requirements"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Dealer enquiries"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Contractor enquiries"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Recurring supply enquiries"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Request Bulk Quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/construction-site.jpg",
       "alt": "Concrete building frame with scaffolding and a tower crane"
      }
     ]
    }
   },
   {
    "id": "77231fb5-e5b6-42c5-b1a5-b8d8035e12cf",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Other categories",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Other categories</h2>\n    \n  </div>\n  \n</div>\n<div class=\"category-grid\">\n<a class=\"category-card\" href=\"/pvc-products\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"PVC Products &amp; Boxes\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"><span data-wb-text-id=\"t1\">PVC Products &amp; Boxes</span></a>\n<a class=\"category-card is-orange\" href=\"/interior-materials\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg\" alt=\"Interior Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"><span data-wb-text-id=\"t2\">Interior Materials</span></a>\n<a class=\"category-card\" href=\"/plywood-boards\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg\" alt=\"Plywood &amp; Boards\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"><span data-wb-text-id=\"t3\">Plywood &amp; Boards</span></a>\n<a class=\"category-card is-yellow\" href=\"/laminates-panels\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"Laminates &amp; Decorative Panels\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"><span data-wb-text-id=\"t4\">Laminates &amp; Decorative Panels</span></a>\n<a class=\"category-card\" href=\"/hardware-fittings\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"Hardware &amp; Fittings\" width=\"960\" height=\"720\" data-wb-media-key=\"m4\"><span data-wb-text-id=\"t5\">Hardware &amp; Fittings</span></a>\n<a class=\"category-card is-yellow\" href=\"/construction-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg\" alt=\"Construction Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m5\"><span data-wb-text-id=\"t6\">Construction Accessories</span></a>\n<a class=\"category-card\" href=\"/adhesives-sealants\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg\" alt=\"Adhesives &amp; Sealants\" width=\"960\" height=\"720\" data-wb-media-key=\"m6\"><span data-wb-text-id=\"t7\">Adhesives &amp; Sealants</span></a>\n<a class=\"category-card is-orange\" href=\"/ceiling-partition\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"Ceiling &amp; Partition Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m7\"><span data-wb-text-id=\"t8\">Ceiling &amp; Partition Materials</span></a>\n<a class=\"category-card\" href=\"/electrical-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg\" alt=\"Electrical Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m8\"><span data-wb-text-id=\"t9\">Electrical Accessories</span></a>\n<a class=\"category-card is-yellow\" href=\"/other-materials\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"Other Building Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m9\"><span data-wb-text-id=\"t10\">Other Building Materials</span></a>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a125bd87{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a125bd87 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a125bd87{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a125bd87 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a125bd87 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a125bd87 a{color: inherit;}\n.wb-site .wbi-3275a125bd87 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a125bd87 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a125bd87 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a125bd87 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a125bd87 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a125bd87 .category-grid{display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px;}\n.wb-site .wbi-3275a125bd87 .category-card{display: flex; flex-direction: column; overflow: hidden; border-radius: var(--radius); text-decoration: none; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a125bd87 .category-card img{width: 100%; aspect-ratio: 1; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a125bd87 .category-card:hover img{transform: scale(1.05);}\n.wb-site .wbi-3275a125bd87 .category-card span{position: relative; flex: 1; display: flex; align-items: center; min-height: 72px; padding: 13px 15px; background: inherit; font-size: 17px; font-weight: 700; line-height: 1.25;}\n.wb-site .wbi-3275a125bd87 .category-card.is-orange{background: var(--orange); color: var(--navy-deep);}\n.wb-site .wbi-3275a125bd87 .category-card.is-yellow{background: var(--yellow); color: var(--navy-deep);}\n.wb-site .wbi-3275a125bd87 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a125bd87 .category-grid{grid-template-columns: repeat(4, minmax(0, 1fr));}\n.wb-site .wbi-3275a125bd87 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a125bd87 .category-grid{grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a125bd87 .category-card span{font-size: 15px; padding: 11px 12px; min-height: 64px;}\n.wb-site .wbi-3275a125bd87 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a125bd87 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a125bd87 *, .wb-site .wbi-3275a125bd87 *::before, .wb-site .wbi-3275a125bd87 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a125bd87{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a125bd87",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Other categories"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Other Building Materials"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg",
       "alt": "PVC Products & Boxes"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg",
       "alt": "Interior Materials"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg",
       "alt": "Plywood & Boards"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg",
       "alt": "Laminates & Decorative Panels"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg",
       "alt": "Hardware & Fittings"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg",
       "alt": "Construction Accessories"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg",
       "alt": "Adhesives & Sealants"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg",
       "alt": "Ceiling & Partition Materials"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg",
       "alt": "Electrical Accessories"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg",
       "alt": "Other Building Materials"
      }
     ]
    }
   }
  ],
  "laminates-panels": [
   {
    "id": "d32a40ed-1a9c-40cf-ae17-f01e30ee463a",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Laminates Panels block 1",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><nav class=\"breadcrumb wrap\" aria-label=\"Breadcrumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a> <span>/</span> <a href=\"/categories\" data-wb-text-id=\"t1\">Product Categories</a> <span>/</span> <span data-wb-text-id=\"t2\">Laminates &amp; Decorative Panels</span></nav></main>",
     "css": ".wb-site .wbi-3275a1d77147{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1d77147 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1d77147{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1d77147 a{color: inherit;}\n.wb-site .wbi-3275a1d77147 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1d77147 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1d77147 .breadcrumb{display: flex; flex-wrap: wrap; gap: 8px; padding-block: 16px; font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a1d77147 .breadcrumb a{text-underline-offset: 3px;}\n.wb-site .wbi-3275a1d77147 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1d77147 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1d77147 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1d77147 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1d77147 *, .wb-site .wbi-3275a1d77147 *::before, .wb-site .wbi-3275a1d77147 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1d77147{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1d77147",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Product Categories"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "e8d294e5-dbfc-401e-9f2b-deaf0efb3562",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Laminates & Decorative Panels",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-block: 8px 30px\">\n    <h1 data-wb-text-id=\"t0\">Laminates &amp; Decorative Panels</h1>\n    <p class=\"lead muted\" style=\"margin-top: 12px\" data-wb-text-id=\"t1\">Laminate sheets and fluted panels for furniture and feature walls.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1221768{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1221768 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1221768{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1221768 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1221768 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1221768 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1221768 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1221768 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1221768 .lead{font-size: 18px;}\n.wb-site .wbi-3275a1221768 .muted{color: var(--muted);}\n.wb-site .wbi-3275a1221768 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1221768 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1221768 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1221768 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1221768 *, .wb-site .wbi-3275a1221768 *::before, .wb-site .wbi-3275a1221768 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1221768{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1221768",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Laminate sheets and fluted panels for furniture and feature walls."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "d032b473-7a1f-4f03-b545-fb99817f04d8",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Decorative Laminate Sheet",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-bottom: 70px\">\n\n<div class=\"toolbar\">\n  \n  <div>\n    \n    <select aria-label=\"Sort products\" data-wb-products-sort=\"\" data-wb-products-for=\"laminates-panels-1\"><option value=\"\" data-wb-text-id=\"t0\">Featured</option><option value=\"lo\" data-wb-text-id=\"t1\">Price: low to high</option><option value=\"hi\" data-wb-text-id=\"t2\">Price: high to low</option></select>\n    \n  </div>\n</div>\n<div class=\"product-grid\" data-wb-products=\"laminates-panels-1\" data-wb-products-detail=\"/product\" data-wb-products-categories=\"Laminates &amp; Decorative Panels\">\n<article class=\"product-card\" data-wb-product-card=\"\">\n  <a class=\"product-image\" href=\"/product/decorative-laminate-sheet\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t3\">Laminates &amp; Decorative Panels</span>\n    <h3><a href=\"/product/decorative-laminate-sheet\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t4\">Decorative Laminate Sheet</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t5\">Wood, solid and marble looks for furniture faces.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t6\">Unit: Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t7\">₹1,100</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t8\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t9\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t10\">Request quote</button><a class=\"text-link\" href=\"/product/decorative-laminate-sheet\" data-wb-product-link=\"\" data-wb-text-id=\"t11\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/laminate-colour-set\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t12\">Laminates &amp; Decorative Panels</span>\n    <h3><a href=\"/product/laminate-colour-set\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t13\">Laminate Colour Set</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t14\">Compare finishes before ordering full sheets.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t15\">Unit: Sets or Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t16\">₹450</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t17\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t18\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t19\">Request quote</button><a class=\"text-link\" href=\"/product/laminate-colour-set\" data-wb-product-link=\"\" data-wb-text-id=\"t20\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/fluted-wall-panel\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/wall-panels-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t21\">Laminates &amp; Decorative Panels</span>\n    <h3><a href=\"/product/fluted-wall-panel\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t22\">Fluted Wall Panel</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t23\">Ribbed panel that adds depth to feature walls.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t24\">Unit: Panels or Square feet</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t25\">₹180</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t26\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t27\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t28\">Request quote</button><a class=\"text-link\" href=\"/product/fluted-wall-panel\" data-wb-product-link=\"\" data-wb-text-id=\"t29\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/decorative-panel\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/wall-panels-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t30\">Laminates &amp; Decorative Panels</span>\n    <h3><a href=\"/product/decorative-panel\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t31\">Decorative Panel</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t32\">Coordinated panel finishes for walls and counters.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t33\">Unit: Sheets or Panels</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t34\">₹1,650</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t35\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t36\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t37\">Request quote</button><a class=\"text-link\" href=\"/product/decorative-panel\" data-wb-product-link=\"\" data-wb-text-id=\"t38\">View Details</a>\n    </div>\n  </div>\n</article>\n</div><p class=\"product-empty\" data-wb-products-empty=\"\" hidden=\"\" data-wb-text-id=\"t39\">No products match your search.</p>\n<div class=\"empty-state\" data-no-results=\"\" hidden=\"\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg><h2 data-wb-text-id=\"t40\">No matching products</h2><p data-wb-text-id=\"t41\">Remove a filter, or describe what you need and the team will check.</p><a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t42\">Describe your requirement</a></div>\n\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1029dca{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1029dca *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1029dca{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1029dca h2, .wb-site .wbi-3275a1029dca h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1029dca h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1029dca h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1029dca p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1029dca a{color: inherit;}\n.wb-site .wbi-3275a1029dca img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1029dca button, .wb-site .wbi-3275a1029dca select{font: inherit; color: inherit;}\n.wb-site .wbi-3275a1029dca [hidden]{display: none !important;}\n.wb-site .wbi-3275a1029dca :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1029dca .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1029dca .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1029dca .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1029dca .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1029dca .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a1029dca .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a1029dca .btn-small{min-height: 44px; padding: 8px 14px; font-size: 15px;}\n.wb-site .wbi-3275a1029dca .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a1029dca .product-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a1029dca .product-card{display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; transition: box-shadow .2s;}\n.wb-site .wbi-3275a1029dca .product-card:hover{box-shadow: 0 12px 30px rgba(10, 27, 61, .14);}\n.wb-site .wbi-3275a1029dca .product-image{display: block; overflow: hidden; background: #d6d8da;}\n.wb-site .wbi-3275a1029dca .product-image img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a1029dca .product-card:hover .product-image img{transform: scale(1.035);}\n.wb-site .wbi-3275a1029dca .product-body{flex: 1; display: flex; flex-direction: column; gap: 5px; padding: 15px 16px 16px;}\n.wb-site .wbi-3275a1029dca .product-category{font-size: 14px; font-weight: 600; color: var(--orange-text);}\n.wb-site .wbi-3275a1029dca .product-body h3 a{text-decoration: none;}\n.wb-site .wbi-3275a1029dca .product-body h3 a:hover{text-decoration: underline; text-underline-offset: 3px;}\n.wb-site .wbi-3275a1029dca .product-body p{color: var(--muted); font-size: 15px; line-height: 1.45;}\n.wb-site .wbi-3275a1029dca .product-unit{font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a1029dca .product-price{margin-top: auto; padding-top: 8px; font-weight: 700; color: var(--navy);}\n.wb-site .wbi-3275a1029dca .product-actions{display: grid; gap: 8px; margin-top: 6px;}\n.wb-site .wbi-3275a1029dca .product-actions .text-link{justify-self: start; padding-bottom: 0; font-size: 15px;}\n.wb-site .wbi-3275a1029dca .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a1029dca .product-grid.is-list .product-card{display: grid; grid-template-columns: 230px 1fr;}\n.wb-site .wbi-3275a1029dca .product-grid.is-list .product-image img{height: 100%;}\n.wb-site .wbi-3275a1029dca .product-grid.is-list .product-body{display: grid; grid-template-columns: 1fr 200px; column-gap: 24px; align-content: center;}\n.wb-site .wbi-3275a1029dca .product-grid.is-list .product-body > *{grid-column: 1; margin-top: 0;}\n.wb-site .wbi-3275a1029dca .product-grid.is-list .product-actions{grid-column: 2; grid-row: 1 / 7; align-self: center;}\n.wb-site .wbi-3275a1029dca .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1029dca .toolbar{display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px;}\n.wb-site .wbi-3275a1029dca .toolbar > div{display: flex; gap: 10px;}\n.wb-site .wbi-3275a1029dca .toolbar select{width: auto;}\n.wb-site .wbi-3275a1029dca .toolbar select{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a1029dca .toolbar select{width: auto;}\n.wb-site .wbi-3275a1029dca .toolbar select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a1029dca .empty-state{display: grid; justify-items: center; gap: 14px; padding: 60px 16px; border-radius: var(--radius); background: var(--light); text-align: center;}\n.wb-site .wbi-3275a1029dca .empty-state .icon{width: 46px; height: 46px; color: var(--orange-text);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1029dca .product-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1029dca .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1029dca .product-grid, .wb-site .wbi-3275a1029dca .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1029dca .product-grid .product-body{padding: 12px;}\n.wb-site .wbi-3275a1029dca .product-body h3{font-size: 16px;}\n.wb-site .wbi-3275a1029dca .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a1029dca .product-actions .btn{padding-inline: 6px;}\n.wb-site .wbi-3275a1029dca .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a1029dca .product-grid.is-list .product-card{grid-template-columns: 110px 1fr;}\n.wb-site .wbi-3275a1029dca .product-grid.is-list .product-body{display: flex;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1029dca *, .wb-site .wbi-3275a1029dca *::before, .wb-site .wbi-3275a1029dca *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1029dca{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}\n.wb-site .wbi-3275a1029dca .product-was{display:block;color:var(--muted);font-size:.85em;font-weight:500}\n.wb-site .wbi-3275a1029dca .product-was[hidden], .wb-site .wbi-3275a1029dca .product-empty[hidden]{display:none}",
     "scope": "wbi-3275a1029dca",
     "texts": [
      {
       "id": "t0",
       "label": "Option",
       "value": "Featured"
      },
      {
       "id": "t1",
       "label": "Option",
       "value": "Price: low to high"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "Price: high to low"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Decorative Laminate Sheet"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Wood, solid and marble looks for furniture faces."
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Unit: Sheets"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "₹1,100"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t13",
       "label": "Link",
       "value": "Laminate Colour Set"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Compare finishes before ordering full sheets."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Unit: Sets or Sheets"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "₹450"
      },
      {
       "id": "t17",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t18",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t19",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t20",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t22",
       "label": "Link",
       "value": "Fluted Wall Panel"
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "Ribbed panel that adds depth to feature walls."
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "Unit: Panels or Square feet"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "₹180"
      },
      {
       "id": "t26",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t27",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t28",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t29",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t30",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t31",
       "label": "Link",
       "value": "Decorative Panel"
      },
      {
       "id": "t32",
       "label": "Paragraph",
       "value": "Coordinated panel finishes for walls and counters."
      },
      {
       "id": "t33",
       "label": "Text",
       "value": "Unit: Sheets or Panels"
      },
      {
       "id": "t34",
       "label": "Text",
       "value": "₹1,650"
      },
      {
       "id": "t35",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t36",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t37",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t38",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t39",
       "label": "Paragraph",
       "value": "No products match your search."
      },
      {
       "id": "t40",
       "label": "Heading",
       "value": "No matching products"
      },
      {
       "id": "t41",
       "label": "Paragraph",
       "value": "Remove a filter, or describe what you need and the team will check."
      },
      {
       "id": "t42",
       "label": "Link",
       "value": "Describe your requirement"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-2.jpg"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/wall-panels-1.jpg"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/wall-panels-2.jpg"
      }
     ]
    }
   },
   {
    "id": "50f69455-fd4f-478e-b34d-b2a9bb1f9f37",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Planning a Large Project? Get a Custom Bulk Quote.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"bulk\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/construction-site.jpg\" alt=\"Concrete building frame with scaffolding and a tower crane\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"bulk-text\">\n    <h2 data-wb-text-id=\"t0\">Planning a Large Project? Get a Custom Bulk Quote.</h2>\n    <div class=\"bulk-options\">\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t1\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg>Bulk product requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t2\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"1\"></rect><path d=\"M9 4V2.500h6V4M8.500 10h7M8.500 14h7\"></path></svg>Multiple product enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t3\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 21h18M5 21V8l7-4v17M12 9h7v12M8.500 10v0M8.500 14v0M15.500 13v0M15.500 17v0\"></path></svg>Project-based requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t4\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 10v11h16V10M3 10l2-7h14l2 7zM9 21v-6h6v6\"></path></svg>Dealer enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t5\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17h18v2H3zM5 17v-2a7 7 0 0 1 14 0v2M10 13V5h4v8\"></path></svg>Contractor enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t6\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4\"></path></svg>Recurring supply enquiries</a>\n    </div>\n    <a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t7\">Request Bulk Quote</a>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1521aa1{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1521aa1 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1521aa1{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1521aa1 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1521aa1 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1521aa1 a{color: inherit;}\n.wb-site .wbi-3275a1521aa1 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1521aa1 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1521aa1 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1521aa1 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1521aa1 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1521aa1 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1521aa1 .bulk{display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1521aa1 .bulk h2{color: #fff;}\n.wb-site .wbi-3275a1521aa1 .bulk > img{width: 100%; height: 100%; min-height: 320px; object-fit: cover;}\n.wb-site .wbi-3275a1521aa1 .bulk-text{padding: clamp(46px, 6cqw, 88px) max(clamp(16px, 3cqw, 32px), calc((100cqw - var(--wrap)) / 2)) clamp(46px, 6cqw, 88px) clamp(16px, 4cqw, 60px);}\n.wb-site .wbi-3275a1521aa1 .bulk-options{display: grid; grid-template-columns: 1fr 1fr; gap: 0 26px; margin-block: 26px 30px;}\n.wb-site .wbi-3275a1521aa1 .bulk-options a{display: flex; align-items: center; gap: 12px; min-height: 60px; border-top: 1px solid #3a5288; text-decoration: none; font-weight: 600; line-height: 1.3;}\n.wb-site .wbi-3275a1521aa1 .bulk-options a:hover{color: var(--yellow);}\n.wb-site .wbi-3275a1521aa1 .bulk-options .icon{color: var(--yellow);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1521aa1 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1521aa1 .bulk-options{grid-template-columns: 1fr;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1521aa1 .bulk{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1521aa1 .bulk > img{height: 250px; min-height: 0;}\n.wb-site .wbi-3275a1521aa1 .bulk-text{padding: 36px 16px;}\n.wb-site .wbi-3275a1521aa1 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1521aa1 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1521aa1 *, .wb-site .wbi-3275a1521aa1 *::before, .wb-site .wbi-3275a1521aa1 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1521aa1{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1521aa1",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Planning a Large Project? Get a Custom Bulk Quote."
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Bulk product requirements"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Multiple product enquiries"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Project-based requirements"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Dealer enquiries"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Contractor enquiries"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Recurring supply enquiries"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Request Bulk Quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/construction-site.jpg",
       "alt": "Concrete building frame with scaffolding and a tower crane"
      }
     ]
    }
   },
   {
    "id": "095a7628-fcd7-4108-a237-64c71349a3a3",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Other categories",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Other categories</h2>\n    \n  </div>\n  \n</div>\n<div class=\"category-grid\">\n<a class=\"category-card\" href=\"/pvc-products\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"PVC Products &amp; Boxes\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"><span data-wb-text-id=\"t1\">PVC Products &amp; Boxes</span></a>\n<a class=\"category-card is-orange\" href=\"/interior-materials\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg\" alt=\"Interior Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"><span data-wb-text-id=\"t2\">Interior Materials</span></a>\n<a class=\"category-card\" href=\"/plywood-boards\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg\" alt=\"Plywood &amp; Boards\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"><span data-wb-text-id=\"t3\">Plywood &amp; Boards</span></a>\n<a class=\"category-card is-yellow\" href=\"/laminates-panels\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"Laminates &amp; Decorative Panels\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"><span data-wb-text-id=\"t4\">Laminates &amp; Decorative Panels</span></a>\n<a class=\"category-card\" href=\"/hardware-fittings\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"Hardware &amp; Fittings\" width=\"960\" height=\"720\" data-wb-media-key=\"m4\"><span data-wb-text-id=\"t5\">Hardware &amp; Fittings</span></a>\n<a class=\"category-card is-yellow\" href=\"/construction-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg\" alt=\"Construction Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m5\"><span data-wb-text-id=\"t6\">Construction Accessories</span></a>\n<a class=\"category-card\" href=\"/adhesives-sealants\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg\" alt=\"Adhesives &amp; Sealants\" width=\"960\" height=\"720\" data-wb-media-key=\"m6\"><span data-wb-text-id=\"t7\">Adhesives &amp; Sealants</span></a>\n<a class=\"category-card is-orange\" href=\"/ceiling-partition\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"Ceiling &amp; Partition Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m7\"><span data-wb-text-id=\"t8\">Ceiling &amp; Partition Materials</span></a>\n<a class=\"category-card\" href=\"/electrical-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg\" alt=\"Electrical Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m8\"><span data-wb-text-id=\"t9\">Electrical Accessories</span></a>\n<a class=\"category-card is-yellow\" href=\"/other-materials\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"Other Building Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m9\"><span data-wb-text-id=\"t10\">Other Building Materials</span></a>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a15923f6{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a15923f6 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a15923f6{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a15923f6 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a15923f6 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a15923f6 a{color: inherit;}\n.wb-site .wbi-3275a15923f6 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a15923f6 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a15923f6 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a15923f6 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a15923f6 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a15923f6 .category-grid{display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px;}\n.wb-site .wbi-3275a15923f6 .category-card{display: flex; flex-direction: column; overflow: hidden; border-radius: var(--radius); text-decoration: none; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a15923f6 .category-card img{width: 100%; aspect-ratio: 1; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a15923f6 .category-card:hover img{transform: scale(1.05);}\n.wb-site .wbi-3275a15923f6 .category-card span{position: relative; flex: 1; display: flex; align-items: center; min-height: 72px; padding: 13px 15px; background: inherit; font-size: 17px; font-weight: 700; line-height: 1.25;}\n.wb-site .wbi-3275a15923f6 .category-card.is-orange{background: var(--orange); color: var(--navy-deep);}\n.wb-site .wbi-3275a15923f6 .category-card.is-yellow{background: var(--yellow); color: var(--navy-deep);}\n.wb-site .wbi-3275a15923f6 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a15923f6 .category-grid{grid-template-columns: repeat(4, minmax(0, 1fr));}\n.wb-site .wbi-3275a15923f6 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a15923f6 .category-grid{grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a15923f6 .category-card span{font-size: 15px; padding: 11px 12px; min-height: 64px;}\n.wb-site .wbi-3275a15923f6 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a15923f6 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a15923f6 *, .wb-site .wbi-3275a15923f6 *::before, .wb-site .wbi-3275a15923f6 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a15923f6{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a15923f6",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Other categories"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Other Building Materials"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg",
       "alt": "PVC Products & Boxes"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg",
       "alt": "Interior Materials"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg",
       "alt": "Plywood & Boards"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg",
       "alt": "Laminates & Decorative Panels"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg",
       "alt": "Hardware & Fittings"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg",
       "alt": "Construction Accessories"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg",
       "alt": "Adhesives & Sealants"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg",
       "alt": "Ceiling & Partition Materials"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg",
       "alt": "Electrical Accessories"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg",
       "alt": "Other Building Materials"
      }
     ]
    }
   }
  ],
  "other-materials": [
   {
    "id": "4f109023-5deb-4d4d-9cd2-e5abddd95a1e",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Other Materials block 1",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><nav class=\"breadcrumb wrap\" aria-label=\"Breadcrumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a> <span>/</span> <a href=\"/categories\" data-wb-text-id=\"t1\">Product Categories</a> <span>/</span> <span data-wb-text-id=\"t2\">Other Building Materials</span></nav></main>",
     "css": ".wb-site .wbi-3275a1a8a0d5{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1a8a0d5 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1a8a0d5{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1a8a0d5 a{color: inherit;}\n.wb-site .wbi-3275a1a8a0d5 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1a8a0d5 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1a8a0d5 .breadcrumb{display: flex; flex-wrap: wrap; gap: 8px; padding-block: 16px; font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a1a8a0d5 .breadcrumb a{text-underline-offset: 3px;}\n.wb-site .wbi-3275a1a8a0d5 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1a8a0d5 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1a8a0d5 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1a8a0d5 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1a8a0d5 *, .wb-site .wbi-3275a1a8a0d5 *::before, .wb-site .wbi-3275a1a8a0d5 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1a8a0d5{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1a8a0d5",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Product Categories"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Other Building Materials"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "b1e4736e-c31e-4c49-9974-1451ae8a2837",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Other Building Materials",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-block: 8px 30px\">\n    <h1 data-wb-text-id=\"t0\">Other Building Materials</h1>\n    <p class=\"lead muted\" style=\"margin-top: 12px\" data-wb-text-id=\"t1\">Cement, steel bars, bricks and blocks for structural work.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1df19fa{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1df19fa *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1df19fa{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1df19fa h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1df19fa h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1df19fa p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1df19fa :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1df19fa .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1df19fa .lead{font-size: 18px;}\n.wb-site .wbi-3275a1df19fa .muted{color: var(--muted);}\n.wb-site .wbi-3275a1df19fa .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1df19fa .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1df19fa .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1df19fa .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1df19fa *, .wb-site .wbi-3275a1df19fa *::before, .wb-site .wbi-3275a1df19fa *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1df19fa{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1df19fa",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Other Building Materials"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Cement, steel bars, bricks and blocks for structural work."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "35f01ceb-6e1a-4a95-ba28-a2ed1c43bcce",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Cement",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-bottom: 70px\">\n\n<div class=\"toolbar\">\n  \n  <div>\n    \n    <select aria-label=\"Sort products\" data-wb-products-sort=\"\" data-wb-products-for=\"other-materials-1\"><option value=\"\" data-wb-text-id=\"t0\">Featured</option><option value=\"lo\" data-wb-text-id=\"t1\">Price: low to high</option><option value=\"hi\" data-wb-text-id=\"t2\">Price: high to low</option></select>\n    \n  </div>\n</div>\n<div class=\"product-grid\" data-wb-products=\"other-materials-1\" data-wb-products-detail=\"/product\" data-wb-products-categories=\"Other Building Materials\">\n<article class=\"product-card\" data-wb-product-card=\"\">\n  <a class=\"product-image\" href=\"/product/cement\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t3\">Other Building Materials</span>\n    <h3><a href=\"/product/cement\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t4\">Cement</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t5\">Bagged cement for concrete, masonry and plaster.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t6\">Unit: Bags or Tonnes</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t7\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t8\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\" data-wb-text-id=\"t9\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" data-wb-text-id=\"t10\">Request quote</button><a class=\"text-link\" href=\"/product/cement\" data-wb-product-link=\"\" data-wb-text-id=\"t11\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/tmt-steel-bar\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/tmt-steel-bars-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t12\">Other Building Materials</span>\n    <h3><a href=\"/product/tmt-steel-bar\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t13\">TMT Steel Bar</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t14\">Ribbed reinforcement bars by diameter and grade.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t15\">Unit: Kilograms or Tonnes</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t16\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t17\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\" data-wb-text-id=\"t18\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" data-wb-text-id=\"t19\">Request quote</button><a class=\"text-link\" href=\"/product/tmt-steel-bar\" data-wb-product-link=\"\" data-wb-text-id=\"t20\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/clay-brick\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/clay-bricks-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t21\">Other Building Materials</span>\n    <h3><a href=\"/product/clay-brick\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t22\">Clay Brick</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t23\">Fired clay bricks for load-bearing walls.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t24\">Unit: Pieces or Loads</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t25\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t26\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\" data-wb-text-id=\"t27\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" data-wb-text-id=\"t28\">Request quote</button><a class=\"text-link\" href=\"/product/clay-brick\" data-wb-product-link=\"\" data-wb-text-id=\"t29\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/aac-block\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/aac-blocks-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t30\">Other Building Materials</span>\n    <h3><a href=\"/product/aac-block\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t31\">AAC Block</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t32\">Lightweight blocks for quick partition walls.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t33\">Unit: Pieces or Cubic metres</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t34\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t35\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\" data-wb-text-id=\"t36\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" data-wb-text-id=\"t37\">Request quote</button><a class=\"text-link\" href=\"/product/aac-block\" data-wb-product-link=\"\" data-wb-text-id=\"t38\">View Details</a>\n    </div>\n  </div>\n</article>\n</div><p class=\"product-empty\" data-wb-products-empty=\"\" hidden=\"\" data-wb-text-id=\"t39\">No products match your search.</p>\n<div class=\"empty-state\" data-no-results=\"\" hidden=\"\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg><h2 data-wb-text-id=\"t40\">No matching products</h2><p data-wb-text-id=\"t41\">Remove a filter, or describe what you need and the team will check.</p><a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t42\">Describe your requirement</a></div>\n\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1c0d676{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1c0d676 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1c0d676{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1c0d676 h2, .wb-site .wbi-3275a1c0d676 h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1c0d676 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1c0d676 h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1c0d676 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1c0d676 a{color: inherit;}\n.wb-site .wbi-3275a1c0d676 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1c0d676 button, .wb-site .wbi-3275a1c0d676 select{font: inherit; color: inherit;}\n.wb-site .wbi-3275a1c0d676 [hidden]{display: none !important;}\n.wb-site .wbi-3275a1c0d676 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1c0d676 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1c0d676 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1c0d676 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1c0d676 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1c0d676 .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a1c0d676 .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a1c0d676 .btn-small{min-height: 44px; padding: 8px 14px; font-size: 15px;}\n.wb-site .wbi-3275a1c0d676 .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a1c0d676 .product-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a1c0d676 .product-card{display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; transition: box-shadow .2s;}\n.wb-site .wbi-3275a1c0d676 .product-card:hover{box-shadow: 0 12px 30px rgba(10, 27, 61, .14);}\n.wb-site .wbi-3275a1c0d676 .product-image{display: block; overflow: hidden; background: #d6d8da;}\n.wb-site .wbi-3275a1c0d676 .product-image img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a1c0d676 .product-card:hover .product-image img{transform: scale(1.035);}\n.wb-site .wbi-3275a1c0d676 .product-body{flex: 1; display: flex; flex-direction: column; gap: 5px; padding: 15px 16px 16px;}\n.wb-site .wbi-3275a1c0d676 .product-category{font-size: 14px; font-weight: 600; color: var(--orange-text);}\n.wb-site .wbi-3275a1c0d676 .product-body h3 a{text-decoration: none;}\n.wb-site .wbi-3275a1c0d676 .product-body h3 a:hover{text-decoration: underline; text-underline-offset: 3px;}\n.wb-site .wbi-3275a1c0d676 .product-body p{color: var(--muted); font-size: 15px; line-height: 1.45;}\n.wb-site .wbi-3275a1c0d676 .product-unit{font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a1c0d676 .product-price{margin-top: auto; padding-top: 8px; font-weight: 700; color: var(--navy);}\n.wb-site .wbi-3275a1c0d676 .product-actions{display: grid; gap: 8px; margin-top: 6px;}\n.wb-site .wbi-3275a1c0d676 .product-actions .text-link{justify-self: start; padding-bottom: 0; font-size: 15px;}\n.wb-site .wbi-3275a1c0d676 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a1c0d676 .product-grid.is-list .product-card{display: grid; grid-template-columns: 230px 1fr;}\n.wb-site .wbi-3275a1c0d676 .product-grid.is-list .product-image img{height: 100%;}\n.wb-site .wbi-3275a1c0d676 .product-grid.is-list .product-body{display: grid; grid-template-columns: 1fr 200px; column-gap: 24px; align-content: center;}\n.wb-site .wbi-3275a1c0d676 .product-grid.is-list .product-body > *{grid-column: 1; margin-top: 0;}\n.wb-site .wbi-3275a1c0d676 .product-grid.is-list .product-actions{grid-column: 2; grid-row: 1 / 7; align-self: center;}\n.wb-site .wbi-3275a1c0d676 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1c0d676 .toolbar{display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px;}\n.wb-site .wbi-3275a1c0d676 .toolbar > div{display: flex; gap: 10px;}\n.wb-site .wbi-3275a1c0d676 .toolbar select{width: auto;}\n.wb-site .wbi-3275a1c0d676 .toolbar select{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a1c0d676 .toolbar select{width: auto;}\n.wb-site .wbi-3275a1c0d676 .toolbar select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a1c0d676 .empty-state{display: grid; justify-items: center; gap: 14px; padding: 60px 16px; border-radius: var(--radius); background: var(--light); text-align: center;}\n.wb-site .wbi-3275a1c0d676 .empty-state .icon{width: 46px; height: 46px; color: var(--orange-text);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1c0d676 .product-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1c0d676 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1c0d676 .product-grid, .wb-site .wbi-3275a1c0d676 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1c0d676 .product-grid .product-body{padding: 12px;}\n.wb-site .wbi-3275a1c0d676 .product-body h3{font-size: 16px;}\n.wb-site .wbi-3275a1c0d676 .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a1c0d676 .product-actions .btn{padding-inline: 6px;}\n.wb-site .wbi-3275a1c0d676 .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a1c0d676 .product-grid.is-list .product-card{grid-template-columns: 110px 1fr;}\n.wb-site .wbi-3275a1c0d676 .product-grid.is-list .product-body{display: flex;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1c0d676 *, .wb-site .wbi-3275a1c0d676 *::before, .wb-site .wbi-3275a1c0d676 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1c0d676{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}\n.wb-site .wbi-3275a1c0d676 .product-was{display:block;color:var(--muted);font-size:.85em;font-weight:500}\n.wb-site .wbi-3275a1c0d676 .product-was[hidden], .wb-site .wbi-3275a1c0d676 .product-empty[hidden]{display:none}",
     "scope": "wbi-3275a1c0d676",
     "texts": [
      {
       "id": "t0",
       "label": "Option",
       "value": "Featured"
      },
      {
       "id": "t1",
       "label": "Option",
       "value": "Price: low to high"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "Price: high to low"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Other Building Materials"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Cement"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Bagged cement for concrete, masonry and plaster."
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Unit: Bags or Tonnes"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Add to quote"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Other Building Materials"
      },
      {
       "id": "t13",
       "label": "Link",
       "value": "TMT Steel Bar"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Ribbed reinforcement bars by diameter and grade."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Unit: Kilograms or Tonnes"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t17",
       "label": "Button",
       "value": "Add to quote"
      },
      {
       "id": "t18",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t19",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t20",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Other Building Materials"
      },
      {
       "id": "t22",
       "label": "Link",
       "value": "Clay Brick"
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "Fired clay bricks for load-bearing walls."
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "Unit: Pieces or Loads"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t26",
       "label": "Button",
       "value": "Add to quote"
      },
      {
       "id": "t27",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t28",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t29",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t30",
       "label": "Text",
       "value": "Other Building Materials"
      },
      {
       "id": "t31",
       "label": "Link",
       "value": "AAC Block"
      },
      {
       "id": "t32",
       "label": "Paragraph",
       "value": "Lightweight blocks for quick partition walls."
      },
      {
       "id": "t33",
       "label": "Text",
       "value": "Unit: Pieces or Cubic metres"
      },
      {
       "id": "t34",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t35",
       "label": "Button",
       "value": "Add to quote"
      },
      {
       "id": "t36",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t37",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t38",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t39",
       "label": "Paragraph",
       "value": "No products match your search."
      },
      {
       "id": "t40",
       "label": "Heading",
       "value": "No matching products"
      },
      {
       "id": "t41",
       "label": "Paragraph",
       "value": "Remove a filter, or describe what you need and the team will check."
      },
      {
       "id": "t42",
       "label": "Link",
       "value": "Describe your requirement"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tmt-steel-bars-2.jpg"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/clay-bricks-1.jpg"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/aac-blocks-1.jpg"
      }
     ]
    }
   },
   {
    "id": "a4d44b75-e44d-4d00-b086-7be55175f4c0",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Planning a Large Project? Get a Custom Bulk Quote.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"bulk\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/construction-site.jpg\" alt=\"Concrete building frame with scaffolding and a tower crane\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"bulk-text\">\n    <h2 data-wb-text-id=\"t0\">Planning a Large Project? Get a Custom Bulk Quote.</h2>\n    <div class=\"bulk-options\">\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t1\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg>Bulk product requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t2\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"1\"></rect><path d=\"M9 4V2.500h6V4M8.500 10h7M8.500 14h7\"></path></svg>Multiple product enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t3\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 21h18M5 21V8l7-4v17M12 9h7v12M8.500 10v0M8.500 14v0M15.500 13v0M15.500 17v0\"></path></svg>Project-based requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t4\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 10v11h16V10M3 10l2-7h14l2 7zM9 21v-6h6v6\"></path></svg>Dealer enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t5\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17h18v2H3zM5 17v-2a7 7 0 0 1 14 0v2M10 13V5h4v8\"></path></svg>Contractor enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t6\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4\"></path></svg>Recurring supply enquiries</a>\n    </div>\n    <a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t7\">Request Bulk Quote</a>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a12d94de{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a12d94de *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a12d94de{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a12d94de h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a12d94de h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a12d94de a{color: inherit;}\n.wb-site .wbi-3275a12d94de img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a12d94de :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a12d94de .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a12d94de .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a12d94de .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a12d94de .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a12d94de .bulk{display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a12d94de .bulk h2{color: #fff;}\n.wb-site .wbi-3275a12d94de .bulk > img{width: 100%; height: 100%; min-height: 320px; object-fit: cover;}\n.wb-site .wbi-3275a12d94de .bulk-text{padding: clamp(46px, 6cqw, 88px) max(clamp(16px, 3cqw, 32px), calc((100cqw - var(--wrap)) / 2)) clamp(46px, 6cqw, 88px) clamp(16px, 4cqw, 60px);}\n.wb-site .wbi-3275a12d94de .bulk-options{display: grid; grid-template-columns: 1fr 1fr; gap: 0 26px; margin-block: 26px 30px;}\n.wb-site .wbi-3275a12d94de .bulk-options a{display: flex; align-items: center; gap: 12px; min-height: 60px; border-top: 1px solid #3a5288; text-decoration: none; font-weight: 600; line-height: 1.3;}\n.wb-site .wbi-3275a12d94de .bulk-options a:hover{color: var(--yellow);}\n.wb-site .wbi-3275a12d94de .bulk-options .icon{color: var(--yellow);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a12d94de .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a12d94de .bulk-options{grid-template-columns: 1fr;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a12d94de .bulk{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a12d94de .bulk > img{height: 250px; min-height: 0;}\n.wb-site .wbi-3275a12d94de .bulk-text{padding: 36px 16px;}\n.wb-site .wbi-3275a12d94de .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a12d94de .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a12d94de *, .wb-site .wbi-3275a12d94de *::before, .wb-site .wbi-3275a12d94de *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a12d94de{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a12d94de",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Planning a Large Project? Get a Custom Bulk Quote."
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Bulk product requirements"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Multiple product enquiries"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Project-based requirements"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Dealer enquiries"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Contractor enquiries"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Recurring supply enquiries"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Request Bulk Quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/construction-site.jpg",
       "alt": "Concrete building frame with scaffolding and a tower crane"
      }
     ]
    }
   },
   {
    "id": "ecbea4ac-e4e9-40b3-9943-0c23b47eae8a",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Other categories",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Other categories</h2>\n    \n  </div>\n  \n</div>\n<div class=\"category-grid\">\n<a class=\"category-card\" href=\"/pvc-products\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"PVC Products &amp; Boxes\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"><span data-wb-text-id=\"t1\">PVC Products &amp; Boxes</span></a>\n<a class=\"category-card is-orange\" href=\"/interior-materials\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg\" alt=\"Interior Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"><span data-wb-text-id=\"t2\">Interior Materials</span></a>\n<a class=\"category-card\" href=\"/plywood-boards\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg\" alt=\"Plywood &amp; Boards\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"><span data-wb-text-id=\"t3\">Plywood &amp; Boards</span></a>\n<a class=\"category-card is-yellow\" href=\"/laminates-panels\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"Laminates &amp; Decorative Panels\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"><span data-wb-text-id=\"t4\">Laminates &amp; Decorative Panels</span></a>\n<a class=\"category-card\" href=\"/hardware-fittings\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"Hardware &amp; Fittings\" width=\"960\" height=\"720\" data-wb-media-key=\"m4\"><span data-wb-text-id=\"t5\">Hardware &amp; Fittings</span></a>\n<a class=\"category-card is-yellow\" href=\"/construction-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg\" alt=\"Construction Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m5\"><span data-wb-text-id=\"t6\">Construction Accessories</span></a>\n<a class=\"category-card\" href=\"/adhesives-sealants\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg\" alt=\"Adhesives &amp; Sealants\" width=\"960\" height=\"720\" data-wb-media-key=\"m6\"><span data-wb-text-id=\"t7\">Adhesives &amp; Sealants</span></a>\n<a class=\"category-card is-orange\" href=\"/ceiling-partition\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"Ceiling &amp; Partition Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m7\"><span data-wb-text-id=\"t8\">Ceiling &amp; Partition Materials</span></a>\n<a class=\"category-card\" href=\"/electrical-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg\" alt=\"Electrical Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m8\"><span data-wb-text-id=\"t9\">Electrical Accessories</span></a>\n<a class=\"category-card is-yellow\" href=\"/other-materials\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"Other Building Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m9\"><span data-wb-text-id=\"t10\">Other Building Materials</span></a>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a12bf985{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a12bf985 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a12bf985{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a12bf985 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a12bf985 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a12bf985 a{color: inherit;}\n.wb-site .wbi-3275a12bf985 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a12bf985 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a12bf985 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a12bf985 .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a12bf985 .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a12bf985 .category-grid{display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px;}\n.wb-site .wbi-3275a12bf985 .category-card{display: flex; flex-direction: column; overflow: hidden; border-radius: var(--radius); text-decoration: none; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a12bf985 .category-card img{width: 100%; aspect-ratio: 1; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a12bf985 .category-card:hover img{transform: scale(1.05);}\n.wb-site .wbi-3275a12bf985 .category-card span{position: relative; flex: 1; display: flex; align-items: center; min-height: 72px; padding: 13px 15px; background: inherit; font-size: 17px; font-weight: 700; line-height: 1.25;}\n.wb-site .wbi-3275a12bf985 .category-card.is-orange{background: var(--orange); color: var(--navy-deep);}\n.wb-site .wbi-3275a12bf985 .category-card.is-yellow{background: var(--yellow); color: var(--navy-deep);}\n.wb-site .wbi-3275a12bf985 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a12bf985 .category-grid{grid-template-columns: repeat(4, minmax(0, 1fr));}\n.wb-site .wbi-3275a12bf985 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a12bf985 .category-grid{grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a12bf985 .category-card span{font-size: 15px; padding: 11px 12px; min-height: 64px;}\n.wb-site .wbi-3275a12bf985 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a12bf985 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a12bf985 *, .wb-site .wbi-3275a12bf985 *::before, .wb-site .wbi-3275a12bf985 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a12bf985{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a12bf985",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Other categories"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Other Building Materials"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg",
       "alt": "PVC Products & Boxes"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg",
       "alt": "Interior Materials"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg",
       "alt": "Plywood & Boards"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg",
       "alt": "Laminates & Decorative Panels"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg",
       "alt": "Hardware & Fittings"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg",
       "alt": "Construction Accessories"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg",
       "alt": "Adhesives & Sealants"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg",
       "alt": "Ceiling & Partition Materials"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg",
       "alt": "Electrical Accessories"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg",
       "alt": "Other Building Materials"
      }
     ]
    }
   }
  ],
  "plywood-boards": [
   {
    "id": "d941a7ee-626d-4c73-893f-a6308aba4642",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Plywood Boards block 1",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><nav class=\"breadcrumb wrap\" aria-label=\"Breadcrumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a> <span>/</span> <a href=\"/categories\" data-wb-text-id=\"t1\">Product Categories</a> <span>/</span> <span data-wb-text-id=\"t2\">Plywood &amp; Boards</span></nav></main>",
     "css": ".wb-site .wbi-3275a14a98ab{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a14a98ab *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a14a98ab{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a14a98ab a{color: inherit;}\n.wb-site .wbi-3275a14a98ab :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a14a98ab .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a14a98ab .breadcrumb{display: flex; flex-wrap: wrap; gap: 8px; padding-block: 16px; font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a14a98ab .breadcrumb a{text-underline-offset: 3px;}\n.wb-site .wbi-3275a14a98ab .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a14a98ab .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a14a98ab .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a14a98ab .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a14a98ab *, .wb-site .wbi-3275a14a98ab *::before, .wb-site .wbi-3275a14a98ab *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a14a98ab{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a14a98ab",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Product Categories"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Plywood & Boards"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "4e7bc18e-f419-41e9-9451-93f1fc5134b7",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Plywood & Boards",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-block: 8px 30px\">\n    <h1 data-wb-text-id=\"t0\">Plywood &amp; Boards</h1>\n    <p class=\"lead muted\" style=\"margin-top: 12px\" data-wb-text-id=\"t1\">Plywood, faced boards and shuttering sheets for joinery and site use.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1415977{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1415977 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1415977{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1415977 h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1415977 h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1415977 p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1415977 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1415977 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1415977 .lead{font-size: 18px;}\n.wb-site .wbi-3275a1415977 .muted{color: var(--muted);}\n.wb-site .wbi-3275a1415977 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1415977 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1415977 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1415977 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1415977 *, .wb-site .wbi-3275a1415977 *::before, .wb-site .wbi-3275a1415977 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1415977{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1415977",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Plywood & Boards"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Plywood, faced boards and shuttering sheets for joinery and site use."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "f9d3ccdc-2f01-48c7-98af-018b58267640",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "BWP Plywood",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-bottom: 70px\">\n\n<div class=\"toolbar\">\n  \n  <div>\n    \n    <select aria-label=\"Sort products\" data-wb-products-sort=\"\" data-wb-products-for=\"plywood-boards-1\"><option value=\"\" data-wb-text-id=\"t0\">Featured</option><option value=\"lo\" data-wb-text-id=\"t1\">Price: low to high</option><option value=\"hi\" data-wb-text-id=\"t2\">Price: high to low</option></select>\n    \n  </div>\n</div>\n<div class=\"product-grid\" data-wb-products=\"plywood-boards-1\" data-wb-products-detail=\"/product\" data-wb-products-categories=\"Plywood &amp; Boards\">\n<article class=\"product-card\" data-wb-product-card=\"\">\n  <a class=\"product-image\" href=\"/product/bwp-plywood\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/plywood-timber-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t3\">Plywood &amp; Boards</span>\n    <h3><a href=\"/product/bwp-plywood\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t4\">BWP Plywood</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t5\">Boiling-water-proof plywood for kitchens and wet areas.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t6\">Unit: Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t7\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t8\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\" data-wb-text-id=\"t9\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" data-wb-text-id=\"t10\">Request quote</button><a class=\"text-link\" href=\"/product/bwp-plywood\" data-wb-product-link=\"\" data-wb-text-id=\"t11\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/veneered-mdf-board\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t12\">Plywood &amp; Boards</span>\n    <h3><a href=\"/product/veneered-mdf-board\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t13\">Veneered MDF Board</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t14\">Smooth MDF core with a wood veneer face.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t15\">Unit: Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t16\">₹2,800</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t17\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t18\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t19\">Request quote</button><a class=\"text-link\" href=\"/product/veneered-mdf-board\" data-wb-product-link=\"\" data-wb-text-id=\"t20\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/plain-mdf-board\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t21\">Plywood &amp; Boards</span>\n    <h3><a href=\"/product/plain-mdf-board\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t22\">Plain MDF Board</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t23\">Uniform board for routing, painting and lamination.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t24\">Unit: Sheets</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t25\">₹1,350</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t26\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t27\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t28\">Request quote</button><a class=\"text-link\" href=\"/product/plain-mdf-board\" data-wb-product-link=\"\" data-wb-text-id=\"t29\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/shuttering-boards-timber\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/plywood-timber-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t30\">Plywood &amp; Boards</span>\n    <h3><a href=\"/product/shuttering-boards-timber\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t31\">Shuttering Boards &amp; Timber</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t32\">Boards and planed timber for concrete formwork.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t33\">Unit: Sheets or Cubic feet</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t34\">Price on request</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t35\">Add to quote</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" hidden=\"\" data-wb-text-id=\"t36\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" data-wb-text-id=\"t37\">Request quote</button><a class=\"text-link\" href=\"/product/shuttering-boards-timber\" data-wb-product-link=\"\" data-wb-text-id=\"t38\">View Details</a>\n    </div>\n  </div>\n</article>\n</div><p class=\"product-empty\" data-wb-products-empty=\"\" hidden=\"\" data-wb-text-id=\"t39\">No products match your search.</p>\n<div class=\"empty-state\" data-no-results=\"\" hidden=\"\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg><h2 data-wb-text-id=\"t40\">No matching products</h2><p data-wb-text-id=\"t41\">Remove a filter, or describe what you need and the team will check.</p><a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t42\">Describe your requirement</a></div>\n\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1ec13bd{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1ec13bd *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1ec13bd{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1ec13bd h2, .wb-site .wbi-3275a1ec13bd h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1ec13bd h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1ec13bd h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a1ec13bd p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1ec13bd a{color: inherit;}\n.wb-site .wbi-3275a1ec13bd img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1ec13bd button, .wb-site .wbi-3275a1ec13bd select{font: inherit; color: inherit;}\n.wb-site .wbi-3275a1ec13bd [hidden]{display: none !important;}\n.wb-site .wbi-3275a1ec13bd :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1ec13bd .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1ec13bd .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1ec13bd .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1ec13bd .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1ec13bd .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a1ec13bd .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a1ec13bd .btn-small{min-height: 44px; padding: 8px 14px; font-size: 15px;}\n.wb-site .wbi-3275a1ec13bd .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a1ec13bd .product-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a1ec13bd .product-card{display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; transition: box-shadow .2s;}\n.wb-site .wbi-3275a1ec13bd .product-card:hover{box-shadow: 0 12px 30px rgba(10, 27, 61, .14);}\n.wb-site .wbi-3275a1ec13bd .product-image{display: block; overflow: hidden; background: #d6d8da;}\n.wb-site .wbi-3275a1ec13bd .product-image img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a1ec13bd .product-card:hover .product-image img{transform: scale(1.035);}\n.wb-site .wbi-3275a1ec13bd .product-body{flex: 1; display: flex; flex-direction: column; gap: 5px; padding: 15px 16px 16px;}\n.wb-site .wbi-3275a1ec13bd .product-category{font-size: 14px; font-weight: 600; color: var(--orange-text);}\n.wb-site .wbi-3275a1ec13bd .product-body h3 a{text-decoration: none;}\n.wb-site .wbi-3275a1ec13bd .product-body h3 a:hover{text-decoration: underline; text-underline-offset: 3px;}\n.wb-site .wbi-3275a1ec13bd .product-body p{color: var(--muted); font-size: 15px; line-height: 1.45;}\n.wb-site .wbi-3275a1ec13bd .product-unit{font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a1ec13bd .product-price{margin-top: auto; padding-top: 8px; font-weight: 700; color: var(--navy);}\n.wb-site .wbi-3275a1ec13bd .product-actions{display: grid; gap: 8px; margin-top: 6px;}\n.wb-site .wbi-3275a1ec13bd .product-actions .text-link{justify-self: start; padding-bottom: 0; font-size: 15px;}\n.wb-site .wbi-3275a1ec13bd .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a1ec13bd .product-grid.is-list .product-card{display: grid; grid-template-columns: 230px 1fr;}\n.wb-site .wbi-3275a1ec13bd .product-grid.is-list .product-image img{height: 100%;}\n.wb-site .wbi-3275a1ec13bd .product-grid.is-list .product-body{display: grid; grid-template-columns: 1fr 200px; column-gap: 24px; align-content: center;}\n.wb-site .wbi-3275a1ec13bd .product-grid.is-list .product-body > *{grid-column: 1; margin-top: 0;}\n.wb-site .wbi-3275a1ec13bd .product-grid.is-list .product-actions{grid-column: 2; grid-row: 1 / 7; align-self: center;}\n.wb-site .wbi-3275a1ec13bd .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1ec13bd .toolbar{display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px;}\n.wb-site .wbi-3275a1ec13bd .toolbar > div{display: flex; gap: 10px;}\n.wb-site .wbi-3275a1ec13bd .toolbar select{width: auto;}\n.wb-site .wbi-3275a1ec13bd .toolbar select{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a1ec13bd .toolbar select{width: auto;}\n.wb-site .wbi-3275a1ec13bd .toolbar select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a1ec13bd .empty-state{display: grid; justify-items: center; gap: 14px; padding: 60px 16px; border-radius: var(--radius); background: var(--light); text-align: center;}\n.wb-site .wbi-3275a1ec13bd .empty-state .icon{width: 46px; height: 46px; color: var(--orange-text);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1ec13bd .product-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1ec13bd .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1ec13bd .product-grid, .wb-site .wbi-3275a1ec13bd .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1ec13bd .product-grid .product-body{padding: 12px;}\n.wb-site .wbi-3275a1ec13bd .product-body h3{font-size: 16px;}\n.wb-site .wbi-3275a1ec13bd .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a1ec13bd .product-actions .btn{padding-inline: 6px;}\n.wb-site .wbi-3275a1ec13bd .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a1ec13bd .product-grid.is-list .product-card{grid-template-columns: 110px 1fr;}\n.wb-site .wbi-3275a1ec13bd .product-grid.is-list .product-body{display: flex;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1ec13bd *, .wb-site .wbi-3275a1ec13bd *::before, .wb-site .wbi-3275a1ec13bd *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1ec13bd{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}\n.wb-site .wbi-3275a1ec13bd .product-was{display:block;color:var(--muted);font-size:.85em;font-weight:500}\n.wb-site .wbi-3275a1ec13bd .product-was[hidden], .wb-site .wbi-3275a1ec13bd .product-empty[hidden]{display:none}",
     "scope": "wbi-3275a1ec13bd",
     "texts": [
      {
       "id": "t0",
       "label": "Option",
       "value": "Featured"
      },
      {
       "id": "t1",
       "label": "Option",
       "value": "Price: low to high"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "Price: high to low"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "BWP Plywood"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Boiling-water-proof plywood for kitchens and wet areas."
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Unit: Sheets"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Add to quote"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t13",
       "label": "Link",
       "value": "Veneered MDF Board"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Smooth MDF core with a wood veneer face."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Unit: Sheets"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "₹2,800"
      },
      {
       "id": "t17",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t18",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t19",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t20",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t22",
       "label": "Link",
       "value": "Plain MDF Board"
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "Uniform board for routing, painting and lamination."
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "Unit: Sheets"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "₹1,350"
      },
      {
       "id": "t26",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t27",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t28",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t29",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t30",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t31",
       "label": "Link",
       "value": "Shuttering Boards & Timber"
      },
      {
       "id": "t32",
       "label": "Paragraph",
       "value": "Boards and planed timber for concrete formwork."
      },
      {
       "id": "t33",
       "label": "Text",
       "value": "Unit: Sheets or Cubic feet"
      },
      {
       "id": "t34",
       "label": "Text",
       "value": "Price on request"
      },
      {
       "id": "t35",
       "label": "Button",
       "value": "Add to quote"
      },
      {
       "id": "t36",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t37",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t38",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t39",
       "label": "Paragraph",
       "value": "No products match your search."
      },
      {
       "id": "t40",
       "label": "Heading",
       "value": "No matching products"
      },
      {
       "id": "t41",
       "label": "Paragraph",
       "value": "Remove a filter, or describe what you need and the team will check."
      },
      {
       "id": "t42",
       "label": "Link",
       "value": "Describe your requirement"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/plywood-timber-1.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-2.jpg"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/plywood-timber-2.jpg"
      }
     ]
    }
   },
   {
    "id": "325284ea-93ba-40cf-bdf8-fe7717ea11d0",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Planning a Large Project? Get a Custom Bulk Quote.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"bulk\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/construction-site.jpg\" alt=\"Concrete building frame with scaffolding and a tower crane\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"bulk-text\">\n    <h2 data-wb-text-id=\"t0\">Planning a Large Project? Get a Custom Bulk Quote.</h2>\n    <div class=\"bulk-options\">\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t1\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg>Bulk product requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t2\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"1\"></rect><path d=\"M9 4V2.500h6V4M8.500 10h7M8.500 14h7\"></path></svg>Multiple product enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t3\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 21h18M5 21V8l7-4v17M12 9h7v12M8.500 10v0M8.500 14v0M15.500 13v0M15.500 17v0\"></path></svg>Project-based requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t4\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 10v11h16V10M3 10l2-7h14l2 7zM9 21v-6h6v6\"></path></svg>Dealer enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t5\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17h18v2H3zM5 17v-2a7 7 0 0 1 14 0v2M10 13V5h4v8\"></path></svg>Contractor enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t6\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4\"></path></svg>Recurring supply enquiries</a>\n    </div>\n    <a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t7\">Request Bulk Quote</a>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1e2b9b0{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1e2b9b0 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1e2b9b0{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1e2b9b0 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1e2b9b0 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a1e2b9b0 a{color: inherit;}\n.wb-site .wbi-3275a1e2b9b0 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a1e2b9b0 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1e2b9b0 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a1e2b9b0 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a1e2b9b0 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a1e2b9b0 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a1e2b9b0 .bulk{display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a1e2b9b0 .bulk h2{color: #fff;}\n.wb-site .wbi-3275a1e2b9b0 .bulk > img{width: 100%; height: 100%; min-height: 320px; object-fit: cover;}\n.wb-site .wbi-3275a1e2b9b0 .bulk-text{padding: clamp(46px, 6cqw, 88px) max(clamp(16px, 3cqw, 32px), calc((100cqw - var(--wrap)) / 2)) clamp(46px, 6cqw, 88px) clamp(16px, 4cqw, 60px);}\n.wb-site .wbi-3275a1e2b9b0 .bulk-options{display: grid; grid-template-columns: 1fr 1fr; gap: 0 26px; margin-block: 26px 30px;}\n.wb-site .wbi-3275a1e2b9b0 .bulk-options a{display: flex; align-items: center; gap: 12px; min-height: 60px; border-top: 1px solid #3a5288; text-decoration: none; font-weight: 600; line-height: 1.3;}\n.wb-site .wbi-3275a1e2b9b0 .bulk-options a:hover{color: var(--yellow);}\n.wb-site .wbi-3275a1e2b9b0 .bulk-options .icon{color: var(--yellow);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1e2b9b0 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a1e2b9b0 .bulk-options{grid-template-columns: 1fr;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1e2b9b0 .bulk{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a1e2b9b0 .bulk > img{height: 250px; min-height: 0;}\n.wb-site .wbi-3275a1e2b9b0 .bulk-text{padding: 36px 16px;}\n.wb-site .wbi-3275a1e2b9b0 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1e2b9b0 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1e2b9b0 *, .wb-site .wbi-3275a1e2b9b0 *::before, .wb-site .wbi-3275a1e2b9b0 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1e2b9b0{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1e2b9b0",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Planning a Large Project? Get a Custom Bulk Quote."
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Bulk product requirements"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Multiple product enquiries"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Project-based requirements"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Dealer enquiries"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Contractor enquiries"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Recurring supply enquiries"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Request Bulk Quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/construction-site.jpg",
       "alt": "Concrete building frame with scaffolding and a tower crane"
      }
     ]
    }
   },
   {
    "id": "9ae066a3-5549-4e51-8658-3f2c9729ab01",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Other categories",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Other categories</h2>\n    \n  </div>\n  \n</div>\n<div class=\"category-grid\">\n<a class=\"category-card\" href=\"/pvc-products\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"PVC Products &amp; Boxes\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"><span data-wb-text-id=\"t1\">PVC Products &amp; Boxes</span></a>\n<a class=\"category-card is-orange\" href=\"/interior-materials\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg\" alt=\"Interior Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"><span data-wb-text-id=\"t2\">Interior Materials</span></a>\n<a class=\"category-card\" href=\"/plywood-boards\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg\" alt=\"Plywood &amp; Boards\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"><span data-wb-text-id=\"t3\">Plywood &amp; Boards</span></a>\n<a class=\"category-card is-yellow\" href=\"/laminates-panels\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"Laminates &amp; Decorative Panels\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"><span data-wb-text-id=\"t4\">Laminates &amp; Decorative Panels</span></a>\n<a class=\"category-card\" href=\"/hardware-fittings\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"Hardware &amp; Fittings\" width=\"960\" height=\"720\" data-wb-media-key=\"m4\"><span data-wb-text-id=\"t5\">Hardware &amp; Fittings</span></a>\n<a class=\"category-card is-yellow\" href=\"/construction-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg\" alt=\"Construction Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m5\"><span data-wb-text-id=\"t6\">Construction Accessories</span></a>\n<a class=\"category-card\" href=\"/adhesives-sealants\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg\" alt=\"Adhesives &amp; Sealants\" width=\"960\" height=\"720\" data-wb-media-key=\"m6\"><span data-wb-text-id=\"t7\">Adhesives &amp; Sealants</span></a>\n<a class=\"category-card is-orange\" href=\"/ceiling-partition\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"Ceiling &amp; Partition Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m7\"><span data-wb-text-id=\"t8\">Ceiling &amp; Partition Materials</span></a>\n<a class=\"category-card\" href=\"/electrical-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg\" alt=\"Electrical Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m8\"><span data-wb-text-id=\"t9\">Electrical Accessories</span></a>\n<a class=\"category-card is-yellow\" href=\"/other-materials\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"Other Building Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m9\"><span data-wb-text-id=\"t10\">Other Building Materials</span></a>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a13fae5d{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a13fae5d *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a13fae5d{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a13fae5d h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a13fae5d h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a13fae5d a{color: inherit;}\n.wb-site .wbi-3275a13fae5d img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a13fae5d :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a13fae5d .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a13fae5d .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a13fae5d .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a13fae5d .category-grid{display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px;}\n.wb-site .wbi-3275a13fae5d .category-card{display: flex; flex-direction: column; overflow: hidden; border-radius: var(--radius); text-decoration: none; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a13fae5d .category-card img{width: 100%; aspect-ratio: 1; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a13fae5d .category-card:hover img{transform: scale(1.05);}\n.wb-site .wbi-3275a13fae5d .category-card span{position: relative; flex: 1; display: flex; align-items: center; min-height: 72px; padding: 13px 15px; background: inherit; font-size: 17px; font-weight: 700; line-height: 1.25;}\n.wb-site .wbi-3275a13fae5d .category-card.is-orange{background: var(--orange); color: var(--navy-deep);}\n.wb-site .wbi-3275a13fae5d .category-card.is-yellow{background: var(--yellow); color: var(--navy-deep);}\n.wb-site .wbi-3275a13fae5d .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a13fae5d .category-grid{grid-template-columns: repeat(4, minmax(0, 1fr));}\n.wb-site .wbi-3275a13fae5d .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a13fae5d .category-grid{grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a13fae5d .category-card span{font-size: 15px; padding: 11px 12px; min-height: 64px;}\n.wb-site .wbi-3275a13fae5d .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a13fae5d .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a13fae5d *, .wb-site .wbi-3275a13fae5d *::before, .wb-site .wbi-3275a13fae5d *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a13fae5d{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a13fae5d",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Other categories"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Other Building Materials"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg",
       "alt": "PVC Products & Boxes"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg",
       "alt": "Interior Materials"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg",
       "alt": "Plywood & Boards"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg",
       "alt": "Laminates & Decorative Panels"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg",
       "alt": "Hardware & Fittings"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg",
       "alt": "Construction Accessories"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg",
       "alt": "Adhesives & Sealants"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg",
       "alt": "Ceiling & Partition Materials"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg",
       "alt": "Electrical Accessories"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg",
       "alt": "Other Building Materials"
      }
     ]
    }
   }
  ],
  "pvc-products": [
   {
    "id": "d355aeaf-ae3e-4c6e-9990-92f7104c6a5a",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Pvc Products block 1",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><nav class=\"breadcrumb wrap\" aria-label=\"Breadcrumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a> <span>/</span> <a href=\"/categories\" data-wb-text-id=\"t1\">Product Categories</a> <span>/</span> <span data-wb-text-id=\"t2\">PVC Products &amp; Boxes</span></nav></main>",
     "css": ".wb-site .wbi-3275a1e3eff1{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1e3eff1 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1e3eff1{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1e3eff1 a{color: inherit;}\n.wb-site .wbi-3275a1e3eff1 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1e3eff1 .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1e3eff1 .breadcrumb{display: flex; flex-wrap: wrap; gap: 8px; padding-block: 16px; font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a1e3eff1 .breadcrumb a{text-underline-offset: 3px;}\n.wb-site .wbi-3275a1e3eff1 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1e3eff1 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1e3eff1 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1e3eff1 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1e3eff1 *, .wb-site .wbi-3275a1e3eff1 *::before, .wb-site .wbi-3275a1e3eff1 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1e3eff1{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1e3eff1",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Product Categories"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "PVC Products & Boxes"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "c37ed199-cc62-42ff-a865-b9fdef4fbe43",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "PVC Products & Boxes",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-block: 8px 30px\">\n    <h1 data-wb-text-id=\"t0\">PVC Products &amp; Boxes</h1>\n    <p class=\"lead muted\" style=\"margin-top: 12px\" data-wb-text-id=\"t1\">PVC boxes, trunking and pipes for concealed and surface work.</p>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a1335b3f{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a1335b3f *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a1335b3f{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a1335b3f h1{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a1335b3f h1{font-size: clamp(32px, 4.2cqw, 50px);}\n.wb-site .wbi-3275a1335b3f p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a1335b3f :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a1335b3f .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a1335b3f .lead{font-size: 18px;}\n.wb-site .wbi-3275a1335b3f .muted{color: var(--muted);}\n.wb-site .wbi-3275a1335b3f .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a1335b3f .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a1335b3f .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a1335b3f .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a1335b3f *, .wb-site .wbi-3275a1335b3f *::before, .wb-site .wbi-3275a1335b3f *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a1335b3f{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a1335b3f",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "PVC boxes, trunking and pipes for concealed and surface work."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "7fe05644-d09c-409d-b433-ed1a31430426",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "PVC Interior Box",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section>\n  <div class=\"wrap\" style=\"padding-bottom: 70px\">\n\n<div class=\"toolbar\">\n  \n  <div>\n    \n    <select aria-label=\"Sort products\" data-wb-products-sort=\"\" data-wb-products-for=\"pvc-products-1\"><option value=\"\" data-wb-text-id=\"t0\">Featured</option><option value=\"lo\" data-wb-text-id=\"t1\">Price: low to high</option><option value=\"hi\" data-wb-text-id=\"t2\">Price: high to low</option></select>\n    \n  </div>\n</div>\n<div class=\"product-grid\" data-wb-products=\"pvc-products-1\" data-wb-products-detail=\"/product\" data-wb-products-categories=\"PVC Products &amp; Boxes\">\n<article class=\"product-card\" data-wb-product-card=\"\">\n  <a class=\"product-image\" href=\"/product/pvc-interior-box\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-2.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t3\">PVC Products &amp; Boxes</span>\n    <h3><a href=\"/product/pvc-interior-box\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t4\">PVC Interior Box</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t5\">Lidded PVC box with knock-out entries on every side.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t6\">Unit: Pieces or Cartons</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t7\">₹45</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t8\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t9\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t10\">Request quote</button><a class=\"text-link\" href=\"/product/pvc-interior-box\" data-wb-product-link=\"\" data-wb-text-id=\"t11\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/pvc-junction-box\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t12\">PVC Products &amp; Boxes</span>\n    <h3><a href=\"/product/pvc-junction-box\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t13\">PVC Junction Box</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t14\">Stackable junction boxes in mixed sizes.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t15\">Unit: Pieces or Cartons</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t16\">₹35</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t17\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t18\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t19\">Request quote</button><a class=\"text-link\" href=\"/product/pvc-junction-box\" data-wb-product-link=\"\" data-wb-text-id=\"t20\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/pvc-cable-trunking\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-trunking-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t21\">PVC Products &amp; Boxes</span>\n    <h3><a href=\"/product/pvc-cable-trunking\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t22\">PVC Cable Trunking</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t23\">Open-channel trunking for surface cable runs.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t24\">Unit: Lengths or Metres</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t25\">₹120</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t26\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t27\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t28\">Request quote</button><a class=\"text-link\" href=\"/product/pvc-cable-trunking\" data-wb-product-link=\"\" data-wb-text-id=\"t29\">View Details</a>\n    </div>\n  </div>\n</article>\n<article class=\"product-card\">\n  <a class=\"product-image\" href=\"/product/pvc-pipe\" tabindex=\"-1\" aria-hidden=\"true\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-pipes-1.jpg\" alt=\"\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"></a>\n  <div class=\"product-body\">\n    <span class=\"product-category\" data-wb-product-category=\"\" data-wb-text-id=\"t30\">PVC Products &amp; Boxes</span>\n    <h3><a href=\"/product/pvc-pipe\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t31\">PVC Pipe</a></h3>\n    <p data-wb-product-desc=\"\" data-wb-text-id=\"t32\">Straight pipe lengths with matching bends.</p>\n    <span class=\"product-unit\" data-wb-product-unit=\"\" data-wb-text-id=\"t33\">Unit: Lengths or Metres</span>\n    <s class=\"product-was\" data-wb-product-was=\"\" hidden=\"\"></s><span class=\"product-price\" data-wb-product-price=\"\" data-wb-text-id=\"t34\">₹260</span>\n    <div class=\"product-actions\"><button class=\"btn btn-small\" type=\"button\" data-wb-product-add=\"\" data-wb-product-buy-label=\"Add to bag\" data-wb-product-quote-label=\"Add to quote\" data-wb-text-id=\"t35\">Add to bag</button>\n      \n      \n      <button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-buy-now=\"\" data-wb-text-id=\"t36\">Buy now</button><button class=\"btn btn-small btn-outline\" type=\"button\" data-wb-product-ask=\"\" hidden=\"\" data-wb-text-id=\"t37\">Request quote</button><a class=\"text-link\" href=\"/product/pvc-pipe\" data-wb-product-link=\"\" data-wb-text-id=\"t38\">View Details</a>\n    </div>\n  </div>\n</article>\n</div><p class=\"product-empty\" data-wb-products-empty=\"\" hidden=\"\" data-wb-text-id=\"t39\">No products match your search.</p>\n<div class=\"empty-state\" data-no-results=\"\" hidden=\"\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-4-4\"></path></svg><h2 data-wb-text-id=\"t40\">No matching products</h2><p data-wb-text-id=\"t41\">Remove a filter, or describe what you need and the team will check.</p><a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t42\">Describe your requirement</a></div>\n\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a17b3c1b{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a17b3c1b *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a17b3c1b{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a17b3c1b h2, .wb-site .wbi-3275a17b3c1b h3{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a17b3c1b h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a17b3c1b h3{font-size: 18px; line-height: 1.25; letter-spacing: 0;}\n.wb-site .wbi-3275a17b3c1b p{margin: 0; max-width: 66ch;}\n.wb-site .wbi-3275a17b3c1b a{color: inherit;}\n.wb-site .wbi-3275a17b3c1b img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a17b3c1b button, .wb-site .wbi-3275a17b3c1b select{font: inherit; color: inherit;}\n.wb-site .wbi-3275a17b3c1b [hidden]{display: none !important;}\n.wb-site .wbi-3275a17b3c1b :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a17b3c1b .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a17b3c1b .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a17b3c1b .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a17b3c1b .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a17b3c1b .btn-outline{background: transparent; color: inherit; box-shadow: inset 0 0 0 1.5px currentColor;}\n.wb-site .wbi-3275a17b3c1b .btn-outline:hover{background: rgba(120, 140, 180, .18);}\n.wb-site .wbi-3275a17b3c1b .btn-small{min-height: 44px; padding: 8px 14px; font-size: 15px;}\n.wb-site .wbi-3275a17b3c1b .text-link{display: inline-block; padding-block: 8px; font-weight: 650; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--orange);}\n.wb-site .wbi-3275a17b3c1b .product-grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;}\n.wb-site .wbi-3275a17b3c1b .product-card{display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; transition: box-shadow .2s;}\n.wb-site .wbi-3275a17b3c1b .product-card:hover{box-shadow: 0 12px 30px rgba(10, 27, 61, .14);}\n.wb-site .wbi-3275a17b3c1b .product-image{display: block; overflow: hidden; background: #d6d8da;}\n.wb-site .wbi-3275a17b3c1b .product-image img{width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a17b3c1b .product-card:hover .product-image img{transform: scale(1.035);}\n.wb-site .wbi-3275a17b3c1b .product-body{flex: 1; display: flex; flex-direction: column; gap: 5px; padding: 15px 16px 16px;}\n.wb-site .wbi-3275a17b3c1b .product-category{font-size: 14px; font-weight: 600; color: var(--orange-text);}\n.wb-site .wbi-3275a17b3c1b .product-body h3 a{text-decoration: none;}\n.wb-site .wbi-3275a17b3c1b .product-body h3 a:hover{text-decoration: underline; text-underline-offset: 3px;}\n.wb-site .wbi-3275a17b3c1b .product-body p{color: var(--muted); font-size: 15px; line-height: 1.45;}\n.wb-site .wbi-3275a17b3c1b .product-unit{font-size: 14px; color: var(--muted);}\n.wb-site .wbi-3275a17b3c1b .product-price{margin-top: auto; padding-top: 8px; font-weight: 700; color: var(--navy);}\n.wb-site .wbi-3275a17b3c1b .product-actions{display: grid; gap: 8px; margin-top: 6px;}\n.wb-site .wbi-3275a17b3c1b .product-actions .text-link{justify-self: start; padding-bottom: 0; font-size: 15px;}\n.wb-site .wbi-3275a17b3c1b .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a17b3c1b .product-grid.is-list .product-card{display: grid; grid-template-columns: 230px 1fr;}\n.wb-site .wbi-3275a17b3c1b .product-grid.is-list .product-image img{height: 100%;}\n.wb-site .wbi-3275a17b3c1b .product-grid.is-list .product-body{display: grid; grid-template-columns: 1fr 200px; column-gap: 24px; align-content: center;}\n.wb-site .wbi-3275a17b3c1b .product-grid.is-list .product-body > *{grid-column: 1; margin-top: 0;}\n.wb-site .wbi-3275a17b3c1b .product-grid.is-list .product-actions{grid-column: 2; grid-row: 1 / 7; align-self: center;}\n.wb-site .wbi-3275a17b3c1b .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a17b3c1b .toolbar{display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px;}\n.wb-site .wbi-3275a17b3c1b .toolbar > div{display: flex; gap: 10px;}\n.wb-site .wbi-3275a17b3c1b .toolbar select{width: auto;}\n.wb-site .wbi-3275a17b3c1b .toolbar select{width: 100%; min-height: 48px; padding: 10px 13px; border: 1.5px solid var(--field); border-radius: var(--radius); background: #fff; color: var(--ink); font-size: 16px;}\n.wb-site .wbi-3275a17b3c1b .toolbar select{width: auto;}\n.wb-site .wbi-3275a17b3c1b .toolbar select{appearance: none; padding-right: 36px; background: #fff url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20stroke%3D%22%2310295a%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m1%201%205%205%205-5%22%2F%3E%3C%2Fsvg%3E%0A\") no-repeat right 13px center;}\n.wb-site .wbi-3275a17b3c1b .empty-state{display: grid; justify-items: center; gap: 14px; padding: 60px 16px; border-radius: var(--radius); background: var(--light); text-align: center;}\n.wb-site .wbi-3275a17b3c1b .empty-state .icon{width: 46px; height: 46px; color: var(--orange-text);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a17b3c1b .product-grid{grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a17b3c1b .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a17b3c1b .product-grid, .wb-site .wbi-3275a17b3c1b .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a17b3c1b .product-grid .product-body{padding: 12px;}\n.wb-site .wbi-3275a17b3c1b .product-body h3{font-size: 16px;}\n.wb-site .wbi-3275a17b3c1b .product-grid:not(.is-list) .product-body p{display: none;}\n.wb-site .wbi-3275a17b3c1b .product-actions .btn{padding-inline: 6px;}\n.wb-site .wbi-3275a17b3c1b .product-grid.is-list{grid-template-columns: 1fr;}\n.wb-site .wbi-3275a17b3c1b .product-grid.is-list .product-card{grid-template-columns: 110px 1fr;}\n.wb-site .wbi-3275a17b3c1b .product-grid.is-list .product-body{display: flex;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a17b3c1b *, .wb-site .wbi-3275a17b3c1b *::before, .wb-site .wbi-3275a17b3c1b *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a17b3c1b{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}\n.wb-site .wbi-3275a17b3c1b .product-was{display:block;color:var(--muted);font-size:.85em;font-weight:500}\n.wb-site .wbi-3275a17b3c1b .product-was[hidden], .wb-site .wbi-3275a17b3c1b .product-empty[hidden]{display:none}",
     "scope": "wbi-3275a17b3c1b",
     "texts": [
      {
       "id": "t0",
       "label": "Option",
       "value": "Featured"
      },
      {
       "id": "t1",
       "label": "Option",
       "value": "Price: low to high"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "Price: high to low"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "PVC Interior Box"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Lidded PVC box with knock-out entries on every side."
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Unit: Pieces or Cartons"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "₹45"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t13",
       "label": "Link",
       "value": "PVC Junction Box"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Stackable junction boxes in mixed sizes."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Unit: Pieces or Cartons"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "₹35"
      },
      {
       "id": "t17",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t18",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t19",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t20",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t22",
       "label": "Link",
       "value": "PVC Cable Trunking"
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "Open-channel trunking for surface cable runs."
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "Unit: Lengths or Metres"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "₹120"
      },
      {
       "id": "t26",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t27",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t28",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t29",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t30",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t31",
       "label": "Link",
       "value": "PVC Pipe"
      },
      {
       "id": "t32",
       "label": "Paragraph",
       "value": "Straight pipe lengths with matching bends."
      },
      {
       "id": "t33",
       "label": "Text",
       "value": "Unit: Lengths or Metres"
      },
      {
       "id": "t34",
       "label": "Text",
       "value": "₹260"
      },
      {
       "id": "t35",
       "label": "Button",
       "value": "Add to bag"
      },
      {
       "id": "t36",
       "label": "Button",
       "value": "Buy now"
      },
      {
       "id": "t37",
       "label": "Button",
       "value": "Request quote"
      },
      {
       "id": "t38",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t39",
       "label": "Paragraph",
       "value": "No products match your search."
      },
      {
       "id": "t40",
       "label": "Heading",
       "value": "No matching products"
      },
      {
       "id": "t41",
       "label": "Paragraph",
       "value": "Remove a filter, or describe what you need and the team will check."
      },
      {
       "id": "t42",
       "label": "Link",
       "value": "Describe your requirement"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-2.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-trunking-1.jpg"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-pipes-1.jpg"
      }
     ]
    }
   },
   {
    "id": "a1843ca9-09cc-498d-b2c8-5495697587cd",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Planning a Large Project? Get a Custom Bulk Quote.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"bulk\">\n  <img src=\"{{CMD_ASSETS}}/images/banners/construction-site.jpg\" alt=\"Concrete building frame with scaffolding and a tower crane\" width=\"1600\" height=\"1000\" data-wb-media-key=\"m0\">\n  <div class=\"bulk-text\">\n    <h2 data-wb-text-id=\"t0\">Planning a Large Project? Get a Custom Bulk Quote.</h2>\n    <div class=\"bulk-options\">\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t1\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"></path></svg>Bulk product requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t2\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"1\"></rect><path d=\"M9 4V2.500h6V4M8.500 10h7M8.500 14h7\"></path></svg>Multiple product enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t3\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 21h18M5 21V8l7-4v17M12 9h7v12M8.500 10v0M8.500 14v0M15.500 13v0M15.500 17v0\"></path></svg>Project-based requirements</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t4\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 10v11h16V10M3 10l2-7h14l2 7zM9 21v-6h6v6\"></path></svg>Dealer enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t5\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17h18v2H3zM5 17v-2a7 7 0 0 1 14 0v2M10 13V5h4v8\"></path></svg>Contractor enquiries</a>\n      <a href=\"/bulk-enquiry\" data-wb-text-id=\"t6\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 11a8 8 0 0 1 14-5l2 2M20 4v4h-4M20 13a8 8 0 0 1-14 5l-2-2M4 20v-4h4\"></path></svg>Recurring supply enquiries</a>\n    </div>\n    <a class=\"btn\" href=\"/bulk-enquiry\" data-wb-text-id=\"t7\">Request Bulk Quote</a>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a13dffc4{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a13dffc4 *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a13dffc4{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a13dffc4 h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a13dffc4 h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a13dffc4 a{color: inherit;}\n.wb-site .wbi-3275a13dffc4 img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a13dffc4 :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a13dffc4 .icon{width: 24px; height: 24px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;}\n.wb-site .wbi-3275a13dffc4 .btn{display: inline-flex; align-items: center; justify-content: center; gap: 9px; min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius); background: var(--orange); color: var(--navy-deep); font-weight: 700; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; transition: background .15s, color .15s;}\n.wb-site .wbi-3275a13dffc4 .btn:hover{background: var(--orange-hover);}\n.wb-site .wbi-3275a13dffc4 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n.wb-site .wbi-3275a13dffc4 .bulk{display: grid; grid-template-columns: 1fr 1fr; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a13dffc4 .bulk h2{color: #fff;}\n.wb-site .wbi-3275a13dffc4 .bulk > img{width: 100%; height: 100%; min-height: 320px; object-fit: cover;}\n.wb-site .wbi-3275a13dffc4 .bulk-text{padding: clamp(46px, 6cqw, 88px) max(clamp(16px, 3cqw, 32px), calc((100cqw - var(--wrap)) / 2)) clamp(46px, 6cqw, 88px) clamp(16px, 4cqw, 60px);}\n.wb-site .wbi-3275a13dffc4 .bulk-options{display: grid; grid-template-columns: 1fr 1fr; gap: 0 26px; margin-block: 26px 30px;}\n.wb-site .wbi-3275a13dffc4 .bulk-options a{display: flex; align-items: center; gap: 12px; min-height: 60px; border-top: 1px solid #3a5288; text-decoration: none; font-weight: 600; line-height: 1.3;}\n.wb-site .wbi-3275a13dffc4 .bulk-options a:hover{color: var(--yellow);}\n.wb-site .wbi-3275a13dffc4 .bulk-options .icon{color: var(--yellow);}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a13dffc4 .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}\n.wb-site .wbi-3275a13dffc4 .bulk-options{grid-template-columns: 1fr;}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a13dffc4 .bulk{grid-template-columns: minmax(0, 1fr);}\n.wb-site .wbi-3275a13dffc4 .bulk > img{height: 250px; min-height: 0;}\n.wb-site .wbi-3275a13dffc4 .bulk-text{padding: 36px 16px;}\n.wb-site .wbi-3275a13dffc4 .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a13dffc4 .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a13dffc4 *, .wb-site .wbi-3275a13dffc4 *::before, .wb-site .wbi-3275a13dffc4 *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a13dffc4{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a13dffc4",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Planning a Large Project? Get a Custom Bulk Quote."
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Bulk product requirements"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Multiple product enquiries"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Project-based requirements"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Dealer enquiries"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Contractor enquiries"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Recurring supply enquiries"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Request Bulk Quote"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/banners/construction-site.jpg",
       "alt": "Concrete building frame with scaffolding and a tower crane"
      }
     ]
    }
   },
   {
    "id": "8c1512aa-016c-4f85-81c9-e595343b1277",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Other categories",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"section\">\n  <div class=\"wrap\">\n<div class=\"section-head\">\n  <div>\n    <h2 data-wb-text-id=\"t0\">Other categories</h2>\n    \n  </div>\n  \n</div>\n<div class=\"category-grid\">\n<a class=\"category-card\" href=\"/pvc-products\"><img src=\"{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg\" alt=\"PVC Products &amp; Boxes\" width=\"960\" height=\"720\" data-wb-media-key=\"m0\"><span data-wb-text-id=\"t1\">PVC Products &amp; Boxes</span></a>\n<a class=\"category-card is-orange\" href=\"/interior-materials\"><img src=\"{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg\" alt=\"Interior Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m1\"><span data-wb-text-id=\"t2\">Interior Materials</span></a>\n<a class=\"category-card\" href=\"/plywood-boards\"><img src=\"{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg\" alt=\"Plywood &amp; Boards\" width=\"960\" height=\"720\" data-wb-media-key=\"m2\"><span data-wb-text-id=\"t3\">Plywood &amp; Boards</span></a>\n<a class=\"category-card is-yellow\" href=\"/laminates-panels\"><img src=\"{{CMD_ASSETS}}/images/products/laminates-1.jpg\" alt=\"Laminates &amp; Decorative Panels\" width=\"960\" height=\"720\" data-wb-media-key=\"m3\"><span data-wb-text-id=\"t4\">Laminates &amp; Decorative Panels</span></a>\n<a class=\"category-card\" href=\"/hardware-fittings\"><img src=\"{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg\" alt=\"Hardware &amp; Fittings\" width=\"960\" height=\"720\" data-wb-media-key=\"m4\"><span data-wb-text-id=\"t5\">Hardware &amp; Fittings</span></a>\n<a class=\"category-card is-yellow\" href=\"/construction-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg\" alt=\"Construction Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m5\"><span data-wb-text-id=\"t6\">Construction Accessories</span></a>\n<a class=\"category-card\" href=\"/adhesives-sealants\"><img src=\"{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg\" alt=\"Adhesives &amp; Sealants\" width=\"960\" height=\"720\" data-wb-media-key=\"m6\"><span data-wb-text-id=\"t7\">Adhesives &amp; Sealants</span></a>\n<a class=\"category-card is-orange\" href=\"/ceiling-partition\"><img src=\"{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg\" alt=\"Ceiling &amp; Partition Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m7\"><span data-wb-text-id=\"t8\">Ceiling &amp; Partition Materials</span></a>\n<a class=\"category-card\" href=\"/electrical-accessories\"><img src=\"{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg\" alt=\"Electrical Accessories\" width=\"960\" height=\"720\" data-wb-media-key=\"m8\"><span data-wb-text-id=\"t9\">Electrical Accessories</span></a>\n<a class=\"category-card is-yellow\" href=\"/other-materials\"><img src=\"{{CMD_ASSETS}}/images/products/cement-bags-1.jpg\" alt=\"Other Building Materials\" width=\"960\" height=\"720\" data-wb-media-key=\"m9\"><span data-wb-text-id=\"t10\">Other Building Materials</span></a>\n</div>\n  </div>\n</section></main>",
     "css": ".wb-site .wbi-3275a108b9be{--navy: #10295a;--navy-deep: #0a1b3d;--orange: #f26b1d;--orange-hover: #ff8138;--orange-text: #b54708;--yellow: #f9b91c;--ink: #16213a;--muted: #56607a;--line: #d8dde6;--field: #98a2b5;--light: #f0f2f5;--white: #ffffff;--radius: 4px;--font: \"Archivo\", \"Helvetica Neue\", Arial, sans-serif;--wrap: 1280px}\n.wb-site .wbi-3275a108b9be *{box-sizing: border-box; min-width: 0;}\n.wb-site .wbi-3275a108b9be{background: var(--white);color: var(--ink);font: 16px/1.55 var(--font)}\n.wb-site .wbi-3275a108b9be h2{margin: 0; color: var(--navy); font-stretch: 112%; font-weight: 750; line-height: 1.1; letter-spacing: -.012em; text-wrap: balance;}\n.wb-site .wbi-3275a108b9be h2{font-size: clamp(26px, 3cqw, 38px);}\n.wb-site .wbi-3275a108b9be a{color: inherit;}\n.wb-site .wbi-3275a108b9be img{display: block; max-width: 100%; height: auto;}\n.wb-site .wbi-3275a108b9be :focus-visible{outline: 3px solid var(--orange); outline-offset: 2px;}\n.wb-site .wbi-3275a108b9be .wrap{width: min(var(--wrap), 100% - 2 * clamp(16px, 3cqw, 32px)); margin-inline: auto;}\n.wb-site .wbi-3275a108b9be .section{padding-block: clamp(46px, 6cqw, 84px);}\n.wb-site .wbi-3275a108b9be .section-head{display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 14px 32px; margin-bottom: clamp(22px, 2.6cqw, 34px);}\n.wb-site .wbi-3275a108b9be .category-grid{display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px;}\n.wb-site .wbi-3275a108b9be .category-card{display: flex; flex-direction: column; overflow: hidden; border-radius: var(--radius); text-decoration: none; background: var(--navy); color: #fff;}\n.wb-site .wbi-3275a108b9be .category-card img{width: 100%; aspect-ratio: 1; object-fit: cover; transition: transform .35s;}\n.wb-site .wbi-3275a108b9be .category-card:hover img{transform: scale(1.05);}\n.wb-site .wbi-3275a108b9be .category-card span{position: relative; flex: 1; display: flex; align-items: center; min-height: 72px; padding: 13px 15px; background: inherit; font-size: 17px; font-weight: 700; line-height: 1.25;}\n.wb-site .wbi-3275a108b9be .category-card.is-orange{background: var(--orange); color: var(--navy-deep);}\n.wb-site .wbi-3275a108b9be .category-card.is-yellow{background: var(--yellow); color: var(--navy-deep);}\n.wb-site .wbi-3275a108b9be .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(3, minmax(0, 1fr));}\n@container wb-site (max-width: 1080px){.wb-site .wbi-3275a108b9be .category-grid{grid-template-columns: repeat(4, minmax(0, 1fr));}\n.wb-site .wbi-3275a108b9be .catalogue .product-grid:not(.is-list){grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 760px){.wb-site .wbi-3275a108b9be .category-grid{grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a108b9be .category-card span{font-size: 15px; padding: 11px 12px; min-height: 64px;}\n.wb-site .wbi-3275a108b9be .catalogue .product-grid:not(.is-list){grid-template-columns: 1fr 1fr; gap: 10px;}\n.wb-site .wbi-3275a108b9be .product-grid:not(.is-list) .product-body p{display: none;}}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-3275a108b9be *, .wb-site .wbi-3275a108b9be *::before, .wb-site .wbi-3275a108b9be *::after{animation: none !important; transition: none !important;}}\n.wb-site .wbi-3275a108b9be{color-scheme:light;--font:\"Archivo Variable\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif}",
     "scope": "wbi-3275a108b9be",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Other categories"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "PVC Products & Boxes"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Interior Materials"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Plywood & Boards"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Laminates & Decorative Panels"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Hardware & Fittings"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Construction Accessories"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Adhesives & Sealants"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Ceiling & Partition Materials"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Electrical Accessories"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Other Building Materials"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/pvc-boxes-1.jpg",
       "alt": "PVC Products & Boxes"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/tiles-slabs-1.jpg",
       "alt": "Interior Materials"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/mdf-boards-1.jpg",
       "alt": "Plywood & Boards"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/laminates-1.jpg",
       "alt": "Laminates & Decorative Panels"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cabinet-hardware-2.jpg",
       "alt": "Hardware & Fittings"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/spacers-binding-wire-2.jpg",
       "alt": "Construction Accessories"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/sealants-adhesives-1.jpg",
       "alt": "Adhesives & Sealants"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/gypsum-channels-1.jpg",
       "alt": "Ceiling & Partition Materials"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/switches-sockets-1.jpg",
       "alt": "Electrical Accessories"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{CMD_ASSETS}}/images/products/cement-bags-1.jpg",
       "alt": "Other Building Materials"
      }
     ]
    }
   }
  ]
 }
};

export const DEPOT_DESIGN = JSON.parse(JSON.stringify(DESIGN).replaceAll("{{CMD_ASSETS}}", ASSETS)) as { header: TemplateHeader; footer: TemplateFooter; blocks: Blocks };
