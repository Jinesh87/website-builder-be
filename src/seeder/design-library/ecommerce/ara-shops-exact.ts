import { env } from "../../../config/env.js";
import type { ThemeSettings } from "../../../modules/websites/types/site-content.types.js";
import type {
  TemplateFooter,
  TemplateHeader,
  TemplatePage,
  TemplateSection,
} from "../../../modules/websites/types/template.types.js";
import type { ThemeSeed } from "../themes.js";
import type { WebsiteTemplateSeed } from "../templates.js";
import { ARA_SHARED_PAGES } from "./ara-shops.js";
import { ARA_FRESH_PREVIEW_PRODUCTS } from "./preview-products.js";

/**
 * "ARA Shops": the client's own design (header, delivery banner, category tiles, footer with mobile tab bar kept
 * as imported HTML, wired to the shop by the live-page shop hooks) on top of the real shop: live product rows in
 * ARA's card style, product page, cart, checkout and shopper account. Category tiles link to /shop?cat=<category name>, so
 * the shop's categories should be named Chicken, Mutton, Beef, Breakfast, Meals and Biryani.
 * Photos are served by the frontend from /template-assets/ara-shops (website-builder-fe public folder).
 */
export const ARA_SHOPS_EXACT_THEME: ThemeSeed = {
  name: "ARA Fresh Market",
  settings: {
    "fonts": {
      "body": "plus-jakarta-sans",
      "heading": "plus-jakarta-sans"
    },
    "colors": {
      "text": "#1c1c1a",
      "muted": "#5f5a50",
      "primary": "#1f4d3a",
      "surface": "#e3ede6",
      "secondary": "#eae2d3",
      "background": "#fbf7ef"
    },
    "radius": "lg",
    "cardStyle": "border",
    "buttonStyle": "filled",
    "containerWidth": 1200,
    "sectionSpacing": "normal"
  } as ThemeSettings,
};

const ASSETS = `${env.FRONTEND_URL}/template-assets/ara-shops`;

