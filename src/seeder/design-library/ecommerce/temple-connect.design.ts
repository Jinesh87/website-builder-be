/**
 * Temple Connect design blocks, made by the website builder's HTML import from the Temple Connect demo
 * (Downloads/Temple-Connect.zip). Generated data: change it in the editor and re-export rather than by hand.
 * The store, pooja list, donation form and cart of the demo are not here: the template uses the live shop for those.
 */
import { env } from "../../../config/env.js";
import type { TemplateFooter, TemplateHeader, TemplateSection } from "../../../modules/websites/types/template.types.js";

const ASSETS = `${env.FRONTEND_URL}/template-assets/temple-connect`;

type Blocks = Record<"home" | "about" | "poojas" | "shop" | "festivals" | "gallery" | "donate" | "contact", TemplateSection[]>;

/** Imported design blocks; {{TEMPLE_ASSETS}} marks where each picture lives (frontend public/template-assets/temple-connect). */
const DESIGN = {
 "header": {
  "design": "logo-left",
  "logo": {
   "url": "{{TEMPLE_ASSETS}}/logo.svg",
   "alt": "Temple logo"
  },
  "menu": [
   {
    "label": "Home",
    "href": "/"
   },
   {
    "label": "About",
    "href": "/about"
   },
   {
    "label": "Poojas & Seva",
    "href": "/poojas"
   },
   {
    "label": "Shop",
    "href": "/shop"
   },
   {
    "label": "Festivals",
    "href": "/festivals"
   },
   {
    "label": "Gallery",
    "href": "/gallery"
   },
   {
    "label": "Donate & CSR",
    "href": "/donate"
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
   "html": "<header class=\"nav\"><div class=\"top\"><div class=\"wrap\"><span data-wb-text-id=\"t0\">Darshan today: <b data-wb-schedule-darshan=\"\">5:00 am – 11:00 am · 5:00 pm – 8:00 pm</b></span><span class=\"ml\" data-wb-text-id=\"t2\">ശ്രീ ദുർഗ്ഗാദേവി ക്ഷേത്രം</span></div></div><div class=\"wrap\">\n <a class=\"brand\" href=\"/\" aria-label=\"Home\">\n  <img src=\"{{TEMPLE_ASSETS}}/logo.svg\" alt=\"Temple logo\" data-wb-media-key=\"m0\">\n  <span><b id=\"brandName\" data-wb-text-id=\"t3\">Kokkaranikavu Sri Durga Devi Temple</b><small data-wb-text-id=\"t4\">Temple Connect · Tradition meets technology</small></span>\n </a>\n <nav class=\"links\" aria-label=\"Main\" data-wb-nav=\"\" data-wb-nav-open-class=\"open\">\n  <a href=\"/\" data-wb-text-id=\"t5\">Home</a><a href=\"/about\" data-wb-text-id=\"t6\">About</a><a href=\"/poojas\" data-wb-text-id=\"t7\">Poojas &amp; Seva</a><a href=\"/shop\" data-wb-text-id=\"t8\">Shop</a><a href=\"/festivals\" data-wb-text-id=\"t9\">Festivals</a><a href=\"/gallery\" data-wb-text-id=\"t10\">Gallery</a><a href=\"/donate\" data-wb-text-id=\"t11\">Donate &amp; CSR</a><a href=\"/contact\" data-wb-text-id=\"t12\">Contact</a>\n </nav>\n <button class=\"menu\" aria-expanded=\"false\" type=\"button\" data-wb-nav-toggle=\"\" aria-label=\"Open menu\" data-wb-text-id=\"t13\">Menu</button>\n <a class=\"cartbtn\" href=\"/account?panel=cart\" aria-label=\"Cart\" data-wb-cart-summary=\"\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 4h2l2.4 11h11L21 7H6\"></path><circle cx=\"9\" cy=\"20\" r=\"1.5\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.5\"></circle></svg><span data-wb-cart-summary-count=\"\" data-wb-cart-summary-show-zero=\"\" data-wb-text-id=\"t14\">0</span></a>\n</div></header>",
   "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc3487ce22{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc3487ce22[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc3487ce22[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc3487ce22 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc3487ce22{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc3487ce22 a{color:var(--maroon)}\n.wb-site .wbi-75dc3487ce22 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc3487ce22 .ml{font-family:'Noto Serif Malayalam',serif}\n.wb-site .wbi-75dc3487ce22 a:focus-visible, .wb-site .wbi-75dc3487ce22 button:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc3487ce22 *, .wb-site .wbi-75dc3487ce22 *::before, .wb-site .wbi-75dc3487ce22 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc3487ce22 .brand img{height:40px;width:auto;max-width:180px;object-fit:contain;flex:none}\n.wb-site .wbi-75dc3487ce22 .top{background:var(--mbg);color:var(--ivory);font-size:14px;padding:6px max(5cqw,16px)}\n.wb-site .wbi-75dc3487ce22 .top .wrap{display:flex;flex-wrap:wrap;gap:4px 20px;justify-content:space-between}\n.wb-site .wbi-75dc3487ce22 header.nav{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 94%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}\n.wb-site .wbi-75dc3487ce22 .nav .wrap{display:flex;align-items:center;gap:16px;padding:10px max(5cqw,16px);max-width:none}\n.wb-site .wbi-75dc3487ce22 .brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--ink);margin-right:auto}\n.wb-site .wbi-75dc3487ce22 .brand b{font:400 19px/1.1 Marcellus,serif;color:var(--maroon);display:block}\n.wb-site .wbi-75dc3487ce22 .brand small{font-size:12.5px;color:var(--muted)}\n.wb-site .wbi-75dc3487ce22 .links{display:flex;flex-wrap:wrap;gap:2px}\n.wb-site .wbi-75dc3487ce22 .links a{padding:10px 11px;border-radius:8px;text-decoration:none;color:var(--ink);font-weight:500;font-size:15.5px}\n.wb-site .wbi-75dc3487ce22 .links a[aria-current=page]{color:var(--maroon);box-shadow:inset 0 -2px 0 var(--goldf)}\n.wb-site .wbi-75dc3487ce22 .links a:hover{background:color-mix(in srgb,var(--goldf) 14%,transparent)}\n.wb-site .wbi-75dc3487ce22 .cartbtn{position:relative;min-width:46px;min-height:46px;border-radius:50%;border:1px solid var(--line);background:var(--paper);color:var(--maroon);display:grid;place-items:center;text-decoration:none}\n.wb-site .wbi-75dc3487ce22 .cartbtn span{position:absolute;top:-4px;right:-4px;background:var(--goldf);color:#2a1712;font-size:12px;font-weight:600;min-width:20px;height:20px;border-radius:10px;display:grid;place-items:center;padding:0 5px}\n.wb-site .wbi-75dc3487ce22 .menu{display:none;min-height:46px;min-width:46px;border-radius:10px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font-size:15px;cursor:pointer}\n@container wb-site (max-width:1080px){.wb-site .wbi-75dc3487ce22 .menu{display:block}\n.wb-site .wbi-75dc3487ce22 .links{display:none;position:absolute;left:0;right:0;top:100%;background:var(--bg);border-bottom:1px solid var(--line);padding:8px max(5cqw,16px) 16px;flex-direction:column}\n.wb-site .wbi-75dc3487ce22 .links.open{display:flex}\n.wb-site .wbi-75dc3487ce22 .links a{padding:12px}}\n@container wb-site (max-width:560px){.wb-site header.nav.nav .top{font-size:12px;padding:4px 14px}.wb-site header.nav.nav .top .wrap{padding:0;gap:2px 12px}.wb-site header.nav.nav > .wrap{gap:10px;padding:8px 14px}.wb-site header.nav.nav .brand{gap:8px;min-width:0;flex:1}.wb-site header.nav.nav .brand img{height:34px;max-width:96px}.wb-site header.nav.nav .brand svg{width:34px;height:34px;flex:none}.wb-site header.nav.nav .brand span{min-width:0}.wb-site header.nav.nav .brand b{font-size:15px;line-height:1.2}.wb-site header.nav.nav .brand small{display:none}}",
   "scope": "wbi-75dc3487ce22",
   "texts": [
    {
     "id": "t0",
     "label": "Text",
     "value": "Darshan today:"
    },
    {
     "id": "t2",
     "label": "Text",
     "value": "ശ്രീ ദുർഗ്ഗാദേവി ക്ഷേത്രം"
    },
    {
     "id": "t3",
     "label": "Bold text",
     "value": "Kokkaranikavu Sri Durga Devi Temple"
    },
    {
     "id": "t4",
     "label": "Small text",
     "value": "Temple Connect · Tradition meets technology"
    },
    {
     "id": "t5",
     "label": "Link",
     "value": "Home"
    },
    {
     "id": "t6",
     "label": "Link",
     "value": "About"
    },
    {
     "id": "t7",
     "label": "Link",
     "value": "Poojas & Seva"
    },
    {
     "id": "t8",
     "label": "Link",
     "value": "Shop"
    },
    {
     "id": "t9",
     "label": "Link",
     "value": "Festivals"
    },
    {
     "id": "t10",
     "label": "Link",
     "value": "Gallery"
    },
    {
     "id": "t11",
     "label": "Link",
     "value": "Donate & CSR"
    },
    {
     "id": "t12",
     "label": "Link",
     "value": "Contact"
    },
    {
     "id": "t13",
     "label": "Button",
     "value": "Menu"
    },
    {
     "id": "t14",
     "label": "Text",
     "value": "0"
    }
   ],
   "mediaSlots": [
    {
     "key": "m0",
     "kind": "image",
     "url": "{{TEMPLE_ASSETS}}/logo.svg",
     "alt": "Temple logo"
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
   "html": "<footer><div class=\"kasavu\" style=\"margin:-44px calc(-1 * max(5cqw,16px)) 32px\"></div>\n <div class=\"wrap\">\n  <div><h3 style=\"font-size:22px\" data-wb-text-id=\"t0\">Kokkaranikavu Sri Durga Devi Temple</h3><p style=\"opacity:.85\" data-wb-text-id=\"t1\">A sacred kavu of the Devi, serving devotees and the village through worship, festivals and seva.</p></div>\n  <div><h3 data-wb-text-id=\"t2\">Temple</h3><a href=\"/about\" data-wb-text-id=\"t3\">About</a><a href=\"/festivals\" data-wb-text-id=\"t4\">Festivals</a><a href=\"/gallery\" data-wb-text-id=\"t5\">Gallery</a><a href=\"/contact\" data-wb-text-id=\"t6\">Contact</a></div>\n  <div><h3 data-wb-text-id=\"t7\">Seva</h3><a href=\"/poojas\" data-wb-text-id=\"t8\">Book a pooja</a><a href=\"/shop\" data-wb-text-id=\"t9\">Temple store</a><a href=\"/donate\" data-wb-text-id=\"t10\">Donate</a><a href=\"/account?panel=cart\" data-wb-text-id=\"t11\">Cart</a></div>\n  <form id=\"nlForm\" data-wb-imported-form=\"\" data-wb-form-index=\"0\"><h3 data-wb-text-id=\"t12\">Festival updates</h3><p style=\"opacity:.85;font-size:15px\" data-wb-text-id=\"t13\">Receive the festival calendar and pooja reminders.</p><input type=\"email\" required=\"\" placeholder=\"Email address\" aria-label=\"Email address\" name=\"email\"><button class=\"btn gold\" style=\"margin-top:10px\" type=\"submit\" data-wb-text-id=\"t14\">Subscribe</button><input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form>\n </div>\n <div class=\"base\"><span data-wb-text-id=\"t15\">© Kokkaranikavu Sri Durga Devi Temple</span><span><a href=\"/shipping-policy\" style=\"display:inline\" data-wb-text-id=\"t16\">Shipping</a> · <a href=\"/refund-policy\" style=\"display:inline\" data-wb-text-id=\"t17\">Refunds</a> · <a href=\"/privacy-policy\" style=\"display:inline\" data-wb-text-id=\"t18\">Privacy</a> · <a href=\"/terms-of-service\" style=\"display:inline\" data-wb-text-id=\"t19\">Terms</a></span></div>\n</footer>",
   "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc346c8667{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc346c8667[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc346c8667[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc346c8667 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc346c8667{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc346c8667 h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc346c8667 h3{font-size:21px}\n.wb-site .wbi-75dc346c8667 a{color:var(--maroon)}\n.wb-site .wbi-75dc346c8667 p{margin:0 0 1em}\n.wb-site .wbi-75dc346c8667 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc346c8667 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-75dc346c8667 .btn:hover{background:#5c0f1c}\n.wb-site .wbi-75dc346c8667 .btn.gold{background:var(--goldf);border-color:var(--goldf);color:#2a1712}\n.wb-site .wbi-75dc346c8667 .btn:focus-visible, .wb-site .wbi-75dc346c8667 a:focus-visible, .wb-site .wbi-75dc346c8667 input:focus-visible, .wb-site .wbi-75dc346c8667 button:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-75dc346c8667 .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n.wb-site .wbi-75dc346c8667 input{width:100%;font:16px Mukta,sans-serif;padding:10px 12px;min-height:46px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc346c8667 *, .wb-site .wbi-75dc346c8667 *::before, .wb-site .wbi-75dc346c8667 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc346c8667 footer{background:var(--mbg);color:var(--ivory);padding:44px max(5cqw,16px) 24px}\n.wb-site .wbi-75dc346c8667 footer .wrap{display:grid;grid-template-columns:2fr 1fr 1fr 1.4fr;gap:28px}\n.wb-site .wbi-75dc346c8667 footer a{color:#f1cf7e;text-decoration:none;display:block;padding:4px 0}\n.wb-site .wbi-75dc346c8667 footer h3{font-size:18px;color:#f1cf7e}\n.wb-site .wbi-75dc346c8667 footer .base{max-width:1200px;margin:28px auto 0;padding-top:16px;border-top:1px solid #ffffff26;font-size:13.5px;opacity:.8;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px}\n.wb-site .wbi-75dc346c8667 footer input{background:#ffffff14;color:var(--ivory);border-color:#ffffff33}\n@container wb-site (max-width:860px){.wb-site .wbi-75dc346c8667 footer .wrap{grid-template-columns:1fr 1fr}}\n@container wb-site (max-width:520px){.wb-site .wbi-75dc346c8667 footer .wrap{grid-template-columns:1fr}}",
   "scope": "wbi-75dc346c8667",
   "texts": [
    {
     "id": "t0",
     "label": "Subheading",
     "value": "Kokkaranikavu Sri Durga Devi Temple"
    },
    {
     "id": "t1",
     "label": "Paragraph",
     "value": "A sacred kavu of the Devi, serving devotees and the village through worship, festivals and seva."
    },
    {
     "id": "t2",
     "label": "Subheading",
     "value": "Temple"
    },
    {
     "id": "t3",
     "label": "Link",
     "value": "About"
    },
    {
     "id": "t4",
     "label": "Link",
     "value": "Festivals"
    },
    {
     "id": "t5",
     "label": "Link",
     "value": "Gallery"
    },
    {
     "id": "t6",
     "label": "Link",
     "value": "Contact"
    },
    {
     "id": "t7",
     "label": "Subheading",
     "value": "Seva"
    },
    {
     "id": "t8",
     "label": "Link",
     "value": "Book a pooja"
    },
    {
     "id": "t9",
     "label": "Link",
     "value": "Temple store"
    },
    {
     "id": "t10",
     "label": "Link",
     "value": "Donate"
    },
    {
     "id": "t11",
     "label": "Link",
     "value": "Cart"
    },
    {
     "id": "t12",
     "label": "Subheading",
     "value": "Festival updates"
    },
    {
     "id": "t13",
     "label": "Paragraph",
     "value": "Receive the festival calendar and pooja reminders."
    },
    {
     "id": "t14",
     "label": "Button",
     "value": "Subscribe"
    },
    {
     "id": "t15",
     "label": "Text",
     "value": "© Kokkaranikavu Sri Durga Devi Temple"
    },
    {
     "id": "t16",
     "label": "Link",
     "value": "Shipping"
    },
    {
     "id": "t17",
     "label": "Link",
     "value": "Refunds"
    },
    {
     "id": "t18",
     "label": "Link",
     "value": "Privacy"
    },
    {
     "id": "t19",
     "label": "Link",
     "value": "Terms"
    }
   ],
   "mediaSlots": []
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
     "title": "Kokkaranikavu Sri Durga Devi Temple",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"herowrap\"><div class=\"hero\"><div class=\"wrap\">\n <div>\n  <div class=\"eyebrow\" data-wb-text-id=\"t0\">Om Sri Durgayai Namah</div>\n  <h1 id=\"heroTitle\" data-wb-text-id=\"t1\">Kokkaranikavu Sri Durga Devi Temple</h1>\n  <p class=\"lead\" data-wb-text-id=\"t2\">Offer poojas from anywhere, receive prasadam at your door, and stay close to the Devi through every festival of the year.</p>\n  <div class=\"cta\"><a class=\"btn\" href=\"/poojas\" data-wb-text-id=\"t3\">Book a pooja</a><a class=\"btn ghost\" href=\"/shop\" data-wb-text-id=\"t4\">Visit temple store</a></div>\n  <p class=\"note\" data-wb-text-id=\"t5\">Demonstration website · sample details to be confirmed by the temple committee</p>\n </div>\n <img class=\"scene\" src=\"{{TEMPLE_ASSETS}}/hero-temple.svg\" alt=\"Kerala temple at dawn with a lamp tower and flag mast\" data-wb-media-key=\"m0\">\n</div></div><nav class=\"quick\" aria-label=\"Quick actions\">\n <a href=\"/poojas\"><svg width=\"34\" height=\"34\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#f1cf7e\" stroke-width=\"1.6\"><path d=\"M12 3c-2 3 0 5 0 5s2-2 0-5zM6 13h12l-2 4H8z\"></path><path d=\"M12 8v5\"></path></svg><span><b data-wb-text-id=\"t6\">Book a pooja</b><small data-wb-text-id=\"t7\">Pushpanjali, homams &amp; more</small></span></a>\n <a href=\"/shop\"><svg width=\"34\" height=\"34\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#f1cf7e\" stroke-width=\"1.6\"><path d=\"M4 8h16l-1 12H5z\"></path><path d=\"M9 8a3 3 0 0 1 6 0\"></path></svg><span><b data-wb-text-id=\"t8\">Temple store</b><small data-wb-text-id=\"t9\">Prasadam &amp; pooja items</small></span></a>\n <a href=\"/festivals\"><svg width=\"34\" height=\"34\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#f1cf7e\" stroke-width=\"1.6\"><rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"></rect><path d=\"M4 10h16M9 3v4M15 3v4\"></path></svg><span><b data-wb-text-id=\"t10\">Festivals</b><small data-wb-text-id=\"t11\">Calendar &amp; sponsorships</small></span></a>\n <a href=\"/donate\"><svg width=\"34\" height=\"34\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#f1cf7e\" stroke-width=\"1.6\"><path d=\"M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z\"></path></svg><span><b data-wb-text-id=\"t12\">Donate</b><small data-wb-text-id=\"t13\">Annadanam &amp; community</small></span></a>\n</nav><div class=\"kasavu\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc348616ca{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc348616ca[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc348616ca[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc348616ca *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc348616ca{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc348616ca h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc348616ca h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-75dc348616ca a{color:var(--maroon)}\n.wb-site .wbi-75dc348616ca p{margin:0 0 1em}\n.wb-site .wbi-75dc348616ca .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc348616ca .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-75dc348616ca .btn:hover{background:#5c0f1c}\n.wb-site .wbi-75dc348616ca .btn.ghost{background:transparent;color:var(--maroon);border-color:currentColor}\n.wb-site .wbi-75dc348616ca .btn:focus-visible, .wb-site .wbi-75dc348616ca a:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-75dc348616ca .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n.wb-site .wbi-75dc348616ca .note{font-size:13.5px;color:var(--muted)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc348616ca *, .wb-site .wbi-75dc348616ca *::before, .wb-site .wbi-75dc348616ca *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc348616ca img.scene{aspect-ratio:10/7;object-fit:cover}\n.wb-site .wbi-75dc348616ca .hero{background:linear-gradient(180deg,#f7e7c6,var(--bg));padding:clamp(24px,4cqw,56px) max(5cqw,16px) 0}\n.wb-site .wbi-75dc348616ca .hero .wrap{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(20px,4cqw,56px);align-items:center}\n.wb-site .wbi-75dc348616ca .hero p.lead{font-size:18px;color:var(--muted);max-width:46ch}\n.wb-site .wbi-75dc348616ca .hero .eyebrow{color:var(--gold);font-weight:600;margin-bottom:8px}\n.wb-site .wbi-75dc348616ca .hero .cta{display:flex;flex-wrap:wrap;gap:12px;margin:22px 0}\n.wb-site .wbi-75dc348616ca .scene{width:100%;height:auto;display:block;border-radius:18px 18px 0 0}\n.wb-site .wbi-75dc348616ca .quick{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;background:var(--mbg);color:var(--ivory)}\n.wb-site .wbi-75dc348616ca .quick a{display:flex;gap:12px;align-items:center;padding:20px max(2cqw,14px);color:var(--ivory);text-decoration:none;border-right:1px solid #ffffff22}\n.wb-site .wbi-75dc348616ca .quick a:last-child{border:0}\n.wb-site .wbi-75dc348616ca .quick a:hover{background:#ffffff12}\n.wb-site .wbi-75dc348616ca .quick b{font:400 18px Marcellus,serif;display:block}\n.wb-site .wbi-75dc348616ca .quick small{opacity:.8;font-size:13.5px}\n@container wb-site (max-width:860px){.wb-site .wbi-75dc348616ca .hero .wrap{grid-template-columns:1fr}\n.wb-site .wbi-75dc348616ca .quick{grid-template-columns:repeat(2,minmax(0,1fr))}\n.wb-site .wbi-75dc348616ca .quick a{border-bottom:1px solid #ffffff22}}",
     "scope": "wbi-75dc348616ca",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Om Sri Durgayai Namah"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Kokkaranikavu Sri Durga Devi Temple"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Offer poojas from anywhere, receive prasadam at your door, and stay close to the Devi through every festival of the year."
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Book a pooja"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Visit temple store"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Demonstration website · sample details to be confirmed by the temple committee"
      },
      {
       "id": "t6",
       "label": "Bold text",
       "value": "Book a pooja"
      },
      {
       "id": "t7",
       "label": "Small text",
       "value": "Pushpanjali, homams & more"
      },
      {
       "id": "t8",
       "label": "Bold text",
       "value": "Temple store"
      },
      {
       "id": "t9",
       "label": "Small text",
       "value": "Prasadam & pooja items"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "Festivals"
      },
      {
       "id": "t11",
       "label": "Small text",
       "value": "Calendar & sponsorships"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "Donate"
      },
      {
       "id": "t13",
       "label": "Small text",
       "value": "Annadanam & community"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{TEMPLE_ASSETS}}/hero-temple.svg",
       "alt": "Kerala temple at dawn with a lamp tower and flag mast"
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
     "title": "Offerings devotees choose most",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\"><div class=\"wrap\">\n <div class=\"head\"><h2 data-wb-text-id=\"t0\">Offerings devotees choose most</h2><a class=\"btn ghost\" href=\"/poojas\" data-wb-text-id=\"t1\">All poojas</a></div>\n <div class=\"grid\" data-wb-products=\"home-poojas\" data-wb-products-group=\"Poojas &amp; Seva\" data-wb-products-limit=\"4\" data-wb-products-book=\"/poojas\"><div class=\"card\" style=\"padding:20px;display:flex;flex-direction:column;gap:6px\" data-wb-product-card=\"\"><h3 style=\"margin:0\" data-wb-product-name=\"\" data-wb-text-id=\"t2\">Pushpanjali</h3><p style=\"margin:0;color:var(--muted);flex:1\" data-wb-product-desc=\"\" data-wb-text-id=\"t3\">Flower offering with archana in your name and star.</p><div style=\"display:flex;justify-content:space-between;align-items:center;margin-top:8px\"><span class=\"price\" data-wb-product-price=\"\" data-wb-text-id=\"t4\">₹30</span><button class=\"btn ghost\" style=\"min-height:40px\" type=\"button\" data-wb-product-book=\"\" data-wb-text-id=\"t5\">Book</button></div></div><div class=\"card\" style=\"padding:20px;display:flex;flex-direction:column;gap:6px\"><h3 style=\"margin:0\" data-wb-text-id=\"t6\">Raktha Pushpanjali</h3><p style=\"margin:0;color:var(--muted);flex:1\" data-wb-text-id=\"t7\">Red-flower archana dear to the Devi, for protection.</p><div style=\"display:flex;justify-content:space-between;align-items:center;margin-top:8px\"><span class=\"price\" data-wb-text-id=\"t8\">₹50</span><button class=\"btn ghost\" style=\"min-height:40px\" type=\"button\" data-wb-text-id=\"t9\">Book</button></div></div><div class=\"card\" style=\"padding:20px;display:flex;flex-direction:column;gap:6px\"><h3 style=\"margin:0\" data-wb-text-id=\"t10\">Neyvilakku</h3><p style=\"margin:0;color:var(--muted);flex:1\" data-wb-text-id=\"t11\">Ghee lamp lit before the sreekovil.</p><div style=\"display:flex;justify-content:space-between;align-items:center;margin-top:8px\"><span class=\"price\" data-wb-text-id=\"t12\">₹50</span><button class=\"btn ghost\" style=\"min-height:40px\" type=\"button\" data-wb-text-id=\"t13\">Book</button></div></div><div class=\"card\" style=\"padding:20px;display:flex;flex-direction:column;gap:6px\"><h3 style=\"margin:0\" data-wb-text-id=\"t14\">Kadumpayasam</h3><p style=\"margin:0;color:var(--muted);flex:1\" data-wb-text-id=\"t15\">Jaggery payasam offered at Ucha pooja; prasadam given.</p><div style=\"display:flex;justify-content:space-between;align-items:center;margin-top:8px\"><span class=\"price\" data-wb-text-id=\"t16\">₹120</span><button class=\"btn ghost\" style=\"min-height:40px\" type=\"button\" data-wb-text-id=\"t17\">Book</button></div></div></div>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc3409ec1b{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc3409ec1b[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc3409ec1b[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc3409ec1b *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc3409ec1b{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc3409ec1b h2, .wb-site .wbi-75dc3409ec1b h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc3409ec1b h2{font-size:clamp(28px,3.6cqw,40px);color:var(--maroon)}\n.wb-site .wbi-75dc3409ec1b h3{font-size:21px}\n.wb-site .wbi-75dc3409ec1b a{color:var(--maroon)}\n.wb-site .wbi-75dc3409ec1b p{margin:0 0 1em}\n.wb-site .wbi-75dc3409ec1b .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc3409ec1b .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-75dc3409ec1b .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-75dc3409ec1b .btn:hover{background:#5c0f1c}\n.wb-site .wbi-75dc3409ec1b .btn.ghost{background:transparent;color:var(--maroon);border-color:currentColor}\n.wb-site .wbi-75dc3409ec1b .btn:focus-visible, .wb-site .wbi-75dc3409ec1b a:focus-visible, .wb-site .wbi-75dc3409ec1b button:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-75dc3409ec1b .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n.wb-site .wbi-75dc3409ec1b .grid{display:grid;gap:20px;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr))}\n.wb-site .wbi-75dc3409ec1b .price{font-weight:600;color:var(--maroon);white-space:nowrap}\n.wb-site .wbi-75dc3409ec1b .head{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:12px 24px;margin-bottom:24px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc3409ec1b *, .wb-site .wbi-75dc3409ec1b *::before, .wb-site .wbi-75dc3409ec1b *::after{animation:none!important;transition:none!important}}",
     "scope": "wbi-75dc3409ec1b",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Offerings devotees choose most"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "All poojas"
      },
      {
       "id": "t2",
       "label": "Subheading",
       "value": "Pushpanjali"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Flower offering with archana in your name and star."
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "₹30"
      },
      {
       "id": "t5",
       "label": "Button",
       "value": "Book"
      },
      {
       "id": "t6",
       "label": "Subheading",
       "value": "Raktha Pushpanjali"
      },
      {
       "id": "t7",
       "label": "Paragraph",
       "value": "Red-flower archana dear to the Devi, for protection."
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "₹50"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Book"
      },
      {
       "id": "t10",
       "label": "Subheading",
       "value": "Neyvilakku"
      },
      {
       "id": "t11",
       "label": "Paragraph",
       "value": "Ghee lamp lit before the sreekovil."
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "₹50"
      },
      {
       "id": "t13",
       "label": "Button",
       "value": "Book"
      },
      {
       "id": "t14",
       "label": "Subheading",
       "value": "Kadumpayasam"
      },
      {
       "id": "t15",
       "label": "Paragraph",
       "value": "Jaggery payasam offered at Ucha pooja; prasadam given."
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "₹120"
      },
      {
       "id": "t17",
       "label": "Button",
       "value": "Book"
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
     "title": "Mandala Pooja",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\" style=\"padding-top:0\"><div class=\"wrap feat\">\n <div class=\"count\" data-wb-festival-next=\"\"><div style=\"color:#f1cf7e;font-weight:600\" data-wb-text-id=\"t0\">Next festival</div><h3 data-wb-festival-name=\"\">Mandala Pooja</h3><div class=\"days\" data-wb-festival-days=\"\">19</div><p style=\"opacity:.85\" data-wb-festival-when=\"\">days to go · Saturday, 26 December</p><p style=\"opacity:.85\" data-wb-festival-desc=\"\">Close of the 41-day Mandala season with special poojas and Bhagavathi Seva.</p><a class=\"btn gold\" href=\"/festivals\" data-wb-text-id=\"t5\">Festival calendar</a></div>\n <div class=\"card\" style=\"padding:24px 28px\">\n  <h3 style=\"color:var(--maroon)\" data-wb-text-id=\"t6\">Temple announcements</h3>\n  <ul class=\"ann\" id=\"ann\"><li data-wb-text-id=\"t7\"><time data-wb-text-id=\"t8\">Every Friday</time>Special Bhagavathi Seva at 6:30 pm.</li><li data-wb-text-id=\"t9\"><time data-wb-text-id=\"t10\">Mandala season</time>Temple opens at 4:00 am until Mandala Pooja.</li><li data-wb-text-id=\"t11\"><time data-wb-text-id=\"t12\">Online booking</time>Prasadam now delivered across India.</li></ul>\n </div>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc34ebb209{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc34ebb209[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc34ebb209[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc34ebb209 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc34ebb209{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc34ebb209 h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc34ebb209 h3{font-size:21px}\n.wb-site .wbi-75dc34ebb209 a{color:var(--maroon)}\n.wb-site .wbi-75dc34ebb209 p{margin:0 0 1em}\n.wb-site .wbi-75dc34ebb209 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc34ebb209 .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-75dc34ebb209 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-75dc34ebb209 .btn:hover{background:#5c0f1c}\n.wb-site .wbi-75dc34ebb209 .btn.gold{background:var(--goldf);border-color:var(--goldf);color:#2a1712}\n.wb-site .wbi-75dc34ebb209 .btn:focus-visible, .wb-site .wbi-75dc34ebb209 a:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-75dc34ebb209 .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc34ebb209 *, .wb-site .wbi-75dc34ebb209 *::before, .wb-site .wbi-75dc34ebb209 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc34ebb209 .feat{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px}\n.wb-site .wbi-75dc34ebb209 .count{background:var(--mbg);color:var(--ivory);border-radius:16px;padding:28px;position:relative;overflow:hidden}\n.wb-site .wbi-75dc34ebb209 .count h3{font-size:28px}\n.wb-site .wbi-75dc34ebb209 .count .days{font:400 64px/1 Marcellus,serif;color:#f1cf7e}\n.wb-site .wbi-75dc34ebb209 .ann li{padding:12px 0;border-bottom:1px dashed var(--line);list-style:none}\n.wb-site .wbi-75dc34ebb209 .ann{padding:0;margin:0}\n.wb-site .wbi-75dc34ebb209 .ann time{color:var(--gold);font-weight:600;font-size:14px;display:block}\n@container wb-site (max-width:860px){.wb-site .wbi-75dc34ebb209 .feat{grid-template-columns:1fr}}",
     "scope": "wbi-75dc34ebb209",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Next festival"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Festival calendar"
      },
      {
       "id": "t6",
       "label": "Subheading",
       "value": "Temple announcements"
      },
      {
       "id": "t7",
       "label": "List item",
       "value": "Special Bhagavathi Seva at 6:30 pm."
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Every Friday"
      },
      {
       "id": "t9",
       "label": "List item",
       "value": "Temple opens at 4:00 am until Mandala Pooja."
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Mandala season"
      },
      {
       "id": "t11",
       "label": "List item",
       "value": "Prasadam now delivered across India."
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Online booking"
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
     "title": "From the temple store",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\" style=\"background:#f3ead7\"><div class=\"wrap\">\n <div class=\"head\"><div><h2 data-wb-text-id=\"t0\">From the temple store</h2><p data-wb-text-id=\"t1\">Blessed prasadam and traditional pooja essentials, packed by temple volunteers and shipped across India.</p></div><a class=\"btn ghost\" href=\"/shop\" data-wb-text-id=\"t2\">Shop all</a></div>\n <div class=\"grid\" data-wb-products=\"home-store\" data-wb-products-group=\"Temple store\" data-wb-products-limit=\"4\"><article class=\"card prod\" data-wb-product-card=\"\"><div class=\"art\" data-wb-product-image=\"\"><svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M30 30h40l8 50H22z\" fill=\"#7a1526\"></path><path d=\"M30 30q20-16 40 0\" stroke=\"#d6a23c\" stroke-width=\"4\" fill=\"none\"></path><circle cx=\"50\" cy=\"56\" r=\"8\" fill=\"#d6a23c\"></circle></svg></div><div class=\"body\"><h3 data-wb-product-name=\"\" data-wb-text-id=\"t3\">Prasadam kit</h3><p data-wb-product-desc=\"\" data-wb-text-id=\"t4\">Kumkum, chandanam, bhasmam and dried flowers from the sreekovil.</p><div class=\"buy\"><span class=\"price\" data-wb-product-price=\"\" data-wb-text-id=\"t5\">₹251</span><button class=\"btn\" style=\"min-height:42px\" type=\"button\" data-wb-product-add=\"\" data-wb-text-id=\"t6\">Add to cart</button></div></div></article><article class=\"card prod\"><div class=\"art\"><svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M50 14q-6 8 0 14q6-6 0-14z\" fill=\"#ff9a1f\"></path><path d=\"M28 32h44l-6 8H34z\" fill=\"#d6a23c\"></path><rect x=\"46\" y=\"40\" width=\"8\" height=\"30\" fill=\"#b8862b\"></rect><path d=\"M34 86h32l-6-16H40z\" fill=\"#d6a23c\"></path></svg></div><div class=\"body\"><span class=\"tag\" data-wb-text-id=\"t7\">Handcrafted</span><h3 data-wb-text-id=\"t8\">Brass nilavilakku, 12 in</h3><p data-wb-text-id=\"t9\">Five-wick Kerala lamp, hand-polished brass.</p><div class=\"buy\"><span class=\"price\" data-wb-text-id=\"t10\">₹1,850</span><button class=\"btn\" style=\"min-height:42px\" type=\"button\" data-wb-text-id=\"t11\">Add to cart</button></div></div></article><article class=\"card prod\"><div class=\"art\"><svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"22\" y=\"26\" width=\"56\" height=\"52\" rx=\"4\" fill=\"#fbf3e2\" stroke=\"#e2d0aa\"></rect><rect x=\"22\" y=\"64\" width=\"56\" height=\"8\" fill=\"#d6a23c\"></rect><rect x=\"22\" y=\"74\" width=\"56\" height=\"2\" fill=\"#d6a23c\"></rect></svg></div><div class=\"body\"><h3 data-wb-text-id=\"t12\">Kasavu set-mundu</h3><p data-wb-text-id=\"t13\">Handloom cream with gold kasavu border.</p><div class=\"buy\"><span class=\"price\" data-wb-text-id=\"t14\">₹1,450</span><button class=\"btn\" style=\"min-height:42px\" type=\"button\" data-wb-text-id=\"t15\">Add to cart</button></div></div></article><article class=\"card prod\"><div class=\"art\"><svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"26\" y=\"20\" width=\"48\" height=\"62\" rx=\"4\" fill=\"#7a1526\"></rect><rect x=\"32\" y=\"26\" width=\"36\" height=\"50\" fill=\"none\" stroke=\"#d6a23c\" stroke-width=\"2\"></rect><circle cx=\"50\" cy=\"46\" r=\"8\" fill=\"#d6a23c\"></circle></svg></div><div class=\"body\"><h3 data-wb-text-id=\"t16\">Temple calendar 2027</h3><p data-wb-text-id=\"t17\">Festival dates, nakshatrams and auspicious days.</p><div class=\"buy\"><span class=\"price\" data-wb-text-id=\"t18\">₹120</span><button class=\"btn\" style=\"min-height:42px\" type=\"button\" data-wb-text-id=\"t19\">Add to cart</button></div></div></article></div>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc34fa6bb4{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc34fa6bb4[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc34fa6bb4[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc34fa6bb4 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc34fa6bb4{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc34fa6bb4 h2, .wb-site .wbi-75dc34fa6bb4 h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc34fa6bb4 h2{font-size:clamp(28px,3.6cqw,40px);color:var(--maroon)}\n.wb-site .wbi-75dc34fa6bb4 h3{font-size:21px}\n.wb-site .wbi-75dc34fa6bb4 a{color:var(--maroon)}\n.wb-site .wbi-75dc34fa6bb4 p{margin:0 0 1em}\n.wb-site .wbi-75dc34fa6bb4 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc34fa6bb4 .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-75dc34fa6bb4 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-75dc34fa6bb4 .btn:hover{background:#5c0f1c}\n.wb-site .wbi-75dc34fa6bb4 .btn.ghost{background:transparent;color:var(--maroon);border-color:currentColor}\n.wb-site .wbi-75dc34fa6bb4 .btn:focus-visible, .wb-site .wbi-75dc34fa6bb4 a:focus-visible, .wb-site .wbi-75dc34fa6bb4 button:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-75dc34fa6bb4 .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n.wb-site .wbi-75dc34fa6bb4 .grid{display:grid;gap:20px;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr))}\n.wb-site .wbi-75dc34fa6bb4 .price{font-weight:600;color:var(--maroon);white-space:nowrap}\n.wb-site .wbi-75dc34fa6bb4 .head{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:12px 24px;margin-bottom:24px}\n.wb-site .wbi-75dc34fa6bb4 .head p{max-width:60ch;color:var(--muted);margin:0}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc34fa6bb4 *, .wb-site .wbi-75dc34fa6bb4 *::before, .wb-site .wbi-75dc34fa6bb4 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc34fa6bb4 .prod{display:flex;flex-direction:column;overflow:hidden}\n.wb-site .wbi-75dc34fa6bb4 .prod .art{aspect-ratio:4/3;display:grid;place-items:center;background:#f3e6cc}\n.wb-site .wbi-75dc34fa6bb4 .prod .art svg{width:46%;height:auto}\n.wb-site .wbi-75dc34fa6bb4 .prod .body{padding:16px 18px 18px;display:flex;flex-direction:column;gap:6px;flex:1}\n.wb-site .wbi-75dc34fa6bb4 .prod h3{font-size:19px;margin:0}\n.wb-site .wbi-75dc34fa6bb4 .prod p{margin:0;color:var(--muted);font-size:14.5px;flex:1}\n.wb-site .wbi-75dc34fa6bb4 .prod .buy{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:8px}\n.wb-site .wbi-75dc34fa6bb4 .tag{font-size:12.5px;color:var(--green);font-weight:600}",
     "scope": "wbi-75dc34fa6bb4",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "From the temple store"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Blessed prasadam and traditional pooja essentials, packed by temple volunteers and shipped across India."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Shop all"
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "Prasadam kit"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Kumkum, chandanam, bhasmam and dried flowers from the sreekovil."
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "₹251"
      },
      {
       "id": "t6",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Handcrafted"
      },
      {
       "id": "t8",
       "label": "Subheading",
       "value": "Brass nilavilakku, 12 in"
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "Five-wick Kerala lamp, hand-polished brass."
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "₹1,850"
      },
      {
       "id": "t11",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t12",
       "label": "Subheading",
       "value": "Kasavu set-mundu"
      },
      {
       "id": "t13",
       "label": "Paragraph",
       "value": "Handloom cream with gold kasavu border."
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "₹1,450"
      },
      {
       "id": "t15",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t16",
       "label": "Subheading",
       "value": "Temple calendar 2027"
      },
      {
       "id": "t17",
       "label": "Paragraph",
       "value": "Festival dates, nakshatrams and auspicious days."
      },
      {
       "id": "t18",
       "label": "Text",
       "value": "₹120"
      },
      {
       "id": "t19",
       "label": "Button",
       "value": "Add to cart"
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
     "title": "About the temple",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"headwrap\"><div class=\"pagehead\"><div class=\"wrap\"><h1 data-wb-text-id=\"t0\">About the temple</h1><p data-wb-text-id=\"t1\">A sacred kavu where Sri Durga Devi is worshipped in the Kerala Tantric tradition — a place of refuge for the village and its families for generations.</p></div></div><div class=\"kasavu\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc348fd538{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc348fd538[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc348fd538[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc348fd538 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc348fd538{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc348fd538 h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc348fd538 h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-75dc348fd538 p{margin:0 0 1em}\n.wb-site .wbi-75dc348fd538 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc348fd538 .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc348fd538 *, .wb-site .wbi-75dc348fd538 *::before, .wb-site .wbi-75dc348fd538 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc348fd538 .pagehead{background:var(--mbg);color:var(--ivory);padding:clamp(36px,5cqw,64px) max(5cqw,16px)}\n.wb-site .wbi-75dc348fd538 .pagehead h1{color:var(--ivory)}\n.wb-site .wbi-75dc348fd538 .pagehead p{max-width:62ch;opacity:.88;margin:0}",
     "scope": "wbi-75dc348fd538",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "About the temple"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "A sacred kavu where Sri Durga Devi is worshipped in the Kerala Tantric tradition — a place of refuge for the village and its families for generations."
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
     "title": "Heritage and history",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\"><div class=\"wrap two\">\n <div>\n  <h2 data-wb-text-id=\"t0\">Heritage and history</h2>\n  <p class=\"note\" data-wb-text-id=\"t1\">Sample text — replace with the temple's documented history.</p>\n  <p data-wb-text-id=\"t2\">The temple grew from a sacred grove (kavu) where the villagers first offered lamps to the Devi. Over time a sreekovil was raised in the classical Kerala style, with laterite walls, carved wooden pillars and a copper-clad sloping roof crowned with a golden kalasam.</p>\n  <p data-wb-text-id=\"t3\">Daily worship follows the rites set out by the temple's hereditary Thantri, from the Nirmalyam darshan at dawn to the Athazha pooja at night. Through the year the temple keeps the great festivals of Mandala Kalam, Navaratri and its own annual Utsavam.</p>\n  <h3 style=\"margin-top:28px\" data-wb-text-id=\"t4\">The presiding deity</h3>\n  <p data-wb-text-id=\"t5\">Sri Durga Devi is worshipped as the protector who removes fear and obstacles. Devotees offer red flowers, ghee lamps and kadumpayasam, and come especially on Tuesdays, Fridays and their own birth star.</p>\n  <h3 style=\"margin-top:28px\" data-wb-text-id=\"t6\">Temple customs</h3>\n  <ul><li data-wb-text-id=\"t7\">Traditional dress inside the nalambalam: mundu for men, saree, set-mundu or churidar for women.</li><li data-wb-text-id=\"t8\">Mobile phones and photography are not permitted inside the sreekovil area.</li><li data-wb-text-id=\"t9\">Prasadam counters open thirty minutes after each pooja.</li></ul>\n </div>\n <aside>\n  <div class=\"card\" style=\"padding:22px\" data-wb-schedule=\"\">\n   <h3 style=\"color:var(--maroon)\" data-wb-schedule-title=\"\">Daily pooja schedule</h3>\n   <table><tbody data-wb-schedule-rows=\"\"><tr><td class=\"t\" data-wb-schedule-time=\"\">4:30 am</td><td data-wb-schedule-name=\"\">Palli unarthal · temple opens</td></tr><tr><td class=\"t\" data-wb-schedule-time=\"\">5:00 am</td><td data-wb-schedule-name=\"\">Nirmalyam darshan</td></tr><tr><td class=\"t\" data-wb-schedule-time=\"\">5:30 am</td><td data-wb-schedule-name=\"\">Abhishekam &amp; Usha pooja</td></tr><tr><td class=\"t\" data-wb-schedule-time=\"\">7:30 am</td><td data-wb-schedule-name=\"\">Ethirthu pooja</td></tr><tr><td class=\"t\" data-wb-schedule-time=\"\">10:30 am</td><td data-wb-schedule-name=\"\">Ucha pooja</td></tr><tr><td class=\"t\" data-wb-schedule-time=\"\">11:00 am</td><td data-wb-schedule-name=\"\">Nada closes</td></tr><tr><td class=\"t\" data-wb-schedule-time=\"\">5:00 pm</td><td data-wb-schedule-name=\"\">Nada opens</td></tr><tr><td class=\"t\" data-wb-schedule-time=\"\">6:30 pm</td><td data-wb-schedule-name=\"\">Deeparadhana</td></tr><tr><td class=\"t\" data-wb-schedule-time=\"\">7:30 pm</td><td data-wb-schedule-name=\"\">Athazha pooja · nada closes</td></tr></tbody></table>\n   <p class=\"note\" style=\"margin:12px 0 0\" data-wb-schedule-note=\"\">Timings change during festivals and eclipses.</p>\n  </div>\n </aside>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc341e65a2{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc341e65a2[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc341e65a2[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc341e65a2 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc341e65a2{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc341e65a2 h2, .wb-site .wbi-75dc341e65a2 h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc341e65a2 h2{font-size:clamp(28px,3.6cqw,40px);color:var(--maroon)}\n.wb-site .wbi-75dc341e65a2 h3{font-size:21px}\n.wb-site .wbi-75dc341e65a2 p{margin:0 0 1em}\n.wb-site .wbi-75dc341e65a2 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc341e65a2 .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-75dc341e65a2 .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n.wb-site .wbi-75dc341e65a2 .note{font-size:13.5px;color:var(--muted)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc341e65a2 *, .wb-site .wbi-75dc341e65a2 *::before, .wb-site .wbi-75dc341e65a2 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc341e65a2 .two{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:clamp(24px,4cqw,56px)}\n.wb-site .wbi-75dc341e65a2 table{width:100%;border-collapse:collapse}\n.wb-site .wbi-75dc341e65a2 td{padding:11px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}\n.wb-site .wbi-75dc341e65a2 td.t{white-space:nowrap;font-weight:600;color:var(--maroon)}\n@container wb-site (max-width:860px){.wb-site .wbi-75dc341e65a2 .two{grid-template-columns:1fr}}",
     "scope": "wbi-75dc341e65a2",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Heritage and history"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Sample text — replace with the temple's documented history."
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "The temple grew from a sacred grove (kavu) where the villagers first offered lamps to the Devi. Over time a sreekovil was raised in the classical Kerala style, with laterite walls, carved wooden pillars and a copper-clad sloping roof crowned with a golden kalasam."
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Daily worship follows the rites set out by the temple's hereditary Thantri, from the Nirmalyam darshan at dawn to the Athazha pooja at night. Through the year the temple keeps the great festivals of Mandala Kalam, Navaratri and its own annual Utsavam."
      },
      {
       "id": "t4",
       "label": "Subheading",
       "value": "The presiding deity"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Sri Durga Devi is worshipped as the protector who removes fear and obstacles. Devotees offer red flowers, ghee lamps and kadumpayasam, and come especially on Tuesdays, Fridays and their own birth star."
      },
      {
       "id": "t6",
       "label": "Subheading",
       "value": "Temple customs"
      },
      {
       "id": "t7",
       "label": "List item",
       "value": "Traditional dress inside the nalambalam: mundu for men, saree, set-mundu or churidar for women."
      },
      {
       "id": "t8",
       "label": "List item",
       "value": "Mobile phones and photography are not permitted inside the sreekovil area."
      },
      {
       "id": "t9",
       "label": "List item",
       "value": "Prasadam counters open thirty minutes after each pooja."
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
     "title": "Temple administration",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\" style=\"background:#f3ead7\"><div class=\"wrap\">\n <h2 data-wb-text-id=\"t0\">Temple administration</h2>\n <div class=\"pill3\" style=\"margin-top:20px\">\n  <div class=\"card\"><h3 data-wb-text-id=\"t1\">Thantri</h3><p class=\"note\" style=\"margin:0\" data-wb-text-id=\"t2\">Name — to be added</p></div>\n  <div class=\"card\"><h3 data-wb-text-id=\"t3\">Melsanthi</h3><p class=\"note\" style=\"margin:0\" data-wb-text-id=\"t4\">Name — to be added</p></div>\n  <div class=\"card\"><h3 data-wb-text-id=\"t5\">Temple trust / committee</h3><p class=\"note\" style=\"margin:0\" data-wb-text-id=\"t6\">President, secretary and treasurer — to be added</p></div>\n </div>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc34d21282{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc34d21282[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc34d21282[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc34d21282 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc34d21282{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc34d21282 h2, .wb-site .wbi-75dc34d21282 h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc34d21282 h2{font-size:clamp(28px,3.6cqw,40px);color:var(--maroon)}\n.wb-site .wbi-75dc34d21282 h3{font-size:21px}\n.wb-site .wbi-75dc34d21282 p{margin:0 0 1em}\n.wb-site .wbi-75dc34d21282 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc34d21282 .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-75dc34d21282 .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n.wb-site .wbi-75dc34d21282 .note{font-size:13.5px;color:var(--muted)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc34d21282 *, .wb-site .wbi-75dc34d21282 *::before, .wb-site .wbi-75dc34d21282 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc34d21282 .pill3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}\n.wb-site .wbi-75dc34d21282 .pill3 .card{padding:22px}\n@container wb-site (max-width:860px){.wb-site .wbi-75dc34d21282 .pill3{grid-template-columns:1fr}}",
     "scope": "wbi-75dc34d21282",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Temple administration"
      },
      {
       "id": "t1",
       "label": "Subheading",
       "value": "Thantri"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Name — to be added"
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "Melsanthi"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Name — to be added"
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Temple trust / committee"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "President, secretary and treasurer — to be added"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "poojas": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Poojas & Seva",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"headwrap\"><div class=\"pagehead\"><div class=\"wrap\"><h1 data-wb-text-id=\"t0\">Poojas &amp; Seva</h1><p data-wb-text-id=\"t1\">Book offerings in your family's name and birth star. The temple performs them on your chosen date; prasadam can be collected or posted.</p></div></div><div class=\"kasavu\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc34132b6c{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc34132b6c[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc34132b6c[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc34132b6c *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc34132b6c{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc34132b6c h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc34132b6c h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-75dc34132b6c p{margin:0 0 1em}\n.wb-site .wbi-75dc34132b6c .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc34132b6c .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc34132b6c *, .wb-site .wbi-75dc34132b6c *::before, .wb-site .wbi-75dc34132b6c *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc34132b6c .pagehead{background:var(--mbg);color:var(--ivory);padding:clamp(36px,5cqw,64px) max(5cqw,16px)}\n.wb-site .wbi-75dc34132b6c .pagehead h1{color:var(--ivory)}\n.wb-site .wbi-75dc34132b6c .pagehead p{max-width:62ch;opacity:.88;margin:0}",
     "scope": "wbi-75dc34132b6c",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Poojas & Seva"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Book offerings in your family's name and birth star. The temple performs them on your chosen date; prasadam can be collected or posted."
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
     "title": "Pushpanjali",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\"><div class=\"wrap pj\">\n <div>\n  <div class=\"chips\" style=\"margin-bottom:18px\" data-wb-products-chips=\"\"><button class=\"chip\" aria-pressed=\"true\" data-wb-text-id=\"t0\">All</button><button class=\"chip\" aria-pressed=\"false\" data-wb-text-id=\"t1\">Daily offerings</button><button class=\"chip\" aria-pressed=\"false\" data-wb-text-id=\"t2\">Homams</button><button class=\"chip\" aria-pressed=\"false\" data-wb-text-id=\"t3\">Special poojas</button><button class=\"chip\" aria-pressed=\"false\" data-wb-text-id=\"t4\">Festival sevas</button></div>\n  <div class=\"plist\" data-wb-products=\"poojas\" data-wb-products-group=\"Poojas &amp; Seva\" data-wb-products-book=\"/poojas\"><div class=\"card pitem\" data-wb-product-card=\"\"><div><h3 data-wb-product-name=\"\" data-wb-text-id=\"t5\">Pushpanjali</h3><p data-wb-product-desc=\"\" data-wb-text-id=\"t6\">Flower offering with archana in your name and star.</p></div><div style=\"text-align:right\"><div class=\"price\" data-wb-product-price=\"\" data-wb-text-id=\"t7\">₹30</div><button class=\"btn ghost\" style=\"min-height:40px;margin-top:6px\" type=\"button\" data-wb-product-book=\"\" data-wb-text-id=\"t8\">Book</button></div></div><div class=\"card pitem\"><div><h3 data-wb-text-id=\"t9\">Raktha Pushpanjali</h3><p data-wb-text-id=\"t10\">Red-flower archana dear to the Devi, for protection.</p></div><div style=\"text-align:right\"><div class=\"price\" data-wb-text-id=\"t11\">₹50</div><button class=\"btn ghost\" style=\"min-height:40px;margin-top:6px\" type=\"button\" data-wb-text-id=\"t12\">Book</button></div></div><div class=\"card pitem\"><div><h3 data-wb-text-id=\"t13\">Neyvilakku</h3><p data-wb-text-id=\"t14\">Ghee lamp lit before the sreekovil.</p></div><div style=\"text-align:right\"><div class=\"price\" data-wb-text-id=\"t15\">₹50</div><button class=\"btn ghost\" style=\"min-height:40px;margin-top:6px\" type=\"button\" data-wb-text-id=\"t16\">Book</button></div></div><div class=\"card pitem\"><div><h3 data-wb-text-id=\"t17\">Kadumpayasam</h3><p data-wb-text-id=\"t18\">Jaggery payasam offered at Ucha pooja; prasadam given.</p></div><div style=\"text-align:right\"><div class=\"price\" data-wb-text-id=\"t19\">₹120</div><button class=\"btn ghost\" style=\"min-height:40px;margin-top:6px\" type=\"button\" data-wb-text-id=\"t20\">Book</button></div></div><div class=\"card pitem\"><div><h3 data-wb-text-id=\"t21\">Muttarukkal</h3><p data-wb-text-id=\"t22\">Coconut breaking to clear obstacles.</p></div><div style=\"text-align:right\"><div class=\"price\" data-wb-text-id=\"t23\">₹40</div><button class=\"btn ghost\" style=\"min-height:40px;margin-top:6px\" type=\"button\" data-wb-text-id=\"t24\">Book</button></div></div><div class=\"card pitem\"><div><h3 data-wb-text-id=\"t25\">Ganapathi Homam</h3><p data-wb-text-id=\"t26\">Morning homam for new beginnings.</p></div><div style=\"text-align:right\"><div class=\"price\" data-wb-text-id=\"t27\">₹350</div><button class=\"btn ghost\" style=\"min-height:40px;margin-top:6px\" type=\"button\" data-wb-text-id=\"t28\">Book</button></div></div><div class=\"card pitem\"><div><h3 data-wb-text-id=\"t29\">Bhagavathi Seva</h3><p data-wb-text-id=\"t30\">Evening seva with lamps and kolam for the Devi.</p></div><div style=\"text-align:right\"><div class=\"price\" data-wb-text-id=\"t31\">₹500</div><button class=\"btn ghost\" style=\"min-height:40px;margin-top:6px\" type=\"button\" data-wb-text-id=\"t32\">Book</button></div></div><div class=\"card pitem\"><div><h3 data-wb-text-id=\"t33\">Chuttuvilakku</h3><p data-wb-text-id=\"t34\">All lamps around the temple lit in your name.</p></div><div style=\"text-align:right\"><div class=\"price\" data-wb-text-id=\"t35\">₹2,500</div><button class=\"btn ghost\" style=\"min-height:40px;margin-top:6px\" type=\"button\" data-wb-text-id=\"t36\">Book</button></div></div><div class=\"card pitem\"><div><h3 data-wb-text-id=\"t37\">Udayasthamana Pooja</h3><p data-wb-text-id=\"t38\">Full day of poojas from dawn to dusk.</p></div><div style=\"text-align:right\"><div class=\"price\" data-wb-text-id=\"t39\">₹15,000</div><button class=\"btn ghost\" style=\"min-height:40px;margin-top:6px\" type=\"button\" data-wb-text-id=\"t40\">Book</button></div></div><div class=\"card pitem\"><div><h3 data-wb-text-id=\"t41\">Annadanam (one day)</h3><p data-wb-text-id=\"t42\">Sponsor the noon meal for devotees.</p></div><div style=\"text-align:right\"><div class=\"price\" data-wb-text-id=\"t43\">₹5,001</div><button class=\"btn ghost\" style=\"min-height:40px;margin-top:6px\" type=\"button\" data-wb-text-id=\"t44\">Book</button></div></div></div>\n  <p class=\"note\" style=\"margin-top:14px\" data-wb-text-id=\"t45\">Sample offerings and rates — the temple sets the final list.</p>\n </div>\n <form class=\"card book\" id=\"bookForm\" data-wb-booking=\"\" data-wb-booking-group=\"Poojas &amp; Seva\">\n  <h3 style=\"color:var(--maroon)\" data-wb-text-id=\"t46\">Book an offering</h3>\n  <div class=\"field\"><label for=\"bPooja\" data-wb-text-id=\"t47\">Pooja</label><select id=\"bPooja\" required=\"\" data-wb-booking-product=\"\"><option value=\"pu\" data-wb-text-id=\"t48\">Pushpanjali — ₹30</option><option value=\"rp\" data-wb-text-id=\"t49\">Raktha Pushpanjali — ₹50</option><option value=\"nv\" data-wb-text-id=\"t50\">Neyvilakku — ₹50</option><option value=\"kp\" data-wb-text-id=\"t51\">Kadumpayasam — ₹120</option><option value=\"mu\" data-wb-text-id=\"t52\">Muttarukkal — ₹40</option><option value=\"gh\" data-wb-text-id=\"t53\">Ganapathi Homam — ₹350</option><option value=\"bs\" data-wb-text-id=\"t54\">Bhagavathi Seva — ₹500</option><option value=\"cv\" data-wb-text-id=\"t55\">Chuttuvilakku — ₹2,500</option><option value=\"ud\" data-wb-text-id=\"t56\">Udayasthamana Pooja — ₹15,000</option><option value=\"ad\" data-wb-text-id=\"t57\">Annadanam (one day) — ₹5,001</option></select></div>\n  <div class=\"field\"><label for=\"bName\" data-wb-text-id=\"t58\">Devotee name</label><input id=\"bName\" required=\"\" autocomplete=\"name\" data-wb-booking-note=\"Devotee\"></div>\n  <div class=\"field\"><label for=\"bStar\" data-wb-text-id=\"t59\">Birth star (nakshatram)</label><select id=\"bStar\" required=\"\" data-wb-booking-option=\"\"><option value=\"\" data-wb-text-id=\"t60\">Choose star</option><option data-wb-text-id=\"t61\">Ashwathi</option><option data-wb-text-id=\"t62\">Bharani</option><option data-wb-text-id=\"t63\">Karthika</option><option data-wb-text-id=\"t64\">Rohini</option><option data-wb-text-id=\"t65\">Makayiram</option><option data-wb-text-id=\"t66\">Thiruvathira</option><option data-wb-text-id=\"t67\">Punartham</option><option data-wb-text-id=\"t68\">Pooyam</option><option data-wb-text-id=\"t69\">Ayilyam</option><option data-wb-text-id=\"t70\">Makam</option><option data-wb-text-id=\"t71\">Pooram</option><option data-wb-text-id=\"t72\">Uthram</option><option data-wb-text-id=\"t73\">Atham</option><option data-wb-text-id=\"t74\">Chithira</option><option data-wb-text-id=\"t75\">Chothi</option><option data-wb-text-id=\"t76\">Vishakham</option><option data-wb-text-id=\"t77\">Anizham</option><option data-wb-text-id=\"t78\">Thrikketta</option><option data-wb-text-id=\"t79\">Moolam</option><option data-wb-text-id=\"t80\">Pooradam</option><option data-wb-text-id=\"t81\">Uthradam</option><option data-wb-text-id=\"t82\">Thiruvonam</option><option data-wb-text-id=\"t83\">Avittam</option><option data-wb-text-id=\"t84\">Chathayam</option><option data-wb-text-id=\"t85\">Pooruruttathi</option><option data-wb-text-id=\"t86\">Uthrattathi</option><option data-wb-text-id=\"t87\">Revathi</option></select></div>\n  <div class=\"row2\"><div class=\"field\"><label for=\"bDate\" data-wb-text-id=\"t88\">Date</label><input id=\"bDate\" type=\"date\" required=\"\" data-wb-booking-note=\"Date\"></div><div class=\"field\"><label for=\"bQty\" data-wb-text-id=\"t89\">Count</label><input id=\"bQty\" type=\"number\" min=\"1\" max=\"50\" value=\"1\" required=\"\" data-wb-booking-qty=\"\"></div></div>\n  <div class=\"field\"><label for=\"bPras\" data-wb-text-id=\"t90\">Prasadam</label><select id=\"bPras\" data-wb-booking-note=\"Prasadam\"><option data-wb-text-id=\"t91\">Collect at temple</option><option data-wb-text-id=\"t92\">Post to my address</option></select></div>\n  <p style=\"display:flex;justify-content:space-between;font-weight:600\"><span data-wb-text-id=\"t93\">Total</span><span class=\"price\" id=\"bTotal\" data-wb-booking-total=\"\" data-wb-text-id=\"t94\">₹30</span></p>\n  <button class=\"btn\" style=\"width:100%\" type=\"submit\" data-wb-text-id=\"t95\">Add to cart</button>\n </form>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc3476d50e{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc3476d50e[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc3476d50e[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc3476d50e *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc3476d50e{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc3476d50e h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc3476d50e h3{font-size:21px}\n.wb-site .wbi-75dc3476d50e p{margin:0 0 1em}\n.wb-site .wbi-75dc3476d50e .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc3476d50e .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-75dc3476d50e .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-75dc3476d50e .btn:hover{background:#5c0f1c}\n.wb-site .wbi-75dc3476d50e .btn.ghost{background:transparent;color:var(--maroon);border-color:currentColor}\n.wb-site .wbi-75dc3476d50e .btn:focus-visible, .wb-site .wbi-75dc3476d50e input:focus-visible, .wb-site .wbi-75dc3476d50e select:focus-visible, .wb-site .wbi-75dc3476d50e button:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-75dc3476d50e .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n.wb-site .wbi-75dc3476d50e .note{font-size:13.5px;color:var(--muted)}\n.wb-site .wbi-75dc3476d50e .price{font-weight:600;color:var(--maroon);white-space:nowrap}\n.wb-site .wbi-75dc3476d50e label{display:block;font-weight:500;font-size:14.5px;margin:0 0 4px}\n.wb-site .wbi-75dc3476d50e input, .wb-site .wbi-75dc3476d50e select{width:100%;font:16px Mukta,sans-serif;padding:10px 12px;min-height:46px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink)}\n.wb-site .wbi-75dc3476d50e .field{margin-bottom:14px}\n.wb-site .wbi-75dc3476d50e .row2{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr))}\n.wb-site .wbi-75dc3476d50e .chips{display:flex;flex-wrap:wrap;gap:8px}\n.wb-site .wbi-75dc3476d50e .chip{min-height:40px;padding:0 16px;border-radius:999px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:500 15px Mukta,sans-serif;cursor:pointer}\n.wb-site .wbi-75dc3476d50e .chip[aria-pressed=true]{background:var(--mbg);color:var(--ivory);border-color:var(--mbg)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc3476d50e *, .wb-site .wbi-75dc3476d50e *::before, .wb-site .wbi-75dc3476d50e *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc3476d50e .pj{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:28px;align-items:start}\n.wb-site .wbi-75dc3476d50e .plist{display:grid;gap:12px}\n.wb-site .wbi-75dc3476d50e .pitem{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 16px;padding:16px 20px;align-items:center}\n.wb-site .wbi-75dc3476d50e .pitem h3{margin:0;font-size:19px}\n.wb-site .wbi-75dc3476d50e .pitem p{margin:0;color:var(--muted);font-size:15px}\n.wb-site .wbi-75dc3476d50e .book{position:sticky;top:96px;padding:22px;border-top:5px solid var(--goldf)}\n@container wb-site (max-width:900px){.wb-site .wbi-75dc3476d50e .pj{grid-template-columns:1fr}\n.wb-site .wbi-75dc3476d50e .book{position:static}}",
     "scope": "wbi-75dc3476d50e",
     "texts": [
      {
       "id": "t0",
       "label": "Button",
       "value": "All"
      },
      {
       "id": "t1",
       "label": "Button",
       "value": "Daily offerings"
      },
      {
       "id": "t2",
       "label": "Button",
       "value": "Homams"
      },
      {
       "id": "t3",
       "label": "Button",
       "value": "Special poojas"
      },
      {
       "id": "t4",
       "label": "Button",
       "value": "Festival sevas"
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Pushpanjali"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Flower offering with archana in your name and star."
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "₹30"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Book"
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Raktha Pushpanjali"
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "Red-flower archana dear to the Devi, for protection."
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "₹50"
      },
      {
       "id": "t12",
       "label": "Button",
       "value": "Book"
      },
      {
       "id": "t13",
       "label": "Subheading",
       "value": "Neyvilakku"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Ghee lamp lit before the sreekovil."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "₹50"
      },
      {
       "id": "t16",
       "label": "Button",
       "value": "Book"
      },
      {
       "id": "t17",
       "label": "Subheading",
       "value": "Kadumpayasam"
      },
      {
       "id": "t18",
       "label": "Paragraph",
       "value": "Jaggery payasam offered at Ucha pooja; prasadam given."
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "₹120"
      },
      {
       "id": "t20",
       "label": "Button",
       "value": "Book"
      },
      {
       "id": "t21",
       "label": "Subheading",
       "value": "Muttarukkal"
      },
      {
       "id": "t22",
       "label": "Paragraph",
       "value": "Coconut breaking to clear obstacles."
      },
      {
       "id": "t23",
       "label": "Text",
       "value": "₹40"
      },
      {
       "id": "t24",
       "label": "Button",
       "value": "Book"
      },
      {
       "id": "t25",
       "label": "Subheading",
       "value": "Ganapathi Homam"
      },
      {
       "id": "t26",
       "label": "Paragraph",
       "value": "Morning homam for new beginnings."
      },
      {
       "id": "t27",
       "label": "Text",
       "value": "₹350"
      },
      {
       "id": "t28",
       "label": "Button",
       "value": "Book"
      },
      {
       "id": "t29",
       "label": "Subheading",
       "value": "Bhagavathi Seva"
      },
      {
       "id": "t30",
       "label": "Paragraph",
       "value": "Evening seva with lamps and kolam for the Devi."
      },
      {
       "id": "t31",
       "label": "Text",
       "value": "₹500"
      },
      {
       "id": "t32",
       "label": "Button",
       "value": "Book"
      },
      {
       "id": "t33",
       "label": "Subheading",
       "value": "Chuttuvilakku"
      },
      {
       "id": "t34",
       "label": "Paragraph",
       "value": "All lamps around the temple lit in your name."
      },
      {
       "id": "t35",
       "label": "Text",
       "value": "₹2,500"
      },
      {
       "id": "t36",
       "label": "Button",
       "value": "Book"
      },
      {
       "id": "t37",
       "label": "Subheading",
       "value": "Udayasthamana Pooja"
      },
      {
       "id": "t38",
       "label": "Paragraph",
       "value": "Full day of poojas from dawn to dusk."
      },
      {
       "id": "t39",
       "label": "Text",
       "value": "₹15,000"
      },
      {
       "id": "t40",
       "label": "Button",
       "value": "Book"
      },
      {
       "id": "t41",
       "label": "Subheading",
       "value": "Annadanam (one day)"
      },
      {
       "id": "t42",
       "label": "Paragraph",
       "value": "Sponsor the noon meal for devotees."
      },
      {
       "id": "t43",
       "label": "Text",
       "value": "₹5,001"
      },
      {
       "id": "t44",
       "label": "Button",
       "value": "Book"
      },
      {
       "id": "t45",
       "label": "Paragraph",
       "value": "Sample offerings and rates — the temple sets the final list."
      },
      {
       "id": "t46",
       "label": "Subheading",
       "value": "Book an offering"
      },
      {
       "id": "t47",
       "label": "Label",
       "value": "Pooja"
      },
      {
       "id": "t48",
       "label": "Option",
       "value": "Pushpanjali — ₹30"
      },
      {
       "id": "t49",
       "label": "Option",
       "value": "Raktha Pushpanjali — ₹50"
      },
      {
       "id": "t50",
       "label": "Option",
       "value": "Neyvilakku — ₹50"
      },
      {
       "id": "t51",
       "label": "Option",
       "value": "Kadumpayasam — ₹120"
      },
      {
       "id": "t52",
       "label": "Option",
       "value": "Muttarukkal — ₹40"
      },
      {
       "id": "t53",
       "label": "Option",
       "value": "Ganapathi Homam — ₹350"
      },
      {
       "id": "t54",
       "label": "Option",
       "value": "Bhagavathi Seva — ₹500"
      },
      {
       "id": "t55",
       "label": "Option",
       "value": "Chuttuvilakku — ₹2,500"
      },
      {
       "id": "t56",
       "label": "Option",
       "value": "Udayasthamana Pooja — ₹15,000"
      },
      {
       "id": "t57",
       "label": "Option",
       "value": "Annadanam (one day) — ₹5,001"
      },
      {
       "id": "t58",
       "label": "Label",
       "value": "Devotee name"
      },
      {
       "id": "t59",
       "label": "Label",
       "value": "Birth star (nakshatram)"
      },
      {
       "id": "t60",
       "label": "Option",
       "value": "Choose star"
      },
      {
       "id": "t61",
       "label": "Option",
       "value": "Ashwathi"
      },
      {
       "id": "t62",
       "label": "Option",
       "value": "Bharani"
      },
      {
       "id": "t63",
       "label": "Option",
       "value": "Karthika"
      },
      {
       "id": "t64",
       "label": "Option",
       "value": "Rohini"
      },
      {
       "id": "t65",
       "label": "Option",
       "value": "Makayiram"
      },
      {
       "id": "t66",
       "label": "Option",
       "value": "Thiruvathira"
      },
      {
       "id": "t67",
       "label": "Option",
       "value": "Punartham"
      },
      {
       "id": "t68",
       "label": "Option",
       "value": "Pooyam"
      },
      {
       "id": "t69",
       "label": "Option",
       "value": "Ayilyam"
      },
      {
       "id": "t70",
       "label": "Option",
       "value": "Makam"
      },
      {
       "id": "t71",
       "label": "Option",
       "value": "Pooram"
      },
      {
       "id": "t72",
       "label": "Option",
       "value": "Uthram"
      },
      {
       "id": "t73",
       "label": "Option",
       "value": "Atham"
      },
      {
       "id": "t74",
       "label": "Option",
       "value": "Chithira"
      },
      {
       "id": "t75",
       "label": "Option",
       "value": "Chothi"
      },
      {
       "id": "t76",
       "label": "Option",
       "value": "Vishakham"
      },
      {
       "id": "t77",
       "label": "Option",
       "value": "Anizham"
      },
      {
       "id": "t78",
       "label": "Option",
       "value": "Thrikketta"
      },
      {
       "id": "t79",
       "label": "Option",
       "value": "Moolam"
      },
      {
       "id": "t80",
       "label": "Option",
       "value": "Pooradam"
      },
      {
       "id": "t81",
       "label": "Option",
       "value": "Uthradam"
      },
      {
       "id": "t82",
       "label": "Option",
       "value": "Thiruvonam"
      },
      {
       "id": "t83",
       "label": "Option",
       "value": "Avittam"
      },
      {
       "id": "t84",
       "label": "Option",
       "value": "Chathayam"
      },
      {
       "id": "t85",
       "label": "Option",
       "value": "Pooruruttathi"
      },
      {
       "id": "t86",
       "label": "Option",
       "value": "Uthrattathi"
      },
      {
       "id": "t87",
       "label": "Option",
       "value": "Revathi"
      },
      {
       "id": "t88",
       "label": "Label",
       "value": "Date"
      },
      {
       "id": "t89",
       "label": "Label",
       "value": "Count"
      },
      {
       "id": "t90",
       "label": "Label",
       "value": "Prasadam"
      },
      {
       "id": "t91",
       "label": "Option",
       "value": "Collect at temple"
      },
      {
       "id": "t92",
       "label": "Option",
       "value": "Post to my address"
      },
      {
       "id": "t93",
       "label": "Text",
       "value": "Total"
      },
      {
       "id": "t94",
       "label": "Text",
       "value": "₹30"
      },
      {
       "id": "t95",
       "label": "Button",
       "value": "Add to cart"
      }
     ],
     "mediaSlots": []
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
     "title": "Temple store",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"headwrap\"><div class=\"pagehead\"><div class=\"wrap\"><h1 data-wb-text-id=\"t0\">Temple store</h1><p data-wb-text-id=\"t1\">Prasadam, pooja essentials and keepsakes. Every purchase supports the temple's daily rituals and annadanam.</p></div></div><div class=\"kasavu\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc346af078{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc346af078[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc346af078[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc346af078 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc346af078{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc346af078 h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc346af078 h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-75dc346af078 p{margin:0 0 1em}\n.wb-site .wbi-75dc346af078 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc346af078 .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc346af078 *, .wb-site .wbi-75dc346af078 *::before, .wb-site .wbi-75dc346af078 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc346af078 .pagehead{background:var(--mbg);color:var(--ivory);padding:clamp(36px,5cqw,64px) max(5cqw,16px)}\n.wb-site .wbi-75dc346af078 .pagehead h1{color:var(--ivory)}\n.wb-site .wbi-75dc346af078 .pagehead p{max-width:62ch;opacity:.88;margin:0}",
     "scope": "wbi-75dc346af078",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Temple store"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Prasadam, pooja essentials and keepsakes. Every purchase supports the temple's daily rituals and annadanam."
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
     "title": "Prasadam kit",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\"><div class=\"wrap\">\n <div class=\"tools\"><input type=\"search\" placeholder=\"Search the store\" aria-label=\"Search the store\" data-wb-products-search=\"\"><select aria-label=\"Sort\" data-wb-products-sort=\"\"><option value=\"f\" data-wb-text-id=\"t0\">Featured</option><option value=\"lo\" data-wb-text-id=\"t1\">Price: low to high</option><option value=\"hi\" data-wb-text-id=\"t2\">Price: high to low</option></select></div>\n <div class=\"chips\" style=\"margin-bottom:22px\" data-wb-products-chips=\"\"><button class=\"chip\" aria-pressed=\"true\" data-wb-text-id=\"t3\">All</button><button class=\"chip\" aria-pressed=\"false\" data-wb-text-id=\"t4\">Prasadam</button><button class=\"chip\" aria-pressed=\"false\" data-wb-text-id=\"t5\">Lamps &amp; brass</button><button class=\"chip\" aria-pressed=\"false\" data-wb-text-id=\"t6\">Pooja items</button><button class=\"chip\" aria-pressed=\"false\" data-wb-text-id=\"t7\">Apparel</button><button class=\"chip\" aria-pressed=\"false\" data-wb-text-id=\"t8\">Books &amp; calendars</button></div>\n <div class=\"grid\" data-wb-products=\"store\" data-wb-products-group=\"Temple store\"><article class=\"card prod\" data-wb-product-card=\"\"><div class=\"art\" data-wb-product-image=\"\"><svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M30 30h40l8 50H22z\" fill=\"#7a1526\"></path><path d=\"M30 30q20-16 40 0\" stroke=\"#d6a23c\" stroke-width=\"4\" fill=\"none\"></path><circle cx=\"50\" cy=\"56\" r=\"8\" fill=\"#d6a23c\"></circle></svg></div><div class=\"body\"><h3 data-wb-product-name=\"\" data-wb-text-id=\"t9\">Prasadam kit</h3><p data-wb-product-desc=\"\" data-wb-text-id=\"t10\">Kumkum, chandanam, bhasmam and dried flowers from the sreekovil.</p><div class=\"buy\"><span class=\"price\" data-wb-product-price=\"\" data-wb-text-id=\"t11\">₹251</span><button class=\"btn\" style=\"min-height:42px\" type=\"button\" data-wb-product-add=\"\" data-wb-text-id=\"t12\">Add to cart</button></div></div></article><article class=\"card prod\"><div class=\"art\"><svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"26\" y=\"34\" width=\"48\" height=\"44\" rx=\"6\" fill=\"#8a3a22\"></rect><rect x=\"26\" y=\"30\" width=\"48\" height=\"10\" rx=\"4\" fill=\"#d6a23c\"></rect><rect x=\"34\" y=\"50\" width=\"32\" height=\"14\" fill=\"#fbf3e2\"></rect></svg></div><div class=\"body\"><h3 data-wb-text-id=\"t13\">Aravana-style payasam (2 tins)</h3><p data-wb-text-id=\"t14\">Sealed jaggery payasam prepared in the temple kitchen.</p><div class=\"buy\"><span class=\"price\" data-wb-text-id=\"t15\">₹320</span><button class=\"btn\" style=\"min-height:42px\" type=\"button\" data-wb-text-id=\"t16\">Add to cart</button></div></div></article><article class=\"card prod\"><div class=\"art\"><svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M50 14q-6 8 0 14q6-6 0-14z\" fill=\"#ff9a1f\"></path><path d=\"M28 32h44l-6 8H34z\" fill=\"#d6a23c\"></path><rect x=\"46\" y=\"40\" width=\"8\" height=\"30\" fill=\"#b8862b\"></rect><path d=\"M34 86h32l-6-16H40z\" fill=\"#d6a23c\"></path></svg></div><div class=\"body\"><span class=\"tag\" data-wb-text-id=\"t17\">Handcrafted</span><h3 data-wb-text-id=\"t18\">Brass nilavilakku, 12 in</h3><p data-wb-text-id=\"t19\">Five-wick Kerala lamp, hand-polished brass.</p><div class=\"buy\"><span class=\"price\" data-wb-text-id=\"t20\">₹1,850</span><button class=\"btn\" style=\"min-height:42px\" type=\"button\" data-wb-text-id=\"t21\">Add to cart</button></div></div></article><article class=\"card prod\"><div class=\"art\"><svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"30\" y=\"34\" width=\"40\" height=\"48\" rx=\"8\" fill=\"#f1cf7e\"></rect><rect x=\"34\" y=\"26\" width=\"32\" height=\"10\" rx=\"3\" fill=\"#7a1526\"></rect><rect x=\"36\" y=\"50\" width=\"28\" height=\"16\" fill=\"#fbf3e2\"></rect></svg></div><div class=\"body\"><h3 data-wb-text-id=\"t22\">Pure cow ghee for lamps, 500 ml</h3><p data-wb-text-id=\"t23\">For daily lamps and homams.</p><div class=\"buy\"><span class=\"price\" data-wb-text-id=\"t24\">₹420</span><button class=\"btn\" style=\"min-height:42px\" type=\"button\" data-wb-text-id=\"t25\">Add to cart</button></div></div></article><article class=\"card prod\"><div class=\"art\"><svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M50 16q-18 24-10 42q4 10 10 10q6 0 10-10q8-18-10-42z\" fill=\"#ff9a1f\"></path><path d=\"M50 40q-8 12-2 22q2 2 2 2q4-8 0-24z\" fill=\"#ffd56b\"></path><rect x=\"34\" y=\"70\" width=\"32\" height=\"12\" rx=\"3\" fill=\"#7a1526\"></rect></svg></div><div class=\"body\"><h3 data-wb-text-id=\"t26\">Camphor &amp; agarbathi set</h3><p data-wb-text-id=\"t27\">Pure camphor tablets with sandal incense.</p><div class=\"buy\"><span class=\"price\" data-wb-text-id=\"t28\">₹180</span><button class=\"btn\" style=\"min-height:42px\" type=\"button\" data-wb-text-id=\"t29\">Add to cart</button></div></div></article><article class=\"card prod\"><div class=\"art\"><svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"#8a3a22\"><circle cx=\"78.0\" cy=\"46.0\" r=\"5\"></circle><circle cx=\"76.3\" cy=\"55.6\" r=\"5\"></circle><circle cx=\"71.4\" cy=\"64.0\" r=\"5\"></circle><circle cx=\"64.0\" cy=\"70.2\" r=\"5\"></circle><circle cx=\"54.9\" cy=\"73.6\" r=\"5\"></circle><circle cx=\"45.1\" cy=\"73.6\" r=\"5\"></circle><circle cx=\"36.0\" cy=\"70.2\" r=\"5\"></circle><circle cx=\"28.6\" cy=\"64.0\" r=\"5\"></circle><circle cx=\"23.7\" cy=\"55.6\" r=\"5\"></circle><circle cx=\"22.0\" cy=\"46.0\" r=\"5\"></circle><circle cx=\"23.7\" cy=\"36.4\" r=\"5\"></circle><circle cx=\"28.5\" cy=\"28.0\" r=\"5\"></circle><circle cx=\"36.0\" cy=\"21.8\" r=\"5\"></circle><circle cx=\"45.1\" cy=\"18.4\" r=\"5\"></circle><circle cx=\"54.9\" cy=\"18.4\" r=\"5\"></circle><circle cx=\"64.0\" cy=\"21.7\" r=\"5\"></circle><circle cx=\"71.4\" cy=\"28.0\" r=\"5\"></circle><circle cx=\"76.3\" cy=\"36.4\" r=\"5\"></circle></g><path d=\"M50 74v14\" stroke=\"#d6a23c\" stroke-width=\"4\"></path></svg></div><div class=\"body\"><h3 data-wb-text-id=\"t30\">Rudraksha mala</h3><p data-wb-text-id=\"t31\">108-bead mala, energised at the temple.</p><div class=\"buy\"><span class=\"price\" data-wb-text-id=\"t32\">₹699</span><button class=\"btn\" style=\"min-height:42px\" type=\"button\" data-wb-text-id=\"t33\">Add to cart</button></div></div></article><article class=\"card prod\"><div class=\"art\"><svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"22\" y=\"26\" width=\"56\" height=\"52\" rx=\"4\" fill=\"#fbf3e2\" stroke=\"#e2d0aa\"></rect><rect x=\"22\" y=\"64\" width=\"56\" height=\"8\" fill=\"#d6a23c\"></rect><rect x=\"22\" y=\"74\" width=\"56\" height=\"2\" fill=\"#d6a23c\"></rect></svg></div><div class=\"body\"><h3 data-wb-text-id=\"t34\">Kasavu set-mundu</h3><p data-wb-text-id=\"t35\">Handloom cream with gold kasavu border.</p><div class=\"buy\"><span class=\"price\" data-wb-text-id=\"t36\">₹1,450</span><button class=\"btn\" style=\"min-height:42px\" type=\"button\" data-wb-text-id=\"t37\">Add to cart</button></div></div></article><article class=\"card prod\"><div class=\"art\"><svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"26\" y=\"20\" width=\"48\" height=\"62\" rx=\"4\" fill=\"#7a1526\"></rect><rect x=\"32\" y=\"26\" width=\"36\" height=\"50\" fill=\"none\" stroke=\"#d6a23c\" stroke-width=\"2\"></rect><circle cx=\"50\" cy=\"46\" r=\"8\" fill=\"#d6a23c\"></circle></svg></div><div class=\"body\"><h3 data-wb-text-id=\"t38\">Temple calendar 2027</h3><p data-wb-text-id=\"t39\">Festival dates, nakshatrams and auspicious days.</p><div class=\"buy\"><span class=\"price\" data-wb-text-id=\"t40\">₹120</span><button class=\"btn\" style=\"min-height:42px\" type=\"button\" data-wb-text-id=\"t41\">Add to cart</button></div></div></article><article class=\"card prod\"><div class=\"art\"><svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"26\" y=\"20\" width=\"48\" height=\"62\" rx=\"4\" fill=\"#7a1526\"></rect><rect x=\"32\" y=\"26\" width=\"36\" height=\"50\" fill=\"none\" stroke=\"#d6a23c\" stroke-width=\"2\"></rect><circle cx=\"50\" cy=\"46\" r=\"8\" fill=\"#d6a23c\"></circle></svg></div><div class=\"body\"><h3 data-wb-text-id=\"t42\">Devi sthothram book</h3><p data-wb-text-id=\"t43\">Lalitha Sahasranamam and Devi stotras with meanings.</p><div class=\"buy\"><span class=\"price\" data-wb-text-id=\"t44\">₹150</span><button class=\"btn\" style=\"min-height:42px\" type=\"button\" data-wb-text-id=\"t45\">Add to cart</button></div></div></article><article class=\"card prod\"><div class=\"art\"><svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><ellipse cx=\"50\" cy=\"62\" rx=\"22\" ry=\"18\" fill=\"#d6a23c\"></ellipse><path d=\"M70 56l16-10\" stroke=\"#b8862b\" stroke-width=\"5\"></path><rect x=\"44\" y=\"30\" width=\"12\" height=\"16\" fill=\"#b8862b\"></rect><ellipse cx=\"50\" cy=\"30\" rx=\"10\" ry=\"4\" fill=\"#f1cf7e\"></ellipse></svg></div><div class=\"body\"><h3 data-wb-text-id=\"t46\">Brass kindi</h3><p data-wb-text-id=\"t47\">Traditional spouted vessel for pooja water.</p><div class=\"buy\"><span class=\"price\" data-wb-text-id=\"t48\">₹950</span><button class=\"btn\" style=\"min-height:42px\" type=\"button\" data-wb-text-id=\"t49\">Add to cart</button></div></div></article></div>\n <p class=\"note\" hidden=\"\" data-wb-products-empty=\"\" data-wb-text-id=\"t50\">No items match your search.</p>\n <p class=\"note\" style=\"margin-top:18px\" data-wb-text-id=\"t51\">Sample catalogue and prices. Free delivery above ₹999 within India.</p>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc345812bf{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc345812bf[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc345812bf[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc345812bf *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc345812bf{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc345812bf h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc345812bf h3{font-size:21px}\n.wb-site .wbi-75dc345812bf p{margin:0 0 1em}\n.wb-site .wbi-75dc345812bf .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc345812bf .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-75dc345812bf .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-75dc345812bf .btn:hover{background:#5c0f1c}\n.wb-site .wbi-75dc345812bf .btn:focus-visible, .wb-site .wbi-75dc345812bf input:focus-visible, .wb-site .wbi-75dc345812bf select:focus-visible, .wb-site .wbi-75dc345812bf button:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-75dc345812bf .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n.wb-site .wbi-75dc345812bf .grid{display:grid;gap:20px;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr))}\n.wb-site .wbi-75dc345812bf .note{font-size:13.5px;color:var(--muted)}\n.wb-site .wbi-75dc345812bf .price{font-weight:600;color:var(--maroon);white-space:nowrap}\n.wb-site .wbi-75dc345812bf input, .wb-site .wbi-75dc345812bf select{width:100%;font:16px Mukta,sans-serif;padding:10px 12px;min-height:46px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink)}\n.wb-site .wbi-75dc345812bf .chips{display:flex;flex-wrap:wrap;gap:8px}\n.wb-site .wbi-75dc345812bf .chip{min-height:40px;padding:0 16px;border-radius:999px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:500 15px Mukta,sans-serif;cursor:pointer}\n.wb-site .wbi-75dc345812bf .chip[aria-pressed=true]{background:var(--mbg);color:var(--ivory);border-color:var(--mbg)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc345812bf *, .wb-site .wbi-75dc345812bf *::before, .wb-site .wbi-75dc345812bf *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc345812bf .tools{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:22px}\n.wb-site .wbi-75dc345812bf .tools input{max-width:280px}\n.wb-site .wbi-75dc345812bf .tools select{max-width:200px}\n.wb-site .wbi-75dc345812bf .prod{display:flex;flex-direction:column;overflow:hidden}\n.wb-site .wbi-75dc345812bf .prod .art{aspect-ratio:4/3;display:grid;place-items:center;background:#f3e6cc}\n.wb-site .wbi-75dc345812bf .prod .art svg{width:46%;height:auto}\n.wb-site .wbi-75dc345812bf .prod .body{padding:16px 18px 18px;display:flex;flex-direction:column;gap:6px;flex:1}\n.wb-site .wbi-75dc345812bf .prod h3{font-size:19px;margin:0}\n.wb-site .wbi-75dc345812bf .prod p{margin:0;color:var(--muted);font-size:14.5px;flex:1}\n.wb-site .wbi-75dc345812bf .prod .buy{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:8px}\n.wb-site .wbi-75dc345812bf .tag{font-size:12.5px;color:var(--green);font-weight:600}",
     "scope": "wbi-75dc345812bf",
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
       "label": "Button",
       "value": "All"
      },
      {
       "id": "t4",
       "label": "Button",
       "value": "Prasadam"
      },
      {
       "id": "t5",
       "label": "Button",
       "value": "Lamps & brass"
      },
      {
       "id": "t6",
       "label": "Button",
       "value": "Pooja items"
      },
      {
       "id": "t7",
       "label": "Button",
       "value": "Apparel"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Books & calendars"
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Prasadam kit"
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "Kumkum, chandanam, bhasmam and dried flowers from the sreekovil."
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "₹251"
      },
      {
       "id": "t12",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t13",
       "label": "Subheading",
       "value": "Aravana-style payasam (2 tins)"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Sealed jaggery payasam prepared in the temple kitchen."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "₹320"
      },
      {
       "id": "t16",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t17",
       "label": "Text",
       "value": "Handcrafted"
      },
      {
       "id": "t18",
       "label": "Subheading",
       "value": "Brass nilavilakku, 12 in"
      },
      {
       "id": "t19",
       "label": "Paragraph",
       "value": "Five-wick Kerala lamp, hand-polished brass."
      },
      {
       "id": "t20",
       "label": "Text",
       "value": "₹1,850"
      },
      {
       "id": "t21",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t22",
       "label": "Subheading",
       "value": "Pure cow ghee for lamps, 500 ml"
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "For daily lamps and homams."
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "₹420"
      },
      {
       "id": "t25",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t26",
       "label": "Subheading",
       "value": "Camphor & agarbathi set"
      },
      {
       "id": "t27",
       "label": "Paragraph",
       "value": "Pure camphor tablets with sandal incense."
      },
      {
       "id": "t28",
       "label": "Text",
       "value": "₹180"
      },
      {
       "id": "t29",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t30",
       "label": "Subheading",
       "value": "Rudraksha mala"
      },
      {
       "id": "t31",
       "label": "Paragraph",
       "value": "108-bead mala, energised at the temple."
      },
      {
       "id": "t32",
       "label": "Text",
       "value": "₹699"
      },
      {
       "id": "t33",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t34",
       "label": "Subheading",
       "value": "Kasavu set-mundu"
      },
      {
       "id": "t35",
       "label": "Paragraph",
       "value": "Handloom cream with gold kasavu border."
      },
      {
       "id": "t36",
       "label": "Text",
       "value": "₹1,450"
      },
      {
       "id": "t37",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t38",
       "label": "Subheading",
       "value": "Temple calendar 2027"
      },
      {
       "id": "t39",
       "label": "Paragraph",
       "value": "Festival dates, nakshatrams and auspicious days."
      },
      {
       "id": "t40",
       "label": "Text",
       "value": "₹120"
      },
      {
       "id": "t41",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t42",
       "label": "Subheading",
       "value": "Devi sthothram book"
      },
      {
       "id": "t43",
       "label": "Paragraph",
       "value": "Lalitha Sahasranamam and Devi stotras with meanings."
      },
      {
       "id": "t44",
       "label": "Text",
       "value": "₹150"
      },
      {
       "id": "t45",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t46",
       "label": "Subheading",
       "value": "Brass kindi"
      },
      {
       "id": "t47",
       "label": "Paragraph",
       "value": "Traditional spouted vessel for pooja water."
      },
      {
       "id": "t48",
       "label": "Text",
       "value": "₹950"
      },
      {
       "id": "t49",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t50",
       "label": "Paragraph",
       "value": "No items match your search."
      },
      {
       "id": "t51",
       "label": "Paragraph",
       "value": "Sample catalogue and prices. Free delivery above ₹999 within India."
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "festivals": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Festivals & events",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"headwrap\"><div class=\"pagehead\"><div class=\"wrap\"><h1 data-wb-text-id=\"t0\">Festivals &amp; events</h1><p data-wb-text-id=\"t1\">The temple year, from Mandala Kalam to the annual Utsavam. Sponsor a day's rituals or annadanam in your family's name.</p></div></div><div class=\"kasavu\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc342231f6{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc342231f6[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc342231f6[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc342231f6 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc342231f6{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc342231f6 h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc342231f6 h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-75dc342231f6 p{margin:0 0 1em}\n.wb-site .wbi-75dc342231f6 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc342231f6 .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc342231f6 *, .wb-site .wbi-75dc342231f6 *::before, .wb-site .wbi-75dc342231f6 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc342231f6 .pagehead{background:var(--mbg);color:var(--ivory);padding:clamp(36px,5cqw,64px) max(5cqw,16px)}\n.wb-site .wbi-75dc342231f6 .pagehead h1{color:var(--ivory)}\n.wb-site .wbi-75dc342231f6 .pagehead p{max-width:62ch;opacity:.88;margin:0}",
     "scope": "wbi-75dc342231f6",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Festivals & events"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "The temple year, from Mandala Kalam to the annual Utsavam. Sponsor a day's rituals or annadanam in your family's name."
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
     "title": "Mandala Pooja",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\"><div class=\"wrap\">\n \n <div style=\"display:grid;gap:14px\" data-wb-festivals=\"\"><div class=\"card ev\" data-wb-festival=\"\"><div class=\"d\"><b data-wb-festival-day=\"\">26</b><small data-wb-festival-month=\"\">Dec 2026</small></div><div><h3 data-wb-festival-name=\"\">Mandala Pooja</h3><p data-wb-festival-desc=\"\">Close of the 41-day Mandala season with special poojas and Bhagavathi Seva.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/poojas?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-festival-button=\"\">Sponsor ₹5,001</a></div></div><div class=\"card ev\" data-wb-festival=\"\"><div class=\"d\"><b data-wb-festival-day=\"\">14</b><small data-wb-festival-month=\"\">Jan 2027</small></div><div><h3 data-wb-festival-name=\"\">Makaravilakku</h3><p data-wb-festival-desc=\"\">Lamps lit through the temple on Makara Sankranti evening.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/poojas?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-festival-button=\"\">Sponsor ₹2,500</a></div></div><div class=\"card ev\" data-wb-festival=\"\"><div class=\"d\"><b data-wb-festival-day=\"\">12</b><small data-wb-festival-month=\"\">Feb 2027</small></div><div><h3 data-wb-festival-name=\"\">Annual Utsavam · Kodiyettam</h3><p data-wb-festival-desc=\"\">Flag hoisting begins eight days of festival, with Seeveli and cultural programmes.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/poojas?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-festival-button=\"\">Sponsor ₹10,001</a></div></div><div class=\"card ev\" data-wb-festival=\"\"><div class=\"d\"><b data-wb-festival-day=\"\">19</b><small data-wb-festival-month=\"\">Feb 2027</small></div><div><h3 data-wb-festival-name=\"\">Utsavam · Aarattu</h3><p data-wb-festival-desc=\"\">Holy procession to the temple pond and Aarattu; annadanam for all.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/poojas?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-festival-button=\"\">Sponsor ₹10,001</a></div></div><div class=\"card ev\" data-wb-festival=\"\"><div class=\"d\"><b data-wb-festival-day=\"\">21</b><small data-wb-festival-month=\"\">Mar 2027</small></div><div><h3 data-wb-festival-name=\"\">Free health camp</h3><p data-wb-festival-desc=\"\">General medicine and eye check-up in the temple auditorium.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/poojas?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-festival-button=\"\">Sponsor ₹1,001</a></div></div><div class=\"card ev\" data-wb-festival=\"\"><div class=\"d\"><b data-wb-festival-day=\"\">15</b><small data-wb-festival-month=\"\">Apr 2027</small></div><div><h3 data-wb-festival-name=\"\">Vishu Kani darshan</h3><p data-wb-festival-desc=\"\">Vishukkani from early morning; kaineettam for children.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/poojas?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-festival-button=\"\">Sponsor ₹1,001</a></div></div><div class=\"card ev\" data-wb-festival=\"\"><div class=\"d\"><b data-wb-festival-day=\"\">8</b><small data-wb-festival-month=\"\">Oct 2027</small></div><div><h3 data-wb-festival-name=\"\">Navaratri begins</h3><p data-wb-festival-desc=\"\">Nine nights of Devi worship and music concerts.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/poojas?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-festival-button=\"\">Sponsor ₹2,501</a></div></div><div class=\"card ev\" data-wb-festival=\"\"><div class=\"d\"><b data-wb-festival-day=\"\">16</b><small data-wb-festival-month=\"\">Oct 2027</small></div><div><h3 data-wb-festival-name=\"\">Vidyarambham</h3><p data-wb-festival-desc=\"\">Initiation of children into letters on Vijayadashami.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/poojas?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-festival-button=\"\">Sponsor ₹501</a></div></div></div>\n <p class=\"note\" style=\"margin-top:14px\" data-wb-text-id=\"t40\">Sample dates — confirm against the temple's panchangam each year.</p>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc34e7252b{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc34e7252b[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc34e7252b[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc34e7252b *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc34e7252b{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc34e7252b h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc34e7252b h3{font-size:21px}\n.wb-site .wbi-75dc34e7252b a{color:var(--maroon)}\n.wb-site .wbi-75dc34e7252b p{margin:0 0 1em}\n.wb-site .wbi-75dc34e7252b .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc34e7252b .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-75dc34e7252b .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-75dc34e7252b .btn:hover{background:#5c0f1c}\n.wb-site .wbi-75dc34e7252b .btn:focus-visible, .wb-site .wbi-75dc34e7252b a:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-75dc34e7252b .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n.wb-site .wbi-75dc34e7252b .note{font-size:13.5px;color:var(--muted)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc34e7252b *, .wb-site .wbi-75dc34e7252b *::before, .wb-site .wbi-75dc34e7252b *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc34e7252b .ev{display:grid;grid-template-columns:96px minmax(0,1fr) auto;gap:18px;padding:20px;align-items:center}\n.wb-site .wbi-75dc34e7252b .ev .d{background:var(--mbg);color:var(--ivory);border-radius:12px;text-align:center;padding:10px 6px}\n.wb-site .wbi-75dc34e7252b .ev .d b{display:block;font:400 32px/1 Marcellus,serif;color:#f1cf7e}\n.wb-site .wbi-75dc34e7252b .ev .d small{font-size:13px}\n.wb-site .wbi-75dc34e7252b .ev h3{margin:0 0 4px}\n.wb-site .wbi-75dc34e7252b .ev p{margin:0;color:var(--muted);font-size:15px}\n.wb-site .wbi-75dc34e7252b .ev .acts{display:flex;flex-direction:column;gap:8px}\n@container wb-site (max-width:700px){.wb-site .wbi-75dc34e7252b .ev{grid-template-columns:76px minmax(0,1fr)}\n.wb-site .wbi-75dc34e7252b .ev .acts{grid-column:1/-1;flex-direction:row;flex-wrap:wrap}}",
     "scope": "wbi-75dc34e7252b",
     "texts": [
      {
       "id": "t40",
       "label": "Paragraph",
       "value": "Sample dates — confirm against the temple's panchangam each year."
      }
     ],
     "mediaSlots": []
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
     "title": "Gallery",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"headwrap\"><div class=\"pagehead\"><div class=\"wrap\"><h1 data-wb-text-id=\"t0\">Gallery</h1><p data-wb-text-id=\"t1\">Moments from daily worship, festivals and community life at the temple.</p></div></div><div class=\"kasavu\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc345ec1d4{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc345ec1d4[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc345ec1d4[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc345ec1d4 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc345ec1d4{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc345ec1d4 h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc345ec1d4 h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-75dc345ec1d4 p{margin:0 0 1em}\n.wb-site .wbi-75dc345ec1d4 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc345ec1d4 .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc345ec1d4 *, .wb-site .wbi-75dc345ec1d4 *::before, .wb-site .wbi-75dc345ec1d4 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc345ec1d4 .pagehead{background:var(--mbg);color:var(--ivory);padding:clamp(36px,5cqw,64px) max(5cqw,16px)}\n.wb-site .wbi-75dc345ec1d4 .pagehead h1{color:var(--ivory)}\n.wb-site .wbi-75dc345ec1d4 .pagehead p{max-width:62ch;opacity:.88;margin:0}",
     "scope": "wbi-75dc345ec1d4",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Gallery"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Moments from daily worship, festivals and community life at the temple."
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
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\"><div class=\"wrap\">\n \n <div class=\"gal\" id=\"gGrid\"><div class=\"gi\"><img src=\"{{TEMPLE_ASSETS}}/gallery/sreekovil-dawn.svg\" alt=\"Sreekovil at dawn\" data-wb-media-key=\"m0\"><span data-wb-text-id=\"t0\">Sreekovil at dawn</span></div><div class=\"gi\"><img src=\"{{TEMPLE_ASSETS}}/gallery/deepasthambham-lit.svg\" alt=\"Deepasthambham lit\" data-wb-media-key=\"m1\"><span data-wb-text-id=\"t1\">Deepasthambham lit</span></div><div class=\"gi\"><img src=\"{{TEMPLE_ASSETS}}/gallery/chuttuvilakku-night.svg\" alt=\"Chuttuvilakku night\" data-wb-media-key=\"m2\"><span data-wb-text-id=\"t2\">Chuttuvilakku night</span></div><div class=\"gi\"><img src=\"{{TEMPLE_ASSETS}}/gallery/flower-offerings.svg\" alt=\"Flower offerings\" data-wb-media-key=\"m3\"><span data-wb-text-id=\"t3\">Flower offerings</span></div><div class=\"gi\"><img src=\"{{TEMPLE_ASSETS}}/gallery/utsavam-procession.svg\" alt=\"Utsavam procession\" data-wb-media-key=\"m4\"><span data-wb-text-id=\"t4\">Utsavam procession</span></div><div class=\"gi\"><img src=\"{{TEMPLE_ASSETS}}/gallery/morning-pooja.svg\" alt=\"Morning pooja\" data-wb-media-key=\"m5\"><span data-wb-text-id=\"t5\">Morning pooja</span></div><div class=\"gi\"><img src=\"{{TEMPLE_ASSETS}}/gallery/annadanam-hall.svg\" alt=\"Annadanam hall\" data-wb-media-key=\"m6\"><span data-wb-text-id=\"t6\">Annadanam hall</span></div><div class=\"gi\"><img src=\"{{TEMPLE_ASSETS}}/gallery/temple-pond.svg\" alt=\"Temple pond\" data-wb-media-key=\"m7\"><span data-wb-text-id=\"t7\">Temple pond</span></div><div class=\"gi\"><img src=\"{{TEMPLE_ASSETS}}/gallery/navaratri-kolu.svg\" alt=\"Navaratri kolu\" data-wb-media-key=\"m8\"><span data-wb-text-id=\"t8\">Navaratri kolu</span></div></div>\n <p class=\"note\" style=\"margin-top:14px\" data-wb-text-id=\"t9\">Illustrated placeholders — replace with the temple's own photographs.</p>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc34e9e6fd{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc34e9e6fd[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc34e9e6fd[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc34e9e6fd *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc34e9e6fd{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc34e9e6fd p{margin:0 0 1em}\n.wb-site .wbi-75dc34e9e6fd .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc34e9e6fd .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-75dc34e9e6fd .note{font-size:13.5px;color:var(--muted)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc34e9e6fd *, .wb-site .wbi-75dc34e9e6fd *::before, .wb-site .wbi-75dc34e9e6fd *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc34e9e6fd .gal img{width:100%;height:100%;object-fit:cover;display:block}\n.wb-site .wbi-75dc34e9e6fd .gal{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr))}\n.wb-site .wbi-75dc34e9e6fd .gal .gi{all:unset;cursor:pointer;border-radius:14px;overflow:hidden;display:block;position:relative;aspect-ratio:1}\n.wb-site .wbi-75dc34e9e6fd .gal .gi:focus-visible{outline:3px solid var(--goldf)}\n.wb-site .wbi-75dc34e9e6fd .gal span{position:absolute;left:0;right:0;bottom:0;padding:24px 14px 12px;color:#fff;background:linear-gradient(transparent,#000a);font-weight:500}",
     "scope": "wbi-75dc34e9e6fd",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Sreekovil at dawn"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "Deepasthambham lit"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Chuttuvilakku night"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Flower offerings"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Utsavam procession"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Morning pooja"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Annadanam hall"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Temple pond"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Navaratri kolu"
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "Illustrated placeholders — replace with the temple's own photographs."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{TEMPLE_ASSETS}}/gallery/sreekovil-dawn.svg",
       "alt": "Sreekovil at dawn"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{TEMPLE_ASSETS}}/gallery/deepasthambham-lit.svg",
       "alt": "Deepasthambham lit"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{TEMPLE_ASSETS}}/gallery/chuttuvilakku-night.svg",
       "alt": "Chuttuvilakku night"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{TEMPLE_ASSETS}}/gallery/flower-offerings.svg",
       "alt": "Flower offerings"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{TEMPLE_ASSETS}}/gallery/utsavam-procession.svg",
       "alt": "Utsavam procession"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{TEMPLE_ASSETS}}/gallery/morning-pooja.svg",
       "alt": "Morning pooja"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{TEMPLE_ASSETS}}/gallery/annadanam-hall.svg",
       "alt": "Annadanam hall"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{TEMPLE_ASSETS}}/gallery/temple-pond.svg",
       "alt": "Temple pond"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{TEMPLE_ASSETS}}/gallery/navaratri-kolu.svg",
       "alt": "Navaratri kolu"
      }
     ]
    }
   }
  ],
  "donate": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Donate & community",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"headwrap\"><div class=\"pagehead\"><div class=\"wrap\"><h1 data-wb-text-id=\"t0\">Donate &amp; community</h1><p data-wb-text-id=\"t1\">The temple serves beyond its walls — feeding devotees, supporting students and caring for the village. Every offering is recorded and acknowledged.</p></div></div><div class=\"kasavu\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc34f2331e{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc34f2331e[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc34f2331e[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc34f2331e *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc34f2331e{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc34f2331e h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc34f2331e h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-75dc34f2331e p{margin:0 0 1em}\n.wb-site .wbi-75dc34f2331e .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc34f2331e .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc34f2331e *, .wb-site .wbi-75dc34f2331e *::before, .wb-site .wbi-75dc34f2331e *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc34f2331e .pagehead{background:var(--mbg);color:var(--ivory);padding:clamp(36px,5cqw,64px) max(5cqw,16px)}\n.wb-site .wbi-75dc34f2331e .pagehead h1{color:var(--ivory)}\n.wb-site .wbi-75dc34f2331e .pagehead p{max-width:62ch;opacity:.88;margin:0}",
     "scope": "wbi-75dc34f2331e",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Donate & community"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "The temple serves beyond its walls — feeding devotees, supporting students and caring for the village. Every offering is recorded and acknowledged."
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
     "title": "Community programmes",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\"><div class=\"wrap dn\">\n <div>\n  <h2 data-wb-text-id=\"t0\">Community programmes</h2>\n  <p class=\"note\" data-wb-text-id=\"t1\">Sample programmes and figures.</p>\n  <div class=\"prog\" data-wb-programmes=\"\"><div class=\"card\" data-wb-programme=\"\"><h3 style=\"margin:0\" data-wb-programme-title=\"\">Annadanam</h3><p style=\"margin:2px 0 0;color:var(--muted);font-size:15px\" data-wb-programme-desc=\"\">Free noon meal for devotees and families in need.</p><div class=\"bar\"><i style=\"width:80%\" data-wb-programme-bar=\"\"></i></div><small class=\"note\" data-wb-programme-figure=\"\">3,200 of 4,000 meals this month</small></div><div class=\"card\" data-wb-programme=\"\"><h3 style=\"margin:0\" data-wb-programme-title=\"\">Vidya scholarships</h3><p style=\"margin:2px 0 0;color:var(--muted);font-size:15px\" data-wb-programme-desc=\"\">Fees and books for students from the village.</p><div class=\"bar\"><i style=\"width:76%\" data-wb-programme-bar=\"\"></i></div><small class=\"note\" data-wb-programme-figure=\"\">38 of 50 students supported</small></div><div class=\"card\" data-wb-programme=\"\"><h3 style=\"margin:0\" data-wb-programme-title=\"\">Health camps</h3><p style=\"margin:2px 0 0;color:var(--muted);font-size:15px\" data-wb-programme-desc=\"\">Quarterly medical camps with local doctors.</p><div class=\"bar\"><i style=\"width:75%\" data-wb-programme-bar=\"\"></i></div><small class=\"note\" data-wb-programme-figure=\"\">3 of 4 camps this year</small></div><div class=\"card\" data-wb-programme=\"\"><h3 style=\"margin:0\" data-wb-programme-title=\"\">Kavu conservation</h3><p style=\"margin:2px 0 0;color:var(--muted);font-size:15px\" data-wb-programme-desc=\"\">Protecting the sacred grove and pond.</p><div class=\"bar\"><i style=\"width:62%\" data-wb-programme-bar=\"\"></i></div><small class=\"note\" data-wb-programme-figure=\"\">62 of 100 % of plan done</small></div></div>\n  <div class=\"card\" style=\"padding:22px;margin-top:24px\">\n   <h3 style=\"color:var(--maroon)\" data-wb-text-id=\"t14\">Volunteer with the temple</h3>\n   <form id=\"volForm\" class=\"row2\" style=\"align-items:end\" data-wb-imported-form=\"\" data-wb-form-index=\"0\">\n    <div class=\"field\"><label for=\"vName\" data-wb-text-id=\"t15\">Name</label><input id=\"vName\" required=\"\" name=\"name\"></div>\n    <div class=\"field\"><label for=\"vPhone\" data-wb-text-id=\"t16\">Phone</label><input id=\"vPhone\" type=\"tel\" required=\"\" name=\"phone\"></div>\n    <div class=\"field\"><label for=\"vArea\" data-wb-text-id=\"t17\">I can help with</label><select id=\"vArea\" name=\"help_with\"><option data-wb-text-id=\"t18\">Festival arrangements</option><option data-wb-text-id=\"t19\">Annadanam kitchen</option><option data-wb-text-id=\"t20\">Health camps</option><option data-wb-text-id=\"t21\">Teaching / tuition</option></select></div>\n    <div class=\"field\"><button class=\"btn\" style=\"width:100%\" type=\"submit\" data-wb-text-id=\"t22\">Register</button></div>\n   <input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form>\n   \n  </div>\n </div>\n <form class=\"card book\" id=\"donForm\" style=\"padding:22px;border-top:5px solid var(--goldf)\" data-wb-booking=\"\" data-wb-booking-group=\"Donations\">\n  <h3 style=\"color:var(--maroon)\" data-wb-text-id=\"t23\">Make an offering</h3>\n  <div class=\"field\"><label for=\"dPurpose\" data-wb-text-id=\"t24\">Purpose</label><select id=\"dPurpose\" data-wb-booking-product=\"\"><option data-wb-text-id=\"t25\">Annadanam</option><option data-wb-text-id=\"t26\">Temple renovation</option><option data-wb-text-id=\"t27\">Education fund</option><option data-wb-text-id=\"t28\">Gosala (cow shelter)</option><option data-wb-text-id=\"t29\">Medical aid</option><option data-wb-text-id=\"t30\">General fund</option></select></div>\n  <label data-wb-text-id=\"t31\">Amount</label><div class=\"chips\" id=\"dAmts\" style=\"margin-bottom:10px\" data-wb-booking-chips=\"\"><button type=\"button\" class=\"chip\" aria-pressed=\"false\" data-wb-text-id=\"t32\">₹501</button><button type=\"button\" class=\"chip\" aria-pressed=\"true\" data-wb-text-id=\"t33\">₹1,001</button><button type=\"button\" class=\"chip\" aria-pressed=\"false\" data-wb-text-id=\"t34\">₹2,501</button><button type=\"button\" class=\"chip\" aria-pressed=\"false\" data-wb-text-id=\"t35\">₹5,001</button><button type=\"button\" class=\"chip\" aria-pressed=\"false\" data-wb-text-id=\"t36\">₹10,001</button></div>\n  \n  <div class=\"field\"><label for=\"dName\" data-wb-text-id=\"t37\">Offered in the name of</label><input id=\"dName\" required=\"\" data-wb-booking-note=\"In the name of\"></div>\n  <div class=\"field\"><label for=\"dStar\" data-wb-text-id=\"t38\">Birth star (optional)</label><select id=\"dStar\" data-wb-booking-note=\"Birth star\"><option value=\"\">—</option><option data-wb-text-id=\"t39\">Ashwathi</option><option data-wb-text-id=\"t40\">Bharani</option><option data-wb-text-id=\"t41\">Karthika</option><option data-wb-text-id=\"t42\">Rohini</option><option data-wb-text-id=\"t43\">Makayiram</option><option data-wb-text-id=\"t44\">Thiruvathira</option><option data-wb-text-id=\"t45\">Punartham</option><option data-wb-text-id=\"t46\">Pooyam</option><option data-wb-text-id=\"t47\">Ayilyam</option><option data-wb-text-id=\"t48\">Makam</option><option data-wb-text-id=\"t49\">Pooram</option><option data-wb-text-id=\"t50\">Uthram</option><option data-wb-text-id=\"t51\">Atham</option><option data-wb-text-id=\"t52\">Chithira</option><option data-wb-text-id=\"t53\">Chothi</option><option data-wb-text-id=\"t54\">Vishakham</option><option data-wb-text-id=\"t55\">Anizham</option><option data-wb-text-id=\"t56\">Thrikketta</option><option data-wb-text-id=\"t57\">Moolam</option><option data-wb-text-id=\"t58\">Pooradam</option><option data-wb-text-id=\"t59\">Uthradam</option><option data-wb-text-id=\"t60\">Thiruvonam</option><option data-wb-text-id=\"t61\">Avittam</option><option data-wb-text-id=\"t62\">Chathayam</option><option data-wb-text-id=\"t63\">Pooruruttathi</option><option data-wb-text-id=\"t64\">Uthrattathi</option><option data-wb-text-id=\"t65\">Revathi</option></select></div>\n  <button class=\"btn\" style=\"width:100%\" type=\"submit\" data-wb-text-id=\"t66\">Add donation to cart</button>\n </form>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc340b9348{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc340b9348[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc340b9348[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc340b9348 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc340b9348{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc340b9348 h2, .wb-site .wbi-75dc340b9348 h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc340b9348 h2{font-size:clamp(28px,3.6cqw,40px);color:var(--maroon)}\n.wb-site .wbi-75dc340b9348 h3{font-size:21px}\n.wb-site .wbi-75dc340b9348 p{margin:0 0 1em}\n.wb-site .wbi-75dc340b9348 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc340b9348 .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-75dc340b9348 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-75dc340b9348 .btn:hover{background:#5c0f1c}\n.wb-site .wbi-75dc340b9348 .btn:focus-visible, .wb-site .wbi-75dc340b9348 input:focus-visible, .wb-site .wbi-75dc340b9348 select:focus-visible, .wb-site .wbi-75dc340b9348 button:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-75dc340b9348 .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n.wb-site .wbi-75dc340b9348 .note{font-size:13.5px;color:var(--muted)}\n.wb-site .wbi-75dc340b9348 label{display:block;font-weight:500;font-size:14.5px;margin:0 0 4px}\n.wb-site .wbi-75dc340b9348 input, .wb-site .wbi-75dc340b9348 select{width:100%;font:16px Mukta,sans-serif;padding:10px 12px;min-height:46px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink)}\n.wb-site .wbi-75dc340b9348 .field{margin-bottom:14px}\n.wb-site .wbi-75dc340b9348 .row2{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr))}\n.wb-site .wbi-75dc340b9348 .chips{display:flex;flex-wrap:wrap;gap:8px}\n.wb-site .wbi-75dc340b9348 .chip{min-height:40px;padding:0 16px;border-radius:999px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:500 15px Mukta,sans-serif;cursor:pointer}\n.wb-site .wbi-75dc340b9348 .chip[aria-pressed=true]{background:var(--mbg);color:var(--ivory);border-color:var(--mbg)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc340b9348 *, .wb-site .wbi-75dc340b9348 *::before, .wb-site .wbi-75dc340b9348 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc340b9348 .book{position:sticky;top:96px;padding:22px;border-top:5px solid var(--goldf)}\n@container wb-site (max-width:900px){.wb-site .wbi-75dc340b9348 .book{position:static}}\n.wb-site .wbi-75dc340b9348 .dn{display:grid;grid-template-columns:minmax(0,1fr) 400px;gap:28px;align-items:start}\n.wb-site .wbi-75dc340b9348 .prog{display:grid;gap:16px}\n.wb-site .wbi-75dc340b9348 .prog .card{padding:20px}\n.wb-site .wbi-75dc340b9348 .bar{height:10px;border-radius:5px;background:var(--line);overflow:hidden;margin:10px 0 6px}\n.wb-site .wbi-75dc340b9348 .bar i{display:block;height:100%;background:var(--green)}\n@container wb-site (max-width:900px){.wb-site .wbi-75dc340b9348 .dn{grid-template-columns:1fr}}",
     "scope": "wbi-75dc340b9348",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Community programmes"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Sample programmes and figures."
      },
      {
       "id": "t14",
       "label": "Subheading",
       "value": "Volunteer with the temple"
      },
      {
       "id": "t15",
       "label": "Label",
       "value": "Name"
      },
      {
       "id": "t16",
       "label": "Label",
       "value": "Phone"
      },
      {
       "id": "t17",
       "label": "Label",
       "value": "I can help with"
      },
      {
       "id": "t18",
       "label": "Option",
       "value": "Festival arrangements"
      },
      {
       "id": "t19",
       "label": "Option",
       "value": "Annadanam kitchen"
      },
      {
       "id": "t20",
       "label": "Option",
       "value": "Health camps"
      },
      {
       "id": "t21",
       "label": "Option",
       "value": "Teaching / tuition"
      },
      {
       "id": "t22",
       "label": "Button",
       "value": "Register"
      },
      {
       "id": "t23",
       "label": "Subheading",
       "value": "Make an offering"
      },
      {
       "id": "t24",
       "label": "Label",
       "value": "Purpose"
      },
      {
       "id": "t25",
       "label": "Option",
       "value": "Annadanam"
      },
      {
       "id": "t26",
       "label": "Option",
       "value": "Temple renovation"
      },
      {
       "id": "t27",
       "label": "Option",
       "value": "Education fund"
      },
      {
       "id": "t28",
       "label": "Option",
       "value": "Gosala (cow shelter)"
      },
      {
       "id": "t29",
       "label": "Option",
       "value": "Medical aid"
      },
      {
       "id": "t30",
       "label": "Option",
       "value": "General fund"
      },
      {
       "id": "t31",
       "label": "Label",
       "value": "Amount"
      },
      {
       "id": "t32",
       "label": "Button",
       "value": "₹501"
      },
      {
       "id": "t33",
       "label": "Button",
       "value": "₹1,001"
      },
      {
       "id": "t34",
       "label": "Button",
       "value": "₹2,501"
      },
      {
       "id": "t35",
       "label": "Button",
       "value": "₹5,001"
      },
      {
       "id": "t36",
       "label": "Button",
       "value": "₹10,001"
      },
      {
       "id": "t37",
       "label": "Label",
       "value": "Offered in the name of"
      },
      {
       "id": "t38",
       "label": "Label",
       "value": "Birth star (optional)"
      },
      {
       "id": "t39",
       "label": "Option",
       "value": "Ashwathi"
      },
      {
       "id": "t40",
       "label": "Option",
       "value": "Bharani"
      },
      {
       "id": "t41",
       "label": "Option",
       "value": "Karthika"
      },
      {
       "id": "t42",
       "label": "Option",
       "value": "Rohini"
      },
      {
       "id": "t43",
       "label": "Option",
       "value": "Makayiram"
      },
      {
       "id": "t44",
       "label": "Option",
       "value": "Thiruvathira"
      },
      {
       "id": "t45",
       "label": "Option",
       "value": "Punartham"
      },
      {
       "id": "t46",
       "label": "Option",
       "value": "Pooyam"
      },
      {
       "id": "t47",
       "label": "Option",
       "value": "Ayilyam"
      },
      {
       "id": "t48",
       "label": "Option",
       "value": "Makam"
      },
      {
       "id": "t49",
       "label": "Option",
       "value": "Pooram"
      },
      {
       "id": "t50",
       "label": "Option",
       "value": "Uthram"
      },
      {
       "id": "t51",
       "label": "Option",
       "value": "Atham"
      },
      {
       "id": "t52",
       "label": "Option",
       "value": "Chithira"
      },
      {
       "id": "t53",
       "label": "Option",
       "value": "Chothi"
      },
      {
       "id": "t54",
       "label": "Option",
       "value": "Vishakham"
      },
      {
       "id": "t55",
       "label": "Option",
       "value": "Anizham"
      },
      {
       "id": "t56",
       "label": "Option",
       "value": "Thrikketta"
      },
      {
       "id": "t57",
       "label": "Option",
       "value": "Moolam"
      },
      {
       "id": "t58",
       "label": "Option",
       "value": "Pooradam"
      },
      {
       "id": "t59",
       "label": "Option",
       "value": "Uthradam"
      },
      {
       "id": "t60",
       "label": "Option",
       "value": "Thiruvonam"
      },
      {
       "id": "t61",
       "label": "Option",
       "value": "Avittam"
      },
      {
       "id": "t62",
       "label": "Option",
       "value": "Chathayam"
      },
      {
       "id": "t63",
       "label": "Option",
       "value": "Pooruruttathi"
      },
      {
       "id": "t64",
       "label": "Option",
       "value": "Uthrattathi"
      },
      {
       "id": "t65",
       "label": "Option",
       "value": "Revathi"
      },
      {
       "id": "t66",
       "label": "Button",
       "value": "Add donation to cart"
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
     "title": "Contact & directions",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"headwrap\"><div class=\"pagehead\"><div class=\"wrap\"><h1 data-wb-text-id=\"t0\">Contact &amp; directions</h1><p data-wb-text-id=\"t1\">Questions about bookings, prasadam delivery or festival sponsorship — the temple office will help.</p></div></div><div class=\"kasavu\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc348af0e8{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc348af0e8[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc348af0e8[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc348af0e8 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc348af0e8{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc348af0e8 h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc348af0e8 h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-75dc348af0e8 p{margin:0 0 1em}\n.wb-site .wbi-75dc348af0e8 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc348af0e8 .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc348af0e8 *, .wb-site .wbi-75dc348af0e8 *::before, .wb-site .wbi-75dc348af0e8 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc348af0e8 .pagehead{background:var(--mbg);color:var(--ivory);padding:clamp(36px,5cqw,64px) max(5cqw,16px)}\n.wb-site .wbi-75dc348af0e8 .pagehead h1{color:var(--ivory)}\n.wb-site .wbi-75dc348af0e8 .pagehead p{max-width:62ch;opacity:.88;margin:0}",
     "scope": "wbi-75dc348af0e8",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Contact & directions"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Questions about bookings, prasadam delivery or festival sponsorship — the temple office will help."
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
     "title": "How to reach",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\"><div class=\"wrap two\">\n <div>\n  <img class=\"map\" src=\"{{TEMPLE_ASSETS}}/map.svg\" alt=\"Map to the temple\" data-wb-media-key=\"m0\">\n  <p class=\"note\" style=\"margin-top:8px\" data-wb-text-id=\"t0\">Map placeholder — embed the temple's Google Maps location when deploying.</p>\n  <h3 style=\"margin-top:24px\" data-wb-text-id=\"t1\">How to reach</h3>\n  <table><tbody>\n   <tr><td class=\"t\" data-wb-text-id=\"t2\">By rail</td><td data-wb-text-id=\"t3\">Nearest railway station — to be added</td></tr>\n   <tr><td class=\"t\" data-wb-text-id=\"t4\">By bus</td><td data-wb-text-id=\"t5\">Nearest bus stand — to be added</td></tr>\n   <tr><td class=\"t\" data-wb-text-id=\"t6\">By air</td><td data-wb-text-id=\"t7\">Nearest airport — to be added</td></tr>\n  </tbody></table>\n </div>\n <div>\n  <div class=\"card\" style=\"padding:22px;margin-bottom:20px\">\n   <h3 style=\"color:var(--maroon)\" data-wb-text-id=\"t8\">Temple office</h3>\n   <p style=\"margin:0\" data-wb-text-id=\"t9\">Kokkaranikavu Sri Durga Devi Temple<br>Address — to be added, Kerala<br>Phone: <b data-wb-text-id=\"t10\">to be added</b><br>Email: <b data-wb-text-id=\"t11\">to be added</b><br>Office hours: 7:00 am – 12:00 pm, 4:00 pm – 7:30 pm</p>\n  </div>\n  <form class=\"card\" id=\"cForm\" style=\"padding:22px\" data-wb-imported-form=\"\" data-wb-form-index=\"0\">\n   <h3 style=\"color:var(--maroon)\" data-wb-text-id=\"t12\">Send a message</h3>\n   <div class=\"row2\"><div class=\"field\"><label for=\"cName\" data-wb-text-id=\"t13\">Name</label><input id=\"cName\" required=\"\" name=\"name\"></div><div class=\"field\"><label for=\"cMail\" data-wb-text-id=\"t14\">Email</label><input id=\"cMail\" type=\"email\" required=\"\" name=\"email\"></div></div>\n   <div class=\"field\"><label for=\"cTopic\" data-wb-text-id=\"t15\">Topic</label><select id=\"cTopic\" name=\"topic\"><option data-wb-text-id=\"t16\">Pooja booking</option><option data-wb-text-id=\"t17\">Store order</option><option data-wb-text-id=\"t18\">Festival sponsorship</option><option data-wb-text-id=\"t19\">Donations &amp; receipts</option><option data-wb-text-id=\"t20\">Other</option></select></div>\n   <div class=\"field\"><label for=\"cMsg\" data-wb-text-id=\"t21\">Message</label><textarea id=\"cMsg\" rows=\"4\" required=\"\" name=\"message\"></textarea></div>\n   <button class=\"btn\" type=\"submit\" data-wb-text-id=\"t22\">Send message</button>\n   \n  <input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form>\n </div>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-75dc34f9be23{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-75dc34f9be23[data-theme=light]{color-scheme:light}\n.wb-site .wbi-75dc34f9be23[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-75dc34f9be23 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-75dc34f9be23{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-75dc34f9be23 h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-75dc34f9be23 h3{font-size:21px}\n.wb-site .wbi-75dc34f9be23 p{margin:0 0 1em}\n.wb-site .wbi-75dc34f9be23 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-75dc34f9be23 .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-75dc34f9be23 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-75dc34f9be23 .btn:hover{background:#5c0f1c}\n.wb-site .wbi-75dc34f9be23 .btn:focus-visible, .wb-site .wbi-75dc34f9be23 input:focus-visible, .wb-site .wbi-75dc34f9be23 select:focus-visible, .wb-site .wbi-75dc34f9be23 textarea:focus-visible, .wb-site .wbi-75dc34f9be23 button:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-75dc34f9be23 .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n.wb-site .wbi-75dc34f9be23 .note{font-size:13.5px;color:var(--muted)}\n.wb-site .wbi-75dc34f9be23 label{display:block;font-weight:500;font-size:14.5px;margin:0 0 4px}\n.wb-site .wbi-75dc34f9be23 input, .wb-site .wbi-75dc34f9be23 select, .wb-site .wbi-75dc34f9be23 textarea{width:100%;font:16px Mukta,sans-serif;padding:10px 12px;min-height:46px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink)}\n.wb-site .wbi-75dc34f9be23 .field{margin-bottom:14px}\n.wb-site .wbi-75dc34f9be23 .row2{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr))}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-75dc34f9be23 *, .wb-site .wbi-75dc34f9be23 *::before, .wb-site .wbi-75dc34f9be23 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-75dc34f9be23 img.map{aspect-ratio:15/8;object-fit:cover}\n.wb-site .wbi-75dc34f9be23 .two{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:clamp(24px,4cqw,56px)}\n.wb-site .wbi-75dc34f9be23 table{width:100%;border-collapse:collapse}\n.wb-site .wbi-75dc34f9be23 td{padding:11px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}\n.wb-site .wbi-75dc34f9be23 td.t{white-space:nowrap;font-weight:600;color:var(--maroon)}\n@container wb-site (max-width:860px){.wb-site .wbi-75dc34f9be23 .two{grid-template-columns:1fr}}\n.wb-site .wbi-75dc34f9be23 .map{width:100%;height:auto;border-radius:14px;display:block;border:1px solid var(--line)}",
     "scope": "wbi-75dc34f9be23",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Map placeholder — embed the temple's Google Maps location when deploying."
      },
      {
       "id": "t1",
       "label": "Subheading",
       "value": "How to reach"
      },
      {
       "id": "t2",
       "label": "Table cell",
       "value": "By rail"
      },
      {
       "id": "t3",
       "label": "Table cell",
       "value": "Nearest railway station — to be added"
      },
      {
       "id": "t4",
       "label": "Table cell",
       "value": "By bus"
      },
      {
       "id": "t5",
       "label": "Table cell",
       "value": "Nearest bus stand — to be added"
      },
      {
       "id": "t6",
       "label": "Table cell",
       "value": "By air"
      },
      {
       "id": "t7",
       "label": "Table cell",
       "value": "Nearest airport — to be added"
      },
      {
       "id": "t8",
       "label": "Subheading",
       "value": "Temple office"
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "Kokkaranikavu Sri Durga Devi Temple Address — to be added, Kerala Phone: Email: Office hours: 7:00 am – 12:00 pm, 4:00 pm – 7:30 pm"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "to be added"
      },
      {
       "id": "t11",
       "label": "Bold text",
       "value": "to be added"
      },
      {
       "id": "t12",
       "label": "Subheading",
       "value": "Send a message"
      },
      {
       "id": "t13",
       "label": "Label",
       "value": "Name"
      },
      {
       "id": "t14",
       "label": "Label",
       "value": "Email"
      },
      {
       "id": "t15",
       "label": "Label",
       "value": "Topic"
      },
      {
       "id": "t16",
       "label": "Option",
       "value": "Pooja booking"
      },
      {
       "id": "t17",
       "label": "Option",
       "value": "Store order"
      },
      {
       "id": "t18",
       "label": "Option",
       "value": "Festival sponsorship"
      },
      {
       "id": "t19",
       "label": "Option",
       "value": "Donations & receipts"
      },
      {
       "id": "t20",
       "label": "Option",
       "value": "Other"
      },
      {
       "id": "t21",
       "label": "Label",
       "value": "Message"
      },
      {
       "id": "t22",
       "label": "Button",
       "value": "Send message"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{TEMPLE_ASSETS}}/map.svg",
       "alt": "Map to the temple"
      }
     ]
    }
   }
  ]
 }
};

export const TEMPLE_DESIGN = JSON.parse(JSON.stringify(DESIGN).replaceAll("{{TEMPLE_ASSETS}}", ASSETS)) as { header: TemplateHeader; footer: TemplateFooter; blocks: Blocks };
