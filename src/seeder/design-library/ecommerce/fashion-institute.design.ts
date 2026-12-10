/**
 * Fashion Institute design blocks, made by the website builder's HTML import from the Fashion Institute design
 * (Fashion-Institute-Template.zip). Generated data: change it in the editor and re-export rather than by hand.
 * The store grid, course fee, workshop and application fee forms are filled from the live shop (site-kit/shop-design-hooks).
 */
import { env } from "../../../config/env.js";
import type { TemplateFooter, TemplateHeader, TemplateSection } from "../../../modules/websites/types/template.types.js";

const ASSETS = `${env.FRONTEND_URL}/template-assets/fashion-institute`;

/** Public URL of one of the design's pictures (frontend public/template-assets/fashion-institute). */
export const fashionAsset = (file: string) => `${ASSETS}/${file}`;

type Blocks = Record<string, TemplateSection[]>;

/** Imported design blocks; {{FASHION_ASSETS}} marks where each picture lives. */
const DESIGN = {
 "header": {
  "design": "logo-left",
  "logo": {
   "url": "{{FASHION_ASSETS}}/images/logo.svg",
   "alt": "Atelier Fashion Institute"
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
    "label": "Courses",
    "href": "/courses"
   },
   {
    "label": "Student Portfolio",
    "href": "/portfolio"
   },
   {
    "label": "Gallery",
    "href": "/gallery"
   },
   {
    "label": "Workshops & Events",
    "href": "/workshops"
   },
   {
    "label": "Online Store",
    "href": "/shop"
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
   "html": "<header>\n <nav class=\"nav\" aria-label=\"Main\">\n  <a class=\"logo\" href=\"/\" aria-label=\"Atelier Fashion Institute home\"><img class=\"mark\" src=\"{{FASHION_ASSETS}}/images/logo.svg\" width=\"46\" height=\"46\" alt=\"\" data-wb-media-key=\"m0\"><b data-wb-text-id=\"t0\">ATELIER</b><span data-wb-text-id=\"t1\">Fashion Institute</span></a>\n  <div class=\"links\" data-wb-nav=\"\" data-wb-nav-open-class=\"open\"><a href=\"/\" class=\"\" data-wb-text-id=\"t2\">Home</a><a href=\"/about\" class=\"\" data-wb-text-id=\"t3\">About Us</a><a href=\"/courses\" class=\"\" data-wb-text-id=\"t4\">Courses</a><a href=\"/portfolio\" class=\"\" data-wb-text-id=\"t5\">Student Portfolio</a><a href=\"/gallery\" class=\"\" data-wb-text-id=\"t6\">Gallery</a><a href=\"/workshops\" class=\"\" data-wb-text-id=\"t7\">Workshops &amp; Events</a><a href=\"/shop\" class=\"\" data-wb-text-id=\"t8\">Online Store</a><a href=\"/contact\" class=\"\" data-wb-text-id=\"t9\">Contact Us</a></div>\n  <div class=\"acts\">\n   <a class=\"icon\" href=\"/account?panel=wishlist\" aria-label=\"Wishlist\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><path d=\"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z\"></path></svg></a>\n   <a class=\"icon\" href=\"/account?panel=cart\" aria-label=\"Cart\" data-wb-cart-summary=\"\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><path d=\"M5 8h14l-1.2 11H6.2z\"></path><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"></path></svg><span class=\"badge\" data-wb-cart-summary-count=\"\" data-wb-text-id=\"t10\">0</span></a>\n   <a class=\"btn ghost sm\" href=\"/enquire\" data-wb-text-id=\"t11\">Enquire Now</a>\n   <a class=\"btn sm\" href=\"/apply\" data-wb-text-id=\"t12\">Apply Now</a>\n   <button class=\"icon menubtn\" aria-label=\"Open menu\" type=\"button\" data-wb-nav-toggle=\"\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><path d=\"M4 7h16M4 12h16M4 17h16\"></path></svg></button>\n  </div>\n </nav>\n</header>",
   "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb247735{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb247735[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb247735[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb247735 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb247735{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb247735 a{color:inherit}\n.wb-site .wbi-9c94bb247735 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bb247735 .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bb247735 .btn.ghost{background:transparent;color:var(--ink)}\n.wb-site .wbi-9c94bb247735 .btn.ghost:hover{background:var(--ink);color:var(--bg)}\n.wb-site .wbi-9c94bb247735 .btn.sm{min-height:36px;padding:0 14px;font-size:14px}\n.wb-site .wbi-9c94bb247735 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb247735 *, .wb-site .wbi-9c94bb247735 *::before, .wb-site .wbi-9c94bb247735 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb247735 header{position:sticky;top:0;z-index:40;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}\n.wb-site .wbi-9c94bb247735 .nav{display:flex;align-items:center;gap:18px;max-width:1340px;margin:0 auto;padding:12px max(3cqw,16px)}\n.wb-site .wbi-9c94bb247735 .logo{display:flex;align-items:center;gap:10px;color:var(--ink);text-decoration:none;flex:none}\n.wb-site .wbi-9c94bb247735 .logo .mark{width:46px;height:46px;flex:none}\n.wb-site .wbi-9c94bb247735 .logo b{font:600 30px \"Cormorant Garamond\",serif;letter-spacing:.12em;line-height:1}\n.wb-site .wbi-9c94bb247735 .logo span{font-size:12px;color:var(--mut);line-height:1.2;max-width:120px}\n.wb-site .wbi-9c94bb247735 .links{display:flex;gap:4px;flex-wrap:wrap;margin-left:auto}\n.wb-site .wbi-9c94bb247735 .links a{padding:8px 9px;text-decoration:none;font-size:14.5px;border-bottom:1px solid transparent}\n.wb-site .wbi-9c94bb247735 .links a:hover{border-color:var(--gold)}\n.wb-site .wbi-9c94bb247735 .acts{display:flex;gap:8px;align-items:center}\n.wb-site .wbi-9c94bb247735 .icon{position:relative;display:inline-grid;place-items:center;width:44px;height:44px;border:0;background:none;color:var(--ink);cursor:pointer;text-decoration:none}\n.wb-site .wbi-9c94bb247735 .icon svg{width:22px;height:22px}\n.wb-site .wbi-9c94bb247735 .acts .btn{white-space:nowrap}\n.wb-site .wbi-9c94bb247735 .badge{position:absolute;top:4px;right:2px;background:var(--gold);color:#fff;font-size:11px;min-width:18px;height:18px;border-radius:9px;display:grid;place-items:center;padding:0 4px}\n@container wb-site (max-width:1320px){.wb-site .wbi-9c94bb247735 .links{display:none}\n.wb-site .wbi-9c94bb247735 .acts{margin-left:auto}}\n@container wb-site (max-width:560px){.wb-site .wbi-9c94bb247735 .acts .btn.ghost{display:none}\n.wb-site .wbi-9c94bb247735 .logo span{display:none}\n.wb-site .wbi-9c94bb247735 .acts .btn{padding:0 12px}}\n.wb-site .wbi-9c94bb247735{color-scheme:light}\n.wb-site .wbi-9c94bb247735 .nav{position:relative}\n.wb-site .wbi-9c94bb247735 .menubtn{display:none}\n@container wb-site (max-width:1320px){.wb-site .wbi-9c94bb247735 .menubtn{display:inline-grid}}\n@container wb-site (max-width:430px){.wb-site .wbi-9c94bb247735 .logo b{font-size:23px;letter-spacing:.08em}\n.wb-site .wbi-9c94bb247735 .logo .mark{width:36px;height:36px}\n.wb-site .wbi-9c94bb247735 .acts{gap:2px}\n.wb-site .wbi-9c94bb247735 .acts .btn{padding:0 10px;font-size:13px}}\n@container wb-site (max-width:1320px){.wb-site .wbi-9c94bb247735 .links.open{display:flex;position:absolute;top:100%;left:0;right:0;z-index:60;flex-direction:column;gap:0;background:var(--bg);padding:10px 20px 16px;border-bottom:1px solid var(--line);box-shadow:0 12px 24px rgba(0,0,0,.08)}\n.wb-site .wbi-9c94bb247735 .links.open a{font:500 22px \"Cormorant Garamond\",serif;padding:10px 0;border-bottom:1px solid var(--line)}}",
   "scope": "wbi-9c94bb247735",
   "texts": [
    {
     "id": "t0",
     "label": "Bold text",
     "value": "ATELIER"
    },
    {
     "id": "t1",
     "label": "Text",
     "value": "Fashion Institute"
    },
    {
     "id": "t2",
     "label": "Link",
     "value": "Home"
    },
    {
     "id": "t3",
     "label": "Link",
     "value": "About Us"
    },
    {
     "id": "t4",
     "label": "Link",
     "value": "Courses"
    },
    {
     "id": "t5",
     "label": "Link",
     "value": "Student Portfolio"
    },
    {
     "id": "t6",
     "label": "Link",
     "value": "Gallery"
    },
    {
     "id": "t7",
     "label": "Link",
     "value": "Workshops & Events"
    },
    {
     "id": "t8",
     "label": "Link",
     "value": "Online Store"
    },
    {
     "id": "t9",
     "label": "Link",
     "value": "Contact Us"
    },
    {
     "id": "t10",
     "label": "Text",
     "value": "0"
    },
    {
     "id": "t11",
     "label": "Link",
     "value": "Enquire Now"
    },
    {
     "id": "t12",
     "label": "Link",
     "value": "Apply Now"
    }
   ],
   "mediaSlots": [
    {
     "key": "m0",
     "kind": "image",
     "url": "{{FASHION_ASSETS}}/images/logo.svg"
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
   "html": "<footer>\n <div class=\"fgrid\">\n  <div><a class=\"logo\" href=\"/\" style=\"color:#efe9df;margin-bottom:14px\" aria-label=\"Atelier Fashion Institute home\"><img class=\"mark\" src=\"{{FASHION_ASSETS}}/images/logo-light.svg\" width=\"46\" height=\"46\" alt=\"\" data-wb-media-key=\"m0\"><b data-wb-text-id=\"t0\">ATELIER</b><span style=\"color:#c9c1b4\" data-wb-text-id=\"t1\">Fashion Institute</span></a><p style=\"color:#c9c1b4\" data-wb-text-id=\"t2\">Hands-on training in fashion design, pattern making and tailoring.</p><p style=\"font-size:14px\" data-wb-text-id=\"t3\">2nd Floor, Design House, 14 MG Road, Your City, State 000000</p><p style=\"font-size:14px\"><a href=\"https://www.google.com/maps\" data-wb-text-id=\"t4\">Open in Google Maps ↗</a></p></div>\n  <div><h4 data-wb-text-id=\"t5\">Explore</h4><ul><li><a href=\"/about\" data-wb-text-id=\"t6\">About Us</a></li><li><a href=\"/courses\" data-wb-text-id=\"t7\">Courses</a></li><li><a href=\"/portfolio\" data-wb-text-id=\"t8\">Student Portfolio</a></li><li><a href=\"/gallery\" data-wb-text-id=\"t9\">Gallery</a></li><li><a href=\"/workshops\" data-wb-text-id=\"t10\">Workshops &amp; Events</a></li><li><a href=\"/shop\" data-wb-text-id=\"t11\">Online Store</a></li><li><a href=\"/contact\" data-wb-text-id=\"t12\">Contact Us</a></li><li><a href=\"/visit\" data-wb-text-id=\"t13\">Book a campus visit</a></li></ul></div>\n  <div><h4 data-wb-text-id=\"t14\">Courses</h4><ul data-wb-course-links=\"\"><li data-wb-course-link-item=\"\"><a href=\"/course-fashion-designing\" data-wb-text-id=\"t15\">Fashion Designing</a></li><li data-wb-course-link-item=\"\"><a href=\"/course-tailoring\" data-wb-text-id=\"t16\">Tailoring</a></li><li data-wb-course-link-item=\"\"><a href=\"/course-bridal-wear-designing\" data-wb-text-id=\"t17\">Bridal Wear Designing</a></li><li data-wb-course-link-item=\"\"><a href=\"/course-blouse-churidar-stitching\" data-wb-text-id=\"t18\">Blouse &amp; Churidar Stitching</a></li></ul></div>\n  <div><h4 data-wb-text-id=\"t19\">Contact</h4><ul><li data-wb-text-id=\"t20\">Phone: <a href=\"tel:+919000000000\" data-wb-text-id=\"t21\">+91 9000000000</a></li><li data-wb-text-id=\"t22\">Email: <a href=\"mailto:admissions@example.com\" data-wb-text-id=\"t23\">admissions@example.com</a></li><li><a href=\"https://wa.me/919000000000?text=Hello%20Atelier%20Fashion%20Institute%2C%20I%20would%20like%20to%20know%20more%20about%20your%20courses.\" data-wb-text-id=\"t24\">WhatsApp us ↗</a></li></ul><div class=\"row\" style=\"margin-top:14px\"><a class=\"btn ghost sm\" style=\"color:#efe9df;border-color:#6b645b\" href=\"https://www.instagram.com/\" data-wb-text-id=\"t25\">Instagram ↗</a><a class=\"btn ghost sm\" style=\"color:#efe9df;border-color:#6b645b\" href=\"https://www.facebook.com/\" data-wb-text-id=\"t26\">Facebook ↗</a></div></div>\n </div>\n <div class=\"fbot\"><span data-wb-text-id=\"t27\">© Atelier Fashion Institute</span><span><a href=\"/privacy-policy\" data-wb-text-id=\"t28\">Privacy Policy</a> · <a href=\"/terms-of-service\" data-wb-text-id=\"t29\">Terms &amp; Conditions</a> · <a href=\"/refund-policy\" data-wb-text-id=\"t30\">Refunds</a> · <a href=\"/account?panel=orders\" data-wb-text-id=\"t31\">Track my order</a></span></div>\n</footer>",
   "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb61bd4e{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb61bd4e[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb61bd4e[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb61bd4e *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb61bd4e{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb61bd4e a{color:inherit}\n.wb-site .wbi-9c94bb61bd4e p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb61bd4e .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bb61bd4e .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bb61bd4e .btn.ghost{background:transparent;color:var(--ink)}\n.wb-site .wbi-9c94bb61bd4e .btn.ghost:hover{background:var(--ink);color:var(--bg)}\n.wb-site .wbi-9c94bb61bd4e .btn.sm{min-height:36px;padding:0 14px;font-size:14px}\n.wb-site .wbi-9c94bb61bd4e :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb61bd4e *, .wb-site .wbi-9c94bb61bd4e *::before, .wb-site .wbi-9c94bb61bd4e *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb61bd4e .logo{display:flex;align-items:center;gap:10px;color:var(--ink);text-decoration:none;flex:none}\n.wb-site .wbi-9c94bb61bd4e .logo .mark{width:46px;height:46px;flex:none}\n.wb-site .wbi-9c94bb61bd4e .logo b{font:600 30px \"Cormorant Garamond\",serif;letter-spacing:.12em;line-height:1}\n.wb-site .wbi-9c94bb61bd4e .logo span{font-size:12px;color:var(--mut);line-height:1.2;max-width:120px}\n@container wb-site (max-width:560px){.wb-site .wbi-9c94bb61bd4e .logo span{display:none}}\n.wb-site .wbi-9c94bb61bd4e .row{display:flex;gap:12px;flex-wrap:wrap}\n.wb-site .wbi-9c94bb61bd4e footer{background:#1d1b19;color:#d8d0c4;padding:60px max(5cqw,16px) 30px}\n.wb-site .wbi-9c94bb61bd4e footer a{color:#efe9df;text-decoration:none}\n.wb-site .wbi-9c94bb61bd4e footer a:hover{color:#c9a36b}\n.wb-site .wbi-9c94bb61bd4e .fgrid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.2fr;gap:32px;max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bb61bd4e .fgrid h4{font:500 22px \"Cormorant Garamond\",serif;color:#fff;margin:0 0 10px}\n.wb-site .wbi-9c94bb61bd4e .fgrid ul{list-style:none;padding:0;margin:0;display:grid;gap:6px;font-size:15px}\n@container wb-site (max-width:820px){.wb-site .wbi-9c94bb61bd4e .fgrid{grid-template-columns:1fr 1fr}}\n@container wb-site (max-width:480px){.wb-site .wbi-9c94bb61bd4e .fgrid{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bb61bd4e .fbot{max-width:1240px;margin:40px auto 0;padding-top:18px;border-top:1px solid #3a352f;display:flex;gap:16px;flex-wrap:wrap;justify-content:space-between;font-size:13px}\n.wb-site .wbi-9c94bb61bd4e{color-scheme:light}\n@container wb-site (max-width:430px){.wb-site .wbi-9c94bb61bd4e .logo b{font-size:23px;letter-spacing:.08em}\n.wb-site .wbi-9c94bb61bd4e .logo .mark{width:36px;height:36px}}",
   "scope": "wbi-9c94bb61bd4e",
   "texts": [
    {
     "id": "t0",
     "label": "Bold text",
     "value": "ATELIER"
    },
    {
     "id": "t1",
     "label": "Text",
     "value": "Fashion Institute"
    },
    {
     "id": "t2",
     "label": "Paragraph",
     "value": "Hands-on training in fashion design, pattern making and tailoring."
    },
    {
     "id": "t3",
     "label": "Paragraph",
     "value": "2nd Floor, Design House, 14 MG Road, Your City, State 000000"
    },
    {
     "id": "t4",
     "label": "Link",
     "value": "Open in Google Maps ↗"
    },
    {
     "id": "t5",
     "label": "Subheading",
     "value": "Explore"
    },
    {
     "id": "t6",
     "label": "Link",
     "value": "About Us"
    },
    {
     "id": "t7",
     "label": "Link",
     "value": "Courses"
    },
    {
     "id": "t8",
     "label": "Link",
     "value": "Student Portfolio"
    },
    {
     "id": "t9",
     "label": "Link",
     "value": "Gallery"
    },
    {
     "id": "t10",
     "label": "Link",
     "value": "Workshops & Events"
    },
    {
     "id": "t11",
     "label": "Link",
     "value": "Online Store"
    },
    {
     "id": "t12",
     "label": "Link",
     "value": "Contact Us"
    },
    {
     "id": "t13",
     "label": "Link",
     "value": "Book a campus visit"
    },
    {
     "id": "t14",
     "label": "Subheading",
     "value": "Courses"
    },
    {
     "id": "t15",
     "label": "Link",
     "value": "Fashion Designing"
    },
    {
     "id": "t16",
     "label": "Link",
     "value": "Tailoring"
    },
    {
     "id": "t17",
     "label": "Link",
     "value": "Bridal Wear Designing"
    },
    {
     "id": "t18",
     "label": "Link",
     "value": "Blouse & Churidar Stitching"
    },
    {
     "id": "t19",
     "label": "Subheading",
     "value": "Contact"
    },
    {
     "id": "t20",
     "label": "List item",
     "value": "Phone:"
    },
    {
     "id": "t21",
     "label": "Link",
     "value": "+91 9000000000"
    },
    {
     "id": "t22",
     "label": "List item",
     "value": "Email:"
    },
    {
     "id": "t23",
     "label": "Link",
     "value": "admissions@example.com"
    },
    {
     "id": "t24",
     "label": "Link",
     "value": "WhatsApp us ↗"
    },
    {
     "id": "t25",
     "label": "Link",
     "value": "Instagram ↗"
    },
    {
     "id": "t26",
     "label": "Link",
     "value": "Facebook ↗"
    },
    {
     "id": "t27",
     "label": "Text",
     "value": "© Atelier Fashion Institute"
    },
    {
     "id": "t28",
     "label": "Link",
     "value": "Privacy Policy"
    },
    {
     "id": "t29",
     "label": "Link",
     "value": "Terms & Conditions"
    },
    {
     "id": "t30",
     "label": "Link",
     "value": "Refunds"
    },
    {
     "id": "t31",
     "label": "Link",
     "value": "Track my order"
    }
   ],
   "mediaSlots": [
    {
     "key": "m0",
     "kind": "image",
     "url": "{{FASHION_ASSETS}}/images/logo-light.svg"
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
     "title": "Where Creativity Meets Fashion.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"hero\"><div><p class=\"muted\" style=\"margin-bottom:14px\" data-wb-text-id=\"t0\">School of fashion design &amp; tailoring</p><h1 data-wb-text-id=\"t1\">Where Creativity Meets <em data-wb-text-id=\"t2\">Fashion.</em></h1><p class=\"lead\" data-wb-text-id=\"t3\">Atelier Fashion Institute trains designers and tailors through hands-on studio practice — from the first sketch and pattern to a finished garment.</p><div class=\"row\" style=\"margin-top:26px\"><a class=\"btn\" href=\"/apply\" data-wb-text-id=\"t4\">Apply Now</a><a class=\"btn ghost\" href=\"/courses\" data-wb-text-id=\"t5\">Explore Courses</a></div></div>\n <div class=\"plates\"><div class=\"media\"><img src=\"{{FASHION_ASSETS}}/images/hero-studio.jpg\" alt=\"Fashion designers fitting a garment on a dress form\" decoding=\"async\" data-wb-media-key=\"m0\"><span class=\"cap\" data-wb-text-id=\"t6\">In the studio</span></div><div class=\"media\"><img src=\"{{FASHION_ASSETS}}/images/hero-sketches.jpg\" alt=\"Fashion illustration sketches\" decoding=\"async\" data-wb-media-key=\"m1\"></div><div class=\"media\"><img src=\"{{FASHION_ASSETS}}/images/hero-saree.jpg\" alt=\"Red and gold saree\" decoding=\"async\" data-wb-media-key=\"m2\"></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb1a2072{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb1a2072[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb1a2072[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb1a2072 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb1a2072{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb1a2072 h1{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb1a2072 h1{font-size:clamp(40px,6.4cqw,84px)}\n.wb-site .wbi-9c94bb1a2072 a{color:inherit}\n.wb-site .wbi-9c94bb1a2072 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb1a2072 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bb1a2072 .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bb1a2072 .btn.ghost{background:transparent;color:var(--ink)}\n.wb-site .wbi-9c94bb1a2072 .btn.ghost:hover{background:var(--ink);color:var(--bg)}\n.wb-site .wbi-9c94bb1a2072 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bb1a2072 .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bb1a2072 .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n.wb-site .wbi-9c94bb1a2072 .muted{color:var(--mut)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb1a2072 *, .wb-site .wbi-9c94bb1a2072 *::before, .wb-site .wbi-9c94bb1a2072 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb1a2072 .hero{display:grid;grid-template-columns:1.05fr 1fr;gap:clamp(20px,4cqw,60px);align-items:center;padding:clamp(30px,5cqw,70px) max(5cqw,16px) clamp(40px,6cqw,90px);max-width:1340px;margin:0 auto}\n.wb-site .wbi-9c94bb1a2072 .hero h1 em{font-style:italic;color:var(--gold)}\n.wb-site .wbi-9c94bb1a2072 .hero p.lead{font-size:18px;color:var(--mut)}\n.wb-site .wbi-9c94bb1a2072 .plates{display:grid;grid-template-columns:1.25fr 1fr;grid-template-rows:1fr 1fr;gap:12px;height:clamp(380px,48cqw,620px)}\n.wb-site .wbi-9c94bb1a2072 .plates .media:first-child{grid-row:span 2}\n.wb-site .wbi-9c94bb1a2072 .plates .media{animation:wbi-9c94bb-rise .9s ease both}\n.wb-site .wbi-9c94bb1a2072 .plates .media:nth-child(2){animation-delay:.12s}\n.wb-site .wbi-9c94bb1a2072 .plates .media:nth-child(3){animation-delay:.24s}\n@keyframes wbi-9c94bb-rise{from{opacity:0;transform:translateY(18px)}}\n.wb-site .wbi-9c94bb1a2072 .cap{position:absolute;left:12px;bottom:10px;font-size:12px;background:color-mix(in srgb,var(--bg) 85%,transparent);padding:3px 8px}\n@container wb-site (max-width:820px){.wb-site .wbi-9c94bb1a2072 .hero{grid-template-columns:1fr}\n.wb-site .wbi-9c94bb1a2072 .plates{height:420px}}\n.wb-site .wbi-9c94bb1a2072 .row{display:flex;gap:12px;flex-wrap:wrap}\n.wb-site .wbi-9c94bb1a2072{color-scheme:light}",
     "scope": "wbi-9c94bb1a2072",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "School of fashion design & tailoring"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Where Creativity Meets"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Fashion."
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Atelier Fashion Institute trains designers and tailors through hands-on studio practice — from the first sketch and pattern to a finished garment."
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Apply Now"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Explore Courses"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "In the studio"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/hero-studio.jpg",
       "alt": "Fashion designers fitting a garment on a dress form"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/hero-sketches.jpg",
       "alt": "Fashion illustration sketches"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/hero-saree.jpg",
       "alt": "Red and gold saree"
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
     "title": "A studio, not a classroom",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band beige\"><div class=\"wrap split\"><div class=\"media\" style=\"aspect-ratio:5/4\"><img src=\"{{FASHION_ASSETS}}/images/pages/home-intro.jpg\" alt=\"Student working at a sewing table with mannequins\" decoding=\"async\" data-wb-media-key=\"m0\"></div><div><h2 data-wb-text-id=\"t0\">A studio, not a classroom</h2><p data-wb-text-id=\"t1\">Atelier Fashion Institute teaches fashion design and tailoring through small-group studio training. Training covers garment designing, pattern making, fabric cutting, blouse and churidar stitching and bridal wear designing, for complete beginners and for learners who already sew. Our aim is simple: give every student technical precision and the creative freedom to use it.</p><a class=\"btn ghost\" href=\"/about\" data-wb-text-id=\"t2\">About Us</a></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bbece2a0{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bbece2a0[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bbece2a0[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bbece2a0 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bbece2a0{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bbece2a0 h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bbece2a0 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bbece2a0 a{color:inherit}\n.wb-site .wbi-9c94bbece2a0 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bbece2a0 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bbece2a0 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bbece2a0 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bbece2a0 .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bbece2a0 .btn.ghost{background:transparent;color:var(--ink)}\n.wb-site .wbi-9c94bbece2a0 .btn.ghost:hover{background:var(--ink);color:var(--bg)}\n.wb-site .wbi-9c94bbece2a0 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bbece2a0 .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bbece2a0 .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bbece2a0 *, .wb-site .wbi-9c94bbece2a0 *::before, .wb-site .wbi-9c94bbece2a0 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bbece2a0 .beige{background:var(--beige)}\n.wb-site .wbi-9c94bbece2a0 .split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,5cqw,70px);align-items:center}\n@container wb-site (max-width:820px){.wb-site .wbi-9c94bbece2a0 .split{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bbece2a0{color-scheme:light}",
     "scope": "wbi-9c94bbece2a0",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "A studio, not a classroom"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Atelier Fashion Institute teaches fashion design and tailoring through small-group studio training. Training covers garment designing, pattern making, fabric cutting, blouse and churidar stitching and bridal wear designing, for complete beginners and for learners who already sew. Our aim is simple: give every student technical precision and the creative freedom to use it."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "About Us"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/pages/home-intro.jpg",
       "alt": "Student working at a sewing table with mannequins"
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
     "title": "Featured courses",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap\"><div class=\"sec-head\"><div><h2 data-wb-text-id=\"t0\">Featured courses</h2><p data-wb-text-id=\"t1\">Practical programmes for designers and tailors.</p></div><a class=\"btn ghost\" href=\"/courses\" data-wb-text-id=\"t2\">All courses</a></div><div class=\"grid3\" data-wb-courses=\"featured\"><article class=\"card\" data-wb-course-card=\"\"><a class=\"media\" href=\"/course-fashion-designing\" data-wb-course-link=\"\"><img src=\"{{FASHION_ASSETS}}/images/courses/fashion-designing.jpg\" alt=\"Fashion Designing\" decoding=\"async\" data-wb-course-image=\"\" data-wb-media-key=\"m0\"></a><div class=\"body\"><h3 data-wb-course-name=\"\" data-wb-text-id=\"t3\">Fashion Designing</h3><p style=\"margin:0\" data-wb-course-summary=\"\" data-wb-text-id=\"t4\">Design thinking, fashion illustration, pattern making and garment construction — from sketch to a finished collection.</p><div class=\"meta\"><span data-wb-text-id=\"t5\">Duration: <span data-wb-course-duration=\"\" data-wb-text-id=\"t6\">12 months</span></span><span><span data-wb-course-eligibility=\"\" data-wb-text-id=\"t7\">Class 10 pass; no prior sewing needed</span></span></div><a class=\"btn sm\" href=\"/course-fashion-designing\" data-wb-course-link=\"\" data-wb-text-id=\"t8\">View Details</a></div></article><article class=\"card\" data-wb-course-card=\"\"><a class=\"media\" href=\"/course-tailoring\" data-wb-course-link=\"\"><img src=\"{{FASHION_ASSETS}}/images/courses/tailoring.jpg\" alt=\"Tailoring\" decoding=\"async\" data-wb-course-image=\"\" data-wb-media-key=\"m1\"></a><div class=\"body\"><h3 data-wb-course-name=\"\" data-wb-text-id=\"t9\">Tailoring</h3><p style=\"margin:0\" data-wb-course-summary=\"\" data-wb-text-id=\"t10\">Professional stitching from measurements to finishing: blouses, churidars, kurtas, skirts and alterations.</p><div class=\"meta\"><span data-wb-text-id=\"t11\">Duration: <span data-wb-course-duration=\"\" data-wb-text-id=\"t12\">6 months</span></span><span><span data-wb-course-eligibility=\"\" data-wb-text-id=\"t13\">Open to all; beginners welcome</span></span></div><a class=\"btn sm\" href=\"/course-tailoring\" data-wb-course-link=\"\" data-wb-text-id=\"t14\">View Details</a></div></article><article class=\"card\" data-wb-course-card=\"\"><a class=\"media\" href=\"/course-bridal-wear-designing\" data-wb-course-link=\"\"><img src=\"{{FASHION_ASSETS}}/images/courses/bridal-wear-designing.jpg\" alt=\"Bridal Wear Designing\" decoding=\"async\" data-wb-course-image=\"\" data-wb-media-key=\"m2\"></a><div class=\"body\"><h3 data-wb-course-name=\"\" data-wb-text-id=\"t15\">Bridal Wear Designing</h3><p style=\"margin:0\" data-wb-course-summary=\"\" data-wb-text-id=\"t16\">Design and construct bridal blouses, lehengas and gowns with embellishment and couture finishing.</p><div class=\"meta\"><span data-wb-text-id=\"t17\">Duration: <span data-wb-course-duration=\"\" data-wb-text-id=\"t18\">3 months</span></span><span><span data-wb-course-eligibility=\"\" data-wb-text-id=\"t19\">Basic stitching knowledge recommended</span></span></div><a class=\"btn sm\" href=\"/course-bridal-wear-designing\" data-wb-course-link=\"\" data-wb-text-id=\"t20\">View Details</a></div></article><article class=\"card\" data-wb-course-card=\"\"><a class=\"media\" href=\"/course-blouse-churidar-stitching\" data-wb-course-link=\"\"><img src=\"{{FASHION_ASSETS}}/images/courses/blouse-churidar-stitching.jpg\" alt=\"Blouse &amp; Churidar Stitching\" decoding=\"async\" data-wb-course-image=\"\" data-wb-media-key=\"m3\"></a><div class=\"body\"><h3 data-wb-course-name=\"\" data-wb-text-id=\"t21\">Blouse &amp; Churidar Stitching</h3><p style=\"margin:0\" data-wb-course-summary=\"\" data-wb-text-id=\"t22\">A short, practical course to master the two garments every tailor is asked for most.</p><div class=\"meta\"><span data-wb-text-id=\"t23\">Duration: <span data-wb-course-duration=\"\" data-wb-text-id=\"t24\">2 months</span></span><span><span data-wb-course-eligibility=\"\" data-wb-text-id=\"t25\">Open to all</span></span></div><a class=\"btn sm\" href=\"/course-blouse-churidar-stitching\" data-wb-course-link=\"\" data-wb-text-id=\"t26\">View Details</a></div></article></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bba8ec24{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bba8ec24[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bba8ec24[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bba8ec24 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bba8ec24{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bba8ec24 h2, .wb-site .wbi-9c94bba8ec24 h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bba8ec24 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bba8ec24 h3{font-size:26px}\n.wb-site .wbi-9c94bba8ec24 a{color:inherit}\n.wb-site .wbi-9c94bba8ec24 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bba8ec24 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bba8ec24 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bba8ec24 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bba8ec24 .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bba8ec24 .btn.ghost{background:transparent;color:var(--ink)}\n.wb-site .wbi-9c94bba8ec24 .btn.ghost:hover{background:var(--ink);color:var(--bg)}\n.wb-site .wbi-9c94bba8ec24 .btn.sm{min-height:36px;padding:0 14px;font-size:14px}\n.wb-site .wbi-9c94bba8ec24 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bba8ec24 .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bba8ec24 .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bba8ec24 *, .wb-site .wbi-9c94bba8ec24 *::before, .wb-site .wbi-9c94bba8ec24 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bba8ec24 .grid3{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:clamp(16px,2cqw,28px)}\n.wb-site .wbi-9c94bba8ec24 .card{background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column}\n.wb-site .wbi-9c94bba8ec24 .card .media{aspect-ratio:4/5}\n.wb-site .wbi-9c94bba8ec24 .card .body{padding:18px;display:flex;flex-direction:column;gap:6px;flex:1}\n.wb-site .wbi-9c94bba8ec24 .card h3{margin:0}\n.wb-site .wbi-9c94bba8ec24 .card .meta{display:flex;gap:14px;flex-wrap:wrap;font-size:14px;color:var(--mut)}\n.wb-site .wbi-9c94bba8ec24 .card .body .btn{margin-top:auto;align-self:flex-start}\n.wb-site .wbi-9c94bba8ec24 .sec-head{display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:28px}\n.wb-site .wbi-9c94bba8ec24 .sec-head p{color:var(--mut);margin:0}\n.wb-site .wbi-9c94bba8ec24{color-scheme:light}",
     "scope": "wbi-9c94bba8ec24",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Featured courses"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Practical programmes for designers and tailors."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "All courses"
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "Fashion Designing"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Design thinking, fashion illustration, pattern making and garment construction — from sketch to a finished collection."
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Duration:"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "12 months"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Class 10 pass; no prior sewing needed"
      },
      {
       "id": "t8",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Tailoring"
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "Professional stitching from measurements to finishing: blouses, churidars, kurtas, skirts and alterations."
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "Duration:"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "6 months"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "Open to all; beginners welcome"
      },
      {
       "id": "t14",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t15",
       "label": "Subheading",
       "value": "Bridal Wear Designing"
      },
      {
       "id": "t16",
       "label": "Paragraph",
       "value": "Design and construct bridal blouses, lehengas and gowns with embellishment and couture finishing."
      },
      {
       "id": "t17",
       "label": "Text",
       "value": "Duration:"
      },
      {
       "id": "t18",
       "label": "Text",
       "value": "3 months"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "Basic stitching knowledge recommended"
      },
      {
       "id": "t20",
       "label": "Link",
       "value": "View Details"
      },
      {
       "id": "t21",
       "label": "Subheading",
       "value": "Blouse & Churidar Stitching"
      },
      {
       "id": "t22",
       "label": "Paragraph",
       "value": "A short, practical course to master the two garments every tailor is asked for most."
      },
      {
       "id": "t23",
       "label": "Text",
       "value": "Duration:"
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "2 months"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "Open to all"
      },
      {
       "id": "t26",
       "label": "Link",
       "value": "View Details"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/courses/fashion-designing.jpg",
       "alt": "Fashion Designing"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/courses/tailoring.jpg",
       "alt": "Tailoring"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/courses/bridal-wear-designing.jpg",
       "alt": "Bridal Wear Designing"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/courses/blouse-churidar-stitching.jpg",
       "alt": "Blouse & Churidar Stitching"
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
     "title": "Why choose Atelier?",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band beige\"><div class=\"wrap\"><h2 style=\"margin-bottom:28px\" data-wb-text-id=\"t0\">Why choose Atelier?</h2><div class=\"why\"><div><b data-wb-text-id=\"t1\">Practical learning</b><span data-wb-text-id=\"t2\">Every session is at the cutting table or the machine.</span></div><div><b data-wb-text-id=\"t3\">Experienced trainers</b><span data-wb-text-id=\"t4\">Taught by working tailors and designers.</span></div><div><b data-wb-text-id=\"t5\">Hands-on training</b><span data-wb-text-id=\"t6\">You stitch real garments from the first weeks.</span></div><div><b data-wb-text-id=\"t7\">Industry-oriented skills</b><span data-wb-text-id=\"t8\">Measurements, fittings and finishing that customers expect.</span></div><div><b data-wb-text-id=\"t9\">Student projects</b><span data-wb-text-id=\"t10\">Build a portfolio of finished pieces.</span></div><div><b data-wb-text-id=\"t11\">Creative environment</b><span data-wb-text-id=\"t12\">A studio where ideas are sketched, draped and made.</span></div></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb0cf727{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb0cf727[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb0cf727[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb0cf727 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb0cf727{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb0cf727 h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb0cf727 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bb0cf727 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bb0cf727 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bb0cf727 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb0cf727 *, .wb-site .wbi-9c94bb0cf727 *::before, .wb-site .wbi-9c94bb0cf727 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb0cf727 .beige{background:var(--beige)}\n.wb-site .wbi-9c94bb0cf727 .why{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:1px;background:var(--line);border:1px solid var(--line)}\n.wb-site .wbi-9c94bb0cf727 .why div{background:var(--beige);padding:26px}\n.wb-site .wbi-9c94bb0cf727 .why b{display:block;font:500 24px \"Cormorant Garamond\",serif;margin-bottom:4px}\n.wb-site .wbi-9c94bb0cf727 .why span{color:var(--mut);font-size:15px}\n.wb-site .wbi-9c94bb0cf727{color-scheme:light}",
     "scope": "wbi-9c94bb0cf727",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Why choose Atelier?"
      },
      {
       "id": "t1",
       "label": "Bold text",
       "value": "Practical learning"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Every session is at the cutting table or the machine."
      },
      {
       "id": "t3",
       "label": "Bold text",
       "value": "Experienced trainers"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Taught by working tailors and designers."
      },
      {
       "id": "t5",
       "label": "Bold text",
       "value": "Hands-on training"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "You stitch real garments from the first weeks."
      },
      {
       "id": "t7",
       "label": "Bold text",
       "value": "Industry-oriented skills"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Measurements, fittings and finishing that customers expect."
      },
      {
       "id": "t9",
       "label": "Bold text",
       "value": "Student projects"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Build a portfolio of finished pieces."
      },
      {
       "id": "t11",
       "label": "Bold text",
       "value": "Creative environment"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "A studio where ideas are sketched, draped and made."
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
     "title": "Student work",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap\"><div class=\"sec-head\"><div><h2 data-wb-text-id=\"t0\">Student work</h2><p data-wb-text-id=\"t1\">Illustrations, garments and collections from the Atelier studio.</p></div><a class=\"btn ghost\" href=\"/portfolio\" data-wb-text-id=\"t2\">View portfolio</a></div><div class=\"masonry\" data-wb-lightbox=\"\" data-wb-filter=\"gallery\"><figure data-lb=\"g1\" tabindex=\"0\" role=\"button\" aria-label=\"Open Collection sketches\" data-wb-filter-item=\"Fashion Illustrations\"><div class=\"media\" style=\"--r:3/4\"><img src=\"{{FASHION_ASSETS}}/images/gallery/collection-sketches.jpg\" alt=\"Collection sketches\" decoding=\"async\" data-wb-media-key=\"m0\"></div><figcaption data-wb-text-id=\"t3\">Collection sketches<small data-wb-text-id=\"t4\">Fashion Illustrations</small></figcaption></figure><figure data-lb=\"g2\" tabindex=\"0\" role=\"button\" aria-label=\"Open Design development\" data-wb-filter-item=\"Fashion Illustrations\"><div class=\"media\" style=\"--r:4/5\"><img src=\"{{FASHION_ASSETS}}/images/gallery/design-development.jpg\" alt=\"Design development\" decoding=\"async\" data-wb-media-key=\"m1\"></div><figcaption data-wb-text-id=\"t5\">Design development<small data-wb-text-id=\"t6\">Fashion Illustrations</small></figcaption></figure><figure data-lb=\"g3\" tabindex=\"0\" role=\"button\" aria-label=\"Open Red and gold saree\" data-wb-filter-item=\"Garment Designs\"><div class=\"media\" style=\"--r:2/3\"><img src=\"{{FASHION_ASSETS}}/images/gallery/red-and-gold-saree.jpg\" alt=\"Red and gold saree\" decoding=\"async\" data-wb-media-key=\"m2\"></div><figcaption data-wb-text-id=\"t7\">Red and gold saree<small data-wb-text-id=\"t8\">Garment Designs</small></figcaption></figure><figure data-lb=\"g4\" tabindex=\"0\" role=\"button\" aria-label=\"Open Draping on the form\" data-wb-filter-item=\"Tailoring Projects\"><div class=\"media\" style=\"--r:1/1\"><img src=\"{{FASHION_ASSETS}}/images/gallery/draping-on-the-form.jpg\" alt=\"Draping on the form\" decoding=\"async\" data-wb-media-key=\"m3\"></div><figcaption data-wb-text-id=\"t9\">Draping on the form<small data-wb-text-id=\"t10\">Tailoring Projects</small></figcaption></figure><figure data-lb=\"g5\" tabindex=\"0\" role=\"button\" aria-label=\"Open Fabric and colour story\" data-wb-filter-item=\"Student Collections\"><div class=\"media\" style=\"--r:3/4\"><img src=\"{{FASHION_ASSETS}}/images/gallery/fabric-and-colour-story.jpg\" alt=\"Fabric and colour story\" decoding=\"async\" data-wb-media-key=\"m4\"></div><figcaption data-wb-text-id=\"t11\">Fabric and colour story<small data-wb-text-id=\"t12\">Student Collections</small></figcaption></figure><figure data-lb=\"g6\" tabindex=\"0\" role=\"button\" aria-label=\"Open Pattern cutting\" data-wb-filter-item=\"Pattern Making\"><div class=\"media\" style=\"--r:4/5\"><img src=\"{{FASHION_ASSETS}}/images/gallery/pattern-cutting.jpg\" alt=\"Pattern cutting\" decoding=\"async\" data-wb-media-key=\"m5\"></div><figcaption data-wb-text-id=\"t13\">Pattern cutting<small data-wb-text-id=\"t14\">Pattern Making</small></figcaption></figure><figure data-lb=\"g8\" tabindex=\"0\" role=\"button\" aria-label=\"Open Mood board wall\" data-wb-filter-item=\"Student Collections\"><div class=\"media\" style=\"--r:2/3\"><img src=\"{{FASHION_ASSETS}}/images/gallery/mood-board-wall.jpg\" alt=\"Mood board wall\" decoding=\"async\" data-wb-media-key=\"m6\"></div><figcaption data-wb-text-id=\"t15\">Mood board wall<small data-wb-text-id=\"t16\">Student Collections</small></figcaption></figure><figure data-lb=\"g12\" tabindex=\"0\" role=\"button\" aria-label=\"Open Bridal lehenga\" data-wb-filter-item=\"Garment Designs\"><div class=\"media\" style=\"--r:1/1\"><img src=\"{{FASHION_ASSETS}}/images/gallery/bridal-lehenga.jpg\" alt=\"Bridal lehenga\" decoding=\"async\" data-wb-media-key=\"m7\"></div><figcaption data-wb-text-id=\"t17\">Bridal lehenga<small data-wb-text-id=\"t18\">Garment Designs</small></figcaption></figure></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bba49e95{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bba49e95[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bba49e95[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bba49e95 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bba49e95{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bba49e95 h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bba49e95 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bba49e95 a{color:inherit}\n.wb-site .wbi-9c94bba49e95 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bba49e95 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bba49e95 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bba49e95 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bba49e95 .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bba49e95 .btn.ghost{background:transparent;color:var(--ink)}\n.wb-site .wbi-9c94bba49e95 .btn.ghost:hover{background:var(--ink);color:var(--bg)}\n.wb-site .wbi-9c94bba49e95 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bba49e95 .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bba49e95 .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bba49e95 *, .wb-site .wbi-9c94bba49e95 *::before, .wb-site .wbi-9c94bba49e95 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bba49e95 .sec-head{display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:28px}\n.wb-site .wbi-9c94bba49e95 .sec-head p{color:var(--mut);margin:0}\n.wb-site .wbi-9c94bba49e95 .masonry{columns:4 240px;column-gap:14px}\n.wb-site .wbi-9c94bba49e95 .masonry figure{break-inside:avoid;margin:0 0 14px;position:relative;cursor:zoom-in;background:var(--card)}\n.wb-site .wbi-9c94bba49e95 .masonry figure .media{aspect-ratio:var(--r,3/4)}\n.wb-site .wbi-9c94bba49e95 .masonry figcaption{padding:8px 10px 10px;font-size:14px}\n.wb-site .wbi-9c94bba49e95 .masonry figcaption small{display:block;color:var(--mut)}\n.wb-site .wbi-9c94bba49e95 .masonry figure:hover .media>*{transform:scale(1.03)}\n.wb-site .wbi-9c94bba49e95 .masonry .media>*{transition:transform .6s}\n.wb-site .wbi-9c94bba49e95{color-scheme:light}",
     "scope": "wbi-9c94bba49e95",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Student work"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Illustrations, garments and collections from the Atelier studio."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "View portfolio"
      },
      {
       "id": "t3",
       "label": "Caption",
       "value": "Collection sketches"
      },
      {
       "id": "t4",
       "label": "Small text",
       "value": "Fashion Illustrations"
      },
      {
       "id": "t5",
       "label": "Caption",
       "value": "Design development"
      },
      {
       "id": "t6",
       "label": "Small text",
       "value": "Fashion Illustrations"
      },
      {
       "id": "t7",
       "label": "Caption",
       "value": "Red and gold saree"
      },
      {
       "id": "t8",
       "label": "Small text",
       "value": "Garment Designs"
      },
      {
       "id": "t9",
       "label": "Caption",
       "value": "Draping on the form"
      },
      {
       "id": "t10",
       "label": "Small text",
       "value": "Tailoring Projects"
      },
      {
       "id": "t11",
       "label": "Caption",
       "value": "Fabric and colour story"
      },
      {
       "id": "t12",
       "label": "Small text",
       "value": "Student Collections"
      },
      {
       "id": "t13",
       "label": "Caption",
       "value": "Pattern cutting"
      },
      {
       "id": "t14",
       "label": "Small text",
       "value": "Pattern Making"
      },
      {
       "id": "t15",
       "label": "Caption",
       "value": "Mood board wall"
      },
      {
       "id": "t16",
       "label": "Small text",
       "value": "Student Collections"
      },
      {
       "id": "t17",
       "label": "Caption",
       "value": "Bridal lehenga"
      },
      {
       "id": "t18",
       "label": "Small text",
       "value": "Garment Designs"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/collection-sketches.jpg",
       "alt": "Collection sketches"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/design-development.jpg",
       "alt": "Design development"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/red-and-gold-saree.jpg",
       "alt": "Red and gold saree"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/draping-on-the-form.jpg",
       "alt": "Draping on the form"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/fabric-and-colour-story.jpg",
       "alt": "Fabric and colour story"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/pattern-cutting.jpg",
       "alt": "Pattern cutting"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/mood-board-wall.jpg",
       "alt": "Mood board wall"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/bridal-lehenga.jpg",
       "alt": "Bridal lehenga"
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
     "title": "The learning experience",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band dark\"><div class=\"wrap\"><h2 data-wb-text-id=\"t0\">The learning experience</h2><p data-wb-text-id=\"t1\">From sewing basics to pattern making and full garment construction, every student works with their hands.</p><div class=\"learn\" style=\"margin-top:26px\"><div><div class=\"media\"><img src=\"{{FASHION_ASSETS}}/images/pages/learning-sewing.jpg\" alt=\"Sewing practice\" decoding=\"async\" data-wb-media-key=\"m0\"></div><h3 data-wb-text-id=\"t2\">Sewing practice</h3><span class=\"muted\" style=\"font-size:15px\" data-wb-text-id=\"t3\">Machine handling and stitch control.</span></div><div><div class=\"media\"><img src=\"{{FASHION_ASSETS}}/images/pages/learning-pattern-making.jpg\" alt=\"Pattern making\" decoding=\"async\" data-wb-media-key=\"m1\"></div><h3 data-wb-text-id=\"t4\">Pattern making</h3><span class=\"muted\" style=\"font-size:15px\" data-wb-text-id=\"t5\">Blocks, darts, sleeves and grading.</span></div><div><div class=\"media\"><img src=\"{{FASHION_ASSETS}}/images/pages/learning-construction.jpg\" alt=\"Garment construction\" decoding=\"async\" data-wb-media-key=\"m2\"></div><h3 data-wb-text-id=\"t6\">Garment construction</h3><span class=\"muted\" style=\"font-size:15px\" data-wb-text-id=\"t7\">Fitting and finishing on the form.</span></div><div><div class=\"media\"><img src=\"{{FASHION_ASSETS}}/images/pages/learning-cutting.jpg\" alt=\"Cutting &amp; participation\" decoding=\"async\" data-wb-media-key=\"m3\"></div><h3 data-wb-text-id=\"t8\">Cutting &amp; participation</h3><span class=\"muted\" style=\"font-size:15px\" data-wb-text-id=\"t9\">Fabric cutting, critiques and showcases.</span></div></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb9b23e8{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb9b23e8[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb9b23e8[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb9b23e8 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb9b23e8{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb9b23e8 h2, .wb-site .wbi-9c94bb9b23e8 h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb9b23e8 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bb9b23e8 h3{font-size:26px}\n.wb-site .wbi-9c94bb9b23e8 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb9b23e8 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bb9b23e8 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bb9b23e8 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bb9b23e8 .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bb9b23e8 .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n.wb-site .wbi-9c94bb9b23e8 .muted{color:var(--mut)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb9b23e8 *, .wb-site .wbi-9c94bb9b23e8 *::before, .wb-site .wbi-9c94bb9b23e8 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb9b23e8 .dark{background:#1d1b19;color:#efe9df}\n.wb-site .wbi-9c94bb9b23e8 .dark .muted, .wb-site .wbi-9c94bb9b23e8 .dark p{color:#c9c1b4}\n.wb-site .wbi-9c94bb9b23e8 .learn{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}\n.wb-site .wbi-9c94bb9b23e8 .learn .media{aspect-ratio:3/4}\n.wb-site .wbi-9c94bb9b23e8 .learn h3{font-size:22px;margin:10px 0 2px}\n@container wb-site (max-width:820px){.wb-site .wbi-9c94bb9b23e8 .learn{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.wb-site .wbi-9c94bb9b23e8{color-scheme:light}",
     "scope": "wbi-9c94bb9b23e8",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "The learning experience"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "From sewing basics to pattern making and full garment construction, every student works with their hands."
      },
      {
       "id": "t2",
       "label": "Subheading",
       "value": "Sewing practice"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Machine handling and stitch control."
      },
      {
       "id": "t4",
       "label": "Subheading",
       "value": "Pattern making"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Blocks, darts, sleeves and grading."
      },
      {
       "id": "t6",
       "label": "Subheading",
       "value": "Garment construction"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Fitting and finishing on the form."
      },
      {
       "id": "t8",
       "label": "Subheading",
       "value": "Cutting & participation"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Fabric cutting, critiques and showcases."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/pages/learning-sewing.jpg",
       "alt": "Sewing practice"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/pages/learning-pattern-making.jpg",
       "alt": "Pattern making"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/pages/learning-construction.jpg",
       "alt": "Garment construction"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/pages/learning-cutting.jpg",
       "alt": "Cutting & participation"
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
     "title": "Workshops & events",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band beige\"><div class=\"wrap\"><div class=\"sec-head\"><div><h2 data-wb-text-id=\"t0\">Workshops &amp; events</h2><p data-wb-text-id=\"t1\">Short, hands-on sessions open to everyone.</p></div><a class=\"btn ghost\" href=\"/workshops\" data-wb-text-id=\"t2\">All workshops</a></div><div data-wb-workshops=\"\" data-wb-workshops-limit=\"3\"><div class=\"ev\" data-wb-workshop-card=\"\"><div class=\"d\"><span data-wb-workshop-day=\"\" data-wb-text-id=\"t3\">9</span><small data-wb-workshop-month=\"\" data-wb-text-id=\"t4\">Jan 2027</small></div><div><h3 style=\"margin:0\" data-wb-workshop-name=\"\" data-wb-text-id=\"t5\">Saree Draping Styles</h3><span class=\"muted\" data-wb-workshop-meta=\"\" data-wb-text-id=\"t6\">10:00 am · 3 hours · ₹600</span></div><a class=\"btn sm\" href=\"/workshop-saree-draping\" data-wb-workshop-link=\"\" data-wb-text-id=\"t7\">Details &amp; register</a></div><div class=\"ev\" data-wb-workshop-card=\"\"><div class=\"d\"><span data-wb-workshop-day=\"\" data-wb-text-id=\"t8\">23</span><small data-wb-workshop-month=\"\" data-wb-text-id=\"t9\">Jan 2027</small></div><div><h3 style=\"margin:0\" data-wb-workshop-name=\"\" data-wb-text-id=\"t10\">Designer Blouse Masterclass</h3><span class=\"muted\" data-wb-workshop-meta=\"\" data-wb-text-id=\"t11\">10:00 am · 1 day · ₹1,500</span></div><a class=\"btn sm\" href=\"/workshop-blouse-masterclass\" data-wb-workshop-link=\"\" data-wb-text-id=\"t12\">Details &amp; register</a></div><div class=\"ev\" data-wb-workshop-card=\"\"><div class=\"d\"><span data-wb-workshop-day=\"\" data-wb-text-id=\"t13\">13</span><small data-wb-workshop-month=\"\" data-wb-text-id=\"t14\">Feb 2027</small></div><div><h3 style=\"margin:0\" data-wb-workshop-name=\"\" data-wb-text-id=\"t15\">Upcycling Old Garments</h3><span class=\"muted\" data-wb-workshop-meta=\"\" data-wb-text-id=\"t16\">2:00 pm · 3 hours · ₹500</span></div><a class=\"btn sm\" href=\"/workshop-upcycling\" data-wb-workshop-link=\"\" data-wb-text-id=\"t17\">Details &amp; register</a></div><p class=\"muted\" data-wb-workshops-empty=\"\" hidden=\"\" data-wb-text-id=\"t18\">New workshops are announced here soon. Follow us on Instagram for dates.</p></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb29048f{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb29048f[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb29048f[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb29048f *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb29048f{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb29048f h2, .wb-site .wbi-9c94bb29048f h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb29048f h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bb29048f h3{font-size:26px}\n.wb-site .wbi-9c94bb29048f a{color:inherit}\n.wb-site .wbi-9c94bb29048f p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb29048f .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bb29048f .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bb29048f .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bb29048f .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bb29048f .btn.ghost{background:transparent;color:var(--ink)}\n.wb-site .wbi-9c94bb29048f .btn.ghost:hover{background:var(--ink);color:var(--bg)}\n.wb-site .wbi-9c94bb29048f .btn.sm{min-height:36px;padding:0 14px;font-size:14px}\n.wb-site .wbi-9c94bb29048f :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bb29048f .muted{color:var(--mut)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb29048f *, .wb-site .wbi-9c94bb29048f *::before, .wb-site .wbi-9c94bb29048f *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb29048f .sec-head{display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:28px}\n.wb-site .wbi-9c94bb29048f .sec-head p{color:var(--mut);margin:0}\n.wb-site .wbi-9c94bb29048f .beige{background:var(--beige)}\n.wb-site .wbi-9c94bb29048f .ev{display:grid;grid-template-columns:110px 1fr auto;gap:20px;align-items:center;padding:20px 0;border-top:1px solid var(--line)}\n.wb-site .wbi-9c94bb29048f .ev .d{font:500 42px/1 \"Cormorant Garamond\",serif}\n.wb-site .wbi-9c94bb29048f .ev .d small{display:block;font:14px Jost,sans-serif;color:var(--mut)}\n@container wb-site (max-width:640px){.wb-site .wbi-9c94bb29048f .ev{grid-template-columns:80px 1fr}\n.wb-site .wbi-9c94bb29048f .ev .btn{grid-column:2}}\n.wb-site .wbi-9c94bb29048f{color-scheme:light}",
     "scope": "wbi-9c94bb29048f",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Workshops & events"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Short, hands-on sessions open to everyone."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "All workshops"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "9"
      },
      {
       "id": "t4",
       "label": "Small text",
       "value": "Jan 2027"
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Saree Draping Styles"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "10:00 am · 3 hours · ₹600"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Details & register"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "23"
      },
      {
       "id": "t9",
       "label": "Small text",
       "value": "Jan 2027"
      },
      {
       "id": "t10",
       "label": "Subheading",
       "value": "Designer Blouse Masterclass"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "10:00 am · 1 day · ₹1,500"
      },
      {
       "id": "t12",
       "label": "Link",
       "value": "Details & register"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "13"
      },
      {
       "id": "t14",
       "label": "Small text",
       "value": "Feb 2027"
      },
      {
       "id": "t15",
       "label": "Subheading",
       "value": "Upcycling Old Garments"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "2:00 pm · 3 hours · ₹500"
      },
      {
       "id": "t17",
       "label": "Link",
       "value": "Details & register"
      },
      {
       "id": "t18",
       "label": "Paragraph",
       "value": "New workshops are announced here soon. Follow us on Instagram for dates."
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
     "title": "Start your fashion journey with Atelier.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band dark cta\" style=\"text-align:center;position:relative;overflow:hidden\"><div class=\"ctabg\" aria-hidden=\"true\"><img src=\"{{FASHION_ASSETS}}/images/pages/home-cta.jpg\" alt=\"\" decoding=\"async\" data-wb-media-key=\"m0\"></div><div class=\"wrap\" style=\"position:relative\"><h2 style=\"font-size:clamp(38px,5vw,64px)\" data-wb-text-id=\"t0\">Start your fashion journey with Atelier.</h2><p style=\"margin:0 auto 24px\" data-wb-text-id=\"t1\">Admissions are open. Apply online or talk to our team first.</p><div class=\"row\" style=\"justify-content:center\"><a class=\"btn\" href=\"/apply\" data-wb-text-id=\"t2\">Apply Now</a><a class=\"btn ghost\" href=\"/enquire\" data-wb-text-id=\"t3\">Enquire Now</a><a class=\"btn ghost\" href=\"/visit\" data-wb-text-id=\"t4\">Book a campus visit</a></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb7dda1b{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb7dda1b[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb7dda1b[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb7dda1b *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb7dda1b{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb7dda1b h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb7dda1b h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bb7dda1b a{color:inherit}\n.wb-site .wbi-9c94bb7dda1b p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb7dda1b .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bb7dda1b .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bb7dda1b .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bb7dda1b .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bb7dda1b .btn.ghost{background:transparent;color:var(--ink)}\n.wb-site .wbi-9c94bb7dda1b .btn.ghost:hover{background:var(--ink);color:var(--bg)}\n.wb-site .wbi-9c94bb7dda1b :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb7dda1b *, .wb-site .wbi-9c94bb7dda1b *::before, .wb-site .wbi-9c94bb7dda1b *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb7dda1b .row{display:flex;gap:12px;flex-wrap:wrap}\n.wb-site .wbi-9c94bb7dda1b .dark{background:#1d1b19;color:#efe9df}\n.wb-site .wbi-9c94bb7dda1b .dark p{color:#c9c1b4}\n.wb-site .wbi-9c94bb7dda1b .dark .btn{background:#efe9df;color:#1d1b19;border-color:#efe9df}\n.wb-site .wbi-9c94bb7dda1b .dark .btn.ghost{background:transparent;color:#efe9df}\n.wb-site .wbi-9c94bb7dda1b .cta .ctabg{position:absolute;inset:0;opacity:.22}\n.wb-site .wbi-9c94bb7dda1b .cta .ctabg>*{width:100%;height:100%;object-fit:cover}\n.wb-site .wbi-9c94bb7dda1b{color-scheme:light}",
     "scope": "wbi-9c94bb7dda1b",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Start your fashion journey with Atelier."
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Admissions are open. Apply online or talk to our team first."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Apply Now"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Enquire Now"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Book a campus visit"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/pages/home-cta.jpg"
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
     "title": "Follow the studio",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap split\"><div><h2 data-wb-text-id=\"t0\">Follow the studio</h2><p class=\"muted\" data-wb-text-id=\"t1\">New work, workshop announcements and behind-the-scenes from Atelier on Instagram and Facebook.</p><div class=\"row\"><a class=\"btn\" href=\"https://www.instagram.com/\" data-wb-text-id=\"t2\">Follow us on Instagram ↗</a><a class=\"btn ghost\" href=\"https://www.facebook.com/\" data-wb-text-id=\"t3\">Facebook ↗</a></div></div><div class=\"learn\" style=\"grid-template-columns:repeat(3,minmax(0,1fr))\"><a class=\"media\" style=\"aspect-ratio:1\" href=\"https://www.instagram.com/\" aria-label=\"Atelier on Instagram\"><img src=\"{{FASHION_ASSETS}}/images/pages/instagram-1.jpg\" alt=\"\" decoding=\"async\" data-wb-media-key=\"m0\"></a><a class=\"media\" style=\"aspect-ratio:1\" href=\"https://www.instagram.com/\" aria-label=\"Atelier on Instagram\"><img src=\"{{FASHION_ASSETS}}/images/pages/instagram-2.jpg\" alt=\"\" decoding=\"async\" data-wb-media-key=\"m1\"></a><a class=\"media\" style=\"aspect-ratio:1\" href=\"https://www.instagram.com/\" aria-label=\"Atelier on Instagram\"><img src=\"{{FASHION_ASSETS}}/images/pages/instagram-3.jpg\" alt=\"\" decoding=\"async\" data-wb-media-key=\"m2\"></a></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb8172d3{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb8172d3[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb8172d3[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb8172d3 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb8172d3{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb8172d3 h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb8172d3 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bb8172d3 a{color:inherit}\n.wb-site .wbi-9c94bb8172d3 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb8172d3 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bb8172d3 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bb8172d3 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bb8172d3 .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bb8172d3 .btn.ghost{background:transparent;color:var(--ink)}\n.wb-site .wbi-9c94bb8172d3 .btn.ghost:hover{background:var(--ink);color:var(--bg)}\n.wb-site .wbi-9c94bb8172d3 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bb8172d3 .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bb8172d3 .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n.wb-site .wbi-9c94bb8172d3 .muted{color:var(--mut)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb8172d3 *, .wb-site .wbi-9c94bb8172d3 *::before, .wb-site .wbi-9c94bb8172d3 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb8172d3 .row{display:flex;gap:12px;flex-wrap:wrap}\n.wb-site .wbi-9c94bb8172d3 .split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,5cqw,70px);align-items:center}\n@container wb-site (max-width:820px){.wb-site .wbi-9c94bb8172d3 .split{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bb8172d3 .learn{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}\n.wb-site .wbi-9c94bb8172d3 .learn .media{aspect-ratio:3/4}\n@container wb-site (max-width:820px){.wb-site .wbi-9c94bb8172d3 .learn{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.wb-site .wbi-9c94bb8172d3{color-scheme:light}",
     "scope": "wbi-9c94bb8172d3",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Follow the studio"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "New work, workshop announcements and behind-the-scenes from Atelier on Instagram and Facebook."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Follow us on Instagram ↗"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Facebook ↗"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/pages/instagram-1.jpg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/pages/instagram-2.jpg"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/pages/instagram-3.jpg"
      }
     ]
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
     "title": "About Us",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"pagehead\"><h1 data-wb-text-id=\"t0\">About Us</h1><p data-wb-text-id=\"t1\">A school of fashion design and tailoring.</p></div></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb938a15{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb938a15[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb938a15[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb938a15 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb938a15{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb938a15 h1{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb938a15 h1{font-size:clamp(40px,6.4cqw,84px)}\n.wb-site .wbi-9c94bb938a15 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb938a15 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb938a15 *, .wb-site .wbi-9c94bb938a15 *::before, .wb-site .wbi-9c94bb938a15 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb938a15 .pagehead{padding:clamp(36px,5cqw,72px) max(5cqw,16px) 24px;max-width:1340px;margin:0 auto}\n.wb-site .wbi-9c94bb938a15 .pagehead p{color:var(--mut);font-size:18px}\n.wb-site .wbi-9c94bb938a15{color-scheme:light}",
     "scope": "wbi-9c94bb938a15",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "About Us"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "A school of fashion design and tailoring."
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
     "title": "Our story",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\" style=\"padding-top:10px\"><div class=\"wrap split\"><div class=\"media\" style=\"aspect-ratio:4/5\"><img src=\"{{FASHION_ASSETS}}/images/pages/about-studio.jpg\" alt=\"Studio with dress forms and sewing machines\" decoding=\"async\" data-wb-media-key=\"m0\"></div><div class=\"prose\"><h2 data-wb-text-id=\"t0\">Our story</h2><p data-wb-text-id=\"t1\">Atelier Fashion Institute was founded with one purpose: to provide serious, hands-on training in fashion design and tailoring. Students learn garment designing, pattern making, fabric cutting, blouse and churidar stitching and bridal wear designing, whether they are complete beginners or already sew.</p><p data-wb-text-id=\"t2\">Classes take place in our purpose-built studio, where students work directly at cutting tables and machines.</p><h2 data-wb-text-id=\"t3\">Vision</h2><p data-wb-text-id=\"t4\">To be the studio where anyone who loves clothes can learn to design and make them with professional skill.</p><h2 data-wb-text-id=\"t5\">Mission</h2><p data-wb-text-id=\"t6\">To give every student technical expertise and creative freedom through small-group, hands-on training in design, pattern making, cutting and stitching.</p></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb24b8a1{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb24b8a1[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb24b8a1[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb24b8a1 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb24b8a1{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb24b8a1 h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb24b8a1 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bb24b8a1 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb24b8a1 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bb24b8a1 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bb24b8a1 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bb24b8a1 .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bb24b8a1 .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb24b8a1 *, .wb-site .wbi-9c94bb24b8a1 *::before, .wb-site .wbi-9c94bb24b8a1 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb24b8a1 .split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,5cqw,70px);align-items:center}\n@container wb-site (max-width:820px){.wb-site .wbi-9c94bb24b8a1 .split{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bb24b8a1 .prose h2{font-size:34px;margin-top:1.2em}\n.wb-site .wbi-9c94bb24b8a1{color-scheme:light}",
     "scope": "wbi-9c94bb24b8a1",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Our story"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Atelier Fashion Institute was founded with one purpose: to provide serious, hands-on training in fashion design and tailoring. Students learn garment designing, pattern making, fabric cutting, blouse and churidar stitching and bridal wear designing, whether they are complete beginners or already sew."
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Classes take place in our purpose-built studio, where students work directly at cutting tables and machines."
      },
      {
       "id": "t3",
       "label": "Heading",
       "value": "Vision"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "To be the studio where anyone who loves clothes can learn to design and make them with professional skill."
      },
      {
       "id": "t5",
       "label": "Heading",
       "value": "Mission"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "To give every student technical expertise and creative freedom through small-group, hands-on training in design, pattern making, cutting and stitching."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/pages/about-studio.jpg",
       "alt": "Studio with dress forms and sewing machines"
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
     "title": "How we teach",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band beige\"><div class=\"wrap\"><h2 data-wb-text-id=\"t0\">How we teach</h2><div class=\"why\" style=\"margin-top:20px\"><div><b data-wb-text-id=\"t1\">Learn by making</b><span data-wb-text-id=\"t2\">Theory is taught at the table, then practised immediately on fabric.</span></div><div><b data-wb-text-id=\"t3\">Small groups</b><span data-wb-text-id=\"t4\">Trainers can check every student’s measurements, cuts and seams.</span></div><div><b data-wb-text-id=\"t5\">From sketch to garment</b><span data-wb-text-id=\"t6\">Design, pattern, cut, stitch and fit — the full process, every time.</span></div><div><b data-wb-text-id=\"t7\">Portfolio as proof</b><span data-wb-text-id=\"t8\">Each course ends with finished pieces students can show.</span></div></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bbf5ca39{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bbf5ca39[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bbf5ca39[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bbf5ca39 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bbf5ca39{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bbf5ca39 h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bbf5ca39 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bbf5ca39 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bbf5ca39 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bbf5ca39 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bbf5ca39 *, .wb-site .wbi-9c94bbf5ca39 *::before, .wb-site .wbi-9c94bbf5ca39 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bbf5ca39 .beige{background:var(--beige)}\n.wb-site .wbi-9c94bbf5ca39 .why{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:1px;background:var(--line);border:1px solid var(--line)}\n.wb-site .wbi-9c94bbf5ca39 .why div{background:var(--beige);padding:26px}\n.wb-site .wbi-9c94bbf5ca39 .why b{display:block;font:500 24px \"Cormorant Garamond\",serif;margin-bottom:4px}\n.wb-site .wbi-9c94bbf5ca39 .why span{color:var(--mut);font-size:15px}\n.wb-site .wbi-9c94bbf5ca39{color-scheme:light}",
     "scope": "wbi-9c94bbf5ca39",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "How we teach"
      },
      {
       "id": "t1",
       "label": "Bold text",
       "value": "Learn by making"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Theory is taught at the table, then practised immediately on fabric."
      },
      {
       "id": "t3",
       "label": "Bold text",
       "value": "Small groups"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Trainers can check every student’s measurements, cuts and seams."
      },
      {
       "id": "t5",
       "label": "Bold text",
       "value": "From sketch to garment"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Design, pattern, cut, stitch and fit — the full process, every time."
      },
      {
       "id": "t7",
       "label": "Bold text",
       "value": "Portfolio as proof"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Each course ends with finished pieces students can show."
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
     "title": "Faculty & trainers",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\"><div class=\"wrap\"><h2 data-wb-text-id=\"t0\">Faculty &amp; trainers</h2><div class=\"empty\" style=\"margin-top:20px\" data-wb-text-id=\"t1\">Faculty profiles will be published here by Atelier staff.</div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb497886{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb497886[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb497886[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb497886 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb497886{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb497886 h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb497886 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bb497886 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bb497886 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bb497886 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb497886 *, .wb-site .wbi-9c94bb497886 *::before, .wb-site .wbi-9c94bb497886 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb497886 .empty{border:1px dashed var(--line);padding:28px;text-align:center;color:var(--mut)}\n.wb-site .wbi-9c94bb497886{color-scheme:light}",
     "scope": "wbi-9c94bb497886",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Faculty & trainers"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "Faculty profiles will be published here by Atelier staff."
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
     "title": "Infrastructure & facilities",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band dark\"><div class=\"wrap split\"><div><h2 data-wb-text-id=\"t0\">Infrastructure &amp; facilities</h2><p data-wb-text-id=\"t1\">Our masterclass studio is set up for practical work: individual machine stations, large cutting tables, dress forms for draping and fitting, and pattern-drafting space.</p><a class=\"btn\" href=\"/visit\" data-wb-text-id=\"t2\">Book a campus visit</a></div><div class=\"learn\" style=\"grid-template-columns:1fr 1fr\"><div class=\"media\"><img src=\"{{FASHION_ASSETS}}/images/pages/about-facility-1.jpg\" alt=\"Atelier studio\" decoding=\"async\" data-wb-media-key=\"m0\"></div><div class=\"media\"><img src=\"{{FASHION_ASSETS}}/images/pages/about-facility-2.jpg\" alt=\"Atelier studio\" decoding=\"async\" data-wb-media-key=\"m1\"></div></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb09e601{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb09e601[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb09e601[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb09e601 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb09e601{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb09e601 h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb09e601 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bb09e601 a{color:inherit}\n.wb-site .wbi-9c94bb09e601 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb09e601 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bb09e601 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bb09e601 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bb09e601 .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bb09e601 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bb09e601 .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bb09e601 .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb09e601 *, .wb-site .wbi-9c94bb09e601 *::before, .wb-site .wbi-9c94bb09e601 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb09e601 .dark{background:#1d1b19;color:#efe9df}\n.wb-site .wbi-9c94bb09e601 .dark p{color:#c9c1b4}\n.wb-site .wbi-9c94bb09e601 .dark .btn{background:#efe9df;color:#1d1b19;border-color:#efe9df}\n.wb-site .wbi-9c94bb09e601 .split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,5cqw,70px);align-items:center}\n@container wb-site (max-width:820px){.wb-site .wbi-9c94bb09e601 .split{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bb09e601 .learn{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}\n.wb-site .wbi-9c94bb09e601 .learn .media{aspect-ratio:3/4}\n@container wb-site (max-width:820px){.wb-site .wbi-9c94bb09e601 .learn{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.wb-site .wbi-9c94bb09e601{color-scheme:light}",
     "scope": "wbi-9c94bb09e601",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Infrastructure & facilities"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Our masterclass studio is set up for practical work: individual machine stations, large cutting tables, dress forms for draping and fitting, and pattern-drafting space."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Book a campus visit"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/pages/about-facility-1.jpg",
       "alt": "Atelier studio"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/pages/about-facility-2.jpg",
       "alt": "Atelier studio"
      }
     ]
    }
   }
  ],
  "apply": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Online admission",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"pagehead\"><h1 data-wb-text-id=\"t0\">Online admission</h1><p data-wb-text-id=\"t1\">Fill in the form, then pay the course's application fee online. Our admissions team calls you within two working days.</p></div></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb5edc9c{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb5edc9c[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb5edc9c[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb5edc9c *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb5edc9c{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb5edc9c h1{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb5edc9c h1{font-size:clamp(40px,6.4cqw,84px)}\n.wb-site .wbi-9c94bb5edc9c p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb5edc9c :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb5edc9c *, .wb-site .wbi-9c94bb5edc9c *::before, .wb-site .wbi-9c94bb5edc9c *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb5edc9c .pagehead{padding:clamp(36px,5cqw,72px) max(5cqw,16px) 24px;max-width:1340px;margin:0 auto}\n.wb-site .wbi-9c94bb5edc9c .pagehead p{color:var(--mut);font-size:18px}\n.wb-site .wbi-9c94bb5edc9c{color-scheme:light}",
     "scope": "wbi-9c94bb5edc9c",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Online admission"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Fill in the form, then pay the course's application fee online. Our admissions team calls you within two working days."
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
     "title": "Step 2 · Pay the application fee",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\" style=\"padding-top:0\"><div class=\"wrap\"><form class=\"form\" data-form=\"apply\" novalidate=\"\" style=\"max-width:760px\" data-wb-form-next=\"fee\" data-wb-imported-form=\"\" data-wb-form-index=\"0\">\n <fieldset><legend data-wb-text-id=\"t0\">Course</legend><div class=\"two\"><label data-wb-text-id=\"t1\">Course<select name=\"course\" required=\"\" data-wb-course-options=\"\" data-wb-prefill=\"course\"><option value=\"\" data-wb-text-id=\"t2\">Choose a course</option><option data-wb-course-option=\"\" data-wb-text-id=\"t3\">Fashion Designing</option><option data-wb-course-option=\"\" data-wb-text-id=\"t4\">Tailoring</option><option data-wb-course-option=\"\" data-wb-text-id=\"t5\">Bridal Wear Designing</option><option data-wb-course-option=\"\" data-wb-text-id=\"t6\">Blouse &amp; Churidar Stitching</option></select></label><label data-wb-text-id=\"t7\">Preferred batch<select name=\"batch\"><option data-wb-text-id=\"t8\">Weekday</option><option data-wb-text-id=\"t9\">Weekend</option></select></label></div></fieldset>\n <fieldset><legend data-wb-text-id=\"t10\">Personal details</legend><div class=\"two\"><label data-wb-text-id=\"t11\">Full name<input name=\"name\" required=\"\" autocomplete=\"name\"></label><label data-wb-text-id=\"t12\">Date of birth<input name=\"dob\" type=\"date\" required=\"\"></label><label data-wb-text-id=\"t13\">Gender<select name=\"gender\"><option data-wb-text-id=\"t14\">Female</option><option data-wb-text-id=\"t15\">Male</option><option data-wb-text-id=\"t16\">Other</option><option data-wb-text-id=\"t17\">Prefer not to say</option></select></label><label data-wb-text-id=\"t18\">Parent / guardian name<input name=\"guardian\"></label></div></fieldset>\n <fieldset><legend data-wb-text-id=\"t19\">Contact</legend><div class=\"two\"><label data-wb-text-id=\"t20\">Phone<input name=\"phone\" type=\"tel\" required=\"\" autocomplete=\"tel\"></label><label data-wb-text-id=\"t21\">Email<input name=\"email\" type=\"email\" required=\"\" autocomplete=\"email\"></label></div><label data-wb-text-id=\"t22\">Address<textarea name=\"address\" rows=\"2\" required=\"\" autocomplete=\"street-address\"></textarea></label><div class=\"two\"><label data-wb-text-id=\"t23\">City / district<input name=\"city\" required=\"\"></label><label data-wb-text-id=\"t24\">PIN code<input name=\"pin\" required=\"\" inputmode=\"numeric\"></label></div></fieldset>\n <fieldset><legend data-wb-text-id=\"t25\">Education</legend><div class=\"two\"><label data-wb-text-id=\"t26\">Highest qualification<select name=\"qual\" required=\"\"><option value=\"\" data-wb-text-id=\"t27\">Choose</option><option data-wb-text-id=\"t28\">Below Class 10</option><option data-wb-text-id=\"t29\">Class 10</option><option data-wb-text-id=\"t30\">Class 12</option><option data-wb-text-id=\"t31\">Diploma</option><option data-wb-text-id=\"t32\">Degree</option><option data-wb-text-id=\"t33\">Postgraduate</option></select></label><label data-wb-text-id=\"t34\">Institution / board<input name=\"inst\"></label></div><label data-wb-text-id=\"t35\">Prior sewing or design experience<textarea name=\"exp\" rows=\"2\"></textarea></label></fieldset>\n <fieldset><legend data-wb-text-id=\"t36\">Documents</legend><p class=\"muted\" data-wb-text-id=\"t37\">Bring a passport-size photo, ID proof and your qualification certificate on the first day, or send them on WhatsApp after you apply.</p></fieldset>\n <label style=\"display:flex;gap:10px;align-items:flex-start;color:var(--ink)\"><input type=\"checkbox\" name=\"consent\" required=\"\" style=\"width:20px;margin-top:3px\"><span data-wb-text-id=\"t38\"> I confirm these details are correct and agree to the <a href=\"/terms-of-service\" data-wb-text-id=\"t39\">terms</a> and <a href=\"/privacy-policy\" data-wb-text-id=\"t40\">privacy policy</a>.</span></label>\n <button class=\"btn\" type=\"submit\" data-wb-text-id=\"t41\">Submit application</button><input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form>\n   <div class=\"feestep\" data-wb-form-step=\"fee\">\n    <h2 data-wb-text-id=\"t42\">Step 2 · Pay the application fee</h2>\n    <p class=\"muted\" data-wb-text-id=\"t43\">After you submit the form, pay the application fee for your course here to complete your application.</p>\n    <form class=\"form\" data-wb-booking=\"\" data-wb-booking-group=\"Courses\" data-wb-booking-values=\"Application fee\" data-wb-booking-single=\"\">\n     <select data-wb-booking-option=\"\" hidden=\"\"><option value=\"Application fee\" data-wb-text-id=\"t44\">Application fee</option></select>\n     <div class=\"two\">\n      <label data-wb-text-id=\"t45\">Applicant name<input data-wb-booking-note=\"Applicant\" required=\"\" autocomplete=\"name\"></label>\n      <label data-wb-text-id=\"t46\">Course applied for<select data-wb-booking-product=\"\"><option data-wb-text-id=\"t47\">Fashion Designing</option></select></label>\n     </div>\n     <p class=\"total\" data-wb-text-id=\"t48\">Application fee <b data-wb-booking-total=\"\" data-wb-text-id=\"t49\">₹500</b></p>\n     <button class=\"btn\" type=\"submit\" data-wb-text-id=\"t50\">Pay application fee</button>\n    </form>\n   </div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bbc7c5e6{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bbc7c5e6[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bbc7c5e6[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bbc7c5e6 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bbc7c5e6{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bbc7c5e6 h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bbc7c5e6 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bbc7c5e6 a{color:inherit}\n.wb-site .wbi-9c94bbc7c5e6 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bbc7c5e6 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bbc7c5e6 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bbc7c5e6 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bbc7c5e6 .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bbc7c5e6 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bbc7c5e6 input, .wb-site .wbi-9c94bbc7c5e6 select, .wb-site .wbi-9c94bbc7c5e6 textarea{width:100%;font:16px Jost,sans-serif;padding:11px 12px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:0}\n.wb-site .wbi-9c94bbc7c5e6 label{display:block;font-size:14px;color:var(--mut);margin-bottom:14px}\n.wb-site .wbi-9c94bbc7c5e6 label>input, .wb-site .wbi-9c94bbc7c5e6 label>select, .wb-site .wbi-9c94bbc7c5e6 label>textarea{margin-top:5px;color:var(--ink)}\n.wb-site .wbi-9c94bbc7c5e6 .muted{color:var(--mut)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bbc7c5e6 *, .wb-site .wbi-9c94bbc7c5e6 *::before, .wb-site .wbi-9c94bbc7c5e6 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bbc7c5e6 .form{max-width:640px}\n.wb-site .wbi-9c94bbc7c5e6 .form .two{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}\n@container wb-site (max-width:560px){.wb-site .wbi-9c94bbc7c5e6 .form .two{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bbc7c5e6 fieldset{border:1px solid var(--line);padding:18px 18px 4px;margin:0 0 18px}\n.wb-site .wbi-9c94bbc7c5e6 legend{font:500 22px \"Cormorant Garamond\",serif;padding:0 6px}\n.wb-site .wbi-9c94bbc7c5e6{color-scheme:light}\n.wb-site .wbi-9c94bbc7c5e6 .form .total{display:flex;justify-content:space-between;align-items:baseline;margin:4px 0;font-size:15px}\n.wb-site .wbi-9c94bbc7c5e6 .form .total b{font:600 26px \"Cormorant Garamond\",serif}\n.wb-site .wbi-9c94bbc7c5e6 .feestep{margin-top:48px;padding-top:32px;border-top:1px solid var(--line)}\n.wb-site .wbi-9c94bbc7c5e6 .feestep h2{margin-top:0}",
     "scope": "wbi-9c94bbc7c5e6",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Course"
      },
      {
       "id": "t1",
       "label": "Label",
       "value": "Course"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "Choose a course"
      },
      {
       "id": "t3",
       "label": "Option",
       "value": "Fashion Designing"
      },
      {
       "id": "t4",
       "label": "Option",
       "value": "Tailoring"
      },
      {
       "id": "t5",
       "label": "Option",
       "value": "Bridal Wear Designing"
      },
      {
       "id": "t6",
       "label": "Option",
       "value": "Blouse & Churidar Stitching"
      },
      {
       "id": "t7",
       "label": "Label",
       "value": "Preferred batch"
      },
      {
       "id": "t8",
       "label": "Option",
       "value": "Weekday"
      },
      {
       "id": "t9",
       "label": "Option",
       "value": "Weekend"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Personal details"
      },
      {
       "id": "t11",
       "label": "Label",
       "value": "Full name"
      },
      {
       "id": "t12",
       "label": "Label",
       "value": "Date of birth"
      },
      {
       "id": "t13",
       "label": "Label",
       "value": "Gender"
      },
      {
       "id": "t14",
       "label": "Option",
       "value": "Female"
      },
      {
       "id": "t15",
       "label": "Option",
       "value": "Male"
      },
      {
       "id": "t16",
       "label": "Option",
       "value": "Other"
      },
      {
       "id": "t17",
       "label": "Option",
       "value": "Prefer not to say"
      },
      {
       "id": "t18",
       "label": "Label",
       "value": "Parent / guardian name"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "Contact"
      },
      {
       "id": "t20",
       "label": "Label",
       "value": "Phone"
      },
      {
       "id": "t21",
       "label": "Label",
       "value": "Email"
      },
      {
       "id": "t22",
       "label": "Label",
       "value": "Address"
      },
      {
       "id": "t23",
       "label": "Label",
       "value": "City / district"
      },
      {
       "id": "t24",
       "label": "Label",
       "value": "PIN code"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "Education"
      },
      {
       "id": "t26",
       "label": "Label",
       "value": "Highest qualification"
      },
      {
       "id": "t27",
       "label": "Option",
       "value": "Choose"
      },
      {
       "id": "t28",
       "label": "Option",
       "value": "Below Class 10"
      },
      {
       "id": "t29",
       "label": "Option",
       "value": "Class 10"
      },
      {
       "id": "t30",
       "label": "Option",
       "value": "Class 12"
      },
      {
       "id": "t31",
       "label": "Option",
       "value": "Diploma"
      },
      {
       "id": "t32",
       "label": "Option",
       "value": "Degree"
      },
      {
       "id": "t33",
       "label": "Option",
       "value": "Postgraduate"
      },
      {
       "id": "t34",
       "label": "Label",
       "value": "Institution / board"
      },
      {
       "id": "t35",
       "label": "Label",
       "value": "Prior sewing or design experience"
      },
      {
       "id": "t36",
       "label": "Text",
       "value": "Documents"
      },
      {
       "id": "t37",
       "label": "Paragraph",
       "value": "Bring a passport-size photo, ID proof and your qualification certificate on the first day, or send them on WhatsApp after you apply."
      },
      {
       "id": "t38",
       "label": "Text",
       "value": "I confirm these details are correct and agree to the and ."
      },
      {
       "id": "t39",
       "label": "Link",
       "value": "terms"
      },
      {
       "id": "t40",
       "label": "Link",
       "value": "privacy policy"
      },
      {
       "id": "t41",
       "label": "Button",
       "value": "Submit application"
      },
      {
       "id": "t42",
       "label": "Heading",
       "value": "Step 2 · Pay the application fee"
      },
      {
       "id": "t43",
       "label": "Paragraph",
       "value": "After you submit the form, pay the application fee for your course here to complete your application."
      },
      {
       "id": "t44",
       "label": "Option",
       "value": "Application fee"
      },
      {
       "id": "t45",
       "label": "Label",
       "value": "Applicant name"
      },
      {
       "id": "t46",
       "label": "Label",
       "value": "Course applied for"
      },
      {
       "id": "t47",
       "label": "Option",
       "value": "Fashion Designing"
      },
      {
       "id": "t48",
       "label": "Paragraph",
       "value": "Application fee"
      },
      {
       "id": "t49",
       "label": "Bold text",
       "value": "₹500"
      },
      {
       "id": "t50",
       "label": "Button",
       "value": "Pay application fee"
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
     "title": "Contact Us",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"pagehead\"><h1 data-wb-text-id=\"t0\">Contact Us</h1><p data-wb-text-id=\"t1\">Visit our studio, call, or send an enquiry.</p></div></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb93b25f{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb93b25f[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb93b25f[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb93b25f *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb93b25f{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb93b25f h1{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb93b25f h1{font-size:clamp(40px,6.4cqw,84px)}\n.wb-site .wbi-9c94bb93b25f p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb93b25f :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb93b25f *, .wb-site .wbi-9c94bb93b25f *::before, .wb-site .wbi-9c94bb93b25f *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb93b25f .pagehead{padding:clamp(36px,5cqw,72px) max(5cqw,16px) 24px;max-width:1340px;margin:0 auto}\n.wb-site .wbi-9c94bb93b25f .pagehead p{color:var(--mut);font-size:18px}\n.wb-site .wbi-9c94bb93b25f{color-scheme:light}",
     "scope": "wbi-9c94bb93b25f",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Contact Us"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Visit our studio, call, or send an enquiry."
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
     "title": "Send an enquiry",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\" style=\"padding-top:0\"><div class=\"wrap detail\"><div><h2 data-wb-text-id=\"t0\">Send an enquiry</h2><form class=\"form\" data-form=\"enquiry\" data-src=\"website\" novalidate=\"\" data-wb-imported-form=\"\" data-wb-form-index=\"0\"><div class=\"two\"><label data-wb-text-id=\"t1\">Full name<input name=\"name\" required=\"\" autocomplete=\"name\"></label><label data-wb-text-id=\"t2\">Phone<input name=\"phone\" type=\"tel\" required=\"\" autocomplete=\"tel\"></label></div><label data-wb-text-id=\"t3\">Email<input name=\"email\" type=\"email\" required=\"\" autocomplete=\"email\"></label><div class=\"two\"><label data-wb-text-id=\"t4\">Interested course<select name=\"course\" required=\"\" data-wb-course-options=\"\" data-wb-prefill=\"course\"><option value=\"\" data-wb-text-id=\"t5\">Choose a course</option><option data-wb-course-option=\"\" data-wb-text-id=\"t6\">Fashion Designing</option><option data-wb-course-option=\"\" data-wb-text-id=\"t7\">Tailoring</option><option data-wb-course-option=\"\" data-wb-text-id=\"t8\">Bridal Wear Designing</option><option data-wb-course-option=\"\" data-wb-text-id=\"t9\">Blouse &amp; Churidar Stitching</option><option data-wb-text-id=\"t10\">Not sure yet</option></select></label><label data-wb-text-id=\"t11\">Preferred learning mode<select name=\"mode\"><option data-wb-text-id=\"t12\">Weekday classes</option><option data-wb-text-id=\"t13\">Weekend classes</option><option data-wb-text-id=\"t14\">Either</option></select></label></div><label data-wb-text-id=\"t15\">Message<textarea name=\"message\" rows=\"3\"></textarea></label><label style=\"display:flex;gap:10px;align-items:flex-start;color:var(--ink)\"><input type=\"checkbox\" name=\"consent\" required=\"\" style=\"width:20px;margin-top:3px\"><span data-wb-text-id=\"t16\"> I agree that Atelier may contact me about my enquiry (see the <a href=\"/privacy-policy\" data-wb-text-id=\"t17\">privacy policy</a>).</span></label><button class=\"btn\" type=\"submit\" data-wb-text-id=\"t18\">Send enquiry</button><input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form><h2 style=\"margin-top:50px\" data-wb-text-id=\"t19\">Book a campus visit</h2><form class=\"form\" data-form=\"visit\" novalidate=\"\" data-wb-imported-form=\"\" data-wb-form-index=\"1\"><label data-wb-text-id=\"t20\">Preferred date<input type=\"date\" name=\"date\" required=\"\" min=\"2026-12-10\"></label><label data-wb-text-id=\"t21\">Time slot (Monday to Saturday)<select name=\"slot\" required=\"\"><option data-wb-text-id=\"t22\">10:00 am</option><option data-wb-text-id=\"t23\">11:30 am</option><option data-wb-text-id=\"t24\">2:00 pm</option><option data-wb-text-id=\"t25\">4:00 pm</option></select></label><div class=\"two\" style=\"margin-top:16px\"><label data-wb-text-id=\"t26\">Full name<input name=\"name\" required=\"\" autocomplete=\"name\"></label><label data-wb-text-id=\"t27\">Phone<input name=\"phone\" type=\"tel\" required=\"\" autocomplete=\"tel\"></label></div><label data-wb-text-id=\"t28\">Email<input name=\"email\" type=\"email\" required=\"\" autocomplete=\"email\"></label><button class=\"btn\" type=\"submit\" data-wb-text-id=\"t29\">Request visit</button><input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form></div>\n <aside class=\"side\"><h3 data-wb-text-id=\"t30\">Atelier Fashion Institute</h3><p data-wb-text-id=\"t31\">2nd Floor, Design House, 14 MG Road, Your City, State 000000</p><dl><dt data-wb-text-id=\"t32\">Phone</dt><dd><a href=\"tel:+919000000000\" data-wb-text-id=\"t33\">+91 9000000000</a></dd><dt data-wb-text-id=\"t34\">Email</dt><dd><a href=\"mailto:admissions@example.com\" data-wb-text-id=\"t35\">admissions@example.com</a></dd></dl>\n <div class=\"media\" style=\"aspect-ratio:4/3;margin-bottom:12px\"><img src=\"{{FASHION_ASSETS}}/images/pages/contact-studio.jpg\" alt=\"Inside the Atelier studio\" decoding=\"async\" data-wb-media-key=\"m0\"></div><a class=\"media\" href=\"https://www.google.com/maps\" style=\"display:block;aspect-ratio:4/3;margin-bottom:12px\" aria-label=\"Open location in Google Maps\"><svg class=\"art\" viewBox=\"0 0 300 225\"><rect width=\"300\" height=\"225\" fill=\"#e8dccb\"></rect><path d=\"M0 150L300 90M120 0L170 225M0 60L300 40M240 0L210 225\" stroke=\"#f8f4ed\" stroke-width=\"10\"></path><path d=\"M0 150L300 90\" stroke=\"#d9c6a8\" stroke-width=\"16\" opacity=\".6\"></path><path d=\"M150 70c-16 0-26 12-26 26 0 20 26 44 26 44s26-24 26-44c0-14-10-26-26-26z\" fill=\"#1d1b19\"></path><circle cx=\"150\" cy=\"96\" r=\"9\" fill=\"#b08d57\"></circle><text x=\"150\" y=\"168\" text-anchor=\"middle\" font-family=\"Jost\" font-size=\"12\" fill=\"#1d1b19\">Our studio</text></svg></a>\n <div style=\"display:grid;gap:10px\"><a class=\"btn\" href=\"https://www.google.com/maps\" data-wb-text-id=\"t36\">Open in Google Maps ↗</a><a class=\"btn ghost\" href=\"https://wa.me/919000000000\" data-wb-text-id=\"t37\">WhatsApp us ↗</a></div></aside></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bbe7aefa{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bbe7aefa[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bbe7aefa[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bbe7aefa *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bbe7aefa{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bbe7aefa h2, .wb-site .wbi-9c94bbe7aefa h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bbe7aefa h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bbe7aefa h3{font-size:26px}\n.wb-site .wbi-9c94bbe7aefa a{color:inherit}\n.wb-site .wbi-9c94bbe7aefa p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bbe7aefa .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bbe7aefa .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bbe7aefa .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bbe7aefa .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bbe7aefa .btn.ghost{background:transparent;color:var(--ink)}\n.wb-site .wbi-9c94bbe7aefa .btn.ghost:hover{background:var(--ink);color:var(--bg)}\n.wb-site .wbi-9c94bbe7aefa :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bbe7aefa input, .wb-site .wbi-9c94bbe7aefa select, .wb-site .wbi-9c94bbe7aefa textarea{width:100%;font:16px Jost,sans-serif;padding:11px 12px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:0}\n.wb-site .wbi-9c94bbe7aefa label{display:block;font-size:14px;color:var(--mut);margin-bottom:14px}\n.wb-site .wbi-9c94bbe7aefa label>input, .wb-site .wbi-9c94bbe7aefa label>select, .wb-site .wbi-9c94bbe7aefa label>textarea{margin-top:5px;color:var(--ink)}\n.wb-site .wbi-9c94bbe7aefa .art{display:block;width:100%;height:100%}\n.wb-site .wbi-9c94bbe7aefa .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bbe7aefa .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bbe7aefa *, .wb-site .wbi-9c94bbe7aefa *::before, .wb-site .wbi-9c94bbe7aefa *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bbe7aefa .detail{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:clamp(24px,4cqw,60px);align-items:start}\n@container wb-site (max-width:900px){.wb-site .wbi-9c94bbe7aefa .detail{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bbe7aefa .side{position:sticky;top:90px;background:var(--card);border:1px solid var(--line);padding:22px}\n.wb-site .wbi-9c94bbe7aefa .side dl{display:grid;grid-template-columns:auto 1fr;gap:8px 16px;margin:0 0 18px;font-size:15px}\n.wb-site .wbi-9c94bbe7aefa .side dt{color:var(--mut)}\n.wb-site .wbi-9c94bbe7aefa .form{max-width:640px}\n.wb-site .wbi-9c94bbe7aefa .form .two{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}\n@container wb-site (max-width:560px){.wb-site .wbi-9c94bbe7aefa .form .two{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bbe7aefa{color-scheme:light}",
     "scope": "wbi-9c94bbe7aefa",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Send an enquiry"
      },
      {
       "id": "t1",
       "label": "Label",
       "value": "Full name"
      },
      {
       "id": "t2",
       "label": "Label",
       "value": "Phone"
      },
      {
       "id": "t3",
       "label": "Label",
       "value": "Email"
      },
      {
       "id": "t4",
       "label": "Label",
       "value": "Interested course"
      },
      {
       "id": "t5",
       "label": "Option",
       "value": "Choose a course"
      },
      {
       "id": "t6",
       "label": "Option",
       "value": "Fashion Designing"
      },
      {
       "id": "t7",
       "label": "Option",
       "value": "Tailoring"
      },
      {
       "id": "t8",
       "label": "Option",
       "value": "Bridal Wear Designing"
      },
      {
       "id": "t9",
       "label": "Option",
       "value": "Blouse & Churidar Stitching"
      },
      {
       "id": "t10",
       "label": "Option",
       "value": "Not sure yet"
      },
      {
       "id": "t11",
       "label": "Label",
       "value": "Preferred learning mode"
      },
      {
       "id": "t12",
       "label": "Option",
       "value": "Weekday classes"
      },
      {
       "id": "t13",
       "label": "Option",
       "value": "Weekend classes"
      },
      {
       "id": "t14",
       "label": "Option",
       "value": "Either"
      },
      {
       "id": "t15",
       "label": "Label",
       "value": "Message"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "I agree that Atelier may contact me about my enquiry (see the )."
      },
      {
       "id": "t17",
       "label": "Link",
       "value": "privacy policy"
      },
      {
       "id": "t18",
       "label": "Button",
       "value": "Send enquiry"
      },
      {
       "id": "t19",
       "label": "Heading",
       "value": "Book a campus visit"
      },
      {
       "id": "t20",
       "label": "Label",
       "value": "Preferred date"
      },
      {
       "id": "t21",
       "label": "Label",
       "value": "Time slot (Monday to Saturday)"
      },
      {
       "id": "t22",
       "label": "Option",
       "value": "10:00 am"
      },
      {
       "id": "t23",
       "label": "Option",
       "value": "11:30 am"
      },
      {
       "id": "t24",
       "label": "Option",
       "value": "2:00 pm"
      },
      {
       "id": "t25",
       "label": "Option",
       "value": "4:00 pm"
      },
      {
       "id": "t26",
       "label": "Label",
       "value": "Full name"
      },
      {
       "id": "t27",
       "label": "Label",
       "value": "Phone"
      },
      {
       "id": "t28",
       "label": "Label",
       "value": "Email"
      },
      {
       "id": "t29",
       "label": "Button",
       "value": "Request visit"
      },
      {
       "id": "t30",
       "label": "Subheading",
       "value": "Atelier Fashion Institute"
      },
      {
       "id": "t31",
       "label": "Paragraph",
       "value": "2nd Floor, Design House, 14 MG Road, Your City, State 000000"
      },
      {
       "id": "t32",
       "label": "Text",
       "value": "Phone"
      },
      {
       "id": "t33",
       "label": "Link",
       "value": "+91 9000000000"
      },
      {
       "id": "t34",
       "label": "Text",
       "value": "Email"
      },
      {
       "id": "t35",
       "label": "Link",
       "value": "admissions@example.com"
      },
      {
       "id": "t36",
       "label": "Link",
       "value": "Open in Google Maps ↗"
      },
      {
       "id": "t37",
       "label": "Link",
       "value": "WhatsApp us ↗"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/pages/contact-studio.jpg",
       "alt": "Inside the Atelier studio"
      }
     ]
    }
   }
  ],
  "course": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Fashion Designing",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"pagehead\" data-wb-course-page=\"\"><div class=\"crumb\"><a href=\"/courses\" data-wb-text-id=\"t0\">Courses</a> / <span data-wb-course-name=\"\" data-wb-text-id=\"t1\">Fashion Designing</span></div><h1 data-wb-course-name=\"\" data-wb-text-id=\"t2\">Fashion Designing</h1><p data-wb-course-summary=\"\" data-wb-text-id=\"t3\">Design thinking, fashion illustration, pattern making and garment construction — from sketch to a finished collection.</p></div></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb51bd4e{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb51bd4e[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb51bd4e[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb51bd4e *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb51bd4e{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb51bd4e h1{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb51bd4e h1{font-size:clamp(40px,6.4cqw,84px)}\n.wb-site .wbi-9c94bb51bd4e a{color:inherit}\n.wb-site .wbi-9c94bb51bd4e p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb51bd4e :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb51bd4e *, .wb-site .wbi-9c94bb51bd4e *::before, .wb-site .wbi-9c94bb51bd4e *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb51bd4e .pagehead{padding:clamp(36px,5cqw,72px) max(5cqw,16px) 24px;max-width:1340px;margin:0 auto}\n.wb-site .wbi-9c94bb51bd4e .pagehead p{color:var(--mut);font-size:18px}\n.wb-site .wbi-9c94bb51bd4e .crumb{font-size:14px;color:var(--mut);margin-bottom:10px}\n.wb-site .wbi-9c94bb51bd4e .crumb a{text-decoration:none}\n.wb-site .wbi-9c94bb51bd4e{color-scheme:light}",
     "scope": "wbi-9c94bb51bd4e",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Courses"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "Fashion Designing"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Fashion Designing"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Design thinking, fashion illustration, pattern making and garment construction — from sketch to a finished collection."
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
     "title": "Overview",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\" style=\"padding-top:0\" data-wb-course-page=\"\"><div class=\"wrap detail\"><div class=\"prose\"><div class=\"media\" style=\"aspect-ratio:16/9;margin-bottom:26px\"><img src=\"{{FASHION_ASSETS}}/images/courses/fashion-designing.jpg\" alt=\"Fashion Designing\" decoding=\"async\" data-wb-course-image=\"\" data-wb-media-key=\"m0\"></div>\n <h2 style=\"margin-top:0\" data-wb-text-id=\"t0\">Overview</h2><p data-wb-course-overview=\"\" data-wb-text-id=\"t1\">A complete programme for aspiring designers. You learn to research a theme, draw a collection, draft patterns, cut and construct garments, and present a portfolio of finished pieces.</p><h2 data-wb-text-id=\"t2\">Course objectives</h2><ul data-wb-course-list=\"objectives\"><li data-wb-text-id=\"t3\">Build drawing and illustration skills for fashion</li><li data-wb-text-id=\"t4\">Understand fabrics, colour and silhouette</li><li data-wb-text-id=\"t5\">Draft, grade and adapt patterns</li><li data-wb-text-id=\"t6\">Construct finished garments to professional standard</li></ul>\n <h2 data-wb-text-id=\"t7\">Syllabus</h2><div class=\"syl\" data-wb-course-syllabus=\"\"><details open=\"\"><summary data-wb-text-id=\"t8\">Foundations</summary><p style=\"margin:8px 0 0\" data-wb-text-id=\"t9\">elements of design, colour theory, fabric study</p></details><details><summary data-wb-text-id=\"t10\">Fashion illustration</summary><p style=\"margin:8px 0 0\" data-wb-text-id=\"t11\">croquis, flats, rendering fabrics</p></details><details><summary data-wb-text-id=\"t12\">Pattern making</summary><p style=\"margin:8px 0 0\" data-wb-text-id=\"t13\">basic blocks, darts, sleeves, collars</p></details><details><summary data-wb-text-id=\"t14\">Garment construction</summary><p style=\"margin:8px 0 0\" data-wb-text-id=\"t15\">seams, finishes, fitting</p></details><details><summary data-wb-text-id=\"t16\">Indian wear</summary><p style=\"margin:8px 0 0\" data-wb-text-id=\"t17\">blouse, churidar, salwar, bridal wear</p></details><details><summary data-wb-text-id=\"t18\">Collection &amp; portfolio</summary><p style=\"margin:8px 0 0\" data-wb-text-id=\"t19\">theme boards, final garments, presentation</p></details></div>\n <h2 data-wb-text-id=\"t20\">Learning outcomes</h2><ul data-wb-course-list=\"outcomes\"><li data-wb-text-id=\"t21\">Design and illustrate a themed collection</li><li data-wb-text-id=\"t22\">Draft and adapt patterns for real measurements</li><li data-wb-text-id=\"t23\">Construct and finish garments independently</li><li data-wb-text-id=\"t24\">Present a professional portfolio</li></ul><h2 data-wb-text-id=\"t25\">Skills you will develop</h2><div class=\"chips\" data-wb-course-skills=\"\"><span class=\"chip\" style=\"display:inline-grid;place-items:center\" data-wb-text-id=\"t26\">Fashion illustration</span><span class=\"chip\" style=\"display:inline-grid;place-items:center\" data-wb-text-id=\"t27\">Pattern drafting</span><span class=\"chip\" style=\"display:inline-grid;place-items:center\" data-wb-text-id=\"t28\">Fabric cutting</span><span class=\"chip\" style=\"display:inline-grid;place-items:center\" data-wb-text-id=\"t29\">Machine and hand stitching</span><span class=\"chip\" style=\"display:inline-grid;place-items:center\" data-wb-text-id=\"t30\">Fitting and alterations</span><span class=\"chip\" style=\"display:inline-grid;place-items:center\" data-wb-text-id=\"t31\">Portfolio presentation</span></div>\n <h2 data-wb-text-id=\"t32\">Practical training</h2><ul data-wb-course-list=\"practical\"><li data-wb-text-id=\"t33\">Weekly studio sewing sessions</li><li data-wb-text-id=\"t34\">Measurement and fitting practice on live models</li><li data-wb-text-id=\"t35\">Mood boards and colour stories</li><li data-wb-text-id=\"t36\">Final collection showcase</li></ul>\n <h2 data-wb-text-id=\"t37\">Student project examples</h2><div class=\"masonry\" data-wb-lightbox=\"\" data-wb-filter=\"gallery\"><figure data-lb=\"g1\" tabindex=\"0\" role=\"button\" aria-label=\"Open Collection sketches\" data-wb-filter-item=\"Fashion Illustrations\"><div class=\"media\" style=\"--r:3/4\"><img src=\"{{FASHION_ASSETS}}/images/gallery/collection-sketches.jpg\" alt=\"Collection sketches\" decoding=\"async\" data-wb-media-key=\"m1\"></div><figcaption data-wb-text-id=\"t38\">Collection sketches<small data-wb-text-id=\"t39\">Fashion Illustrations</small></figcaption></figure><figure data-lb=\"g2\" tabindex=\"0\" role=\"button\" aria-label=\"Open Design development\" data-wb-filter-item=\"Fashion Illustrations\"><div class=\"media\" style=\"--r:4/5\"><img src=\"{{FASHION_ASSETS}}/images/gallery/design-development.jpg\" alt=\"Design development\" decoding=\"async\" data-wb-media-key=\"m2\"></div><figcaption data-wb-text-id=\"t40\">Design development<small data-wb-text-id=\"t41\">Fashion Illustrations</small></figcaption></figure><figure data-lb=\"g3\" tabindex=\"0\" role=\"button\" aria-label=\"Open Red and gold saree\" data-wb-filter-item=\"Garment Designs\"><div class=\"media\" style=\"--r:2/3\"><img src=\"{{FASHION_ASSETS}}/images/gallery/red-and-gold-saree.jpg\" alt=\"Red and gold saree\" decoding=\"async\" data-wb-media-key=\"m3\"></div><figcaption data-wb-text-id=\"t42\">Red and gold saree<small data-wb-text-id=\"t43\">Garment Designs</small></figcaption></figure><figure data-lb=\"g4\" tabindex=\"0\" role=\"button\" aria-label=\"Open Draping on the form\" data-wb-filter-item=\"Tailoring Projects\"><div class=\"media\" style=\"--r:1/1\"><img src=\"{{FASHION_ASSETS}}/images/gallery/draping-on-the-form.jpg\" alt=\"Draping on the form\" decoding=\"async\" data-wb-media-key=\"m4\"></div><figcaption data-wb-text-id=\"t44\">Draping on the form<small data-wb-text-id=\"t45\">Tailoring Projects</small></figcaption></figure></div>\n <h2 data-wb-text-id=\"t46\">Career opportunities</h2><ul data-wb-course-list=\"careers\"><li data-wb-text-id=\"t47\">Boutique designer or owner</li><li data-wb-text-id=\"t48\">Design assistant</li><li data-wb-text-id=\"t49\">Custom and bridal wear designer</li><li data-wb-text-id=\"t50\">Freelance stylist</li></ul>\n <h2 id=\"enq\" data-wb-text-id=\"t51\">Ask about this course</h2><form class=\"form\" data-form=\"enquiry\" data-src=\"website\" novalidate=\"\" data-wb-imported-form=\"\" data-wb-form-index=\"0\"><div class=\"two\"><label data-wb-text-id=\"t52\">Full name<input name=\"name\" required=\"\" autocomplete=\"name\"></label><label data-wb-text-id=\"t53\">Phone<input name=\"phone\" type=\"tel\" required=\"\" autocomplete=\"tel\"></label></div><label data-wb-text-id=\"t54\">Email<input name=\"email\" type=\"email\" required=\"\" autocomplete=\"email\"></label><div class=\"two\"><label data-wb-text-id=\"t55\">Interested course<select name=\"course\" required=\"\" data-wb-course-options=\"\"><option value=\"\" data-wb-text-id=\"t56\">Choose a course</option><option data-wb-course-option=\"\" data-wb-text-id=\"t57\">Fashion Designing</option><option data-wb-course-option=\"\" data-wb-text-id=\"t58\">Tailoring</option><option data-wb-course-option=\"\" data-wb-text-id=\"t59\">Bridal Wear Designing</option><option data-wb-course-option=\"\" data-wb-text-id=\"t60\">Blouse &amp; Churidar Stitching</option><option data-wb-text-id=\"t61\">Not sure yet</option></select></label><label data-wb-text-id=\"t62\">Preferred learning mode<select name=\"mode\"><option data-wb-text-id=\"t63\">Weekday classes</option><option data-wb-text-id=\"t64\">Weekend classes</option><option data-wb-text-id=\"t65\">Either</option></select></label></div><label data-wb-text-id=\"t66\">Message<textarea name=\"message\" rows=\"3\"></textarea></label><label style=\"display:flex;gap:10px;align-items:flex-start;color:var(--ink)\"><input type=\"checkbox\" name=\"consent\" required=\"\" style=\"width:20px;margin-top:3px\"><span data-wb-text-id=\"t67\"> I agree that Atelier may contact me about my enquiry (see the <a href=\"/privacy-policy\" data-wb-text-id=\"t68\">privacy policy</a>).</span></label><button class=\"btn\" type=\"submit\" data-wb-text-id=\"t69\">Send enquiry</button><input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form><div style=\"margin-top:24px\"></div></div>\n <aside class=\"side\"><h3 data-wb-text-id=\"t70\">At a glance</h3><dl><dt data-wb-text-id=\"t71\">Duration</dt><dd data-wb-course-duration=\"\" data-wb-text-id=\"t72\">12 months</dd><dt data-wb-text-id=\"t73\">Eligibility</dt><dd data-wb-course-eligibility=\"\" data-wb-text-id=\"t74\">Class 10 pass; no prior sewing needed</dd><dt data-wb-text-id=\"t75\">Mode</dt><dd data-wb-course-mode=\"\" data-wb-text-id=\"t76\">Classroom, in-studio</dd><dt data-wb-text-id=\"t77\">Fee</dt><dd data-wb-course-fee=\"\" data-wb-text-id=\"t78\">₹48,000 (reserve a seat for ₹2,000)</dd><dt data-wb-text-id=\"t79\">Application fee</dt><dd data-wb-course-appfee=\"\" data-wb-text-id=\"t80\">₹500</dd></dl><div style=\"display:grid;gap:10px\"><a class=\"btn\" href=\"/apply?course=Fashion%20Designing\" data-wb-course-apply=\"\" data-wb-text-id=\"t81\">Apply Now</a><a class=\"btn ghost\" href=\"#enq\" data-wb-text-id=\"t82\">Enquire</a><a class=\"btn ghost\" href=\"https://wa.me/919000000000?text=Hello%20Atelier%2C%20I%20am%20interested%20in%20the%20Fashion%20Designing%20course.\" data-wb-course-whatsapp=\"\" data-wb-course-sample=\"Fashion Designing\" data-wb-text-id=\"t83\">Ask on WhatsApp</a></div>\n  <form class=\"form fee\" data-wb-booking=\"\" data-wb-booking-group=\"Courses\" data-wb-booking-pick=\"fashion-designing-course\" data-wb-booking-values=\"Seat reservation|Full course fee\" data-wb-booking-single=\"\">\n   <h3 data-wb-text-id=\"t84\">Pay the course fee</h3>\n   <p class=\"muted\" style=\"font-size:14px\" data-wb-text-id=\"t85\">Reserve your seat now or pay the full fee. You get a receipt by email.</p>\n   <label data-wb-text-id=\"t86\">Course<select data-wb-booking-product=\"\"><option data-wb-text-id=\"t87\">Fashion Designing</option></select></label>\n   <label data-wb-text-id=\"t88\">Payment<select data-wb-booking-option=\"\"><option value=\"Seat reservation\" data-wb-text-id=\"t89\">Seat reservation</option></select></label>\n   <label data-wb-text-id=\"t90\">Batch<select data-wb-booking-note=\"Batch\" data-wb-course-batches=\"\"><option data-wb-text-id=\"t91\">January 2027 · Weekday</option><option data-wb-text-id=\"t92\">January 2027 · Weekend</option><option data-wb-text-id=\"t93\">June 2027 · Weekday</option></select></label>\n   <label data-wb-text-id=\"t94\">Student name<input data-wb-booking-note=\"Student\" required=\"\" autocomplete=\"name\"></label>\n   <label data-wb-text-id=\"t95\">Phone<input type=\"tel\" data-wb-booking-note=\"Phone\" required=\"\" autocomplete=\"tel\"></label>\n   <p class=\"total\" data-wb-text-id=\"t96\">Total <b data-wb-booking-total=\"\" data-wb-text-id=\"t97\">₹2,000</b></p>\n   <button class=\"btn\" type=\"submit\" data-wb-text-id=\"t98\">Add to cart &amp; pay</button>\n  </form></aside></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bbdbb499{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bbdbb499[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bbdbb499[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bbdbb499 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bbdbb499{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bbdbb499 h2, .wb-site .wbi-9c94bbdbb499 h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bbdbb499 h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bbdbb499 h3{font-size:26px}\n.wb-site .wbi-9c94bbdbb499 a{color:inherit}\n.wb-site .wbi-9c94bbdbb499 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bbdbb499 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bbdbb499 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bbdbb499 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bbdbb499 .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bbdbb499 .btn.ghost{background:transparent;color:var(--ink)}\n.wb-site .wbi-9c94bbdbb499 .btn.ghost:hover{background:var(--ink);color:var(--bg)}\n.wb-site .wbi-9c94bbdbb499 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bbdbb499 input, .wb-site .wbi-9c94bbdbb499 select, .wb-site .wbi-9c94bbdbb499 textarea{width:100%;font:16px Jost,sans-serif;padding:11px 12px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:0}\n.wb-site .wbi-9c94bbdbb499 label{display:block;font-size:14px;color:var(--mut);margin-bottom:14px}\n.wb-site .wbi-9c94bbdbb499 label>input, .wb-site .wbi-9c94bbdbb499 label>select, .wb-site .wbi-9c94bbdbb499 label>textarea{margin-top:5px;color:var(--ink)}\n.wb-site .wbi-9c94bbdbb499 .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bbdbb499 .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n.wb-site .wbi-9c94bbdbb499 .muted{color:var(--mut)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bbdbb499 *, .wb-site .wbi-9c94bbdbb499 *::before, .wb-site .wbi-9c94bbdbb499 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bbdbb499 .masonry{columns:4 240px;column-gap:14px}\n.wb-site .wbi-9c94bbdbb499 .masonry figure{break-inside:avoid;margin:0 0 14px;position:relative;cursor:zoom-in;background:var(--card)}\n.wb-site .wbi-9c94bbdbb499 .masonry figure .media{aspect-ratio:var(--r,3/4)}\n.wb-site .wbi-9c94bbdbb499 .masonry figcaption{padding:8px 10px 10px;font-size:14px}\n.wb-site .wbi-9c94bbdbb499 .masonry figcaption small{display:block;color:var(--mut)}\n.wb-site .wbi-9c94bbdbb499 .masonry figure:hover .media>*{transform:scale(1.03)}\n.wb-site .wbi-9c94bbdbb499 .masonry .media>*{transition:transform .6s}\n.wb-site .wbi-9c94bbdbb499 .chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}\n.wb-site .wbi-9c94bbdbb499 .chip{min-height:40px;padding:0 16px;border:1px solid var(--line);background:transparent;color:var(--ink);font:15px Jost,sans-serif;cursor:pointer}\n.wb-site .wbi-9c94bbdbb499 .detail{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:clamp(24px,4cqw,60px);align-items:start}\n@container wb-site (max-width:900px){.wb-site .wbi-9c94bbdbb499 .detail{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bbdbb499 .side{position:sticky;top:90px;background:var(--card);border:1px solid var(--line);padding:22px}\n.wb-site .wbi-9c94bbdbb499 .side dl{display:grid;grid-template-columns:auto 1fr;gap:8px 16px;margin:0 0 18px;font-size:15px}\n.wb-site .wbi-9c94bbdbb499 .side dt{color:var(--mut)}\n.wb-site .wbi-9c94bbdbb499 .prose h2{font-size:34px;margin-top:1.2em}\n.wb-site .wbi-9c94bbdbb499 .prose ul{padding-left:1.1em;margin:0 0 1em}\n.wb-site .wbi-9c94bbdbb499 .prose li{margin-bottom:4px}\n.wb-site .wbi-9c94bbdbb499 .syl{border-top:1px solid var(--line)}\n.wb-site .wbi-9c94bbdbb499 .syl details{border-bottom:1px solid var(--line);padding:12px 0}\n.wb-site .wbi-9c94bbdbb499 .syl summary{cursor:pointer;font:500 22px \"Cormorant Garamond\",serif}\n.wb-site .wbi-9c94bbdbb499 .form{max-width:640px}\n.wb-site .wbi-9c94bbdbb499 .form .two{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}\n@container wb-site (max-width:560px){.wb-site .wbi-9c94bbdbb499 .form .two{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bbdbb499{color-scheme:light}\n.wb-site .wbi-9c94bbdbb499 .chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}\n.wb-site .wbi-9c94bbdbb499 form.fee{margin-top:22px;padding-top:20px;border-top:1px solid var(--line);display:grid;gap:12px}\n.wb-site .wbi-9c94bbdbb499 form.fee h3{margin:0}\n.wb-site .wbi-9c94bbdbb499 .form .total{display:flex;justify-content:space-between;align-items:baseline;margin:4px 0;font-size:15px}\n.wb-site .wbi-9c94bbdbb499 .form .total b{font:600 26px \"Cormorant Garamond\",serif}",
     "scope": "wbi-9c94bbdbb499",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Overview"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "A complete programme for aspiring designers. You learn to research a theme, draw a collection, draft patterns, cut and construct garments, and present a portfolio of finished pieces."
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Course objectives"
      },
      {
       "id": "t3",
       "label": "List item",
       "value": "Build drawing and illustration skills for fashion"
      },
      {
       "id": "t4",
       "label": "List item",
       "value": "Understand fabrics, colour and silhouette"
      },
      {
       "id": "t5",
       "label": "List item",
       "value": "Draft, grade and adapt patterns"
      },
      {
       "id": "t6",
       "label": "List item",
       "value": "Construct finished garments to professional standard"
      },
      {
       "id": "t7",
       "label": "Heading",
       "value": "Syllabus"
      },
      {
       "id": "t8",
       "label": "Question",
       "value": "Foundations"
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "elements of design, colour theory, fabric study"
      },
      {
       "id": "t10",
       "label": "Question",
       "value": "Fashion illustration"
      },
      {
       "id": "t11",
       "label": "Paragraph",
       "value": "croquis, flats, rendering fabrics"
      },
      {
       "id": "t12",
       "label": "Question",
       "value": "Pattern making"
      },
      {
       "id": "t13",
       "label": "Paragraph",
       "value": "basic blocks, darts, sleeves, collars"
      },
      {
       "id": "t14",
       "label": "Question",
       "value": "Garment construction"
      },
      {
       "id": "t15",
       "label": "Paragraph",
       "value": "seams, finishes, fitting"
      },
      {
       "id": "t16",
       "label": "Question",
       "value": "Indian wear"
      },
      {
       "id": "t17",
       "label": "Paragraph",
       "value": "blouse, churidar, salwar, bridal wear"
      },
      {
       "id": "t18",
       "label": "Question",
       "value": "Collection & portfolio"
      },
      {
       "id": "t19",
       "label": "Paragraph",
       "value": "theme boards, final garments, presentation"
      },
      {
       "id": "t20",
       "label": "Heading",
       "value": "Learning outcomes"
      },
      {
       "id": "t21",
       "label": "List item",
       "value": "Design and illustrate a themed collection"
      },
      {
       "id": "t22",
       "label": "List item",
       "value": "Draft and adapt patterns for real measurements"
      },
      {
       "id": "t23",
       "label": "List item",
       "value": "Construct and finish garments independently"
      },
      {
       "id": "t24",
       "label": "List item",
       "value": "Present a professional portfolio"
      },
      {
       "id": "t25",
       "label": "Heading",
       "value": "Skills you will develop"
      },
      {
       "id": "t26",
       "label": "Text",
       "value": "Fashion illustration"
      },
      {
       "id": "t27",
       "label": "Text",
       "value": "Pattern drafting"
      },
      {
       "id": "t28",
       "label": "Text",
       "value": "Fabric cutting"
      },
      {
       "id": "t29",
       "label": "Text",
       "value": "Machine and hand stitching"
      },
      {
       "id": "t30",
       "label": "Text",
       "value": "Fitting and alterations"
      },
      {
       "id": "t31",
       "label": "Text",
       "value": "Portfolio presentation"
      },
      {
       "id": "t32",
       "label": "Heading",
       "value": "Practical training"
      },
      {
       "id": "t33",
       "label": "List item",
       "value": "Weekly studio sewing sessions"
      },
      {
       "id": "t34",
       "label": "List item",
       "value": "Measurement and fitting practice on live models"
      },
      {
       "id": "t35",
       "label": "List item",
       "value": "Mood boards and colour stories"
      },
      {
       "id": "t36",
       "label": "List item",
       "value": "Final collection showcase"
      },
      {
       "id": "t37",
       "label": "Heading",
       "value": "Student project examples"
      },
      {
       "id": "t38",
       "label": "Caption",
       "value": "Collection sketches"
      },
      {
       "id": "t39",
       "label": "Small text",
       "value": "Fashion Illustrations"
      },
      {
       "id": "t40",
       "label": "Caption",
       "value": "Design development"
      },
      {
       "id": "t41",
       "label": "Small text",
       "value": "Fashion Illustrations"
      },
      {
       "id": "t42",
       "label": "Caption",
       "value": "Red and gold saree"
      },
      {
       "id": "t43",
       "label": "Small text",
       "value": "Garment Designs"
      },
      {
       "id": "t44",
       "label": "Caption",
       "value": "Draping on the form"
      },
      {
       "id": "t45",
       "label": "Small text",
       "value": "Tailoring Projects"
      },
      {
       "id": "t46",
       "label": "Heading",
       "value": "Career opportunities"
      },
      {
       "id": "t47",
       "label": "List item",
       "value": "Boutique designer or owner"
      },
      {
       "id": "t48",
       "label": "List item",
       "value": "Design assistant"
      },
      {
       "id": "t49",
       "label": "List item",
       "value": "Custom and bridal wear designer"
      },
      {
       "id": "t50",
       "label": "List item",
       "value": "Freelance stylist"
      },
      {
       "id": "t51",
       "label": "Heading",
       "value": "Ask about this course"
      },
      {
       "id": "t52",
       "label": "Label",
       "value": "Full name"
      },
      {
       "id": "t53",
       "label": "Label",
       "value": "Phone"
      },
      {
       "id": "t54",
       "label": "Label",
       "value": "Email"
      },
      {
       "id": "t55",
       "label": "Label",
       "value": "Interested course"
      },
      {
       "id": "t56",
       "label": "Option",
       "value": "Choose a course"
      },
      {
       "id": "t57",
       "label": "Option",
       "value": "Fashion Designing"
      },
      {
       "id": "t58",
       "label": "Option",
       "value": "Tailoring"
      },
      {
       "id": "t59",
       "label": "Option",
       "value": "Bridal Wear Designing"
      },
      {
       "id": "t60",
       "label": "Option",
       "value": "Blouse & Churidar Stitching"
      },
      {
       "id": "t61",
       "label": "Option",
       "value": "Not sure yet"
      },
      {
       "id": "t62",
       "label": "Label",
       "value": "Preferred learning mode"
      },
      {
       "id": "t63",
       "label": "Option",
       "value": "Weekday classes"
      },
      {
       "id": "t64",
       "label": "Option",
       "value": "Weekend classes"
      },
      {
       "id": "t65",
       "label": "Option",
       "value": "Either"
      },
      {
       "id": "t66",
       "label": "Label",
       "value": "Message"
      },
      {
       "id": "t67",
       "label": "Text",
       "value": "I agree that Atelier may contact me about my enquiry (see the )."
      },
      {
       "id": "t68",
       "label": "Link",
       "value": "privacy policy"
      },
      {
       "id": "t69",
       "label": "Button",
       "value": "Send enquiry"
      },
      {
       "id": "t70",
       "label": "Subheading",
       "value": "At a glance"
      },
      {
       "id": "t71",
       "label": "Text",
       "value": "Duration"
      },
      {
       "id": "t72",
       "label": "Text",
       "value": "12 months"
      },
      {
       "id": "t73",
       "label": "Text",
       "value": "Eligibility"
      },
      {
       "id": "t74",
       "label": "Text",
       "value": "Class 10 pass; no prior sewing needed"
      },
      {
       "id": "t75",
       "label": "Text",
       "value": "Mode"
      },
      {
       "id": "t76",
       "label": "Text",
       "value": "Classroom, in-studio"
      },
      {
       "id": "t77",
       "label": "Text",
       "value": "Fee"
      },
      {
       "id": "t78",
       "label": "Text",
       "value": "₹48,000 (reserve a seat for ₹2,000)"
      },
      {
       "id": "t79",
       "label": "Text",
       "value": "Application fee"
      },
      {
       "id": "t80",
       "label": "Text",
       "value": "₹500"
      },
      {
       "id": "t81",
       "label": "Link",
       "value": "Apply Now"
      },
      {
       "id": "t82",
       "label": "Link",
       "value": "Enquire"
      },
      {
       "id": "t83",
       "label": "Link",
       "value": "Ask on WhatsApp"
      },
      {
       "id": "t84",
       "label": "Subheading",
       "value": "Pay the course fee"
      },
      {
       "id": "t85",
       "label": "Paragraph",
       "value": "Reserve your seat now or pay the full fee. You get a receipt by email."
      },
      {
       "id": "t86",
       "label": "Label",
       "value": "Course"
      },
      {
       "id": "t87",
       "label": "Option",
       "value": "Fashion Designing"
      },
      {
       "id": "t88",
       "label": "Label",
       "value": "Payment"
      },
      {
       "id": "t89",
       "label": "Option",
       "value": "Seat reservation"
      },
      {
       "id": "t90",
       "label": "Label",
       "value": "Batch"
      },
      {
       "id": "t91",
       "label": "Option",
       "value": "January 2027 · Weekday"
      },
      {
       "id": "t92",
       "label": "Option",
       "value": "January 2027 · Weekend"
      },
      {
       "id": "t93",
       "label": "Option",
       "value": "June 2027 · Weekday"
      },
      {
       "id": "t94",
       "label": "Label",
       "value": "Student name"
      },
      {
       "id": "t95",
       "label": "Label",
       "value": "Phone"
      },
      {
       "id": "t96",
       "label": "Paragraph",
       "value": "Total"
      },
      {
       "id": "t97",
       "label": "Bold text",
       "value": "₹2,000"
      },
      {
       "id": "t98",
       "label": "Button",
       "value": "Add to cart & pay"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/courses/fashion-designing.jpg",
       "alt": "Fashion Designing"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/collection-sketches.jpg",
       "alt": "Collection sketches"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/design-development.jpg",
       "alt": "Design development"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/red-and-gold-saree.jpg",
       "alt": "Red and gold saree"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/draping-on-the-form.jpg",
       "alt": "Draping on the form"
      }
     ]
    }
   }
  ],
  "courses": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Courses",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"pagehead\"><h1 data-wb-text-id=\"t0\">Courses</h1><p data-wb-text-id=\"t1\">Programmes in fashion design and tailoring, taught in small groups at our studio.</p></div></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb3d3d88{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb3d3d88[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb3d3d88[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb3d3d88 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb3d3d88{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb3d3d88 h1{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb3d3d88 h1{font-size:clamp(40px,6.4cqw,84px)}\n.wb-site .wbi-9c94bb3d3d88 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb3d3d88 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb3d3d88 *, .wb-site .wbi-9c94bb3d3d88 *::before, .wb-site .wbi-9c94bb3d3d88 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb3d3d88 .pagehead{padding:clamp(36px,5cqw,72px) max(5cqw,16px) 24px;max-width:1340px;margin:0 auto}\n.wb-site .wbi-9c94bb3d3d88 .pagehead p{color:var(--mut);font-size:18px}\n.wb-site .wbi-9c94bb3d3d88{color-scheme:light}",
     "scope": "wbi-9c94bb3d3d88",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Courses"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Programmes in fashion design and tailoring, taught in small groups at our studio."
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
     "title": "Fashion Designing",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\" style=\"padding-top:0\"><div class=\"wrap\"><div class=\"grid3\" data-wb-courses=\"\"><article class=\"card\" data-wb-course-card=\"\"><a class=\"media\" href=\"/course-fashion-designing\" data-wb-course-link=\"\"><img src=\"{{FASHION_ASSETS}}/images/courses/fashion-designing.jpg\" alt=\"Fashion Designing\" decoding=\"async\" data-wb-course-image=\"\" data-wb-media-key=\"m0\"></a><div class=\"body\"><h3 data-wb-course-name=\"\" data-wb-text-id=\"t0\">Fashion Designing</h3><p style=\"margin:0\" data-wb-course-summary=\"\" data-wb-text-id=\"t1\">Design thinking, fashion illustration, pattern making and garment construction — from sketch to a finished collection.</p><div class=\"meta\"><span><b data-wb-text-id=\"t2\">Duration</b> <span data-wb-course-duration=\"\" data-wb-text-id=\"t3\">12 months</span></span><span><b data-wb-text-id=\"t4\">Eligibility</b> <span data-wb-course-eligibility=\"\" data-wb-text-id=\"t5\">Class 10 pass; no prior sewing needed</span></span></div><div class=\"row\" style=\"margin-top:auto\"><a class=\"btn sm\" href=\"/course-fashion-designing\" data-wb-course-link=\"\" data-wb-text-id=\"t6\">Explore Course</a><a class=\"btn ghost sm\" href=\"/enquire\" data-wb-course-enquire=\"\" data-wb-text-id=\"t7\">Enquire</a></div></div></article><article class=\"card\" data-wb-course-card=\"\"><a class=\"media\" href=\"/course-tailoring\" data-wb-course-link=\"\"><img src=\"{{FASHION_ASSETS}}/images/courses/tailoring.jpg\" alt=\"Tailoring\" decoding=\"async\" data-wb-course-image=\"\" data-wb-media-key=\"m1\"></a><div class=\"body\"><h3 data-wb-course-name=\"\" data-wb-text-id=\"t8\">Tailoring</h3><p style=\"margin:0\" data-wb-course-summary=\"\" data-wb-text-id=\"t9\">Professional stitching from measurements to finishing: blouses, churidars, kurtas, skirts and alterations.</p><div class=\"meta\"><span><b data-wb-text-id=\"t10\">Duration</b> <span data-wb-course-duration=\"\" data-wb-text-id=\"t11\">6 months</span></span><span><b data-wb-text-id=\"t12\">Eligibility</b> <span data-wb-course-eligibility=\"\" data-wb-text-id=\"t13\">Open to all; beginners welcome</span></span></div><div class=\"row\" style=\"margin-top:auto\"><a class=\"btn sm\" href=\"/course-tailoring\" data-wb-course-link=\"\" data-wb-text-id=\"t14\">Explore Course</a><a class=\"btn ghost sm\" href=\"/enquire\" data-wb-course-enquire=\"\" data-wb-text-id=\"t15\">Enquire</a></div></div></article><article class=\"card\" data-wb-course-card=\"\"><a class=\"media\" href=\"/course-bridal-wear-designing\" data-wb-course-link=\"\"><img src=\"{{FASHION_ASSETS}}/images/courses/bridal-wear-designing.jpg\" alt=\"Bridal Wear Designing\" decoding=\"async\" data-wb-course-image=\"\" data-wb-media-key=\"m2\"></a><div class=\"body\"><h3 data-wb-course-name=\"\" data-wb-text-id=\"t16\">Bridal Wear Designing</h3><p style=\"margin:0\" data-wb-course-summary=\"\" data-wb-text-id=\"t17\">Design and construct bridal blouses, lehengas and gowns with embellishment and couture finishing.</p><div class=\"meta\"><span><b data-wb-text-id=\"t18\">Duration</b> <span data-wb-course-duration=\"\" data-wb-text-id=\"t19\">3 months</span></span><span><b data-wb-text-id=\"t20\">Eligibility</b> <span data-wb-course-eligibility=\"\" data-wb-text-id=\"t21\">Basic stitching knowledge recommended</span></span></div><div class=\"row\" style=\"margin-top:auto\"><a class=\"btn sm\" href=\"/course-bridal-wear-designing\" data-wb-course-link=\"\" data-wb-text-id=\"t22\">Explore Course</a><a class=\"btn ghost sm\" href=\"/enquire\" data-wb-course-enquire=\"\" data-wb-text-id=\"t23\">Enquire</a></div></div></article><article class=\"card\" data-wb-course-card=\"\"><a class=\"media\" href=\"/course-blouse-churidar-stitching\" data-wb-course-link=\"\"><img src=\"{{FASHION_ASSETS}}/images/courses/blouse-churidar-stitching.jpg\" alt=\"Blouse &amp; Churidar Stitching\" decoding=\"async\" data-wb-course-image=\"\" data-wb-media-key=\"m3\"></a><div class=\"body\"><h3 data-wb-course-name=\"\" data-wb-text-id=\"t24\">Blouse &amp; Churidar Stitching</h3><p style=\"margin:0\" data-wb-course-summary=\"\" data-wb-text-id=\"t25\">A short, practical course to master the two garments every tailor is asked for most.</p><div class=\"meta\"><span><b data-wb-text-id=\"t26\">Duration</b> <span data-wb-course-duration=\"\" data-wb-text-id=\"t27\">2 months</span></span><span><b data-wb-text-id=\"t28\">Eligibility</b> <span data-wb-course-eligibility=\"\" data-wb-text-id=\"t29\">Open to all</span></span></div><div class=\"row\" style=\"margin-top:auto\"><a class=\"btn sm\" href=\"/course-blouse-churidar-stitching\" data-wb-course-link=\"\" data-wb-text-id=\"t30\">Explore Course</a><a class=\"btn ghost sm\" href=\"/enquire\" data-wb-course-enquire=\"\" data-wb-text-id=\"t31\">Enquire</a></div></div></article></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bbf9a49c{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bbf9a49c[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bbf9a49c[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bbf9a49c *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bbf9a49c{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bbf9a49c h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bbf9a49c h3{font-size:26px}\n.wb-site .wbi-9c94bbf9a49c a{color:inherit}\n.wb-site .wbi-9c94bbf9a49c p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bbf9a49c .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bbf9a49c .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bbf9a49c .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bbf9a49c .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bbf9a49c .btn.ghost{background:transparent;color:var(--ink)}\n.wb-site .wbi-9c94bbf9a49c .btn.ghost:hover{background:var(--ink);color:var(--bg)}\n.wb-site .wbi-9c94bbf9a49c .btn.sm{min-height:36px;padding:0 14px;font-size:14px}\n.wb-site .wbi-9c94bbf9a49c :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bbf9a49c .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bbf9a49c .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bbf9a49c *, .wb-site .wbi-9c94bbf9a49c *::before, .wb-site .wbi-9c94bbf9a49c *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bbf9a49c .row{display:flex;gap:12px;flex-wrap:wrap}\n.wb-site .wbi-9c94bbf9a49c .grid3{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:clamp(16px,2cqw,28px)}\n.wb-site .wbi-9c94bbf9a49c .card{background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column}\n.wb-site .wbi-9c94bbf9a49c .card .media{aspect-ratio:4/5}\n.wb-site .wbi-9c94bbf9a49c .card .body{padding:18px;display:flex;flex-direction:column;gap:6px;flex:1}\n.wb-site .wbi-9c94bbf9a49c .card h3{margin:0}\n.wb-site .wbi-9c94bbf9a49c .card .meta{display:flex;gap:14px;flex-wrap:wrap;font-size:14px;color:var(--mut)}\n.wb-site .wbi-9c94bbf9a49c .card .body .btn{margin-top:auto;align-self:flex-start}\n.wb-site .wbi-9c94bbf9a49c{color-scheme:light}",
     "scope": "wbi-9c94bbf9a49c",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Fashion Designing"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Design thinking, fashion illustration, pattern making and garment construction — from sketch to a finished collection."
      },
      {
       "id": "t2",
       "label": "Bold text",
       "value": "Duration"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "12 months"
      },
      {
       "id": "t4",
       "label": "Bold text",
       "value": "Eligibility"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Class 10 pass; no prior sewing needed"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Explore Course"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Enquire"
      },
      {
       "id": "t8",
       "label": "Subheading",
       "value": "Tailoring"
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "Professional stitching from measurements to finishing: blouses, churidars, kurtas, skirts and alterations."
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "Duration"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "6 months"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "Eligibility"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "Open to all; beginners welcome"
      },
      {
       "id": "t14",
       "label": "Link",
       "value": "Explore Course"
      },
      {
       "id": "t15",
       "label": "Link",
       "value": "Enquire"
      },
      {
       "id": "t16",
       "label": "Subheading",
       "value": "Bridal Wear Designing"
      },
      {
       "id": "t17",
       "label": "Paragraph",
       "value": "Design and construct bridal blouses, lehengas and gowns with embellishment and couture finishing."
      },
      {
       "id": "t18",
       "label": "Bold text",
       "value": "Duration"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "3 months"
      },
      {
       "id": "t20",
       "label": "Bold text",
       "value": "Eligibility"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Basic stitching knowledge recommended"
      },
      {
       "id": "t22",
       "label": "Link",
       "value": "Explore Course"
      },
      {
       "id": "t23",
       "label": "Link",
       "value": "Enquire"
      },
      {
       "id": "t24",
       "label": "Subheading",
       "value": "Blouse & Churidar Stitching"
      },
      {
       "id": "t25",
       "label": "Paragraph",
       "value": "A short, practical course to master the two garments every tailor is asked for most."
      },
      {
       "id": "t26",
       "label": "Bold text",
       "value": "Duration"
      },
      {
       "id": "t27",
       "label": "Text",
       "value": "2 months"
      },
      {
       "id": "t28",
       "label": "Bold text",
       "value": "Eligibility"
      },
      {
       "id": "t29",
       "label": "Text",
       "value": "Open to all"
      },
      {
       "id": "t30",
       "label": "Link",
       "value": "Explore Course"
      },
      {
       "id": "t31",
       "label": "Link",
       "value": "Enquire"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/courses/fashion-designing.jpg",
       "alt": "Fashion Designing"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/courses/tailoring.jpg",
       "alt": "Tailoring"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/courses/bridal-wear-designing.jpg",
       "alt": "Bridal Wear Designing"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/courses/blouse-churidar-stitching.jpg",
       "alt": "Blouse & Churidar Stitching"
      }
     ]
    }
   }
  ],
  "enquire": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Talk to our admissions team",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"hero\" style=\"align-items:start\"><div><p class=\"muted\" data-wb-text-id=\"t0\">Enquire Now</p><h1 style=\"font-size:clamp(40px,5vw,66px)\" data-wb-text-id=\"t1\">Talk to our admissions team</h1><p class=\"lead\" data-wb-text-id=\"t2\">Tell us what you’d like to learn. Our team will call or WhatsApp you within one working day.</p><p data-wb-text-id=\"t3\">Or call <a href=\"tel:+919000000000\" data-wb-text-id=\"t4\">+91 9000000000</a> · <a href=\"https://wa.me/919000000000\" data-wb-text-id=\"t5\">WhatsApp</a></p></div><div><form class=\"form\" data-form=\"enquiry\" data-src=\"website\" novalidate=\"\" data-wb-imported-form=\"\" data-wb-form-index=\"0\"><div class=\"two\"><label data-wb-text-id=\"t6\">Full name<input name=\"name\" required=\"\" autocomplete=\"name\"></label><label data-wb-text-id=\"t7\">Phone<input name=\"phone\" type=\"tel\" required=\"\" autocomplete=\"tel\"></label></div><label data-wb-text-id=\"t8\">Email<input name=\"email\" type=\"email\" required=\"\" autocomplete=\"email\"></label><div class=\"two\"><label data-wb-text-id=\"t9\">Interested course<select name=\"course\" required=\"\" data-wb-course-options=\"\" data-wb-prefill=\"course\"><option value=\"\" data-wb-text-id=\"t10\">Choose a course</option><option data-wb-course-option=\"\" data-wb-text-id=\"t11\">Fashion Designing</option><option data-wb-course-option=\"\" data-wb-text-id=\"t12\">Tailoring</option><option data-wb-course-option=\"\" data-wb-text-id=\"t13\">Bridal Wear Designing</option><option data-wb-course-option=\"\" data-wb-text-id=\"t14\">Blouse &amp; Churidar Stitching</option><option data-wb-text-id=\"t15\">Not sure yet</option></select></label><label data-wb-text-id=\"t16\">Preferred learning mode<select name=\"mode\"><option data-wb-text-id=\"t17\">Weekday classes</option><option data-wb-text-id=\"t18\">Weekend classes</option><option data-wb-text-id=\"t19\">Either</option></select></label></div><label data-wb-text-id=\"t20\">Message<textarea name=\"message\" rows=\"3\"></textarea></label><label style=\"display:flex;gap:10px;align-items:flex-start;color:var(--ink)\"><input type=\"checkbox\" name=\"consent\" required=\"\" style=\"width:20px;margin-top:3px\"><span data-wb-text-id=\"t21\"> I agree that Atelier may contact me about my enquiry (see the <a href=\"/privacy-policy\" data-wb-text-id=\"t22\">privacy policy</a>).</span></label><button class=\"btn\" type=\"submit\" data-wb-text-id=\"t23\">Send enquiry</button><input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bbb07414{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bbb07414[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bbb07414[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bbb07414 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bbb07414{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bbb07414 h1{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bbb07414 h1{font-size:clamp(40px,6.4cqw,84px)}\n.wb-site .wbi-9c94bbb07414 a{color:inherit}\n.wb-site .wbi-9c94bbb07414 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bbb07414 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bbb07414 .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bbb07414 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bbb07414 input, .wb-site .wbi-9c94bbb07414 select, .wb-site .wbi-9c94bbb07414 textarea{width:100%;font:16px Jost,sans-serif;padding:11px 12px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:0}\n.wb-site .wbi-9c94bbb07414 label{display:block;font-size:14px;color:var(--mut);margin-bottom:14px}\n.wb-site .wbi-9c94bbb07414 label>input, .wb-site .wbi-9c94bbb07414 label>select, .wb-site .wbi-9c94bbb07414 label>textarea{margin-top:5px;color:var(--ink)}\n.wb-site .wbi-9c94bbb07414 .muted{color:var(--mut)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bbb07414 *, .wb-site .wbi-9c94bbb07414 *::before, .wb-site .wbi-9c94bbb07414 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bbb07414 .hero{display:grid;grid-template-columns:1.05fr 1fr;gap:clamp(20px,4cqw,60px);align-items:center;padding:clamp(30px,5cqw,70px) max(5cqw,16px) clamp(40px,6cqw,90px);max-width:1340px;margin:0 auto}\n.wb-site .wbi-9c94bbb07414 .hero p.lead{font-size:18px;color:var(--mut)}\n@container wb-site (max-width:820px){.wb-site .wbi-9c94bbb07414 .hero{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bbb07414 .form{max-width:640px}\n.wb-site .wbi-9c94bbb07414 .form .two{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}\n@container wb-site (max-width:560px){.wb-site .wbi-9c94bbb07414 .form .two{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bbb07414{color-scheme:light}",
     "scope": "wbi-9c94bbb07414",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Enquire Now"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Talk to our admissions team"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Tell us what you’d like to learn. Our team will call or WhatsApp you within one working day."
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Or call ·"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "+91 9000000000"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "WhatsApp"
      },
      {
       "id": "t6",
       "label": "Label",
       "value": "Full name"
      },
      {
       "id": "t7",
       "label": "Label",
       "value": "Phone"
      },
      {
       "id": "t8",
       "label": "Label",
       "value": "Email"
      },
      {
       "id": "t9",
       "label": "Label",
       "value": "Interested course"
      },
      {
       "id": "t10",
       "label": "Option",
       "value": "Choose a course"
      },
      {
       "id": "t11",
       "label": "Option",
       "value": "Fashion Designing"
      },
      {
       "id": "t12",
       "label": "Option",
       "value": "Tailoring"
      },
      {
       "id": "t13",
       "label": "Option",
       "value": "Bridal Wear Designing"
      },
      {
       "id": "t14",
       "label": "Option",
       "value": "Blouse & Churidar Stitching"
      },
      {
       "id": "t15",
       "label": "Option",
       "value": "Not sure yet"
      },
      {
       "id": "t16",
       "label": "Label",
       "value": "Preferred learning mode"
      },
      {
       "id": "t17",
       "label": "Option",
       "value": "Weekday classes"
      },
      {
       "id": "t18",
       "label": "Option",
       "value": "Weekend classes"
      },
      {
       "id": "t19",
       "label": "Option",
       "value": "Either"
      },
      {
       "id": "t20",
       "label": "Label",
       "value": "Message"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "I agree that Atelier may contact me about my enquiry (see the )."
      },
      {
       "id": "t22",
       "label": "Link",
       "value": "privacy policy"
      },
      {
       "id": "t23",
       "label": "Button",
       "value": "Send enquiry"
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
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"pagehead\"><h1 data-wb-text-id=\"t0\">Gallery</h1><p data-wb-text-id=\"t1\">Exhibitions, showcases and everyday life in the Atelier studio.</p></div></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb92ab93{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb92ab93[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb92ab93[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb92ab93 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb92ab93{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb92ab93 h1{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb92ab93 h1{font-size:clamp(40px,6.4cqw,84px)}\n.wb-site .wbi-9c94bb92ab93 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb92ab93 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb92ab93 *, .wb-site .wbi-9c94bb92ab93 *::before, .wb-site .wbi-9c94bb92ab93 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb92ab93 .pagehead{padding:clamp(36px,5cqw,72px) max(5cqw,16px) 24px;max-width:1340px;margin:0 auto}\n.wb-site .wbi-9c94bb92ab93 .pagehead p{color:var(--mut);font-size:18px}\n.wb-site .wbi-9c94bb92ab93{color-scheme:light}",
     "scope": "wbi-9c94bb92ab93",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Gallery"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Exhibitions, showcases and everyday life in the Atelier studio."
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
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\" style=\"padding-top:0\"><div class=\"wrap\"><div class=\"chips\" data-wb-filter-chips=\"gallery\"><button class=\"chip on\" type=\"button\" data-wb-filter-chip=\"\" data-wb-text-id=\"t0\">All</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Fashion Exhibitions\" data-wb-text-id=\"t1\">Fashion Exhibitions</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Classroom Activities\" data-wb-text-id=\"t2\">Classroom Activities</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Fashion Illustrations\" data-wb-text-id=\"t3\">Fashion Illustrations</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Garment Designs\" data-wb-text-id=\"t4\">Garment Designs</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Tailoring Projects\" data-wb-text-id=\"t5\">Tailoring Projects</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Student Collections\" data-wb-text-id=\"t6\">Student Collections</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Pattern Making\" data-wb-text-id=\"t7\">Pattern Making</button></div><div class=\"masonry\" data-wb-lightbox=\"\" data-wb-filter=\"gallery\"><figure data-lb=\"g1\" tabindex=\"0\" role=\"button\" aria-label=\"Open Collection sketches\" data-wb-filter-item=\"Fashion Illustrations\"><div class=\"media\" style=\"--r:3/4\"><img src=\"{{FASHION_ASSETS}}/images/gallery/collection-sketches.jpg\" alt=\"Collection sketches\" decoding=\"async\" data-wb-media-key=\"m0\"></div><figcaption data-wb-text-id=\"t8\">Collection sketches<small data-wb-text-id=\"t9\">Fashion Illustrations</small></figcaption></figure><figure data-lb=\"g2\" tabindex=\"0\" role=\"button\" aria-label=\"Open Design development\" data-wb-filter-item=\"Fashion Illustrations\"><div class=\"media\" style=\"--r:4/5\"><img src=\"{{FASHION_ASSETS}}/images/gallery/design-development.jpg\" alt=\"Design development\" decoding=\"async\" data-wb-media-key=\"m1\"></div><figcaption data-wb-text-id=\"t10\">Design development<small data-wb-text-id=\"t11\">Fashion Illustrations</small></figcaption></figure><figure data-lb=\"g3\" tabindex=\"0\" role=\"button\" aria-label=\"Open Red and gold saree\" data-wb-filter-item=\"Garment Designs\"><div class=\"media\" style=\"--r:2/3\"><img src=\"{{FASHION_ASSETS}}/images/gallery/red-and-gold-saree.jpg\" alt=\"Red and gold saree\" decoding=\"async\" data-wb-media-key=\"m2\"></div><figcaption data-wb-text-id=\"t12\">Red and gold saree<small data-wb-text-id=\"t13\">Garment Designs</small></figcaption></figure><figure data-lb=\"g4\" tabindex=\"0\" role=\"button\" aria-label=\"Open Draping on the form\" data-wb-filter-item=\"Tailoring Projects\"><div class=\"media\" style=\"--r:1/1\"><img src=\"{{FASHION_ASSETS}}/images/gallery/draping-on-the-form.jpg\" alt=\"Draping on the form\" decoding=\"async\" data-wb-media-key=\"m3\"></div><figcaption data-wb-text-id=\"t14\">Draping on the form<small data-wb-text-id=\"t15\">Tailoring Projects</small></figcaption></figure><figure data-lb=\"g5\" tabindex=\"0\" role=\"button\" aria-label=\"Open Fabric and colour story\" data-wb-filter-item=\"Student Collections\"><div class=\"media\" style=\"--r:3/4\"><img src=\"{{FASHION_ASSETS}}/images/gallery/fabric-and-colour-story.jpg\" alt=\"Fabric and colour story\" decoding=\"async\" data-wb-media-key=\"m4\"></div><figcaption data-wb-text-id=\"t16\">Fabric and colour story<small data-wb-text-id=\"t17\">Student Collections</small></figcaption></figure><figure data-lb=\"g6\" tabindex=\"0\" role=\"button\" aria-label=\"Open Pattern cutting\" data-wb-filter-item=\"Pattern Making\"><div class=\"media\" style=\"--r:4/5\"><img src=\"{{FASHION_ASSETS}}/images/gallery/pattern-cutting.jpg\" alt=\"Pattern cutting\" decoding=\"async\" data-wb-media-key=\"m5\"></div><figcaption data-wb-text-id=\"t18\">Pattern cutting<small data-wb-text-id=\"t19\">Pattern Making</small></figcaption></figure><figure data-lb=\"g7\" tabindex=\"0\" role=\"button\" aria-label=\"Open Machine practice\" data-wb-filter-item=\"Classroom Activities\"><div class=\"media\" style=\"--r:2/3\"><img src=\"{{FASHION_ASSETS}}/images/gallery/machine-practice.jpg\" alt=\"Machine practice\" decoding=\"async\" data-wb-media-key=\"m6\"></div><figcaption data-wb-text-id=\"t20\">Machine practice<small data-wb-text-id=\"t21\">Classroom Activities</small></figcaption></figure><figure data-lb=\"g8\" tabindex=\"0\" role=\"button\" aria-label=\"Open Mood board wall\" data-wb-filter-item=\"Student Collections\"><div class=\"media\" style=\"--r:1/1\"><img src=\"{{FASHION_ASSETS}}/images/gallery/mood-board-wall.jpg\" alt=\"Mood board wall\" decoding=\"async\" data-wb-media-key=\"m7\"></div><figcaption data-wb-text-id=\"t22\">Mood board wall<small data-wb-text-id=\"t23\">Student Collections</small></figcaption></figure><figure data-lb=\"g9\" tabindex=\"0\" role=\"button\" aria-label=\"Open Bridal showcase\" data-wb-filter-item=\"Fashion Exhibitions\"><div class=\"media\" style=\"--r:3/4\"><img src=\"{{FASHION_ASSETS}}/images/gallery/bridal-showcase.jpg\" alt=\"Bridal showcase\" decoding=\"async\" data-wb-media-key=\"m8\"></div><figcaption data-wb-text-id=\"t24\">Bridal showcase<small data-wb-text-id=\"t25\">Fashion Exhibitions</small></figcaption></figure><figure data-lb=\"g10\" tabindex=\"0\" role=\"button\" aria-label=\"Open Thread palette\" data-wb-filter-item=\"Classroom Activities\"><div class=\"media\" style=\"--r:4/5\"><img src=\"{{FASHION_ASSETS}}/images/gallery/thread-palette.jpg\" alt=\"Thread palette\" decoding=\"async\" data-wb-media-key=\"m9\"></div><figcaption data-wb-text-id=\"t26\">Thread palette<small data-wb-text-id=\"t27\">Classroom Activities</small></figcaption></figure><figure data-lb=\"g11\" tabindex=\"0\" role=\"button\" aria-label=\"Open Cutting class\" data-wb-filter-item=\"Classroom Activities\"><div class=\"media\" style=\"--r:2/3\"><img src=\"{{FASHION_ASSETS}}/images/gallery/cutting-class.jpg\" alt=\"Cutting class\" decoding=\"async\" data-wb-media-key=\"m10\"></div><figcaption data-wb-text-id=\"t28\">Cutting class<small data-wb-text-id=\"t29\">Classroom Activities</small></figcaption></figure><figure data-lb=\"g12\" tabindex=\"0\" role=\"button\" aria-label=\"Open Bridal lehenga\" data-wb-filter-item=\"Garment Designs\"><div class=\"media\" style=\"--r:1/1\"><img src=\"{{FASHION_ASSETS}}/images/gallery/bridal-lehenga.jpg\" alt=\"Bridal lehenga\" decoding=\"async\" data-wb-media-key=\"m11\"></div><figcaption data-wb-text-id=\"t30\">Bridal lehenga<small data-wb-text-id=\"t31\">Garment Designs</small></figcaption></figure><figure data-lb=\"g13\" tabindex=\"0\" role=\"button\" aria-label=\"Open Studio teamwork\" data-wb-filter-item=\"Fashion Exhibitions\"><div class=\"media\" style=\"--r:3/4\"><img src=\"{{FASHION_ASSETS}}/images/gallery/studio-teamwork.jpg\" alt=\"Studio teamwork\" decoding=\"async\" data-wb-media-key=\"m12\"></div><figcaption data-wb-text-id=\"t32\">Studio teamwork<small data-wb-text-id=\"t33\">Fashion Exhibitions</small></figcaption></figure><figure data-lb=\"g14\" tabindex=\"0\" role=\"button\" aria-label=\"Open Pattern drafting\" data-wb-filter-item=\"Pattern Making\"><div class=\"media\" style=\"--r:4/5\"><img src=\"{{FASHION_ASSETS}}/images/gallery/pattern-drafting.jpg\" alt=\"Pattern drafting\" decoding=\"async\" data-wb-media-key=\"m13\"></div><figcaption data-wb-text-id=\"t34\">Pattern drafting<small data-wb-text-id=\"t35\">Pattern Making</small></figcaption></figure></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bbbe09a5{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bbbe09a5[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bbbe09a5[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bbbe09a5 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bbbe09a5{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bbbe09a5 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bbbe09a5 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bbbe09a5 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bbbe09a5 .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bbbe09a5 .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bbbe09a5 *, .wb-site .wbi-9c94bbbe09a5 *::before, .wb-site .wbi-9c94bbbe09a5 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bbbe09a5 .masonry{columns:4 240px;column-gap:14px}\n.wb-site .wbi-9c94bbbe09a5 .masonry figure{break-inside:avoid;margin:0 0 14px;position:relative;cursor:zoom-in;background:var(--card)}\n.wb-site .wbi-9c94bbbe09a5 .masonry figure .media{aspect-ratio:var(--r,3/4)}\n.wb-site .wbi-9c94bbbe09a5 .masonry figcaption{padding:8px 10px 10px;font-size:14px}\n.wb-site .wbi-9c94bbbe09a5 .masonry figcaption small{display:block;color:var(--mut)}\n.wb-site .wbi-9c94bbbe09a5 .masonry figure:hover .media>*{transform:scale(1.03)}\n.wb-site .wbi-9c94bbbe09a5 .masonry .media>*{transition:transform .6s}\n.wb-site .wbi-9c94bbbe09a5 .chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}\n.wb-site .wbi-9c94bbbe09a5 .chip{min-height:40px;padding:0 16px;border:1px solid var(--line);background:transparent;color:var(--ink);font:15px Jost,sans-serif;cursor:pointer}\n.wb-site .wbi-9c94bbbe09a5 .chip.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}\n.wb-site .wbi-9c94bbbe09a5{color-scheme:light}\n.wb-site .wbi-9c94bbbe09a5 .chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}",
     "scope": "wbi-9c94bbbe09a5",
     "texts": [
      {
       "id": "t0",
       "label": "Button",
       "value": "All"
      },
      {
       "id": "t1",
       "label": "Button",
       "value": "Fashion Exhibitions"
      },
      {
       "id": "t2",
       "label": "Button",
       "value": "Classroom Activities"
      },
      {
       "id": "t3",
       "label": "Button",
       "value": "Fashion Illustrations"
      },
      {
       "id": "t4",
       "label": "Button",
       "value": "Garment Designs"
      },
      {
       "id": "t5",
       "label": "Button",
       "value": "Tailoring Projects"
      },
      {
       "id": "t6",
       "label": "Button",
       "value": "Student Collections"
      },
      {
       "id": "t7",
       "label": "Button",
       "value": "Pattern Making"
      },
      {
       "id": "t8",
       "label": "Caption",
       "value": "Collection sketches"
      },
      {
       "id": "t9",
       "label": "Small text",
       "value": "Fashion Illustrations"
      },
      {
       "id": "t10",
       "label": "Caption",
       "value": "Design development"
      },
      {
       "id": "t11",
       "label": "Small text",
       "value": "Fashion Illustrations"
      },
      {
       "id": "t12",
       "label": "Caption",
       "value": "Red and gold saree"
      },
      {
       "id": "t13",
       "label": "Small text",
       "value": "Garment Designs"
      },
      {
       "id": "t14",
       "label": "Caption",
       "value": "Draping on the form"
      },
      {
       "id": "t15",
       "label": "Small text",
       "value": "Tailoring Projects"
      },
      {
       "id": "t16",
       "label": "Caption",
       "value": "Fabric and colour story"
      },
      {
       "id": "t17",
       "label": "Small text",
       "value": "Student Collections"
      },
      {
       "id": "t18",
       "label": "Caption",
       "value": "Pattern cutting"
      },
      {
       "id": "t19",
       "label": "Small text",
       "value": "Pattern Making"
      },
      {
       "id": "t20",
       "label": "Caption",
       "value": "Machine practice"
      },
      {
       "id": "t21",
       "label": "Small text",
       "value": "Classroom Activities"
      },
      {
       "id": "t22",
       "label": "Caption",
       "value": "Mood board wall"
      },
      {
       "id": "t23",
       "label": "Small text",
       "value": "Student Collections"
      },
      {
       "id": "t24",
       "label": "Caption",
       "value": "Bridal showcase"
      },
      {
       "id": "t25",
       "label": "Small text",
       "value": "Fashion Exhibitions"
      },
      {
       "id": "t26",
       "label": "Caption",
       "value": "Thread palette"
      },
      {
       "id": "t27",
       "label": "Small text",
       "value": "Classroom Activities"
      },
      {
       "id": "t28",
       "label": "Caption",
       "value": "Cutting class"
      },
      {
       "id": "t29",
       "label": "Small text",
       "value": "Classroom Activities"
      },
      {
       "id": "t30",
       "label": "Caption",
       "value": "Bridal lehenga"
      },
      {
       "id": "t31",
       "label": "Small text",
       "value": "Garment Designs"
      },
      {
       "id": "t32",
       "label": "Caption",
       "value": "Studio teamwork"
      },
      {
       "id": "t33",
       "label": "Small text",
       "value": "Fashion Exhibitions"
      },
      {
       "id": "t34",
       "label": "Caption",
       "value": "Pattern drafting"
      },
      {
       "id": "t35",
       "label": "Small text",
       "value": "Pattern Making"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/collection-sketches.jpg",
       "alt": "Collection sketches"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/design-development.jpg",
       "alt": "Design development"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/red-and-gold-saree.jpg",
       "alt": "Red and gold saree"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/draping-on-the-form.jpg",
       "alt": "Draping on the form"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/fabric-and-colour-story.jpg",
       "alt": "Fabric and colour story"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/pattern-cutting.jpg",
       "alt": "Pattern cutting"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/machine-practice.jpg",
       "alt": "Machine practice"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/mood-board-wall.jpg",
       "alt": "Mood board wall"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/bridal-showcase.jpg",
       "alt": "Bridal showcase"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/thread-palette.jpg",
       "alt": "Thread palette"
      },
      {
       "key": "m10",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/cutting-class.jpg",
       "alt": "Cutting class"
      },
      {
       "key": "m11",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/bridal-lehenga.jpg",
       "alt": "Bridal lehenga"
      },
      {
       "key": "m12",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/studio-teamwork.jpg",
       "alt": "Studio teamwork"
      },
      {
       "key": "m13",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/pattern-drafting.jpg",
       "alt": "Pattern drafting"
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
     "title": "Student Portfolio",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"pagehead\"><h1 data-wb-text-id=\"t0\">Student Portfolio</h1><p data-wb-text-id=\"t1\">Fashion illustrations, garment designs, tailoring projects, collections and pattern work by Atelier students.</p></div></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb1313d3{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb1313d3[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb1313d3[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb1313d3 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb1313d3{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb1313d3 h1{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb1313d3 h1{font-size:clamp(40px,6.4cqw,84px)}\n.wb-site .wbi-9c94bb1313d3 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb1313d3 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb1313d3 *, .wb-site .wbi-9c94bb1313d3 *::before, .wb-site .wbi-9c94bb1313d3 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb1313d3 .pagehead{padding:clamp(36px,5cqw,72px) max(5cqw,16px) 24px;max-width:1340px;margin:0 auto}\n.wb-site .wbi-9c94bb1313d3 .pagehead p{color:var(--mut);font-size:18px}\n.wb-site .wbi-9c94bb1313d3{color-scheme:light}",
     "scope": "wbi-9c94bb1313d3",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Student Portfolio"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Fashion illustrations, garment designs, tailoring projects, collections and pattern work by Atelier students."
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
     "title": "Portfolio block 2",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\" style=\"padding-top:0\"><div class=\"wrap\"><div class=\"chips\" data-wb-filter-chips=\"gallery\"><button class=\"chip on\" type=\"button\" data-wb-filter-chip=\"\" data-wb-text-id=\"t0\">All</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Fashion Illustrations\" data-wb-text-id=\"t1\">Fashion Illustrations</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Garment Designs\" data-wb-text-id=\"t2\">Garment Designs</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Tailoring Projects\" data-wb-text-id=\"t3\">Tailoring Projects</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Student Collections\" data-wb-text-id=\"t4\">Student Collections</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Pattern Making\" data-wb-text-id=\"t5\">Pattern Making</button></div><div class=\"masonry\" data-wb-lightbox=\"\" data-wb-filter=\"gallery\"><figure data-lb=\"g1\" tabindex=\"0\" role=\"button\" aria-label=\"Open Collection sketches\" data-wb-filter-item=\"Fashion Illustrations\"><div class=\"media\" style=\"--r:3/4\"><img src=\"{{FASHION_ASSETS}}/images/gallery/collection-sketches.jpg\" alt=\"Collection sketches\" decoding=\"async\" data-wb-media-key=\"m0\"></div><figcaption data-wb-text-id=\"t6\">Collection sketches<small data-wb-text-id=\"t7\">Fashion Illustrations</small></figcaption></figure><figure data-lb=\"g2\" tabindex=\"0\" role=\"button\" aria-label=\"Open Design development\" data-wb-filter-item=\"Fashion Illustrations\"><div class=\"media\" style=\"--r:4/5\"><img src=\"{{FASHION_ASSETS}}/images/gallery/design-development.jpg\" alt=\"Design development\" decoding=\"async\" data-wb-media-key=\"m1\"></div><figcaption data-wb-text-id=\"t8\">Design development<small data-wb-text-id=\"t9\">Fashion Illustrations</small></figcaption></figure><figure data-lb=\"g3\" tabindex=\"0\" role=\"button\" aria-label=\"Open Red and gold saree\" data-wb-filter-item=\"Garment Designs\"><div class=\"media\" style=\"--r:2/3\"><img src=\"{{FASHION_ASSETS}}/images/gallery/red-and-gold-saree.jpg\" alt=\"Red and gold saree\" decoding=\"async\" data-wb-media-key=\"m2\"></div><figcaption data-wb-text-id=\"t10\">Red and gold saree<small data-wb-text-id=\"t11\">Garment Designs</small></figcaption></figure><figure data-lb=\"g4\" tabindex=\"0\" role=\"button\" aria-label=\"Open Draping on the form\" data-wb-filter-item=\"Tailoring Projects\"><div class=\"media\" style=\"--r:1/1\"><img src=\"{{FASHION_ASSETS}}/images/gallery/draping-on-the-form.jpg\" alt=\"Draping on the form\" decoding=\"async\" data-wb-media-key=\"m3\"></div><figcaption data-wb-text-id=\"t12\">Draping on the form<small data-wb-text-id=\"t13\">Tailoring Projects</small></figcaption></figure><figure data-lb=\"g5\" tabindex=\"0\" role=\"button\" aria-label=\"Open Fabric and colour story\" data-wb-filter-item=\"Student Collections\"><div class=\"media\" style=\"--r:3/4\"><img src=\"{{FASHION_ASSETS}}/images/gallery/fabric-and-colour-story.jpg\" alt=\"Fabric and colour story\" decoding=\"async\" data-wb-media-key=\"m4\"></div><figcaption data-wb-text-id=\"t14\">Fabric and colour story<small data-wb-text-id=\"t15\">Student Collections</small></figcaption></figure><figure data-lb=\"g6\" tabindex=\"0\" role=\"button\" aria-label=\"Open Pattern cutting\" data-wb-filter-item=\"Pattern Making\"><div class=\"media\" style=\"--r:4/5\"><img src=\"{{FASHION_ASSETS}}/images/gallery/pattern-cutting.jpg\" alt=\"Pattern cutting\" decoding=\"async\" data-wb-media-key=\"m5\"></div><figcaption data-wb-text-id=\"t16\">Pattern cutting<small data-wb-text-id=\"t17\">Pattern Making</small></figcaption></figure><figure data-lb=\"g8\" tabindex=\"0\" role=\"button\" aria-label=\"Open Mood board wall\" data-wb-filter-item=\"Student Collections\"><div class=\"media\" style=\"--r:2/3\"><img src=\"{{FASHION_ASSETS}}/images/gallery/mood-board-wall.jpg\" alt=\"Mood board wall\" decoding=\"async\" data-wb-media-key=\"m6\"></div><figcaption data-wb-text-id=\"t18\">Mood board wall<small data-wb-text-id=\"t19\">Student Collections</small></figcaption></figure><figure data-lb=\"g12\" tabindex=\"0\" role=\"button\" aria-label=\"Open Bridal lehenga\" data-wb-filter-item=\"Garment Designs\"><div class=\"media\" style=\"--r:1/1\"><img src=\"{{FASHION_ASSETS}}/images/gallery/bridal-lehenga.jpg\" alt=\"Bridal lehenga\" decoding=\"async\" data-wb-media-key=\"m7\"></div><figcaption data-wb-text-id=\"t20\">Bridal lehenga<small data-wb-text-id=\"t21\">Garment Designs</small></figcaption></figure><figure data-lb=\"g14\" tabindex=\"0\" role=\"button\" aria-label=\"Open Pattern drafting\" data-wb-filter-item=\"Pattern Making\"><div class=\"media\" style=\"--r:3/4\"><img src=\"{{FASHION_ASSETS}}/images/gallery/pattern-drafting.jpg\" alt=\"Pattern drafting\" decoding=\"async\" data-wb-media-key=\"m8\"></div><figcaption data-wb-text-id=\"t22\">Pattern drafting<small data-wb-text-id=\"t23\">Pattern Making</small></figcaption></figure></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb5184de{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb5184de[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb5184de[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb5184de *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb5184de{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb5184de .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bb5184de .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bb5184de :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bb5184de .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bb5184de .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb5184de *, .wb-site .wbi-9c94bb5184de *::before, .wb-site .wbi-9c94bb5184de *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb5184de .masonry{columns:4 240px;column-gap:14px}\n.wb-site .wbi-9c94bb5184de .masonry figure{break-inside:avoid;margin:0 0 14px;position:relative;cursor:zoom-in;background:var(--card)}\n.wb-site .wbi-9c94bb5184de .masonry figure .media{aspect-ratio:var(--r,3/4)}\n.wb-site .wbi-9c94bb5184de .masonry figcaption{padding:8px 10px 10px;font-size:14px}\n.wb-site .wbi-9c94bb5184de .masonry figcaption small{display:block;color:var(--mut)}\n.wb-site .wbi-9c94bb5184de .masonry figure:hover .media>*{transform:scale(1.03)}\n.wb-site .wbi-9c94bb5184de .masonry .media>*{transition:transform .6s}\n.wb-site .wbi-9c94bb5184de .chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}\n.wb-site .wbi-9c94bb5184de .chip{min-height:40px;padding:0 16px;border:1px solid var(--line);background:transparent;color:var(--ink);font:15px Jost,sans-serif;cursor:pointer}\n.wb-site .wbi-9c94bb5184de .chip.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}\n.wb-site .wbi-9c94bb5184de{color-scheme:light}\n.wb-site .wbi-9c94bb5184de .chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}",
     "scope": "wbi-9c94bb5184de",
     "texts": [
      {
       "id": "t0",
       "label": "Button",
       "value": "All"
      },
      {
       "id": "t1",
       "label": "Button",
       "value": "Fashion Illustrations"
      },
      {
       "id": "t2",
       "label": "Button",
       "value": "Garment Designs"
      },
      {
       "id": "t3",
       "label": "Button",
       "value": "Tailoring Projects"
      },
      {
       "id": "t4",
       "label": "Button",
       "value": "Student Collections"
      },
      {
       "id": "t5",
       "label": "Button",
       "value": "Pattern Making"
      },
      {
       "id": "t6",
       "label": "Caption",
       "value": "Collection sketches"
      },
      {
       "id": "t7",
       "label": "Small text",
       "value": "Fashion Illustrations"
      },
      {
       "id": "t8",
       "label": "Caption",
       "value": "Design development"
      },
      {
       "id": "t9",
       "label": "Small text",
       "value": "Fashion Illustrations"
      },
      {
       "id": "t10",
       "label": "Caption",
       "value": "Red and gold saree"
      },
      {
       "id": "t11",
       "label": "Small text",
       "value": "Garment Designs"
      },
      {
       "id": "t12",
       "label": "Caption",
       "value": "Draping on the form"
      },
      {
       "id": "t13",
       "label": "Small text",
       "value": "Tailoring Projects"
      },
      {
       "id": "t14",
       "label": "Caption",
       "value": "Fabric and colour story"
      },
      {
       "id": "t15",
       "label": "Small text",
       "value": "Student Collections"
      },
      {
       "id": "t16",
       "label": "Caption",
       "value": "Pattern cutting"
      },
      {
       "id": "t17",
       "label": "Small text",
       "value": "Pattern Making"
      },
      {
       "id": "t18",
       "label": "Caption",
       "value": "Mood board wall"
      },
      {
       "id": "t19",
       "label": "Small text",
       "value": "Student Collections"
      },
      {
       "id": "t20",
       "label": "Caption",
       "value": "Bridal lehenga"
      },
      {
       "id": "t21",
       "label": "Small text",
       "value": "Garment Designs"
      },
      {
       "id": "t22",
       "label": "Caption",
       "value": "Pattern drafting"
      },
      {
       "id": "t23",
       "label": "Small text",
       "value": "Pattern Making"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/collection-sketches.jpg",
       "alt": "Collection sketches"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/design-development.jpg",
       "alt": "Design development"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/red-and-gold-saree.jpg",
       "alt": "Red and gold saree"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/draping-on-the-form.jpg",
       "alt": "Draping on the form"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/fabric-and-colour-story.jpg",
       "alt": "Fabric and colour story"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/pattern-cutting.jpg",
       "alt": "Pattern cutting"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/mood-board-wall.jpg",
       "alt": "Mood board wall"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/bridal-lehenga.jpg",
       "alt": "Bridal lehenga"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/gallery/pattern-drafting.jpg",
       "alt": "Pattern drafting"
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
     "title": "Online Store",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"pagehead\"><h1 data-wb-text-id=\"t0\">Online Store</h1><p data-wb-text-id=\"t1\">Kits, tools, fabrics and study materials chosen by Atelier trainers — plus pieces made by our students.</p></div></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bbbcaaec{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bbbcaaec[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bbbcaaec[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bbbcaaec *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bbbcaaec{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bbbcaaec h1{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bbbcaaec h1{font-size:clamp(40px,6.4cqw,84px)}\n.wb-site .wbi-9c94bbbcaaec p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bbbcaaec :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bbbcaaec *, .wb-site .wbi-9c94bbbcaaec *::before, .wb-site .wbi-9c94bbbcaaec *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bbbcaaec .pagehead{padding:clamp(36px,5cqw,72px) max(5cqw,16px) 24px;max-width:1340px;margin:0 auto}\n.wb-site .wbi-9c94bbbcaaec .pagehead p{color:var(--mut);font-size:18px}\n.wb-site .wbi-9c94bbbcaaec{color-scheme:light}",
     "scope": "wbi-9c94bbbcaaec",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Online Store"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Kits, tools, fabrics and study materials chosen by Atelier trainers — plus pieces made by our students."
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
     "title": "Starter Tailoring Kit",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\" style=\"padding-top:0\"><div class=\"wrap\"><div class=\"tools\"><input type=\"search\" placeholder=\"Search products\" aria-label=\"Search products\" data-wb-products-search=\"\" data-wb-products-for=\"store\"><select aria-label=\"Sort\" data-wb-products-sort=\"\" data-wb-products-for=\"store\"><option value=\"f\" data-wb-text-id=\"t0\">Featured</option><option value=\"lo\" data-wb-text-id=\"t1\">Price: low to high</option><option value=\"hi\" data-wb-text-id=\"t2\">Price: high to low</option></select></div><div class=\"chips\" data-wb-filter-chips=\"gallery\" data-wb-products-chips=\"\" data-wb-products-for=\"store\"><button class=\"chip\" type=\"button\" data-wb-filter-chip=\"\" data-wb-text-id=\"t3\">All</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Tailoring and Sewing Kits\" data-wb-text-id=\"t4\">Tailoring and Sewing Kits</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Sewing Accessories\" data-wb-text-id=\"t5\">Sewing Accessories</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Fabrics and Materials\" data-wb-text-id=\"t6\">Fabrics and Materials</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Study Materials\" data-wb-text-id=\"t7\">Study Materials</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Pattern Guides\" data-wb-text-id=\"t8\">Pattern Guides</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Student-Created Products\" data-wb-text-id=\"t9\">Student-Created Products</button><button class=\"chip \" type=\"button\" data-wb-filter-chip=\"Workshop and Event Tickets\" data-wb-text-id=\"t10\">Workshop and Event Tickets</button></div><div class=\"pgrid\" data-wb-products=\"store\" data-wb-products-group=\"Online store\"><article class=\"prod\" data-wb-product-card=\"\"><a class=\"media\" href=\"/shop\" style=\"display:block\" data-wb-product-link=\"\" data-wb-product-image=\"\"><img src=\"{{FASHION_ASSETS}}/images/products/starter-kit.jpg\" alt=\"Starter Tailoring Kit\" decoding=\"async\" data-wb-media-key=\"m0\"></a><h3><a href=\"/shop\" style=\"text-decoration:none\" data-wb-product-link=\"\" data-wb-product-name=\"\" data-wb-text-id=\"t11\">Starter Tailoring Kit</a></h3><div class=\"muted\" style=\"font-size:14px\" data-wb-product-category=\"\" data-wb-text-id=\"t12\">Tailoring and Sewing Kits</div><div class=\"price\" data-wb-product-price=\"\" data-wb-text-id=\"t13\">₹1,450</div><button class=\"btn sm\" style=\"margin-top:8px\" type=\"button\" data-wb-product-add=\"\" data-wb-text-id=\"t14\">Add to cart</button></article><article class=\"prod\"><a class=\"media\" href=\"/shop\" style=\"display:block\"><img src=\"{{FASHION_ASSETS}}/images/products/shears.jpg\" alt=\"Tailor's Shears 10&quot;\" decoding=\"async\" data-wb-media-key=\"m1\"></a><h3><a href=\"/shop\" style=\"text-decoration:none\" data-wb-text-id=\"t15\">Tailor's Shears 10\"</a></h3><div class=\"muted\" style=\"font-size:14px\" data-wb-text-id=\"t16\">Sewing Accessories</div><div class=\"price\" data-wb-text-id=\"t17\">₹690</div><button class=\"btn sm\" style=\"margin-top:8px\" type=\"button\" data-wb-text-id=\"t18\">Add to cart</button></article><article class=\"prod\"><a class=\"media\" href=\"/shop\" style=\"display:block\"><img src=\"{{FASHION_ASSETS}}/images/products/thread-set.jpg\" alt=\"Polyester Thread Set (24 spools)\" decoding=\"async\" data-wb-media-key=\"m2\"></a><h3><a href=\"/shop\" style=\"text-decoration:none\" data-wb-text-id=\"t19\">Polyester Thread Set (24 spools)</a></h3><div class=\"muted\" style=\"font-size:14px\" data-wb-text-id=\"t20\">Sewing Accessories</div><div class=\"price\" data-wb-text-id=\"t21\">₹520</div><button class=\"btn sm\" style=\"margin-top:8px\" type=\"button\" data-wb-text-id=\"t22\">Add to cart</button></article><article class=\"prod\"><a class=\"media\" href=\"/shop\" style=\"display:block\"><img src=\"{{FASHION_ASSETS}}/images/products/cotton-pack.jpg\" alt=\"Practice Cotton Pack (5 m)\" decoding=\"async\" data-wb-media-key=\"m3\"></a><h3><a href=\"/shop\" style=\"text-decoration:none\" data-wb-text-id=\"t23\">Practice Cotton Pack (5 m)</a></h3><div class=\"muted\" style=\"font-size:14px\" data-wb-text-id=\"t24\">Fabrics and Materials</div><div class=\"price\" data-wb-text-id=\"t25\">₹480</div><button class=\"btn sm\" style=\"margin-top:8px\" type=\"button\" data-wb-text-id=\"t26\">Add to cart</button></article><article class=\"prod\"><a class=\"media\" href=\"/shop\" style=\"display:block\"><img src=\"{{FASHION_ASSETS}}/images/products/pattern-paper.jpg\" alt=\"Pattern Drafting Paper Roll\" decoding=\"async\" data-wb-media-key=\"m4\"></a><h3><a href=\"/shop\" style=\"text-decoration:none\" data-wb-text-id=\"t27\">Pattern Drafting Paper Roll</a></h3><div class=\"muted\" style=\"font-size:14px\" data-wb-text-id=\"t28\">Pattern Guides</div><div class=\"price\" data-wb-text-id=\"t29\">₹260</div><button class=\"btn sm\" style=\"margin-top:8px\" type=\"button\" data-wb-text-id=\"t30\">Add to cart</button></article><article class=\"prod\"><a class=\"media\" href=\"/shop\" style=\"display:block\"><img src=\"{{FASHION_ASSETS}}/images/products/blouse-guide.jpg\" alt=\"Blouse Pattern Guide\" decoding=\"async\" data-wb-media-key=\"m5\"></a><h3><a href=\"/shop\" style=\"text-decoration:none\" data-wb-text-id=\"t31\">Blouse Pattern Guide</a></h3><div class=\"muted\" style=\"font-size:14px\" data-wb-text-id=\"t32\">Study Materials</div><div class=\"price\" data-wb-text-id=\"t33\">₹350</div><button class=\"btn sm\" style=\"margin-top:8px\" type=\"button\" data-wb-text-id=\"t34\">Add to cart</button></article><article class=\"prod\"><a class=\"media\" href=\"/shop\" style=\"display:block\"><img src=\"{{FASHION_ASSETS}}/images/products/student-tote.jpg\" alt=\"Student-Made Tote Bag\" decoding=\"async\" data-wb-media-key=\"m6\"></a><h3><a href=\"/shop\" style=\"text-decoration:none\" data-wb-text-id=\"t35\">Student-Made Tote Bag</a></h3><div class=\"muted\" style=\"font-size:14px\" data-wb-text-id=\"t36\">Student-Created Products</div><div class=\"price\" data-wb-text-id=\"t37\">₹390</div><button class=\"btn sm\" style=\"margin-top:8px\" type=\"button\" data-wb-text-id=\"t38\">Add to cart</button></article><article class=\"prod\"><a class=\"media\" href=\"/shop\" style=\"display:block\"><img src=\"{{FASHION_ASSETS}}/images/products/dress-form.jpg\" alt=\"Adjustable Dress Form\" decoding=\"async\" data-wb-media-key=\"m7\"></a><h3><a href=\"/shop\" style=\"text-decoration:none\" data-wb-text-id=\"t39\">Adjustable Dress Form</a></h3><div class=\"muted\" style=\"font-size:14px\" data-wb-text-id=\"t40\">Tailoring and Sewing Kits</div><div class=\"price\" data-wb-text-id=\"t41\">₹5,900</div><button class=\"btn sm\" style=\"margin-top:8px\" type=\"button\" data-wb-text-id=\"t42\">Add to cart</button></article></div><p class=\"muted\" data-wb-products-empty=\"\" hidden=\"\" data-wb-text-id=\"t43\">No products match your search.</p>\n <p class=\"note\" style=\"margin-top:30px\"><a href=\"/account?panel=orders\" data-wb-text-id=\"t44\">Your orders</a> · <a href=\"/account?panel=wishlist\" data-wb-text-id=\"t45\">Wishlist</a> · <a href=\"/account?panel=orders\" data-wb-text-id=\"t46\">Track an order</a></p></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bbc4f6f0{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bbc4f6f0[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bbc4f6f0[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bbc4f6f0 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bbc4f6f0{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bbc4f6f0 h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bbc4f6f0 h3{font-size:26px}\n.wb-site .wbi-9c94bbc4f6f0 a{color:inherit}\n.wb-site .wbi-9c94bbc4f6f0 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bbc4f6f0 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bbc4f6f0 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bbc4f6f0 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bbc4f6f0 .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bbc4f6f0 .btn.sm{min-height:36px;padding:0 14px;font-size:14px}\n.wb-site .wbi-9c94bbc4f6f0 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bbc4f6f0 input, .wb-site .wbi-9c94bbc4f6f0 select{width:100%;font:16px Jost,sans-serif;padding:11px 12px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:0}\n.wb-site .wbi-9c94bbc4f6f0 .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bbc4f6f0 .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n.wb-site .wbi-9c94bbc4f6f0 .note{font-size:13px;color:var(--mut)}\n.wb-site .wbi-9c94bbc4f6f0 .muted{color:var(--mut)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bbc4f6f0 *, .wb-site .wbi-9c94bbc4f6f0 *::before, .wb-site .wbi-9c94bbc4f6f0 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bbc4f6f0 .chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}\n.wb-site .wbi-9c94bbc4f6f0 .chip{min-height:40px;padding:0 16px;border:1px solid var(--line);background:transparent;color:var(--ink);font:15px Jost,sans-serif;cursor:pointer}\n.wb-site .wbi-9c94bbc4f6f0 .pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:22px}\n.wb-site .wbi-9c94bbc4f6f0 .prod .media{aspect-ratio:1}\n.wb-site .wbi-9c94bbc4f6f0 .prod{position:relative}\n.wb-site .wbi-9c94bbc4f6f0 .prod h3{font-size:22px;margin:10px 0 2px}\n.wb-site .wbi-9c94bbc4f6f0 .price{font-weight:600}\n.wb-site .wbi-9c94bbc4f6f0 .tools{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px}\n.wb-site .wbi-9c94bbc4f6f0 .tools input, .wb-site .wbi-9c94bbc4f6f0 .tools select{width:auto;min-width:160px;flex:1}\n.wb-site .wbi-9c94bbc4f6f0{color-scheme:light}\n.wb-site .wbi-9c94bbc4f6f0 .chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}",
     "scope": "wbi-9c94bbc4f6f0",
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
       "value": "Tailoring and Sewing Kits"
      },
      {
       "id": "t5",
       "label": "Button",
       "value": "Sewing Accessories"
      },
      {
       "id": "t6",
       "label": "Button",
       "value": "Fabrics and Materials"
      },
      {
       "id": "t7",
       "label": "Button",
       "value": "Study Materials"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Pattern Guides"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Student-Created Products"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Workshop and Event Tickets"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "Starter Tailoring Kit"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Tailoring and Sewing Kits"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "₹1,450"
      },
      {
       "id": "t14",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t15",
       "label": "Link",
       "value": "Tailor's Shears 10\""
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "Sewing Accessories"
      },
      {
       "id": "t17",
       "label": "Text",
       "value": "₹690"
      },
      {
       "id": "t18",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t19",
       "label": "Link",
       "value": "Polyester Thread Set (24 spools)"
      },
      {
       "id": "t20",
       "label": "Text",
       "value": "Sewing Accessories"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "₹520"
      },
      {
       "id": "t22",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t23",
       "label": "Link",
       "value": "Practice Cotton Pack (5 m)"
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "Fabrics and Materials"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "₹480"
      },
      {
       "id": "t26",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t27",
       "label": "Link",
       "value": "Pattern Drafting Paper Roll"
      },
      {
       "id": "t28",
       "label": "Text",
       "value": "Pattern Guides"
      },
      {
       "id": "t29",
       "label": "Text",
       "value": "₹260"
      },
      {
       "id": "t30",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t31",
       "label": "Link",
       "value": "Blouse Pattern Guide"
      },
      {
       "id": "t32",
       "label": "Text",
       "value": "Study Materials"
      },
      {
       "id": "t33",
       "label": "Text",
       "value": "₹350"
      },
      {
       "id": "t34",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t35",
       "label": "Link",
       "value": "Student-Made Tote Bag"
      },
      {
       "id": "t36",
       "label": "Text",
       "value": "Student-Created Products"
      },
      {
       "id": "t37",
       "label": "Text",
       "value": "₹390"
      },
      {
       "id": "t38",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t39",
       "label": "Link",
       "value": "Adjustable Dress Form"
      },
      {
       "id": "t40",
       "label": "Text",
       "value": "Tailoring and Sewing Kits"
      },
      {
       "id": "t41",
       "label": "Text",
       "value": "₹5,900"
      },
      {
       "id": "t42",
       "label": "Button",
       "value": "Add to cart"
      },
      {
       "id": "t43",
       "label": "Paragraph",
       "value": "No products match your search."
      },
      {
       "id": "t44",
       "label": "Link",
       "value": "Your orders"
      },
      {
       "id": "t45",
       "label": "Link",
       "value": "Wishlist"
      },
      {
       "id": "t46",
       "label": "Link",
       "value": "Track an order"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/products/starter-kit.jpg",
       "alt": "Starter Tailoring Kit"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/products/shears.jpg",
       "alt": "Tailor's Shears 10\""
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/products/thread-set.jpg",
       "alt": "Polyester Thread Set (24 spools)"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/products/cotton-pack.jpg",
       "alt": "Practice Cotton Pack (5 m)"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/products/pattern-paper.jpg",
       "alt": "Pattern Drafting Paper Roll"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/products/blouse-guide.jpg",
       "alt": "Blouse Pattern Guide"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/products/student-tote.jpg",
       "alt": "Student-Made Tote Bag"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/products/dress-form.jpg",
       "alt": "Adjustable Dress Form"
      }
     ]
    }
   }
  ],
  "visit": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Book a campus visit",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"pagehead\"><h1 data-wb-text-id=\"t0\">Book a campus visit</h1><p data-wb-text-id=\"t1\">See the studio, meet the trainers and ask your questions. Visits take about 30 minutes.</p></div></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bbffe308{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bbffe308[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bbffe308[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bbffe308 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bbffe308{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bbffe308 h1{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bbffe308 h1{font-size:clamp(40px,6.4cqw,84px)}\n.wb-site .wbi-9c94bbffe308 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bbffe308 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bbffe308 *, .wb-site .wbi-9c94bbffe308 *::before, .wb-site .wbi-9c94bbffe308 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bbffe308 .pagehead{padding:clamp(36px,5cqw,72px) max(5cqw,16px) 24px;max-width:1340px;margin:0 auto}\n.wb-site .wbi-9c94bbffe308 .pagehead p{color:var(--mut);font-size:18px}\n.wb-site .wbi-9c94bbffe308{color-scheme:light}",
     "scope": "wbi-9c94bbffe308",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Book a campus visit"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "See the studio, meet the trainers and ask your questions. Visits take about 30 minutes."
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
     "title": "Visit block 2",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\" style=\"padding-top:0\"><div class=\"wrap\"><form class=\"form\" data-form=\"visit\" novalidate=\"\" data-wb-imported-form=\"\" data-wb-form-index=\"0\"><label data-wb-text-id=\"t0\">Preferred date<input type=\"date\" name=\"date\" required=\"\" min=\"2026-12-10\"></label><label data-wb-text-id=\"t1\">Time slot (Monday to Saturday)<select name=\"slot\" required=\"\"><option data-wb-text-id=\"t2\">10:00 am</option><option data-wb-text-id=\"t3\">11:30 am</option><option data-wb-text-id=\"t4\">2:00 pm</option><option data-wb-text-id=\"t5\">4:00 pm</option></select></label><div class=\"two\" style=\"margin-top:16px\"><label data-wb-text-id=\"t6\">Full name<input name=\"name\" required=\"\" autocomplete=\"name\"></label><label data-wb-text-id=\"t7\">Phone<input name=\"phone\" type=\"tel\" required=\"\" autocomplete=\"tel\"></label></div><label data-wb-text-id=\"t8\">Email<input name=\"email\" type=\"email\" required=\"\" autocomplete=\"email\"></label><button class=\"btn\" type=\"submit\" data-wb-text-id=\"t9\">Request visit</button><input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb7c1324{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb7c1324[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb7c1324[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb7c1324 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb7c1324{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb7c1324 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bb7c1324 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bb7c1324 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bb7c1324 .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bb7c1324 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bb7c1324 input, .wb-site .wbi-9c94bb7c1324 select{width:100%;font:16px Jost,sans-serif;padding:11px 12px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:0}\n.wb-site .wbi-9c94bb7c1324 label{display:block;font-size:14px;color:var(--mut);margin-bottom:14px}\n.wb-site .wbi-9c94bb7c1324 label>input, .wb-site .wbi-9c94bb7c1324 label>select{margin-top:5px;color:var(--ink)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb7c1324 *, .wb-site .wbi-9c94bb7c1324 *::before, .wb-site .wbi-9c94bb7c1324 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb7c1324 .form{max-width:640px}\n.wb-site .wbi-9c94bb7c1324 .form .two{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}\n@container wb-site (max-width:560px){.wb-site .wbi-9c94bb7c1324 .form .two{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bb7c1324{color-scheme:light}",
     "scope": "wbi-9c94bb7c1324",
     "texts": [
      {
       "id": "t0",
       "label": "Label",
       "value": "Preferred date"
      },
      {
       "id": "t1",
       "label": "Label",
       "value": "Time slot (Monday to Saturday)"
      },
      {
       "id": "t2",
       "label": "Option",
       "value": "10:00 am"
      },
      {
       "id": "t3",
       "label": "Option",
       "value": "11:30 am"
      },
      {
       "id": "t4",
       "label": "Option",
       "value": "2:00 pm"
      },
      {
       "id": "t5",
       "label": "Option",
       "value": "4:00 pm"
      },
      {
       "id": "t6",
       "label": "Label",
       "value": "Full name"
      },
      {
       "id": "t7",
       "label": "Label",
       "value": "Phone"
      },
      {
       "id": "t8",
       "label": "Label",
       "value": "Email"
      },
      {
       "id": "t9",
       "label": "Button",
       "value": "Request visit"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "workshop": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Saree Draping Styles",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"pagehead\" data-wb-workshop-page=\"\"><div class=\"crumb\"><a href=\"/workshops\" data-wb-text-id=\"t0\">Workshops</a> / <span data-wb-workshop-name=\"\" data-wb-text-id=\"t1\">Saree Draping Styles</span></div><h1 data-wb-workshop-name=\"\" data-wb-text-id=\"t2\">Saree Draping Styles</h1></div></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb3be61d{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb3be61d[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb3be61d[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb3be61d *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb3be61d{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb3be61d h1{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb3be61d h1{font-size:clamp(40px,6.4cqw,84px)}\n.wb-site .wbi-9c94bb3be61d a{color:inherit}\n.wb-site .wbi-9c94bb3be61d :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb3be61d *, .wb-site .wbi-9c94bb3be61d *::before, .wb-site .wbi-9c94bb3be61d *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb3be61d .pagehead{padding:clamp(36px,5cqw,72px) max(5cqw,16px) 24px;max-width:1340px;margin:0 auto}\n.wb-site .wbi-9c94bb3be61d .crumb{font-size:14px;color:var(--mut);margin-bottom:10px}\n.wb-site .wbi-9c94bb3be61d .crumb a{text-decoration:none}\n.wb-site .wbi-9c94bb3be61d{color-scheme:light}",
     "scope": "wbi-9c94bb3be61d",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Workshops"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "Saree Draping Styles"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Saree Draping Styles"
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
     "title": "Register",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\" style=\"padding-top:0\" data-wb-workshop-page=\"\"><div class=\"wrap detail\"><div class=\"prose\"><div class=\"media\" style=\"aspect-ratio:16/9;margin-bottom:24px\"><img src=\"{{FASHION_ASSETS}}/images/workshops/saree-draping.jpg\" alt=\"Saree Draping Styles\" decoding=\"async\" data-wb-workshop-image=\"\" data-wb-media-key=\"m0\"></div><p data-wb-workshop-desc=\"\" data-wb-text-id=\"t0\">Learn eight draping styles, from classic regional styles to contemporary pre-pleated drapes.</p><h2 data-wb-text-id=\"t1\">Register</h2>\n  <form class=\"form\" data-wb-booking=\"\" data-wb-booking-group=\"Workshops\" data-wb-booking-pick=\"saree-draping-styles\" data-wb-booking-single=\"\">\n   <label data-wb-text-id=\"t2\">Workshop<select data-wb-booking-product=\"\"><option data-wb-text-id=\"t3\">Saree Draping Styles</option></select></label>\n   <div class=\"two\">\n    <label data-wb-text-id=\"t4\">Full name<input data-wb-booking-note=\"Participant\" required=\"\" autocomplete=\"name\"></label>\n    <label data-wb-text-id=\"t5\">Phone<input type=\"tel\" data-wb-booking-note=\"Phone\" required=\"\" autocomplete=\"tel\"></label>\n   </div>\n   <label data-wb-text-id=\"t6\">Seats<select data-wb-booking-qty=\"\"><option data-wb-text-id=\"t7\">1</option><option data-wb-text-id=\"t8\">2</option><option data-wb-text-id=\"t9\">3</option><option data-wb-text-id=\"t10\">4</option></select></label>\n   <p class=\"total\" data-wb-text-id=\"t11\">Total <b data-wb-booking-total=\"\" data-wb-text-id=\"t12\">₹0</b></p>\n   <button class=\"btn\" type=\"submit\" data-wb-text-id=\"t13\">Add to cart &amp; pay</button>\n  </form><div style=\"margin-top:20px\"></div></div>\n <aside class=\"side\"><h3 data-wb-text-id=\"t14\">Details</h3><dl><dt data-wb-text-id=\"t15\">Date</dt><dd data-wb-workshop-date=\"\" data-wb-text-id=\"t16\">9 Jan 2027</dd><dt data-wb-text-id=\"t17\">Time</dt><dd data-wb-workshop-time=\"\" data-wb-text-id=\"t18\">10:00 am</dd><dt data-wb-text-id=\"t19\">Duration</dt><dd data-wb-workshop-duration=\"\" data-wb-text-id=\"t20\">3 hours</dd><dt data-wb-text-id=\"t21\">Instructor</dt><dd data-wb-workshop-instructor=\"\" data-wb-text-id=\"t22\">Atelier faculty</dd><dt data-wb-text-id=\"t23\">Seats</dt><dd data-wb-workshop-seats=\"\" data-wb-text-id=\"t24\">20 seats</dd><dt data-wb-text-id=\"t25\">Fee</dt><dd data-wb-workshop-fee=\"\" data-wb-text-id=\"t26\">₹600</dd></dl></aside></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb530f2e{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb530f2e[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb530f2e[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb530f2e *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb530f2e{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb530f2e h2, .wb-site .wbi-9c94bb530f2e h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb530f2e h2{font-size:clamp(32px,4cqw,50px)}\n.wb-site .wbi-9c94bb530f2e h3{font-size:26px}\n.wb-site .wbi-9c94bb530f2e p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb530f2e .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bb530f2e .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bb530f2e .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bb530f2e .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bb530f2e :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bb530f2e input, .wb-site .wbi-9c94bb530f2e select{width:100%;font:16px Jost,sans-serif;padding:11px 12px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:0}\n.wb-site .wbi-9c94bb530f2e label{display:block;font-size:14px;color:var(--mut);margin-bottom:14px}\n.wb-site .wbi-9c94bb530f2e label>input, .wb-site .wbi-9c94bb530f2e label>select{margin-top:5px;color:var(--ink)}\n.wb-site .wbi-9c94bb530f2e .media{position:relative;overflow:hidden;background:var(--beige)}\n.wb-site .wbi-9c94bb530f2e .media img{width:100%;height:100%;object-fit:cover;display:block;background:var(--beige)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb530f2e *, .wb-site .wbi-9c94bb530f2e *::before, .wb-site .wbi-9c94bb530f2e *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb530f2e .detail{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:clamp(24px,4cqw,60px);align-items:start}\n@container wb-site (max-width:900px){.wb-site .wbi-9c94bb530f2e .detail{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bb530f2e .side{position:sticky;top:90px;background:var(--card);border:1px solid var(--line);padding:22px}\n.wb-site .wbi-9c94bb530f2e .side dl{display:grid;grid-template-columns:auto 1fr;gap:8px 16px;margin:0 0 18px;font-size:15px}\n.wb-site .wbi-9c94bb530f2e .side dt{color:var(--mut)}\n.wb-site .wbi-9c94bb530f2e .prose h2{font-size:34px;margin-top:1.2em}\n.wb-site .wbi-9c94bb530f2e .form{max-width:640px}\n.wb-site .wbi-9c94bb530f2e .form .two{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}\n@container wb-site (max-width:560px){.wb-site .wbi-9c94bb530f2e .form .two{grid-template-columns:1fr}}\n.wb-site .wbi-9c94bb530f2e{color-scheme:light}\n.wb-site .wbi-9c94bb530f2e .form .total{display:flex;justify-content:space-between;align-items:baseline;margin:4px 0;font-size:15px}\n.wb-site .wbi-9c94bb530f2e .form .total b{font:600 26px \"Cormorant Garamond\",serif}",
     "scope": "wbi-9c94bb530f2e",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Learn eight draping styles, from classic regional styles to contemporary pre-pleated drapes."
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Register"
      },
      {
       "id": "t2",
       "label": "Label",
       "value": "Workshop"
      },
      {
       "id": "t3",
       "label": "Option",
       "value": "Saree Draping Styles"
      },
      {
       "id": "t4",
       "label": "Label",
       "value": "Full name"
      },
      {
       "id": "t5",
       "label": "Label",
       "value": "Phone"
      },
      {
       "id": "t6",
       "label": "Label",
       "value": "Seats"
      },
      {
       "id": "t7",
       "label": "Option",
       "value": "1"
      },
      {
       "id": "t8",
       "label": "Option",
       "value": "2"
      },
      {
       "id": "t9",
       "label": "Option",
       "value": "3"
      },
      {
       "id": "t10",
       "label": "Option",
       "value": "4"
      },
      {
       "id": "t11",
       "label": "Paragraph",
       "value": "Total"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "₹0"
      },
      {
       "id": "t13",
       "label": "Button",
       "value": "Add to cart & pay"
      },
      {
       "id": "t14",
       "label": "Subheading",
       "value": "Details"
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Date"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "9 Jan 2027"
      },
      {
       "id": "t17",
       "label": "Text",
       "value": "Time"
      },
      {
       "id": "t18",
       "label": "Text",
       "value": "10:00 am"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "Duration"
      },
      {
       "id": "t20",
       "label": "Text",
       "value": "3 hours"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Instructor"
      },
      {
       "id": "t22",
       "label": "Text",
       "value": "Atelier faculty"
      },
      {
       "id": "t23",
       "label": "Text",
       "value": "Seats"
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "20 seats"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "Fee"
      },
      {
       "id": "t26",
       "label": "Text",
       "value": "₹600"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{FASHION_ASSETS}}/images/workshops/saree-draping.jpg",
       "alt": "Saree Draping Styles"
      }
     ]
    }
   }
  ],
  "workshops": [
   {
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Workshops & Events",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"pagehead\"><h1 data-wb-text-id=\"t0\">Workshops &amp; Events</h1><p data-wb-text-id=\"t1\">Short, practical sessions with limited seats. Register and pay online.</p></div></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb19c112{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb19c112[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb19c112[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb19c112 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb19c112{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb19c112 h1{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb19c112 h1{font-size:clamp(40px,6.4cqw,84px)}\n.wb-site .wbi-9c94bb19c112 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb19c112 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb19c112 *, .wb-site .wbi-9c94bb19c112 *::before, .wb-site .wbi-9c94bb19c112 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb19c112 .pagehead{padding:clamp(36px,5cqw,72px) max(5cqw,16px) 24px;max-width:1340px;margin:0 auto}\n.wb-site .wbi-9c94bb19c112 .pagehead p{color:var(--mut);font-size:18px}\n.wb-site .wbi-9c94bb19c112{color-scheme:light}",
     "scope": "wbi-9c94bb19c112",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Workshops & Events"
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Short, practical sessions with limited seats. Register and pay online."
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
     "title": "Saree Draping Styles",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"band\" style=\"padding-top:0\"><div class=\"wrap\"><div data-wb-workshops=\"\"><div class=\"ev\" data-wb-workshop-card=\"\"><div class=\"d\"><span data-wb-workshop-day=\"\" data-wb-text-id=\"t0\">9</span><small data-wb-workshop-month=\"\" data-wb-text-id=\"t1\">Jan 2027</small></div><div><h3 style=\"margin:0\" data-wb-workshop-name=\"\" data-wb-text-id=\"t2\">Saree Draping Styles</h3><span class=\"muted\" data-wb-workshop-meta=\"\" data-wb-text-id=\"t3\">10:00 am · 3 hours · ₹600</span></div><a class=\"btn sm\" href=\"/workshop-saree-draping\" data-wb-workshop-link=\"\" data-wb-text-id=\"t4\">Details &amp; register</a></div><div class=\"ev\" data-wb-workshop-card=\"\"><div class=\"d\"><span data-wb-workshop-day=\"\" data-wb-text-id=\"t5\">23</span><small data-wb-workshop-month=\"\" data-wb-text-id=\"t6\">Jan 2027</small></div><div><h3 style=\"margin:0\" data-wb-workshop-name=\"\" data-wb-text-id=\"t7\">Designer Blouse Masterclass</h3><span class=\"muted\" data-wb-workshop-meta=\"\" data-wb-text-id=\"t8\">10:00 am · 1 day · ₹1,500</span></div><a class=\"btn sm\" href=\"/workshop-blouse-masterclass\" data-wb-workshop-link=\"\" data-wb-text-id=\"t9\">Details &amp; register</a></div><div class=\"ev\" data-wb-workshop-card=\"\"><div class=\"d\"><span data-wb-workshop-day=\"\" data-wb-text-id=\"t10\">13</span><small data-wb-workshop-month=\"\" data-wb-text-id=\"t11\">Feb 2027</small></div><div><h3 style=\"margin:0\" data-wb-workshop-name=\"\" data-wb-text-id=\"t12\">Upcycling Old Garments</h3><span class=\"muted\" data-wb-workshop-meta=\"\" data-wb-text-id=\"t13\">2:00 pm · 3 hours · ₹500</span></div><a class=\"btn sm\" href=\"/workshop-upcycling\" data-wb-workshop-link=\"\" data-wb-text-id=\"t14\">Details &amp; register</a></div><p class=\"muted\" data-wb-workshops-empty=\"\" hidden=\"\" data-wb-text-id=\"t15\">New workshops are announced here soon. Follow us on Instagram for dates.</p></div></div></section></main>",
     "css": "@import url(\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap\");\n.wb-site .wbi-9c94bb75a957{color-scheme:light dark;--bg:light-dark(#f8f4ed,#161412);--ink:light-dark(#1d1b19,#efe9df);--mut:light-dark(#6b645b,#a9a196);--beige:light-dark(#ece2d3,#25211d);--grey:light-dark(#dedad3,#2c2925);--gold:light-dark(#9c7a45,#c9a36b);--card:light-dark(#fffdf9,#1e1b18);--line:light-dark(#d9d1c4,#3a352f);--ok:light-dark(#2f6b4a,#7cc39a);--bad:light-dark(#9a2f2f,#e38b8b)}\n.wb-site .wbi-9c94bb75a957[data-theme=light]{color-scheme:light}\n.wb-site .wbi-9c94bb75a957[data-theme=dark]{color-scheme:dark}\n.wb-site .wbi-9c94bb75a957 *{box-sizing:border-box;min-width:0}\n.wb-site .wbi-9c94bb75a957{background:var(--bg);color:var(--ink);font:16px/1.6 Jost,system-ui,sans-serif}\n.wb-site .wbi-9c94bb75a957 h3{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:500;line-height:1.05;text-wrap:balance;margin:0 0 .4em}\n.wb-site .wbi-9c94bb75a957 h3{font-size:26px}\n.wb-site .wbi-9c94bb75a957 a{color:inherit}\n.wb-site .wbi-9c94bb75a957 p{margin:0 0 1em;max-width:68ch}\n.wb-site .wbi-9c94bb75a957 .band{padding:clamp(40px,6cqw,96px) max(5cqw,16px)}\n.wb-site .wbi-9c94bb75a957 .wrap{max-width:1240px;margin:0 auto}\n.wb-site .wbi-9c94bb75a957 .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 15px Jost,sans-serif;text-decoration:none;cursor:pointer;border-radius:0;transition:.2s}\n.wb-site .wbi-9c94bb75a957 .btn:hover{background:var(--gold);border-color:var(--gold);color:#fff}\n.wb-site .wbi-9c94bb75a957 .btn.sm{min-height:36px;padding:0 14px;font-size:14px}\n.wb-site .wbi-9c94bb75a957 :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n.wb-site .wbi-9c94bb75a957 .muted{color:var(--mut)}\n@media (prefers-reduced-motion:reduce){.wb-site .wbi-9c94bb75a957 *, .wb-site .wbi-9c94bb75a957 *::before, .wb-site .wbi-9c94bb75a957 *::after{animation:none!important;transition:none!important}}\n.wb-site .wbi-9c94bb75a957 .ev{display:grid;grid-template-columns:110px 1fr auto;gap:20px;align-items:center;padding:20px 0;border-top:1px solid var(--line)}\n.wb-site .wbi-9c94bb75a957 .ev .d{font:500 42px/1 \"Cormorant Garamond\",serif}\n.wb-site .wbi-9c94bb75a957 .ev .d small{display:block;font:14px Jost,sans-serif;color:var(--mut)}\n@container wb-site (max-width:640px){.wb-site .wbi-9c94bb75a957 .ev{grid-template-columns:80px 1fr}\n.wb-site .wbi-9c94bb75a957 .ev .btn{grid-column:2}}\n.wb-site .wbi-9c94bb75a957{color-scheme:light}",
     "scope": "wbi-9c94bb75a957",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "9"
      },
      {
       "id": "t1",
       "label": "Small text",
       "value": "Jan 2027"
      },
      {
       "id": "t2",
       "label": "Subheading",
       "value": "Saree Draping Styles"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "10:00 am · 3 hours · ₹600"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Details & register"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "23"
      },
      {
       "id": "t6",
       "label": "Small text",
       "value": "Jan 2027"
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Designer Blouse Masterclass"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "10:00 am · 1 day · ₹1,500"
      },
      {
       "id": "t9",
       "label": "Link",
       "value": "Details & register"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "13"
      },
      {
       "id": "t11",
       "label": "Small text",
       "value": "Feb 2027"
      },
      {
       "id": "t12",
       "label": "Subheading",
       "value": "Upcycling Old Garments"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "2:00 pm · 3 hours · ₹500"
      },
      {
       "id": "t14",
       "label": "Link",
       "value": "Details & register"
      },
      {
       "id": "t15",
       "label": "Paragraph",
       "value": "New workshops are announced here soon. Follow us on Instagram for dates."
      }
     ],
     "mediaSlots": []
    }
   }
  ]
 }
};

export const FASHION_DESIGN = JSON.parse(JSON.stringify(DESIGN).replaceAll("{{FASHION_ASSETS}}", ASSETS)) as { header: TemplateHeader; footer: TemplateFooter; blocks: Blocks };