/** Imported design blocks; {{ARA_ASSETS}} marks where each photo lives. */
const DESIGN = {
  "header": {
    "logo": {
      "alt": "ARA Shops",
      "url": "{{ARA_ASSETS}}/ara-logo.png"
    },
    "design": "logo-left",
    "hidden": false,
    "sticky": true,
    "imported": {
      "css": "@import url(\"https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap\");\n.wb-site .wbi-a735d833cbc2{--bg:#FBF7EF;--card:#FFFFFF;--line:#EAE2D3;--line-2:#D9CFBD;--ink:#1C1C1A;--ink-2:#3F3B34;--muted:#5F5A50;--off:#6E685D;--green:#1F4D3A;--green-2:#2C6550;--green-soft:#E3EDE6;--green-ink:#CFE3D6;--chip:#F1ECE2;--veg:#2E7D32;--nonveg:#8B2E1A;--radius:16px;--wrap:1240px}\n.wb-site .wbi-a735d833cbc2 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-a735d833cbc2{-webkit-text-size-adjust:100%}\n.wb-site .wbi-a735d833cbc2{background:var(--bg);color:var(--ink);font:15px/1.5 'Plus Jakarta Sans',system-ui,sans-serif}\n.wb-site .wbi-a735d833cbc2 a{color:var(--green);text-decoration:none}\n.wb-site .wbi-a735d833cbc2 a:hover{color:#163a2b}\n.wb-site .wbi-a735d833cbc2 img{display:block;max-width:100%}\n.wb-site .wbi-a735d833cbc2 button{font:inherit;color:inherit}\n.wb-site .wbi-a735d833cbc2 :focus-visible{outline:3px solid #8FB8A0;outline-offset:2px;border-radius:6px}\n.wb-site .wbi-a735d833cbc2 .wrap{max-width:var(--wrap);margin:0 auto;padding-inline:16px}\n.wb-site .wbi-a735d833cbc2 .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.wb-site .wbi-a735d833cbc2 .site-header{background:var(--card);border-bottom:1px solid var(--line);z-index:20}\n@container wb-site (min-width:960px){.wb-site .wbi-a735d833cbc2 .site-header{position:sticky;top:0}}\n.wb-site .wbi-a735d833cbc2 .hdr{display:grid;grid-template-columns:1fr auto;grid-template-areas:\"loc cart\" \"logo logo\" \"search search\";gap:10px 12px;padding-top:12px;padding-bottom:12px;align-items:center}\n.wb-site .wbi-a735d833cbc2 .logo{grid-area:logo;display:flex;align-items:center;min-height:40px}\n.wb-site .wbi-a735d833cbc2 .logo img{height:30px;width:auto}\n.wb-site .wbi-a735d833cbc2 .loc{grid-area:loc;all:unset;cursor:pointer;display:flex;flex-direction:column;min-height:44px;justify-content:center}\n.wb-site .wbi-a735d833cbc2 .loc small{font-size:12px;color:var(--muted)}\n.wb-site .wbi-a735d833cbc2 .loc strong{font-size:15px;display:flex;align-items:center;gap:6px}\n.wb-site .wbi-a735d833cbc2 .search{grid-area:search;display:flex;align-items:center;gap:10px;height:48px;padding:0 14px;background:var(--bg);border:1px solid var(--line);border-radius:12px}\n.wb-site .wbi-a735d833cbc2 .search input{all:unset;flex:1;font-size:16px}\n.wb-site .wbi-a735d833cbc2 .search input::placeholder{color:var(--off)}\n.wb-site .wbi-a735d833cbc2 .account{display:none}\n.wb-site .wbi-a735d833cbc2 .cart-btn{grid-area:cart;position:relative;display:flex;align-items:center;justify-content:center;gap:10px;height:44px;min-width:44px;border-radius:22px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-weight:700;font-size:14px}\n.wb-site .wbi-a735d833cbc2 .cart-btn .label{display:none}\n.wb-site .wbi-a735d833cbc2 .badge{position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;border-radius:9px;background:var(--green);color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;padding:0 4px}\n.wb-site .wbi-a735d833cbc2 .dept-nav{display:flex;gap:8px 20px;overflow-x:auto;padding-bottom:12px;font-size:14px;font-weight:600;scrollbar-width:none;white-space:nowrap}\n.wb-site .wbi-a735d833cbc2 .dept-nav::-webkit-scrollbar{display:none}\n.wb-site .wbi-a735d833cbc2 .dept-nav>*{flex:none}\n.wb-site .wbi-a735d833cbc2 .dept-nav .grp{color:var(--muted);font-weight:500;margin-right:-10px}\n.wb-site .wbi-a735d833cbc2 .dept-nav .grp:not(:first-child){margin-left:12px}\n@container wb-site (min-width:600px){.wb-site .wbi-a735d833cbc2 .wrap{padding-inline:24px}}\n@container wb-site (min-width:960px){.wb-site .wbi-a735d833cbc2 .wrap{padding-inline:32px}\n.wb-site .wbi-a735d833cbc2 .hdr{grid-template-columns:auto auto 1fr auto auto;grid-template-areas:\"logo loc search account cart\";gap:16px 28px;padding-top:14px;padding-bottom:14px}\n.wb-site .wbi-a735d833cbc2 .logo img{height:38px}\n.wb-site .wbi-a735d833cbc2 .loc strong{font-size:14px}\n.wb-site .wbi-a735d833cbc2 .account{grid-area:account;display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;color:var(--ink);min-height:44px}\n.wb-site .wbi-a735d833cbc2 .cart-btn{background:var(--green);border-color:var(--green);color:#fff;border-radius:12px;height:48px;padding:0 18px}\n.wb-site .wbi-a735d833cbc2 .cart-btn .label{display:inline}\n.wb-site .wbi-a735d833cbc2 .cart-btn .badge{display:none}\n.wb-site .wbi-a735d833cbc2 .cart-btn:hover{background:var(--green-2);border-color:var(--green-2);color:#fff}\n.wb-site .wbi-a735d833cbc2 .cart-btn svg{stroke:#fff}}",
      "html": "<header class=\"site-header\">\n  <div class=\"wrap hdr\">\n    <a class=\"logo\" href=\"/\"><img src=\"{{ARA_ASSETS}}/ara-logo.png\" alt=\"ARA Shops\" data-wb-media-key=\"m0\"></a>\n    <button class=\"loc\" type=\"button\" data-wb-location-picker=\"\">\n      <small data-wb-text-id=\"t0\">Deliver to</small>\n      <strong data-wb-text-id=\"t1\" data-wb-location-label=\"\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#1F4D3A\" stroke-width=\"2.2\" aria-hidden=\"true\"><path d=\"M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z\"></path><circle cx=\"12\" cy=\"10\" r=\"2.5\"></circle></svg>Indiranagar, Bengaluru<svg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"></path></svg></strong>\n    </button>\n    <form class=\"search\" role=\"search\" data-wb-shop-search=\"\">\n      <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#5F5A50\" stroke-width=\"2.2\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-3.5-3.5\"></path></svg>\n      <label class=\"sr\" for=\"q\" data-wb-text-id=\"t2\">Search</label>\n      <input id=\"q\" type=\"search\" placeholder=\"Search chicken, mutton, biryani…\" name=\"q\">\n    </form>\n    <a class=\"account\" href=\"/account\" data-wb-text-id=\"t3\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"></circle><path d=\"M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6\"></path></svg>Account</a>\n    <a class=\"cart-btn\" href=\"/account?panel=cart\" aria-label=\"Cart\" data-wb-cart-summary=\"\">\n      <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#1C1C1A\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M5 7h14l-1.5 12h-11z\"></path><path d=\"M9 7a3 3 0 0 1 6 0\"></path></svg>\n      <span class=\"label\" data-wb-text-id=\"t4\" data-wb-cart-summary-label=\"\">Cart</span><span class=\"badge\" data-wb-text-id=\"t5\" data-wb-cart-summary-count=\"\" style=\"display:none\">0</span>\n    </a>\n  </div>\n  <nav class=\"wrap dept-nav\" aria-label=\"Departments\" data-wb-category-menu=\"\">\n    <span class=\"grp\" data-wb-text-id=\"t6\">Fresh meat:</span><a href=\"/shop?cat=Chicken\" data-wb-text-id=\"t7\">Chicken</a><a href=\"/shop?cat=Mutton\" data-wb-text-id=\"t8\">Mutton</a><a href=\"/shop?cat=Beef\" data-wb-text-id=\"t9\">Beef</a>\n    <span class=\"grp\" data-wb-text-id=\"t10\">Ready to eat:</span><a href=\"/shop?cat=Breakfast\" data-wb-text-id=\"t11\">Breakfast</a><a href=\"/shop?cat=Meals\" data-wb-text-id=\"t12\">Meals</a><a href=\"/shop?cat=Biryani\" data-wb-text-id=\"t13\">Biryani</a>\n  </nav>\n</header>",
      "scope": "wbi-a735d833cbc2",
      "texts": [
        {
          "id": "t0",
          "label": "Small text",
          "value": "Deliver to"
        },
        {
          "id": "t1",
          "label": "Bold text",
          "value": "Indiranagar, Bengaluru"
        },
        {
          "id": "t2",
          "label": "Label",
          "value": "Search"
        },
        {
          "id": "t3",
          "label": "Link",
          "value": "Account"
        },
        {
          "id": "t4",
          "label": "Text",
          "value": "Cart"
        },
        {
          "id": "t5",
          "label": "Text",
          "value": "0"
        },
        {
          "id": "t6",
          "label": "Text",
          "value": "Fresh meat:"
        },
        {
          "id": "t7",
          "label": "Link",
          "value": "Chicken"
        },
        {
          "id": "t8",
          "label": "Link",
          "value": "Mutton"
        },
        {
          "id": "t9",
          "label": "Link",
          "value": "Beef"
        },
        {
          "id": "t10",
          "label": "Text",
          "value": "Ready to eat:"
        },
        {
          "id": "t11",
          "label": "Link",
          "value": "Breakfast"
        },
        {
          "id": "t12",
          "label": "Link",
          "value": "Meals"
        },
        {
          "id": "t13",
          "label": "Link",
          "value": "Biryani"
        }
      ],
      "title": "Site header",
      "mediaSlots": [
        {
          "alt": "ARA Shops",
          "key": "m0",
          "url": "{{ARA_ASSETS}}/ara-logo.png",
          "kind": "image"
        }
      ]
    }
  },
  "banner": {
    "data": {
      "css": "@import url(\"https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap\");\n.wb-site .wbi-a735d85bd547{--bg:#FBF7EF;--card:#FFFFFF;--line:#EAE2D3;--line-2:#D9CFBD;--ink:#1C1C1A;--ink-2:#3F3B34;--muted:#5F5A50;--off:#6E685D;--green:#1F4D3A;--green-2:#2C6550;--green-soft:#E3EDE6;--green-ink:#CFE3D6;--chip:#F1ECE2;--veg:#2E7D32;--nonveg:#8B2E1A;--radius:16px;--wrap:1240px}\n.wb-site .wbi-a735d85bd547 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-a735d85bd547{-webkit-text-size-adjust:100%}\n.wb-site .wbi-a735d85bd547{background:var(--bg);color:var(--ink);font:15px/1.5 'Plus Jakarta Sans',system-ui,sans-serif}\n.wb-site .wbi-a735d85bd547 h1{margin:0;line-height:1.2}\n.wb-site .wbi-a735d85bd547 :focus-visible{outline:3px solid #8FB8A0;outline-offset:2px;border-radius:6px}\n.wb-site .wbi-a735d85bd547 .wrap{max-width:var(--wrap);margin:0 auto;padding-inline:16px}\n.wb-site .wbi-a735d85bd547 main{padding-top:20px;padding-bottom:40px;display:flex;flex-direction:column;gap:28px}\n.wb-site .wbi-a735d85bd547 .hero{background:var(--green);color:#fff;border-radius:20px;padding:20px;display:flex;flex-direction:column;gap:16px}\n.wb-site .wbi-a735d85bd547 .hero .eyebrow{font-size:12px;font-weight:600;color:var(--green-ink)}\n.wb-site .wbi-a735d85bd547 .hero h1{font-size:28px;font-weight:700;line-height:1.1}\n.wb-site .wbi-a735d85bd547 .hero p{margin:0;color:var(--green-soft);font-size:14px;max-width:460px}\n.wb-site .wbi-a735d85bd547 .slots-mini{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n.wb-site .wbi-a735d85bd547 .slots-mini div{background:var(--green-2);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:2px}\n.wb-site .wbi-a735d85bd547 .slots-mini b{font-size:16px}\n.wb-site .wbi-a735d85bd547 .slots-mini span{font-size:12px;color:var(--green-soft)}\n.wb-site .wbi-a735d85bd547 .slots-mini .past b, .wb-site .wbi-a735d85bd547 .slots-mini .past span{color:#BFD6C7}\n.wb-site .wbi-a735d85bd547 .slots-mini .past b{text-decoration:line-through}\n.wb-site .wbi-a735d85bd547 .slots-mini .next{background:var(--bg);color:var(--green)}\n.wb-site .wbi-a735d85bd547 .slots-mini .next span{color:var(--green);font-weight:600}\n@container wb-site (min-width:600px){.wb-site .wbi-a735d85bd547 .wrap{padding-inline:24px}\n.wb-site .wbi-a735d85bd547 .hero{padding:28px}\n.wb-site .wbi-a735d85bd547 .hero h1{font-size:36px}}\n@container wb-site (min-width:960px){.wb-site .wbi-a735d85bd547 .wrap{padding-inline:32px}\n.wb-site .wbi-a735d85bd547 main{padding-top:28px;padding-bottom:56px;gap:40px}\n.wb-site .wbi-a735d85bd547 .hero{flex-direction:row;align-items:center;gap:32px;padding:36px 40px;border-radius:24px}\n.wb-site .wbi-a735d85bd547 .hero>div:first-child{flex:1}\n.wb-site .wbi-a735d85bd547 .hero h1{font-size:44px}\n.wb-site .wbi-a735d85bd547 .hero p{font-size:16px}\n.wb-site .wbi-a735d85bd547 .slots-mini{flex:1;gap:12px}\n.wb-site .wbi-a735d85bd547 .slots-mini div{padding:18px;border-radius:16px}\n.wb-site .wbi-a735d85bd547 .slots-mini b{font-size:22px}\n.wb-site .wbi-a735d85bd547 .slots-mini span{font-size:13px}}",
      "html": "<div data-wb-import-spacing=\"\" style=\"padding-top:28px;padding-bottom:0px\"><main class=\"wrap\" style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"hero\" aria-labelledby=\"next\" data-wb-delivery-banner=\"\">\n    <div>\n      <span class=\"eyebrow\" data-wb-text-id=\"t0\">NEXT DELIVERY</span>\n      <h1 id=\"next\" data-wb-text-id=\"t1\" data-wb-delivery-next=\"\">Today, 1:00 PM</h1>\n      <p data-wb-text-id=\"t2\" data-wb-delivery-note=\"\">Fresh meat and hot food in one cart, one delivery. We deliver three times a day.</p>\n    </div>\n    <div class=\"slots-mini\" data-wb-delivery-slots=\"\">\n      <div class=\"past\"><b data-wb-text-id=\"t3\">8:00 AM</b><span data-wb-text-id=\"t4\">Unavailable</span></div>\n      <div class=\"next\"><b data-wb-text-id=\"t5\">1:00 PM</b><span data-wb-text-id=\"t6\">Next available</span></div>\n      <div><b data-wb-text-id=\"t7\">7:00 PM</b><span data-wb-text-id=\"t8\">Available</span></div>\n    </div>\n  </section></main></div>",
      "scope": "wbi-a735d85bd547",
      "texts": [
        {
          "id": "t0",
          "label": "Text",
          "value": "NEXT DELIVERY"
        },
        {
          "id": "t1",
          "label": "Heading",
          "value": "Today, 1:00 PM"
        },
        {
          "id": "t2",
          "label": "Paragraph",
          "value": "Fresh meat and hot food in one cart, one delivery. We deliver three times a day."
        },
        {
          "id": "t3",
          "label": "Bold text",
          "value": "8:00 AM"
        },
        {
          "id": "t4",
          "label": "Text",
          "value": "Unavailable"
        },
        {
          "id": "t5",
          "label": "Bold text",
          "value": "1:00 PM"
        },
        {
          "id": "t6",
          "label": "Text",
          "value": "Next available"
        },
        {
          "id": "t7",
          "label": "Bold text",
          "value": "7:00 PM"
        },
        {
          "id": "t8",
          "label": "Text",
          "value": "Available"
        }
      ],
      "title": "Today, 1:00 PM",
      "mediaSlots": []
    },
    "type": "imported_html",
    "hidden": false,
    "settings": {
      "background": "default",
      "hideOnMobile": false
    }
  },
  "tiles": {
    "data": {
      "css": "@import url(\"https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap\");\n.wb-site .wbi-a735d80459aa{--bg:#FBF7EF;--card:#FFFFFF;--line:#EAE2D3;--line-2:#D9CFBD;--ink:#1C1C1A;--ink-2:#3F3B34;--muted:#5F5A50;--off:#6E685D;--green:#1F4D3A;--green-2:#2C6550;--green-soft:#E3EDE6;--green-ink:#CFE3D6;--chip:#F1ECE2;--veg:#2E7D32;--nonveg:#8B2E1A;--radius:16px;--wrap:1240px}\n.wb-site .wbi-a735d80459aa *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-a735d80459aa{-webkit-text-size-adjust:100%}\n.wb-site .wbi-a735d80459aa{background:var(--bg);color:var(--ink);font:15px/1.5 'Plus Jakarta Sans',system-ui,sans-serif}\n.wb-site .wbi-a735d80459aa a{color:var(--green);text-decoration:none}\n.wb-site .wbi-a735d80459aa a:hover{color:#163a2b}\n.wb-site .wbi-a735d80459aa img{display:block;max-width:100%}\n.wb-site .wbi-a735d80459aa h2{margin:0;line-height:1.2}\n.wb-site .wbi-a735d80459aa :focus-visible{outline:3px solid #8FB8A0;outline-offset:2px;border-radius:6px}\n.wb-site .wbi-a735d80459aa .wrap{max-width:var(--wrap);margin:0 auto;padding-inline:16px}\n.wb-site .wbi-a735d80459aa .nowrap{white-space:nowrap}\n.wb-site .wbi-a735d80459aa main{padding-top:20px;padding-bottom:40px;display:flex;flex-direction:column;gap:28px}\n.wb-site .wbi-a735d80459aa .sec{display:flex;flex-direction:column;gap:12px}\n.wb-site .wbi-a735d80459aa .sec-h{display:flex;align-items:baseline;justify-content:space-between;gap:12px}\n.wb-site .wbi-a735d80459aa .sec-h h2{font-size:19px;font-weight:700}\n.wb-site .wbi-a735d80459aa .sec-h a{font-size:14px;font-weight:600}\n.wb-site .wbi-a735d80459aa .cat-groups{display:grid;gap:24px}\n.wb-site .wbi-a735d80459aa .tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}\n.wb-site .wbi-a735d80459aa .tile{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:8px 8px 12px;display:flex;flex-direction:column;gap:4px;color:var(--ink)}\n.wb-site .wbi-a735d80459aa .tile img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;margin-bottom:4px}\n.wb-site .wbi-a735d80459aa .tile b{font-size:14px;padding-left:2px}\n.wb-site .wbi-a735d80459aa .tile small{font-size:11px;font-weight:600;color:var(--green);padding-left:2px}\n@container wb-site (min-width:600px){.wb-site .wbi-a735d80459aa .wrap{padding-inline:24px}\n.wb-site .wbi-a735d80459aa .cat-groups{grid-template-columns:1fr 1fr}}\n@container wb-site (min-width:960px){.wb-site .wbi-a735d80459aa .wrap{padding-inline:32px}\n.wb-site .wbi-a735d80459aa main{padding-top:28px;padding-bottom:56px;gap:40px}\n.wb-site .wbi-a735d80459aa .cat-groups{gap:32px}\n.wb-site .wbi-a735d80459aa .tiles{gap:14px}\n.wb-site .wbi-a735d80459aa .tile b{font-size:16px}\n.wb-site .wbi-a735d80459aa .tile small{font-size:12px}}\n@media (prefers-reduced-motion:no-preference){.wb-site .wbi-a735d80459aa .tile{transition:transform .15s ease,box-shadow .15s ease}\n.wb-site .wbi-a735d80459aa .tile:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(60,45,25,.08)}}",
      "html": "<div data-wb-import-spacing=\"\" style=\"padding-top:40px;padding-bottom:0px\"><main class=\"wrap\" style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"cat-groups\" data-wb-category-groups=\"\">\n    <section class=\"sec\">\n      <div class=\"sec-h\"><h2 data-wb-text-id=\"t0\">Fresh meat</h2><a href=\"/shop\" data-wb-text-id=\"t1\">See all</a></div>\n      <div class=\"tiles\">\n        <a class=\"tile\" href=\"/shop?cat=Chicken\"><img src=\"{{ARA_ASSETS}}/chicken-curry.png\" alt=\"\" data-wb-media-key=\"m0\"><b data-wb-text-id=\"t2\">Chicken</b></a>\n        <a class=\"tile\" href=\"/shop?cat=Mutton\"><img src=\"{{ARA_ASSETS}}/mutton-curry.png\" alt=\"\" data-wb-media-key=\"m1\"><b data-wb-text-id=\"t3\">Mutton</b></a>\n        <a class=\"tile\" href=\"/shop?cat=Beef\"><img src=\"{{ARA_ASSETS}}/beef-steak.png\" alt=\"\" data-wb-media-key=\"m2\"><b data-wb-text-id=\"t4\">Beef</b></a>\n      </div>\n    </section>\n    <section class=\"sec\">\n      <div class=\"sec-h\"><h2 data-wb-text-id=\"t5\">Ready to eat</h2><a href=\"/shop\" data-wb-text-id=\"t6\">See all</a></div>\n      <div class=\"tiles\">\n        <a class=\"tile\" href=\"/shop?cat=Breakfast\"><img src=\"{{ARA_ASSETS}}/idli-vada.png\" alt=\"\" data-wb-media-key=\"m3\"><b data-wb-text-id=\"t7\">Breakfast</b><small data-wb-text-id=\"t8\">8:00 AM</small></a>\n        <a class=\"tile\" href=\"/shop?cat=Meals\"><img src=\"{{ARA_ASSETS}}/veg-meals.png\" alt=\"\" data-wb-media-key=\"m4\"><b data-wb-text-id=\"t9\">Meals</b><small data-wb-text-id=\"t10\">1:00 PM</small></a>\n        <a class=\"tile\" href=\"/shop?cat=Biryani\"><img src=\"{{ARA_ASSETS}}/chicken-biryani.png\" alt=\"\" data-wb-media-key=\"m5\"><b data-wb-text-id=\"t11\">Biryani</b><small class=\"nowrap\" data-wb-text-id=\"t12\">1 PM · 7 PM</small></a>\n      </div>\n    </section>\n  </div></main></div>",
      "scope": "wbi-a735d80459aa",
      "texts": [
        {
          "id": "t0",
          "label": "Heading",
          "value": "Fresh meat"
        },
        {
          "id": "t1",
          "label": "Link",
          "value": "See all"
        },
        {
          "id": "t2",
          "label": "Bold text",
          "value": "Chicken"
        },
        {
          "id": "t3",
          "label": "Bold text",
          "value": "Mutton"
        },
        {
          "id": "t4",
          "label": "Bold text",
          "value": "Beef"
        },
        {
          "id": "t5",
          "label": "Heading",
          "value": "Ready to eat"
        },
        {
          "id": "t6",
          "label": "Link",
          "value": "See all"
        },
        {
          "id": "t7",
          "label": "Bold text",
          "value": "Breakfast"
        },
        {
          "id": "t8",
          "label": "Small text",
          "value": "8:00 AM"
        },
        {
          "id": "t9",
          "label": "Bold text",
          "value": "Meals"
        },
        {
          "id": "t10",
          "label": "Small text",
          "value": "1:00 PM"
        },
        {
          "id": "t11",
          "label": "Bold text",
          "value": "Biryani"
        },
        {
          "id": "t12",
          "label": "Small text",
          "value": "1 PM · 7 PM"
        }
      ],
      "title": "Fresh meat",
      "mediaSlots": [
        {
          "key": "m0",
          "url": "{{ARA_ASSETS}}/chicken-curry.png",
          "kind": "image"
        },
        {
          "key": "m1",
          "url": "{{ARA_ASSETS}}/mutton-curry.png",
          "kind": "image"
        },
        {
          "key": "m2",
          "url": "{{ARA_ASSETS}}/beef-steak.png",
          "kind": "image"
        },
        {
          "key": "m3",
          "url": "{{ARA_ASSETS}}/idli-vada.png",
          "kind": "image"
        },
        {
          "key": "m4",
          "url": "{{ARA_ASSETS}}/veg-meals.png",
          "kind": "image"
        },
        {
          "key": "m5",
          "url": "{{ARA_ASSETS}}/chicken-biryani.png",
          "kind": "image"
        }
      ]
    },
    "type": "imported_html",
    "hidden": false,
    "settings": {
      "background": "default",
      "hideOnMobile": false
    }
  },
  "footer": {
    "design": "simple",
    "hidden": false,
    "social": [],
    "columns": [],
    "imported": {
      "css": "@import url(\"https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap\");\n.wb-site .wbi-a735d8dcf4ac{--bg:#FBF7EF;--card:#FFFFFF;--line:#EAE2D3;--line-2:#D9CFBD;--ink:#1C1C1A;--ink-2:#3F3B34;--muted:#5F5A50;--off:#6E685D;--green:#1F4D3A;--green-2:#2C6550;--green-soft:#E3EDE6;--green-ink:#CFE3D6;--chip:#F1ECE2;--veg:#2E7D32;--nonveg:#8B2E1A;--radius:16px;--wrap:1240px}\n.wb-site .wbi-a735d8dcf4ac *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-a735d8dcf4ac{-webkit-text-size-adjust:100%}\n.wb-site .wbi-a735d8dcf4ac{background:var(--bg);color:var(--ink);font:15px/1.5 'Plus Jakarta Sans',system-ui,sans-serif}\n.wb-site .wbi-a735d8dcf4ac a{color:var(--green);text-decoration:none}\n.wb-site .wbi-a735d8dcf4ac a:hover{color:#163a2b}\n.wb-site .wbi-a735d8dcf4ac img{display:block;max-width:100%}\n.wb-site .wbi-a735d8dcf4ac :focus-visible{outline:3px solid #8FB8A0;outline-offset:2px;border-radius:6px}\n.wb-site .wbi-a735d8dcf4ac .wrap{max-width:var(--wrap);margin:0 auto;padding-inline:16px}\n.wb-site .wbi-a735d8dcf4ac .tabbar{position:fixed;left:0;right:0;bottom:0;z-index:30;display:flex;justify-content:space-around;background:var(--card);border-top:1px solid var(--line);padding:8px 4px calc(10px + env(safe-area-inset-bottom))}\n.wb-site .wbi-a735d8dcf4ac .tabbar a{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:64px;min-height:44px;font-size:11px;font-weight:500;color:var(--muted)}\n.wb-site .wbi-a735d8dcf4ac .tabbar a[aria-current]{color:var(--green);font-weight:700}\n.wb-site .wbi-a735d8dcf4ac .site-footer{border-top:1px solid var(--line);background:var(--card)}\n.wb-site .wbi-a735d8dcf4ac .site-footer .wrap{padding-top:20px;padding-bottom:20px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 28px;font-size:13px;color:var(--muted)}\n.wb-site .wbi-a735d8dcf4ac .site-footer img{height:24px;width:auto}\n.wb-site .wbi-a735d8dcf4ac .site-footer a{color:var(--muted)}\n@container wb-site (min-width:600px){.wb-site .wbi-a735d8dcf4ac .wrap{padding-inline:24px}}\n@container wb-site (min-width:960px){.wb-site .wbi-a735d8dcf4ac .wrap{padding-inline:32px}\n.wb-site .wbi-a735d8dcf4ac .tabbar{display:none}}",
      "html": "<footer class=\"site-footer\">\n  <div class=\"wrap\">\n    <img src=\"{{ARA_ASSETS}}/ara-logo.png\" alt=\"ARA Shops\" data-wb-media-key=\"m0\">\n    <span data-wb-text-id=\"t0\">Deliveries at 8:00 AM, 1:00 PM and 7:00 PM</span>\n    <a href=\"/contact\" data-wb-text-id=\"t1\">Help</a><a href=\"/terms-of-service\" data-wb-text-id=\"t2\">Terms</a><a href=\"/privacy-policy\" data-wb-text-id=\"t3\">Privacy</a>\n  </div>\n</footer>\n<nav class=\"tabbar\" aria-label=\"Main\">\n  <a href=\"/\" aria-current=\"page\" data-wb-text-id=\"t4\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M3 11 12 4l9 7v9h-6v-6H9v6H3z\"></path></svg>Home</a>\n  <a href=\"/shop\" data-wb-text-id=\"t5\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect></svg>Categories</a>\n  <a href=\"/account\" data-wb-text-id=\"t6\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M6 3h12v18l-3-2-3 2-3-2-3 2z\"></path><path d=\"M9 8h6M9 12h6\"></path></svg>Orders</a>\n  <a href=\"/account\" data-wb-text-id=\"t7\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"></circle><path d=\"M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6\"></path></svg>Account</a>\n</nav>",
      "scope": "wbi-a735d8dcf4ac",
      "texts": [
        {
          "id": "t0",
          "label": "Text",
          "value": "Deliveries at 8:00 AM, 1:00 PM and 7:00 PM"
        },
        {
          "id": "t1",
          "label": "Link",
          "value": "Help"
        },
        {
          "id": "t2",
          "label": "Link",
          "value": "Terms"
        },
        {
          "id": "t3",
          "label": "Link",
          "value": "Privacy"
        },
        {
          "id": "t4",
          "label": "Link",
          "value": "Home"
        },
        {
          "id": "t5",
          "label": "Link",
          "value": "Categories"
        },
        {
          "id": "t6",
          "label": "Link",
          "value": "Orders"
        },
        {
          "id": "t7",
          "label": "Link",
          "value": "Account"
        }
      ],
      "title": "Site footer",
      "mediaSlots": [
        {
          "alt": "ARA Shops",
          "key": "m0",
          "url": "{{ARA_ASSETS}}/ara-logo.png",
          "kind": "image"
        }
      ]
    }
  }
};

