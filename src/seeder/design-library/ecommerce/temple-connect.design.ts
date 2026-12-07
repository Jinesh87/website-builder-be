/**
 * Temple Connect design blocks, made by the website builder's HTML import from the Temple Connect demo
 * (Downloads/Temple-Connect.zip). Generated data: change it in the editor and re-export rather than by hand.
 * The store, pooja list, donation form and cart of the demo are not here: the template uses the live shop for those.
 */
import type { TemplateFooter, TemplateHeader, TemplateSection } from "../../../modules/websites/types/template.types.js";

type Blocks = Record<"home" | "about" | "poojas" | "shop" | "festivals" | "gallery" | "donate" | "contact", TemplateSection[]>;

export const TEMPLE_DESIGN = {
 "header": {
  "design": "logo-left",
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
   "html": "<header class=\"nav\"><div class=\"top\"><div class=\"wrap\"><span data-wb-text-id=\"t0\">Darshan today: <b id=\"todayHrs\" data-wb-text-id=\"t1\">5:00 am – 11:00 am · 5:00 pm – 8:00 pm</b></span><span class=\"ml\" data-wb-text-id=\"t2\">ശ്രീ ദുർഗ്ഗാദേവി ക്ഷേത്രം</span></div></div><div class=\"wrap\">\n <a class=\"brand\" href=\"/\" aria-label=\"Home\">\n  <svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" aria-hidden=\"true\"><circle cx=\"20\" cy=\"20\" r=\"19\" fill=\"#6a1220\"></circle><path d=\"M8 25h24l-5-7H13z\" fill=\"#d6a23c\"></path><path d=\"M12 18h16l-4-6h-8z\" fill=\"#f1cf7e\"></path><path d=\"M20 12V6\" stroke=\"#f1cf7e\" stroke-width=\"2\"></path><rect x=\"12\" y=\"25\" width=\"16\" height=\"6\" fill=\"#fbf3e2\"></rect></svg>\n  <span><b id=\"brandName\" data-wb-text-id=\"t3\">Kokkaranikavu Sri Durga Devi Temple</b><small data-wb-text-id=\"t4\">Temple Connect · Tradition meets technology</small></span>\n </a>\n <nav class=\"links\" aria-label=\"Main\" data-wb-nav=\"\" data-wb-nav-open-class=\"open\">\n  <a href=\"/\" data-wb-text-id=\"t5\">Home</a><a href=\"/about\" data-wb-text-id=\"t6\">About</a><a href=\"/poojas\" data-wb-text-id=\"t7\">Poojas &amp; Seva</a><a href=\"/shop\" data-wb-text-id=\"t8\">Shop</a><a href=\"/festivals\" data-wb-text-id=\"t9\">Festivals</a><a href=\"/gallery\" data-wb-text-id=\"t10\">Gallery</a><a href=\"/donate\" data-wb-text-id=\"t11\">Donate &amp; CSR</a><a href=\"/contact\" data-wb-text-id=\"t12\">Contact</a>\n </nav>\n <button class=\"menu\" aria-expanded=\"false\" type=\"button\" data-wb-nav-toggle=\"\" aria-label=\"Open menu\" data-wb-text-id=\"t13\">Menu</button>\n <a class=\"cartbtn\" href=\"/account?panel=cart\" aria-label=\"Cart\" data-wb-cart-summary=\"\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 4h2l2.4 11h11L21 7H6\"></path><circle cx=\"9\" cy=\"20\" r=\"1.5\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.5\"></circle></svg><span data-wb-cart-summary-count=\"\" style=\"display:none\" data-wb-text-id=\"t14\">0</span></a>\n</div></header>",
   "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d6d915c2{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d6d915c2[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d6d915c2[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d6d915c2 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d6d915c2{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d6d915c2 a{color:var(--maroon)}\n.wb-site .wbi-be49d6d915c2 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d6d915c2 .ml{font-family:'Noto Serif Malayalam',serif}\n.wb-site .wbi-be49d6d915c2 a:focus-visible, .wb-site .wbi-be49d6d915c2 button:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d6d915c2 *, .wb-site .wbi-be49d6d915c2 *::before, .wb-site .wbi-be49d6d915c2 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d6d915c2 .top{background:var(--mbg);color:var(--ivory);font-size:14px;padding:6px max(5cqw,16px)}\n.wb-site .wbi-be49d6d915c2 .top .wrap{display:flex;flex-wrap:wrap;gap:4px 20px;justify-content:space-between}\n.wb-site .wbi-be49d6d915c2 header.nav{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 94%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}\n.wb-site .wbi-be49d6d915c2 .nav .wrap{display:flex;align-items:center;gap:16px;padding:10px max(5cqw,16px);max-width:none}\n.wb-site .wbi-be49d6d915c2 .brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--ink);margin-right:auto}\n.wb-site .wbi-be49d6d915c2 .brand b{font:400 19px/1.1 Marcellus,serif;color:var(--maroon);display:block}\n.wb-site .wbi-be49d6d915c2 .brand small{font-size:12.5px;color:var(--muted)}\n.wb-site .wbi-be49d6d915c2 .links{display:flex;flex-wrap:wrap;gap:2px}\n.wb-site .wbi-be49d6d915c2 .links a{padding:10px 11px;border-radius:8px;text-decoration:none;color:var(--ink);font-weight:500;font-size:15.5px}\n.wb-site .wbi-be49d6d915c2 .links a:hover{background:color-mix(in srgb,var(--goldf) 14%,transparent)}\n.wb-site .wbi-be49d6d915c2 .cartbtn{position:relative;min-width:46px;min-height:46px;border-radius:50%;border:1px solid var(--line);background:var(--paper);color:var(--maroon);display:grid;place-items:center;text-decoration:none}\n.wb-site .wbi-be49d6d915c2 .cartbtn span{position:absolute;top:-4px;right:-4px;background:var(--goldf);color:#2a1712;font-size:12px;font-weight:600;min-width:20px;height:20px;border-radius:10px;display:grid;place-items:center;padding:0 5px}\n.wb-site .wbi-be49d6d915c2 .menu{display:none;min-height:46px;min-width:46px;border-radius:10px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font-size:15px;cursor:pointer}\n@container wb-site (max-width:1080px){.wb-site .wbi-be49d6d915c2 .menu{display:block}\n.wb-site .wbi-be49d6d915c2 .links{display:none;position:absolute;left:0;right:0;top:100%;background:var(--bg);border-bottom:1px solid var(--line);padding:8px max(5cqw,16px) 16px;flex-direction:column}\n.wb-site .wbi-be49d6d915c2 .links.open{display:flex}\n.wb-site .wbi-be49d6d915c2 .links a{padding:12px}}",
   "scope": "wbi-be49d6d915c2",
   "texts": [
    {
     "id": "t0",
     "label": "Text",
     "value": "Darshan today:"
    },
    {
     "id": "t1",
     "label": "Bold text",
     "value": "5:00 am – 11:00 am · 5:00 pm – 8:00 pm"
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
   "mediaSlots": []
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
   "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d60955f3{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d60955f3[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d60955f3[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d60955f3 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d60955f3{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d60955f3 h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d60955f3 h3{font-size:21px}\n.wb-site .wbi-be49d60955f3 a{color:var(--maroon)}\n.wb-site .wbi-be49d60955f3 p{margin:0 0 1em}\n.wb-site .wbi-be49d60955f3 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d60955f3 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-be49d60955f3 .btn:hover{background:#5c0f1c}\n.wb-site .wbi-be49d60955f3 .btn.gold{background:var(--goldf);border-color:var(--goldf);color:#2a1712}\n.wb-site .wbi-be49d60955f3 .btn:focus-visible, .wb-site .wbi-be49d60955f3 a:focus-visible, .wb-site .wbi-be49d60955f3 input:focus-visible, .wb-site .wbi-be49d60955f3 button:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-be49d60955f3 .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n.wb-site .wbi-be49d60955f3 input{width:100%;font:16px Mukta,sans-serif;padding:10px 12px;min-height:46px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d60955f3 *, .wb-site .wbi-be49d60955f3 *::before, .wb-site .wbi-be49d60955f3 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d60955f3 footer{background:var(--mbg);color:var(--ivory);padding:44px max(5cqw,16px) 24px}\n.wb-site .wbi-be49d60955f3 footer .wrap{display:grid;grid-template-columns:2fr 1fr 1fr 1.4fr;gap:28px}\n.wb-site .wbi-be49d60955f3 footer a{color:#f1cf7e;text-decoration:none;display:block;padding:4px 0}\n.wb-site .wbi-be49d60955f3 footer h3{font-size:18px;color:#f1cf7e}\n.wb-site .wbi-be49d60955f3 footer .base{max-width:1200px;margin:28px auto 0;padding-top:16px;border-top:1px solid #ffffff26;font-size:13.5px;opacity:.8;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px}\n.wb-site .wbi-be49d60955f3 footer input{background:#ffffff14;color:var(--ivory);border-color:#ffffff33}\n@container wb-site (max-width:860px){.wb-site .wbi-be49d60955f3 footer .wrap{grid-template-columns:1fr 1fr}}\n@container wb-site (max-width:520px){.wb-site .wbi-be49d60955f3 footer .wrap{grid-template-columns:1fr}}",
   "scope": "wbi-be49d60955f3",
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
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"herowrap\"><div class=\"hero\"><div class=\"wrap\">\n <div>\n  <div class=\"eyebrow\" data-wb-text-id=\"t0\">Om Sri Durgayai Namah</div>\n  <h1 id=\"heroTitle\" data-wb-text-id=\"t1\">Kokkaranikavu Sri Durga Devi Temple</h1>\n  <p class=\"lead\" data-wb-text-id=\"t2\">Offer poojas from anywhere, receive prasadam at your door, and stay close to the Devi through every festival of the year.</p>\n  <div class=\"cta\"><a class=\"btn\" href=\"/poojas\" data-wb-text-id=\"t3\">Book a pooja</a><a class=\"btn ghost\" href=\"/shop\" data-wb-text-id=\"t4\">Visit temple store</a></div>\n  <p class=\"note\" data-wb-text-id=\"t5\">Demonstration website · sample details to be confirmed by the temple committee</p>\n </div>\n <svg class=\"scene\" viewBox=\"0 0 600 420\" role=\"img\" aria-label=\"Illustration of a Kerala temple at dawn with a lamp tower and flag mast\">\n  <defs>\n   <linearGradient id=\"sky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f4c77a\"></stop><stop offset=\".55\" stop-color=\"#f8e3b8\"></stop><stop offset=\"1\" stop-color=\"#fbf3e2\"></stop></linearGradient>\n   <linearGradient id=\"roof\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8a3a22\"></stop><stop offset=\"1\" stop-color=\"#4e1c12\"></stop></linearGradient>\n   <linearGradient id=\"gld\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#a8781f\"></stop><stop offset=\".5\" stop-color=\"#f1cf7e\"></stop><stop offset=\"1\" stop-color=\"#a8781f\"></stop></linearGradient>\n   <radialGradient id=\"glow\"><stop offset=\"0\" stop-color=\"#ffd56b\" stop-opacity=\".9\"></stop><stop offset=\"1\" stop-color=\"#ffd56b\" stop-opacity=\"0\"></stop></radialGradient>\n   <g id=\"tier\"><ellipse cx=\"0\" cy=\"0\" rx=\"22\" ry=\"4\" fill=\"url(#gld)\"></ellipse><circle cx=\"-16\" cy=\"-4\" r=\"2.2\" fill=\"#ffb02e\"></circle><circle cx=\"-6\" cy=\"-5\" r=\"2.2\" fill=\"#ffb02e\"></circle><circle cx=\"6\" cy=\"-5\" r=\"2.2\" fill=\"#ffb02e\"></circle><circle cx=\"16\" cy=\"-4\" r=\"2.2\" fill=\"#ffb02e\"></circle></g>\n   <g id=\"palm\"><path d=\"M0 0 C6 -60 2 -120 10 -170\" stroke=\"#5a3a22\" stroke-width=\"7\" fill=\"none\"></path><g fill=\"#2f5a3a\"><path d=\"M10 -170 q-50 0 -70 30 q40 -20 70 -26z\"></path><path d=\"M10 -170 q50 -6 72 24 q-40 -16 -72 -20z\"></path><path d=\"M10 -170 q-30 -34 -60 -30 q34 6 58 34z\"></path><path d=\"M10 -170 q30 -38 64 -30 q-36 8 -62 34z\"></path><path d=\"M10 -170 q-6 40 -30 64 q14 -36 28 -62z\"></path></g></g>\n  </defs>\n  <rect width=\"600\" height=\"420\" fill=\"url(#sky)\"></rect>\n  <circle cx=\"300\" cy=\"120\" r=\"70\" fill=\"#fff4d6\" opacity=\".8\"></circle>\n  <path d=\"M0 300 C120 250 220 280 300 262 C400 240 500 270 600 250 V420 H0Z\" fill=\"#7d9a68\" opacity=\".55\"></path>\n  <use href=\"#palm\" x=\"40\" y=\"370\"></use><use href=\"#palm\" x=\"560\" y=\"372\" transform=\"translate(1120 0) scale(-1 1)\"></use>\n  <path d=\"M0 360 H600 V420 H0Z\" fill=\"#3f5d3a\"></path>\n  \n  <rect x=\"168\" y=\"332\" width=\"264\" height=\"30\" fill=\"#b9a98a\"></rect><rect x=\"160\" y=\"356\" width=\"280\" height=\"10\" fill=\"#9c8b6c\"></rect>\n  <rect x=\"200\" y=\"262\" width=\"200\" height=\"70\" fill=\"#efe1c3\"></rect>\n  <g stroke=\"#6b3b22\" stroke-width=\"5\"><path d=\"M210 266v66M236 266v66M262 266v66M338 266v66M364 266v66M390 266v66\"></path></g>\n  <rect x=\"280\" y=\"276\" width=\"40\" height=\"56\" fill=\"#3b1d12\"></rect><rect x=\"280\" y=\"276\" width=\"40\" height=\"56\" fill=\"none\" stroke=\"#d6a23c\" stroke-width=\"3\"></rect>\n  <circle cx=\"300\" cy=\"304\" r=\"20\" fill=\"url(#glow)\"></circle><circle cx=\"300\" cy=\"306\" r=\"3\" fill=\"#ffcf4a\"></circle>\n  <polygon points=\"142,268 458,268 404,204 196,204\" fill=\"url(#roof)\"></polygon><path d=\"M142 268H458\" stroke=\"#d6a23c\" stroke-width=\"3\"></path>\n  <rect x=\"240\" y=\"180\" width=\"120\" height=\"26\" fill=\"#e2d0aa\"></rect>\n  <polygon points=\"212,186 388,186 344,128 256,128\" fill=\"url(#roof)\"></polygon><path d=\"M212 186H388\" stroke=\"#d6a23c\" stroke-width=\"3\"></path>\n  <path d=\"M256 128H344\" stroke=\"#d6a23c\" stroke-width=\"4\"></path>\n  <path d=\"M300 128v-12\" stroke=\"#d6a23c\" stroke-width=\"4\"></path><ellipse cx=\"300\" cy=\"110\" rx=\"8\" ry=\"9\" fill=\"url(#gld)\"></ellipse><path d=\"M300 101v-12\" stroke=\"#d6a23c\" stroke-width=\"3\"></path><circle cx=\"300\" cy=\"86\" r=\"4\" fill=\"#f1cf7e\"></circle>\n  \n  <rect x=\"104\" y=\"250\" width=\"10\" height=\"112\" fill=\"url(#gld)\"></rect>\n  <use href=\"#tier\" x=\"109\" y=\"270\"></use><use href=\"#tier\" x=\"109\" y=\"292\"></use><use href=\"#tier\" x=\"109\" y=\"314\"></use><use href=\"#tier\" x=\"109\" y=\"336\"></use>\n  <circle cx=\"109\" cy=\"300\" r=\"50\" fill=\"url(#glow)\" opacity=\".5\"></circle>\n  <path d=\"M96 250h26l-13-14z\" fill=\"url(#gld)\"></path>\n  \n  <rect x=\"482\" y=\"130\" width=\"8\" height=\"232\" fill=\"url(#gld)\"></rect>\n  <g fill=\"#d6a23c\"><rect x=\"476\" y=\"170\" width=\"20\" height=\"4\"></rect><rect x=\"476\" y=\"210\" width=\"20\" height=\"4\"></rect><rect x=\"476\" y=\"250\" width=\"20\" height=\"4\"></rect><rect x=\"476\" y=\"290\" width=\"20\" height=\"4\"></rect></g>\n  <path d=\"M490 136 l40 10 -40 12z\" fill=\"#7a1526\"></path><circle cx=\"486\" cy=\"126\" r=\"5\" fill=\"#f1cf7e\"></circle>\n  \n  <g><circle cx=\"190\" cy=\"352\" r=\"14\" fill=\"url(#glow)\"></circle><circle cx=\"410\" cy=\"352\" r=\"14\" fill=\"url(#glow)\"></circle><path d=\"M186 356h8l-1 4h-6z M406 356h8l-1 4h-6z\" fill=\"#d6a23c\"></path><path d=\"M190 350q-3 3 0 6q3 -3 0 -6z M410 350q-3 3 0 6q3 -3 0 -6z\" fill=\"#ff9a1f\"></path></g>\n </svg>\n</div></div><nav class=\"quick\" aria-label=\"Quick actions\">\n <a href=\"/poojas\"><svg width=\"34\" height=\"34\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#f1cf7e\" stroke-width=\"1.6\"><path d=\"M12 3c-2 3 0 5 0 5s2-2 0-5zM6 13h12l-2 4H8z\"></path><path d=\"M12 8v5\"></path></svg><span><b data-wb-text-id=\"t6\">Book a pooja</b><small data-wb-text-id=\"t7\">Pushpanjali, homams &amp; more</small></span></a>\n <a href=\"/shop\"><svg width=\"34\" height=\"34\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#f1cf7e\" stroke-width=\"1.6\"><path d=\"M4 8h16l-1 12H5z\"></path><path d=\"M9 8a3 3 0 0 1 6 0\"></path></svg><span><b data-wb-text-id=\"t8\">Temple store</b><small data-wb-text-id=\"t9\">Prasadam &amp; pooja items</small></span></a>\n <a href=\"/festivals\"><svg width=\"34\" height=\"34\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#f1cf7e\" stroke-width=\"1.6\"><rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"></rect><path d=\"M4 10h16M9 3v4M15 3v4\"></path></svg><span><b data-wb-text-id=\"t10\">Festivals</b><small data-wb-text-id=\"t11\">Calendar &amp; sponsorships</small></span></a>\n <a href=\"/donate\"><svg width=\"34\" height=\"34\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#f1cf7e\" stroke-width=\"1.6\"><path d=\"M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z\"></path></svg><span><b data-wb-text-id=\"t12\">Donate</b><small data-wb-text-id=\"t13\">Annadanam &amp; community</small></span></a>\n</nav><div class=\"kasavu\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d6fb8928{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d6fb8928[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d6fb8928[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d6fb8928 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d6fb8928{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d6fb8928 h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d6fb8928 h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-be49d6fb8928 a{color:var(--maroon)}\n.wb-site .wbi-be49d6fb8928 p{margin:0 0 1em}\n.wb-site .wbi-be49d6fb8928 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d6fb8928 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-be49d6fb8928 .btn:hover{background:#5c0f1c}\n.wb-site .wbi-be49d6fb8928 .btn.ghost{background:transparent;color:var(--maroon);border-color:currentColor}\n.wb-site .wbi-be49d6fb8928 .btn:focus-visible, .wb-site .wbi-be49d6fb8928 a:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-be49d6fb8928 .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n.wb-site .wbi-be49d6fb8928 .note{font-size:13.5px;color:var(--muted)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d6fb8928 *, .wb-site .wbi-be49d6fb8928 *::before, .wb-site .wbi-be49d6fb8928 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d6fb8928 .hero{background:linear-gradient(180deg,#f7e7c6,var(--bg));padding:clamp(24px,4cqw,56px) max(5cqw,16px) 0}\n.wb-site .wbi-be49d6fb8928 .hero .wrap{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(20px,4cqw,56px);align-items:center}\n.wb-site .wbi-be49d6fb8928 .hero p.lead{font-size:18px;color:var(--muted);max-width:46ch}\n.wb-site .wbi-be49d6fb8928 .hero .eyebrow{color:var(--gold);font-weight:600;margin-bottom:8px}\n.wb-site .wbi-be49d6fb8928 .hero .cta{display:flex;flex-wrap:wrap;gap:12px;margin:22px 0}\n.wb-site .wbi-be49d6fb8928 .scene{width:100%;height:auto;display:block;border-radius:18px 18px 0 0}\n.wb-site .wbi-be49d6fb8928 .quick{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;background:var(--mbg);color:var(--ivory)}\n.wb-site .wbi-be49d6fb8928 .quick a{display:flex;gap:12px;align-items:center;padding:20px max(2cqw,14px);color:var(--ivory);text-decoration:none;border-right:1px solid #ffffff22}\n.wb-site .wbi-be49d6fb8928 .quick a:last-child{border:0}\n.wb-site .wbi-be49d6fb8928 .quick a:hover{background:#ffffff12}\n.wb-site .wbi-be49d6fb8928 .quick b{font:400 18px Marcellus,serif;display:block}\n.wb-site .wbi-be49d6fb8928 .quick small{opacity:.8;font-size:13.5px}\n@container wb-site (max-width:860px){.wb-site .wbi-be49d6fb8928 .hero .wrap{grid-template-columns:1fr}\n.wb-site .wbi-be49d6fb8928 .quick{grid-template-columns:repeat(2,minmax(0,1fr))}\n.wb-site .wbi-be49d6fb8928 .quick a{border-bottom:1px solid #ffffff22}}",
     "scope": "wbi-be49d6fb8928",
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
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\" style=\"padding-top:0\"><div class=\"wrap feat\">\n <div class=\"count\" id=\"countdown\"><div style=\"color:#f1cf7e;font-weight:600\" data-wb-text-id=\"t0\">Next festival</div><h3 data-wb-text-id=\"t1\">Mandala Pooja</h3><div class=\"days\" data-wb-text-id=\"t2\">19</div><p style=\"opacity:.85\" data-wb-text-id=\"t3\">days to go · Saturday, 26 December</p><p style=\"opacity:.85\" data-wb-text-id=\"t4\">Close of the 41-day Mandala season with special poojas and Bhagavathi Seva.</p><a class=\"btn gold\" href=\"/festivals\" data-wb-text-id=\"t5\">Festival calendar</a></div>\n <div class=\"card\" style=\"padding:24px 28px\">\n  <h3 style=\"color:var(--maroon)\" data-wb-text-id=\"t6\">Temple announcements</h3>\n  <ul class=\"ann\" id=\"ann\"><li data-wb-text-id=\"t7\"><time data-wb-text-id=\"t8\">Every Friday</time>Special Bhagavathi Seva at 6:30 pm.</li><li data-wb-text-id=\"t9\"><time data-wb-text-id=\"t10\">Mandala season</time>Temple opens at 4:00 am until Mandala Pooja.</li><li data-wb-text-id=\"t11\"><time data-wb-text-id=\"t12\">Online booking</time>Prasadam now delivered across India.</li></ul>\n </div>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d65583a5{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d65583a5[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d65583a5[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d65583a5 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d65583a5{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d65583a5 h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d65583a5 h3{font-size:21px}\n.wb-site .wbi-be49d65583a5 a{color:var(--maroon)}\n.wb-site .wbi-be49d65583a5 p{margin:0 0 1em}\n.wb-site .wbi-be49d65583a5 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d65583a5 .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-be49d65583a5 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-be49d65583a5 .btn:hover{background:#5c0f1c}\n.wb-site .wbi-be49d65583a5 .btn.gold{background:var(--goldf);border-color:var(--goldf);color:#2a1712}\n.wb-site .wbi-be49d65583a5 .btn:focus-visible, .wb-site .wbi-be49d65583a5 a:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-be49d65583a5 .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d65583a5 *, .wb-site .wbi-be49d65583a5 *::before, .wb-site .wbi-be49d65583a5 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d65583a5 .feat{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px}\n.wb-site .wbi-be49d65583a5 .count{background:var(--mbg);color:var(--ivory);border-radius:16px;padding:28px;position:relative;overflow:hidden}\n.wb-site .wbi-be49d65583a5 .count h3{font-size:28px}\n.wb-site .wbi-be49d65583a5 .count .days{font:400 64px/1 Marcellus,serif;color:#f1cf7e}\n.wb-site .wbi-be49d65583a5 .ann li{padding:12px 0;border-bottom:1px dashed var(--line);list-style:none}\n.wb-site .wbi-be49d65583a5 .ann{padding:0;margin:0}\n.wb-site .wbi-be49d65583a5 .ann time{color:var(--gold);font-weight:600;font-size:14px;display:block}\n@container wb-site (max-width:860px){.wb-site .wbi-be49d65583a5 .feat{grid-template-columns:1fr}}",
     "scope": "wbi-be49d65583a5",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Next festival"
      },
      {
       "id": "t1",
       "label": "Subheading",
       "value": "Mandala Pooja"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "19"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "days to go · Saturday, 26 December"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Close of the 41-day Mandala season with special poojas and Bhagavathi Seva."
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
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\" style=\"background:#f3ead7\"><div class=\"wrap\">\n <div class=\"head\"><div><h2 data-wb-text-id=\"t0\">From the temple store</h2><p data-wb-text-id=\"t1\">Blessed prasadam and traditional pooja essentials, packed by temple volunteers and shipped across India.</p></div><a class=\"btn ghost\" href=\"/shop\" data-wb-text-id=\"t2\">Shop all</a></div>\n \n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d6a0ec1e{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d6a0ec1e[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d6a0ec1e[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d6a0ec1e *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d6a0ec1e{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d6a0ec1e h2{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d6a0ec1e h2{font-size:clamp(28px,3.6cqw,40px);color:var(--maroon)}\n.wb-site .wbi-be49d6a0ec1e a{color:var(--maroon)}\n.wb-site .wbi-be49d6a0ec1e p{margin:0 0 1em}\n.wb-site .wbi-be49d6a0ec1e .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d6a0ec1e .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-be49d6a0ec1e .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-be49d6a0ec1e .btn:hover{background:#5c0f1c}\n.wb-site .wbi-be49d6a0ec1e .btn.ghost{background:transparent;color:var(--maroon);border-color:currentColor}\n.wb-site .wbi-be49d6a0ec1e .btn:focus-visible, .wb-site .wbi-be49d6a0ec1e a:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-be49d6a0ec1e .head{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:12px 24px;margin-bottom:24px}\n.wb-site .wbi-be49d6a0ec1e .head p{max-width:60ch;color:var(--muted);margin:0}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d6a0ec1e *, .wb-site .wbi-be49d6a0ec1e *::before, .wb-site .wbi-be49d6a0ec1e *::after{animation:none!important;transition:none!important}}",
     "scope": "wbi-be49d6a0ec1e",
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
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d68b65dc{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d68b65dc[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d68b65dc[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d68b65dc *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d68b65dc{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d68b65dc h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d68b65dc h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-be49d68b65dc p{margin:0 0 1em}\n.wb-site .wbi-be49d68b65dc .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d68b65dc .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d68b65dc *, .wb-site .wbi-be49d68b65dc *::before, .wb-site .wbi-be49d68b65dc *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d68b65dc .pagehead{background:var(--mbg);color:var(--ivory);padding:clamp(36px,5cqw,64px) max(5cqw,16px)}\n.wb-site .wbi-be49d68b65dc .pagehead h1{color:var(--ivory)}\n.wb-site .wbi-be49d68b65dc .pagehead p{max-width:62ch;opacity:.88;margin:0}",
     "scope": "wbi-be49d68b65dc",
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
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\"><div class=\"wrap two\">\n <div>\n  <h2 data-wb-text-id=\"t0\">Heritage and history</h2>\n  <p class=\"note\" data-wb-text-id=\"t1\">Sample text — replace with the temple's documented history.</p>\n  <p data-wb-text-id=\"t2\">The temple grew from a sacred grove (kavu) where the villagers first offered lamps to the Devi. Over time a sreekovil was raised in the classical Kerala style, with laterite walls, carved wooden pillars and a copper-clad sloping roof crowned with a golden kalasam.</p>\n  <p data-wb-text-id=\"t3\">Daily worship follows the rites set out by the temple's hereditary Thantri, from the Nirmalyam darshan at dawn to the Athazha pooja at night. Through the year the temple keeps the great festivals of Mandala Kalam, Navaratri and its own annual Utsavam.</p>\n  <h3 style=\"margin-top:28px\" data-wb-text-id=\"t4\">The presiding deity</h3>\n  <p data-wb-text-id=\"t5\">Sri Durga Devi is worshipped as the protector who removes fear and obstacles. Devotees offer red flowers, ghee lamps and kadumpayasam, and come especially on Tuesdays, Fridays and their own birth star.</p>\n  <h3 style=\"margin-top:28px\" data-wb-text-id=\"t6\">Temple customs</h3>\n  <ul><li data-wb-text-id=\"t7\">Traditional dress inside the nalambalam: mundu for men, saree, set-mundu or churidar for women.</li><li data-wb-text-id=\"t8\">Mobile phones and photography are not permitted inside the sreekovil area.</li><li data-wb-text-id=\"t9\">Prasadam counters open thirty minutes after each pooja.</li></ul>\n </div>\n <aside>\n  <div class=\"card\" style=\"padding:22px\">\n   <h3 style=\"color:var(--maroon)\" data-wb-text-id=\"t10\">Daily pooja schedule</h3>\n   <table><tbody id=\"schedule\"><tr><td class=\"t\" data-wb-text-id=\"t11\">4:30 am</td><td data-wb-text-id=\"t12\">Palli unarthal · temple opens</td></tr><tr><td class=\"t\" data-wb-text-id=\"t13\">5:00 am</td><td data-wb-text-id=\"t14\">Nirmalyam darshan</td></tr><tr><td class=\"t\" data-wb-text-id=\"t15\">5:30 am</td><td data-wb-text-id=\"t16\">Abhishekam &amp; Usha pooja</td></tr><tr><td class=\"t\" data-wb-text-id=\"t17\">7:30 am</td><td data-wb-text-id=\"t18\">Ethirthu pooja</td></tr><tr><td class=\"t\" data-wb-text-id=\"t19\">10:30 am</td><td data-wb-text-id=\"t20\">Ucha pooja</td></tr><tr><td class=\"t\" data-wb-text-id=\"t21\">11:00 am</td><td data-wb-text-id=\"t22\">Nada closes</td></tr><tr><td class=\"t\" data-wb-text-id=\"t23\">5:00 pm</td><td data-wb-text-id=\"t24\">Nada opens</td></tr><tr><td class=\"t\" data-wb-text-id=\"t25\">6:30 pm</td><td data-wb-text-id=\"t26\">Deeparadhana</td></tr><tr><td class=\"t\" data-wb-text-id=\"t27\">7:30 pm</td><td data-wb-text-id=\"t28\">Athazha pooja · nada closes</td></tr></tbody></table>\n   <p class=\"note\" style=\"margin:12px 0 0\" data-wb-text-id=\"t29\">Timings change during festivals and eclipses.</p>\n  </div>\n </aside>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d62322b1{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d62322b1[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d62322b1[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d62322b1 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d62322b1{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d62322b1 h2, .wb-site .wbi-be49d62322b1 h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d62322b1 h2{font-size:clamp(28px,3.6cqw,40px);color:var(--maroon)}\n.wb-site .wbi-be49d62322b1 h3{font-size:21px}\n.wb-site .wbi-be49d62322b1 p{margin:0 0 1em}\n.wb-site .wbi-be49d62322b1 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d62322b1 .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-be49d62322b1 .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n.wb-site .wbi-be49d62322b1 .note{font-size:13.5px;color:var(--muted)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d62322b1 *, .wb-site .wbi-be49d62322b1 *::before, .wb-site .wbi-be49d62322b1 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d62322b1 .two{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:clamp(24px,4cqw,56px)}\n.wb-site .wbi-be49d62322b1 table{width:100%;border-collapse:collapse}\n.wb-site .wbi-be49d62322b1 td{padding:11px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}\n.wb-site .wbi-be49d62322b1 td.t{white-space:nowrap;font-weight:600;color:var(--maroon)}\n@container wb-site (max-width:860px){.wb-site .wbi-be49d62322b1 .two{grid-template-columns:1fr}}",
     "scope": "wbi-be49d62322b1",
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
      },
      {
       "id": "t10",
       "label": "Subheading",
       "value": "Daily pooja schedule"
      },
      {
       "id": "t11",
       "label": "Table cell",
       "value": "4:30 am"
      },
      {
       "id": "t12",
       "label": "Table cell",
       "value": "Palli unarthal · temple opens"
      },
      {
       "id": "t13",
       "label": "Table cell",
       "value": "5:00 am"
      },
      {
       "id": "t14",
       "label": "Table cell",
       "value": "Nirmalyam darshan"
      },
      {
       "id": "t15",
       "label": "Table cell",
       "value": "5:30 am"
      },
      {
       "id": "t16",
       "label": "Table cell",
       "value": "Abhishekam & Usha pooja"
      },
      {
       "id": "t17",
       "label": "Table cell",
       "value": "7:30 am"
      },
      {
       "id": "t18",
       "label": "Table cell",
       "value": "Ethirthu pooja"
      },
      {
       "id": "t19",
       "label": "Table cell",
       "value": "10:30 am"
      },
      {
       "id": "t20",
       "label": "Table cell",
       "value": "Ucha pooja"
      },
      {
       "id": "t21",
       "label": "Table cell",
       "value": "11:00 am"
      },
      {
       "id": "t22",
       "label": "Table cell",
       "value": "Nada closes"
      },
      {
       "id": "t23",
       "label": "Table cell",
       "value": "5:00 pm"
      },
      {
       "id": "t24",
       "label": "Table cell",
       "value": "Nada opens"
      },
      {
       "id": "t25",
       "label": "Table cell",
       "value": "6:30 pm"
      },
      {
       "id": "t26",
       "label": "Table cell",
       "value": "Deeparadhana"
      },
      {
       "id": "t27",
       "label": "Table cell",
       "value": "7:30 pm"
      },
      {
       "id": "t28",
       "label": "Table cell",
       "value": "Athazha pooja · nada closes"
      },
      {
       "id": "t29",
       "label": "Paragraph",
       "value": "Timings change during festivals and eclipses."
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
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d66df3f5{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d66df3f5[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d66df3f5[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d66df3f5 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d66df3f5{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d66df3f5 h2, .wb-site .wbi-be49d66df3f5 h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d66df3f5 h2{font-size:clamp(28px,3.6cqw,40px);color:var(--maroon)}\n.wb-site .wbi-be49d66df3f5 h3{font-size:21px}\n.wb-site .wbi-be49d66df3f5 p{margin:0 0 1em}\n.wb-site .wbi-be49d66df3f5 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d66df3f5 .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-be49d66df3f5 .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n.wb-site .wbi-be49d66df3f5 .note{font-size:13.5px;color:var(--muted)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d66df3f5 *, .wb-site .wbi-be49d66df3f5 *::before, .wb-site .wbi-be49d66df3f5 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d66df3f5 .pill3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}\n.wb-site .wbi-be49d66df3f5 .pill3 .card{padding:22px}\n@container wb-site (max-width:860px){.wb-site .wbi-be49d66df3f5 .pill3{grid-template-columns:1fr}}",
     "scope": "wbi-be49d66df3f5",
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
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"headwrap\" style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"pagehead\"><div class=\"wrap\"><h1 data-wb-text-id=\"t0\">Poojas &amp; Seva</h1><p data-wb-text-id=\"t1\">Book offerings in your family's name and birth star. The temple performs them on your chosen date; prasadam can be collected or posted.</p></div></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d683db5d{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d683db5d[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d683db5d[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d683db5d *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d683db5d{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d683db5d h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d683db5d h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-be49d683db5d p{margin:0 0 1em}\n.wb-site .wbi-be49d683db5d .wrap{max-width:1200px;margin:0 auto}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d683db5d *, .wb-site .wbi-be49d683db5d *::before, .wb-site .wbi-be49d683db5d *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d683db5d .pagehead{background:var(--mbg);color:var(--ivory);padding:clamp(36px,5cqw,64px) max(5cqw,16px)}\n.wb-site .wbi-be49d683db5d .pagehead h1{color:var(--ivory)}\n.wb-site .wbi-be49d683db5d .pagehead p{max-width:62ch;opacity:.88;margin:0}",
     "scope": "wbi-be49d683db5d",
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
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"headwrap\" style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"pagehead\"><div class=\"wrap\"><h1 data-wb-text-id=\"t0\">Temple store</h1><p data-wb-text-id=\"t1\">Prasadam, pooja essentials and keepsakes. Every purchase supports the temple's daily rituals and annadanam.</p></div></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d61cb2a2{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d61cb2a2[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d61cb2a2[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d61cb2a2 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d61cb2a2{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d61cb2a2 h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d61cb2a2 h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-be49d61cb2a2 p{margin:0 0 1em}\n.wb-site .wbi-be49d61cb2a2 .wrap{max-width:1200px;margin:0 auto}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d61cb2a2 *, .wb-site .wbi-be49d61cb2a2 *::before, .wb-site .wbi-be49d61cb2a2 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d61cb2a2 .pagehead{background:var(--mbg);color:var(--ivory);padding:clamp(36px,5cqw,64px) max(5cqw,16px)}\n.wb-site .wbi-be49d61cb2a2 .pagehead h1{color:var(--ivory)}\n.wb-site .wbi-be49d61cb2a2 .pagehead p{max-width:62ch;opacity:.88;margin:0}",
     "scope": "wbi-be49d61cb2a2",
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
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d67ee6a9{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d67ee6a9[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d67ee6a9[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d67ee6a9 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d67ee6a9{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d67ee6a9 h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d67ee6a9 h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-be49d67ee6a9 p{margin:0 0 1em}\n.wb-site .wbi-be49d67ee6a9 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d67ee6a9 .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d67ee6a9 *, .wb-site .wbi-be49d67ee6a9 *::before, .wb-site .wbi-be49d67ee6a9 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d67ee6a9 .pagehead{background:var(--mbg);color:var(--ivory);padding:clamp(36px,5cqw,64px) max(5cqw,16px)}\n.wb-site .wbi-be49d67ee6a9 .pagehead h1{color:var(--ivory)}\n.wb-site .wbi-be49d67ee6a9 .pagehead p{max-width:62ch;opacity:.88;margin:0}",
     "scope": "wbi-be49d67ee6a9",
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
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\"><div class=\"wrap\">\n \n <div style=\"display:grid;gap:14px\" id=\"fList\"><div class=\"card ev\"><div class=\"d\"><b data-wb-text-id=\"t0\">26</b><small data-wb-text-id=\"t1\">Dec 2026</small></div><div><h3 data-wb-text-id=\"t2\">Mandala Pooja</h3><p data-wb-text-id=\"t3\">Close of the 41-day Mandala season with special poojas and Bhagavathi Seva.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/shop?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-text-id=\"t4\">Sponsor ₹5,001</a></div></div><div class=\"card ev\"><div class=\"d\"><b data-wb-text-id=\"t5\">14</b><small data-wb-text-id=\"t6\">Jan 2027</small></div><div><h3 data-wb-text-id=\"t7\">Makaravilakku</h3><p data-wb-text-id=\"t8\">Lamps lit through the temple on Makara Sankranti evening.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/shop?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-text-id=\"t9\">Sponsor ₹2,500</a></div></div><div class=\"card ev\"><div class=\"d\"><b data-wb-text-id=\"t10\">12</b><small data-wb-text-id=\"t11\">Feb 2027</small></div><div><h3 data-wb-text-id=\"t12\">Annual Utsavam · Kodiyettam</h3><p data-wb-text-id=\"t13\">Flag hoisting begins eight days of festival, with Seeveli and cultural programmes.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/shop?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-text-id=\"t14\">Sponsor ₹10,001</a></div></div><div class=\"card ev\"><div class=\"d\"><b data-wb-text-id=\"t15\">19</b><small data-wb-text-id=\"t16\">Feb 2027</small></div><div><h3 data-wb-text-id=\"t17\">Utsavam · Aarattu</h3><p data-wb-text-id=\"t18\">Holy procession to the temple pond and Aarattu; annadanam for all.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/shop?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-text-id=\"t19\">Sponsor ₹10,001</a></div></div><div class=\"card ev\"><div class=\"d\"><b data-wb-text-id=\"t20\">21</b><small data-wb-text-id=\"t21\">Mar 2027</small></div><div><h3 data-wb-text-id=\"t22\">Free health camp</h3><p data-wb-text-id=\"t23\">General medicine and eye check-up in the temple auditorium.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/shop?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-text-id=\"t24\">Sponsor ₹1,001</a></div></div><div class=\"card ev\"><div class=\"d\"><b data-wb-text-id=\"t25\">15</b><small data-wb-text-id=\"t26\">Apr 2027</small></div><div><h3 data-wb-text-id=\"t27\">Vishu Kani darshan</h3><p data-wb-text-id=\"t28\">Vishukkani from early morning; kaineettam for children.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/shop?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-text-id=\"t29\">Sponsor ₹1,001</a></div></div><div class=\"card ev\"><div class=\"d\"><b data-wb-text-id=\"t30\">8</b><small data-wb-text-id=\"t31\">Oct 2027</small></div><div><h3 data-wb-text-id=\"t32\">Navaratri begins</h3><p data-wb-text-id=\"t33\">Nine nights of Devi worship and music concerts.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/shop?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-text-id=\"t34\">Sponsor ₹2,501</a></div></div><div class=\"card ev\"><div class=\"d\"><b data-wb-text-id=\"t35\">16</b><small data-wb-text-id=\"t36\">Oct 2027</small></div><div><h3 data-wb-text-id=\"t37\">Vidyarambham</h3><p data-wb-text-id=\"t38\">Initiation of children into letters on Vijayadashami.</p></div><div class=\"acts\"><a class=\"btn\" href=\"/shop?cat=Festival%20sevas\" style=\"min-height:42px\" data-wb-text-id=\"t39\">Sponsor ₹501</a></div></div></div>\n <p class=\"note\" style=\"margin-top:14px\" data-wb-text-id=\"t40\">Sample dates — confirm against the temple's panchangam each year.</p>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d6d22186{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d6d22186[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d6d22186[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d6d22186 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d6d22186{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d6d22186 h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d6d22186 h3{font-size:21px}\n.wb-site .wbi-be49d6d22186 a{color:var(--maroon)}\n.wb-site .wbi-be49d6d22186 p{margin:0 0 1em}\n.wb-site .wbi-be49d6d22186 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d6d22186 .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-be49d6d22186 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-be49d6d22186 .btn:hover{background:#5c0f1c}\n.wb-site .wbi-be49d6d22186 .btn:focus-visible, .wb-site .wbi-be49d6d22186 a:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-be49d6d22186 .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n.wb-site .wbi-be49d6d22186 .note{font-size:13.5px;color:var(--muted)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d6d22186 *, .wb-site .wbi-be49d6d22186 *::before, .wb-site .wbi-be49d6d22186 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d6d22186 .ev{display:grid;grid-template-columns:96px minmax(0,1fr) auto;gap:18px;padding:20px;align-items:center}\n.wb-site .wbi-be49d6d22186 .ev .d{background:var(--mbg);color:var(--ivory);border-radius:12px;text-align:center;padding:10px 6px}\n.wb-site .wbi-be49d6d22186 .ev .d b{display:block;font:400 32px/1 Marcellus,serif;color:#f1cf7e}\n.wb-site .wbi-be49d6d22186 .ev .d small{font-size:13px}\n.wb-site .wbi-be49d6d22186 .ev h3{margin:0 0 4px}\n.wb-site .wbi-be49d6d22186 .ev p{margin:0;color:var(--muted);font-size:15px}\n.wb-site .wbi-be49d6d22186 .ev .acts{display:flex;flex-direction:column;gap:8px}\n@container wb-site (max-width:700px){.wb-site .wbi-be49d6d22186 .ev{grid-template-columns:76px minmax(0,1fr)}\n.wb-site .wbi-be49d6d22186 .ev .acts{grid-column:1/-1;flex-direction:row;flex-wrap:wrap}}",
     "scope": "wbi-be49d6d22186",
     "texts": [
      {
       "id": "t0",
       "label": "Bold text",
       "value": "26"
      },
      {
       "id": "t1",
       "label": "Small text",
       "value": "Dec 2026"
      },
      {
       "id": "t2",
       "label": "Subheading",
       "value": "Mandala Pooja"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Close of the 41-day Mandala season with special poojas and Bhagavathi Seva."
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Sponsor ₹5,001"
      },
      {
       "id": "t5",
       "label": "Bold text",
       "value": "14"
      },
      {
       "id": "t6",
       "label": "Small text",
       "value": "Jan 2027"
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Makaravilakku"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Lamps lit through the temple on Makara Sankranti evening."
      },
      {
       "id": "t9",
       "label": "Link",
       "value": "Sponsor ₹2,500"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "12"
      },
      {
       "id": "t11",
       "label": "Small text",
       "value": "Feb 2027"
      },
      {
       "id": "t12",
       "label": "Subheading",
       "value": "Annual Utsavam · Kodiyettam"
      },
      {
       "id": "t13",
       "label": "Paragraph",
       "value": "Flag hoisting begins eight days of festival, with Seeveli and cultural programmes."
      },
      {
       "id": "t14",
       "label": "Link",
       "value": "Sponsor ₹10,001"
      },
      {
       "id": "t15",
       "label": "Bold text",
       "value": "19"
      },
      {
       "id": "t16",
       "label": "Small text",
       "value": "Feb 2027"
      },
      {
       "id": "t17",
       "label": "Subheading",
       "value": "Utsavam · Aarattu"
      },
      {
       "id": "t18",
       "label": "Paragraph",
       "value": "Holy procession to the temple pond and Aarattu; annadanam for all."
      },
      {
       "id": "t19",
       "label": "Link",
       "value": "Sponsor ₹10,001"
      },
      {
       "id": "t20",
       "label": "Bold text",
       "value": "21"
      },
      {
       "id": "t21",
       "label": "Small text",
       "value": "Mar 2027"
      },
      {
       "id": "t22",
       "label": "Subheading",
       "value": "Free health camp"
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "General medicine and eye check-up in the temple auditorium."
      },
      {
       "id": "t24",
       "label": "Link",
       "value": "Sponsor ₹1,001"
      },
      {
       "id": "t25",
       "label": "Bold text",
       "value": "15"
      },
      {
       "id": "t26",
       "label": "Small text",
       "value": "Apr 2027"
      },
      {
       "id": "t27",
       "label": "Subheading",
       "value": "Vishu Kani darshan"
      },
      {
       "id": "t28",
       "label": "Paragraph",
       "value": "Vishukkani from early morning; kaineettam for children."
      },
      {
       "id": "t29",
       "label": "Link",
       "value": "Sponsor ₹1,001"
      },
      {
       "id": "t30",
       "label": "Bold text",
       "value": "8"
      },
      {
       "id": "t31",
       "label": "Small text",
       "value": "Oct 2027"
      },
      {
       "id": "t32",
       "label": "Subheading",
       "value": "Navaratri begins"
      },
      {
       "id": "t33",
       "label": "Paragraph",
       "value": "Nine nights of Devi worship and music concerts."
      },
      {
       "id": "t34",
       "label": "Link",
       "value": "Sponsor ₹2,501"
      },
      {
       "id": "t35",
       "label": "Bold text",
       "value": "16"
      },
      {
       "id": "t36",
       "label": "Small text",
       "value": "Oct 2027"
      },
      {
       "id": "t37",
       "label": "Subheading",
       "value": "Vidyarambham"
      },
      {
       "id": "t38",
       "label": "Paragraph",
       "value": "Initiation of children into letters on Vijayadashami."
      },
      {
       "id": "t39",
       "label": "Link",
       "value": "Sponsor ₹501"
      },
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
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d6bb619b{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d6bb619b[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d6bb619b[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d6bb619b *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d6bb619b{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d6bb619b h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d6bb619b h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-be49d6bb619b p{margin:0 0 1em}\n.wb-site .wbi-be49d6bb619b .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d6bb619b .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d6bb619b *, .wb-site .wbi-be49d6bb619b *::before, .wb-site .wbi-be49d6bb619b *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d6bb619b .pagehead{background:var(--mbg);color:var(--ivory);padding:clamp(36px,5cqw,64px) max(5cqw,16px)}\n.wb-site .wbi-be49d6bb619b .pagehead h1{color:var(--ivory)}\n.wb-site .wbi-be49d6bb619b .pagehead p{max-width:62ch;opacity:.88;margin:0}",
     "scope": "wbi-be49d6bb619b",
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
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\"><div class=\"wrap\">\n \n <div class=\"gal\" id=\"gGrid\"><div class=\"gi\"><svg viewBox=\"0 0 200 200\" aria-hidden=\"true\"><rect width=\"200\" height=\"200\" fill=\"#f4c77a\"></rect><polygon points=\"40,150 160,150 140,110 60,110\" fill=\"#6a1220\"></polygon><polygon points=\"62,112 138,112 122,80 78,80\" fill=\"#6a1220\"></polygon><rect x=\"62\" y=\"150\" width=\"76\" height=\"30\" fill=\"#efe1c3\"></rect><circle cx=\"100\" cy=\"70\" r=\"5\" fill=\"#d6a23c\"></circle></svg><span data-wb-text-id=\"t0\">Sreekovil at dawn</span></div><div class=\"gi\"><svg viewBox=\"0 0 200 200\" aria-hidden=\"true\"><rect width=\"200\" height=\"200\" fill=\"#2a1210\"></rect><ellipse cx=\"100\" cy=\"60\" rx=\"24\" ry=\"4\" fill=\"#d6a23c\"></ellipse><circle cx=\"80\" cy=\"56\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"90\" cy=\"56\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"100\" cy=\"56\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"110\" cy=\"56\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"120\" cy=\"56\" r=\"2.5\" fill=\"#ffb02e\"></circle><ellipse cx=\"100\" cy=\"80\" rx=\"28\" ry=\"4\" fill=\"#d6a23c\"></ellipse><circle cx=\"76\" cy=\"76\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"88\" cy=\"76\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"100\" cy=\"76\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"112\" cy=\"76\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"124\" cy=\"76\" r=\"2.5\" fill=\"#ffb02e\"></circle><ellipse cx=\"100\" cy=\"100\" rx=\"32\" ry=\"4\" fill=\"#d6a23c\"></ellipse><circle cx=\"72\" cy=\"96\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"86\" cy=\"96\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"100\" cy=\"96\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"114\" cy=\"96\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"128\" cy=\"96\" r=\"2.5\" fill=\"#ffb02e\"></circle><ellipse cx=\"100\" cy=\"120\" rx=\"36\" ry=\"4\" fill=\"#d6a23c\"></ellipse><circle cx=\"68\" cy=\"116\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"84\" cy=\"116\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"100\" cy=\"116\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"116\" cy=\"116\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"132\" cy=\"116\" r=\"2.5\" fill=\"#ffb02e\"></circle><ellipse cx=\"100\" cy=\"140\" rx=\"40\" ry=\"4\" fill=\"#d6a23c\"></ellipse><circle cx=\"64\" cy=\"136\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"82\" cy=\"136\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"100\" cy=\"136\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"118\" cy=\"136\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"136\" cy=\"136\" r=\"2.5\" fill=\"#ffb02e\"></circle><ellipse cx=\"100\" cy=\"160\" rx=\"44\" ry=\"4\" fill=\"#d6a23c\"></ellipse><circle cx=\"60\" cy=\"156\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"80\" cy=\"156\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"100\" cy=\"156\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"120\" cy=\"156\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"140\" cy=\"156\" r=\"2.5\" fill=\"#ffb02e\"></circle><rect x=\"97\" y=\"56\" width=\"6\" height=\"130\" fill=\"#b8862b\"></rect></svg><span data-wb-text-id=\"t1\">Deepasthambham lit</span></div><div class=\"gi\"><svg viewBox=\"0 0 200 200\" aria-hidden=\"true\"><rect width=\"200\" height=\"200\" fill=\"#2a1210\"></rect><ellipse cx=\"100\" cy=\"60\" rx=\"24\" ry=\"4\" fill=\"#d6a23c\"></ellipse><circle cx=\"80\" cy=\"56\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"90\" cy=\"56\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"100\" cy=\"56\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"110\" cy=\"56\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"120\" cy=\"56\" r=\"2.5\" fill=\"#ffb02e\"></circle><ellipse cx=\"100\" cy=\"80\" rx=\"28\" ry=\"4\" fill=\"#d6a23c\"></ellipse><circle cx=\"76\" cy=\"76\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"88\" cy=\"76\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"100\" cy=\"76\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"112\" cy=\"76\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"124\" cy=\"76\" r=\"2.5\" fill=\"#ffb02e\"></circle><ellipse cx=\"100\" cy=\"100\" rx=\"32\" ry=\"4\" fill=\"#d6a23c\"></ellipse><circle cx=\"72\" cy=\"96\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"86\" cy=\"96\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"100\" cy=\"96\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"114\" cy=\"96\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"128\" cy=\"96\" r=\"2.5\" fill=\"#ffb02e\"></circle><ellipse cx=\"100\" cy=\"120\" rx=\"36\" ry=\"4\" fill=\"#d6a23c\"></ellipse><circle cx=\"68\" cy=\"116\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"84\" cy=\"116\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"100\" cy=\"116\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"116\" cy=\"116\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"132\" cy=\"116\" r=\"2.5\" fill=\"#ffb02e\"></circle><ellipse cx=\"100\" cy=\"140\" rx=\"40\" ry=\"4\" fill=\"#d6a23c\"></ellipse><circle cx=\"64\" cy=\"136\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"82\" cy=\"136\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"100\" cy=\"136\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"118\" cy=\"136\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"136\" cy=\"136\" r=\"2.5\" fill=\"#ffb02e\"></circle><ellipse cx=\"100\" cy=\"160\" rx=\"44\" ry=\"4\" fill=\"#d6a23c\"></ellipse><circle cx=\"60\" cy=\"156\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"80\" cy=\"156\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"100\" cy=\"156\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"120\" cy=\"156\" r=\"2.5\" fill=\"#ffb02e\"></circle><circle cx=\"140\" cy=\"156\" r=\"2.5\" fill=\"#ffb02e\"></circle><rect x=\"97\" y=\"56\" width=\"6\" height=\"130\" fill=\"#b8862b\"></rect></svg><span data-wb-text-id=\"t2\">Chuttuvilakku night</span></div><div class=\"gi\"><svg viewBox=\"0 0 200 200\" aria-hidden=\"true\"><rect width=\"200\" height=\"200\" fill=\"#f8e3b8\"></rect><circle cx=\"40\" cy=\"100\" r=\"12\" fill=\"#d6a23c\"></circle><circle cx=\"60\" cy=\"114\" r=\"12\" fill=\"#b3262e\"></circle><circle cx=\"80\" cy=\"100\" r=\"12\" fill=\"#d6a23c\"></circle><circle cx=\"100\" cy=\"114\" r=\"12\" fill=\"#b3262e\"></circle><circle cx=\"120\" cy=\"100\" r=\"12\" fill=\"#d6a23c\"></circle><circle cx=\"140\" cy=\"114\" r=\"12\" fill=\"#b3262e\"></circle><circle cx=\"160\" cy=\"100\" r=\"12\" fill=\"#d6a23c\"></circle><path d=\"M30 100Q100 160 170 100\" stroke=\"#2f5a3a\" stroke-width=\"3\" fill=\"none\"></path></svg><span data-wb-text-id=\"t3\">Flower offerings</span></div><div class=\"gi\"><svg viewBox=\"0 0 200 200\" aria-hidden=\"true\"><rect width=\"200\" height=\"200\" fill=\"#f4c77a\"></rect><polygon points=\"40,150 160,150 140,110 60,110\" fill=\"#6a1220\"></polygon><polygon points=\"62,112 138,112 122,80 78,80\" fill=\"#6a1220\"></polygon><rect x=\"62\" y=\"150\" width=\"76\" height=\"30\" fill=\"#efe1c3\"></rect><circle cx=\"100\" cy=\"70\" r=\"5\" fill=\"#d6a23c\"></circle></svg><span data-wb-text-id=\"t4\">Utsavam procession</span></div><div class=\"gi\"><svg viewBox=\"0 0 200 200\" aria-hidden=\"true\"><rect width=\"200\" height=\"200\" fill=\"#f8e3b8\"></rect><circle cx=\"40\" cy=\"100\" r=\"12\" fill=\"#d6a23c\"></circle><circle cx=\"60\" cy=\"114\" r=\"12\" fill=\"#b3262e\"></circle><circle cx=\"80\" cy=\"100\" r=\"12\" fill=\"#d6a23c\"></circle><circle cx=\"100\" cy=\"114\" r=\"12\" fill=\"#b3262e\"></circle><circle cx=\"120\" cy=\"100\" r=\"12\" fill=\"#d6a23c\"></circle><circle cx=\"140\" cy=\"114\" r=\"12\" fill=\"#b3262e\"></circle><circle cx=\"160\" cy=\"100\" r=\"12\" fill=\"#d6a23c\"></circle><path d=\"M30 100Q100 160 170 100\" stroke=\"#2f5a3a\" stroke-width=\"3\" fill=\"none\"></path></svg><span data-wb-text-id=\"t5\">Morning pooja</span></div><div class=\"gi\"><svg viewBox=\"0 0 200 200\" aria-hidden=\"true\"><rect width=\"200\" height=\"200\" fill=\"#e9e2cc\"></rect><rect x=\"30\" y=\"90\" width=\"140\" height=\"10\" fill=\"#8a5a33\"></rect><ellipse cx=\"46\" cy=\"86\" rx=\"11\" ry=\"5\" fill=\"#2f5a3a\"></ellipse><circle cx=\"46\" cy=\"83\" r=\"5\" fill=\"#fbf3e2\"></circle><ellipse cx=\"73\" cy=\"86\" rx=\"11\" ry=\"5\" fill=\"#2f5a3a\"></ellipse><circle cx=\"73\" cy=\"83\" r=\"5\" fill=\"#fbf3e2\"></circle><ellipse cx=\"100\" cy=\"86\" rx=\"11\" ry=\"5\" fill=\"#2f5a3a\"></ellipse><circle cx=\"100\" cy=\"83\" r=\"5\" fill=\"#fbf3e2\"></circle><ellipse cx=\"127\" cy=\"86\" rx=\"11\" ry=\"5\" fill=\"#2f5a3a\"></ellipse><circle cx=\"127\" cy=\"83\" r=\"5\" fill=\"#fbf3e2\"></circle><ellipse cx=\"154\" cy=\"86\" rx=\"11\" ry=\"5\" fill=\"#2f5a3a\"></ellipse><circle cx=\"154\" cy=\"83\" r=\"5\" fill=\"#fbf3e2\"></circle><path d=\"M40 120h120\" stroke=\"#2f5a3a\" stroke-width=\"3\"></path></svg><span data-wb-text-id=\"t6\">Annadanam hall</span></div><div class=\"gi\"><svg viewBox=\"0 0 200 200\" aria-hidden=\"true\"><rect width=\"200\" height=\"200\" fill=\"#bcd3d6\"></rect><rect x=\"20\" y=\"110\" width=\"160\" height=\"70\" fill=\"#5f8fa0\"></rect><rect x=\"20\" y=\"102\" width=\"160\" height=\"8\" fill=\"#b9a98a\"></rect><rect x=\"26\" y=\"94\" width=\"148\" height=\"8\" fill=\"#b9a98a\"></rect><rect x=\"32\" y=\"86\" width=\"136\" height=\"8\" fill=\"#b9a98a\"></rect><rect x=\"38\" y=\"78\" width=\"124\" height=\"8\" fill=\"#b9a98a\"></rect><polygon points=\"60,70 140,70 124,46 76,46\" fill=\"#6a1220\"></polygon></svg><span data-wb-text-id=\"t7\">Temple pond</span></div><div class=\"gi\"><svg viewBox=\"0 0 200 200\" aria-hidden=\"true\"><rect width=\"200\" height=\"200\" fill=\"#f8e3b8\"></rect><circle cx=\"40\" cy=\"100\" r=\"12\" fill=\"#d6a23c\"></circle><circle cx=\"60\" cy=\"114\" r=\"12\" fill=\"#b3262e\"></circle><circle cx=\"80\" cy=\"100\" r=\"12\" fill=\"#d6a23c\"></circle><circle cx=\"100\" cy=\"114\" r=\"12\" fill=\"#b3262e\"></circle><circle cx=\"120\" cy=\"100\" r=\"12\" fill=\"#d6a23c\"></circle><circle cx=\"140\" cy=\"114\" r=\"12\" fill=\"#b3262e\"></circle><circle cx=\"160\" cy=\"100\" r=\"12\" fill=\"#d6a23c\"></circle><path d=\"M30 100Q100 160 170 100\" stroke=\"#2f5a3a\" stroke-width=\"3\" fill=\"none\"></path></svg><span data-wb-text-id=\"t8\">Navaratri kolu</span></div></div>\n <p class=\"note\" style=\"margin-top:14px\" data-wb-text-id=\"t9\">Illustrated placeholders — replace with the temple's own photographs.</p>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d67a1ba7{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d67a1ba7[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d67a1ba7[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d67a1ba7 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d67a1ba7{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d67a1ba7 p{margin:0 0 1em}\n.wb-site .wbi-be49d67a1ba7 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d67a1ba7 .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-be49d67a1ba7 .note{font-size:13.5px;color:var(--muted)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d67a1ba7 *, .wb-site .wbi-be49d67a1ba7 *::before, .wb-site .wbi-be49d67a1ba7 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d67a1ba7 .gal{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr))}\n.wb-site .wbi-be49d67a1ba7 .gal .gi{all:unset;cursor:pointer;border-radius:14px;overflow:hidden;display:block;position:relative;aspect-ratio:1}\n.wb-site .wbi-be49d67a1ba7 .gal .gi:focus-visible{outline:3px solid var(--goldf)}\n.wb-site .wbi-be49d67a1ba7 .gal svg{width:100%;height:100%;display:block}\n.wb-site .wbi-be49d67a1ba7 .gal span{position:absolute;left:0;right:0;bottom:0;padding:24px 14px 12px;color:#fff;background:linear-gradient(transparent,#000a);font-weight:500}",
     "scope": "wbi-be49d67a1ba7",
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
     "mediaSlots": []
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
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d696bf34{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d696bf34[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d696bf34[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d696bf34 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d696bf34{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d696bf34 h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d696bf34 h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-be49d696bf34 p{margin:0 0 1em}\n.wb-site .wbi-be49d696bf34 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d696bf34 .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d696bf34 *, .wb-site .wbi-be49d696bf34 *::before, .wb-site .wbi-be49d696bf34 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d696bf34 .pagehead{background:var(--mbg);color:var(--ivory);padding:clamp(36px,5cqw,64px) max(5cqw,16px)}\n.wb-site .wbi-be49d696bf34 .pagehead h1{color:var(--ivory)}\n.wb-site .wbi-be49d696bf34 .pagehead p{max-width:62ch;opacity:.88;margin:0}",
     "scope": "wbi-be49d696bf34",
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
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\"><div class=\"wrap dn\" style=\"grid-template-columns:1fr\">\n <div>\n  <h2 data-wb-text-id=\"t0\">Community programmes</h2>\n  <p class=\"note\" data-wb-text-id=\"t1\">Sample programmes and figures.</p>\n  <div class=\"prog\" id=\"csr\" style=\"grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))\"><div class=\"card\"><h3 style=\"margin:0\" data-wb-text-id=\"t2\">Annadanam</h3><p style=\"margin:2px 0 0;color:var(--muted);font-size:15px\" data-wb-text-id=\"t3\">Free noon meal for devotees and families in need.</p><div class=\"bar\"><i style=\"width:80%\"></i></div><small class=\"note\" data-wb-text-id=\"t4\">3,200 of 4,000 meals this month</small></div><div class=\"card\"><h3 style=\"margin:0\" data-wb-text-id=\"t5\">Vidya scholarships</h3><p style=\"margin:2px 0 0;color:var(--muted);font-size:15px\" data-wb-text-id=\"t6\">Fees and books for students from the village.</p><div class=\"bar\"><i style=\"width:76%\"></i></div><small class=\"note\" data-wb-text-id=\"t7\">38 of 50 students supported</small></div><div class=\"card\"><h3 style=\"margin:0\" data-wb-text-id=\"t8\">Health camps</h3><p style=\"margin:2px 0 0;color:var(--muted);font-size:15px\" data-wb-text-id=\"t9\">Quarterly medical camps with local doctors.</p><div class=\"bar\"><i style=\"width:75%\"></i></div><small class=\"note\" data-wb-text-id=\"t10\">3 of 4 camps this year</small></div><div class=\"card\"><h3 style=\"margin:0\" data-wb-text-id=\"t11\">Kavu conservation</h3><p style=\"margin:2px 0 0;color:var(--muted);font-size:15px\" data-wb-text-id=\"t12\">Protecting the sacred grove and pond.</p><div class=\"bar\"><i style=\"width:62%\"></i></div><small class=\"note\" data-wb-text-id=\"t13\">62 of 100 % of plan done</small></div></div>\n  <div class=\"card\" style=\"padding:22px;margin-top:24px\">\n   <h3 style=\"color:var(--maroon)\" data-wb-text-id=\"t14\">Volunteer with the temple</h3>\n   <form id=\"volForm\" class=\"row2\" style=\"align-items:end\" data-wb-imported-form=\"\" data-wb-form-index=\"0\">\n    <div class=\"field\"><label for=\"vName\" data-wb-text-id=\"t15\">Name</label><input id=\"vName\" required=\"\" name=\"name\"></div>\n    <div class=\"field\"><label for=\"vPhone\" data-wb-text-id=\"t16\">Phone</label><input id=\"vPhone\" type=\"tel\" required=\"\" name=\"phone\"></div>\n    <div class=\"field\"><label for=\"vArea\" data-wb-text-id=\"t17\">I can help with</label><select id=\"vArea\" name=\"help_with\"><option data-wb-text-id=\"t18\">Festival arrangements</option><option data-wb-text-id=\"t19\">Annadanam kitchen</option><option data-wb-text-id=\"t20\">Health camps</option><option data-wb-text-id=\"t21\">Teaching / tuition</option></select></div>\n    <div class=\"field\"><button class=\"btn\" style=\"width:100%\" type=\"submit\" data-wb-text-id=\"t22\">Register</button></div>\n   <input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form>\n   \n  </div>\n </div>\n \n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d6193bdc{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d6193bdc[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d6193bdc[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d6193bdc *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d6193bdc{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d6193bdc h2, .wb-site .wbi-be49d6193bdc h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d6193bdc h2{font-size:clamp(28px,3.6cqw,40px);color:var(--maroon)}\n.wb-site .wbi-be49d6193bdc h3{font-size:21px}\n.wb-site .wbi-be49d6193bdc p{margin:0 0 1em}\n.wb-site .wbi-be49d6193bdc .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d6193bdc .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-be49d6193bdc .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-be49d6193bdc .btn:hover{background:#5c0f1c}\n.wb-site .wbi-be49d6193bdc .btn:focus-visible, .wb-site .wbi-be49d6193bdc input:focus-visible, .wb-site .wbi-be49d6193bdc select:focus-visible, .wb-site .wbi-be49d6193bdc button:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-be49d6193bdc .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n.wb-site .wbi-be49d6193bdc .note{font-size:13.5px;color:var(--muted)}\n.wb-site .wbi-be49d6193bdc label{display:block;font-weight:500;font-size:14.5px;margin:0 0 4px}\n.wb-site .wbi-be49d6193bdc input, .wb-site .wbi-be49d6193bdc select{width:100%;font:16px Mukta,sans-serif;padding:10px 12px;min-height:46px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink)}\n.wb-site .wbi-be49d6193bdc .field{margin-bottom:14px}\n.wb-site .wbi-be49d6193bdc .row2{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr))}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d6193bdc *, .wb-site .wbi-be49d6193bdc *::before, .wb-site .wbi-be49d6193bdc *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d6193bdc .dn{display:grid;grid-template-columns:minmax(0,1fr) 400px;gap:28px;align-items:start}\n.wb-site .wbi-be49d6193bdc .prog{display:grid;gap:16px}\n.wb-site .wbi-be49d6193bdc .prog .card{padding:20px}\n.wb-site .wbi-be49d6193bdc .bar{height:10px;border-radius:5px;background:var(--line);overflow:hidden;margin:10px 0 6px}\n.wb-site .wbi-be49d6193bdc .bar i{display:block;height:100%;background:var(--green)}\n@container wb-site (max-width:900px){.wb-site .wbi-be49d6193bdc .dn{grid-template-columns:1fr}}",
     "scope": "wbi-be49d6193bdc",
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
       "id": "t2",
       "label": "Subheading",
       "value": "Annadanam"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Free noon meal for devotees and families in need."
      },
      {
       "id": "t4",
       "label": "Small text",
       "value": "3,200 of 4,000 meals this month"
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Vidya scholarships"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Fees and books for students from the village."
      },
      {
       "id": "t7",
       "label": "Small text",
       "value": "38 of 50 students supported"
      },
      {
       "id": "t8",
       "label": "Subheading",
       "value": "Health camps"
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "Quarterly medical camps with local doctors."
      },
      {
       "id": "t10",
       "label": "Small text",
       "value": "3 of 4 camps this year"
      },
      {
       "id": "t11",
       "label": "Subheading",
       "value": "Kavu conservation"
      },
      {
       "id": "t12",
       "label": "Paragraph",
       "value": "Protecting the sacred grove and pond."
      },
      {
       "id": "t13",
       "label": "Small text",
       "value": "62 of 100 % of plan done"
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
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d6ede5b0{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d6ede5b0[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d6ede5b0[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d6ede5b0 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d6ede5b0{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d6ede5b0 h1{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d6ede5b0 h1{font-size:clamp(34px,5cqw,52px)}\n.wb-site .wbi-be49d6ede5b0 p{margin:0 0 1em}\n.wb-site .wbi-be49d6ede5b0 .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d6ede5b0 .kasavu{height:12px;background:linear-gradient(var(--goldf) 0 4px,transparent 4px 6px,var(--goldf) 6px 7px,transparent 7px)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d6ede5b0 *, .wb-site .wbi-be49d6ede5b0 *::before, .wb-site .wbi-be49d6ede5b0 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d6ede5b0 .pagehead{background:var(--mbg);color:var(--ivory);padding:clamp(36px,5cqw,64px) max(5cqw,16px)}\n.wb-site .wbi-be49d6ede5b0 .pagehead h1{color:var(--ivory)}\n.wb-site .wbi-be49d6ede5b0 .pagehead p{max-width:62ch;opacity:.88;margin:0}",
     "scope": "wbi-be49d6ede5b0",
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
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"band\"><div class=\"wrap two\">\n <div>\n  <svg class=\"map\" viewBox=\"0 0 600 320\" role=\"img\" aria-label=\"Schematic map placeholder\">\n   <rect width=\"600\" height=\"320\" fill=\"#eef0e2\" style=\"fill:#e9ecdc\"></rect>\n   <path d=\"M0 220 C150 200 260 260 600 180\" stroke=\"#9cb4d6\" stroke-width=\"22\" fill=\"none\"></path>\n   <path d=\"M60 0 L180 320 M0 90 H600 M420 0 L360 320\" stroke=\"#fff\" stroke-width=\"10\"></path>\n   <path d=\"M60 0 L180 320 M0 90 H600 M420 0 L360 320\" stroke=\"#d6c9a8\" stroke-width=\"2\"></path>\n   <circle cx=\"300\" cy=\"140\" r=\"34\" fill=\"#6a1220\" opacity=\".15\"></circle><path d=\"M300 162c-14-18-22-28-22-40a22 22 0 0 1 44 0c0 12-8 22-22 40z\" fill=\"#7a1526\"></path><circle cx=\"300\" cy=\"122\" r=\"8\" fill=\"#f1cf7e\"></circle>\n   <text x=\"326\" y=\"128\" font-family=\"Marcellus,serif\" font-size=\"18\" fill=\"#2a1712\">Temple</text>\n  </svg>\n  <p class=\"note\" style=\"margin-top:8px\" data-wb-text-id=\"t0\">Map placeholder — embed the temple's Google Maps location when deploying.</p>\n  <h3 style=\"margin-top:24px\" data-wb-text-id=\"t1\">How to reach</h3>\n  <table><tbody>\n   <tr><td class=\"t\" data-wb-text-id=\"t2\">By rail</td><td data-wb-text-id=\"t3\">Nearest railway station — to be added</td></tr>\n   <tr><td class=\"t\" data-wb-text-id=\"t4\">By bus</td><td data-wb-text-id=\"t5\">Nearest bus stand — to be added</td></tr>\n   <tr><td class=\"t\" data-wb-text-id=\"t6\">By air</td><td data-wb-text-id=\"t7\">Nearest airport — to be added</td></tr>\n  </tbody></table>\n </div>\n <div>\n  <div class=\"card\" style=\"padding:22px;margin-bottom:20px\">\n   <h3 style=\"color:var(--maroon)\" data-wb-text-id=\"t8\">Temple office</h3>\n   <p style=\"margin:0\" data-wb-text-id=\"t9\">Kokkaranikavu Sri Durga Devi Temple<br>Address — to be added, Kerala<br>Phone: <b data-wb-text-id=\"t10\">to be added</b><br>Email: <b data-wb-text-id=\"t11\">to be added</b><br>Office hours: 7:00 am – 12:00 pm, 4:00 pm – 7:30 pm</p>\n  </div>\n  <form class=\"card\" id=\"cForm\" style=\"padding:22px\" data-wb-imported-form=\"\" data-wb-form-index=\"0\">\n   <h3 style=\"color:var(--maroon)\" data-wb-text-id=\"t12\">Send a message</h3>\n   <div class=\"row2\"><div class=\"field\"><label for=\"cName\" data-wb-text-id=\"t13\">Name</label><input id=\"cName\" required=\"\" name=\"name\"></div><div class=\"field\"><label for=\"cMail\" data-wb-text-id=\"t14\">Email</label><input id=\"cMail\" type=\"email\" required=\"\" name=\"email\"></div></div>\n   <div class=\"field\"><label for=\"cTopic\" data-wb-text-id=\"t15\">Topic</label><select id=\"cTopic\" name=\"topic\"><option data-wb-text-id=\"t16\">Pooja booking</option><option data-wb-text-id=\"t17\">Store order</option><option data-wb-text-id=\"t18\">Festival sponsorship</option><option data-wb-text-id=\"t19\">Donations &amp; receipts</option><option data-wb-text-id=\"t20\">Other</option></select></div>\n   <div class=\"field\"><label for=\"cMsg\" data-wb-text-id=\"t21\">Message</label><textarea id=\"cMsg\" rows=\"4\" required=\"\" name=\"message\"></textarea></div>\n   <button class=\"btn\" type=\"submit\" data-wb-text-id=\"t22\">Send message</button>\n   \n  <input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form>\n </div>\n</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600&family=Noto+Serif+Malayalam:wght@500&display=swap\");\n.wb-site .wbi-be49d60b167b{color-scheme:light;--bg:#fbf6ec;--paper:#fffdf8;--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--mbg:#6a1220;--gold:#9a6c17;--goldf:#d6a23c;--green:#2f5a3a;--line:#e7dac3;--ivory:#fbf3e2}\n.wb-site .wbi-be49d60b167b[data-theme=light]{color-scheme:light}\n.wb-site .wbi-be49d60b167b[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-be49d60b167b *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-be49d60b167b{background:var(--bg);color:var(--ink);font:16.5px/1.6 Mukta,system-ui,sans-serif}\n.wb-site .wbi-be49d60b167b h3{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-be49d60b167b h3{font-size:21px}\n.wb-site .wbi-be49d60b167b p{margin:0 0 1em}\n.wb-site .wbi-be49d60b167b .wrap{max-width:1200px;margin:0 auto}\n.wb-site .wbi-be49d60b167b .band{padding:clamp(32px,5cqw,72px) max(5cqw,16px)}\n.wb-site .wbi-be49d60b167b .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #7a1526;background:#7a1526;color:var(--ivory);font:600 15.5px Mukta,sans-serif;text-decoration:none;cursor:pointer}\n.wb-site .wbi-be49d60b167b .btn:hover{background:#5c0f1c}\n.wb-site .wbi-be49d60b167b .btn:focus-visible, .wb-site .wbi-be49d60b167b input:focus-visible, .wb-site .wbi-be49d60b167b select:focus-visible, .wb-site .wbi-be49d60b167b textarea:focus-visible, .wb-site .wbi-be49d60b167b button:focus-visible{outline:3px solid var(--goldf);outline-offset:2px}\n.wb-site .wbi-be49d60b167b .card{background:var(--paper);border:1px solid var(--line);border-radius:14px}\n.wb-site .wbi-be49d60b167b .note{font-size:13.5px;color:var(--muted)}\n.wb-site .wbi-be49d60b167b label{display:block;font-weight:500;font-size:14.5px;margin:0 0 4px}\n.wb-site .wbi-be49d60b167b input, .wb-site .wbi-be49d60b167b select, .wb-site .wbi-be49d60b167b textarea{width:100%;font:16px Mukta,sans-serif;padding:10px 12px;min-height:46px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink)}\n.wb-site .wbi-be49d60b167b .field{margin-bottom:14px}\n.wb-site .wbi-be49d60b167b .row2{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr))}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-be49d60b167b *, .wb-site .wbi-be49d60b167b *::before, .wb-site .wbi-be49d60b167b *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-be49d60b167b .two{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:clamp(24px,4cqw,56px)}\n.wb-site .wbi-be49d60b167b table{width:100%;border-collapse:collapse}\n.wb-site .wbi-be49d60b167b td{padding:11px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}\n.wb-site .wbi-be49d60b167b td.t{white-space:nowrap;font-weight:600;color:var(--maroon)}\n@container wb-site (max-width:860px){.wb-site .wbi-be49d60b167b .two{grid-template-columns:1fr}}\n.wb-site .wbi-be49d60b167b .map{width:100%;height:auto;border-radius:14px;display:block;border:1px solid var(--line)}",
     "scope": "wbi-be49d60b167b",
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
     "mediaSlots": []
    }
   }
  ]
 }
} as unknown as { header: TemplateHeader; footer: TemplateFooter; blocks: Blocks };