const design = JSON.parse(JSON.stringify(DESIGN).replaceAll("{{ARA_ASSETS}}", ASSETS)) as {
  header: TemplateHeader;
  banner: TemplateSection;
  tiles: TemplateSection;
  footer: TemplateFooter;
};

function section(type: TemplateSection["type"], data: Record<string, unknown>, settings: Record<string, unknown> = {}): TemplateSection {
  return { type, hidden: false, settings: { background: "default", hideOnMobile: false, ...settings }, data } as TemplateSection;
}

/** ARA's own header: search opens the shop, the cart button shows the live cart, the menu opens categories. */
const header = design.header;

/** A homepage product row in ARA's card style, limited to some categories. */
function productRow(title: string, categoryGroup: string, categories: string[], anchor: string): TemplateSection {
  return section(
    "products",
    {
      design: "featured-grid",
      cardStyle: "fresh",
      cardButton: "single",
      title,
      layout: "grid-4",
      limit: 4,
      categoryGroup,
      categories,
      viewAllLink: { label: "See all", href: "/shop" },
      detailBase: "/product",
      emptyMessage: "Fresh stock is on its way.",
    },
    { anchor, spacing: "compact" },
  );
}

const home: TemplatePage = {
  name: "Home",
  slug: "/",
  pageType: "HOME",
  showInNav: true,
  sections: [
    design.banner,
    design.tiles,
    productRow("Popular cuts", "Fresh meat", ["Chicken", "Mutton", "Beef"], "popular"),
    productRow("Hot from the kitchen", "Ready to eat", ["Breakfast", "Meals", "Biryani"], "kitchen"),
  ],
};

const shop: TemplatePage = {
  name: "Shop",
  slug: "/shop",
  pageType: "CUSTOM",
  showInNav: true,
  sections: [
    // ARA's aisle page: category groups down the side, a block per category with its delivery note.
    // "See all" on a home tile group opens /shop?group=<group>; a category link opens /shop?cat=<name>.
    section("products", {
      design: "aisle",
      cardStyle: "fresh",
      title: "Shop",
      noteSuffix: " delivery",
      layout: "grid-4",
      detailBase: "/product",
      emptyMessage: "Fresh stock is on its way.",
    }),
  ],
};

const product: TemplatePage = {
  name: "Product",
  slug: "/product",
  pageType: "CUSTOM",
  showInNav: false,
  sections: [
    section("product_detail", {
      design: "split",
      backHref: "/shop",
      backLabel: "All products",
      showStock: true,
      showDescription: true,
      showReturnPolicy: true,
      showCancellationPolicy: true,
    }),
  ],
};

/** Built-in "ARA Shops" fresh meat and ready-to-eat delivery shop in the client's own design. */
export const ARA_SHOPS_EXACT: WebsiteTemplateSeed = {
  key: "ara-shops-exact",
  name: "ARA Shops",
  category: "E-commerce",
  description:
    "ARA Shops fresh meat and ready-to-eat delivery shop in the client's own design: its header, live delivery-slot banner, category tiles and product cards, with a working cart, Cash on Delivery checkout and shopper account.",
  themeName: ARA_SHOPS_EXACT_THEME.name,
  header,
  footer: design.footer,
  // The account page (cart and checkout) uses the full-width "fresh" cart with a Bill details card.
  pages: [
    home,
    shop,
    product,
    ...ARA_SHARED_PAGES.map((page) =>
      page.slug === "/account"
        ? {
            ...page,
            sections: page.sections.map((item) =>
              item.type === "account" ? ({ ...item, data: { ...(item.data as object), cartStyle: "fresh" } } as TemplateSection) : item,
            ),
          }
        : page,
    ),
  ],
  // ARA delivers three times a day and takes cash on delivery.
  shopDefaults: {
    codEnabled: true,
    // Example areas for the "Deliver to" picker; the owner replaces them in Shop settings.
    deliveryAreas: [
      { name: "Indiranagar, Bengaluru", pincode: "560038" },
      { name: "Koramangala, Bengaluru", pincode: "560034" },
      { name: "HSR Layout, Bengaluru", pincode: "560102" },
    ],
    // The shelves the tiles, menu and product rows are built from; the owner edits them in Shop → Category.
    categories: [
      { name: "Chicken", group: "Fresh meat", sortOrder: 1 },
      { name: "Mutton", group: "Fresh meat", sortOrder: 2 },
      { name: "Beef", group: "Fresh meat", sortOrder: 3 },
      { name: "Breakfast", group: "Ready to eat", note: "8:00 AM", sortOrder: 10 },
      { name: "Meals", group: "Ready to eat", note: "1:00 PM", sortOrder: 11 },
      { name: "Biryani", group: "Ready to eat", note: "1 PM · 7 PM", sortOrder: 12 },
    ],
    deliverySlots: {
      enabled: true,
      daysAhead: 2,
      cutoffMinutes: 120,
      // Food sells from daily stock per slot (Inventory → Daily slot stock); it refills every day.
      dailyStock: true,
      slots: [
        { time: "08:00", enabled: true },
        { time: "13:00", enabled: true },
        { time: "19:00", enabled: true },
      ],
    },
  },
  // Same shelves as ARA Fresh: the meat and kitchen rows each show their own cards.
  previewProducts: ARA_FRESH_PREVIEW_PRODUCTS,
};
