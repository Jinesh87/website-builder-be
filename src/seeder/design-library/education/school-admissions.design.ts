/**
 * School Admissions design blocks, made by the website builder's HTML import. Generated data: change it in the editor and re-export rather than by hand.
 * Forms: site-export imported-forms-runtime.js; fee forms are filled from the live shop (site-kit/shop-booking-script).
 */
import { env } from "../../../config/env.js";
import type { TemplateFooter, TemplateHeader, TemplateSection } from "../../../modules/websites/types/template.types.js";

const ASSETS = `${env.FRONTEND_URL}/template-assets/school-admissions`;

type Blocks = Record<string, TemplateSection[]>;

/** Imported design blocks; {{SCHOOL_ASSETS}} marks where each picture lives. */
const DESIGN = {
 "header": {
  "design": "logo-left",
  "siteName": "Your School Name",
  "logo": {
   "url": "{{SCHOOL_ASSETS}}/images/logo.svg",
   "alt": "Your School Name logo"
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
    "label": "Vision & Mission",
    "href": "/vision-mission"
   },
   {
    "label": "Principal’s Message",
    "href": "/principal-message"
   },
   {
    "label": "School Management",
    "href": "/school-management"
   },
   {
    "label": "Faculty",
    "href": "/faculty"
   },
   {
    "label": "Academics",
    "href": "/academic-programmes"
   },
   {
    "label": "Kindergarten",
    "href": "/programme-kindergarten"
   },
   {
    "label": "Primary School",
    "href": "/programme-primary"
   },
   {
    "label": "Middle School",
    "href": "/programme-middle"
   },
   {
    "label": "Secondary School",
    "href": "/programme-secondary"
   },
   {
    "label": "Senior Secondary",
    "href": "/programme-senior"
   },
   {
    "label": "Downloads & Circulars",
    "href": "/downloads"
   },
   {
    "label": "Admissions",
    "href": "/admission-procedure"
   },
   {
    "label": "Admission Eligibility",
    "href": "/admission-eligibility"
   },
   {
    "label": "Fee Structure",
    "href": "/fee-structure"
   },
   {
    "label": "Online Application",
    "href": "/apply-online"
   },
   {
    "label": "Admission Enquiry",
    "href": "/admission-enquiry"
   },
   {
    "label": "Book a Campus Visit",
    "href": "/book-campus-visit"
   },
   {
    "label": "Track Application",
    "href": "/track-application"
   },
   {
    "label": "Parent Portal",
    "href": "/parent-portal"
   },
   {
    "label": "Pay School Fees",
    "href": "/pay-fees"
   },
   {
    "label": "Infrastructure",
    "href": "/infrastructure"
   },
   {
    "label": "School Transportation",
    "href": "/transport"
   },
   {
    "label": "Student Life",
    "href": "/sports-activities"
   },
   {
    "label": "Achievements",
    "href": "/achievements"
   },
   {
    "label": "News & Events",
    "href": "/news-events"
   },
   {
    "label": "Gallery",
    "href": "/gallery"
   },
   {
    "label": "Mandatory Disclosure",
    "href": "/mandatory-disclosure"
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
   "html": "<header class=\"site-top\"><div class=\"topbar\" data-wb-school-site=\"\">\n      <div class=\"wrap\">\n        <span class=\"aff\" data-wb-text-id=\"t0\">Affiliated to CBSE, New Delhi · Affiliation No. 9300XXX (sample)</span>\n        <span style=\"display: flex; gap: 16px; flex-wrap: wrap\">\n          <a href=\"tel:+914840000000\" data-wb-text-id=\"t1\">\n            <svg class=\"ico\" width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n              <path d=\"M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z\"></path>\n            </svg>\n            +91 484 000 0000\n          </a>\n          <a href=\"mailto:admissions@example.com\" data-wb-text-id=\"t2\">\n            <svg class=\"ico\" width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n              <rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"></rect>\n              <path d=\"M3 7l9 6 9-6\"></path>\n            </svg>\n            admissions@example.com\n          </a>\n        </span>\n        <span class=\"soc\">\n          <a href=\"https://www.facebook.com/\" aria-label=\"Facebook\" target=\"_blank\" rel=\"noopener noreferrer\">\n            <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n              <path d=\"M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z\"></path>\n            </svg>\n          </a>\n          <a href=\"https://www.instagram.com/\" aria-label=\"Instagram\" target=\"_blank\" rel=\"noopener noreferrer\">\n            <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n              <rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"5\"></rect>\n              <circle cx=\"12\" cy=\"12\" r=\"3.5\"></circle>\n              <circle cx=\"17\" cy=\"7\" r=\".8\"></circle>\n            </svg>\n          </a>\n          <a href=\"https://www.youtube.com/\" aria-label=\"YouTube\" target=\"_blank\" rel=\"noopener noreferrer\">\n            <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n              <rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"4\"></rect>\n              <path d=\"M10 9.5v5l4.5-2.5z\"></path>\n            </svg>\n          </a>\n          <a href=\"https://www.linkedin.com/\" aria-label=\"LinkedIn\" target=\"_blank\" rel=\"noopener noreferrer\">\n            <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n              <rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"></rect>\n              <path d=\"M8 10v6M8 7.5v.5M12 16v-6M12 13a2.5 2.5 0 015 0v3\"></path>\n            </svg>\n          </a>\n        </span>\n      </div>\n    </div><div class=\"annc\" data-wb-text-id=\"t3\">\n      Admissions Open – Academic Year 2027–2028\n      <a href=\"/apply-online\" data-wb-text-id=\"t4\">Apply now →</a>\n    </div><div class=\"hdr\">\n      <div class=\"wrap\">\n        <a class=\"brand\" href=\"/\">\n          <img class=\"logo\" src=\"{{SCHOOL_ASSETS}}/images/logo.svg\" width=\"50\" height=\"50\" alt=\"Your School Name logo\" data-wb-media-key=\"m0\">\n          <span>\n            <b data-wb-text-id=\"t5\">Your School Name</b>\n            <small data-wb-text-id=\"t6\">CBSE · Kochi, Kerala</small>\n          </span>\n        </a>\n        <nav class=\"nav\" aria-label=\"Main\" data-wb-nav=\"main\" data-wb-nav-current-class=\"is-active\">\n          <div class=\"it\"><a href=\"/\" class=\"\" data-wb-text-id=\"t7\">Home</a></div>\n          <div class=\"it\">\n            <a href=\"/about\" class=\"\" data-wb-text-id=\"t8\">\n              About Us\n              <svg class=\"ico\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M6 9l6 6 6-6\"></path>\n              </svg>\n            </a>\n            <div class=\"dd\">\n              <a href=\"/about\" data-wb-text-id=\"t9\">About the School</a>\n              <a href=\"/vision-mission\" data-wb-text-id=\"t10\">Vision &amp; Mission</a>\n              <a href=\"/principal-message\" data-wb-text-id=\"t11\">Principal’s Message</a>\n              <a href=\"/school-management\" data-wb-text-id=\"t12\">School Management</a>\n              <a href=\"/faculty\" data-wb-text-id=\"t13\">Faculty</a>\n            </div>\n          </div>\n          <div class=\"it\">\n            <a href=\"/academic-programmes\" class=\"\" data-wb-text-id=\"t14\">\n              Academics\n              <svg class=\"ico\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M6 9l6 6 6-6\"></path>\n              </svg>\n            </a>\n            <div class=\"dd\">\n              <a href=\"/academic-programmes\" data-wb-text-id=\"t15\">Academic Programmes</a>\n              <a href=\"/programme-kindergarten\" data-wb-text-id=\"t16\">Kindergarten</a>\n              <a href=\"/programme-primary\" data-wb-text-id=\"t17\">Primary School</a>\n              <a href=\"/programme-middle\" data-wb-text-id=\"t18\">Middle School</a>\n              <a href=\"/programme-secondary\" data-wb-text-id=\"t19\">Secondary School</a>\n              <a href=\"/programme-senior\" data-wb-text-id=\"t20\">Senior Secondary</a>\n              <a href=\"/downloads\" data-wb-text-id=\"t21\">Downloads &amp; Circulars</a>\n            </div>\n          </div>\n          <div class=\"it\">\n            <a href=\"/admission-procedure\" class=\"\" data-wb-text-id=\"t22\">\n              Admissions\n              <svg class=\"ico\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M6 9l6 6 6-6\"></path>\n              </svg>\n            </a>\n            <div class=\"dd\">\n              <a href=\"/admission-procedure\" data-wb-text-id=\"t23\">Admission Procedure</a>\n              <a href=\"/admission-eligibility\" data-wb-text-id=\"t24\">Admission Eligibility</a>\n              <a href=\"/fee-structure\" data-wb-text-id=\"t25\">Fee Structure</a>\n              <a href=\"/apply-online\" data-wb-text-id=\"t26\">Online Application</a>\n              <a href=\"/admission-enquiry\" data-wb-text-id=\"t27\">Admission Enquiry</a>\n              <a href=\"/book-campus-visit\" data-wb-text-id=\"t28\">Book a Campus Visit</a>\n              <a href=\"/track-application\" data-wb-text-id=\"t29\">Track Application</a><a href=\"/parent-portal\" data-wb-text-id=\"t30\">Parent Portal</a><a href=\"/pay-fees\" data-wb-text-id=\"t31\">Pay School Fees</a>\n            </div>\n          </div>\n          <div class=\"it\">\n            <a href=\"/infrastructure\" class=\"\" data-wb-text-id=\"t32\">\n              Infrastructure\n              <svg class=\"ico\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M6 9l6 6 6-6\"></path>\n              </svg>\n            </a>\n            <div class=\"dd\">\n              <a href=\"/infrastructure\" data-wb-text-id=\"t33\">Infrastructure &amp; Facilities</a>\n              <a href=\"/transport\" data-wb-text-id=\"t34\">School Transportation</a>\n            </div>\n          </div>\n          <div class=\"it\">\n            <a href=\"/sports-activities\" class=\"\" data-wb-text-id=\"t35\">\n              Student Life\n              <svg class=\"ico\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M6 9l6 6 6-6\"></path>\n              </svg>\n            </a>\n            <div class=\"dd\">\n              <a href=\"/sports-activities\" data-wb-text-id=\"t36\">Sports &amp; Activities</a>\n              <a href=\"/achievements\" data-wb-text-id=\"t37\">Achievements</a>\n            </div>\n          </div>\n          <div class=\"it\"><a href=\"/news-events\" class=\"\" data-wb-text-id=\"t38\">News &amp; Events</a></div>\n          <div class=\"it\"><a href=\"/gallery\" class=\"\" data-wb-text-id=\"t39\">Gallery</a></div>\n          <div class=\"it\"><a href=\"/mandatory-disclosure\" class=\"\" data-wb-text-id=\"t40\">Mandatory Disclosure</a></div>\n          <div class=\"it\"><a href=\"/contact\" class=\"\" data-wb-text-id=\"t41\">Contact Us</a></div>\n        </nav>\n        <div class=\"cta\">\n          <a class=\"btn light sm login\" href=\"/parent-portal\" data-wb-text-id=\"t42\">\n            <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n              <circle cx=\"12\" cy=\"8\" r=\"4\"></circle>\n              <path d=\"M4 21c1-4 4-6 8-6s7 2 8 6\"></path>\n            </svg>\n            Parent Login\n          </a>\n          <a class=\"btn light sm feecart\" href=\"/account?panel=cart\" aria-label=\"Cart\" data-wb-cart-summary=\"\"><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h2l2.500 11h10l2-8H6.500\"></path><circle cx=\"9\" cy=\"19.500\" r=\"1.300\"></circle><circle cx=\"17\" cy=\"19.500\" r=\"1.300\"></circle></svg><span data-wb-cart-summary-count=\"\" data-wb-text-id=\"t43\">0</span></a><a class=\"btn sun sm\" href=\"/apply-online\" data-wb-text-id=\"t44\">Apply Now</a>\n        </div>\n        <button class=\"burger\" aria-label=\"Open menu\" type=\"button\" data-wb-nav-toggle=\"phone\">\n          <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n            <path d=\"M4 7h16M4 12h16M4 17h16\"></path>\n          </svg>\n        </button>\n      </div>\n    </div><div class=\"mnav\" aria-label=\"Menu\" data-wb-nav=\"phone\" data-wb-nav-open-class=\"is-open\">\n      <div style=\"display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px\">\n        <span class=\"brand\">\n          <img class=\"logo\" src=\"{{SCHOOL_ASSETS}}/images/logo.svg\" width=\"40\" height=\"40\" alt=\"Your School Name logo\" data-wb-media-key=\"m1\">\n          <b data-wb-text-id=\"t45\">GIS</b>\n        </span>\n        <button class=\"burger mclose\" aria-label=\"Close menu\" type=\"button\" data-wb-nav-toggle=\"phone\">\n          <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n            <path d=\"M6 6l12 12M18 6L6 18\"></path>\n          </svg>\n        </button>\n      </div>\n      <a href=\"/\" data-wb-text-id=\"t46\">Home</a>\n      <details>\n        <summary data-wb-text-id=\"t47\">\n          About Us\n          <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n            <path d=\"M6 9l6 6 6-6\"></path>\n          </svg>\n        </summary>\n        <a href=\"/about\" data-wb-text-id=\"t48\">About the School</a>\n        <a href=\"/vision-mission\" data-wb-text-id=\"t49\">Vision &amp; Mission</a>\n        <a href=\"/principal-message\" data-wb-text-id=\"t50\">Principal’s Message</a>\n        <a href=\"/school-management\" data-wb-text-id=\"t51\">School Management</a>\n        <a href=\"/faculty\" data-wb-text-id=\"t52\">Faculty</a>\n      </details>\n      <details>\n        <summary data-wb-text-id=\"t53\">\n          Academics\n          <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n            <path d=\"M6 9l6 6 6-6\"></path>\n          </svg>\n        </summary>\n        <a href=\"/academic-programmes\" data-wb-text-id=\"t54\">Academic Programmes</a>\n        <a href=\"/programme-kindergarten\" data-wb-text-id=\"t55\">Kindergarten</a>\n        <a href=\"/programme-primary\" data-wb-text-id=\"t56\">Primary School</a>\n        <a href=\"/programme-middle\" data-wb-text-id=\"t57\">Middle School</a>\n        <a href=\"/programme-secondary\" data-wb-text-id=\"t58\">Secondary School</a>\n        <a href=\"/programme-senior\" data-wb-text-id=\"t59\">Senior Secondary</a>\n        <a href=\"/downloads\" data-wb-text-id=\"t60\">Downloads &amp; Circulars</a>\n      </details>\n      <details>\n        <summary data-wb-text-id=\"t61\">\n          Admissions\n          <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n            <path d=\"M6 9l6 6 6-6\"></path>\n          </svg>\n        </summary>\n        <a href=\"/admission-procedure\" data-wb-text-id=\"t62\">Admission Procedure</a>\n        <a href=\"/admission-eligibility\" data-wb-text-id=\"t63\">Admission Eligibility</a>\n        <a href=\"/fee-structure\" data-wb-text-id=\"t64\">Fee Structure</a>\n        <a href=\"/apply-online\" data-wb-text-id=\"t65\">Online Application</a>\n        <a href=\"/admission-enquiry\" data-wb-text-id=\"t66\">Admission Enquiry</a>\n        <a href=\"/book-campus-visit\" data-wb-text-id=\"t67\">Book a Campus Visit</a>\n        <a href=\"/track-application\" data-wb-text-id=\"t68\">Track Application</a><a href=\"/parent-portal\" data-wb-text-id=\"t69\">Parent Portal</a><a href=\"/pay-fees\" data-wb-text-id=\"t70\">Pay School Fees</a>\n      </details>\n      <details>\n        <summary data-wb-text-id=\"t71\">\n          Infrastructure\n          <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n            <path d=\"M6 9l6 6 6-6\"></path>\n          </svg>\n        </summary>\n        <a href=\"/infrastructure\" data-wb-text-id=\"t72\">Infrastructure &amp; Facilities</a>\n        <a href=\"/transport\" data-wb-text-id=\"t73\">School Transportation</a>\n      </details>\n      <details>\n        <summary data-wb-text-id=\"t74\">\n          Student Life\n          <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n            <path d=\"M6 9l6 6 6-6\"></path>\n          </svg>\n        </summary>\n        <a href=\"/sports-activities\" data-wb-text-id=\"t75\">Sports &amp; Activities</a>\n        <a href=\"/achievements\" data-wb-text-id=\"t76\">Achievements</a>\n      </details>\n      <a href=\"/news-events\" data-wb-text-id=\"t77\">News &amp; Events</a>\n      <a href=\"/gallery\" data-wb-text-id=\"t78\">Gallery</a>\n      <a href=\"/mandatory-disclosure\" data-wb-text-id=\"t79\">Mandatory Disclosure</a>\n      <a href=\"/contact\" data-wb-text-id=\"t80\">Contact Us</a><a href=\"/account?panel=cart\" data-wb-cart-link=\"\" data-wb-text-id=\"t81\">Cart</a>\n      <div style=\"display: grid; gap: 10px; margin-top: 20px\">\n        <a class=\"btn sun\" href=\"/apply-online\" data-wb-text-id=\"t82\">Apply Now</a>\n        <a class=\"btn navy\" href=\"/parent-portal\" data-wb-text-id=\"t83\">Parent Login</a>\n      </div>\n    </div></header>",
   "css": ".wb-site .wbi-b40352108eaa{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352108eaa *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352108eaa{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352108eaa a{color: var(--teal);}\n.wb-site .wbi-b40352108eaa img, .wb-site .wbi-b40352108eaa svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352108eaa button{font: inherit;\n  color: inherit;}\n.wb-site .wbi-b40352108eaa :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352108eaa *, .wb-site .wbi-b40352108eaa *::before, .wb-site .wbi-b40352108eaa *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352108eaa .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352108eaa .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b40352108eaa .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b40352108eaa .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b40352108eaa .btn.navy{background: var(--navy);\n  color: #fff;}\n.wb-site .wbi-b40352108eaa .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b40352108eaa .btn.sm{min-height: 36px;\n  padding: 6px 14px;\n  font-size: 13px;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b40352108eaa img.logo{display: block;\n  flex: none;}\n@media print{.wb-site .wbi-b40352108eaa .topbar, .wb-site .wbi-b40352108eaa .annc, .wb-site .wbi-b40352108eaa .hdr, .wb-site .wbi-b40352108eaa .btn{display: none !important;}\n.wb-site .wbi-b40352108eaa{background: #fff}}\n.wb-site .wbi-b40352108eaa .topbar{background: var(--navyband);\n  color: #dbe6f5;\n  font-size: 13px;}\n.wb-site .wbi-b40352108eaa .topbar .wrap{display: flex;\n  gap: 18px;\n  align-items: center;\n  justify-content: space-between;\n  min-height: 40px;\n  flex-wrap: wrap;\n  padding-block: 4px;}\n.wb-site .wbi-b40352108eaa .topbar a{color: #fff;\n  text-decoration: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;}\n.wb-site .wbi-b40352108eaa .topbar .soc{display: flex;\n  gap: 4px;}\n.wb-site .wbi-b40352108eaa .topbar .soc a{width: 30px;\n  height: 30px;\n  justify-content: center;\n  border-radius: 50%;}\n.wb-site .wbi-b40352108eaa .topbar .soc a:hover{background: rgba(255, 255, 255, 0.12);}\n.wb-site .wbi-b40352108eaa .topbar .aff{opacity: 0.85;}\n@container wb-site (max-width: 760px){.wb-site .wbi-b40352108eaa .topbar .aff, .wb-site .wbi-b40352108eaa .topbar .soc, .wb-site .wbi-b40352108eaa .topbar a[href^=\"mailto\"]{display: none;}\n.wb-site .wbi-b40352108eaa .topbar .wrap{justify-content: center;}}\n.wb-site .wbi-b40352108eaa .annc{background: var(--sun);\n  color: #1b1b1b;\n  font-weight: 800;\n  font-size: 14px;\n  text-align: center;\n  padding: 8px 14px;}\n.wb-site .wbi-b40352108eaa .annc a{color: inherit;\n  margin-left: 8px;}\n.wb-site .wbi-b40352108eaa .hdr{position: sticky;\n  top: 0;\n  z-index: 90;\n  background: color-mix(in srgb, var(--bg) 94%, transparent);\n  backdrop-filter: blur(10px);\n  border-bottom: 1px solid var(--line);}\n.wb-site .wbi-b40352108eaa .hdr .wrap{display: flex;\n  align-items: center;\n  gap: 16px;\n  min-height: 74px;\n  flex-wrap: wrap;}\n.wb-site .wbi-b40352108eaa .brand{display: flex;\n  align-items: center;\n  gap: 12px;\n  text-decoration: none;\n  color: var(--ink);\n  flex: 0 1 auto;\n  min-width: 0;}\n.wb-site .wbi-b40352108eaa .brand b{font-family: var(--hfont);\n  font-size: 18px;\n  line-height: 1.1;\n  display: block;\n  color: var(--navy);}\n.wb-site .wbi-b40352108eaa .brand small{font-size: 11px;\n  color: var(--muted);\n  font-weight: 700;}\n.wb-site .wbi-b40352108eaa .nav{display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 2px;\n  order: 3;\n  width: 100%;\n  border-top: 1px solid var(--line);\n  padding: 4px 0;}\n.wb-site .wbi-b40352108eaa .nav > .it{flex: none;}\n.wb-site .wbi-b40352108eaa .nav > .it{position: relative;}\n.wb-site .wbi-b40352108eaa .nav > .it > a{display: flex;\n  align-items: center;\n  gap: 3px;\n  padding: 10px 9px;\n  font-weight: 700;\n  font-size: 14px;\n  color: var(--ink);\n  text-decoration: none;\n  border-radius: 8px;\n  white-space: nowrap;}\n.wb-site .wbi-b40352108eaa .nav > .it > a:hover{color: var(--teal);\n  background: var(--bg2);}\n.wb-site .wbi-b40352108eaa .nav .dd{position: absolute;\n  top: 100%;\n  left: 0;\n  min-width: 240px;\n  background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  box-shadow: var(--shadow);\n  padding: 8px;\n  opacity: 0;\n  visibility: hidden;\n  transform: translateY(6px);\n  transition: 0.18s;}\n.wb-site .wbi-b40352108eaa .nav .it:hover .dd, .wb-site .wbi-b40352108eaa .nav .it:focus-within .dd{opacity: 1;\n  visibility: visible;\n  transform: none;}\n.wb-site .wbi-b40352108eaa .nav .dd a{display: block;\n  padding: 9px 12px;\n  border-radius: 8px;\n  color: var(--ink);\n  text-decoration: none;\n  font-size: 14px;\n  font-weight: 600;}\n.wb-site .wbi-b40352108eaa .nav .dd a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b40352108eaa .hdr .cta{display: flex;\n  gap: 8px;\n  flex: none;\n  margin-left: auto;}\n.wb-site .wbi-b40352108eaa .burger{display: none;\n  margin-left: auto;\n  background: var(--bg2);\n  border: 1px solid var(--line);\n  border-radius: 10px;\n  width: 46px;\n  height: 46px;\n  cursor: pointer;\n  align-items: center;\n  justify-content: center;}\n@container wb-site (max-width: 1080px){.wb-site .wbi-b40352108eaa .hdr .wrap{flex-wrap: nowrap;}\n.wb-site .wbi-b40352108eaa .nav, .wb-site .wbi-b40352108eaa .hdr .cta .login{display: none;}\n.wb-site .wbi-b40352108eaa .burger{display: inline-flex;\n    margin-left: 0;}}\n@container wb-site (max-width: 480px){.wb-site .wbi-b40352108eaa .brand small{display: none;}\n.wb-site .wbi-b40352108eaa .hdr .cta{display: none;}\n.wb-site .wbi-b40352108eaa .burger{margin-left: auto !important;}\n.wb-site .wbi-b40352108eaa .brand b{font-size: 16px;}}\n.wb-site .wbi-b40352108eaa .mnav{position: fixed;\n  inset: 0;\n  z-index: 140;\n  background: var(--bg);\n  overflow: auto;\n  padding: 16px 20px 100px;\n  animation: wbi-b40352-fade 0.2s;}\n.wb-site .wbi-b40352108eaa .mnav details{border-bottom: 1px solid var(--line);}\n.wb-site .wbi-b40352108eaa .mnav summary, .wb-site .wbi-b40352108eaa .mnav > a{display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 4px;\n  font-weight: 800;\n  font-family: var(--hfont);\n  color: var(--ink);\n  text-decoration: none;\n  cursor: pointer;\n  list-style: none;\n  border-bottom: 1px solid var(--line);}\n.wb-site .wbi-b40352108eaa .mnav details summary{border: 0;}\n.wb-site .wbi-b40352108eaa .mnav details a{display: block;\n  padding: 10px 16px;\n  color: var(--ink);\n  text-decoration: none;}\n.wb-site .wbi-b40352108eaa{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}\n.wb-site .wbi-b40352108eaa .site-top{display:contents}\n.wb-site .wbi-b40352108eaa .hdr .wrap{padding-top:10px}\n@container wb-site (max-width:1080px){.wb-site .wbi-b40352108eaa .hdr .wrap{padding-block:8px;min-height:0}}\n.wb-site .wbi-b40352108eaa .nav>.it>a.is-active{color:var(--teal);background:var(--bg2)}\n.wb-site .wbi-b40352108eaa .nav .dd a.is-active{color:var(--teal)}\n.wb-site .wbi-b40352108eaa .mnav{display:none}\n.wb-site .wbi-b40352108eaa .mnav.is-open{display:block}\n.wb-site .wbi-b40352108eaa .mnav .mclose{display:inline-flex}\n.wb-site .wbi-b40352108eaa .feecart{gap:6px;padding-inline:14px}\n.wb-site .wbi-b40352108eaa .feecart [data-wb-cart-summary-count]{min-width:1ch}\n@container wb-site (max-width:480px){.wb-site .wbi-b40352108eaa .hdr .cta{display:flex;margin-left:auto}\n.wb-site .wbi-b40352108eaa .hdr .cta .btn.sun{display:none}\n.wb-site .wbi-b40352108eaa .hdr .wrap{gap:8px}\n.wb-site .wbi-b40352108eaa .burger{margin-left:0!important}}",
   "scope": "wbi-b40352108eaa",
   "texts": [
    {
     "id": "t0",
     "label": "Text",
     "value": "Affiliated to CBSE, New Delhi · Affiliation No. 9300XXX (sample)"
    },
    {
     "id": "t1",
     "label": "Link",
     "value": "+91 484 000 0000"
    },
    {
     "id": "t2",
     "label": "Link",
     "value": "admissions@example.com"
    },
    {
     "id": "t3",
     "label": "Text",
     "value": "Admissions Open – Academic Year 2027–2028"
    },
    {
     "id": "t4",
     "label": "Link",
     "value": "Apply now →"
    },
    {
     "id": "t5",
     "label": "Bold text",
     "value": "Your School Name"
    },
    {
     "id": "t6",
     "label": "Small text",
     "value": "CBSE · Kochi, Kerala"
    },
    {
     "id": "t7",
     "label": "Link",
     "value": "Home"
    },
    {
     "id": "t8",
     "label": "Link",
     "value": "About Us"
    },
    {
     "id": "t9",
     "label": "Link",
     "value": "About the School"
    },
    {
     "id": "t10",
     "label": "Link",
     "value": "Vision & Mission"
    },
    {
     "id": "t11",
     "label": "Link",
     "value": "Principal’s Message"
    },
    {
     "id": "t12",
     "label": "Link",
     "value": "School Management"
    },
    {
     "id": "t13",
     "label": "Link",
     "value": "Faculty"
    },
    {
     "id": "t14",
     "label": "Link",
     "value": "Academics"
    },
    {
     "id": "t15",
     "label": "Link",
     "value": "Academic Programmes"
    },
    {
     "id": "t16",
     "label": "Link",
     "value": "Kindergarten"
    },
    {
     "id": "t17",
     "label": "Link",
     "value": "Primary School"
    },
    {
     "id": "t18",
     "label": "Link",
     "value": "Middle School"
    },
    {
     "id": "t19",
     "label": "Link",
     "value": "Secondary School"
    },
    {
     "id": "t20",
     "label": "Link",
     "value": "Senior Secondary"
    },
    {
     "id": "t21",
     "label": "Link",
     "value": "Downloads & Circulars"
    },
    {
     "id": "t22",
     "label": "Link",
     "value": "Admissions"
    },
    {
     "id": "t23",
     "label": "Link",
     "value": "Admission Procedure"
    },
    {
     "id": "t24",
     "label": "Link",
     "value": "Admission Eligibility"
    },
    {
     "id": "t25",
     "label": "Link",
     "value": "Fee Structure"
    },
    {
     "id": "t26",
     "label": "Link",
     "value": "Online Application"
    },
    {
     "id": "t27",
     "label": "Link",
     "value": "Admission Enquiry"
    },
    {
     "id": "t28",
     "label": "Link",
     "value": "Book a Campus Visit"
    },
    {
     "id": "t29",
     "label": "Link",
     "value": "Track Application"
    },
    {
     "id": "t30",
     "label": "Link",
     "value": "Parent Portal"
    },
    {
     "id": "t31",
     "label": "Link",
     "value": "Pay School Fees"
    },
    {
     "id": "t32",
     "label": "Link",
     "value": "Infrastructure"
    },
    {
     "id": "t33",
     "label": "Link",
     "value": "Infrastructure & Facilities"
    },
    {
     "id": "t34",
     "label": "Link",
     "value": "School Transportation"
    },
    {
     "id": "t35",
     "label": "Link",
     "value": "Student Life"
    },
    {
     "id": "t36",
     "label": "Link",
     "value": "Sports & Activities"
    },
    {
     "id": "t37",
     "label": "Link",
     "value": "Achievements"
    },
    {
     "id": "t38",
     "label": "Link",
     "value": "News & Events"
    },
    {
     "id": "t39",
     "label": "Link",
     "value": "Gallery"
    },
    {
     "id": "t40",
     "label": "Link",
     "value": "Mandatory Disclosure"
    },
    {
     "id": "t41",
     "label": "Link",
     "value": "Contact Us"
    },
    {
     "id": "t42",
     "label": "Link",
     "value": "Parent Login"
    },
    {
     "id": "t43",
     "label": "Text",
     "value": "0"
    },
    {
     "id": "t44",
     "label": "Link",
     "value": "Apply Now"
    },
    {
     "id": "t45",
     "label": "Bold text",
     "value": "GIS"
    },
    {
     "id": "t46",
     "label": "Link",
     "value": "Home"
    },
    {
     "id": "t47",
     "label": "Question",
     "value": "About Us"
    },
    {
     "id": "t48",
     "label": "Link",
     "value": "About the School"
    },
    {
     "id": "t49",
     "label": "Link",
     "value": "Vision & Mission"
    },
    {
     "id": "t50",
     "label": "Link",
     "value": "Principal’s Message"
    },
    {
     "id": "t51",
     "label": "Link",
     "value": "School Management"
    },
    {
     "id": "t52",
     "label": "Link",
     "value": "Faculty"
    },
    {
     "id": "t53",
     "label": "Question",
     "value": "Academics"
    },
    {
     "id": "t54",
     "label": "Link",
     "value": "Academic Programmes"
    },
    {
     "id": "t55",
     "label": "Link",
     "value": "Kindergarten"
    },
    {
     "id": "t56",
     "label": "Link",
     "value": "Primary School"
    },
    {
     "id": "t57",
     "label": "Link",
     "value": "Middle School"
    },
    {
     "id": "t58",
     "label": "Link",
     "value": "Secondary School"
    },
    {
     "id": "t59",
     "label": "Link",
     "value": "Senior Secondary"
    },
    {
     "id": "t60",
     "label": "Link",
     "value": "Downloads & Circulars"
    },
    {
     "id": "t61",
     "label": "Question",
     "value": "Admissions"
    },
    {
     "id": "t62",
     "label": "Link",
     "value": "Admission Procedure"
    },
    {
     "id": "t63",
     "label": "Link",
     "value": "Admission Eligibility"
    },
    {
     "id": "t64",
     "label": "Link",
     "value": "Fee Structure"
    },
    {
     "id": "t65",
     "label": "Link",
     "value": "Online Application"
    },
    {
     "id": "t66",
     "label": "Link",
     "value": "Admission Enquiry"
    },
    {
     "id": "t67",
     "label": "Link",
     "value": "Book a Campus Visit"
    },
    {
     "id": "t68",
     "label": "Link",
     "value": "Track Application"
    },
    {
     "id": "t69",
     "label": "Link",
     "value": "Parent Portal"
    },
    {
     "id": "t70",
     "label": "Link",
     "value": "Pay School Fees"
    },
    {
     "id": "t71",
     "label": "Question",
     "value": "Infrastructure"
    },
    {
     "id": "t72",
     "label": "Link",
     "value": "Infrastructure & Facilities"
    },
    {
     "id": "t73",
     "label": "Link",
     "value": "School Transportation"
    },
    {
     "id": "t74",
     "label": "Question",
     "value": "Student Life"
    },
    {
     "id": "t75",
     "label": "Link",
     "value": "Sports & Activities"
    },
    {
     "id": "t76",
     "label": "Link",
     "value": "Achievements"
    },
    {
     "id": "t77",
     "label": "Link",
     "value": "News & Events"
    },
    {
     "id": "t78",
     "label": "Link",
     "value": "Gallery"
    },
    {
     "id": "t79",
     "label": "Link",
     "value": "Mandatory Disclosure"
    },
    {
     "id": "t80",
     "label": "Link",
     "value": "Contact Us"
    },
    {
     "id": "t81",
     "label": "Link",
     "value": "Cart"
    },
    {
     "id": "t82",
     "label": "Link",
     "value": "Apply Now"
    },
    {
     "id": "t83",
     "label": "Link",
     "value": "Parent Login"
    }
   ],
   "mediaSlots": [
    {
     "key": "m0",
     "kind": "image",
     "url": "{{SCHOOL_ASSETS}}/images/logo.svg",
     "alt": "Your School Name logo"
    },
    {
     "key": "m1",
     "kind": "image",
     "url": "{{SCHOOL_ASSETS}}/images/logo.svg",
     "alt": "Your School Name logo"
    }
   ]
  }
 },
 "footer": {
  "design": "simple",
  "siteName": "Your School Name",
  "columns": [],
  "social": [],
  "copyright": "© 2026 Your School Name",
  "hidden": false,
  "imported": {
   "title": "Site footer",
   "html": "<footer class=\"foot\">\n      <div class=\"wrap\">\n        <div class=\"cols\">\n          <div>\n            <div class=\"brand\" style=\"margin-bottom: 14px\">\n              <img class=\"logo\" src=\"{{SCHOOL_ASSETS}}/images/logo.svg\" width=\"48\" height=\"48\" alt=\"Your School Name logo\" data-wb-media-key=\"m0\">\n              <span>\n                <b style=\"color: #fff\" data-wb-text-id=\"t0\">Your School Name</b>\n                <small style=\"color: #9fb0c8\" data-wb-text-id=\"t1\">Est. 2001</small>\n              </span>\n            </div>\n            <p data-wb-text-id=\"t2\">\n              Affiliated to CBSE, New Delhi · Affiliation No. 9300XXX (sample)\n              <br>\n              School code: 7XXXX (sample)\n            </p>\n            <div class=\"soc\">\n              <a href=\"https://www.facebook.com/\" aria-label=\"Facebook\" target=\"_blank\" rel=\"noopener noreferrer\">\n                <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z\"></path>\n                </svg>\n              </a>\n              <a href=\"https://www.instagram.com/\" aria-label=\"Instagram\" target=\"_blank\" rel=\"noopener noreferrer\">\n                <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"5\"></rect>\n                  <circle cx=\"12\" cy=\"12\" r=\"3.5\"></circle>\n                  <circle cx=\"17\" cy=\"7\" r=\".8\"></circle>\n                </svg>\n              </a>\n              <a href=\"https://www.youtube.com/\" aria-label=\"YouTube\" target=\"_blank\" rel=\"noopener noreferrer\">\n                <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"4\"></rect>\n                  <path d=\"M10 9.5v5l4.5-2.5z\"></path>\n                </svg>\n              </a>\n              <a href=\"https://www.linkedin.com/\" aria-label=\"LinkedIn\" target=\"_blank\" rel=\"noopener noreferrer\">\n                <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"></rect>\n                  <path d=\"M8 10v6M8 7.5v.5M12 16v-6M12 13a2.5 2.5 0 015 0v3\"></path>\n                </svg>\n              </a>\n            </div>\n          </div>\n          <div>\n            <h4 data-wb-text-id=\"t3\">Quick links</h4>\n            <a href=\"/about\" data-wb-text-id=\"t4\">About Us</a>\n            <a href=\"/news-events\" data-wb-text-id=\"t5\">News &amp; Events</a>\n            <a href=\"/gallery\" data-wb-text-id=\"t6\">Gallery</a>\n            <a href=\"/downloads\" data-wb-text-id=\"t7\">Downloads &amp; Circulars</a>\n            <a href=\"/contact\" data-wb-text-id=\"t8\">Contact Us</a>\n          </div>\n          <div>\n            <h4 data-wb-text-id=\"t9\">Academics</h4>\n            <a href=\"/programme-kindergarten\" data-wb-text-id=\"t10\">Kindergarten</a>\n            <a href=\"/programme-primary\" data-wb-text-id=\"t11\">Primary School</a>\n            <a href=\"/programme-middle\" data-wb-text-id=\"t12\">Middle School</a>\n            <a href=\"/programme-secondary\" data-wb-text-id=\"t13\">Secondary School</a>\n            <a href=\"/programme-senior\" data-wb-text-id=\"t14\">Senior Secondary</a>\n          </div>\n          <div>\n            <h4 data-wb-text-id=\"t15\">Admissions</h4>\n            <a href=\"/admission-procedure\" data-wb-text-id=\"t16\">Admission Procedure</a>\n            <a href=\"/apply-online\" data-wb-text-id=\"t17\">Apply Online</a>\n            <a href=\"/admission-enquiry\" data-wb-text-id=\"t18\">Admission Enquiry</a>\n            <a href=\"/fee-structure\" data-wb-text-id=\"t19\">Fee Structure</a>\n            <a href=\"/track-application\" data-wb-text-id=\"t20\">Track Application</a><a href=\"/pay-fees\" data-wb-text-id=\"t21\">Pay School Fees</a>\n            <a href=\"/parent-portal\" data-wb-text-id=\"t22\">Parent Login</a>\n          </div>\n          <div>\n            <h4 data-wb-text-id=\"t23\">Contact</h4>\n            <p style=\"display: flex; gap: 8px\">\n              <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z\"></path>\n                <circle cx=\"12\" cy=\"9\" r=\"2.5\"></circle>\n              </svg>\n              <span data-wb-text-id=\"t24\">School Campus, NH Bypass Road, Kakkanad, Kochi, Kerala 682030</span>\n            </p>\n            <p style=\"display: flex; gap: 8px; margin: 0\" data-wb-text-id=\"t25\">\n              <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z\"></path>\n              </svg>\n              +91 484 000 0000\n            </p>\n            <p style=\"display: flex; gap: 8px\">\n              <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"></rect>\n                <path d=\"M3 7l9 6 9-6\"></path>\n              </svg>\n              <span style=\"overflow-wrap: anywhere\" data-wb-text-id=\"t26\">admissions@example.com</span>\n            </p>\n            <iframe class=\"mapframe\" title=\"School location\" src=\"https://www.google.com/maps?q=Kakkanad,+Kochi,+Kerala&amp;output=embed\" loading=\"lazy\"></iframe>\n          </div>\n        </div>\n        <div class=\"bottom\">\n          <span data-wb-text-id=\"t27\">© 2026 Your School Name</span>\n          <span>\n            <a href=\"/privacy-policy\" data-wb-text-id=\"t28\">Privacy Policy</a>\n            <a href=\"/terms-of-service\" data-wb-text-id=\"t29\">Terms &amp; Conditions</a>\n            <a href=\"/mandatory-disclosure\" data-wb-text-id=\"t30\">Mandatory Disclosure</a>\n          </span>\n        </div>\n      </div>\n    </footer>",
   "css": ".wb-site .wbi-b403526a1949{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403526a1949 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403526a1949{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403526a1949 h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403526a1949 p{margin: 0 0 1em;}\n.wb-site .wbi-b403526a1949 a{color: var(--teal);}\n.wb-site .wbi-b403526a1949 img, .wb-site .wbi-b403526a1949 svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b403526a1949 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403526a1949 *, .wb-site .wbi-b403526a1949 *::before, .wb-site .wbi-b403526a1949 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403526a1949 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403526a1949 img.logo{display: block;\n  flex: none;}\n@media print{.wb-site .wbi-b403526a1949 .foot{display: none !important;}\n.wb-site .wbi-b403526a1949{background: #fff}}\n.wb-site .wbi-b403526a1949 .brand{display: flex;\n  align-items: center;\n  gap: 12px;\n  text-decoration: none;\n  color: var(--ink);\n  flex: 0 1 auto;\n  min-width: 0;}\n.wb-site .wbi-b403526a1949 .brand b{font-family: var(--hfont);\n  font-size: 18px;\n  line-height: 1.1;\n  display: block;\n  color: var(--navy);}\n.wb-site .wbi-b403526a1949 .brand small{font-size: 11px;\n  color: var(--muted);\n  font-weight: 700;}\n@container wb-site (max-width: 480px){.wb-site .wbi-b403526a1949 .brand small{display: none;}\n.wb-site .wbi-b403526a1949 .brand b{font-size: 16px;}}\n.wb-site .wbi-b403526a1949 .foot{background: #0b1b33;\n  color: #c3d0e3;\n  padding: 64px 0 100px;\n  font-size: 14.5px;}\n.wb-site .wbi-b403526a1949 .foot .cols{display: grid;\n  grid-template-columns: 1.4fr 1fr 1fr 1fr 1.3fr;\n  gap: 30px;}\n@container wb-site (max-width: 1000px){.wb-site .wbi-b403526a1949 .foot .cols{grid-template-columns: 1fr 1fr;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-b403526a1949 .foot .cols{grid-template-columns: 1fr;}}\n.wb-site .wbi-b403526a1949 .foot h4{color: #fff;\n  font-size: 16px;\n  margin-bottom: 14px;}\n.wb-site .wbi-b403526a1949 .foot a{color: #c3d0e3;\n  text-decoration: none;\n  display: block;\n  padding: 4px 0;}\n.wb-site .wbi-b403526a1949 .foot a:hover{color: var(--sun);}\n.wb-site .wbi-b403526a1949 .foot .bottom{border-top: 1px solid #1f3558;\n  margin-top: 40px;\n  padding-top: 20px;\n  display: flex;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n  font-size: 13px;}\n.wb-site .wbi-b403526a1949 .foot .bottom a{display: inline;\n  margin-left: 14px;}\n.wb-site .wbi-b403526a1949 .foot .soc{display: flex;\n  gap: 8px;\n  margin-top: 14px;}\n.wb-site .wbi-b403526a1949 .foot .soc a{width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  background: #152a4a;\n  display: grid;\n  place-items: center;}\n.wb-site .wbi-b403526a1949{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}\n.wb-site .wbi-b403526a1949 .mapframe{width:100%;height:200px;border:0;border-radius:14px;display:block}",
   "scope": "wbi-b403526a1949",
   "texts": [
    {
     "id": "t0",
     "label": "Bold text",
     "value": "Your School Name"
    },
    {
     "id": "t1",
     "label": "Small text",
     "value": "Est. 2001"
    },
    {
     "id": "t2",
     "label": "Paragraph",
     "value": "Affiliated to CBSE, New Delhi · Affiliation No. 9300XXX (sample) School code: 7XXXX (sample)"
    },
    {
     "id": "t3",
     "label": "Subheading",
     "value": "Quick links"
    },
    {
     "id": "t4",
     "label": "Link",
     "value": "About Us"
    },
    {
     "id": "t5",
     "label": "Link",
     "value": "News & Events"
    },
    {
     "id": "t6",
     "label": "Link",
     "value": "Gallery"
    },
    {
     "id": "t7",
     "label": "Link",
     "value": "Downloads & Circulars"
    },
    {
     "id": "t8",
     "label": "Link",
     "value": "Contact Us"
    },
    {
     "id": "t9",
     "label": "Subheading",
     "value": "Academics"
    },
    {
     "id": "t10",
     "label": "Link",
     "value": "Kindergarten"
    },
    {
     "id": "t11",
     "label": "Link",
     "value": "Primary School"
    },
    {
     "id": "t12",
     "label": "Link",
     "value": "Middle School"
    },
    {
     "id": "t13",
     "label": "Link",
     "value": "Secondary School"
    },
    {
     "id": "t14",
     "label": "Link",
     "value": "Senior Secondary"
    },
    {
     "id": "t15",
     "label": "Subheading",
     "value": "Admissions"
    },
    {
     "id": "t16",
     "label": "Link",
     "value": "Admission Procedure"
    },
    {
     "id": "t17",
     "label": "Link",
     "value": "Apply Online"
    },
    {
     "id": "t18",
     "label": "Link",
     "value": "Admission Enquiry"
    },
    {
     "id": "t19",
     "label": "Link",
     "value": "Fee Structure"
    },
    {
     "id": "t20",
     "label": "Link",
     "value": "Track Application"
    },
    {
     "id": "t21",
     "label": "Link",
     "value": "Pay School Fees"
    },
    {
     "id": "t22",
     "label": "Link",
     "value": "Parent Login"
    },
    {
     "id": "t23",
     "label": "Subheading",
     "value": "Contact"
    },
    {
     "id": "t24",
     "label": "Text",
     "value": "School Campus, NH Bypass Road, Kakkanad, Kochi, Kerala 682030"
    },
    {
     "id": "t25",
     "label": "Paragraph",
     "value": "+91 484 000 0000"
    },
    {
     "id": "t26",
     "label": "Text",
     "value": "admissions@example.com"
    },
    {
     "id": "t27",
     "label": "Text",
     "value": "© 2026 Your School Name"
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
     "value": "Mandatory Disclosure"
    }
   ],
   "mediaSlots": [
    {
     "key": "m0",
     "kind": "image",
     "url": "{{SCHOOL_ASSETS}}/images/logo.svg",
     "alt": "Your School Name logo"
    }
   ]
  }
 },
 "blocks": {
  "home": [
   {
    "id": "eb694c9a-e5c5-4678-9189-efc9075d4591",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Inspiring Young Minds. Building Bright Futures.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"hero\">\n        <span class=\"dots\"></span>\n        <div class=\"wrap\">\n          <div class=\"fade\">\n            <span class=\"badge\" data-wb-text-id=\"t0\">\n              <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path>\n              </svg>\n              Admissions Open – Academic Year 2027–2028\n            </span>\n            <h1 data-wb-text-id=\"t1\">\n              Inspiring Young Minds.\n              <span data-wb-text-id=\"t2\">Building Bright Futures.</span>\n            </h1>\n            <p class=\"lead\" data-wb-text-id=\"t3\">\n              A nurturing learning environment that encourages academic excellence, creativity, confidence and holistic\n              development.\n            </p>\n            <div class=\"btns\">\n              <a class=\"btn sun\" href=\"/apply-online\" data-wb-text-id=\"t4\">\n                Apply for Admission\n                <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                </svg>\n              </a>\n              <a class=\"btn ghost\" href=\"/about\" style=\"color: #fff\" data-wb-text-id=\"t5\">Explore Our School</a>\n            </div>\n            <div class=\"facts\">\n              <div>\n                <b data-wb-text-id=\"t6\">25+</b>\n                <span data-wb-text-id=\"t7\">Years of excellence</span>\n              </div>\n              <div>\n                <b data-wb-text-id=\"t8\">1,850+</b>\n                <span data-wb-text-id=\"t9\">Students</span>\n              </div>\n              <div>\n                <b data-wb-text-id=\"t10\">120</b>\n                <span data-wb-text-id=\"t11\">Qualified teachers</span>\n              </div>\n            </div>\n            \n          </div>\n          <div style=\"position: relative\">\n            <div class=\"ph\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/campus.svg\" alt=\"School campus with students\" data-wb-media-key=\"m0\">\n            </div>\n            <div class=\"float\" style=\"left: -24px; bottom: 40px\">\n              <span class=\"ic\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M8 4h8v5a4 4 0 01-8 0z\"></path>\n                  <path d=\"M8 6H4a3 3 0 003 4M16 6h4a3 3 0 01-3 4M12 13v4M8 21h8M9 17h6\"></path>\n                </svg>\n              </span>\n              <span data-wb-text-id=\"t12\">\n                100% Class X results\n                <small data-wb-text-id=\"t13\">Board results · 2026</small>\n              </span>\n            </div>\n            <div class=\"float\" style=\"right: -10px; top: 30px; animation-delay: -2s\">\n              <span class=\"ic\" style=\"background: #fff3d6; color: #b37a00\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <circle cx=\"9\" cy=\"8\" r=\"3.5\"></circle>\n                  <circle cx=\"17\" cy=\"9\" r=\"2.5\"></circle>\n                  <path d=\"M2 20c.8-3.5 3.5-5 7-5s6.2 1.5 7 5M15 14.5c3 0 5 1.5 6 4.5\"></path>\n                </svg>\n              </span>\n              <span data-wb-text-id=\"t14\">\n                1 : 18\n                <small data-wb-text-id=\"t15\">Teacher–student ratio</small>\n              </span>\n            </div>\n          </div>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b403527ab64d{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403527ab64d *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403527ab64d{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403527ab64d h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403527ab64d h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b403527ab64d p{margin: 0 0 1em;}\n.wb-site .wbi-b403527ab64d a{color: var(--teal);}\n.wb-site .wbi-b403527ab64d img, .wb-site .wbi-b403527ab64d svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b403527ab64d :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403527ab64d *, .wb-site .wbi-b403527ab64d *::before, .wb-site .wbi-b403527ab64d *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403527ab64d .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403527ab64d .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b403527ab64d .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b403527ab64d .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b403527ab64d .btn.ghost{background: transparent;\n  color: inherit;\n  border: 2px solid currentColor;}\n.wb-site .wbi-b403527ab64d .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b403527ab64d img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b403527ab64d .btn{display: none !important;}\n.wb-site .wbi-b403527ab64d{background: #fff}}\n.wb-site .wbi-b403527ab64d .hero{position: relative;\n  background: var(--navyband);\n  color: #fff;\n  overflow: hidden;}\n.wb-site .wbi-b403527ab64d .hero .wrap{display: grid;\n  grid-template-columns: 1.05fr 1fr;\n  gap: 40px;\n  align-items: center;\n  padding-block: clamp(40px, 6cqw, 80px);}\n.wb-site .wbi-b403527ab64d .hero h1{color: #fff;}\n.wb-site .wbi-b403527ab64d .hero h1 span{color: var(--sun);}\n.wb-site .wbi-b403527ab64d .hero p.lead{font-size: 18px;\n  color: #d3def0;\n  max-width: 540px;}\n.wb-site .wbi-b403527ab64d .hero .badge{display: inline-flex;\n  gap: 8px;\n  align-items: center;\n  background: rgba(246, 185, 59, 0.15);\n  color: var(--sun);\n  border: 1px solid rgba(246, 185, 59, 0.4);\n  padding: 6px 14px;\n  border-radius: 999px;\n  font-weight: 800;\n  font-size: 14px;\n  margin-bottom: 18px;}\n.wb-site .wbi-b403527ab64d .hero .btns{display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-top: 26px;}\n.wb-site .wbi-b403527ab64d .hero .ph{position: relative;\n  border-radius: 28px;\n  overflow: hidden;\n  aspect-ratio: 5/4;\n  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.5);\n  border: 6px solid rgba(255, 255, 255, 0.08);}\n.wb-site .wbi-b403527ab64d .hero .ph .art{width: 100%;\n  height: 100%;}\n.wb-site .wbi-b403527ab64d .hero .float{position: absolute;\n  background: #fff;\n  color: var(--navy);\n  border-radius: 16px;\n  padding: 12px 16px;\n  box-shadow: var(--shadow);\n  display: flex;\n  gap: 10px;\n  align-items: center;\n  font-weight: 800;\n  font-size: 14px;\n  animation: wbi-b40352-bob 5s ease-in-out infinite;}\n.wb-site .wbi-b403527ab64d .hero .float small{display: block;\n  font-weight: 600;\n  color: #5b6b82;\n  font-size: 12px;}\n.wb-site .wbi-b403527ab64d .hero .float .ic{width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  display: grid;\n  place-items: center;\n  background: var(--sky);\n  color: var(--teal);}\n@keyframes wbi-b40352-bob{50% {\n    transform: translateY(-6px);\n  }}\n.wb-site .wbi-b403527ab64d .hero .dots{position: absolute;\n  right: -60px;\n  top: -60px;\n  width: 260px;\n  height: 260px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.35;}\n.wb-site .wbi-b403527ab64d .hero .facts{display: flex;\n  gap: 28px;\n  margin-top: 30px;\n  flex-wrap: wrap;}\n.wb-site .wbi-b403527ab64d .hero .facts b{font-family: var(--hfont);\n  font-size: 26px;\n  color: var(--sun);\n  display: block;\n  line-height: 1;}\n.wb-site .wbi-b403527ab64d .hero .facts span{font-size: 13px;\n  color: #b9c7dc;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b403527ab64d .hero .wrap{grid-template-columns: 1fr;}\n.wb-site .wbi-b403527ab64d .hero .float{display: none;}}\n.wb-site .wbi-b403527ab64d{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b403527ab64d",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Admissions Open – Academic Year 2027–2028"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Inspiring Young Minds."
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Building Bright Futures."
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "A nurturing learning environment that encourages academic excellence, creativity, confidence and holistic development."
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Apply for Admission"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Explore Our School"
      },
      {
       "id": "t6",
       "label": "Bold text",
       "value": "25+"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Years of excellence"
      },
      {
       "id": "t8",
       "label": "Bold text",
       "value": "1,850+"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Students"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "120"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "Qualified teachers"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "100% Class X results"
      },
      {
       "id": "t13",
       "label": "Small text",
       "value": "Board results · 2026"
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "1 : 18"
      },
      {
       "id": "t15",
       "label": "Small text",
       "value": "Teacher–student ratio"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/campus.svg",
       "alt": "School campus with students"
      }
     ]
    }
   },
   {
    "id": "ba0a8ff0-5105-4be0-9e8b-74672173aa92",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Home block 2",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"quick\">\n        <div class=\"wrap\">\n          <div class=\"grid\">\n            <a class=\"qa\" href=\"/apply-online\" data-wb-text-id=\"t0\">\n              <span class=\"ic\" style=\"background: #f6b93b\">\n                <svg class=\"ico\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M9 3h6l1 2h3v16H5V5h3z\"></path>\n                  <path d=\"M9 12l2 2 4-4\"></path>\n                </svg>\n              </span>\n              Online Admission\n            </a>\n            <a class=\"qa\" href=\"/admission-enquiry\" data-wb-text-id=\"t1\">\n              <span class=\"ic\" style=\"background: #0f8b8d\">\n                <svg class=\"ico\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M4 5h16v11H8l-4 4z\"></path>\n                  <path d=\"M8 10h8M8 13h5\"></path>\n                </svg>\n              </span>\n              Admission Enquiry\n            </a>\n            <a class=\"qa\" href=\"/prospectus\" data-wb-text-id=\"t2\">\n              <span class=\"ic\" style=\"background: #ef6f5e\">\n                <svg class=\"ico\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M4 4h7a3 3 0 013 3v13a2 2 0 00-2-2H4zM20 4h-5a3 3 0 00-3 3\"></path>\n                  <path d=\"M20 4v14h-6\"></path>\n                </svg>\n              </span>\n              School Prospectus\n            </a>\n            <a class=\"qa\" href=\"/book-campus-visit\" data-wb-text-id=\"t3\">\n              <span class=\"ic\" style=\"background: #3aa76d\">\n                <svg class=\"ico\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"></rect>\n                  <path d=\"M3 10h18M8 3v4M16 3v4\"></path>\n                </svg>\n              </span>\n              Book a Campus Visit\n            </a>\n            <a class=\"qa\" href=\"/parent-portal\" data-wb-text-id=\"t4\">\n              <span class=\"ic\" style=\"background: #12305a\">\n                <svg class=\"ico\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <circle cx=\"12\" cy=\"8\" r=\"4\"></circle>\n                  <path d=\"M4 21c1-4 4-6 8-6s7 2 8 6\"></path>\n                </svg>\n              </span>\n              Parent Login\n            </a>\n            <a class=\"qa\" href=\"/mandatory-disclosure\" data-wb-text-id=\"t5\">\n              <span class=\"ic\" style=\"background: #7b5cd6\">\n                <svg class=\"ico\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path>\n                  <path d=\"M9 12l2 2 4-4\"></path>\n                </svg>\n              </span>\n              Public Disclosure\n            </a>\n          </div>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b4035209a887{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035209a887 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035209a887{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035209a887 a{color: var(--teal);}\n.wb-site .wbi-b4035209a887 svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b4035209a887 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035209a887 *, .wb-site .wbi-b4035209a887 *::before, .wb-site .wbi-b4035209a887 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035209a887 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b4035209a887 .grid{display: grid;\n  gap: 20px;}\n@media print{.wb-site .wbi-b4035209a887{background: #fff}}\n.wb-site .wbi-b4035209a887 .quick{margin-top: -46px;\n  position: relative;\n  z-index: 2;}\n.wb-site .wbi-b4035209a887 .quick .grid{grid-template-columns: repeat(6, minmax(0, 1fr));\n  gap: 14px;}\n@container wb-site (max-width: 1000px){.wb-site .wbi-b4035209a887 .quick .grid{grid-template-columns: repeat(3, minmax(0, 1fr));}}\n@container wb-site (max-width: 520px){.wb-site .wbi-b4035209a887 .quick .grid{grid-template-columns: repeat(2, minmax(0, 1fr));}}\n.wb-site .wbi-b4035209a887 .qa{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 18px;\n  padding: 18px 14px;\n  text-align: center;\n  text-decoration: none;\n  color: var(--ink);\n  box-shadow: var(--shadow);\n  transition: 0.2s;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 14px;\n  cursor: pointer;}\n.wb-site .wbi-b4035209a887 .qa:hover{transform: translateY(-4px);\n  border-color: var(--teal);}\n.wb-site .wbi-b4035209a887 .qa .ic{width: 52px;\n  height: 52px;\n  border-radius: 16px;\n  display: grid;\n  place-items: center;\n  color: #fff;}\n.wb-site .wbi-b4035209a887{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035209a887",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Online Admission"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admission Enquiry"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "School Prospectus"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Book a Campus Visit"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Parent Login"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Public Disclosure"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "ec582bde-42d6-40e1-8be3-4b8c0e04f6e5",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "A school where every child is known, valued and challenged",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"sec\">\n        <div class=\"wrap split\">\n          <div class=\"imgbox\">\n            <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/classroom.svg\" alt=\"Teacher with students in a classroom\" data-wb-media-key=\"m0\">\n            <span class=\"tag\" data-wb-text-id=\"t0\">Since 2001</span>\n          </div>\n          <div>\n            <span class=\"kicker\" data-wb-text-id=\"t1\">About our school</span>\n            <h2 data-wb-text-id=\"t2\">A school where every child is known, valued and challenged</h2>\n            <p class=\"muted\" style=\"font-size: 17px\" data-wb-text-id=\"t3\">\n              Your School Name is a co-educational CBSE school offering classes from Pre-KG to XII on a\n              green 12-acre campus. We combine rigorous academics with arts, sports and values, preparing students to\n              think independently and live responsibly.\n            </p>\n            <div class=\"vm\">\n              <div data-wb-text-id=\"t4\">\n                <b data-wb-text-id=\"t5\">Our vision</b>\n                To nurture confident, compassionate learners who lead with integrity.\n              </div>\n              <div data-wb-text-id=\"t6\">\n                <b data-wb-text-id=\"t7\">Our mission</b>\n                To provide joyful, inquiry-led learning that develops every child’s full potential.\n              </div>\n            </div>\n            <p data-wb-text-id=\"t8\">\n              <b data-wb-text-id=\"t9\">Educational philosophy:</b>\n              learning by doing, guided by caring teachers, in line with NEP 2020 and the CBSE competency-based\n              framework.\n            </p>\n            <div style=\"display: flex; gap: 12px; flex-wrap: wrap\">\n              <a class=\"btn navy\" href=\"/about\" data-wb-text-id=\"t10\">Read more</a>\n              <a class=\"btn light\" href=\"/principal-message\" data-wb-text-id=\"t11\">Principal’s message</a>\n            </div>\n          </div>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b403528aea8f{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403528aea8f *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403528aea8f{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403528aea8f h2{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403528aea8f h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b403528aea8f p{margin: 0 0 1em;}\n.wb-site .wbi-b403528aea8f a{color: var(--teal);}\n.wb-site .wbi-b403528aea8f img{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b403528aea8f :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403528aea8f *, .wb-site .wbi-b403528aea8f *::before, .wb-site .wbi-b403528aea8f *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403528aea8f .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403528aea8f .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b403528aea8f .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b403528aea8f .btn.navy{background: var(--navy);\n  color: #fff;}\n.wb-site .wbi-b403528aea8f .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b403528aea8f .muted{color: var(--muted);}\n.wb-site .wbi-b403528aea8f img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b403528aea8f .btn{display: none !important;}\n.wb-site .wbi-b403528aea8f{background: #fff}}\n.wb-site .wbi-b403528aea8f .sec{padding: clamp(56px, 8cqw, 96px) 0;}\n.wb-site .wbi-b403528aea8f .kicker{display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--teal);\n  font-weight: 800;\n  font-size: 14px;\n  margin-bottom: 10px;}\n.wb-site .wbi-b403528aea8f .kicker::before{content: \"\";\n  width: 22px;\n  height: 3px;\n  border-radius: 2px;\n  background: var(--sun);}\n.wb-site .wbi-b403528aea8f .split{display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: clamp(28px, 5cqw, 64px);\n  align-items: center;}\n@container wb-site (max-width: 860px){.wb-site .wbi-b403528aea8f .split{grid-template-columns: 1fr;}}\n.wb-site .wbi-b403528aea8f .imgbox{border-radius: 24px;\n  overflow: hidden;\n  position: relative;}\n.wb-site .wbi-b403528aea8f .imgbox .art{width: 100%;\n  aspect-ratio: 3/2;\n  height: auto;}\n.wb-site .wbi-b403528aea8f .imgbox .tag{position: absolute;\n  left: 16px;\n  bottom: 16px;\n  background: var(--sun);\n  color: #1b1b1b;\n  padding: 10px 16px;\n  border-radius: 14px;\n  font-weight: 800;\n  font-family: var(--hfont);}\n.wb-site .wbi-b403528aea8f .vm{display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n  margin: 20px 0;}\n.wb-site .wbi-b403528aea8f .vm div{background: var(--bg2);\n  border-radius: 14px;\n  padding: 16px;\n  border-left: 4px solid var(--teal);}\n.wb-site .wbi-b403528aea8f .vm div:last-child{border-color: var(--sun);}\n.wb-site .wbi-b403528aea8f .vm b{font-family: var(--hfont);\n  display: block;\n  margin-bottom: 4px;}\n@container wb-site (max-width: 520px){.wb-site .wbi-b403528aea8f .vm{grid-template-columns: 1fr;}}\n.wb-site .wbi-b403528aea8f{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b403528aea8f",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Since 2001"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "About our school"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "A school where every child is known, valued and challenged"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Your School Name is a co-educational CBSE school offering classes from Pre-KG to XII on a green 12-acre campus. We combine rigorous academics with arts, sports and values, preparing students to think independently and live responsibly."
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "To nurture confident, compassionate learners who lead with integrity."
      },
      {
       "id": "t5",
       "label": "Bold text",
       "value": "Our vision"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "To provide joyful, inquiry-led learning that develops every child’s full potential."
      },
      {
       "id": "t7",
       "label": "Bold text",
       "value": "Our mission"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "learning by doing, guided by caring teachers, in line with NEP 2020 and the CBSE competency-based framework."
      },
      {
       "id": "t9",
       "label": "Bold text",
       "value": "Educational philosophy:"
      },
      {
       "id": "t10",
       "label": "Link",
       "value": "Read more"
      },
      {
       "id": "t11",
       "label": "Link",
       "value": "Principal’s message"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/classroom.svg",
       "alt": "Teacher with students in a classroom"
      }
     ]
    }
   },
   {
    "id": "6384ecac-d33f-4ff4-959b-25fcd483d358",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Two decades of learning, in numbers",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"sec navy\" style=\"padding-block: 64px\">\n        <div class=\"wrap\">\n          <div class=\"head c\">\n            <span class=\"kicker\" data-wb-text-id=\"t0\">School highlights</span>\n            <h2 style=\"color: #fff\" data-wb-text-id=\"t1\">Two decades of learning, in numbers</h2>\n          </div>\n          <div class=\"stats\">\n            <div class=\"stat\">\n              <b data-wb-count=\"25\" data-wb-text-id=\"t2\">25+</b>\n              <span data-wb-text-id=\"t3\">Years of excellence</span>\n            </div>\n            <div class=\"stat\">\n              <b data-wb-count=\"1850\" data-wb-text-id=\"t4\">1,850+</b>\n              <span data-wb-text-id=\"t5\">Students</span>\n            </div>\n            <div class=\"stat\">\n              <b data-wb-count=\"120\" data-wb-text-id=\"t6\">120</b>\n              <span data-wb-text-id=\"t7\">Qualified teachers</span>\n            </div>\n            <div class=\"stat\">\n              <b data-wb-count=\"340\" data-wb-text-id=\"t8\">340+</b>\n              <span data-wb-text-id=\"t9\">Academic awards</span>\n            </div>\n            <div class=\"stat\">\n              <b data-wb-count=\"32\" data-wb-text-id=\"t10\">32</b>\n              <span data-wb-text-id=\"t11\">Campus facilities</span>\n            </div>\n          </div>\n          \n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352c554cf{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352c554cf *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352c554cf{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352c554cf h2{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352c554cf h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b40352c554cf :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352c554cf *, .wb-site .wbi-b40352c554cf *::before, .wb-site .wbi-b40352c554cf *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352c554cf .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352c554cf{background: #fff}}\n.wb-site .wbi-b40352c554cf .sec{padding: clamp(56px, 8cqw, 96px) 0;}\n.wb-site .wbi-b40352c554cf .sec.navy{background: var(--navyband);\n  color: #fff;}\n.wb-site .wbi-b40352c554cf .kicker{display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--teal);\n  font-weight: 800;\n  font-size: 14px;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352c554cf .kicker::before{content: \"\";\n  width: 22px;\n  height: 3px;\n  border-radius: 2px;\n  background: var(--sun);}\n.wb-site .wbi-b40352c554cf .sec.navy .kicker{color: var(--sun);}\n.wb-site .wbi-b40352c554cf .head{max-width: 720px;\n  margin-bottom: 36px;}\n.wb-site .wbi-b40352c554cf .head.c{margin-inline: auto;\n  text-align: center;}\n.wb-site .wbi-b40352c554cf .stats{display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: 16px;}\n@container wb-site (max-width: 860px){.wb-site .wbi-b40352c554cf .stats{grid-template-columns: repeat(2, minmax(0, 1fr));}}\n.wb-site .wbi-b40352c554cf .stat{text-align: center;\n  padding: 22px 10px;\n  border-radius: 18px;\n  background: rgba(255, 255, 255, 0.06);\n  border: 1px solid rgba(255, 255, 255, 0.1);}\n.wb-site .wbi-b40352c554cf .stat b{display: block;\n  font-family: var(--hfont);\n  font-size: clamp(32px, 4cqw, 46px);\n  color: var(--sun);\n  line-height: 1.1;}\n.wb-site .wbi-b40352c554cf .stat span{color: #d3def0;\n  font-weight: 700;\n  font-size: 14px;}\n.wb-site .wbi-b40352c554cf{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352c554cf",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "School highlights"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Two decades of learning, in numbers"
      },
      {
       "id": "t2",
       "label": "Bold text",
       "value": "25+"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Years of excellence"
      },
      {
       "id": "t4",
       "label": "Bold text",
       "value": "1,850+"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Students"
      },
      {
       "id": "t6",
       "label": "Bold text",
       "value": "120"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Qualified teachers"
      },
      {
       "id": "t8",
       "label": "Bold text",
       "value": "340+"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Academic awards"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "32"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "Campus facilities"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "52609852-9c4f-4880-981d-691b1c0662cd",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "A complete CBSE journey from Pre-KG to Class XII",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"sec alt\">\n        <div class=\"wrap\">\n          <div class=\"head\">\n            <span class=\"kicker\" data-wb-text-id=\"t0\">Academic programmes</span>\n            <h2 data-wb-text-id=\"t1\">A complete CBSE journey from Pre-KG to Class XII</h2>\n            <p data-wb-text-id=\"t2\">Each stage is designed around how children learn best at that age.</p>\n          </div>\n          <div class=\"grid\" style=\"grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr))\">\n            <a class=\"prog\" href=\"/programme-kindergarten\" style=\"--c: #f6b93b\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/kg.svg\" alt=\"Kindergarten\" data-wb-media-key=\"m0\">\n              <div class=\"bd\">\n                <span class=\"gr\" data-wb-text-id=\"t3\">Pre-KG – UKG · 3 – 5 years</span>\n                <h3 data-wb-text-id=\"t4\">Kindergarten</h3>\n                <p data-wb-text-id=\"t5\">\n                  Play-based early years programme building language, number sense, motor skills and social confidence.\n                </p>\n                <span class=\"more\" data-wb-text-id=\"t6\">\n                  Explore programme\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </span>\n              </div>\n            </a>\n            <a class=\"prog\" href=\"/programme-primary\" style=\"--c: #0f8b8d\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/classroom.svg\" alt=\"Primary School\" data-wb-media-key=\"m1\">\n              <div class=\"bd\">\n                <span class=\"gr\" data-wb-text-id=\"t7\">Classes I – V · 6 – 10 years</span>\n                <h3 data-wb-text-id=\"t8\">Primary School</h3>\n                <p data-wb-text-id=\"t9\">\n                  Strong foundations in literacy, numeracy and enquiry, aligned with NEP 2020 foundational and\n                  preparatory stages.\n                </p>\n                <span class=\"more\" data-wb-text-id=\"t10\">\n                  Explore programme\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </span>\n              </div>\n            </a>\n            <a class=\"prog\" href=\"/programme-middle\" style=\"--c: #ef6f5e\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/lab.svg\" alt=\"Middle School\" data-wb-media-key=\"m2\">\n              <div class=\"bd\">\n                <span class=\"gr\" data-wb-text-id=\"t11\">Classes VI – VIII · 11 – 13 years</span>\n                <h3 data-wb-text-id=\"t12\">Middle School</h3>\n                <p data-wb-text-id=\"t13\">\n                  Subject depth, experiential projects and skill subjects including coding and AI for young learners.\n                </p>\n                <span class=\"more\" data-wb-text-id=\"t14\">\n                  Explore programme\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </span>\n              </div>\n            </a>\n            <a class=\"prog\" href=\"/programme-secondary\" style=\"--c: #3aa76d\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/library.svg\" alt=\"Secondary School\" data-wb-media-key=\"m3\">\n              <div class=\"bd\">\n                <span class=\"gr\" data-wb-text-id=\"t15\">Classes IX – X · 14 – 15 years</span>\n                <h3 data-wb-text-id=\"t16\">Secondary School</h3>\n                <p data-wb-text-id=\"t17\">Focused board preparation with mentoring, regular practice tests and career orientation.</p>\n                <span class=\"more\" data-wb-text-id=\"t18\">\n                  Explore programme\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </span>\n              </div>\n            </a>\n            <a class=\"prog\" href=\"/programme-senior\" style=\"--c: #12305a\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/computer.svg\" alt=\"Senior Secondary\" data-wb-media-key=\"m4\">\n              <div class=\"bd\">\n                <span class=\"gr\" data-wb-text-id=\"t19\">Classes XI – XII · 16 – 17 years</span>\n                <h3 data-wb-text-id=\"t20\">Senior Secondary</h3>\n                <p data-wb-text-id=\"t21\">\n                  Science, Commerce and Humanities streams with entrance-exam orientation and university counselling.\n                </p>\n                <span class=\"more\" data-wb-text-id=\"t22\">\n                  Explore programme\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </span>\n              </div>\n            </a>\n          </div>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352ae81cb{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352ae81cb *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352ae81cb{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352ae81cb h2, .wb-site .wbi-b40352ae81cb h3{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352ae81cb h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b40352ae81cb h3{font-size: 20px;}\n.wb-site .wbi-b40352ae81cb p{margin: 0 0 1em;}\n.wb-site .wbi-b40352ae81cb a{color: var(--teal);}\n.wb-site .wbi-b40352ae81cb img, .wb-site .wbi-b40352ae81cb svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352ae81cb :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352ae81cb *, .wb-site .wbi-b40352ae81cb *::before, .wb-site .wbi-b40352ae81cb *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352ae81cb .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352ae81cb .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b40352ae81cb img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b40352ae81cb .more{display: none !important;}\n.wb-site .wbi-b40352ae81cb{background: #fff}}\n.wb-site .wbi-b40352ae81cb .sec{padding: clamp(56px, 8cqw, 96px) 0;}\n.wb-site .wbi-b40352ae81cb .sec.alt{background: var(--bg2);}\n.wb-site .wbi-b40352ae81cb .kicker{display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--teal);\n  font-weight: 800;\n  font-size: 14px;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352ae81cb .kicker::before{content: \"\";\n  width: 22px;\n  height: 3px;\n  border-radius: 2px;\n  background: var(--sun);}\n.wb-site .wbi-b40352ae81cb .head{max-width: 720px;\n  margin-bottom: 36px;}\n.wb-site .wbi-b40352ae81cb .head p{color: var(--muted);\n  font-size: 17px;}\n.wb-site .wbi-b40352ae81cb .prog{border-radius: 20px;\n  overflow: hidden;\n  background: var(--card);\n  border: 1px solid var(--line);\n  display: flex;\n  flex-direction: column;\n  transition: 0.2s;\n  text-decoration: none;\n  color: var(--ink);}\n.wb-site .wbi-b40352ae81cb .prog:hover{transform: translateY(-4px);\n  box-shadow: var(--shadow);}\n.wb-site .wbi-b40352ae81cb .prog .art{aspect-ratio: 16/10;\n  width: 100%;\n  height: auto;}\n.wb-site .wbi-b40352ae81cb .prog .bd{padding: 18px 20px 20px;\n  border-top: 5px solid var(--c);\n  flex: 1;\n  display: flex;\n  flex-direction: column;}\n.wb-site .wbi-b40352ae81cb .prog .gr{font-size: 13px;\n  font-weight: 800;\n  color: var(--c);}\n.wb-site .wbi-b40352ae81cb .prog p{color: var(--muted);\n  font-size: 15px;\n  flex: 1;}\n.wb-site .wbi-b40352ae81cb .more{font-weight: 800;\n  color: var(--teal);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 14px;}\n.wb-site .wbi-b40352ae81cb{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352ae81cb",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Academic programmes"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "A complete CBSE journey from Pre-KG to Class XII"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Each stage is designed around how children learn best at that age."
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Pre-KG – UKG · 3 – 5 years"
      },
      {
       "id": "t4",
       "label": "Subheading",
       "value": "Kindergarten"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Play-based early years programme building language, number sense, motor skills and social confidence."
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Explore programme"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Classes I – V · 6 – 10 years"
      },
      {
       "id": "t8",
       "label": "Subheading",
       "value": "Primary School"
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "Strong foundations in literacy, numeracy and enquiry, aligned with NEP 2020 foundational and preparatory stages."
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Explore programme"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "Classes VI – VIII · 11 – 13 years"
      },
      {
       "id": "t12",
       "label": "Subheading",
       "value": "Middle School"
      },
      {
       "id": "t13",
       "label": "Paragraph",
       "value": "Subject depth, experiential projects and skill subjects including coding and AI for young learners."
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "Explore programme"
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Classes IX – X · 14 – 15 years"
      },
      {
       "id": "t16",
       "label": "Subheading",
       "value": "Secondary School"
      },
      {
       "id": "t17",
       "label": "Paragraph",
       "value": "Focused board preparation with mentoring, regular practice tests and career orientation."
      },
      {
       "id": "t18",
       "label": "Text",
       "value": "Explore programme"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "Classes XI – XII · 16 – 17 years"
      },
      {
       "id": "t20",
       "label": "Subheading",
       "value": "Senior Secondary"
      },
      {
       "id": "t21",
       "label": "Paragraph",
       "value": "Science, Commerce and Humanities streams with entrance-exam orientation and university counselling."
      },
      {
       "id": "t22",
       "label": "Text",
       "value": "Explore programme"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/kg.svg",
       "alt": "Kindergarten"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/classroom.svg",
       "alt": "Primary School"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/lab.svg",
       "alt": "Middle School"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/library.svg",
       "alt": "Secondary School"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/computer.svg",
       "alt": "Senior Secondary"
      }
     ]
    }
   },
   {
    "id": "48cc53cb-8f7d-49c8-b6b3-a315fcaa34ee",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Why families choose GIS",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"sec\">\n        <div class=\"wrap\">\n          <div class=\"head c\">\n            <span class=\"kicker\" data-wb-text-id=\"t0\">Why choose us</span>\n            <h2 data-wb-text-id=\"t1\">Why families choose GIS</h2>\n          </div>\n          <div class=\"why\">\n            <div>\n              <span class=\"ic\" style=\"background: #12305a\">\n                <svg class=\"ico\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M4 4h7a3 3 0 013 3v13a2 2 0 00-2-2H4zM20 4h-5a3 3 0 00-3 3\"></path>\n                  <path d=\"M20 4v14h-6\"></path>\n                </svg>\n              </span>\n              <h3 data-wb-text-id=\"t2\">CBSE curriculum</h3>\n              <p data-wb-text-id=\"t3\">Competency-based learning aligned with NEP 2020.</p>\n            </div>\n            <div>\n              <span class=\"ic\" style=\"background: #0f8b8d\">\n                <svg class=\"ico\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <circle cx=\"9\" cy=\"8\" r=\"3.5\"></circle>\n                  <circle cx=\"17\" cy=\"9\" r=\"2.5\"></circle>\n                  <path d=\"M2 20c.8-3.5 3.5-5 7-5s6.2 1.5 7 5M15 14.5c3 0 5 1.5 6 4.5\"></path>\n                </svg>\n              </span>\n              <h3 data-wb-text-id=\"t4\">Experienced faculty</h3>\n              <p data-wb-text-id=\"t5\">Qualified teachers with regular professional training.</p>\n            </div>\n            <div>\n              <span class=\"ic\" style=\"background: #f6b93b\">\n                <svg class=\"ico\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1\"></rect>\n                  <path d=\"M8 20h8M12 16v4\"></path>\n                </svg>\n              </span>\n              <h3 data-wb-text-id=\"t6\">Smart classrooms</h3>\n              <p data-wb-text-id=\"t7\">Interactive panels and digital content in every room.</p>\n            </div>\n            <div>\n              <span class=\"ic\" style=\"background: #ef6f5e\">\n                <svg class=\"ico\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z\"></path>\n                </svg>\n              </span>\n              <h3 data-wb-text-id=\"t8\">Individual attention</h3>\n              <p data-wb-text-id=\"t9\">Mentor groups and learning support for every child.</p>\n            </div>\n            <div>\n              <span class=\"ic\" style=\"background: #3aa76d\">\n                <svg class=\"ico\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <circle cx=\"12\" cy=\"12\" r=\"9\"></circle>\n                  <path d=\"M12 7l4 3-1.5 5h-5L8 10z\"></path>\n                </svg>\n              </span>\n              <h3 data-wb-text-id=\"t10\">Sports &amp; activities</h3>\n              <p data-wb-text-id=\"t11\">Football, cricket, swimming, athletics, chess and more.</p>\n            </div>\n            <div>\n              <span class=\"ic\" style=\"background: #7b5cd6\">\n                <svg class=\"ico\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path>\n                  <path d=\"M9 12l2 2 4-4\"></path>\n                </svg>\n              </span>\n              <h3 data-wb-text-id=\"t12\">Safe campus</h3>\n              <p data-wb-text-id=\"t13\">CCTV, trained staff, GPS buses and a full-time nurse.</p>\n            </div>\n            <div>\n              <span class=\"ic\" style=\"background: #0f8b8d\">\n                <svg class=\"ico\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M9 3h6M10 3v6L4 19a1 1 0 001 2h14a1 1 0 001-2l-6-10V3\"></path>\n                  <path d=\"M7 15h10\"></path>\n                </svg>\n              </span>\n              <h3 data-wb-text-id=\"t14\">Science &amp; computer labs</h3>\n              <p data-wb-text-id=\"t15\">Hands-on experiments and coding from Class III.</p>\n            </div>\n            <div>\n              <span class=\"ic\" style=\"background: #f6b93b\">\n                <svg class=\"ico\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z\"></path>\n                </svg>\n              </span>\n              <h3 data-wb-text-id=\"t16\">Creative learning</h3>\n              <p data-wb-text-id=\"t17\">Projects, field trips, art, music and dance.</p>\n            </div>\n          </div>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352f98896{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352f98896 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352f98896{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352f98896 h2, .wb-site .wbi-b40352f98896 h3{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352f98896 h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b40352f98896 h3{font-size: 20px;}\n.wb-site .wbi-b40352f98896 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352f98896 svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352f98896 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352f98896 *, .wb-site .wbi-b40352f98896 *::before, .wb-site .wbi-b40352f98896 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352f98896 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352f98896{background: #fff}}\n.wb-site .wbi-b40352f98896 .sec{padding: clamp(56px, 8cqw, 96px) 0;}\n.wb-site .wbi-b40352f98896 .kicker{display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--teal);\n  font-weight: 800;\n  font-size: 14px;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352f98896 .kicker::before{content: \"\";\n  width: 22px;\n  height: 3px;\n  border-radius: 2px;\n  background: var(--sun);}\n.wb-site .wbi-b40352f98896 .head{max-width: 720px;\n  margin-bottom: 36px;}\n.wb-site .wbi-b40352f98896 .head.c{margin-inline: auto;\n  text-align: center;}\n.wb-site .wbi-b40352f98896 .why{display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 16px;}\n@container wb-site (max-width: 1000px){.wb-site .wbi-b40352f98896 .why{grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 520px){.wb-site .wbi-b40352f98896 .why{grid-template-columns: 1fr;}}\n.wb-site .wbi-b40352f98896 .why div{background: var(--card);\n  border-radius: 18px;\n  padding: 22px;\n  border: 1px solid var(--line);}\n.wb-site .wbi-b40352f98896 .why .ic{width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  display: grid;\n  place-items: center;\n  margin-bottom: 12px;\n  color: #fff;}\n.wb-site .wbi-b40352f98896 .why h3{font-size: 17px;}\n.wb-site .wbi-b40352f98896 .why p{font-size: 14px;\n  color: var(--muted);\n  margin: 0;}\n.wb-site .wbi-b40352f98896{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352f98896",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Why choose us"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Why families choose GIS"
      },
      {
       "id": "t2",
       "label": "Subheading",
       "value": "CBSE curriculum"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Competency-based learning aligned with NEP 2020."
      },
      {
       "id": "t4",
       "label": "Subheading",
       "value": "Experienced faculty"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Qualified teachers with regular professional training."
      },
      {
       "id": "t6",
       "label": "Subheading",
       "value": "Smart classrooms"
      },
      {
       "id": "t7",
       "label": "Paragraph",
       "value": "Interactive panels and digital content in every room."
      },
      {
       "id": "t8",
       "label": "Subheading",
       "value": "Individual attention"
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "Mentor groups and learning support for every child."
      },
      {
       "id": "t10",
       "label": "Subheading",
       "value": "Sports & activities"
      },
      {
       "id": "t11",
       "label": "Paragraph",
       "value": "Football, cricket, swimming, athletics, chess and more."
      },
      {
       "id": "t12",
       "label": "Subheading",
       "value": "Safe campus"
      },
      {
       "id": "t13",
       "label": "Paragraph",
       "value": "CCTV, trained staff, GPS buses and a full-time nurse."
      },
      {
       "id": "t14",
       "label": "Subheading",
       "value": "Science & computer labs"
      },
      {
       "id": "t15",
       "label": "Paragraph",
       "value": "Hands-on experiments and coding from Class III."
      },
      {
       "id": "t16",
       "label": "Subheading",
       "value": "Creative learning"
      },
      {
       "id": "t17",
       "label": "Paragraph",
       "value": "Projects, field trips, art, music and dance."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "43137faa-57ab-421f-b908-20bbcea17f78",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Spaces designed for curiosity",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"sec alt\">\n        <div class=\"wrap\">\n          <div class=\"head\">\n            <span class=\"kicker\" data-wb-text-id=\"t0\">Infrastructure &amp; facilities</span>\n            <h2 data-wb-text-id=\"t1\">Spaces designed for curiosity</h2>\n          </div>\n          <div class=\"grid facg\">\n            <a class=\"fac\" href=\"/infrastructure\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/classroom.svg\" alt=\"Smart classrooms\" data-wb-media-key=\"m0\">\n              <div>\n                <b data-wb-text-id=\"t2\">Smart classrooms</b>\n                <span data-wb-text-id=\"t3\">Interactive panels in all 64 classrooms</span>\n              </div>\n            </a>\n            <a class=\"fac\" href=\"/infrastructure\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/lab.svg\" alt=\"Science laboratories\" data-wb-media-key=\"m1\">\n              <div>\n                <b data-wb-text-id=\"t4\">Science laboratories</b>\n                <span data-wb-text-id=\"t5\">Physics, chemistry and biology labs</span>\n              </div>\n            </a>\n            <a class=\"fac\" href=\"/infrastructure\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/computer.svg\" alt=\"Computer laboratories\" data-wb-media-key=\"m2\">\n              <div>\n                <b data-wb-text-id=\"t6\">Computer laboratories</b>\n                <span data-wb-text-id=\"t7\">Two labs · 80 systems · robotics kits</span>\n              </div>\n            </a>\n            <a class=\"fac\" href=\"/infrastructure\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/library.svg\" alt=\"Library\" data-wb-media-key=\"m3\">\n              <div>\n                <b data-wb-text-id=\"t8\">Library</b>\n                <span data-wb-text-id=\"t9\">14,000+ books and digital resources</span>\n              </div>\n            </a>\n            <a class=\"fac\" href=\"/infrastructure\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/sports.svg\" alt=\"Sports facilities\" data-wb-media-key=\"m4\">\n              <div>\n                <b data-wb-text-id=\"t10\">Sports facilities</b>\n                <span data-wb-text-id=\"t11\">Football turf, courts, pool, indoor games</span>\n              </div>\n            </a>\n            <a class=\"fac\" href=\"/infrastructure\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/auditorium.svg\" alt=\"Auditorium\" data-wb-media-key=\"m5\">\n              <div>\n                <b data-wb-text-id=\"t12\">Auditorium</b>\n                <span data-wb-text-id=\"t13\">600-seat air-conditioned auditorium</span>\n              </div>\n            </a>\n            <a class=\"fac\" href=\"/infrastructure\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/bus.svg\" alt=\"School transportation\" data-wb-media-key=\"m6\">\n              <div>\n                <b data-wb-text-id=\"t14\">School transportation</b>\n                <span data-wb-text-id=\"t15\">GPS-enabled buses on 14 routes</span>\n              </div>\n            </a>\n            <a class=\"fac\" href=\"/infrastructure\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/arts.svg\" alt=\"Arts &amp; music\" data-wb-media-key=\"m7\">\n              <div>\n                <b data-wb-text-id=\"t16\">Arts &amp; music</b>\n                <span data-wb-text-id=\"t17\">Studios for art, dance and music</span>\n              </div>\n            </a>\n          </div>\n          <p style=\"margin-top: 22px\"><a class=\"btn navy\" href=\"/infrastructure\" data-wb-text-id=\"t18\">View all facilities</a></p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352f25ad3{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352f25ad3 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352f25ad3{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352f25ad3 h2{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352f25ad3 h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b40352f25ad3 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352f25ad3 a{color: var(--teal);}\n.wb-site .wbi-b40352f25ad3 img{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352f25ad3 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352f25ad3 *, .wb-site .wbi-b40352f25ad3 *::before, .wb-site .wbi-b40352f25ad3 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352f25ad3 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352f25ad3 .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b40352f25ad3 .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b40352f25ad3 .btn.navy{background: var(--navy);\n  color: #fff;}\n.wb-site .wbi-b40352f25ad3 .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b40352f25ad3 img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b40352f25ad3 .btn{display: none !important;}\n.wb-site .wbi-b40352f25ad3{background: #fff}}\n.wb-site .wbi-b40352f25ad3 .sec{padding: clamp(56px, 8cqw, 96px) 0;}\n.wb-site .wbi-b40352f25ad3 .sec.alt{background: var(--bg2);}\n.wb-site .wbi-b40352f25ad3 .kicker{display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--teal);\n  font-weight: 800;\n  font-size: 14px;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352f25ad3 .kicker::before{content: \"\";\n  width: 22px;\n  height: 3px;\n  border-radius: 2px;\n  background: var(--sun);}\n.wb-site .wbi-b40352f25ad3 .head{max-width: 720px;\n  margin-bottom: 36px;}\n.wb-site .wbi-b40352f25ad3 .fac{position: relative;\n  border-radius: 20px;\n  overflow: hidden;\n  min-height: 220px;\n  display: flex;\n  align-items: flex-end;\n  color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352f25ad3 .fac .art{position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;}\n.wb-site .wbi-b40352f25ad3 .fac::after{content: \"\";\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(transparent 40%, rgba(10, 22, 44, 0.85));}\n.wb-site .wbi-b40352f25ad3 .fac div{position: relative;\n  z-index: 1;\n  padding: 18px;}\n.wb-site .wbi-b40352f25ad3 .fac b{font-family: var(--hfont);\n  font-size: 18px;\n  display: block;}\n.wb-site .wbi-b40352f25ad3 .fac span{font-size: 13px;\n  opacity: 0.85;}\n.wb-site .wbi-b40352f25ad3 .facg{grid-template-columns: repeat(4, minmax(0, 1fr));}\n@container wb-site (max-width: 1000px){.wb-site .wbi-b40352f25ad3 .facg{grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 520px){.wb-site .wbi-b40352f25ad3 .facg{grid-template-columns: 1fr;}}\n.wb-site .wbi-b40352f25ad3{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352f25ad3",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Infrastructure & facilities"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Spaces designed for curiosity"
      },
      {
       "id": "t2",
       "label": "Bold text",
       "value": "Smart classrooms"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Interactive panels in all 64 classrooms"
      },
      {
       "id": "t4",
       "label": "Bold text",
       "value": "Science laboratories"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Physics, chemistry and biology labs"
      },
      {
       "id": "t6",
       "label": "Bold text",
       "value": "Computer laboratories"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Two labs · 80 systems · robotics kits"
      },
      {
       "id": "t8",
       "label": "Bold text",
       "value": "Library"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "14,000+ books and digital resources"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "Sports facilities"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "Football turf, courts, pool, indoor games"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "Auditorium"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "600-seat air-conditioned auditorium"
      },
      {
       "id": "t14",
       "label": "Bold text",
       "value": "School transportation"
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "GPS-enabled buses on 14 routes"
      },
      {
       "id": "t16",
       "label": "Bold text",
       "value": "Arts & music"
      },
      {
       "id": "t17",
       "label": "Text",
       "value": "Studios for art, dance and music"
      },
      {
       "id": "t18",
       "label": "Link",
       "value": "View all facilities"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/classroom.svg",
       "alt": "Smart classrooms"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/lab.svg",
       "alt": "Science laboratories"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/computer.svg",
       "alt": "Computer laboratories"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/library.svg",
       "alt": "Library"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/sports.svg",
       "alt": "Sports facilities"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/auditorium.svg",
       "alt": "Auditorium"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/bus.svg",
       "alt": "School transportation"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/arts.svg",
       "alt": "Arts & music"
      }
     ]
    }
   },
   {
    "id": "52ad7a4b-f661-44fa-8e54-823e16b9c0da",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Seven simple steps to join us",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"sec\">\n        <div class=\"wrap\">\n          <div class=\"head c\">\n            <span class=\"kicker\" data-wb-text-id=\"t0\">Admission process</span>\n            <h2 data-wb-text-id=\"t1\">Seven simple steps to join us</h2>\n            <p data-wb-text-id=\"t2\">Track every step online through the Parent Portal.</p>\n          </div>\n          <div class=\"steps\">\n            <div>\n              <b data-wb-text-id=\"t3\">Enquiry</b>\n              <span data-wb-text-id=\"t4\">Share your interest</span>\n            </div>\n            <div>\n              <b data-wb-text-id=\"t5\">Online Application</b>\n              <span data-wb-text-id=\"t6\">Fill the form online</span>\n            </div>\n            <div>\n              <b data-wb-text-id=\"t7\">Document Verification</b>\n              <span data-wb-text-id=\"t8\">Upload &amp; verify</span>\n            </div>\n            <div>\n              <b data-wb-text-id=\"t9\">Admission Review</b>\n              <span data-wb-text-id=\"t10\">Review &amp; interaction</span>\n            </div>\n            <div>\n              <b data-wb-text-id=\"t11\">Approval</b>\n              <span data-wb-text-id=\"t12\">Seat offered</span>\n            </div>\n            <div>\n              <b data-wb-text-id=\"t13\">Fee Payment</b>\n              <span data-wb-text-id=\"t14\">Pay securely</span>\n            </div>\n            <div>\n              <b data-wb-text-id=\"t15\">Confirmation</b>\n              <span data-wb-text-id=\"t16\">Welcome aboard</span>\n            </div>\n          </div>\n          <div style=\"display: flex; gap: 12px; justify-content: center; margin-top: 36px; flex-wrap: wrap\">\n            <a class=\"btn sun\" href=\"/apply-online\" data-wb-text-id=\"t17\">Apply Now</a>\n            <a class=\"btn light\" href=\"/admission-enquiry\" data-wb-text-id=\"t18\">Admission Enquiry</a>\n          </div>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b403528cc657{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403528cc657 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403528cc657{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403528cc657 h2{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403528cc657 h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b403528cc657 p{margin: 0 0 1em;}\n.wb-site .wbi-b403528cc657 a{color: var(--teal);}\n.wb-site .wbi-b403528cc657 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403528cc657 *, .wb-site .wbi-b403528cc657 *::before, .wb-site .wbi-b403528cc657 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403528cc657 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403528cc657 .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b403528cc657 .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b403528cc657 .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b403528cc657 .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n@media print{.wb-site .wbi-b403528cc657 .btn{display: none !important;}\n.wb-site .wbi-b403528cc657{background: #fff}}\n.wb-site .wbi-b403528cc657 .sec{padding: clamp(56px, 8cqw, 96px) 0;}\n.wb-site .wbi-b403528cc657 .kicker{display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--teal);\n  font-weight: 800;\n  font-size: 14px;\n  margin-bottom: 10px;}\n.wb-site .wbi-b403528cc657 .kicker::before{content: \"\";\n  width: 22px;\n  height: 3px;\n  border-radius: 2px;\n  background: var(--sun);}\n.wb-site .wbi-b403528cc657 .head{max-width: 720px;\n  margin-bottom: 36px;}\n.wb-site .wbi-b403528cc657 .head.c{margin-inline: auto;\n  text-align: center;}\n.wb-site .wbi-b403528cc657 .head p{color: var(--muted);\n  font-size: 17px;}\n.wb-site .wbi-b403528cc657 .steps{display: grid;\n  grid-template-columns: repeat(7, minmax(0, 1fr));\n  gap: 10px;\n  counter-reset: s;\n  position: relative;}\n.wb-site .wbi-b403528cc657 .steps div{text-align: center;\n  position: relative;}\n.wb-site .wbi-b403528cc657 .steps div::before{counter-increment: s;\n  content: counter(s);\n  display: grid;\n  place-items: center;\n  width: 54px;\n  height: 54px;\n  margin: 0 auto 10px;\n  border-radius: 50%;\n  background: var(--card);\n  border: 3px solid var(--teal);\n  font-family: var(--hfont);\n  font-weight: 800;\n  font-size: 20px;\n  color: var(--teal);\n  position: relative;\n  z-index: 1;}\n.wb-site .wbi-b403528cc657 .steps div:nth-child(n + 5)::before{border-color: var(--sun);\n  color: #b37a00;}\n.wb-site .wbi-b403528cc657 .steps div:last-child::before{background: var(--teal);\n  color: #fff;\n  content: \"✓\";}\n.wb-site .wbi-b403528cc657 .steps div:not(:last-child)::after{content: \"\";\n  position: absolute;\n  top: 27px;\n  left: calc(50% + 27px);\n  right: calc(-50% + 27px);\n  height: 3px;\n  background: var(--line);}\n.wb-site .wbi-b403528cc657 .steps b{font-family: var(--hfont);\n  font-size: 14px;\n  display: block;}\n.wb-site .wbi-b403528cc657 .steps span{font-size: 12.5px;\n  color: var(--muted);}\n@container wb-site (max-width: 900px){.wb-site .wbi-b403528cc657 .steps{grid-template-columns: 1fr;\n    gap: 0;}\n.wb-site .wbi-b403528cc657 .steps div{display: grid;\n    grid-template-columns: 54px 1fr;\n    gap: 14px;\n    text-align: left;\n    padding-bottom: 18px;}\n.wb-site .wbi-b403528cc657 .steps div::before{margin: 0;\n    grid-row: span 2;}\n.wb-site .wbi-b403528cc657 .steps div:not(:last-child)::after{left: 26px;\n    right: auto;\n    width: 3px;\n    top: 54px;\n    bottom: 0;\n    height: auto;}}\n.wb-site .wbi-b403528cc657{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b403528cc657",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Admission process"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Seven simple steps to join us"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Track every step online through the Parent Portal."
      },
      {
       "id": "t3",
       "label": "Bold text",
       "value": "Enquiry"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Share your interest"
      },
      {
       "id": "t5",
       "label": "Bold text",
       "value": "Online Application"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "Fill the form online"
      },
      {
       "id": "t7",
       "label": "Bold text",
       "value": "Document Verification"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Upload & verify"
      },
      {
       "id": "t9",
       "label": "Bold text",
       "value": "Admission Review"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Review & interaction"
      },
      {
       "id": "t11",
       "label": "Bold text",
       "value": "Approval"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Seat offered"
      },
      {
       "id": "t13",
       "label": "Bold text",
       "value": "Fee Payment"
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "Pay securely"
      },
      {
       "id": "t15",
       "label": "Bold text",
       "value": "Confirmation"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "Welcome aboard"
      },
      {
       "id": "t17",
       "label": "Link",
       "value": "Apply Now"
      },
      {
       "id": "t18",
       "label": "Link",
       "value": "Admission Enquiry"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "4b973d7a-1a84-4a91-b702-fc86efe71579",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Home block 9",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"sec alt\">\n        <div class=\"wrap princ\">\n          <div class=\"ph\">\n            <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/principal.svg\" alt=\"Principal portrait\" data-wb-media-key=\"m0\">\n          </div>\n          <div>\n            <span class=\"kicker\" data-wb-text-id=\"t0\">From the principal’s desk</span>\n            <blockquote data-wb-text-id=\"t1\">\n              Education at our school is about more than marks. We want every child to leave our gates curious, kind and\n              confident – ready to shape a future we cannot yet imagine.\n            </blockquote>\n            <div class=\"sig\" data-wb-text-id=\"t2\">Lakshmi Varma</div>\n            <b data-wb-text-id=\"t3\">Dr. Lakshmi Varma</b>\n            <div class=\"muted\" data-wb-text-id=\"t4\">Principal</div>\n            <a class=\"btn navy\" style=\"margin-top: 20px\" href=\"/principal-message\" data-wb-text-id=\"t5\">Read full message</a>\n          </div>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352c236bb{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352c236bb *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352c236bb{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352c236bb a{color: var(--teal);}\n.wb-site .wbi-b40352c236bb img{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352c236bb :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352c236bb *, .wb-site .wbi-b40352c236bb *::before, .wb-site .wbi-b40352c236bb *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352c236bb .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352c236bb .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b40352c236bb .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b40352c236bb .btn.navy{background: var(--navy);\n  color: #fff;}\n.wb-site .wbi-b40352c236bb .muted{color: var(--muted);}\n.wb-site .wbi-b40352c236bb img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b40352c236bb .btn{display: none !important;}\n.wb-site .wbi-b40352c236bb{background: #fff}}\n.wb-site .wbi-b40352c236bb .sec{padding: clamp(56px, 8cqw, 96px) 0;}\n.wb-site .wbi-b40352c236bb .sec.alt{background: var(--bg2);}\n.wb-site .wbi-b40352c236bb .kicker{display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--teal);\n  font-weight: 800;\n  font-size: 14px;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352c236bb .kicker::before{content: \"\";\n  width: 22px;\n  height: 3px;\n  border-radius: 2px;\n  background: var(--sun);}\n.wb-site .wbi-b40352c236bb .princ{display: grid;\n  grid-template-columns: 340px 1fr;\n  gap: 48px;\n  align-items: center;}\n.wb-site .wbi-b40352c236bb .princ .ph{border-radius: 24px;\n  overflow: hidden;\n  border: 8px solid var(--card);\n  box-shadow: var(--shadow);}\n.wb-site .wbi-b40352c236bb .princ .ph .art{aspect-ratio: 4/5;\n  height: auto;\n  width: 100%;}\n.wb-site .wbi-b40352c236bb .princ blockquote{margin: 0;\n  font-size: clamp(18px, 2cqw, 22px);\n  line-height: 1.55;\n  font-family: var(--hfont);\n  font-weight: 400;}\n.wb-site .wbi-b40352c236bb .princ blockquote::before{content: \"\\201C\";\n  display: block;\n  font-size: 80px;\n  line-height: 0.6;\n  color: var(--sun);\n  font-family: Georgia, serif;}\n.wb-site .wbi-b40352c236bb .sig{font-family: \"Caveat\", cursive;\n  font-size: 34px;\n  color: var(--teal);\n  margin-top: 16px;\n  line-height: 1;}\n@container wb-site (max-width: 860px){.wb-site .wbi-b40352c236bb .princ{grid-template-columns: 1fr;}\n.wb-site .wbi-b40352c236bb .princ .ph{max-width: 300px;}}\n.wb-site .wbi-b40352c236bb{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}\n.wb-site .wbi-b40352c236bb .sig{font-family:var(--hfont);font-style:italic;font-weight:600;font-size:24px}",
     "scope": "wbi-b40352c236bb",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "From the principal’s desk"
      },
      {
       "id": "t1",
       "label": "Quote",
       "value": "Education at our school is about more than marks. We want every child to leave our gates curious, kind and confident – ready to shape a future we cannot yet imagine."
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "Lakshmi Varma"
      },
      {
       "id": "t3",
       "label": "Bold text",
       "value": "Dr. Lakshmi Varma"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Principal"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Read full message"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/principal.svg",
       "alt": "Principal portrait"
      }
     ]
    }
   },
   {
    "id": "3398ff8e-1a8d-490e-9751-075dd1b9f465",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Proud moments from 2025–26",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"sec\">\n        <div class=\"wrap\">\n          <div class=\"head\">\n            <span class=\"kicker\" data-wb-text-id=\"t0\">Student achievements</span>\n            <h2 data-wb-text-id=\"t1\">Proud moments from 2025–26</h2>\n            <p data-wb-text-id=\"t2\">A few of the results our students are proud of.</p>\n          </div>\n          <div class=\"ach\">\n            <div style=\"background: #12305a\">\n              <svg class=\"ico\" width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M8 4h8v5a4 4 0 01-8 0z\"></path>\n                <path d=\"M8 6H4a3 3 0 003 4M16 6h4a3 3 0 01-3 4M12 13v4M8 21h8M9 17h6\"></path>\n              </svg>\n              <b data-wb-text-id=\"t3\">98.6%</b>\n              <h3 data-wb-text-id=\"t4\">Academic</h3>\n              <p data-wb-text-id=\"t5\">Class XII pass percentage with 42 distinctions.</p>\n            </div>\n            <div style=\"background: #0f8b8d\">\n              <svg class=\"ico\" width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <circle cx=\"12\" cy=\"12\" r=\"9\"></circle>\n                <path d=\"M12 7l4 3-1.5 5h-5L8 10z\"></path>\n              </svg>\n              <b data-wb-text-id=\"t6\">24</b>\n              <h3 data-wb-text-id=\"t7\">Sports</h3>\n              <p data-wb-text-id=\"t8\">District &amp; state medals in athletics and football.</p>\n            </div>\n            <div style=\"background: #ef6f5e\">\n              <svg class=\"ico\" width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M9 18V5l11-2v13\"></path>\n                <circle cx=\"6\" cy=\"18\" r=\"3\"></circle>\n                <circle cx=\"17\" cy=\"16\" r=\"3\"></circle>\n              </svg>\n              <b data-wb-text-id=\"t9\">17</b>\n              <h3 data-wb-text-id=\"t10\">Cultural</h3>\n              <p data-wb-text-id=\"t11\">Prizes at the CBSE Kerala Sahodaya Kalotsavam.</p>\n            </div>\n            <div style=\"background: #c98a12\">\n              <svg class=\"ico\" width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path>\n              </svg>\n              <b data-wb-text-id=\"t12\">11</b>\n              <h3 data-wb-text-id=\"t13\">Competitions</h3>\n              <p data-wb-text-id=\"t14\">Olympiad, quiz and robotics national finalists.</p>\n            </div>\n          </div>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352d34c4b{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352d34c4b *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352d34c4b{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352d34c4b h2, .wb-site .wbi-b40352d34c4b h3{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352d34c4b h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b40352d34c4b h3{font-size: 20px;}\n.wb-site .wbi-b40352d34c4b p{margin: 0 0 1em;}\n.wb-site .wbi-b40352d34c4b svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352d34c4b :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352d34c4b *, .wb-site .wbi-b40352d34c4b *::before, .wb-site .wbi-b40352d34c4b *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352d34c4b .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352d34c4b{background: #fff}}\n.wb-site .wbi-b40352d34c4b .sec{padding: clamp(56px, 8cqw, 96px) 0;}\n.wb-site .wbi-b40352d34c4b .kicker{display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--teal);\n  font-weight: 800;\n  font-size: 14px;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352d34c4b .kicker::before{content: \"\";\n  width: 22px;\n  height: 3px;\n  border-radius: 2px;\n  background: var(--sun);}\n.wb-site .wbi-b40352d34c4b .head{max-width: 720px;\n  margin-bottom: 36px;}\n.wb-site .wbi-b40352d34c4b .head p{color: var(--muted);\n  font-size: 17px;}\n.wb-site .wbi-b40352d34c4b .ach{display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 16px;}\n@container wb-site (max-width: 1000px){.wb-site .wbi-b40352d34c4b .ach{grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 520px){.wb-site .wbi-b40352d34c4b .ach{grid-template-columns: 1fr;}}\n.wb-site .wbi-b40352d34c4b .ach div{border-radius: 20px;\n  padding: 24px;\n  color: #fff;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352d34c4b .ach b{font-family: var(--hfont);\n  font-size: 40px;\n  display: block;\n  line-height: 1;}\n.wb-site .wbi-b40352d34c4b .ach h3{font-size: 17px;\n  margin: 10px 0 6px;}\n.wb-site .wbi-b40352d34c4b .ach p{font-size: 14px;\n  opacity: 0.9;\n  margin: 0;}\n.wb-site .wbi-b40352d34c4b .ach .ico{position: absolute;\n  right: 14px;\n  top: 14px;\n  opacity: 0.35;}\n.wb-site .wbi-b40352d34c4b{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352d34c4b",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Student achievements"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Proud moments from 2025–26"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "A few of the results our students are proud of."
      },
      {
       "id": "t3",
       "label": "Bold text",
       "value": "98.6%"
      },
      {
       "id": "t4",
       "label": "Subheading",
       "value": "Academic"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Class XII pass percentage with 42 distinctions."
      },
      {
       "id": "t6",
       "label": "Bold text",
       "value": "24"
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Sports"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "District & state medals in athletics and football."
      },
      {
       "id": "t9",
       "label": "Bold text",
       "value": "17"
      },
      {
       "id": "t10",
       "label": "Subheading",
       "value": "Cultural"
      },
      {
       "id": "t11",
       "label": "Paragraph",
       "value": "Prizes at the CBSE Kerala Sahodaya Kalotsavam."
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "11"
      },
      {
       "id": "t13",
       "label": "Subheading",
       "value": "Competitions"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Olympiad, quiz and robotics national finalists."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "e05d054c-74e7-4a53-9831-2d24528820e9",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "What’s happening at school",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"sec alt\">\n        <div class=\"wrap\">\n          <div style=\"display: flex; justify-content: space-between; align-items: end; gap: 20px; flex-wrap: wrap\" class=\"head\">\n            <div>\n              <span class=\"kicker\" data-wb-text-id=\"t0\">Latest news &amp; events</span>\n              <h2 style=\"margin: 0\" data-wb-text-id=\"t1\">What’s happening at school</h2>\n            </div>\n            <a class=\"btn light\" href=\"/news-events\" data-wb-text-id=\"t2\">All news</a>\n          </div>\n          <div class=\"grid g3\" data-wb-school-news=\"3\">\n            <article class=\"news\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/lab.svg\" alt=\"Annual Science Exhibition &quot;Curiosity 2026&quot;\" data-wb-media-key=\"m0\">\n              <div class=\"bd\">\n                <div class=\"meta\">\n                  <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-item=\"category\" data-wb-text-id=\"t3\">Event</span>\n                  <span><svg class=\"ico\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                      <rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"></rect>\n                      <path d=\"M3 10h18M8 3v4M16 3v4\"></path>\n                    </svg> <span data-wb-school-item=\"date\" data-wb-text-id=\"t4\">5 Dec 2026</span></span>\n                </div>\n                <h3 data-wb-school-item=\"title\" data-wb-text-id=\"t5\">Annual Science Exhibition \"Curiosity 2026\"</h3>\n                <p data-wb-school-item=\"text\" data-wb-text-id=\"t6\">Students from Classes VI–XII presented 120+ working models on renewable energy, water conservation and\n                  robotics.</p>\n                <a class=\"more\" style=\"min-height: 44px\" href=\"/news-events\" data-wb-text-id=\"t7\">\n                  Read more\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </a>\n              </div>\n            </article>\n            <article class=\"news\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/sports.svg\" alt=\"Inter-School Football Champions\" data-wb-media-key=\"m1\">\n              <div class=\"bd\">\n                <div class=\"meta\">\n                  <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-item=\"category\" data-wb-text-id=\"t8\">Sports</span>\n                  <span><svg class=\"ico\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                      <rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"></rect>\n                      <path d=\"M3 10h18M8 3v4M16 3v4\"></path>\n                    </svg> <span data-wb-school-item=\"date\" data-wb-text-id=\"t9\">22 Nov 2026</span></span>\n                </div>\n                <h3 data-wb-school-item=\"title\" data-wb-text-id=\"t10\">Inter-School Football Champions</h3>\n                <p data-wb-school-item=\"text\" data-wb-text-id=\"t11\">Our Under-14 team won the district inter-school football tournament held at the Kaloor stadium\n                  grounds.</p>\n                <a class=\"more\" style=\"min-height: 44px\" href=\"/news-events\" data-wb-text-id=\"t12\">\n                  Read more\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </a>\n              </div>\n            </article>\n            <article class=\"news\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/campus.svg\" alt=\"Admissions for 2027–28 Now Open\" data-wb-media-key=\"m2\">\n              <div class=\"bd\">\n                <div class=\"meta\">\n                  <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-item=\"category\" data-wb-text-id=\"t13\">Admissions</span>\n                  <span><svg class=\"ico\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                      <rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"></rect>\n                      <path d=\"M3 10h18M8 3v4M16 3v4\"></path>\n                    </svg> <span data-wb-school-item=\"date\" data-wb-text-id=\"t14\">1 Nov 2026</span></span>\n                </div>\n                <h3 data-wb-school-item=\"title\" data-wb-text-id=\"t15\">Admissions for 2027–28 Now Open</h3>\n                <p data-wb-school-item=\"text\" data-wb-text-id=\"t16\">Online applications are open for Pre-KG to Class IX and Class XI. Book a campus visit to meet our\n                  teachers.</p>\n                <a class=\"more\" style=\"min-height: 44px\" href=\"/news-events\" data-wb-text-id=\"t17\">\n                  Read more\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </a>\n              </div>\n            </article>\n          </div>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352a8029a{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352a8029a *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352a8029a{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352a8029a h2, .wb-site .wbi-b40352a8029a h3{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352a8029a h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b40352a8029a h3{font-size: 20px;}\n.wb-site .wbi-b40352a8029a p{margin: 0 0 1em;}\n.wb-site .wbi-b40352a8029a a{color: var(--teal);}\n.wb-site .wbi-b40352a8029a img, .wb-site .wbi-b40352a8029a svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352a8029a :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352a8029a *, .wb-site .wbi-b40352a8029a *::before, .wb-site .wbi-b40352a8029a *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352a8029a .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352a8029a .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b40352a8029a .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b40352a8029a .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b40352a8029a .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b40352a8029a .g3{grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));}\n.wb-site .wbi-b40352a8029a .pill{display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 3px 10px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;}\n.wb-site .wbi-b40352a8029a img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b40352a8029a .btn, .wb-site .wbi-b40352a8029a .more{display: none !important;}\n.wb-site .wbi-b40352a8029a{background: #fff}}\n.wb-site .wbi-b40352a8029a .sec{padding: clamp(56px, 8cqw, 96px) 0;}\n.wb-site .wbi-b40352a8029a .sec.alt{background: var(--bg2);}\n.wb-site .wbi-b40352a8029a .kicker{display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--teal);\n  font-weight: 800;\n  font-size: 14px;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352a8029a .kicker::before{content: \"\";\n  width: 22px;\n  height: 3px;\n  border-radius: 2px;\n  background: var(--sun);}\n.wb-site .wbi-b40352a8029a .head{max-width: 720px;\n  margin-bottom: 36px;}\n.wb-site .wbi-b40352a8029a .more{font-weight: 800;\n  color: var(--teal);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 14px;}\n.wb-site .wbi-b40352a8029a .news{background: var(--card);\n  border-radius: 20px;\n  overflow: hidden;\n  border: 1px solid var(--line);\n  display: flex;\n  flex-direction: column;}\n.wb-site .wbi-b40352a8029a .news .art{aspect-ratio: 16/9;\n  width: 100%;\n  height: auto;}\n.wb-site .wbi-b40352a8029a .news .bd{padding: 18px 20px;\n  flex: 1;\n  display: flex;\n  flex-direction: column;}\n.wb-site .wbi-b40352a8029a .news .meta{display: flex;\n  gap: 10px;\n  align-items: center;\n  font-size: 13px;\n  color: var(--muted);\n  margin-bottom: 8px;}\n.wb-site .wbi-b40352a8029a .news h3{font-size: 18px;}\n.wb-site .wbi-b40352a8029a .news p{color: var(--muted);\n  font-size: 14.5px;\n  flex: 1;}\n.wb-site .wbi-b40352a8029a{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352a8029a",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Latest news & events"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "What’s happening at school"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "All news"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "Event"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "5 Dec 2026"
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Annual Science Exhibition \"Curiosity 2026\""
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Students from Classes VI–XII presented 120+ working models on renewable energy, water conservation and robotics."
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Read more"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Sports"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "22 Nov 2026"
      },
      {
       "id": "t10",
       "label": "Subheading",
       "value": "Inter-School Football Champions"
      },
      {
       "id": "t11",
       "label": "Paragraph",
       "value": "Our Under-14 team won the district inter-school football tournament held at the Kaloor stadium grounds."
      },
      {
       "id": "t12",
       "label": "Link",
       "value": "Read more"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "Admissions"
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "1 Nov 2026"
      },
      {
       "id": "t15",
       "label": "Subheading",
       "value": "Admissions for 2027–28 Now Open"
      },
      {
       "id": "t16",
       "label": "Paragraph",
       "value": "Online applications are open for Pre-KG to Class IX and Class XI. Book a campus visit to meet our teachers."
      },
      {
       "id": "t17",
       "label": "Link",
       "value": "Read more"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/lab.svg",
       "alt": "Annual Science Exhibition \"Curiosity 2026\""
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/sports.svg",
       "alt": "Inter-School Football Champions"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/campus.svg",
       "alt": "Admissions for 2027–28 Now Open"
      }
     ]
    }
   },
   {
    "id": "ee38a273-22b5-42c9-ade3-aed8cfb2852f",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Life on campus",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"sec\">\n        <div class=\"wrap\">\n          <div class=\"head\">\n            <span class=\"kicker\" data-wb-text-id=\"t0\">School gallery</span>\n            <h2 data-wb-text-id=\"t1\">Life on campus</h2>\n          </div>\n          <div class=\"galbox\">\n            <div class=\"gtabs\" data-wb-filter-chips=\"school-gallery\">\n              <button type=\"button\" data-wb-filter-chip=\"\" aria-pressed=\"true\" data-wb-text-id=\"t2\">All</button>\n              <button type=\"button\" data-wb-filter-chip=\"Campus\" aria-pressed=\"false\" data-wb-text-id=\"t3\">Campus</button>\n              <button type=\"button\" data-wb-filter-chip=\"Classroom\" aria-pressed=\"false\" data-wb-text-id=\"t4\">Classroom</button>\n              <button type=\"button\" data-wb-filter-chip=\"Annual Day\" aria-pressed=\"false\" data-wb-text-id=\"t5\">Annual Day</button>\n              <button type=\"button\" data-wb-filter-chip=\"Sports Day\" aria-pressed=\"false\" data-wb-text-id=\"t6\">Sports Day</button>\n              <button type=\"button\" data-wb-filter-chip=\"Cultural\" aria-pressed=\"false\" data-wb-text-id=\"t7\">Cultural</button>\n              <button type=\"button\" data-wb-filter-chip=\"Trips\" aria-pressed=\"false\" data-wb-text-id=\"t8\">Trips</button>\n              \n            </div>\n            <div class=\"gal\" data-wb-filter=\"school-gallery\" data-wb-lightbox=\"\">\n              <figure data-wb-filter-item=\"Campus\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/campus.svg\" alt=\"Campus photographs\" data-wb-media-key=\"m0\">\n                <span data-wb-text-id=\"t9\">Campus photographs</span>\n              </figure>\n              <figure data-wb-filter-item=\"Classroom\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/classroom.svg\" alt=\"Classroom activities\" data-wb-media-key=\"m1\">\n                <span data-wb-text-id=\"t10\">Classroom activities</span>\n              </figure>\n              <figure data-wb-filter-item=\"Annual Day\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/annual.svg\" alt=\"Annual day\" data-wb-media-key=\"m2\">\n                <span data-wb-text-id=\"t11\">Annual day</span>\n              </figure>\n              <figure data-wb-filter-item=\"Sports Day\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/sports.svg\" alt=\"Sports day\" data-wb-media-key=\"m3\">\n                <span data-wb-text-id=\"t12\">Sports day</span>\n              </figure>\n              <figure data-wb-filter-item=\"Cultural\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/arts.svg\" alt=\"Cultural programmes\" data-wb-media-key=\"m4\">\n                <span data-wb-text-id=\"t13\">Cultural programmes</span>\n              </figure>\n              <figure data-wb-filter-item=\"Trips\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/trip.svg\" alt=\"Educational trips\" data-wb-media-key=\"m5\">\n                <span data-wb-text-id=\"t14\">Educational trips</span>\n              </figure>\n              <figure data-wb-filter-item=\"Classroom\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/lab.svg\" alt=\"Science exhibition\" data-wb-media-key=\"m6\">\n                <span data-wb-text-id=\"t15\">Science exhibition</span>\n              </figure>\n              <figure data-wb-filter-item=\"Classroom\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/library.svg\" alt=\"Reading week\" data-wb-media-key=\"m7\">\n                <span data-wb-text-id=\"t16\">Reading week</span>\n              </figure>\n            </div>\n          </div>\n          <p style=\"margin-top: 20px\"><a class=\"btn navy\" href=\"/gallery\" data-wb-text-id=\"t17\">Open full gallery</a></p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352ea9b1e{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352ea9b1e *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352ea9b1e{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352ea9b1e h2{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352ea9b1e h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b40352ea9b1e p{margin: 0 0 1em;}\n.wb-site .wbi-b40352ea9b1e a{color: var(--teal);}\n.wb-site .wbi-b40352ea9b1e img{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352ea9b1e button{font: inherit;\n  color: inherit;}\n.wb-site .wbi-b40352ea9b1e :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352ea9b1e *, .wb-site .wbi-b40352ea9b1e *::before, .wb-site .wbi-b40352ea9b1e *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352ea9b1e .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352ea9b1e .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b40352ea9b1e .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b40352ea9b1e .btn.navy{background: var(--navy);\n  color: #fff;}\n.wb-site .wbi-b40352ea9b1e img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b40352ea9b1e .btn{display: none !important;}\n.wb-site .wbi-b40352ea9b1e{background: #fff}}\n.wb-site .wbi-b40352ea9b1e .sec{padding: clamp(56px, 8cqw, 96px) 0;}\n.wb-site .wbi-b40352ea9b1e .kicker{display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--teal);\n  font-weight: 800;\n  font-size: 14px;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352ea9b1e .kicker::before{content: \"\";\n  width: 22px;\n  height: 3px;\n  border-radius: 2px;\n  background: var(--sun);}\n.wb-site .wbi-b40352ea9b1e .head{max-width: 720px;\n  margin-bottom: 36px;}\n.wb-site .wbi-b40352ea9b1e .gtabs{display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-bottom: 22px;}\n.wb-site .wbi-b40352ea9b1e .gtabs button{min-height: 40px;\n  padding: 8px 16px;\n  border-radius: 999px;\n  border: 1.5px solid var(--line);\n  background: var(--card);\n  font-weight: 800;\n  cursor: pointer;\n  font-size: 14px;}\n.wb-site .wbi-b40352ea9b1e .gal{display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  grid-auto-rows: 200px;\n  gap: 12px;}\n@container wb-site (max-width: 760px){.wb-site .wbi-b40352ea9b1e .gal{grid-template-columns: repeat(2, minmax(0, 1fr));\n    grid-auto-rows: 140px;}}\n.wb-site .wbi-b40352ea9b1e{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}\n.wb-site .wbi-b40352ea9b1e .gal figure{margin:0;border-radius:16px;overflow:hidden;cursor:zoom-in;position:relative}\n.wb-site .wbi-b40352ea9b1e .gal figure .art{width:100%;height:100%;object-fit:cover}\n.wb-site .wbi-b40352ea9b1e .gal figure span{position:absolute;left:10px;bottom:10px;background:rgba(10,22,44,.75);color:#fff;font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px}\n.wb-site .wbi-b40352ea9b1e .gtabs button[aria-pressed=true]{background:var(--navy);color:#fff;border-color:var(--navy)}",
     "scope": "wbi-b40352ea9b1e",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "School gallery"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Life on campus"
      },
      {
       "id": "t2",
       "label": "Button",
       "value": "All"
      },
      {
       "id": "t3",
       "label": "Button",
       "value": "Campus"
      },
      {
       "id": "t4",
       "label": "Button",
       "value": "Classroom"
      },
      {
       "id": "t5",
       "label": "Button",
       "value": "Annual Day"
      },
      {
       "id": "t6",
       "label": "Button",
       "value": "Sports Day"
      },
      {
       "id": "t7",
       "label": "Button",
       "value": "Cultural"
      },
      {
       "id": "t8",
       "label": "Button",
       "value": "Trips"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Campus photographs"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Classroom activities"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "Annual day"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Sports day"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "Cultural programmes"
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "Educational trips"
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Science exhibition"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "Reading week"
      },
      {
       "id": "t17",
       "label": "Link",
       "value": "Open full gallery"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/campus.svg",
       "alt": "Campus photographs"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/classroom.svg",
       "alt": "Classroom activities"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/annual.svg",
       "alt": "Annual day"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/sports.svg",
       "alt": "Sports day"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/arts.svg",
       "alt": "Cultural programmes"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/trip.svg",
       "alt": "Educational trips"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/lab.svg",
       "alt": "Science exhibition"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/library.svg",
       "alt": "Reading week"
      }
     ]
    }
   },
   {
    "id": "c28e3e11-b031-4b10-ac15-c4aad00d88c9",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "What parents tell us",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"sec alt\">\n        <div class=\"wrap\">\n          <div class=\"head\">\n            <span class=\"kicker\" data-wb-text-id=\"t0\">Parent testimonials</span>\n            <h2 data-wb-text-id=\"t1\">What parents tell us</h2>\n            <p>\n              \n            </p>\n          </div>\n          <div class=\"car\" data-wb-scroller=\"\">\n            <div class=\"tcard\">\n              <div class=\"stars\">\n                <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path>\n                </svg>\n              </div>\n              <p data-wb-text-id=\"t2\">\n                The teachers know my daughter’s strengths and gently push her where she needs it. The online admission\n                was simple and quick.\n              </p>\n              <div class=\"who\">\n                <span class=\"av\" style=\"background: #0f8b8d\" data-wb-text-id=\"t3\">S</span>\n                <span>\n                  <b data-wb-text-id=\"t4\">Sample Parent A</b>\n                  <br>\n                  <small class=\"muted\" data-wb-text-id=\"t5\">Parent of a Class III student</small>\n                </span>\n              </div>\n            </div>\n            <div class=\"tcard\">\n              <div class=\"stars\">\n                <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path>\n                </svg>\n              </div>\n              <p data-wb-text-id=\"t6\">\n                We moved back from Dubai mid-year. The admissions team handled everything online, including document\n                verification, before we even arrived.\n              </p>\n              <div class=\"who\">\n                <span class=\"av\" style=\"background: #ef6f5e\" data-wb-text-id=\"t7\">S</span>\n                <span>\n                  <b data-wb-text-id=\"t8\">Sample Parent B</b>\n                  <br>\n                  <small class=\"muted\" data-wb-text-id=\"t9\">Parent of a Class VII student</small>\n                </span>\n              </div>\n            </div>\n            <div class=\"tcard\">\n              <div class=\"stars\">\n                <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path>\n                </svg>\n              </div>\n              <p data-wb-text-id=\"t10\">\n                My son loves the science labs and the football coaching. Regular updates on the parent portal keep us\n                informed.\n              </p>\n              <div class=\"who\">\n                <span class=\"av\" style=\"background: #12305a\" data-wb-text-id=\"t11\">S</span>\n                <span>\n                  <b data-wb-text-id=\"t12\">Sample Parent C</b>\n                  <br>\n                  <small class=\"muted\" data-wb-text-id=\"t13\">Parent of a Class IX student</small>\n                </span>\n              </div>\n            </div>\n            <div class=\"tcard\">\n              <div class=\"stars\">\n                <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path></svg><svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path>\n                </svg>\n              </div>\n              <p data-wb-text-id=\"t14\">A warm kindergarten with lots of play and real care. Our child settled in within the first week.</p>\n              <div class=\"who\">\n                <span class=\"av\" style=\"background: #3aa76d\" data-wb-text-id=\"t15\">S</span>\n                <span>\n                  <b data-wb-text-id=\"t16\">Sample Parent D</b>\n                  <br>\n                  <small class=\"muted\" data-wb-text-id=\"t17\">Parent of a UKG student</small>\n                </span>\n              </div>\n            </div>\n          </div>\n          <div class=\"carnav\">\n            <button aria-label=\"Previous\" type=\"button\" data-wb-scroll=\"-1\">\n              <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M19 12H5M11 6l-6 6 6 6\"></path>\n              </svg>\n            </button>\n            <button aria-label=\"Next\" type=\"button\" data-wb-scroll=\"1\">\n              <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n              </svg>\n            </button>\n          </div>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352ff34a0{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352ff34a0 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352ff34a0{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352ff34a0 h2{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352ff34a0 h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b40352ff34a0 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352ff34a0 svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352ff34a0 button{font: inherit;\n  color: inherit;}\n.wb-site .wbi-b40352ff34a0 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352ff34a0 *, .wb-site .wbi-b40352ff34a0 *::before, .wb-site .wbi-b40352ff34a0 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352ff34a0 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352ff34a0 .muted{color: var(--muted);}\n@media print{.wb-site .wbi-b40352ff34a0{background: #fff}}\n.wb-site .wbi-b40352ff34a0 .sec{padding: clamp(56px, 8cqw, 96px) 0;}\n.wb-site .wbi-b40352ff34a0 .sec.alt{background: var(--bg2);}\n.wb-site .wbi-b40352ff34a0 .kicker{display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--teal);\n  font-weight: 800;\n  font-size: 14px;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352ff34a0 .kicker::before{content: \"\";\n  width: 22px;\n  height: 3px;\n  border-radius: 2px;\n  background: var(--sun);}\n.wb-site .wbi-b40352ff34a0 .head{max-width: 720px;\n  margin-bottom: 36px;}\n.wb-site .wbi-b40352ff34a0 .head p{color: var(--muted);\n  font-size: 17px;}\n.wb-site .wbi-b40352ff34a0 .tcard .stars svg{fill: currentColor;}\n.wb-site .wbi-b40352ff34a0 .car{display: flex;\n  gap: 18px;\n  overflow-x: auto;\n  scroll-snap-type: x mandatory;\n  padding-bottom: 10px;\n  scrollbar-width: none;}\n.wb-site .wbi-b40352ff34a0 .car::-webkit-scrollbar{display: none;}\n.wb-site .wbi-b40352ff34a0 .tcard{flex: 0 0 min(100%, 400px);\n  scroll-snap-align: start;\n  background: var(--card);\n  border-radius: 20px;\n  padding: 26px;\n  border: 1px solid var(--line);}\n.wb-site .wbi-b40352ff34a0 .tcard .stars{color: var(--sun);\n  display: flex;\n  gap: 2px;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352ff34a0 .tcard p{font-size: 16px;}\n.wb-site .wbi-b40352ff34a0 .tcard .who{display: flex;\n  gap: 12px;\n  align-items: center;\n  margin-top: 16px;}\n.wb-site .wbi-b40352ff34a0 .tcard .av{width: 46px;\n  height: 46px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  color: #fff;\n  font-weight: 800;\n  font-family: var(--hfont);}\n.wb-site .wbi-b40352ff34a0 .carnav{display: flex;\n  gap: 10px;\n  justify-content: flex-end;\n  margin-top: 14px;}\n.wb-site .wbi-b40352ff34a0 .carnav button{width: 46px;\n  height: 46px;\n  border-radius: 50%;\n  border: 1.5px solid var(--line);\n  background: var(--card);\n  cursor: pointer;\n  display: grid;\n  place-items: center;}\n.wb-site .wbi-b40352ff34a0 .who{display: flex;\n  gap: 8px;\n  align-items: center;\n  line-height: 1.2;}\n.wb-site .wbi-b40352ff34a0 .who small{display: block;\n  color: var(--muted);\n  font-size: 12px;}\n.wb-site .wbi-b40352ff34a0 .av{width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: var(--teal);\n  color: #fff;\n  display: grid;\n  place-items: center;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 14px;\n  flex: none;}\n.wb-site .wbi-b40352ff34a0{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352ff34a0",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Parent testimonials"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "What parents tell us"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "The teachers know my daughter’s strengths and gently push her where she needs it. The online admission was simple and quick."
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "S"
      },
      {
       "id": "t4",
       "label": "Bold text",
       "value": "Sample Parent A"
      },
      {
       "id": "t5",
       "label": "Small text",
       "value": "Parent of a Class III student"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "We moved back from Dubai mid-year. The admissions team handled everything online, including document verification, before we even arrived."
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "S"
      },
      {
       "id": "t8",
       "label": "Bold text",
       "value": "Sample Parent B"
      },
      {
       "id": "t9",
       "label": "Small text",
       "value": "Parent of a Class VII student"
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "My son loves the science labs and the football coaching. Regular updates on the parent portal keep us informed."
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "S"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "Sample Parent C"
      },
      {
       "id": "t13",
       "label": "Small text",
       "value": "Parent of a Class IX student"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "A warm kindergarten with lots of play and real care. Our child settled in within the first week."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "S"
      },
      {
       "id": "t16",
       "label": "Bold text",
       "value": "Sample Parent D"
      },
      {
       "id": "t17",
       "label": "Small text",
       "value": "Parent of a UKG student"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "5bb3fac2-7799-4158-9b95-48800ee06e3e",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Give Your Child the Right Start for a Brighter Future.",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"sec\">\n        <div class=\"wrap\">\n          <div class=\"ctab\">\n            <div style=\"position: relative; z-index: 1\">\n              <h2 data-wb-text-id=\"t0\">Give Your Child the Right Start for a Brighter Future.</h2>\n              <p style=\"color: #d9f3f2; font-size: 17px\" data-wb-text-id=\"t1\">\n                Seats are limited for 2027–28. Apply online in about 15 minutes or talk to our admissions team.\n              </p>\n            </div>\n            <div class=\"acts\">\n              <a href=\"/apply-online\" data-wb-text-id=\"t2\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M9 3h6l1 2h3v16H5V5h3z\"></path>\n                  <path d=\"M9 12l2 2 4-4\"></path>\n                </svg>\n                Apply Online\n              </a>\n              <a href=\"/admission-enquiry\" data-wb-text-id=\"t3\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z\"></path>\n                </svg>\n                Request a Callback\n              </a>\n              <a href=\"/book-campus-visit\" data-wb-text-id=\"t4\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"></rect>\n                  <path d=\"M3 10h18M8 3v4M16 3v4\"></path>\n                </svg>\n                Book a School Visit\n              </a>\n              <a href=\"/contact\" data-wb-text-id=\"t5\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"></rect>\n                  <path d=\"M3 7l9 6 9-6\"></path>\n                </svg>\n                Contact Admission Office\n              </a>\n            </div>\n          </div>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b403529aed4b{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403529aed4b *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403529aed4b{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403529aed4b h2{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403529aed4b h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b403529aed4b p{margin: 0 0 1em;}\n.wb-site .wbi-b403529aed4b a{color: var(--teal);}\n.wb-site .wbi-b403529aed4b svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b403529aed4b :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403529aed4b *, .wb-site .wbi-b403529aed4b *::before, .wb-site .wbi-b403529aed4b *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403529aed4b .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b403529aed4b{background: #fff}}\n.wb-site .wbi-b403529aed4b .sec{padding: clamp(56px, 8cqw, 96px) 0;}\n.wb-site .wbi-b403529aed4b .ctab{background: var(--teal);\n  color: #fff;\n  border-radius: 28px;\n  padding: clamp(28px, 5cqw, 56px);\n  display: grid;\n  grid-template-columns: 1.2fr 1fr;\n  gap: 32px;\n  align-items: center;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b403529aed4b .ctab h2{color: #fff;}\n.wb-site .wbi-b403529aed4b .ctab .acts{display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n  position: relative;\n  z-index: 1;}\n@container wb-site (max-width: 860px){.wb-site .wbi-b403529aed4b .ctab{grid-template-columns: 1fr;}}\n@container wb-site (max-width: 420px){.wb-site .wbi-b403529aed4b .ctab .acts{grid-template-columns: 1fr;}}\n.wb-site .wbi-b403529aed4b{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b403529aed4b",
     "texts": [
      {
       "id": "t0",
       "label": "Heading",
       "value": "Give Your Child the Right Start for a Brighter Future."
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Seats are limited for 2027–28. Apply online in about 15 minutes or talk to our admissions team."
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Apply Online"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Request a Callback"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Book a School Visit"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Contact Admission Office"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "about": [
   {
    "id": "1f0b786f-7bcb-40f2-bbb9-5137ab0bc48e",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "About the School",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a></div>\n          <h1 data-wb-text-id=\"t1\">About the School</h1>\n          <p data-wb-text-id=\"t2\">A CBSE co-educational school in Kochi, nurturing learners since 2001 (sample content).</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352750602{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352750602 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352750602{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352750602 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352750602 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352750602 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352750602 a{color: var(--teal);}\n.wb-site .wbi-b40352750602 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352750602 *, .wb-site .wbi-b40352750602 *::before, .wb-site .wbi-b40352750602 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352750602 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352750602{background: #fff}}\n.wb-site .wbi-b40352750602 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352750602 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352750602 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b40352750602 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352750602 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352750602 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352750602{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352750602",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "About the School"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "A CBSE co-educational school in Kochi, nurturing learners since 2001 (sample content)."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "ac9bbd91-c1ce-4826-a992-8f1babcfb9b6",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Our story",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">About Us</h4>\n            <a href=\"/about\" class=\"on\" data-wb-text-id=\"t1\">About the School</a>\n            <a href=\"/vision-mission\" class=\"\" data-wb-text-id=\"t2\">Vision &amp; Mission</a>\n            <a href=\"/principal-message\" class=\"\" data-wb-text-id=\"t3\">Principal’s Message</a>\n            <a href=\"/school-management\" class=\"\" data-wb-text-id=\"t4\">School Management</a>\n            <a href=\"/faculty\" class=\"\" data-wb-text-id=\"t5\">Faculty</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"imgbox\" style=\"margin-bottom: 24px\">\n            <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/campus.svg\" alt=\"\" data-wb-media-key=\"m0\">\n          </div>\n          <h2 data-wb-text-id=\"t6\">Our story</h2>\n          <p data-wb-text-id=\"t7\">\n            Your School Name began in 2001 with 120 students and a simple belief: children learn best\n            when they feel safe, seen and inspired. Today the school serves more than 1,800 students from Pre-KG to\n            Class XII.\n          </p>\n          <p data-wb-text-id=\"t8\">\n            Our 12-acre campus has smart classrooms, modern laboratories, a large library, sports grounds and an\n            auditorium. Teachers work in small mentor groups so that every child receives individual attention.\n          </p>\n          <div class=\"grid g3\" style=\"margin: 24px 0\">\n            <div class=\"card\" style=\"padding: 16px\">\n              <small class=\"muted\" data-wb-text-id=\"t9\">Affiliation</small>\n              <br>\n              <b data-wb-text-id=\"t10\">CBSE, New Delhi (sample no.)</b>\n            </div>\n            <div class=\"card\" style=\"padding: 16px\">\n              <small class=\"muted\" data-wb-text-id=\"t11\">Classes</small>\n              <br>\n              <b data-wb-text-id=\"t12\">Pre-KG to Class XII</b>\n            </div>\n            <div class=\"card\" style=\"padding: 16px\">\n              <small class=\"muted\" data-wb-text-id=\"t13\">Medium</small>\n              <br>\n              <b data-wb-text-id=\"t14\">English</b>\n            </div>\n            <div class=\"card\" style=\"padding: 16px\">\n              <small class=\"muted\" data-wb-text-id=\"t15\">Type</small>\n              <br>\n              <b data-wb-text-id=\"t16\">Co-educational, day school</b>\n            </div>\n            <div class=\"card\" style=\"padding: 16px\">\n              <small class=\"muted\" data-wb-text-id=\"t17\">Campus</small>\n              <br>\n              <b data-wb-text-id=\"t18\">12 acres, Kakkanad</b>\n            </div>\n            <div class=\"card\" style=\"padding: 16px\">\n              <small class=\"muted\" data-wb-text-id=\"t19\">Languages</small>\n              <br>\n              <b data-wb-text-id=\"t20\">English, Malayalam, Hindi, French</b>\n            </div>\n          </div>\n          <h3 data-wb-text-id=\"t21\">Core values</h3>\n          <ul>\n            <li data-wb-text-id=\"t22\">\n              <b data-wb-text-id=\"t23\">Integrity</b>\n              – doing the right thing, always.\n            </li>\n            <li data-wb-text-id=\"t24\">\n              <b data-wb-text-id=\"t25\">Curiosity</b>\n              – asking questions and seeking answers.\n            </li>\n            <li data-wb-text-id=\"t26\">\n              <b data-wb-text-id=\"t27\">Compassion</b>\n              – caring for people and the planet.\n            </li>\n            <li data-wb-text-id=\"t28\">\n              <b data-wb-text-id=\"t29\">Excellence</b>\n              – giving our best in everything.\n            </li>\n          </ul>\n          <p class=\"sample\" data-wb-text-id=\"t30\">All school information on this page is sample content</p>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b4035235e732{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035235e732 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035235e732{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035235e732 h2, .wb-site .wbi-b4035235e732 h3, .wb-site .wbi-b4035235e732 h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b4035235e732 h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b4035235e732 h3{font-size: 20px;}\n.wb-site .wbi-b4035235e732 p{margin: 0 0 1em;}\n.wb-site .wbi-b4035235e732 a{color: var(--teal);}\n.wb-site .wbi-b4035235e732 img{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b4035235e732 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035235e732 *, .wb-site .wbi-b4035235e732 *::before, .wb-site .wbi-b4035235e732 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035235e732 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b4035235e732 .sample{display: inline-block;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--muted);\n  background: var(--bg2);\n  border: 1px dashed var(--line);\n  border-radius: 6px;\n  padding: 2px 8px;}\n.wb-site .wbi-b4035235e732 .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b4035235e732 .g3{grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));}\n.wb-site .wbi-b4035235e732 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b4035235e732 .muted{color: var(--muted);}\n.wb-site .wbi-b4035235e732 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b4035235e732 img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b4035235e732{background: #fff}}\n.wb-site .wbi-b4035235e732 .imgbox{border-radius: 24px;\n  overflow: hidden;\n  position: relative;}\n.wb-site .wbi-b4035235e732 .imgbox .art{width: 100%;\n  aspect-ratio: 3/2;\n  height: auto;}\n.wb-site .wbi-b4035235e732 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b4035235e732 .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b4035235e732 .side{order: 2;}}\n.wb-site .wbi-b4035235e732 .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b4035235e732 .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b4035235e732 .side a.on, .wb-site .wbi-b4035235e732 .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b4035235e732 .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b4035235e732 .prose{max-width: 860px;}\n.wb-site .wbi-b4035235e732 .prose h2{font-size: 28px;\n  margin-top: 8px;}\n.wb-site .wbi-b4035235e732 .prose h3{margin-top: 28px;}\n.wb-site .wbi-b4035235e732 .prose ul{padding-left: 20px;}\n.wb-site .wbi-b4035235e732 .prose li{margin-bottom: 6px;}\n.wb-site .wbi-b4035235e732{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035235e732",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "About Us"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "About the School"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Vision & Mission"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Principal’s Message"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "School Management"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Faculty"
      },
      {
       "id": "t6",
       "label": "Heading",
       "value": "Our story"
      },
      {
       "id": "t7",
       "label": "Paragraph",
       "value": "Your School Name began in 2001 with 120 students and a simple belief: children learn best when they feel safe, seen and inspired. Today the school serves more than 1,800 students from Pre-KG to Class XII."
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Our 12-acre campus has smart classrooms, modern laboratories, a large library, sports grounds and an auditorium. Teachers work in small mentor groups so that every child receives individual attention."
      },
      {
       "id": "t9",
       "label": "Small text",
       "value": "Affiliation"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "CBSE, New Delhi (sample no.)"
      },
      {
       "id": "t11",
       "label": "Small text",
       "value": "Classes"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "Pre-KG to Class XII"
      },
      {
       "id": "t13",
       "label": "Small text",
       "value": "Medium"
      },
      {
       "id": "t14",
       "label": "Bold text",
       "value": "English"
      },
      {
       "id": "t15",
       "label": "Small text",
       "value": "Type"
      },
      {
       "id": "t16",
       "label": "Bold text",
       "value": "Co-educational, day school"
      },
      {
       "id": "t17",
       "label": "Small text",
       "value": "Campus"
      },
      {
       "id": "t18",
       "label": "Bold text",
       "value": "12 acres, Kakkanad"
      },
      {
       "id": "t19",
       "label": "Small text",
       "value": "Languages"
      },
      {
       "id": "t20",
       "label": "Bold text",
       "value": "English, Malayalam, Hindi, French"
      },
      {
       "id": "t21",
       "label": "Subheading",
       "value": "Core values"
      },
      {
       "id": "t22",
       "label": "List item",
       "value": "– doing the right thing, always."
      },
      {
       "id": "t23",
       "label": "Bold text",
       "value": "Integrity"
      },
      {
       "id": "t24",
       "label": "List item",
       "value": "– asking questions and seeking answers."
      },
      {
       "id": "t25",
       "label": "Bold text",
       "value": "Curiosity"
      },
      {
       "id": "t26",
       "label": "List item",
       "value": "– caring for people and the planet."
      },
      {
       "id": "t27",
       "label": "Bold text",
       "value": "Compassion"
      },
      {
       "id": "t28",
       "label": "List item",
       "value": "– giving our best in everything."
      },
      {
       "id": "t29",
       "label": "Bold text",
       "value": "Excellence"
      },
      {
       "id": "t30",
       "label": "Paragraph",
       "value": "All school information on this page is sample content"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/campus.svg"
      }
     ]
    }
   }
  ],
  "vision-mission": [
   {
    "id": "c95d0a5e-b7b8-450e-bd65-c28abd005a22",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Vision and Mission",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/about\" data-wb-text-id=\"t1\">About Us</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Vision and Mission</h1>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352ee7055{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352ee7055 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352ee7055{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352ee7055 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352ee7055 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352ee7055 a{color: var(--teal);}\n.wb-site .wbi-b40352ee7055 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352ee7055 *, .wb-site .wbi-b40352ee7055 *::before, .wb-site .wbi-b40352ee7055 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352ee7055 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352ee7055{background: #fff}}\n.wb-site .wbi-b40352ee7055 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352ee7055 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352ee7055 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352ee7055 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352ee7055 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352ee7055{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352ee7055",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "About Us"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Vision and Mission"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "37726a4b-2f7a-457d-86fe-8fb39bddb38d",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Vision",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">About Us</h4>\n            <a href=\"/about\" class=\"\" data-wb-text-id=\"t1\">About the School</a>\n            <a href=\"/vision-mission\" class=\"on\" data-wb-text-id=\"t2\">Vision &amp; Mission</a>\n            <a href=\"/principal-message\" class=\"\" data-wb-text-id=\"t3\">Principal’s Message</a>\n            <a href=\"/school-management\" class=\"\" data-wb-text-id=\"t4\">School Management</a>\n            <a href=\"/faculty\" class=\"\" data-wb-text-id=\"t5\">Faculty</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"grid g2\">\n            <div class=\"card\" style=\"border-top: 5px solid var(--teal)\">\n              <h2 data-wb-text-id=\"t6\">Vision</h2>\n              <p style=\"font-size: 18px\" data-wb-text-id=\"t7\">\n                To nurture confident, compassionate and creative learners who lead with integrity and contribute\n                meaningfully to society.\n              </p>\n            </div>\n            <div class=\"card\" style=\"border-top: 5px solid var(--sun)\">\n              <h2 data-wb-text-id=\"t8\">Mission</h2>\n              <ul>\n                <li data-wb-text-id=\"t9\">Provide joyful, inquiry-led learning aligned with CBSE and NEP 2020.</li>\n                <li data-wb-text-id=\"t10\">Develop each child’s intellectual, physical, emotional and social potential.</li>\n                <li data-wb-text-id=\"t11\">Foster respect for Indian culture and global citizenship.</li>\n                <li data-wb-text-id=\"t12\">Partner with parents as co-educators.</li>\n              </ul>\n            </div>\n          </div>\n          <h3 data-wb-text-id=\"t13\">Educational philosophy</h3>\n          <p data-wb-text-id=\"t14\">\n            We believe that learning is active. Children build understanding through exploration, collaboration and\n            reflection, guided by teachers who know them well.\n          </p>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352b7b524{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352b7b524 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352b7b524{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352b7b524 h2, .wb-site .wbi-b40352b7b524 h3, .wb-site .wbi-b40352b7b524 h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352b7b524 h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b40352b7b524 h3{font-size: 20px;}\n.wb-site .wbi-b40352b7b524 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352b7b524 a{color: var(--teal);}\n.wb-site .wbi-b40352b7b524 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352b7b524 *, .wb-site .wbi-b40352b7b524 *::before, .wb-site .wbi-b40352b7b524 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352b7b524 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352b7b524 .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b40352b7b524 .g2{grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));}\n.wb-site .wbi-b40352b7b524 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b40352b7b524 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n@media print{.wb-site .wbi-b40352b7b524{background: #fff}}\n.wb-site .wbi-b40352b7b524 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352b7b524 .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b40352b7b524 .side{order: 2;}}\n.wb-site .wbi-b40352b7b524 .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b40352b7b524 .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b40352b7b524 .side a.on, .wb-site .wbi-b40352b7b524 .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b40352b7b524 .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b40352b7b524 .prose{max-width: 860px;}\n.wb-site .wbi-b40352b7b524 .prose h2{font-size: 28px;\n  margin-top: 8px;}\n.wb-site .wbi-b40352b7b524 .prose h3{margin-top: 28px;}\n.wb-site .wbi-b40352b7b524 .prose ul{padding-left: 20px;}\n.wb-site .wbi-b40352b7b524 .prose li{margin-bottom: 6px;}\n.wb-site .wbi-b40352b7b524{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352b7b524",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "About Us"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "About the School"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Vision & Mission"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Principal’s Message"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "School Management"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Faculty"
      },
      {
       "id": "t6",
       "label": "Heading",
       "value": "Vision"
      },
      {
       "id": "t7",
       "label": "Paragraph",
       "value": "To nurture confident, compassionate and creative learners who lead with integrity and contribute meaningfully to society."
      },
      {
       "id": "t8",
       "label": "Heading",
       "value": "Mission"
      },
      {
       "id": "t9",
       "label": "List item",
       "value": "Provide joyful, inquiry-led learning aligned with CBSE and NEP 2020."
      },
      {
       "id": "t10",
       "label": "List item",
       "value": "Develop each child’s intellectual, physical, emotional and social potential."
      },
      {
       "id": "t11",
       "label": "List item",
       "value": "Foster respect for Indian culture and global citizenship."
      },
      {
       "id": "t12",
       "label": "List item",
       "value": "Partner with parents as co-educators."
      },
      {
       "id": "t13",
       "label": "Subheading",
       "value": "Educational philosophy"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "We believe that learning is active. Children build understanding through exploration, collaboration and reflection, guided by teachers who know them well."
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "principal-message": [
   {
    "id": "ab52af41-1edd-4be2-b4b5-fe39cfe662fa",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Principal’s Message",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/about\" data-wb-text-id=\"t1\">About Us</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Principal’s Message</h1>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b4035247e0a9{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035247e0a9 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035247e0a9{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035247e0a9 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b4035247e0a9 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b4035247e0a9 a{color: var(--teal);}\n.wb-site .wbi-b4035247e0a9 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035247e0a9 *, .wb-site .wbi-b4035247e0a9 *::before, .wb-site .wbi-b4035247e0a9 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035247e0a9 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b4035247e0a9{background: #fff}}\n.wb-site .wbi-b4035247e0a9 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b4035247e0a9 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b4035247e0a9 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b4035247e0a9 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b4035247e0a9 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b4035247e0a9{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035247e0a9",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "About Us"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Principal’s Message"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "e872ba9e-9313-4f7f-8ed9-b2f4f8f4d94a",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Principal Message block 2",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">About Us</h4>\n            <a href=\"/about\" class=\"\" data-wb-text-id=\"t1\">About the School</a>\n            <a href=\"/vision-mission\" class=\"\" data-wb-text-id=\"t2\">Vision &amp; Mission</a>\n            <a href=\"/principal-message\" class=\"on\" data-wb-text-id=\"t3\">Principal’s Message</a>\n            <a href=\"/school-management\" class=\"\" data-wb-text-id=\"t4\">School Management</a>\n            <a href=\"/faculty\" class=\"\" data-wb-text-id=\"t5\">Faculty</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"princ\" style=\"grid-template-columns: 240px 1fr; gap: 32px; align-items: start\">\n            <div class=\"ph\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/principal.svg\" alt=\"\" data-wb-media-key=\"m0\">\n            </div>\n            <div>\n              <p data-wb-text-id=\"t6\">Dear Parents and Students,</p>\n              <p data-wb-text-id=\"t7\">\n                Welcome to Your School Name. For over two decades, our school has been a place where\n                children discover what they love and learn how to pursue it with discipline and joy.\n              </p>\n              <p data-wb-text-id=\"t8\">\n                We follow the CBSE curriculum with a strong focus on concept clarity, critical thinking and life skills.\n                Equally important are the arts, sports and service activities that build character and teamwork.\n              </p>\n              <p data-wb-text-id=\"t9\">\n                Our teachers are our greatest strength. They are caring mentors who work closely with parents to help\n                each child grow academically and personally.\n              </p>\n              <p data-wb-text-id=\"t10\">I warmly invite you to visit our campus and see our community in action.</p>\n              <div class=\"sig\" data-wb-text-id=\"t11\">Lakshmi Varma</div>\n              <b data-wb-text-id=\"t12\">Dr. Lakshmi Varma</b>\n              <br>\n              <span class=\"muted\" data-wb-text-id=\"t13\">Principal, M.Sc., M.Ed., Ph.D.</span>\n            </div>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b403525d4898{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403525d4898 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403525d4898{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403525d4898 h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403525d4898 p{margin: 0 0 1em;}\n.wb-site .wbi-b403525d4898 a{color: var(--teal);}\n.wb-site .wbi-b403525d4898 img{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b403525d4898 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403525d4898 *, .wb-site .wbi-b403525d4898 *::before, .wb-site .wbi-b403525d4898 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403525d4898 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403525d4898 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b403525d4898 .muted{color: var(--muted);}\n.wb-site .wbi-b403525d4898 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b403525d4898 img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b403525d4898{background: #fff}}\n.wb-site .wbi-b403525d4898 .princ{display: grid;\n  grid-template-columns: 340px 1fr;\n  gap: 48px;\n  align-items: center;}\n.wb-site .wbi-b403525d4898 .princ .ph{border-radius: 24px;\n  overflow: hidden;\n  border: 8px solid var(--card);\n  box-shadow: var(--shadow);}\n.wb-site .wbi-b403525d4898 .princ .ph .art{aspect-ratio: 4/5;\n  height: auto;\n  width: 100%;}\n.wb-site .wbi-b403525d4898 .sig{font-family: \"Caveat\", cursive;\n  font-size: 34px;\n  color: var(--teal);\n  margin-top: 16px;\n  line-height: 1;}\n@container wb-site (max-width: 860px){.wb-site .wbi-b403525d4898 .princ{grid-template-columns: 1fr;}\n.wb-site .wbi-b403525d4898 .princ .ph{max-width: 300px;}}\n.wb-site .wbi-b403525d4898 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b403525d4898 .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b403525d4898 .side{order: 2;}}\n.wb-site .wbi-b403525d4898 .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b403525d4898 .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b403525d4898 .side a.on, .wb-site .wbi-b403525d4898 .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b403525d4898 .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b403525d4898 .prose{max-width: 860px;}\n.wb-site .wbi-b403525d4898{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}\n@container wb-site (max-width:640px){.wb-site .wbi-b403525d4898 .princ[style]{grid-template-columns:minmax(0,1fr)!important}}\n.wb-site .wbi-b403525d4898 .sig{font-family:var(--hfont);font-style:italic;font-weight:600;font-size:24px}",
     "scope": "wbi-b403525d4898",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "About Us"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "About the School"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Vision & Mission"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Principal’s Message"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "School Management"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Faculty"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Dear Parents and Students,"
      },
      {
       "id": "t7",
       "label": "Paragraph",
       "value": "Welcome to Your School Name. For over two decades, our school has been a place where children discover what they love and learn how to pursue it with discipline and joy."
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "We follow the CBSE curriculum with a strong focus on concept clarity, critical thinking and life skills. Equally important are the arts, sports and service activities that build character and teamwork."
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "Our teachers are our greatest strength. They are caring mentors who work closely with parents to help each child grow academically and personally."
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "I warmly invite you to visit our campus and see our community in action."
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "Lakshmi Varma"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "Dr. Lakshmi Varma"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "Principal, M.Sc., M.Ed., Ph.D."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/principal.svg"
      }
     ]
    }
   }
  ],
  "school-management": [
   {
    "id": "6c9efc0f-d2ad-4193-97c3-48d21c622be4",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "School Management",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/about\" data-wb-text-id=\"t1\">About Us</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">School Management</h1>\n          <p data-wb-text-id=\"t3\">The trust and governing body (sample).</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b4035235178b{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035235178b *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035235178b{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035235178b h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b4035235178b h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b4035235178b p{margin: 0 0 1em;}\n.wb-site .wbi-b4035235178b a{color: var(--teal);}\n.wb-site .wbi-b4035235178b :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035235178b *, .wb-site .wbi-b4035235178b *::before, .wb-site .wbi-b4035235178b *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035235178b .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b4035235178b{background: #fff}}\n.wb-site .wbi-b4035235178b .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b4035235178b .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b4035235178b .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b4035235178b .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b4035235178b .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b4035235178b .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b4035235178b{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035235178b",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "About Us"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "School Management"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "The trust and governing body (sample)."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "2bb9abf6-d00d-4a40-82af-fe321a8b35ef",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "School Management block 2",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">About Us</h4>\n            <a href=\"/about\" class=\"\" data-wb-text-id=\"t1\">About the School</a>\n            <a href=\"/vision-mission\" class=\"\" data-wb-text-id=\"t2\">Vision &amp; Mission</a>\n            <a href=\"/principal-message\" class=\"\" data-wb-text-id=\"t3\">Principal’s Message</a>\n            <a href=\"/school-management\" class=\"on\" data-wb-text-id=\"t4\">School Management</a>\n            <a href=\"/faculty\" class=\"\" data-wb-text-id=\"t5\">Faculty</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <p data-wb-text-id=\"t6\">\n            The school is managed by the\n            <b data-wb-text-id=\"t7\">Your School Trust</b>\n            (sample), a registered non-profit trust committed to quality education in Kerala.\n          </p>\n          <div class=\"grid g3\" style=\"margin-top: 24px\">\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #12305a\" data-wb-text-id=\"t8\">TM</div>\n              <b data-wb-text-id=\"t9\">Mr. Thomas Mathew</b>\n              <span data-wb-text-id=\"t10\">Chairman</span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #0f8b8d\" data-wb-text-id=\"t11\">SN</div>\n              <b data-wb-text-id=\"t12\">Mrs. Sreelatha Nair</b>\n              <span data-wb-text-id=\"t13\">Secretary</span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #ef6f5e\" data-wb-text-id=\"t14\">AR</div>\n              <b data-wb-text-id=\"t15\">Dr. Abdul Rahman</b>\n              <span data-wb-text-id=\"t16\">Treasurer</span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #3aa76d\" data-wb-text-id=\"t17\">LV</div>\n              <b data-wb-text-id=\"t18\">Dr. Lakshmi Varma</b>\n              <span data-wb-text-id=\"t19\">Principal &amp; Member Secretary</span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #c98a12\" data-wb-text-id=\"t20\">JK</div>\n              <b data-wb-text-id=\"t21\">Mr. Joseph Kurian</b>\n              <span data-wb-text-id=\"t22\">Parent Representative</span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #7b5cd6\" data-wb-text-id=\"t23\">AG</div>\n              <b data-wb-text-id=\"t24\">Ms. Anitha George</b>\n              <span data-wb-text-id=\"t25\">Teacher Representative</span>\n            </div>\n          </div>\n          <p class=\"sample\" style=\"margin-top: 20px\" data-wb-text-id=\"t26\">Names are fictional sample data</p>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b403529689d4{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403529689d4 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403529689d4{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403529689d4 h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403529689d4 p{margin: 0 0 1em;}\n.wb-site .wbi-b403529689d4 a{color: var(--teal);}\n.wb-site .wbi-b403529689d4 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403529689d4 *, .wb-site .wbi-b403529689d4 *::before, .wb-site .wbi-b403529689d4 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403529689d4 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403529689d4 .sample{display: inline-block;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--muted);\n  background: var(--bg2);\n  border: 1px dashed var(--line);\n  border-radius: 6px;\n  padding: 2px 8px;}\n.wb-site .wbi-b403529689d4 .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b403529689d4 .g3{grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));}\n.wb-site .wbi-b403529689d4 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b403529689d4 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n@media print{.wb-site .wbi-b403529689d4{background: #fff}}\n.wb-site .wbi-b403529689d4 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b403529689d4 .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b403529689d4 .side{order: 2;}}\n.wb-site .wbi-b403529689d4 .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b403529689d4 .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b403529689d4 .side a.on, .wb-site .wbi-b403529689d4 .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b403529689d4 .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b403529689d4 .prose{max-width: 860px;}\n.wb-site .wbi-b403529689d4 .person{text-align: center;}\n.wb-site .wbi-b403529689d4 .person .av{width: 96px;\n  height: 96px;\n  margin: 0 auto 12px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  font-family: var(--hfont);\n  font-weight: 800;\n  font-size: 28px;\n  color: #fff;}\n.wb-site .wbi-b403529689d4 .person b{display: block;\n  font-family: var(--hfont);}\n.wb-site .wbi-b403529689d4 .person span{font-size: 13.5px;\n  color: var(--muted);}\n.wb-site .wbi-b403529689d4 .av{width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: var(--teal);\n  color: #fff;\n  display: grid;\n  place-items: center;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 14px;\n  flex: none;}\n.wb-site .wbi-b403529689d4{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b403529689d4",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "About Us"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "About the School"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Vision & Mission"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Principal’s Message"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "School Management"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Faculty"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "The school is managed by the (sample), a registered non-profit trust committed to quality education in Kerala."
      },
      {
       "id": "t7",
       "label": "Bold text",
       "value": "Your School Trust"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "TM"
      },
      {
       "id": "t9",
       "label": "Bold text",
       "value": "Mr. Thomas Mathew"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Chairman"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "SN"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "Mrs. Sreelatha Nair"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "Secretary"
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "AR"
      },
      {
       "id": "t15",
       "label": "Bold text",
       "value": "Dr. Abdul Rahman"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "Treasurer"
      },
      {
       "id": "t17",
       "label": "Text",
       "value": "LV"
      },
      {
       "id": "t18",
       "label": "Bold text",
       "value": "Dr. Lakshmi Varma"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "Principal & Member Secretary"
      },
      {
       "id": "t20",
       "label": "Text",
       "value": "JK"
      },
      {
       "id": "t21",
       "label": "Bold text",
       "value": "Mr. Joseph Kurian"
      },
      {
       "id": "t22",
       "label": "Text",
       "value": "Parent Representative"
      },
      {
       "id": "t23",
       "label": "Text",
       "value": "AG"
      },
      {
       "id": "t24",
       "label": "Bold text",
       "value": "Ms. Anitha George"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "Teacher Representative"
      },
      {
       "id": "t26",
       "label": "Paragraph",
       "value": "Names are fictional sample data"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "faculty": [
   {
    "id": "ef3dbedd-a064-43a2-8c5a-cb797ee96189",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Faculty",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/about\" data-wb-text-id=\"t1\">About Us</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Faculty</h1>\n          <p data-wb-text-id=\"t3\">120 qualified teachers across all stages (sample).</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352b356cb{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352b356cb *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352b356cb{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352b356cb h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352b356cb h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352b356cb p{margin: 0 0 1em;}\n.wb-site .wbi-b40352b356cb a{color: var(--teal);}\n.wb-site .wbi-b40352b356cb :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352b356cb *, .wb-site .wbi-b40352b356cb *::before, .wb-site .wbi-b40352b356cb *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352b356cb .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352b356cb{background: #fff}}\n.wb-site .wbi-b40352b356cb .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352b356cb .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352b356cb .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b40352b356cb .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352b356cb .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352b356cb .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352b356cb{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352b356cb",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "About Us"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Faculty"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "120 qualified teachers across all stages (sample)."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "b9e59849-94bb-4b00-b185-1a70901f82c4",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Faculty block 2",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">About Us</h4>\n            <a href=\"/about\" class=\"\" data-wb-text-id=\"t1\">About the School</a>\n            <a href=\"/vision-mission\" class=\"\" data-wb-text-id=\"t2\">Vision &amp; Mission</a>\n            <a href=\"/principal-message\" class=\"\" data-wb-text-id=\"t3\">Principal’s Message</a>\n            <a href=\"/school-management\" class=\"\" data-wb-text-id=\"t4\">School Management</a>\n            <a href=\"/faculty\" class=\"on\" data-wb-text-id=\"t5\">Faculty</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"grid g4\">\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #12305a\" data-wb-text-id=\"t6\">RJ</div>\n              <b data-wb-text-id=\"t7\">Ms. Reshma Joseph</b>\n              <span data-wb-text-id=\"t8\">\n                Head – Kindergarten\n                <br>\n                M.A., B.Ed.\n              </span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #0f8b8d\" data-wb-text-id=\"t9\">AK</div>\n              <b data-wb-text-id=\"t10\">Mr. Arun Kumar</b>\n              <span data-wb-text-id=\"t11\">\n                Head – Primary\n                <br>\n                M.Sc., B.Ed.\n              </span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #ef6f5e\" data-wb-text-id=\"t12\">NT</div>\n              <b data-wb-text-id=\"t13\">Ms. Neethu Thomas</b>\n              <span data-wb-text-id=\"t14\">\n                Mathematics\n                <br>\n                M.Sc., B.Ed.\n              </span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #3aa76d\" data-wb-text-id=\"t15\">FB</div>\n              <b data-wb-text-id=\"t16\">Mr. Faisal Basheer</b>\n              <span data-wb-text-id=\"t17\">\n                Physics\n                <br>\n                M.Sc., B.Ed.\n              </span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #c98a12\" data-wb-text-id=\"t18\">GM</div>\n              <b data-wb-text-id=\"t19\">Ms. Gayathri Menon</b>\n              <span data-wb-text-id=\"t20\">\n                English\n                <br>\n                M.A., B.Ed.\n              </span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #7b5cd6\" data-wb-text-id=\"t21\">SV</div>\n              <b data-wb-text-id=\"t22\">Mr. Sajan Varghese</b>\n              <span data-wb-text-id=\"t23\">\n                Computer Science\n                <br>\n                MCA, B.Ed.\n              </span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #12305a\" data-wb-text-id=\"t24\">SA</div>\n              <b data-wb-text-id=\"t25\">Ms. Shabna Ali</b>\n              <span data-wb-text-id=\"t26\">\n                Biology\n                <br>\n                M.Sc., B.Ed.\n              </span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #0f8b8d\" data-wb-text-id=\"t27\">VK</div>\n              <b data-wb-text-id=\"t28\">Mr. Vinod Krishnan</b>\n              <span data-wb-text-id=\"t29\">\n                Physical Education\n                <br>\n                M.P.Ed.\n              </span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #ef6f5e\" data-wb-text-id=\"t30\">PW</div>\n              <b data-wb-text-id=\"t31\">Ms. Priya Warrier</b>\n              <span data-wb-text-id=\"t32\">\n                Malayalam\n                <br>\n                M.A., B.Ed.\n              </span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #3aa76d\" data-wb-text-id=\"t33\">AS</div>\n              <b data-wb-text-id=\"t34\">Ms. Ancy Sebastian</b>\n              <span data-wb-text-id=\"t35\">\n                Music\n                <br>\n                B.A. Music\n              </span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #c98a12\" data-wb-text-id=\"t36\">RP</div>\n              <b data-wb-text-id=\"t37\">Mr. Rajeev Pillai</b>\n              <span data-wb-text-id=\"t38\">\n                Commerce\n                <br>\n                M.Com., B.Ed.\n              </span>\n            </div>\n            <div class=\"card person\">\n              <div class=\"av\" style=\"background: #7b5cd6\" data-wb-text-id=\"t39\">DD</div>\n              <b data-wb-text-id=\"t40\">Ms. Divya Das</b>\n              <span data-wb-text-id=\"t41\">\n                School Counsellor\n                <br>\n                M.Sc. Psychology\n              </span>\n            </div>\n          </div>\n          <p class=\"sample\" style=\"margin-top: 20px\" data-wb-text-id=\"t42\">Sample faculty profiles</p>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352631ab6{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352631ab6 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352631ab6{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352631ab6 h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352631ab6 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352631ab6 a{color: var(--teal);}\n.wb-site .wbi-b40352631ab6 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352631ab6 *, .wb-site .wbi-b40352631ab6 *::before, .wb-site .wbi-b40352631ab6 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352631ab6 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352631ab6 .sample{display: inline-block;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--muted);\n  background: var(--bg2);\n  border: 1px dashed var(--line);\n  border-radius: 6px;\n  padding: 2px 8px;}\n.wb-site .wbi-b40352631ab6 .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b40352631ab6 .g4{grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));}\n.wb-site .wbi-b40352631ab6 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b40352631ab6 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n@media print{.wb-site .wbi-b40352631ab6{background: #fff}}\n.wb-site .wbi-b40352631ab6 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352631ab6 .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b40352631ab6 .side{order: 2;}}\n.wb-site .wbi-b40352631ab6 .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b40352631ab6 .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b40352631ab6 .side a.on, .wb-site .wbi-b40352631ab6 .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b40352631ab6 .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b40352631ab6 .prose{max-width: 860px;}\n.wb-site .wbi-b40352631ab6 .person{text-align: center;}\n.wb-site .wbi-b40352631ab6 .person .av{width: 96px;\n  height: 96px;\n  margin: 0 auto 12px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  font-family: var(--hfont);\n  font-weight: 800;\n  font-size: 28px;\n  color: #fff;}\n.wb-site .wbi-b40352631ab6 .person b{display: block;\n  font-family: var(--hfont);}\n.wb-site .wbi-b40352631ab6 .person span{font-size: 13.5px;\n  color: var(--muted);}\n.wb-site .wbi-b40352631ab6 .av{width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: var(--teal);\n  color: #fff;\n  display: grid;\n  place-items: center;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 14px;\n  flex: none;}\n.wb-site .wbi-b40352631ab6{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352631ab6",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "About Us"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "About the School"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Vision & Mission"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Principal’s Message"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "School Management"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Faculty"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "RJ"
      },
      {
       "id": "t7",
       "label": "Bold text",
       "value": "Ms. Reshma Joseph"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Head – Kindergarten M.A., B.Ed."
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "AK"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "Mr. Arun Kumar"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "Head – Primary M.Sc., B.Ed."
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "NT"
      },
      {
       "id": "t13",
       "label": "Bold text",
       "value": "Ms. Neethu Thomas"
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "Mathematics M.Sc., B.Ed."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "FB"
      },
      {
       "id": "t16",
       "label": "Bold text",
       "value": "Mr. Faisal Basheer"
      },
      {
       "id": "t17",
       "label": "Text",
       "value": "Physics M.Sc., B.Ed."
      },
      {
       "id": "t18",
       "label": "Text",
       "value": "GM"
      },
      {
       "id": "t19",
       "label": "Bold text",
       "value": "Ms. Gayathri Menon"
      },
      {
       "id": "t20",
       "label": "Text",
       "value": "English M.A., B.Ed."
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "SV"
      },
      {
       "id": "t22",
       "label": "Bold text",
       "value": "Mr. Sajan Varghese"
      },
      {
       "id": "t23",
       "label": "Text",
       "value": "Computer Science MCA, B.Ed."
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "SA"
      },
      {
       "id": "t25",
       "label": "Bold text",
       "value": "Ms. Shabna Ali"
      },
      {
       "id": "t26",
       "label": "Text",
       "value": "Biology M.Sc., B.Ed."
      },
      {
       "id": "t27",
       "label": "Text",
       "value": "VK"
      },
      {
       "id": "t28",
       "label": "Bold text",
       "value": "Mr. Vinod Krishnan"
      },
      {
       "id": "t29",
       "label": "Text",
       "value": "Physical Education M.P.Ed."
      },
      {
       "id": "t30",
       "label": "Text",
       "value": "PW"
      },
      {
       "id": "t31",
       "label": "Bold text",
       "value": "Ms. Priya Warrier"
      },
      {
       "id": "t32",
       "label": "Text",
       "value": "Malayalam M.A., B.Ed."
      },
      {
       "id": "t33",
       "label": "Text",
       "value": "AS"
      },
      {
       "id": "t34",
       "label": "Bold text",
       "value": "Ms. Ancy Sebastian"
      },
      {
       "id": "t35",
       "label": "Text",
       "value": "Music B.A. Music"
      },
      {
       "id": "t36",
       "label": "Text",
       "value": "RP"
      },
      {
       "id": "t37",
       "label": "Bold text",
       "value": "Mr. Rajeev Pillai"
      },
      {
       "id": "t38",
       "label": "Text",
       "value": "Commerce M.Com., B.Ed."
      },
      {
       "id": "t39",
       "label": "Text",
       "value": "DD"
      },
      {
       "id": "t40",
       "label": "Bold text",
       "value": "Ms. Divya Das"
      },
      {
       "id": "t41",
       "label": "Text",
       "value": "School Counsellor M.Sc. Psychology"
      },
      {
       "id": "t42",
       "label": "Paragraph",
       "value": "Sample faculty profiles"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "academic-programmes": [
   {
    "id": "bc3a36ed-e84c-4fab-8cca-281a2970fba4",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Academic Programmes",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a></div>\n          <h1 data-wb-text-id=\"t1\">Academic Programmes</h1>\n          <p data-wb-text-id=\"t2\">CBSE curriculum from Pre-KG to Class XII.</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b403526a81d4{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403526a81d4 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403526a81d4{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403526a81d4 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403526a81d4 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b403526a81d4 p{margin: 0 0 1em;}\n.wb-site .wbi-b403526a81d4 a{color: var(--teal);}\n.wb-site .wbi-b403526a81d4 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403526a81d4 *, .wb-site .wbi-b403526a81d4 *::before, .wb-site .wbi-b403526a81d4 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403526a81d4 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b403526a81d4{background: #fff}}\n.wb-site .wbi-b403526a81d4 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b403526a81d4 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b403526a81d4 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b403526a81d4 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b403526a81d4 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b403526a81d4 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b403526a81d4{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b403526a81d4",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Academic Programmes"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "CBSE curriculum from Pre-KG to Class XII."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "6521d41c-eae3-4df5-9aa7-1060b9282c64",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Kindergarten",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Academics</h4>\n            <a href=\"/academic-programmes\" class=\"on\" data-wb-text-id=\"t1\">Academic Programmes</a>\n            <a href=\"/programme-kindergarten\" class=\"\" data-wb-text-id=\"t2\">Kindergarten</a>\n            <a href=\"/programme-primary\" class=\"\" data-wb-text-id=\"t3\">Primary School</a>\n            <a href=\"/programme-middle\" class=\"\" data-wb-text-id=\"t4\">Middle School</a>\n            <a href=\"/programme-secondary\" class=\"\" data-wb-text-id=\"t5\">Secondary School</a>\n            <a href=\"/programme-senior\" class=\"\" data-wb-text-id=\"t6\">Senior Secondary</a>\n            <a href=\"/downloads\" class=\"\" data-wb-text-id=\"t7\">Downloads &amp; Circulars</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"grid g2\">\n            <a class=\"prog\" href=\"/programme-kindergarten\" style=\"--c: #f6b93b\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/kg.svg\" alt=\"Kindergarten\" data-wb-media-key=\"m0\">\n              <div class=\"bd\">\n                <span class=\"gr\" data-wb-text-id=\"t8\">Pre-KG – UKG · 3 – 5 years</span>\n                <h3 data-wb-text-id=\"t9\">Kindergarten</h3>\n                <p data-wb-text-id=\"t10\">\n                  Play-based early years programme building language, number sense, motor skills and social confidence.\n                </p>\n                <span class=\"more\" data-wb-text-id=\"t11\">\n                  View programme\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </span>\n              </div>\n            </a>\n            <a class=\"prog\" href=\"/programme-primary\" style=\"--c: #0f8b8d\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/classroom.svg\" alt=\"Primary School\" data-wb-media-key=\"m1\">\n              <div class=\"bd\">\n                <span class=\"gr\" data-wb-text-id=\"t12\">Classes I – V · 6 – 10 years</span>\n                <h3 data-wb-text-id=\"t13\">Primary School</h3>\n                <p data-wb-text-id=\"t14\">\n                  Strong foundations in literacy, numeracy and enquiry, aligned with NEP 2020 foundational and\n                  preparatory stages.\n                </p>\n                <span class=\"more\" data-wb-text-id=\"t15\">\n                  View programme\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </span>\n              </div>\n            </a>\n            <a class=\"prog\" href=\"/programme-middle\" style=\"--c: #ef6f5e\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/lab.svg\" alt=\"Middle School\" data-wb-media-key=\"m2\">\n              <div class=\"bd\">\n                <span class=\"gr\" data-wb-text-id=\"t16\">Classes VI – VIII · 11 – 13 years</span>\n                <h3 data-wb-text-id=\"t17\">Middle School</h3>\n                <p data-wb-text-id=\"t18\">\n                  Subject depth, experiential projects and skill subjects including coding and AI for young learners.\n                </p>\n                <span class=\"more\" data-wb-text-id=\"t19\">\n                  View programme\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </span>\n              </div>\n            </a>\n            <a class=\"prog\" href=\"/programme-secondary\" style=\"--c: #3aa76d\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/library.svg\" alt=\"Secondary School\" data-wb-media-key=\"m3\">\n              <div class=\"bd\">\n                <span class=\"gr\" data-wb-text-id=\"t20\">Classes IX – X · 14 – 15 years</span>\n                <h3 data-wb-text-id=\"t21\">Secondary School</h3>\n                <p data-wb-text-id=\"t22\">Focused board preparation with mentoring, regular practice tests and career orientation.</p>\n                <span class=\"more\" data-wb-text-id=\"t23\">\n                  View programme\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </span>\n              </div>\n            </a>\n            <a class=\"prog\" href=\"/programme-senior\" style=\"--c: #12305a\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/computer.svg\" alt=\"Senior Secondary\" data-wb-media-key=\"m4\">\n              <div class=\"bd\">\n                <span class=\"gr\" data-wb-text-id=\"t24\">Classes XI – XII · 16 – 17 years</span>\n                <h3 data-wb-text-id=\"t25\">Senior Secondary</h3>\n                <p data-wb-text-id=\"t26\">\n                  Science, Commerce and Humanities streams with entrance-exam orientation and university counselling.\n                </p>\n                <span class=\"more\" data-wb-text-id=\"t27\">\n                  View programme\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </span>\n              </div>\n            </a>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b4035288a707{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035288a707 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035288a707{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035288a707 h3, .wb-site .wbi-b4035288a707 h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b4035288a707 h3{font-size: 20px;}\n.wb-site .wbi-b4035288a707 p{margin: 0 0 1em;}\n.wb-site .wbi-b4035288a707 a{color: var(--teal);}\n.wb-site .wbi-b4035288a707 img, .wb-site .wbi-b4035288a707 svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b4035288a707 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035288a707 *, .wb-site .wbi-b4035288a707 *::before, .wb-site .wbi-b4035288a707 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035288a707 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b4035288a707 .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b4035288a707 .g2{grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));}\n.wb-site .wbi-b4035288a707 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b4035288a707 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b4035288a707 img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b4035288a707 .more{display: none !important;}\n.wb-site .wbi-b4035288a707{background: #fff}}\n.wb-site .wbi-b4035288a707 .prog{border-radius: 20px;\n  overflow: hidden;\n  background: var(--card);\n  border: 1px solid var(--line);\n  display: flex;\n  flex-direction: column;\n  transition: 0.2s;\n  text-decoration: none;\n  color: var(--ink);}\n.wb-site .wbi-b4035288a707 .prog:hover{transform: translateY(-4px);\n  box-shadow: var(--shadow);}\n.wb-site .wbi-b4035288a707 .prog .art{aspect-ratio: 16/10;\n  width: 100%;\n  height: auto;}\n.wb-site .wbi-b4035288a707 .prog .bd{padding: 18px 20px 20px;\n  border-top: 5px solid var(--c);\n  flex: 1;\n  display: flex;\n  flex-direction: column;}\n.wb-site .wbi-b4035288a707 .prog .gr{font-size: 13px;\n  font-weight: 800;\n  color: var(--c);}\n.wb-site .wbi-b4035288a707 .prog p{color: var(--muted);\n  font-size: 15px;\n  flex: 1;}\n.wb-site .wbi-b4035288a707 .more{font-weight: 800;\n  color: var(--teal);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 14px;}\n.wb-site .wbi-b4035288a707 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b4035288a707 .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b4035288a707 .side{order: 2;}}\n.wb-site .wbi-b4035288a707 .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b4035288a707 .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b4035288a707 .side a.on, .wb-site .wbi-b4035288a707 .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b4035288a707 .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b4035288a707 .prose{max-width: 860px;}\n.wb-site .wbi-b4035288a707 .prose h3{margin-top: 28px;}\n.wb-site .wbi-b4035288a707{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035288a707",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Academics"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Academic Programmes"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Kindergarten"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Primary School"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Middle School"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Secondary School"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Senior Secondary"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Downloads & Circulars"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Pre-KG – UKG · 3 – 5 years"
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Kindergarten"
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "Play-based early years programme building language, number sense, motor skills and social confidence."
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "View programme"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Classes I – V · 6 – 10 years"
      },
      {
       "id": "t13",
       "label": "Subheading",
       "value": "Primary School"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Strong foundations in literacy, numeracy and enquiry, aligned with NEP 2020 foundational and preparatory stages."
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "View programme"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "Classes VI – VIII · 11 – 13 years"
      },
      {
       "id": "t17",
       "label": "Subheading",
       "value": "Middle School"
      },
      {
       "id": "t18",
       "label": "Paragraph",
       "value": "Subject depth, experiential projects and skill subjects including coding and AI for young learners."
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "View programme"
      },
      {
       "id": "t20",
       "label": "Text",
       "value": "Classes IX – X · 14 – 15 years"
      },
      {
       "id": "t21",
       "label": "Subheading",
       "value": "Secondary School"
      },
      {
       "id": "t22",
       "label": "Paragraph",
       "value": "Focused board preparation with mentoring, regular practice tests and career orientation."
      },
      {
       "id": "t23",
       "label": "Text",
       "value": "View programme"
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "Classes XI – XII · 16 – 17 years"
      },
      {
       "id": "t25",
       "label": "Subheading",
       "value": "Senior Secondary"
      },
      {
       "id": "t26",
       "label": "Paragraph",
       "value": "Science, Commerce and Humanities streams with entrance-exam orientation and university counselling."
      },
      {
       "id": "t27",
       "label": "Text",
       "value": "View programme"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/kg.svg",
       "alt": "Kindergarten"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/classroom.svg",
       "alt": "Primary School"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/lab.svg",
       "alt": "Middle School"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/library.svg",
       "alt": "Secondary School"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/computer.svg",
       "alt": "Senior Secondary"
      }
     ]
    }
   }
  ],
  "programme-kindergarten": [
   {
    "id": "4202858a-8f13-4e37-b026-19a064db7652",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Kindergarten",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/academic-programmes\" data-wb-text-id=\"t1\">Academics</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Kindergarten</h1>\n          <p data-wb-text-id=\"t3\">Pre-KG – UKG · 3 – 5 years</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b403528430ac{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403528430ac *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403528430ac{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403528430ac h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403528430ac h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b403528430ac p{margin: 0 0 1em;}\n.wb-site .wbi-b403528430ac a{color: var(--teal);}\n.wb-site .wbi-b403528430ac :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403528430ac *, .wb-site .wbi-b403528430ac *::before, .wb-site .wbi-b403528430ac *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403528430ac .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b403528430ac{background: #fff}}\n.wb-site .wbi-b403528430ac .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b403528430ac .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b403528430ac .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b403528430ac .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b403528430ac .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b403528430ac .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b403528430ac{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b403528430ac",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Academics"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Kindergarten"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Pre-KG – UKG · 3 – 5 years"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "a83832d3-5b49-4586-a0ee-5ad1f8292ae6",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Programme focus",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Academics</h4>\n            <a href=\"/academic-programmes\" class=\"\" data-wb-text-id=\"t1\">Academic Programmes</a>\n            <a href=\"/programme-kindergarten\" class=\"on\" data-wb-text-id=\"t2\">Kindergarten</a>\n            <a href=\"/programme-primary\" class=\"\" data-wb-text-id=\"t3\">Primary School</a>\n            <a href=\"/programme-middle\" class=\"\" data-wb-text-id=\"t4\">Middle School</a>\n            <a href=\"/programme-secondary\" class=\"\" data-wb-text-id=\"t5\">Secondary School</a>\n            <a href=\"/programme-senior\" class=\"\" data-wb-text-id=\"t6\">Senior Secondary</a>\n            <a href=\"/downloads\" class=\"\" data-wb-text-id=\"t7\">Downloads &amp; Circulars</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"imgbox\" style=\"margin-bottom: 24px\">\n            <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/kg.svg\" alt=\"\" data-wb-media-key=\"m0\">\n          </div>\n          <p style=\"font-size: 18px\" data-wb-text-id=\"t8\">\n            Play-based early years programme building language, number sense, motor skills and social confidence.\n          </p>\n          <h3 data-wb-text-id=\"t9\">Programme focus</h3>\n          <div class=\"grid g2\">\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #f6b93b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t10\">Play-way &amp; Montessori-inspired learning</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #f6b93b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t11\">Phonics and early literacy</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #f6b93b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t12\">Sensory &amp; motor development</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #f6b93b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t13\">Malayalam, English and Hindi rhymes</b>\n            </div>\n          </div>\n          <h3 data-wb-text-id=\"t14\">Admission at this stage</h3>\n          <div class=\"scroll\">\n            <table class=\"stack\" data-wb-school-classes=\"\">\n              <thead>\n                <tr>\n                  <th data-wb-text-id=\"t15\">Class</th>\n                  <th data-wb-text-id=\"t16\">Eligibility</th>\n                  <th data-wb-text-id=\"t17\">Admission fee</th>\n                  <th data-wb-text-id=\"t18\">Seats</th>\n                </tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t19\">Pre-KG</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t20\">3y by 31 Mar</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t21\">₹15,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t22\">26 available</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t23\">LKG</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t24\">4y by 31 Mar</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t25\">₹18,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t26\">34 available</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t27\">UKG</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t28\">5y by 31 Mar</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t29\">₹18,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t30\">37 available</td>\n                </tr>\n              </tbody>\n            </table>\n          </div>\n          <div style=\"display: flex; gap: 12px; margin-top: 24px; flex-wrap: wrap\">\n            <a class=\"btn sun\" href=\"/apply-online\" data-wb-text-id=\"t31\">Apply for Kindergarten</a>\n            <a class=\"btn light\" href=\"/admission-enquiry\" data-wb-text-id=\"t32\">Ask a question</a>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b403522d57da{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403522d57da *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403522d57da{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403522d57da h3, .wb-site .wbi-b403522d57da h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403522d57da h3{font-size: 20px;}\n.wb-site .wbi-b403522d57da p{margin: 0 0 1em;}\n.wb-site .wbi-b403522d57da a{color: var(--teal);}\n.wb-site .wbi-b403522d57da img, .wb-site .wbi-b403522d57da svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b403522d57da :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n.wb-site .wbi-b403522d57da .scroll{overflow-x: auto;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403522d57da *, .wb-site .wbi-b403522d57da *::before, .wb-site .wbi-b403522d57da *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403522d57da .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403522d57da .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b403522d57da .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b403522d57da .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b403522d57da .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b403522d57da .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b403522d57da .g2{grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));}\n.wb-site .wbi-b403522d57da .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b403522d57da .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b403522d57da table{width: 100%;\n  border-collapse: collapse;\n  font-size: 14px;}\n.wb-site .wbi-b403522d57da th{text-align: left;\n  font-size: 12px;\n  color: var(--muted);\n  font-weight: 800;\n  padding: 10px;\n  border-bottom: 2px solid var(--line);\n  white-space: nowrap;}\n.wb-site .wbi-b403522d57da td{padding: 10px;\n  border-bottom: 1px solid var(--line);\n  vertical-align: middle;}\n@container wb-site (max-width: 600px){.wb-site .wbi-b403522d57da table{font-size: 13px;}\n.wb-site .wbi-b403522d57da .stack thead{display: none;}\n.wb-site .wbi-b403522d57da .stack tr{display: grid;\n    padding-block: 10px;\n    border-bottom: 1px solid var(--line);}\n.wb-site .wbi-b403522d57da .stack td{display: flow-root;\n    border: 0;\n    padding: 3px 0;\n    padding-inline-start: 8em;\n    text-align: start;}\n.wb-site .wbi-b403522d57da .stack td::before{content: attr(data-l);\n    float: inline-start;\n    width: 7.5em;\n    margin-inline-start: -8em;\n    white-space: normal;\n    color: var(--muted);\n    font-size: 12px;\n    font-weight: 700;}}\n.wb-site .wbi-b403522d57da img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b403522d57da .btn{display: none !important;}\n.wb-site .wbi-b403522d57da{background: #fff}}\n@container wb-site (max-width: 600px){.wb-site .wbi-b403522d57da .stack td{text-align: start !important;}}\n.wb-site .wbi-b403522d57da .imgbox{border-radius: 24px;\n  overflow: hidden;\n  position: relative;}\n.wb-site .wbi-b403522d57da .imgbox .art{width: 100%;\n  aspect-ratio: 3/2;\n  height: auto;}\n.wb-site .wbi-b403522d57da .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b403522d57da .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b403522d57da .side{order: 2;}}\n.wb-site .wbi-b403522d57da .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b403522d57da .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b403522d57da .side a.on, .wb-site .wbi-b403522d57da .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b403522d57da .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b403522d57da .prose{max-width: 860px;}\n.wb-site .wbi-b403522d57da .prose h3{margin-top: 28px;}\n.wb-site .wbi-b403522d57da{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b403522d57da",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Academics"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Academic Programmes"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Kindergarten"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Primary School"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Middle School"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Secondary School"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Senior Secondary"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Downloads & Circulars"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Play-based early years programme building language, number sense, motor skills and social confidence."
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Programme focus"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "Play-way & Montessori-inspired learning"
      },
      {
       "id": "t11",
       "label": "Bold text",
       "value": "Phonics and early literacy"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "Sensory & motor development"
      },
      {
       "id": "t13",
       "label": "Bold text",
       "value": "Malayalam, English and Hindi rhymes"
      },
      {
       "id": "t14",
       "label": "Subheading",
       "value": "Admission at this stage"
      },
      {
       "id": "t15",
       "label": "Table heading",
       "value": "Class"
      },
      {
       "id": "t16",
       "label": "Table heading",
       "value": "Eligibility"
      },
      {
       "id": "t17",
       "label": "Table heading",
       "value": "Admission fee"
      },
      {
       "id": "t18",
       "label": "Table heading",
       "value": "Seats"
      },
      {
       "id": "t19",
       "label": "Bold text",
       "value": "Pre-KG"
      },
      {
       "id": "t20",
       "label": "Table cell",
       "value": "3y by 31 Mar"
      },
      {
       "id": "t21",
       "label": "Table cell",
       "value": "₹15,000"
      },
      {
       "id": "t22",
       "label": "Table cell",
       "value": "26 available"
      },
      {
       "id": "t23",
       "label": "Bold text",
       "value": "LKG"
      },
      {
       "id": "t24",
       "label": "Table cell",
       "value": "4y by 31 Mar"
      },
      {
       "id": "t25",
       "label": "Table cell",
       "value": "₹18,000"
      },
      {
       "id": "t26",
       "label": "Table cell",
       "value": "34 available"
      },
      {
       "id": "t27",
       "label": "Bold text",
       "value": "UKG"
      },
      {
       "id": "t28",
       "label": "Table cell",
       "value": "5y by 31 Mar"
      },
      {
       "id": "t29",
       "label": "Table cell",
       "value": "₹18,000"
      },
      {
       "id": "t30",
       "label": "Table cell",
       "value": "37 available"
      },
      {
       "id": "t31",
       "label": "Link",
       "value": "Apply for Kindergarten"
      },
      {
       "id": "t32",
       "label": "Link",
       "value": "Ask a question"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/kg.svg"
      }
     ]
    }
   }
  ],
  "programme-primary": [
   {
    "id": "141de4a2-603c-4e93-a8a2-8d1990ad43dd",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Primary School",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/academic-programmes\" data-wb-text-id=\"t1\">Academics</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Primary School</h1>\n          <p data-wb-text-id=\"t3\">Classes I – V · 6 – 10 years</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b4035258d1a1{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035258d1a1 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035258d1a1{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035258d1a1 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b4035258d1a1 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b4035258d1a1 p{margin: 0 0 1em;}\n.wb-site .wbi-b4035258d1a1 a{color: var(--teal);}\n.wb-site .wbi-b4035258d1a1 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035258d1a1 *, .wb-site .wbi-b4035258d1a1 *::before, .wb-site .wbi-b4035258d1a1 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035258d1a1 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b4035258d1a1{background: #fff}}\n.wb-site .wbi-b4035258d1a1 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b4035258d1a1 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b4035258d1a1 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b4035258d1a1 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b4035258d1a1 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b4035258d1a1 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b4035258d1a1{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035258d1a1",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Academics"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Primary School"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Classes I – V · 6 – 10 years"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "0165850d-dad9-46ab-bcf5-fbdf79c3fd13",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Programme focus",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Academics</h4>\n            <a href=\"/academic-programmes\" class=\"\" data-wb-text-id=\"t1\">Academic Programmes</a>\n            <a href=\"/programme-kindergarten\" class=\"\" data-wb-text-id=\"t2\">Kindergarten</a>\n            <a href=\"/programme-primary\" class=\"on\" data-wb-text-id=\"t3\">Primary School</a>\n            <a href=\"/programme-middle\" class=\"\" data-wb-text-id=\"t4\">Middle School</a>\n            <a href=\"/programme-secondary\" class=\"\" data-wb-text-id=\"t5\">Secondary School</a>\n            <a href=\"/programme-senior\" class=\"\" data-wb-text-id=\"t6\">Senior Secondary</a>\n            <a href=\"/downloads\" class=\"\" data-wb-text-id=\"t7\">Downloads &amp; Circulars</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"imgbox\" style=\"margin-bottom: 24px\">\n            <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/classroom.svg\" alt=\"\" data-wb-media-key=\"m0\">\n          </div>\n          <p style=\"font-size: 18px\" data-wb-text-id=\"t8\">\n            Strong foundations in literacy, numeracy and enquiry, aligned with NEP 2020 foundational and preparatory\n            stages.\n          </p>\n          <h3 data-wb-text-id=\"t9\">Programme focus</h3>\n          <div class=\"grid g2\">\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #0f8b8d\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t10\">Activity-based CBSE curriculum</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #0f8b8d\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t11\">Reading programme &amp; library hours</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #0f8b8d\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t12\">Art, music, yoga and games</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #0f8b8d\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t13\">Continuous &amp; comprehensive assessment</b>\n            </div>\n          </div>\n          <h3 data-wb-text-id=\"t14\">Admission at this stage</h3>\n          <div class=\"scroll\">\n            <table class=\"stack\" data-wb-school-classes=\"\">\n              <thead>\n                <tr>\n                  <th data-wb-text-id=\"t15\">Class</th>\n                  <th data-wb-text-id=\"t16\">Eligibility</th>\n                  <th data-wb-text-id=\"t17\">Admission fee</th>\n                  <th data-wb-text-id=\"t18\">Seats</th>\n                </tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t19\">Class I</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t20\">6y by 31 Mar</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t21\">₹25,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t22\">37 available</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t23\">Class II</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t24\">7y</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t25\">₹25,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t26\">5 available</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t27\">Class III</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t28\">8y</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t29\">₹25,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t30\">5 available</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t31\">Class IV</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t32\">9y</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t33\">₹25,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t34\">5 available</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t35\">Class V</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t36\">10y</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t37\">₹25,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t38\">5 available</td>\n                </tr>\n              </tbody>\n            </table>\n          </div>\n          <div style=\"display: flex; gap: 12px; margin-top: 24px; flex-wrap: wrap\">\n            <a class=\"btn sun\" href=\"/apply-online\" data-wb-text-id=\"t39\">Apply for Primary School</a>\n            <a class=\"btn light\" href=\"/admission-enquiry\" data-wb-text-id=\"t40\">Ask a question</a>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352c2eebb{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352c2eebb *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352c2eebb{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352c2eebb h3, .wb-site .wbi-b40352c2eebb h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352c2eebb h3{font-size: 20px;}\n.wb-site .wbi-b40352c2eebb p{margin: 0 0 1em;}\n.wb-site .wbi-b40352c2eebb a{color: var(--teal);}\n.wb-site .wbi-b40352c2eebb img, .wb-site .wbi-b40352c2eebb svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352c2eebb :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n.wb-site .wbi-b40352c2eebb .scroll{overflow-x: auto;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352c2eebb *, .wb-site .wbi-b40352c2eebb *::before, .wb-site .wbi-b40352c2eebb *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352c2eebb .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352c2eebb .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b40352c2eebb .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b40352c2eebb .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b40352c2eebb .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b40352c2eebb .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b40352c2eebb .g2{grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));}\n.wb-site .wbi-b40352c2eebb .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b40352c2eebb .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b40352c2eebb table{width: 100%;\n  border-collapse: collapse;\n  font-size: 14px;}\n.wb-site .wbi-b40352c2eebb th{text-align: left;\n  font-size: 12px;\n  color: var(--muted);\n  font-weight: 800;\n  padding: 10px;\n  border-bottom: 2px solid var(--line);\n  white-space: nowrap;}\n.wb-site .wbi-b40352c2eebb td{padding: 10px;\n  border-bottom: 1px solid var(--line);\n  vertical-align: middle;}\n@container wb-site (max-width: 600px){.wb-site .wbi-b40352c2eebb table{font-size: 13px;}\n.wb-site .wbi-b40352c2eebb .stack thead{display: none;}\n.wb-site .wbi-b40352c2eebb .stack tr{display: grid;\n    padding-block: 10px;\n    border-bottom: 1px solid var(--line);}\n.wb-site .wbi-b40352c2eebb .stack td{display: flow-root;\n    border: 0;\n    padding: 3px 0;\n    padding-inline-start: 8em;\n    text-align: start;}\n.wb-site .wbi-b40352c2eebb .stack td::before{content: attr(data-l);\n    float: inline-start;\n    width: 7.5em;\n    margin-inline-start: -8em;\n    white-space: normal;\n    color: var(--muted);\n    font-size: 12px;\n    font-weight: 700;}}\n.wb-site .wbi-b40352c2eebb img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b40352c2eebb .btn{display: none !important;}\n.wb-site .wbi-b40352c2eebb{background: #fff}}\n@container wb-site (max-width: 600px){.wb-site .wbi-b40352c2eebb .stack td{text-align: start !important;}}\n.wb-site .wbi-b40352c2eebb .imgbox{border-radius: 24px;\n  overflow: hidden;\n  position: relative;}\n.wb-site .wbi-b40352c2eebb .imgbox .art{width: 100%;\n  aspect-ratio: 3/2;\n  height: auto;}\n.wb-site .wbi-b40352c2eebb .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352c2eebb .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b40352c2eebb .side{order: 2;}}\n.wb-site .wbi-b40352c2eebb .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b40352c2eebb .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b40352c2eebb .side a.on, .wb-site .wbi-b40352c2eebb .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b40352c2eebb .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b40352c2eebb .prose{max-width: 860px;}\n.wb-site .wbi-b40352c2eebb .prose h3{margin-top: 28px;}\n.wb-site .wbi-b40352c2eebb{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352c2eebb",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Academics"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Academic Programmes"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Kindergarten"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Primary School"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Middle School"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Secondary School"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Senior Secondary"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Downloads & Circulars"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Strong foundations in literacy, numeracy and enquiry, aligned with NEP 2020 foundational and preparatory stages."
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Programme focus"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "Activity-based CBSE curriculum"
      },
      {
       "id": "t11",
       "label": "Bold text",
       "value": "Reading programme & library hours"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "Art, music, yoga and games"
      },
      {
       "id": "t13",
       "label": "Bold text",
       "value": "Continuous & comprehensive assessment"
      },
      {
       "id": "t14",
       "label": "Subheading",
       "value": "Admission at this stage"
      },
      {
       "id": "t15",
       "label": "Table heading",
       "value": "Class"
      },
      {
       "id": "t16",
       "label": "Table heading",
       "value": "Eligibility"
      },
      {
       "id": "t17",
       "label": "Table heading",
       "value": "Admission fee"
      },
      {
       "id": "t18",
       "label": "Table heading",
       "value": "Seats"
      },
      {
       "id": "t19",
       "label": "Bold text",
       "value": "Class I"
      },
      {
       "id": "t20",
       "label": "Table cell",
       "value": "6y by 31 Mar"
      },
      {
       "id": "t21",
       "label": "Table cell",
       "value": "₹25,000"
      },
      {
       "id": "t22",
       "label": "Table cell",
       "value": "37 available"
      },
      {
       "id": "t23",
       "label": "Bold text",
       "value": "Class II"
      },
      {
       "id": "t24",
       "label": "Table cell",
       "value": "7y"
      },
      {
       "id": "t25",
       "label": "Table cell",
       "value": "₹25,000"
      },
      {
       "id": "t26",
       "label": "Table cell",
       "value": "5 available"
      },
      {
       "id": "t27",
       "label": "Bold text",
       "value": "Class III"
      },
      {
       "id": "t28",
       "label": "Table cell",
       "value": "8y"
      },
      {
       "id": "t29",
       "label": "Table cell",
       "value": "₹25,000"
      },
      {
       "id": "t30",
       "label": "Table cell",
       "value": "5 available"
      },
      {
       "id": "t31",
       "label": "Bold text",
       "value": "Class IV"
      },
      {
       "id": "t32",
       "label": "Table cell",
       "value": "9y"
      },
      {
       "id": "t33",
       "label": "Table cell",
       "value": "₹25,000"
      },
      {
       "id": "t34",
       "label": "Table cell",
       "value": "5 available"
      },
      {
       "id": "t35",
       "label": "Bold text",
       "value": "Class V"
      },
      {
       "id": "t36",
       "label": "Table cell",
       "value": "10y"
      },
      {
       "id": "t37",
       "label": "Table cell",
       "value": "₹25,000"
      },
      {
       "id": "t38",
       "label": "Table cell",
       "value": "5 available"
      },
      {
       "id": "t39",
       "label": "Link",
       "value": "Apply for Primary School"
      },
      {
       "id": "t40",
       "label": "Link",
       "value": "Ask a question"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/classroom.svg"
      }
     ]
    }
   }
  ],
  "programme-middle": [
   {
    "id": "1cfedb64-5693-407a-bba6-39d97221ee0a",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Middle School",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/academic-programmes\" data-wb-text-id=\"t1\">Academics</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Middle School</h1>\n          <p data-wb-text-id=\"t3\">Classes VI – VIII · 11 – 13 years</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b4035282230d{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035282230d *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035282230d{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035282230d h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b4035282230d h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b4035282230d p{margin: 0 0 1em;}\n.wb-site .wbi-b4035282230d a{color: var(--teal);}\n.wb-site .wbi-b4035282230d :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035282230d *, .wb-site .wbi-b4035282230d *::before, .wb-site .wbi-b4035282230d *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035282230d .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b4035282230d{background: #fff}}\n.wb-site .wbi-b4035282230d .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b4035282230d .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b4035282230d .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b4035282230d .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b4035282230d .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b4035282230d .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b4035282230d{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035282230d",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Academics"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Middle School"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Classes VI – VIII · 11 – 13 years"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "dda21937-e4d7-4378-b8c6-8a05b40da199",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Programme focus",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Academics</h4>\n            <a href=\"/academic-programmes\" class=\"\" data-wb-text-id=\"t1\">Academic Programmes</a>\n            <a href=\"/programme-kindergarten\" class=\"\" data-wb-text-id=\"t2\">Kindergarten</a>\n            <a href=\"/programme-primary\" class=\"\" data-wb-text-id=\"t3\">Primary School</a>\n            <a href=\"/programme-middle\" class=\"on\" data-wb-text-id=\"t4\">Middle School</a>\n            <a href=\"/programme-secondary\" class=\"\" data-wb-text-id=\"t5\">Secondary School</a>\n            <a href=\"/programme-senior\" class=\"\" data-wb-text-id=\"t6\">Senior Secondary</a>\n            <a href=\"/downloads\" class=\"\" data-wb-text-id=\"t7\">Downloads &amp; Circulars</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"imgbox\" style=\"margin-bottom: 24px\">\n            <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/lab.svg\" alt=\"\" data-wb-media-key=\"m0\">\n          </div>\n          <p style=\"font-size: 18px\" data-wb-text-id=\"t8\">\n            Subject depth, experiential projects and skill subjects including coding and AI for young learners.\n          </p>\n          <h3 data-wb-text-id=\"t9\">Programme focus</h3>\n          <div class=\"grid g2\">\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #ef6f5e\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t10\">Lab-based science learning</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #ef6f5e\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t11\">Coding &amp; robotics clubs</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #ef6f5e\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t12\">Third language options</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #ef6f5e\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t13\">Project-based assessments</b>\n            </div>\n          </div>\n          <h3 data-wb-text-id=\"t14\">Admission at this stage</h3>\n          <div class=\"scroll\">\n            <table class=\"stack\" data-wb-school-classes=\"\">\n              <thead>\n                <tr>\n                  <th data-wb-text-id=\"t15\">Class</th>\n                  <th data-wb-text-id=\"t16\">Eligibility</th>\n                  <th data-wb-text-id=\"t17\">Admission fee</th>\n                  <th data-wb-text-id=\"t18\">Seats</th>\n                </tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t19\">Class VI</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t20\">11y</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t21\">₹28,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t22\">6 available</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t23\">Class VII</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t24\">12y</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t25\">₹28,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t26\">5 available</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t27\">Class VIII</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t28\">13y</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t29\">₹28,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t30\">4 available</td>\n                </tr>\n              </tbody>\n            </table>\n          </div>\n          <div style=\"display: flex; gap: 12px; margin-top: 24px; flex-wrap: wrap\">\n            <a class=\"btn sun\" href=\"/apply-online\" data-wb-text-id=\"t31\">Apply for Middle School</a>\n            <a class=\"btn light\" href=\"/admission-enquiry\" data-wb-text-id=\"t32\">Ask a question</a>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352ab29f1{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352ab29f1 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352ab29f1{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352ab29f1 h3, .wb-site .wbi-b40352ab29f1 h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352ab29f1 h3{font-size: 20px;}\n.wb-site .wbi-b40352ab29f1 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352ab29f1 a{color: var(--teal);}\n.wb-site .wbi-b40352ab29f1 img, .wb-site .wbi-b40352ab29f1 svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352ab29f1 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n.wb-site .wbi-b40352ab29f1 .scroll{overflow-x: auto;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352ab29f1 *, .wb-site .wbi-b40352ab29f1 *::before, .wb-site .wbi-b40352ab29f1 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352ab29f1 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352ab29f1 .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b40352ab29f1 .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b40352ab29f1 .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b40352ab29f1 .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b40352ab29f1 .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b40352ab29f1 .g2{grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));}\n.wb-site .wbi-b40352ab29f1 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b40352ab29f1 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b40352ab29f1 table{width: 100%;\n  border-collapse: collapse;\n  font-size: 14px;}\n.wb-site .wbi-b40352ab29f1 th{text-align: left;\n  font-size: 12px;\n  color: var(--muted);\n  font-weight: 800;\n  padding: 10px;\n  border-bottom: 2px solid var(--line);\n  white-space: nowrap;}\n.wb-site .wbi-b40352ab29f1 td{padding: 10px;\n  border-bottom: 1px solid var(--line);\n  vertical-align: middle;}\n@container wb-site (max-width: 600px){.wb-site .wbi-b40352ab29f1 table{font-size: 13px;}\n.wb-site .wbi-b40352ab29f1 .stack thead{display: none;}\n.wb-site .wbi-b40352ab29f1 .stack tr{display: grid;\n    padding-block: 10px;\n    border-bottom: 1px solid var(--line);}\n.wb-site .wbi-b40352ab29f1 .stack td{display: flow-root;\n    border: 0;\n    padding: 3px 0;\n    padding-inline-start: 8em;\n    text-align: start;}\n.wb-site .wbi-b40352ab29f1 .stack td::before{content: attr(data-l);\n    float: inline-start;\n    width: 7.5em;\n    margin-inline-start: -8em;\n    white-space: normal;\n    color: var(--muted);\n    font-size: 12px;\n    font-weight: 700;}}\n.wb-site .wbi-b40352ab29f1 img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b40352ab29f1 .btn{display: none !important;}\n.wb-site .wbi-b40352ab29f1{background: #fff}}\n@container wb-site (max-width: 600px){.wb-site .wbi-b40352ab29f1 .stack td{text-align: start !important;}}\n.wb-site .wbi-b40352ab29f1 .imgbox{border-radius: 24px;\n  overflow: hidden;\n  position: relative;}\n.wb-site .wbi-b40352ab29f1 .imgbox .art{width: 100%;\n  aspect-ratio: 3/2;\n  height: auto;}\n.wb-site .wbi-b40352ab29f1 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352ab29f1 .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b40352ab29f1 .side{order: 2;}}\n.wb-site .wbi-b40352ab29f1 .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b40352ab29f1 .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b40352ab29f1 .side a.on, .wb-site .wbi-b40352ab29f1 .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b40352ab29f1 .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b40352ab29f1 .prose{max-width: 860px;}\n.wb-site .wbi-b40352ab29f1 .prose h3{margin-top: 28px;}\n.wb-site .wbi-b40352ab29f1{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352ab29f1",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Academics"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Academic Programmes"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Kindergarten"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Primary School"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Middle School"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Secondary School"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Senior Secondary"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Downloads & Circulars"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Subject depth, experiential projects and skill subjects including coding and AI for young learners."
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Programme focus"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "Lab-based science learning"
      },
      {
       "id": "t11",
       "label": "Bold text",
       "value": "Coding & robotics clubs"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "Third language options"
      },
      {
       "id": "t13",
       "label": "Bold text",
       "value": "Project-based assessments"
      },
      {
       "id": "t14",
       "label": "Subheading",
       "value": "Admission at this stage"
      },
      {
       "id": "t15",
       "label": "Table heading",
       "value": "Class"
      },
      {
       "id": "t16",
       "label": "Table heading",
       "value": "Eligibility"
      },
      {
       "id": "t17",
       "label": "Table heading",
       "value": "Admission fee"
      },
      {
       "id": "t18",
       "label": "Table heading",
       "value": "Seats"
      },
      {
       "id": "t19",
       "label": "Bold text",
       "value": "Class VI"
      },
      {
       "id": "t20",
       "label": "Table cell",
       "value": "11y"
      },
      {
       "id": "t21",
       "label": "Table cell",
       "value": "₹28,000"
      },
      {
       "id": "t22",
       "label": "Table cell",
       "value": "6 available"
      },
      {
       "id": "t23",
       "label": "Bold text",
       "value": "Class VII"
      },
      {
       "id": "t24",
       "label": "Table cell",
       "value": "12y"
      },
      {
       "id": "t25",
       "label": "Table cell",
       "value": "₹28,000"
      },
      {
       "id": "t26",
       "label": "Table cell",
       "value": "5 available"
      },
      {
       "id": "t27",
       "label": "Bold text",
       "value": "Class VIII"
      },
      {
       "id": "t28",
       "label": "Table cell",
       "value": "13y"
      },
      {
       "id": "t29",
       "label": "Table cell",
       "value": "₹28,000"
      },
      {
       "id": "t30",
       "label": "Table cell",
       "value": "4 available"
      },
      {
       "id": "t31",
       "label": "Link",
       "value": "Apply for Middle School"
      },
      {
       "id": "t32",
       "label": "Link",
       "value": "Ask a question"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/lab.svg"
      }
     ]
    }
   }
  ],
  "programme-secondary": [
   {
    "id": "b5a73703-58c3-4007-8871-6f657a495745",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Secondary School",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/academic-programmes\" data-wb-text-id=\"t1\">Academics</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Secondary School</h1>\n          <p data-wb-text-id=\"t3\">Classes IX – X · 14 – 15 years</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b4035251e77c{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035251e77c *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035251e77c{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035251e77c h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b4035251e77c h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b4035251e77c p{margin: 0 0 1em;}\n.wb-site .wbi-b4035251e77c a{color: var(--teal);}\n.wb-site .wbi-b4035251e77c :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035251e77c *, .wb-site .wbi-b4035251e77c *::before, .wb-site .wbi-b4035251e77c *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035251e77c .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b4035251e77c{background: #fff}}\n.wb-site .wbi-b4035251e77c .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b4035251e77c .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b4035251e77c .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b4035251e77c .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b4035251e77c .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b4035251e77c .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b4035251e77c{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035251e77c",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Academics"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Secondary School"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Classes IX – X · 14 – 15 years"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "9a85ae0b-f82e-410b-bdec-a2d57ba72fca",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Programme focus",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Academics</h4>\n            <a href=\"/academic-programmes\" class=\"\" data-wb-text-id=\"t1\">Academic Programmes</a>\n            <a href=\"/programme-kindergarten\" class=\"\" data-wb-text-id=\"t2\">Kindergarten</a>\n            <a href=\"/programme-primary\" class=\"\" data-wb-text-id=\"t3\">Primary School</a>\n            <a href=\"/programme-middle\" class=\"\" data-wb-text-id=\"t4\">Middle School</a>\n            <a href=\"/programme-secondary\" class=\"on\" data-wb-text-id=\"t5\">Secondary School</a>\n            <a href=\"/programme-senior\" class=\"\" data-wb-text-id=\"t6\">Senior Secondary</a>\n            <a href=\"/downloads\" class=\"\" data-wb-text-id=\"t7\">Downloads &amp; Circulars</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"imgbox\" style=\"margin-bottom: 24px\">\n            <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/library.svg\" alt=\"\" data-wb-media-key=\"m0\">\n          </div>\n          <p style=\"font-size: 18px\" data-wb-text-id=\"t8\">\n            Focused board preparation with mentoring, regular practice tests and career orientation.\n          </p>\n          <h3 data-wb-text-id=\"t9\">Programme focus</h3>\n          <div class=\"grid g2\">\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #3aa76d\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t10\">CBSE Class X board preparation</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #3aa76d\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t11\">Personal mentoring groups</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #3aa76d\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t12\">Skill electives (IT, AI)</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #3aa76d\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t13\">Career guidance sessions</b>\n            </div>\n          </div>\n          <h3 data-wb-text-id=\"t14\">Admission at this stage</h3>\n          <div class=\"scroll\">\n            <table class=\"stack\" data-wb-school-classes=\"\">\n              <thead>\n                <tr>\n                  <th data-wb-text-id=\"t15\">Class</th>\n                  <th data-wb-text-id=\"t16\">Eligibility</th>\n                  <th data-wb-text-id=\"t17\">Admission fee</th>\n                  <th data-wb-text-id=\"t18\">Seats</th>\n                </tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t19\">Class IX</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t20\">14y</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t21\">₹30,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t22\">9 available</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t23\">Class X</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t24\">15y</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t25\">₹30,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t26\">2 available</td>\n                </tr>\n              </tbody>\n            </table>\n          </div>\n          <div style=\"display: flex; gap: 12px; margin-top: 24px; flex-wrap: wrap\">\n            <a class=\"btn sun\" href=\"/apply-online\" data-wb-text-id=\"t27\">Apply for Secondary School</a>\n            <a class=\"btn light\" href=\"/admission-enquiry\" data-wb-text-id=\"t28\">Ask a question</a>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b4035249788b{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035249788b *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035249788b{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035249788b h3, .wb-site .wbi-b4035249788b h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b4035249788b h3{font-size: 20px;}\n.wb-site .wbi-b4035249788b p{margin: 0 0 1em;}\n.wb-site .wbi-b4035249788b a{color: var(--teal);}\n.wb-site .wbi-b4035249788b img, .wb-site .wbi-b4035249788b svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b4035249788b :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n.wb-site .wbi-b4035249788b .scroll{overflow-x: auto;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035249788b *, .wb-site .wbi-b4035249788b *::before, .wb-site .wbi-b4035249788b *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035249788b .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b4035249788b .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b4035249788b .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b4035249788b .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b4035249788b .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b4035249788b .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b4035249788b .g2{grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));}\n.wb-site .wbi-b4035249788b .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b4035249788b .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b4035249788b table{width: 100%;\n  border-collapse: collapse;\n  font-size: 14px;}\n.wb-site .wbi-b4035249788b th{text-align: left;\n  font-size: 12px;\n  color: var(--muted);\n  font-weight: 800;\n  padding: 10px;\n  border-bottom: 2px solid var(--line);\n  white-space: nowrap;}\n.wb-site .wbi-b4035249788b td{padding: 10px;\n  border-bottom: 1px solid var(--line);\n  vertical-align: middle;}\n@container wb-site (max-width: 600px){.wb-site .wbi-b4035249788b table{font-size: 13px;}\n.wb-site .wbi-b4035249788b .stack thead{display: none;}\n.wb-site .wbi-b4035249788b .stack tr{display: grid;\n    padding-block: 10px;\n    border-bottom: 1px solid var(--line);}\n.wb-site .wbi-b4035249788b .stack td{display: flow-root;\n    border: 0;\n    padding: 3px 0;\n    padding-inline-start: 8em;\n    text-align: start;}\n.wb-site .wbi-b4035249788b .stack td::before{content: attr(data-l);\n    float: inline-start;\n    width: 7.5em;\n    margin-inline-start: -8em;\n    white-space: normal;\n    color: var(--muted);\n    font-size: 12px;\n    font-weight: 700;}}\n.wb-site .wbi-b4035249788b img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b4035249788b .btn{display: none !important;}\n.wb-site .wbi-b4035249788b{background: #fff}}\n@container wb-site (max-width: 600px){.wb-site .wbi-b4035249788b .stack td{text-align: start !important;}}\n.wb-site .wbi-b4035249788b .imgbox{border-radius: 24px;\n  overflow: hidden;\n  position: relative;}\n.wb-site .wbi-b4035249788b .imgbox .art{width: 100%;\n  aspect-ratio: 3/2;\n  height: auto;}\n.wb-site .wbi-b4035249788b .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b4035249788b .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b4035249788b .side{order: 2;}}\n.wb-site .wbi-b4035249788b .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b4035249788b .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b4035249788b .side a.on, .wb-site .wbi-b4035249788b .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b4035249788b .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b4035249788b .prose{max-width: 860px;}\n.wb-site .wbi-b4035249788b .prose h3{margin-top: 28px;}\n.wb-site .wbi-b4035249788b{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035249788b",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Academics"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Academic Programmes"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Kindergarten"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Primary School"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Middle School"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Secondary School"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Senior Secondary"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Downloads & Circulars"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Focused board preparation with mentoring, regular practice tests and career orientation."
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Programme focus"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "CBSE Class X board preparation"
      },
      {
       "id": "t11",
       "label": "Bold text",
       "value": "Personal mentoring groups"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "Skill electives (IT, AI)"
      },
      {
       "id": "t13",
       "label": "Bold text",
       "value": "Career guidance sessions"
      },
      {
       "id": "t14",
       "label": "Subheading",
       "value": "Admission at this stage"
      },
      {
       "id": "t15",
       "label": "Table heading",
       "value": "Class"
      },
      {
       "id": "t16",
       "label": "Table heading",
       "value": "Eligibility"
      },
      {
       "id": "t17",
       "label": "Table heading",
       "value": "Admission fee"
      },
      {
       "id": "t18",
       "label": "Table heading",
       "value": "Seats"
      },
      {
       "id": "t19",
       "label": "Bold text",
       "value": "Class IX"
      },
      {
       "id": "t20",
       "label": "Table cell",
       "value": "14y"
      },
      {
       "id": "t21",
       "label": "Table cell",
       "value": "₹30,000"
      },
      {
       "id": "t22",
       "label": "Table cell",
       "value": "9 available"
      },
      {
       "id": "t23",
       "label": "Bold text",
       "value": "Class X"
      },
      {
       "id": "t24",
       "label": "Table cell",
       "value": "15y"
      },
      {
       "id": "t25",
       "label": "Table cell",
       "value": "₹30,000"
      },
      {
       "id": "t26",
       "label": "Table cell",
       "value": "2 available"
      },
      {
       "id": "t27",
       "label": "Link",
       "value": "Apply for Secondary School"
      },
      {
       "id": "t28",
       "label": "Link",
       "value": "Ask a question"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/library.svg"
      }
     ]
    }
   }
  ],
  "programme-senior": [
   {
    "id": "5b0b20a3-0b2a-4696-8173-013a26d81f2a",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Senior Secondary",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/academic-programmes\" data-wb-text-id=\"t1\">Academics</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Senior Secondary</h1>\n          <p data-wb-text-id=\"t3\">Classes XI – XII · 16 – 17 years</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352794399{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352794399 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352794399{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352794399 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352794399 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352794399 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352794399 a{color: var(--teal);}\n.wb-site .wbi-b40352794399 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352794399 *, .wb-site .wbi-b40352794399 *::before, .wb-site .wbi-b40352794399 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352794399 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352794399{background: #fff}}\n.wb-site .wbi-b40352794399 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352794399 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352794399 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b40352794399 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352794399 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352794399 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352794399{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352794399",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Academics"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Senior Secondary"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Classes XI – XII · 16 – 17 years"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "13860082-a729-4508-bb83-df6523758212",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Programme focus",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Academics</h4>\n            <a href=\"/academic-programmes\" class=\"\" data-wb-text-id=\"t1\">Academic Programmes</a>\n            <a href=\"/programme-kindergarten\" class=\"\" data-wb-text-id=\"t2\">Kindergarten</a>\n            <a href=\"/programme-primary\" class=\"\" data-wb-text-id=\"t3\">Primary School</a>\n            <a href=\"/programme-middle\" class=\"\" data-wb-text-id=\"t4\">Middle School</a>\n            <a href=\"/programme-secondary\" class=\"\" data-wb-text-id=\"t5\">Secondary School</a>\n            <a href=\"/programme-senior\" class=\"on\" data-wb-text-id=\"t6\">Senior Secondary</a>\n            <a href=\"/downloads\" class=\"\" data-wb-text-id=\"t7\">Downloads &amp; Circulars</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"imgbox\" style=\"margin-bottom: 24px\">\n            <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/computer.svg\" alt=\"\" data-wb-media-key=\"m0\">\n          </div>\n          <p style=\"font-size: 18px\" data-wb-text-id=\"t8\">\n            Science, Commerce and Humanities streams with entrance-exam orientation and university counselling.\n          </p>\n          <h3 data-wb-text-id=\"t9\">Programme focus</h3>\n          <div class=\"grid g2\">\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #12305a\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t10\">Science (PCM / PCB), Commerce, Humanities</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #12305a\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t11\">Entrance exam orientation</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #12305a\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t12\">University &amp; career counselling</b>\n            </div>\n            <div class=\"card\" style=\"padding: 14px; display: flex; gap: 10px; align-items: center\">\n              <span style=\"color: #12305a\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 12l5 5 9-10\"></path>\n                </svg>\n              </span>\n              <b data-wb-text-id=\"t13\">Research projects &amp; internships</b>\n            </div>\n          </div>\n          <h3 data-wb-text-id=\"t14\">Admission at this stage</h3>\n          <div class=\"scroll\">\n            <table class=\"stack\" data-wb-school-classes=\"\">\n              <thead>\n                <tr>\n                  <th data-wb-text-id=\"t15\">Class</th>\n                  <th data-wb-text-id=\"t16\">Eligibility</th>\n                  <th data-wb-text-id=\"t17\">Admission fee</th>\n                  <th data-wb-text-id=\"t18\">Seats</th>\n                </tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t19\">Class XI – Science</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t20\">Class X pass</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t21\">₹35,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t22\">36 available</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t23\">Class XI – Commerce</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t24\">Class X pass</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t25\">₹32,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t26\">38 available</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t27\">Class XI – Humanities</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t28\">Class X pass</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee\" data-wb-text-id=\"t29\">₹30,000</td>\n                  <td data-wb-school-seats=\"left\" data-l=\"Seats\" data-wb-text-id=\"t30\">28 available</td>\n                </tr>\n              </tbody>\n            </table>\n          </div>\n          <div style=\"display: flex; gap: 12px; margin-top: 24px; flex-wrap: wrap\">\n            <a class=\"btn sun\" href=\"/apply-online\" data-wb-text-id=\"t31\">Apply for Senior Secondary</a>\n            <a class=\"btn light\" href=\"/admission-enquiry\" data-wb-text-id=\"t32\">Ask a question</a>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352a57d1f{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352a57d1f *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352a57d1f{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352a57d1f h3, .wb-site .wbi-b40352a57d1f h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352a57d1f h3{font-size: 20px;}\n.wb-site .wbi-b40352a57d1f p{margin: 0 0 1em;}\n.wb-site .wbi-b40352a57d1f a{color: var(--teal);}\n.wb-site .wbi-b40352a57d1f img, .wb-site .wbi-b40352a57d1f svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352a57d1f :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n.wb-site .wbi-b40352a57d1f .scroll{overflow-x: auto;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352a57d1f *, .wb-site .wbi-b40352a57d1f *::before, .wb-site .wbi-b40352a57d1f *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352a57d1f .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352a57d1f .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b40352a57d1f .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b40352a57d1f .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b40352a57d1f .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b40352a57d1f .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b40352a57d1f .g2{grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));}\n.wb-site .wbi-b40352a57d1f .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b40352a57d1f .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b40352a57d1f table{width: 100%;\n  border-collapse: collapse;\n  font-size: 14px;}\n.wb-site .wbi-b40352a57d1f th{text-align: left;\n  font-size: 12px;\n  color: var(--muted);\n  font-weight: 800;\n  padding: 10px;\n  border-bottom: 2px solid var(--line);\n  white-space: nowrap;}\n.wb-site .wbi-b40352a57d1f td{padding: 10px;\n  border-bottom: 1px solid var(--line);\n  vertical-align: middle;}\n@container wb-site (max-width: 600px){.wb-site .wbi-b40352a57d1f table{font-size: 13px;}\n.wb-site .wbi-b40352a57d1f .stack thead{display: none;}\n.wb-site .wbi-b40352a57d1f .stack tr{display: grid;\n    padding-block: 10px;\n    border-bottom: 1px solid var(--line);}\n.wb-site .wbi-b40352a57d1f .stack td{display: flow-root;\n    border: 0;\n    padding: 3px 0;\n    padding-inline-start: 8em;\n    text-align: start;}\n.wb-site .wbi-b40352a57d1f .stack td::before{content: attr(data-l);\n    float: inline-start;\n    width: 7.5em;\n    margin-inline-start: -8em;\n    white-space: normal;\n    color: var(--muted);\n    font-size: 12px;\n    font-weight: 700;}}\n.wb-site .wbi-b40352a57d1f img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b40352a57d1f .btn{display: none !important;}\n.wb-site .wbi-b40352a57d1f{background: #fff}}\n@container wb-site (max-width: 600px){.wb-site .wbi-b40352a57d1f .stack td{text-align: start !important;}}\n.wb-site .wbi-b40352a57d1f .imgbox{border-radius: 24px;\n  overflow: hidden;\n  position: relative;}\n.wb-site .wbi-b40352a57d1f .imgbox .art{width: 100%;\n  aspect-ratio: 3/2;\n  height: auto;}\n.wb-site .wbi-b40352a57d1f .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352a57d1f .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b40352a57d1f .side{order: 2;}}\n.wb-site .wbi-b40352a57d1f .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b40352a57d1f .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b40352a57d1f .side a.on, .wb-site .wbi-b40352a57d1f .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b40352a57d1f .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b40352a57d1f .prose{max-width: 860px;}\n.wb-site .wbi-b40352a57d1f .prose h3{margin-top: 28px;}\n.wb-site .wbi-b40352a57d1f{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352a57d1f",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Academics"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Academic Programmes"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Kindergarten"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Primary School"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Middle School"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Secondary School"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Senior Secondary"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Downloads & Circulars"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Science, Commerce and Humanities streams with entrance-exam orientation and university counselling."
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Programme focus"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "Science (PCM / PCB), Commerce, Humanities"
      },
      {
       "id": "t11",
       "label": "Bold text",
       "value": "Entrance exam orientation"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "University & career counselling"
      },
      {
       "id": "t13",
       "label": "Bold text",
       "value": "Research projects & internships"
      },
      {
       "id": "t14",
       "label": "Subheading",
       "value": "Admission at this stage"
      },
      {
       "id": "t15",
       "label": "Table heading",
       "value": "Class"
      },
      {
       "id": "t16",
       "label": "Table heading",
       "value": "Eligibility"
      },
      {
       "id": "t17",
       "label": "Table heading",
       "value": "Admission fee"
      },
      {
       "id": "t18",
       "label": "Table heading",
       "value": "Seats"
      },
      {
       "id": "t19",
       "label": "Bold text",
       "value": "Class XI – Science"
      },
      {
       "id": "t20",
       "label": "Table cell",
       "value": "Class X pass"
      },
      {
       "id": "t21",
       "label": "Table cell",
       "value": "₹35,000"
      },
      {
       "id": "t22",
       "label": "Table cell",
       "value": "36 available"
      },
      {
       "id": "t23",
       "label": "Bold text",
       "value": "Class XI – Commerce"
      },
      {
       "id": "t24",
       "label": "Table cell",
       "value": "Class X pass"
      },
      {
       "id": "t25",
       "label": "Table cell",
       "value": "₹32,000"
      },
      {
       "id": "t26",
       "label": "Table cell",
       "value": "38 available"
      },
      {
       "id": "t27",
       "label": "Bold text",
       "value": "Class XI – Humanities"
      },
      {
       "id": "t28",
       "label": "Table cell",
       "value": "Class X pass"
      },
      {
       "id": "t29",
       "label": "Table cell",
       "value": "₹30,000"
      },
      {
       "id": "t30",
       "label": "Table cell",
       "value": "28 available"
      },
      {
       "id": "t31",
       "label": "Link",
       "value": "Apply for Senior Secondary"
      },
      {
       "id": "t32",
       "label": "Link",
       "value": "Ask a question"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/computer.svg"
      }
     ]
    }
   }
  ],
  "downloads": [
   {
    "id": "a58efc50-35ad-49cb-ab94-31358341d8dc",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Downloads and Circulars",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/academic-programmes\" data-wb-text-id=\"t1\">Academics</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Downloads and Circulars</h1>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352c4e332{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352c4e332 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352c4e332{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352c4e332 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352c4e332 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352c4e332 a{color: var(--teal);}\n.wb-site .wbi-b40352c4e332 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352c4e332 *, .wb-site .wbi-b40352c4e332 *::before, .wb-site .wbi-b40352c4e332 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352c4e332 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352c4e332{background: #fff}}\n.wb-site .wbi-b40352c4e332 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352c4e332 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352c4e332 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352c4e332 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352c4e332 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352c4e332{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352c4e332",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Academics"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Downloads and Circulars"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "db6be291-87fc-45e4-a221-f7da7ccacbeb",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Downloads block 2",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Academics</h4>\n            <a href=\"/academic-programmes\" class=\"\" data-wb-text-id=\"t1\">Academic Programmes</a>\n            <a href=\"/programme-kindergarten\" class=\"\" data-wb-text-id=\"t2\">Kindergarten</a>\n            <a href=\"/programme-primary\" class=\"\" data-wb-text-id=\"t3\">Primary School</a>\n            <a href=\"/programme-middle\" class=\"\" data-wb-text-id=\"t4\">Middle School</a>\n            <a href=\"/programme-secondary\" class=\"\" data-wb-text-id=\"t5\">Secondary School</a>\n            <a href=\"/programme-senior\" class=\"\" data-wb-text-id=\"t6\">Senior Secondary</a>\n            <a href=\"/downloads\" class=\"on\" data-wb-text-id=\"t7\">Downloads &amp; Circulars</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"scroll\">\n            <table class=\"stack\">\n              <thead>\n                <tr>\n                  <th data-wb-text-id=\"t8\">Document</th>\n                  <th data-wb-text-id=\"t9\">Category</th>\n                  <th data-wb-text-id=\"t10\">Size</th>\n                  <th></th>\n                </tr>\n              </thead>\n              <tbody data-wb-school-downloads=\"\">\n                <tr>\n                  <td data-l=\"Document\"><b data-wb-school-doc=\"title\" data-wb-text-id=\"t11\">School Prospectus 2027–28</b></td>\n                  <td data-l=\"Category\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-doc=\"category\" data-wb-text-id=\"t12\">\n                      Admissions\n                    </span>\n                  </td>\n                  <td data-wb-school-doc=\"size\" data-l=\"Size\"></td>\n                  <td data-l=\"\">\n                    <a class=\"btn light sm\" href=\"/contact\" data-wb-school-doc=\"link\" data-wb-text-id=\"t13\">Request copy</a>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Document\"><b data-wb-school-doc=\"title\" data-wb-text-id=\"t14\">Admission Guidelines 2027–28</b></td>\n                  <td data-l=\"Category\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-doc=\"category\" data-wb-text-id=\"t15\">\n                      Admissions\n                    </span>\n                  </td>\n                  <td data-wb-school-doc=\"size\" data-l=\"Size\"></td>\n                  <td data-l=\"\">\n                    <a class=\"btn light sm\" href=\"/contact\" data-wb-school-doc=\"link\" data-wb-text-id=\"t16\">Request copy</a>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Document\"><b data-wb-school-doc=\"title\" data-wb-text-id=\"t17\">Fee Structure 2027–28</b></td>\n                  <td data-l=\"Category\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-doc=\"category\" data-wb-text-id=\"t18\">\n                      Admissions\n                    </span>\n                  </td>\n                  <td data-wb-school-doc=\"size\" data-l=\"Size\"></td>\n                  <td data-l=\"\">\n                    <a class=\"btn light sm\" href=\"/contact\" data-wb-school-doc=\"link\" data-wb-text-id=\"t19\">Request copy</a>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Document\"><b data-wb-school-doc=\"title\" data-wb-text-id=\"t20\">Circular: Winter Break Schedule</b></td>\n                  <td data-l=\"Category\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-doc=\"category\" data-wb-text-id=\"t21\">\n                      Circular\n                    </span>\n                  </td>\n                  <td data-wb-school-doc=\"size\" data-l=\"Size\"></td>\n                  <td data-l=\"\">\n                    <a class=\"btn light sm\" href=\"/contact\" data-wb-school-doc=\"link\" data-wb-text-id=\"t22\">Request copy</a>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Document\"><b data-wb-school-doc=\"title\" data-wb-text-id=\"t23\">Circular: Annual Day Rehearsals</b></td>\n                  <td data-l=\"Category\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-doc=\"category\" data-wb-text-id=\"t24\">\n                      Circular\n                    </span>\n                  </td>\n                  <td data-wb-school-doc=\"size\" data-l=\"Size\"></td>\n                  <td data-l=\"\">\n                    <a class=\"btn light sm\" href=\"/contact\" data-wb-school-doc=\"link\" data-wb-text-id=\"t25\">Request copy</a>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Document\"><b data-wb-school-doc=\"title\" data-wb-text-id=\"t26\">Transport Routes &amp; Stops</b></td>\n                  <td data-l=\"Category\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-doc=\"category\" data-wb-text-id=\"t27\">\n                      Transport\n                    </span>\n                  </td>\n                  <td data-wb-school-doc=\"size\" data-l=\"Size\"></td>\n                  <td data-l=\"\">\n                    <a class=\"btn light sm\" href=\"/contact\" data-wb-school-doc=\"link\" data-wb-text-id=\"t28\">Request copy</a>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Document\"><b data-wb-school-doc=\"title\" data-wb-text-id=\"t29\">School Calendar 2026–27</b></td>\n                  <td data-l=\"Category\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-doc=\"category\" data-wb-text-id=\"t30\">\n                      General\n                    </span>\n                  </td>\n                  <td data-wb-school-doc=\"size\" data-l=\"Size\"></td>\n                  <td data-l=\"\">\n                    <a class=\"btn light sm\" href=\"/contact\" data-wb-school-doc=\"link\" data-wb-text-id=\"t31\">Request copy</a>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Document\"><b data-wb-school-doc=\"title\" data-wb-text-id=\"t32\">Book List – Classes I to V</b></td>\n                  <td data-l=\"Category\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-doc=\"category\" data-wb-text-id=\"t33\">\n                      Academics\n                    </span>\n                  </td>\n                  <td data-wb-school-doc=\"size\" data-l=\"Size\"></td>\n                  <td data-l=\"\">\n                    <a class=\"btn light sm\" href=\"/contact\" data-wb-school-doc=\"link\" data-wb-text-id=\"t34\">Request copy</a>\n                  </td>\n                </tr>\n              </tbody>\n            </table>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352c5b6ca{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352c5b6ca *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352c5b6ca{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352c5b6ca h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352c5b6ca a{color: var(--teal);}\n.wb-site .wbi-b40352c5b6ca :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n.wb-site .wbi-b40352c5b6ca .scroll{overflow-x: auto;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352c5b6ca *, .wb-site .wbi-b40352c5b6ca *::before, .wb-site .wbi-b40352c5b6ca *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352c5b6ca .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352c5b6ca .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b40352c5b6ca .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b40352c5b6ca .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b40352c5b6ca .btn.sm{min-height: 36px;\n  padding: 6px 14px;\n  font-size: 13px;}\n.wb-site .wbi-b40352c5b6ca .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b40352c5b6ca .pill{display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 3px 10px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;}\n.wb-site .wbi-b40352c5b6ca .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b40352c5b6ca table{width: 100%;\n  border-collapse: collapse;\n  font-size: 14px;}\n.wb-site .wbi-b40352c5b6ca th{text-align: left;\n  font-size: 12px;\n  color: var(--muted);\n  font-weight: 800;\n  padding: 10px;\n  border-bottom: 2px solid var(--line);\n  white-space: nowrap;}\n.wb-site .wbi-b40352c5b6ca td{padding: 10px;\n  border-bottom: 1px solid var(--line);\n  vertical-align: middle;}\n@container wb-site (max-width: 600px){.wb-site .wbi-b40352c5b6ca table{font-size: 13px;}\n.wb-site .wbi-b40352c5b6ca .stack thead{display: none;}\n.wb-site .wbi-b40352c5b6ca .stack tr{display: grid;\n    padding-block: 10px;\n    border-bottom: 1px solid var(--line);}\n.wb-site .wbi-b40352c5b6ca .stack td{display: flow-root;\n    border: 0;\n    padding: 3px 0;\n    padding-inline-start: 8em;\n    text-align: start;}\n.wb-site .wbi-b40352c5b6ca .stack td::before{content: attr(data-l);\n    float: inline-start;\n    width: 7.5em;\n    margin-inline-start: -8em;\n    white-space: normal;\n    color: var(--muted);\n    font-size: 12px;\n    font-weight: 700;}\n.wb-site .wbi-b40352c5b6ca .stack td:empty{display: none;}}\n@media print{.wb-site .wbi-b40352c5b6ca .btn{display: none !important;}\n.wb-site .wbi-b40352c5b6ca{background: #fff}}\n@container wb-site (max-width: 600px){.wb-site .wbi-b40352c5b6ca .stack td{text-align: start !important;}}\n.wb-site .wbi-b40352c5b6ca .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352c5b6ca .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b40352c5b6ca .side{order: 2;}}\n.wb-site .wbi-b40352c5b6ca .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b40352c5b6ca .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b40352c5b6ca .side a.on, .wb-site .wbi-b40352c5b6ca .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b40352c5b6ca .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b40352c5b6ca .prose{max-width: 860px;}\n.wb-site .wbi-b40352c5b6ca{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352c5b6ca",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Academics"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Academic Programmes"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Kindergarten"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Primary School"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Middle School"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Secondary School"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Senior Secondary"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Downloads & Circulars"
      },
      {
       "id": "t8",
       "label": "Table heading",
       "value": "Document"
      },
      {
       "id": "t9",
       "label": "Table heading",
       "value": "Category"
      },
      {
       "id": "t10",
       "label": "Table heading",
       "value": "Size"
      },
      {
       "id": "t11",
       "label": "Bold text",
       "value": "School Prospectus 2027–28"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Admissions"
      },
      {
       "id": "t13",
       "label": "Link",
       "value": "Request copy"
      },
      {
       "id": "t14",
       "label": "Bold text",
       "value": "Admission Guidelines 2027–28"
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Admissions"
      },
      {
       "id": "t16",
       "label": "Link",
       "value": "Request copy"
      },
      {
       "id": "t17",
       "label": "Bold text",
       "value": "Fee Structure 2027–28"
      },
      {
       "id": "t18",
       "label": "Text",
       "value": "Admissions"
      },
      {
       "id": "t19",
       "label": "Link",
       "value": "Request copy"
      },
      {
       "id": "t20",
       "label": "Bold text",
       "value": "Circular: Winter Break Schedule"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Circular"
      },
      {
       "id": "t22",
       "label": "Link",
       "value": "Request copy"
      },
      {
       "id": "t23",
       "label": "Bold text",
       "value": "Circular: Annual Day Rehearsals"
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "Circular"
      },
      {
       "id": "t25",
       "label": "Link",
       "value": "Request copy"
      },
      {
       "id": "t26",
       "label": "Bold text",
       "value": "Transport Routes & Stops"
      },
      {
       "id": "t27",
       "label": "Text",
       "value": "Transport"
      },
      {
       "id": "t28",
       "label": "Link",
       "value": "Request copy"
      },
      {
       "id": "t29",
       "label": "Bold text",
       "value": "School Calendar 2026–27"
      },
      {
       "id": "t30",
       "label": "Text",
       "value": "General"
      },
      {
       "id": "t31",
       "label": "Link",
       "value": "Request copy"
      },
      {
       "id": "t32",
       "label": "Bold text",
       "value": "Book List – Classes I to V"
      },
      {
       "id": "t33",
       "label": "Text",
       "value": "Academics"
      },
      {
       "id": "t34",
       "label": "Link",
       "value": "Request copy"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "admission-procedure": [
   {
    "id": "0a8191af-11df-41fc-9694-3d96aab6a749",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Admission Procedure",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a></div>\n          <h1 data-wb-text-id=\"t1\">Admission Procedure</h1>\n          <p data-wb-text-id=\"t2\">Admissions for 2027–28 are open for Pre-KG to Class IX and Class XI.</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b403524a6879{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403524a6879 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403524a6879{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403524a6879 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403524a6879 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b403524a6879 p{margin: 0 0 1em;}\n.wb-site .wbi-b403524a6879 a{color: var(--teal);}\n.wb-site .wbi-b403524a6879 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403524a6879 *, .wb-site .wbi-b403524a6879 *::before, .wb-site .wbi-b403524a6879 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403524a6879 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b403524a6879{background: #fff}}\n.wb-site .wbi-b403524a6879 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b403524a6879 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b403524a6879 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b403524a6879 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b403524a6879 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b403524a6879 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b403524a6879{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b403524a6879",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Admission Procedure"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Admissions for 2027–28 are open for Pre-KG to Class IX and Class XI."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "4925aa4e-9f89-45a9-a4fd-5cf1fa460ea8",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "How to apply",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Admissions</h4>\n            <a href=\"/admission-procedure\" class=\"on\" data-wb-text-id=\"t1\">Admission Procedure</a>\n            <a href=\"/admission-eligibility\" class=\"\" data-wb-text-id=\"t2\">Admission Eligibility</a>\n            <a href=\"/fee-structure\" class=\"\" data-wb-text-id=\"t3\">Fee Structure</a>\n            <a href=\"/apply-online\" class=\"\" data-wb-text-id=\"t4\">Online Application</a>\n            <a href=\"/admission-enquiry\" class=\"\" data-wb-text-id=\"t5\">Admission Enquiry</a>\n            <a href=\"/book-campus-visit\" class=\"\" data-wb-text-id=\"t6\">Book a Campus Visit</a>\n            <a href=\"/track-application\" class=\"\" data-wb-text-id=\"t7\">Track Application</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"steps\" style=\"margin: 10px 0 36px\">\n            <div>\n              <b data-wb-text-id=\"t8\">Enquiry</b>\n              <span data-wb-text-id=\"t9\">Share your interest</span>\n            </div>\n            <div>\n              <b data-wb-text-id=\"t10\">Online Application</b>\n              <span data-wb-text-id=\"t11\">Fill the form online</span>\n            </div>\n            <div>\n              <b data-wb-text-id=\"t12\">Document Verification</b>\n              <span data-wb-text-id=\"t13\">Upload &amp; verify</span>\n            </div>\n            <div>\n              <b data-wb-text-id=\"t14\">Admission Review</b>\n              <span data-wb-text-id=\"t15\">Review &amp; interaction</span>\n            </div>\n            <div>\n              <b data-wb-text-id=\"t16\">Approval</b>\n              <span data-wb-text-id=\"t17\">Seat offered</span>\n            </div>\n            <div>\n              <b data-wb-text-id=\"t18\">Fee Payment</b>\n              <span data-wb-text-id=\"t19\">Pay securely</span>\n            </div>\n            <div>\n              <b data-wb-text-id=\"t20\">Confirmation</b>\n              <span data-wb-text-id=\"t21\">Welcome aboard</span>\n            </div>\n          </div>\n          <h2 data-wb-text-id=\"t22\">How to apply</h2>\n          <ol>\n            <li data-wb-text-id=\"t23\">\n              <b data-wb-text-id=\"t24\">Enquire or visit.</b>\n              Submit an enquiry or book a campus visit to meet our team.\n            </li>\n            <li data-wb-text-id=\"t25\">\n              <b data-wb-text-id=\"t26\">Register on the Parent Portal</b>\n              and fill the online application. You can save a draft and continue later.\n            </li>\n            <li data-wb-text-id=\"t27\">\n              <b data-wb-text-id=\"t28\">Upload documents</b>\n              – birth certificate, photograph, report card and TC (where applicable).\n            </li>\n            <li data-wb-text-id=\"t29\">\n              <b data-wb-text-id=\"t30\">Pay the application fee</b>\n              online. A receipt is generated instantly.\n            </li>\n            <li data-wb-text-id=\"t31\">\n              <b data-wb-text-id=\"t32\">Review.</b>\n              The admissions office verifies documents. For Class XI, an interaction may be scheduled. No test or\n              interview is conducted for entry-level classes, as required by law.\n            </li>\n            <li data-wb-text-id=\"t33\">\n              <b data-wb-text-id=\"t34\">Approval &amp; seat offer.</b>\n              A seat is held for 7 days after approval.\n            </li>\n            <li data-wb-text-id=\"t35\">\n              <b data-wb-text-id=\"t36\">Pay the admission fee</b>\n              to confirm the seat and receive the confirmation letter.\n            </li>\n          </ol>\n          <div class=\"info\" data-wb-text-id=\"t37\">\n            <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n              <circle cx=\"12\" cy=\"12\" r=\"9\"></circle>\n              <path d=\"M12 11v6M12 7.5v.5\"></path>\n            </svg>\n            Admission is subject to seat availability and age eligibility. A completed application does not guarantee a\n            seat.\n          </div>\n          <h3 data-wb-text-id=\"t38\">Important dates (sample)</h3>\n          <table>\n            <tbody>\n              <tr>\n                <td data-wb-text-id=\"t39\">Applications open</td>\n                <td><b data-wb-text-id=\"t40\">1 Nov 2026</b></td>\n              </tr>\n              <tr>\n                <td data-wb-text-id=\"t41\">Last date to apply</td>\n                <td><b data-wb-text-id=\"t42\">31 Mar 2027</b></td>\n              </tr>\n              <tr>\n                <td data-wb-text-id=\"t43\">Academic year begins</td>\n                <td><b data-wb-text-id=\"t44\">1 Jun 2027</b></td>\n              </tr>\n            </tbody>\n          </table>\n          <div style=\"display: flex; gap: 12px; margin-top: 26px; flex-wrap: wrap\">\n            <a class=\"btn sun\" href=\"/apply-online\" data-wb-text-id=\"t45\">Start application</a>\n            <a class=\"btn light\" href=\"/admission-eligibility\" data-wb-text-id=\"t46\">Check eligibility</a>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b403528f72de{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403528f72de *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403528f72de{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403528f72de h2, .wb-site .wbi-b403528f72de h3, .wb-site .wbi-b403528f72de h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403528f72de h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b403528f72de h3{font-size: 20px;}\n.wb-site .wbi-b403528f72de a{color: var(--teal);}\n.wb-site .wbi-b403528f72de svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b403528f72de :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403528f72de *, .wb-site .wbi-b403528f72de *::before, .wb-site .wbi-b403528f72de *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403528f72de .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403528f72de .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b403528f72de .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b403528f72de .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b403528f72de .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b403528f72de .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b403528f72de .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b403528f72de table{width: 100%;\n  border-collapse: collapse;\n  font-size: 14px;}\n.wb-site .wbi-b403528f72de td{padding: 10px;\n  border-bottom: 1px solid var(--line);\n  vertical-align: middle;}\n@container wb-site (max-width: 600px){.wb-site .wbi-b403528f72de table{font-size: 13px;}}\n@media print{.wb-site .wbi-b403528f72de .btn{display: none !important;}\n.wb-site .wbi-b403528f72de{background: #fff}}\n.wb-site .wbi-b403528f72de .steps{display: grid;\n  grid-template-columns: repeat(7, minmax(0, 1fr));\n  gap: 10px;\n  counter-reset: s;\n  position: relative;}\n.wb-site .wbi-b403528f72de .steps div{text-align: center;\n  position: relative;}\n.wb-site .wbi-b403528f72de .steps div::before{counter-increment: s;\n  content: counter(s);\n  display: grid;\n  place-items: center;\n  width: 54px;\n  height: 54px;\n  margin: 0 auto 10px;\n  border-radius: 50%;\n  background: var(--card);\n  border: 3px solid var(--teal);\n  font-family: var(--hfont);\n  font-weight: 800;\n  font-size: 20px;\n  color: var(--teal);\n  position: relative;\n  z-index: 1;}\n.wb-site .wbi-b403528f72de .steps div:nth-child(n + 5)::before{border-color: var(--sun);\n  color: #b37a00;}\n.wb-site .wbi-b403528f72de .steps div:last-child::before{background: var(--teal);\n  color: #fff;\n  content: \"✓\";}\n.wb-site .wbi-b403528f72de .steps div:not(:last-child)::after{content: \"\";\n  position: absolute;\n  top: 27px;\n  left: calc(50% + 27px);\n  right: calc(-50% + 27px);\n  height: 3px;\n  background: var(--line);}\n.wb-site .wbi-b403528f72de .steps b{font-family: var(--hfont);\n  font-size: 14px;\n  display: block;}\n.wb-site .wbi-b403528f72de .steps span{font-size: 12.5px;\n  color: var(--muted);}\n@container wb-site (max-width: 900px){.wb-site .wbi-b403528f72de .steps{grid-template-columns: 1fr;\n    gap: 0;}\n.wb-site .wbi-b403528f72de .steps div{display: grid;\n    grid-template-columns: 54px 1fr;\n    gap: 14px;\n    text-align: left;\n    padding-bottom: 18px;}\n.wb-site .wbi-b403528f72de .steps div::before{margin: 0;\n    grid-row: span 2;}\n.wb-site .wbi-b403528f72de .steps div:not(:last-child)::after{left: 26px;\n    right: auto;\n    width: 3px;\n    top: 54px;\n    bottom: 0;\n    height: auto;}}\n.wb-site .wbi-b403528f72de .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b403528f72de .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b403528f72de .side{order: 2;}}\n.wb-site .wbi-b403528f72de .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b403528f72de .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b403528f72de .side a.on, .wb-site .wbi-b403528f72de .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b403528f72de .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b403528f72de .prose{max-width: 860px;}\n.wb-site .wbi-b403528f72de .prose h2{font-size: 28px;\n  margin-top: 8px;}\n.wb-site .wbi-b403528f72de .prose h3{margin-top: 28px;}\n.wb-site .wbi-b403528f72de .prose li{margin-bottom: 6px;}\n.wb-site .wbi-b403528f72de .info{background: var(--bg2);\n  border-radius: 14px;\n  padding: 16px 18px;\n  border-left: 4px solid var(--sun);\n  font-size: 15px;\n  margin: 18px 0;}\n.wb-site .wbi-b403528f72de{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b403528f72de",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Admissions"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admission Procedure"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Admission Eligibility"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Fee Structure"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Online Application"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Admission Enquiry"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Book a Campus Visit"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Track Application"
      },
      {
       "id": "t8",
       "label": "Bold text",
       "value": "Enquiry"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Share your interest"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "Online Application"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "Fill the form online"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "Document Verification"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "Upload & verify"
      },
      {
       "id": "t14",
       "label": "Bold text",
       "value": "Admission Review"
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Review & interaction"
      },
      {
       "id": "t16",
       "label": "Bold text",
       "value": "Approval"
      },
      {
       "id": "t17",
       "label": "Text",
       "value": "Seat offered"
      },
      {
       "id": "t18",
       "label": "Bold text",
       "value": "Fee Payment"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "Pay securely"
      },
      {
       "id": "t20",
       "label": "Bold text",
       "value": "Confirmation"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Welcome aboard"
      },
      {
       "id": "t22",
       "label": "Heading",
       "value": "How to apply"
      },
      {
       "id": "t23",
       "label": "List item",
       "value": "Submit an enquiry or book a campus visit to meet our team."
      },
      {
       "id": "t24",
       "label": "Bold text",
       "value": "Enquire or visit."
      },
      {
       "id": "t25",
       "label": "List item",
       "value": "and fill the online application. You can save a draft and continue later."
      },
      {
       "id": "t26",
       "label": "Bold text",
       "value": "Register on the Parent Portal"
      },
      {
       "id": "t27",
       "label": "List item",
       "value": "– birth certificate, photograph, report card and TC (where applicable)."
      },
      {
       "id": "t28",
       "label": "Bold text",
       "value": "Upload documents"
      },
      {
       "id": "t29",
       "label": "List item",
       "value": "online. A receipt is generated instantly."
      },
      {
       "id": "t30",
       "label": "Bold text",
       "value": "Pay the application fee"
      },
      {
       "id": "t31",
       "label": "List item",
       "value": "The admissions office verifies documents. For Class XI, an interaction may be scheduled. No test or interview is conducted for entry-level classes, as required by law."
      },
      {
       "id": "t32",
       "label": "Bold text",
       "value": "Review."
      },
      {
       "id": "t33",
       "label": "List item",
       "value": "A seat is held for 7 days after approval."
      },
      {
       "id": "t34",
       "label": "Bold text",
       "value": "Approval & seat offer."
      },
      {
       "id": "t35",
       "label": "List item",
       "value": "to confirm the seat and receive the confirmation letter."
      },
      {
       "id": "t36",
       "label": "Bold text",
       "value": "Pay the admission fee"
      },
      {
       "id": "t37",
       "label": "Text",
       "value": "Admission is subject to seat availability and age eligibility. A completed application does not guarantee a seat."
      },
      {
       "id": "t38",
       "label": "Subheading",
       "value": "Important dates (sample)"
      },
      {
       "id": "t39",
       "label": "Table cell",
       "value": "Applications open"
      },
      {
       "id": "t40",
       "label": "Bold text",
       "value": "1 Nov 2026"
      },
      {
       "id": "t41",
       "label": "Table cell",
       "value": "Last date to apply"
      },
      {
       "id": "t42",
       "label": "Bold text",
       "value": "31 Mar 2027"
      },
      {
       "id": "t43",
       "label": "Table cell",
       "value": "Academic year begins"
      },
      {
       "id": "t44",
       "label": "Bold text",
       "value": "1 Jun 2027"
      },
      {
       "id": "t45",
       "label": "Link",
       "value": "Start application"
      },
      {
       "id": "t46",
       "label": "Link",
       "value": "Check eligibility"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "admission-eligibility": [
   {
    "id": "cd672b49-92db-4e62-8194-c27276e803d7",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Admission Eligibility",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/admission-procedure\" data-wb-text-id=\"t1\">Admissions</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Admission Eligibility</h1>\n          <p data-wb-text-id=\"t3\">Age criteria and seat availability for 2027–28.</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352827220{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352827220 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352827220{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352827220 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352827220 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352827220 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352827220 a{color: var(--teal);}\n.wb-site .wbi-b40352827220 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352827220 *, .wb-site .wbi-b40352827220 *::before, .wb-site .wbi-b40352827220 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352827220 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352827220{background: #fff}}\n.wb-site .wbi-b40352827220 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352827220 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352827220 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b40352827220 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352827220 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352827220 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352827220{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352827220",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admissions"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Admission Eligibility"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Age criteria and seat availability for 2027–28."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "c634dfef-3654-432b-8cfc-f141bf467c1c",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Check your child’s eligibility",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Admissions</h4>\n            <a href=\"/admission-procedure\" class=\"\" data-wb-text-id=\"t1\">Admission Procedure</a>\n            <a href=\"/admission-eligibility\" class=\"on\" data-wb-text-id=\"t2\">Admission Eligibility</a>\n            <a href=\"/fee-structure\" class=\"\" data-wb-text-id=\"t3\">Fee Structure</a>\n            <a href=\"/apply-online\" class=\"\" data-wb-text-id=\"t4\">Online Application</a>\n            <a href=\"/admission-enquiry\" class=\"\" data-wb-text-id=\"t5\">Admission Enquiry</a>\n            <a href=\"/book-campus-visit\" class=\"\" data-wb-text-id=\"t6\">Book a Campus Visit</a>\n            <a href=\"/track-application\" class=\"\" data-wb-text-id=\"t7\">Track Application</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <p data-wb-text-id=\"t8\">\n            Age is calculated as on\n            <b data-wb-text-id=\"t9\">31 March 2027</b>\n            , following CBSE and Kerala state guidelines.\n          </p>\n          <div class=\"scroll\">\n            <table class=\"stack\" data-wb-school-classes=\"\">\n              <thead>\n                <tr>\n                  <th data-wb-text-id=\"t10\">Class</th>\n                  <th data-wb-text-id=\"t11\">Eligibility</th>\n                  <th data-wb-text-id=\"t12\">Seats offered</th>\n                  <th data-wb-text-id=\"t13\">Availability</th>\n                </tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t14\">Pre-KG</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t15\">3y by 31 Mar</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t16\">30</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t17\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t18\">LKG</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t19\">4y by 31 Mar</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t20\">40</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t21\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t22\">UKG</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t23\">5y by 31 Mar</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t24\">40</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t25\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t26\">Class I</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t27\">6y by 31 Mar</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t28\">40</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t29\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t30\">Class II</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t31\">7y</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t32\">8</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t33\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t34\">Class III</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t35\">8y</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t36\">6</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t37\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t38\">Class IV</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t39\">9y</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t40\">6</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t41\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t42\">Class V</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t43\">10y</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t44\">5</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t45\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t46\">Class VI</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t47\">11y</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t48\">8</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t49\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t50\">Class VII</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t51\">12y</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t52\">6</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t53\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t54\">Class VIII</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t55\">13y</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t56\">5</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t57\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t58\">Class IX</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t59\">14y</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t60\">10</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t61\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t62\">Class X</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t63\">15y</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t64\">2</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #d68910 14%, transparent); color: #d68910\" data-wb-text-id=\"t65\">\n                      Few seats left\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t66\">Class XI – Science</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t67\">Class X pass</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t68\">40</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t69\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t70\">Class XI – Commerce</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t71\">Class X pass</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t72\">40</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t73\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t74\">Class XI – Humanities</b></td>\n                  <td data-l=\"Eligibility\" data-wb-text-id=\"t75\">Class X pass</td>\n                  <td data-wb-school-seats=\"offered\" data-l=\"Seats offered\" data-wb-text-id=\"t76\">30</td>\n                  <td data-wb-school-seats=\"status\" data-l=\"Availability\">\n                    <span class=\"pill\" style=\"background: color-mix(in srgb, #1e8449 14%, transparent); color: #1e8449\" data-wb-text-id=\"t77\">\n                      Open\n                    </span>\n                  </td>\n                </tr>\n              </tbody>\n            </table>\n          </div>\n          \n          <h3 data-wb-text-id=\"t78\">Check your child’s eligibility</h3>\n          <div class=\"card\" data-wb-age-on=\"2027-03-31\">\n            <div class=\"frow\">\n              <div class=\"field\">\n                <label for=\"elDob\" data-wb-text-id=\"t79\">Date of birth</label>\n                <input type=\"date\" id=\"elDob\" data-wb-age-dob=\"\">\n              </div>\n              <div class=\"field\">\n                <label for=\"elCls\" data-wb-text-id=\"t80\">Class</label>\n                <select id=\"elCls\" data-wb-age-for=\"\">\n                  <option value=\"0\" data-min=\"3\" data-wb-text-id=\"t81\">Pre-KG</option>\n                  <option value=\"1\" data-min=\"4\" data-wb-text-id=\"t82\">LKG</option>\n                  <option value=\"2\" data-min=\"5\" data-wb-text-id=\"t83\">UKG</option>\n                  <option value=\"3\" data-min=\"6\" data-wb-text-id=\"t84\">Class I</option>\n                  <option value=\"4\" data-min=\"7\" data-wb-text-id=\"t85\">Class II</option>\n                  <option value=\"5\" data-min=\"8\" data-wb-text-id=\"t86\">Class III</option>\n                  <option value=\"6\" data-min=\"9\" data-wb-text-id=\"t87\">Class IV</option>\n                  <option value=\"7\" data-min=\"10\" data-wb-text-id=\"t88\">Class V</option>\n                  <option value=\"8\" data-min=\"11\" data-wb-text-id=\"t89\">Class VI</option>\n                  <option value=\"9\" data-min=\"12\" data-wb-text-id=\"t90\">Class VII</option>\n                  <option value=\"10\" data-min=\"13\" data-wb-text-id=\"t91\">Class VIII</option>\n                  <option value=\"11\" data-min=\"14\" data-wb-text-id=\"t92\">Class IX</option>\n                  <option value=\"12\" data-min=\"15\" data-wb-text-id=\"t93\">Class X</option>\n                </select>\n              </div>\n            </div>\n            <button class=\"btn teal\" type=\"button\" data-wb-age-run=\"\" data-wb-text-id=\"t94\">Check eligibility</button>\n            <div class=\"info ageout\" role=\"status\" data-wb-age-out=\"\"></div><p style=\"margin:12px 0 0\"><a class=\"more\" href=\"/apply-online\" data-wb-text-id=\"t95\">Apply online</a></p>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352fec361{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352fec361 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352fec361{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352fec361 h3, .wb-site .wbi-b40352fec361 h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352fec361 h3{font-size: 20px;}\n.wb-site .wbi-b40352fec361 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352fec361 a{color: var(--teal);}\n.wb-site .wbi-b40352fec361 button, .wb-site .wbi-b40352fec361 input, .wb-site .wbi-b40352fec361 select{font: inherit;\n  color: inherit;}\n.wb-site .wbi-b40352fec361 input, .wb-site .wbi-b40352fec361 select{font-size: 16px;\n  width: 100%;\n  padding: 11px 13px;\n  border: 1.5px solid var(--line);\n  border-radius: 10px;\n  background: var(--card);}\n.wb-site .wbi-b40352fec361 input:focus, .wb-site .wbi-b40352fec361 select:focus{outline: none;\n  border-color: var(--teal);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--teal) 25%, transparent);}\n.wb-site .wbi-b40352fec361 label{display: block;\n  font-weight: 700;\n  font-size: 14px;\n  margin-bottom: 5px;}\n.wb-site .wbi-b40352fec361 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n.wb-site .wbi-b40352fec361 .scroll{overflow-x: auto;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352fec361 *, .wb-site .wbi-b40352fec361 *::before, .wb-site .wbi-b40352fec361 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352fec361 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352fec361 .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b40352fec361 .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b40352fec361 .btn.teal{background: var(--teal);\n  color: #fff;}\n.wb-site .wbi-b40352fec361 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b40352fec361 .pill{display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 3px 10px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;}\n.wb-site .wbi-b40352fec361 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b40352fec361 .field{margin-bottom: 14px;}\n.wb-site .wbi-b40352fec361 .frow{display: grid;\n  gap: 14px;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));}\n.wb-site .wbi-b40352fec361 table{width: 100%;\n  border-collapse: collapse;\n  font-size: 14px;}\n.wb-site .wbi-b40352fec361 th{text-align: left;\n  font-size: 12px;\n  color: var(--muted);\n  font-weight: 800;\n  padding: 10px;\n  border-bottom: 2px solid var(--line);\n  white-space: nowrap;}\n.wb-site .wbi-b40352fec361 td{padding: 10px;\n  border-bottom: 1px solid var(--line);\n  vertical-align: middle;}\n@container wb-site (max-width: 600px){.wb-site .wbi-b40352fec361 table{font-size: 13px;}\n.wb-site .wbi-b40352fec361 .stack thead{display: none;}\n.wb-site .wbi-b40352fec361 .stack tr{display: grid;\n    padding-block: 10px;\n    border-bottom: 1px solid var(--line);}\n.wb-site .wbi-b40352fec361 .stack td{display: flow-root;\n    border: 0;\n    padding: 3px 0;\n    padding-inline-start: 8em;\n    text-align: start;}\n.wb-site .wbi-b40352fec361 .stack td::before{content: attr(data-l);\n    float: inline-start;\n    width: 7.5em;\n    margin-inline-start: -8em;\n    white-space: normal;\n    color: var(--muted);\n    font-size: 12px;\n    font-weight: 700;}}\n@media print{.wb-site .wbi-b40352fec361 .btn, .wb-site .wbi-b40352fec361 .more{display: none !important;}\n.wb-site .wbi-b40352fec361{background: #fff}}\n@container wb-site (max-width: 600px){.wb-site .wbi-b40352fec361 .stack td{text-align: start !important;}}\n.wb-site .wbi-b40352fec361 .more{font-weight: 800;\n  color: var(--teal);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 14px;}\n.wb-site .wbi-b40352fec361 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352fec361 .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b40352fec361 .side{order: 2;}}\n.wb-site .wbi-b40352fec361 .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b40352fec361 .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b40352fec361 .side a.on, .wb-site .wbi-b40352fec361 .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b40352fec361 .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b40352fec361 .prose{max-width: 860px;}\n.wb-site .wbi-b40352fec361 .prose h3{margin-top: 28px;}\n.wb-site .wbi-b40352fec361 .info{background: var(--bg2);\n  border-radius: 14px;\n  padding: 16px 18px;\n  border-left: 4px solid var(--sun);\n  font-size: 15px;\n  margin: 18px 0;}\n.wb-site .wbi-b40352fec361{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}\n.wb-site .wbi-b40352fec361 .ageout:empty{display:none}\n.wb-site .wbi-b40352fec361 .ageout{margin-top:12px}\n.wb-site .wbi-b40352fec361 .ageout.is-good{border-color:#1e8449}\n.wb-site .wbi-b40352fec361 .ageout.is-bad{border-color:#c0392b}",
     "scope": "wbi-b40352fec361",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Admissions"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admission Procedure"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Admission Eligibility"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Fee Structure"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Online Application"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Admission Enquiry"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Book a Campus Visit"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Track Application"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Age is calculated as on , following CBSE and Kerala state guidelines."
      },
      {
       "id": "t9",
       "label": "Bold text",
       "value": "31 March 2027"
      },
      {
       "id": "t10",
       "label": "Table heading",
       "value": "Class"
      },
      {
       "id": "t11",
       "label": "Table heading",
       "value": "Eligibility"
      },
      {
       "id": "t12",
       "label": "Table heading",
       "value": "Seats offered"
      },
      {
       "id": "t13",
       "label": "Table heading",
       "value": "Availability"
      },
      {
       "id": "t14",
       "label": "Bold text",
       "value": "Pre-KG"
      },
      {
       "id": "t15",
       "label": "Table cell",
       "value": "3y by 31 Mar"
      },
      {
       "id": "t16",
       "label": "Table cell",
       "value": "30"
      },
      {
       "id": "t17",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t18",
       "label": "Bold text",
       "value": "LKG"
      },
      {
       "id": "t19",
       "label": "Table cell",
       "value": "4y by 31 Mar"
      },
      {
       "id": "t20",
       "label": "Table cell",
       "value": "40"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t22",
       "label": "Bold text",
       "value": "UKG"
      },
      {
       "id": "t23",
       "label": "Table cell",
       "value": "5y by 31 Mar"
      },
      {
       "id": "t24",
       "label": "Table cell",
       "value": "40"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t26",
       "label": "Bold text",
       "value": "Class I"
      },
      {
       "id": "t27",
       "label": "Table cell",
       "value": "6y by 31 Mar"
      },
      {
       "id": "t28",
       "label": "Table cell",
       "value": "40"
      },
      {
       "id": "t29",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t30",
       "label": "Bold text",
       "value": "Class II"
      },
      {
       "id": "t31",
       "label": "Table cell",
       "value": "7y"
      },
      {
       "id": "t32",
       "label": "Table cell",
       "value": "8"
      },
      {
       "id": "t33",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t34",
       "label": "Bold text",
       "value": "Class III"
      },
      {
       "id": "t35",
       "label": "Table cell",
       "value": "8y"
      },
      {
       "id": "t36",
       "label": "Table cell",
       "value": "6"
      },
      {
       "id": "t37",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t38",
       "label": "Bold text",
       "value": "Class IV"
      },
      {
       "id": "t39",
       "label": "Table cell",
       "value": "9y"
      },
      {
       "id": "t40",
       "label": "Table cell",
       "value": "6"
      },
      {
       "id": "t41",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t42",
       "label": "Bold text",
       "value": "Class V"
      },
      {
       "id": "t43",
       "label": "Table cell",
       "value": "10y"
      },
      {
       "id": "t44",
       "label": "Table cell",
       "value": "5"
      },
      {
       "id": "t45",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t46",
       "label": "Bold text",
       "value": "Class VI"
      },
      {
       "id": "t47",
       "label": "Table cell",
       "value": "11y"
      },
      {
       "id": "t48",
       "label": "Table cell",
       "value": "8"
      },
      {
       "id": "t49",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t50",
       "label": "Bold text",
       "value": "Class VII"
      },
      {
       "id": "t51",
       "label": "Table cell",
       "value": "12y"
      },
      {
       "id": "t52",
       "label": "Table cell",
       "value": "6"
      },
      {
       "id": "t53",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t54",
       "label": "Bold text",
       "value": "Class VIII"
      },
      {
       "id": "t55",
       "label": "Table cell",
       "value": "13y"
      },
      {
       "id": "t56",
       "label": "Table cell",
       "value": "5"
      },
      {
       "id": "t57",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t58",
       "label": "Bold text",
       "value": "Class IX"
      },
      {
       "id": "t59",
       "label": "Table cell",
       "value": "14y"
      },
      {
       "id": "t60",
       "label": "Table cell",
       "value": "10"
      },
      {
       "id": "t61",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t62",
       "label": "Bold text",
       "value": "Class X"
      },
      {
       "id": "t63",
       "label": "Table cell",
       "value": "15y"
      },
      {
       "id": "t64",
       "label": "Table cell",
       "value": "2"
      },
      {
       "id": "t65",
       "label": "Text",
       "value": "Few seats left"
      },
      {
       "id": "t66",
       "label": "Bold text",
       "value": "Class XI – Science"
      },
      {
       "id": "t67",
       "label": "Table cell",
       "value": "Class X pass"
      },
      {
       "id": "t68",
       "label": "Table cell",
       "value": "40"
      },
      {
       "id": "t69",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t70",
       "label": "Bold text",
       "value": "Class XI – Commerce"
      },
      {
       "id": "t71",
       "label": "Table cell",
       "value": "Class X pass"
      },
      {
       "id": "t72",
       "label": "Table cell",
       "value": "40"
      },
      {
       "id": "t73",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t74",
       "label": "Bold text",
       "value": "Class XI – Humanities"
      },
      {
       "id": "t75",
       "label": "Table cell",
       "value": "Class X pass"
      },
      {
       "id": "t76",
       "label": "Table cell",
       "value": "30"
      },
      {
       "id": "t77",
       "label": "Text",
       "value": "Open"
      },
      {
       "id": "t78",
       "label": "Subheading",
       "value": "Check your child’s eligibility"
      },
      {
       "id": "t79",
       "label": "Label",
       "value": "Date of birth"
      },
      {
       "id": "t80",
       "label": "Label",
       "value": "Class"
      },
      {
       "id": "t81",
       "label": "Option",
       "value": "Pre-KG"
      },
      {
       "id": "t82",
       "label": "Option",
       "value": "LKG"
      },
      {
       "id": "t83",
       "label": "Option",
       "value": "UKG"
      },
      {
       "id": "t84",
       "label": "Option",
       "value": "Class I"
      },
      {
       "id": "t85",
       "label": "Option",
       "value": "Class II"
      },
      {
       "id": "t86",
       "label": "Option",
       "value": "Class III"
      },
      {
       "id": "t87",
       "label": "Option",
       "value": "Class IV"
      },
      {
       "id": "t88",
       "label": "Option",
       "value": "Class V"
      },
      {
       "id": "t89",
       "label": "Option",
       "value": "Class VI"
      },
      {
       "id": "t90",
       "label": "Option",
       "value": "Class VII"
      },
      {
       "id": "t91",
       "label": "Option",
       "value": "Class VIII"
      },
      {
       "id": "t92",
       "label": "Option",
       "value": "Class IX"
      },
      {
       "id": "t93",
       "label": "Option",
       "value": "Class X"
      },
      {
       "id": "t94",
       "label": "Button",
       "value": "Check eligibility"
      },
      {
       "id": "t95",
       "label": "Link",
       "value": "Apply online"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "fee-structure": [
   {
    "id": "bcdddcd4-6ef1-41a5-bfcf-157fe4b367bf",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Fee Structure",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/admission-procedure\" data-wb-text-id=\"t1\">Admissions</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Fee Structure</h1>\n          <p data-wb-text-id=\"t3\">Academic year 2027–28 (sample figures).</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b4035299e6b0{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035299e6b0 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035299e6b0{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035299e6b0 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b4035299e6b0 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b4035299e6b0 p{margin: 0 0 1em;}\n.wb-site .wbi-b4035299e6b0 a{color: var(--teal);}\n.wb-site .wbi-b4035299e6b0 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035299e6b0 *, .wb-site .wbi-b4035299e6b0 *::before, .wb-site .wbi-b4035299e6b0 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035299e6b0 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b4035299e6b0{background: #fff}}\n.wb-site .wbi-b4035299e6b0 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b4035299e6b0 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b4035299e6b0 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b4035299e6b0 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b4035299e6b0 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b4035299e6b0 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b4035299e6b0{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035299e6b0",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admissions"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Fee Structure"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Academic year 2027–28 (sample figures)."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "cffb2e2f-d1d8-44f8-99be-73b72f5e7c51",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Payment options",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Admissions</h4>\n            <a href=\"/admission-procedure\" class=\"\" data-wb-text-id=\"t1\">Admission Procedure</a>\n            <a href=\"/admission-eligibility\" class=\"\" data-wb-text-id=\"t2\">Admission Eligibility</a>\n            <a href=\"/fee-structure\" class=\"on\" data-wb-text-id=\"t3\">Fee Structure</a>\n            <a href=\"/apply-online\" class=\"\" data-wb-text-id=\"t4\">Online Application</a>\n            <a href=\"/admission-enquiry\" class=\"\" data-wb-text-id=\"t5\">Admission Enquiry</a>\n            <a href=\"/book-campus-visit\" class=\"\" data-wb-text-id=\"t6\">Book a Campus Visit</a>\n            <a href=\"/track-application\" class=\"\" data-wb-text-id=\"t7\">Track Application</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"scroll\">\n            <table class=\"ftable stack\" data-wb-school-fees=\"\">\n              <thead>\n                <tr>\n                  <th data-wb-text-id=\"t8\">Class</th>\n                  <th data-wb-text-id=\"t9\">Application fee</th>\n                  <th data-wb-text-id=\"t10\">Registration fee</th>\n                  <th data-wb-text-id=\"t11\">Admission fee (one-time)</th>\n                <th data-wb-text-id=\"t12\">Total on admission</th></tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t13\">Pre-KG</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t14\">₹300</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t15\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t16\">₹15,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t17\">₹17,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t18\">LKG</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t19\">₹300</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t20\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t21\">₹18,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t22\">₹20,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t23\">UKG</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t24\">₹300</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t25\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t26\">₹18,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t27\">₹20,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t28\">Class I</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t29\">₹500</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t30\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t31\">₹25,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t32\">₹27,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t33\">Class II</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t34\">₹500</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t35\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t36\">₹25,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t37\">₹27,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t38\">Class III</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t39\">₹500</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t40\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t41\">₹25,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t42\">₹27,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t43\">Class IV</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t44\">₹500</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t45\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t46\">₹25,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t47\">₹27,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t48\">Class V</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t49\">₹500</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t50\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t51\">₹25,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t52\">₹27,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t53\">Class VI</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t54\">₹500</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t55\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t56\">₹28,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t57\">₹30,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t58\">Class VII</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t59\">₹500</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t60\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t61\">₹28,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t62\">₹30,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t63\">Class VIII</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t64\">₹500</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t65\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t66\">₹28,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t67\">₹30,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t68\">Class IX</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t69\">₹750</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t70\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t71\">₹30,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t72\">₹32,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t73\">Class X</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t74\">₹750</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t75\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t76\">₹30,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t77\">₹32,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t78\">Class XI – Science</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t79\">₹1,000</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t80\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t81\">₹35,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t82\">₹37,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t83\">Class XI – Commerce</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t84\">₹1,000</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t85\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t86\">₹32,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t87\">₹34,000</td></tr>\n                <tr>\n                  <td data-l=\"Class\"><b data-wb-text-id=\"t88\">Class XI – Humanities</b></td>\n                  <td data-wb-school-fee=\"application\" data-l=\"Application fee\" data-wb-text-id=\"t89\">₹1,000</td>\n                  <td data-wb-school-fee=\"registration\" data-l=\"Registration fee\" data-wb-text-id=\"t90\">₹2,000</td>\n                  <td data-wb-school-fee=\"admission\" data-l=\"Admission fee (one-time)\" data-wb-text-id=\"t91\">₹30,000</td>\n                <td data-wb-school-fee=\"total\" data-l=\"Total on admission\" data-wb-text-id=\"t92\">₹32,000</td></tr>\n              </tbody>\n            </table>\n          </div>\n          <div class=\"info\" data-wb-text-id=\"t93\">\n            Tuition fees are payable in three terms and are published in the prospectus. The application fee is paid when you apply. The registration and admission fees are paid together after the school approves the application. All figures are sample values.\n          </div>\n          <h3 data-wb-text-id=\"t94\">Payment options</h3>\n          <p data-wb-text-id=\"t95\">\n            UPI, debit/credit card and net banking through the school’s payment gateway, or at the accounts office.\n            Receipts are available in the Parent Portal.\n          </p>\n          <h3 data-wb-text-id=\"t96\">Refund policy</h3>\n          <p data-wb-text-id=\"t97\">\n            The application fee is non-refundable. Admission fee refunds follow the school’s published refund policy and\n            applicable regulations.\n          </p>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b403529b811c{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403529b811c *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403529b811c{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403529b811c h3, .wb-site .wbi-b403529b811c h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403529b811c h3{font-size: 20px;}\n.wb-site .wbi-b403529b811c p{margin: 0 0 1em;}\n.wb-site .wbi-b403529b811c a{color: var(--teal);}\n.wb-site .wbi-b403529b811c :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n.wb-site .wbi-b403529b811c .scroll{overflow-x: auto;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403529b811c *, .wb-site .wbi-b403529b811c *::before, .wb-site .wbi-b403529b811c *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403529b811c .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403529b811c .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b403529b811c .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b403529b811c table{width: 100%;\n  border-collapse: collapse;\n  font-size: 14px;}\n.wb-site .wbi-b403529b811c th{text-align: left;\n  font-size: 12px;\n  color: var(--muted);\n  font-weight: 800;\n  padding: 10px;\n  border-bottom: 2px solid var(--line);\n  white-space: nowrap;}\n.wb-site .wbi-b403529b811c td{padding: 10px;\n  border-bottom: 1px solid var(--line);\n  vertical-align: middle;}\n@container wb-site (max-width: 600px){.wb-site .wbi-b403529b811c table{font-size: 13px;}\n.wb-site .wbi-b403529b811c .stack thead{display: none;}\n.wb-site .wbi-b403529b811c .stack tr{display: grid;\n    padding-block: 10px;\n    border-bottom: 1px solid var(--line);}\n.wb-site .wbi-b403529b811c .stack td{display: flow-root;\n    border: 0;\n    padding: 3px 0;\n    padding-inline-start: 8em;\n    text-align: start;}\n.wb-site .wbi-b403529b811c .stack td::before{content: attr(data-l);\n    float: inline-start;\n    width: 7.5em;\n    margin-inline-start: -8em;\n    white-space: normal;\n    color: var(--muted);\n    font-size: 12px;\n    font-weight: 700;}}\n@media print{.wb-site .wbi-b403529b811c{background: #fff}}\n@container wb-site (max-width: 600px){.wb-site .wbi-b403529b811c .stack td{text-align: start !important;}}\n.wb-site .wbi-b403529b811c .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b403529b811c .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b403529b811c .side{order: 2;}}\n.wb-site .wbi-b403529b811c .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b403529b811c .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b403529b811c .side a.on, .wb-site .wbi-b403529b811c .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b403529b811c .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b403529b811c .prose{max-width: 860px;}\n.wb-site .wbi-b403529b811c .prose h3{margin-top: 28px;}\n.wb-site .wbi-b403529b811c .info{background: var(--bg2);\n  border-radius: 14px;\n  padding: 16px 18px;\n  border-left: 4px solid var(--sun);\n  font-size: 15px;\n  margin: 18px 0;}\n.wb-site .wbi-b403529b811c .ftable td:last-child, .wb-site .wbi-b403529b811c .ftable th:last-child{text-align: right;}\n.wb-site .wbi-b403529b811c{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b403529b811c",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Admissions"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admission Procedure"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Admission Eligibility"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Fee Structure"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Online Application"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Admission Enquiry"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Book a Campus Visit"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Track Application"
      },
      {
       "id": "t8",
       "label": "Table heading",
       "value": "Class"
      },
      {
       "id": "t9",
       "label": "Table heading",
       "value": "Application fee"
      },
      {
       "id": "t10",
       "label": "Table heading",
       "value": "Registration fee"
      },
      {
       "id": "t11",
       "label": "Table heading",
       "value": "Admission fee (one-time)"
      },
      {
       "id": "t12",
       "label": "Table heading",
       "value": "Total on admission"
      },
      {
       "id": "t13",
       "label": "Bold text",
       "value": "Pre-KG"
      },
      {
       "id": "t14",
       "label": "Table cell",
       "value": "₹300"
      },
      {
       "id": "t15",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t16",
       "label": "Table cell",
       "value": "₹15,000"
      },
      {
       "id": "t17",
       "label": "Table cell",
       "value": "₹17,000"
      },
      {
       "id": "t18",
       "label": "Bold text",
       "value": "LKG"
      },
      {
       "id": "t19",
       "label": "Table cell",
       "value": "₹300"
      },
      {
       "id": "t20",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t21",
       "label": "Table cell",
       "value": "₹18,000"
      },
      {
       "id": "t22",
       "label": "Table cell",
       "value": "₹20,000"
      },
      {
       "id": "t23",
       "label": "Bold text",
       "value": "UKG"
      },
      {
       "id": "t24",
       "label": "Table cell",
       "value": "₹300"
      },
      {
       "id": "t25",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t26",
       "label": "Table cell",
       "value": "₹18,000"
      },
      {
       "id": "t27",
       "label": "Table cell",
       "value": "₹20,000"
      },
      {
       "id": "t28",
       "label": "Bold text",
       "value": "Class I"
      },
      {
       "id": "t29",
       "label": "Table cell",
       "value": "₹500"
      },
      {
       "id": "t30",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t31",
       "label": "Table cell",
       "value": "₹25,000"
      },
      {
       "id": "t32",
       "label": "Table cell",
       "value": "₹27,000"
      },
      {
       "id": "t33",
       "label": "Bold text",
       "value": "Class II"
      },
      {
       "id": "t34",
       "label": "Table cell",
       "value": "₹500"
      },
      {
       "id": "t35",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t36",
       "label": "Table cell",
       "value": "₹25,000"
      },
      {
       "id": "t37",
       "label": "Table cell",
       "value": "₹27,000"
      },
      {
       "id": "t38",
       "label": "Bold text",
       "value": "Class III"
      },
      {
       "id": "t39",
       "label": "Table cell",
       "value": "₹500"
      },
      {
       "id": "t40",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t41",
       "label": "Table cell",
       "value": "₹25,000"
      },
      {
       "id": "t42",
       "label": "Table cell",
       "value": "₹27,000"
      },
      {
       "id": "t43",
       "label": "Bold text",
       "value": "Class IV"
      },
      {
       "id": "t44",
       "label": "Table cell",
       "value": "₹500"
      },
      {
       "id": "t45",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t46",
       "label": "Table cell",
       "value": "₹25,000"
      },
      {
       "id": "t47",
       "label": "Table cell",
       "value": "₹27,000"
      },
      {
       "id": "t48",
       "label": "Bold text",
       "value": "Class V"
      },
      {
       "id": "t49",
       "label": "Table cell",
       "value": "₹500"
      },
      {
       "id": "t50",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t51",
       "label": "Table cell",
       "value": "₹25,000"
      },
      {
       "id": "t52",
       "label": "Table cell",
       "value": "₹27,000"
      },
      {
       "id": "t53",
       "label": "Bold text",
       "value": "Class VI"
      },
      {
       "id": "t54",
       "label": "Table cell",
       "value": "₹500"
      },
      {
       "id": "t55",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t56",
       "label": "Table cell",
       "value": "₹28,000"
      },
      {
       "id": "t57",
       "label": "Table cell",
       "value": "₹30,000"
      },
      {
       "id": "t58",
       "label": "Bold text",
       "value": "Class VII"
      },
      {
       "id": "t59",
       "label": "Table cell",
       "value": "₹500"
      },
      {
       "id": "t60",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t61",
       "label": "Table cell",
       "value": "₹28,000"
      },
      {
       "id": "t62",
       "label": "Table cell",
       "value": "₹30,000"
      },
      {
       "id": "t63",
       "label": "Bold text",
       "value": "Class VIII"
      },
      {
       "id": "t64",
       "label": "Table cell",
       "value": "₹500"
      },
      {
       "id": "t65",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t66",
       "label": "Table cell",
       "value": "₹28,000"
      },
      {
       "id": "t67",
       "label": "Table cell",
       "value": "₹30,000"
      },
      {
       "id": "t68",
       "label": "Bold text",
       "value": "Class IX"
      },
      {
       "id": "t69",
       "label": "Table cell",
       "value": "₹750"
      },
      {
       "id": "t70",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t71",
       "label": "Table cell",
       "value": "₹30,000"
      },
      {
       "id": "t72",
       "label": "Table cell",
       "value": "₹32,000"
      },
      {
       "id": "t73",
       "label": "Bold text",
       "value": "Class X"
      },
      {
       "id": "t74",
       "label": "Table cell",
       "value": "₹750"
      },
      {
       "id": "t75",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t76",
       "label": "Table cell",
       "value": "₹30,000"
      },
      {
       "id": "t77",
       "label": "Table cell",
       "value": "₹32,000"
      },
      {
       "id": "t78",
       "label": "Bold text",
       "value": "Class XI – Science"
      },
      {
       "id": "t79",
       "label": "Table cell",
       "value": "₹1,000"
      },
      {
       "id": "t80",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t81",
       "label": "Table cell",
       "value": "₹35,000"
      },
      {
       "id": "t82",
       "label": "Table cell",
       "value": "₹37,000"
      },
      {
       "id": "t83",
       "label": "Bold text",
       "value": "Class XI – Commerce"
      },
      {
       "id": "t84",
       "label": "Table cell",
       "value": "₹1,000"
      },
      {
       "id": "t85",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t86",
       "label": "Table cell",
       "value": "₹32,000"
      },
      {
       "id": "t87",
       "label": "Table cell",
       "value": "₹34,000"
      },
      {
       "id": "t88",
       "label": "Bold text",
       "value": "Class XI – Humanities"
      },
      {
       "id": "t89",
       "label": "Table cell",
       "value": "₹1,000"
      },
      {
       "id": "t90",
       "label": "Table cell",
       "value": "₹2,000"
      },
      {
       "id": "t91",
       "label": "Table cell",
       "value": "₹30,000"
      },
      {
       "id": "t92",
       "label": "Table cell",
       "value": "₹32,000"
      },
      {
       "id": "t93",
       "label": "Text",
       "value": "Tuition fees are payable in three terms and are published in the prospectus. The application fee is paid when you apply. The registration and admission fees are paid together after the school approves the application. All figures are sample values."
      },
      {
       "id": "t94",
       "label": "Subheading",
       "value": "Payment options"
      },
      {
       "id": "t95",
       "label": "Paragraph",
       "value": "UPI, debit/credit card and net banking through the school’s payment gateway, or at the accounts office. Receipts are available in the Parent Portal."
      },
      {
       "id": "t96",
       "label": "Subheading",
       "value": "Refund policy"
      },
      {
       "id": "t97",
       "label": "Paragraph",
       "value": "The application fee is non-refundable. Admission fee refunds follow the school’s published refund policy and applicable regulations."
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "apply-online": [
   {
    "id": "536455ad-325f-49c8-aab3-f50237194e58",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Online Admission Application",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/admission-procedure\" data-wb-text-id=\"t1\">Admissions</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Online Admission Application</h1>\n          <p data-wb-text-id=\"t3\">Academic year 2027–28 · about 15 minutes · you can save a draft and continue later</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352e10976{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352e10976 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352e10976{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352e10976 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352e10976 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352e10976 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352e10976 a{color: var(--teal);}\n.wb-site .wbi-b40352e10976 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352e10976 *, .wb-site .wbi-b40352e10976 *::before, .wb-site .wbi-b40352e10976 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352e10976 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352e10976{background: #fff}}\n.wb-site .wbi-b40352e10976 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352e10976 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352e10976 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b40352e10976 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352e10976 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352e10976 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352e10976{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352e10976",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admissions"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Online Admission Application"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Academic year 2027–28 · about 15 minutes · you can save a draft and continue later"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "cf68b452-dd3f-4472-adce-fdcce7d9b169",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Admission selection",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Admissions</h4>\n            <a href=\"/admission-procedure\" class=\"\" data-wb-text-id=\"t1\">Admission Procedure</a>\n            <a href=\"/admission-eligibility\" class=\"\" data-wb-text-id=\"t2\">Admission Eligibility</a>\n            <a href=\"/fee-structure\" class=\"\" data-wb-text-id=\"t3\">Fee Structure</a>\n            <a href=\"/apply-online\" class=\"on\" data-wb-text-id=\"t4\">Online Application</a>\n            <a href=\"/admission-enquiry\" class=\"\" data-wb-text-id=\"t5\">Admission Enquiry</a>\n            <a href=\"/book-campus-visit\" class=\"\" data-wb-text-id=\"t6\">Book a Campus Visit</a>\n            <a href=\"/track-application\" class=\"\" data-wb-text-id=\"t7\">Track Application</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"stepper\" aria-label=\"Progress\" data-wb-wizard-bar=\"\">\n            <div class=\"is-current\" data-wb-text-id=\"t8\">\n              <i></i>\n              1. Admission\n            </div>\n            <div data-wb-text-id=\"t9\">\n              <i></i>\n              2. Student\n            </div>\n            <div data-wb-text-id=\"t10\">\n              <i></i>\n              3. Parents\n            </div>\n            <div data-wb-text-id=\"t11\">\n              <i></i>\n              4. Additional\n            </div>\n            <div data-wb-text-id=\"t12\">\n              <i></i>\n              5. Documents\n            </div>\n            <div data-wb-text-id=\"t13\">\n              <i></i>\n              6. Review\n            </div>\n            <div data-wb-text-id=\"t14\">\n              <i></i>\n              7. Payment\n            </div>\n          </div>\n          <form class=\"formcard\" data-wb-wizard=\"\" data-wb-age-on=\"2027-03-31\" data-wb-form-next=\"application-done\" data-wb-form-name=\"Admission application\" data-wb-form-hide=\"\" data-wb-imported-form=\"\" data-wb-form-index=\"0\">\n            <fieldset class=\"wz-step\" data-wb-wizard-step=\"\">\n              <h2 data-wb-text-id=\"t15\">Admission selection</h2>\n              <p class=\"muted\" data-wb-text-id=\"t16\">Choose the academic year and class you are applying for.</p>\n              <div class=\"frow\">\n                <div class=\"field\">\n                  <label for=\"f_year\" data-wb-text-id=\"t17\">Academic year</label>\n                  <select id=\"f_year\" name=\"year\">\n                    <option value=\"2027-28\" selected=\"\" data-wb-text-id=\"t18\">2027-28</option>\n                  </select>\n                </div>\n                <div class=\"field\">\n                  <label for=\"f_cls\" data-wb-text-id=\"t19\">Class seeking admission</label>\n                  <select id=\"f_cls\" name=\"cls\" required=\"\" data-wb-age-for=\"\">\n                    <option value=\"\" selected=\"\" data-wb-text-id=\"t20\">Select a class</option>\n                    <option value=\"Pre-KG\" data-min=\"3\" data-wb-text-id=\"t21\">Pre-KG</option>\n                    <option value=\"LKG\" data-min=\"4\" data-wb-text-id=\"t22\">LKG</option>\n                    <option value=\"UKG\" data-min=\"5\" data-wb-text-id=\"t23\">UKG</option>\n                    <option value=\"Class I\" data-min=\"6\" data-wb-text-id=\"t24\">Class I</option>\n                    <option value=\"Class II\" data-min=\"7\" data-wb-text-id=\"t25\">Class II</option>\n                    <option value=\"Class III\" data-min=\"8\" data-wb-text-id=\"t26\">Class III</option>\n                    <option value=\"Class IV\" data-min=\"9\" data-wb-text-id=\"t27\">Class IV</option>\n                    <option value=\"Class V\" data-min=\"10\" data-wb-text-id=\"t28\">Class V</option>\n                    <option value=\"Class VI\" data-min=\"11\" data-wb-text-id=\"t29\">Class VI</option>\n                    <option value=\"Class VII\" data-min=\"12\" data-wb-text-id=\"t30\">Class VII</option>\n                    <option value=\"Class VIII\" data-min=\"13\" data-wb-text-id=\"t31\">Class VIII</option>\n                    <option value=\"Class IX\" data-min=\"14\" data-wb-text-id=\"t32\">Class IX</option>\n                    <option value=\"Class X\" data-min=\"15\" data-wb-text-id=\"t33\">Class X</option>\n                    <option value=\"Class XI – Science\" data-min=\"\" data-wb-text-id=\"t34\">Class XI – Science</option>\n                    <option value=\"Class XI – Commerce\" data-min=\"\" data-wb-text-id=\"t35\">Class XI – Commerce</option>\n                    <option value=\"Class XI – Humanities\" data-min=\"\" data-wb-text-id=\"t36\">Class XI – Humanities</option>\n                  </select>\n                </div>\n              </div>\n              <div class=\"field\">\n                <label for=\"f_category\" data-wb-text-id=\"t37\">Admission category</label>\n                <select id=\"f_category\" name=\"category\">\n                  <option value=\"General\" selected=\"\" data-wb-text-id=\"t38\">General</option>\n                  <option value=\"Sibling of current student\" data-wb-text-id=\"t39\">Sibling of current student</option>\n                  <option value=\"Child of staff\" data-wb-text-id=\"t40\">Child of staff</option>\n                  <option value=\"Transfer / relocation case\" data-wb-text-id=\"t41\">Transfer / relocation case</option>\n                </select>\n              </div>\n            </fieldset>\n            <fieldset class=\"wz-step\" data-wb-wizard-step=\"\">\n              <h2 data-wb-text-id=\"t42\">Student information</h2>\n              <div class=\"field\">\n                <label for=\"f_student_name\" data-wb-text-id=\"t43\">Student full name (as in birth certificate)</label>\n                <input id=\"f_student_name\" type=\"text\" value=\"\" name=\"student_name\" required=\"\">\n              </div>\n              <div class=\"frow\">\n                <div class=\"field\">\n                  <label for=\"f_student_dob\" data-wb-text-id=\"t44\">Date of birth</label>\n                  <input id=\"f_student_dob\" type=\"date\" value=\"\" name=\"student_dob\" required=\"\" data-wb-age-dob=\"\">\n                </div>\n                <div class=\"field\">\n                  <label for=\"f_student_gender\" data-wb-text-id=\"t45\">Gender</label>\n                  <select id=\"f_student_gender\" name=\"student_gender\" required=\"\">\n                    <option value=\"\" selected=\"\" data-wb-text-id=\"t46\">Select</option>\n                    <option value=\"Male\" data-wb-text-id=\"t47\">Male</option>\n                    <option value=\"Female\" data-wb-text-id=\"t48\">Female</option>\n                    <option value=\"Prefer not to say\" data-wb-text-id=\"t49\">Prefer not to say</option>\n                  </select>\n                </div>\n                <div class=\"field\">\n                  <label for=\"f_student_nationality\" data-wb-text-id=\"t50\">Nationality</label>\n                  <input id=\"f_student_nationality\" type=\"text\" value=\"Indian\" name=\"student_nationality\">\n                </div>\n              </div>\n              <div class=\"frow\">\n                <div class=\"field\">\n                  <label for=\"f_student_prevSchool\" data-wb-text-id=\"t51\">\n                    Previous school\n                    <span class=\"opt\" data-wb-text-id=\"t52\">(optional)</span>\n                  </label>\n                  <input id=\"f_student_prevSchool\" type=\"text\" value=\"\" name=\"student_prev_school\">\n                </div>\n                <div class=\"field\">\n                  <label for=\"f_student_prevClass\" data-wb-text-id=\"t53\">\n                    Previous class\n                    <span class=\"opt\" data-wb-text-id=\"t54\">(optional)</span>\n                  </label>\n                  <input id=\"f_student_prevClass\" type=\"text\" value=\"\" name=\"student_prev_class\">\n                </div>\n              </div>\n              <div class=\"upl\" data-wb-upload-row=\"\">\n                <div>\n                  <b data-wb-text-id=\"t55\">Student photograph</b>\n                  <br>\n                  <small class=\"muted\" data-wb-text-id=\"t56\">JPG or PNG</small>\n                </div>\n                <label class=\"btn teal sm\" style=\"margin: 0\" data-wb-text-id=\"t57\">\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M12 16V4M7 9l5-5 5 5\"></path>\n                    <path d=\"M4 16v4h16v-4\"></path>\n                  </svg>\n                  Upload\n                  <input type=\"file\" accept=\".pdf,.jpg,.jpeg,.png\" name=\"doc_photo\" required=\"\" data-wb-file-label=\"Student photograph\">\n                </label>\n              </div>\n            </fieldset>\n            <fieldset class=\"wz-step\" data-wb-wizard-step=\"\">\n              <h2 data-wb-text-id=\"t58\">Parent and guardian information</h2>\n              <div class=\"frow\">\n                <div class=\"field\">\n                  <label for=\"f_parent_father\" data-wb-text-id=\"t59\">Father’s name</label>\n                  <input id=\"f_parent_father\" type=\"text\" value=\"\" name=\"parent_father\" required=\"\">\n                </div>\n                <div class=\"field\">\n                  <label for=\"f_parent_mother\" data-wb-text-id=\"t60\">Mother’s name</label>\n                  <input id=\"f_parent_mother\" type=\"text\" value=\"\" name=\"parent_mother\" required=\"\">\n                </div>\n              </div>\n              <div class=\"frow\">\n                <div class=\"field\">\n                  <label for=\"f_parent_guardian\" data-wb-text-id=\"t61\">\n                    Guardian’s name\n                    <span class=\"opt\" data-wb-text-id=\"t62\">(optional)</span>\n                  </label>\n                  <input id=\"f_parent_guardian\" type=\"text\" value=\"\" name=\"parent_guardian\">\n                </div>\n                <div class=\"field\">\n                  <label for=\"f_parent_occupation\" data-wb-text-id=\"t63\">Occupation (primary parent)</label>\n                  <input id=\"f_parent_occupation\" type=\"text\" value=\"\" name=\"parent_occupation\" required=\"\">\n                </div>\n              </div>\n              <div class=\"frow\">\n                <div class=\"field\">\n                  <label for=\"f_parent_mobile\" data-wb-text-id=\"t64\">Mobile number</label>\n                  <input id=\"f_parent_mobile\" type=\"tel\" value=\"\" inputmode=\"tel\" name=\"parent_mobile\" required=\"\">\n                </div>\n                <div class=\"field\">\n                  <label for=\"f_parent_alt\" data-wb-text-id=\"t65\">\n                    Alternative contact number\n                    <span class=\"opt\" data-wb-text-id=\"t66\">(optional)</span>\n                  </label>\n                  <input id=\"f_parent_alt\" type=\"tel\" value=\"\" inputmode=\"tel\" name=\"parent_alt\">\n                </div>\n                <div class=\"field\">\n                  <label for=\"f_parent_email\" data-wb-text-id=\"t67\">Email address</label>\n                  <input id=\"f_parent_email\" type=\"email\" value=\"\" name=\"parent_email\" required=\"\">\n                </div>\n              </div>\n              <div class=\"field\">\n                <label for=\"f_parent_address\" data-wb-text-id=\"t68\">Residential address</label>\n                <textarea id=\"f_parent_address\" rows=\"3\" name=\"parent_address\" required=\"\"></textarea>\n              </div>\n              <div class=\"field\">\n                <label for=\"f_parent_emergency\" data-wb-text-id=\"t69\">Emergency contact (name &amp; number)</label>\n                <input id=\"f_parent_emergency\" type=\"text\" value=\"\" name=\"parent_emergency\" required=\"\">\n              </div>\n            </fieldset>\n            <fieldset class=\"wz-step\" data-wb-wizard-step=\"\">\n              <h2 data-wb-text-id=\"t70\">Additional requirements</h2>\n              <div class=\"field\">\n                <label data-wb-text-id=\"t71\">School transportation required?</label>\n                <div class=\"choice\">\n                  <label data-wb-text-id=\"t72\">\n                    <input type=\"radio\" name=\"extra_transport\" value=\"Yes\" data-wb-label=\"School transport\">\n                    Yes\n                  </label>\n                  <label data-wb-text-id=\"t73\">\n                    <input type=\"radio\" name=\"extra_transport\" value=\"No\" checked=\"\" data-wb-label=\"School transport\">\n                    No\n                  </label>\n                </div>\n              </div>\n              <div class=\"field\">\n                <label for=\"f_extra_route\" data-wb-text-id=\"t74\">Preferred transportation route</label>\n                <select id=\"f_extra_route\" name=\"extra_route\">\n                  <option value=\"\" selected=\"\" data-wb-text-id=\"t75\">Select route</option>\n                  <option value=\"Route 1 – Aluva\" data-wb-text-id=\"t76\">Route 1 – Aluva</option>\n                  <option value=\"Route 3 – Edappally\" data-wb-text-id=\"t77\">Route 3 – Edappally</option>\n                  <option value=\"Route 5 – Vyttila\" data-wb-text-id=\"t78\">Route 5 – Vyttila</option>\n                  <option value=\"Route 7 – Tripunithura\" data-wb-text-id=\"t79\">Route 7 – Tripunithura</option>\n                  <option value=\"Route 9 – Kakkanad\" data-wb-text-id=\"t80\">Route 9 – Kakkanad</option>\n                </select>\n              </div>\n              <div class=\"field\">\n                <label data-wb-text-id=\"t81\">Sibling studying in this school?</label>\n                <div class=\"choice\">\n                  <label data-wb-text-id=\"t82\">\n                    <input type=\"radio\" name=\"extra_sibling\" value=\"Yes\" data-wb-label=\"Sibling in this school\">\n                    Yes\n                  </label>\n                  <label data-wb-text-id=\"t83\">\n                    <input type=\"radio\" name=\"extra_sibling\" value=\"No\" checked=\"\" data-wb-label=\"Sibling in this school\">\n                    No\n                  </label>\n                </div>\n              </div>\n              <div class=\"field\">\n                <label for=\"f_extra_siblingInfo\" data-wb-text-id=\"t84\">Sibling name and class</label>\n                <input id=\"f_extra_siblingInfo\" type=\"text\" value=\"\" name=\"extra_sibling_info\">\n              </div>\n              <div class=\"field\">\n                <label for=\"f_extra_info\" data-wb-text-id=\"t85\">\n                  Additional information relevant to admission (medical needs, learning support, etc.)\n                  <span class=\"opt\" data-wb-text-id=\"t86\">(optional)</span>\n                </label>\n                <textarea id=\"f_extra_info\" rows=\"3\" name=\"extra_info\"></textarea>\n              </div>\n            </fieldset>\n            <fieldset class=\"wz-step\" data-wb-wizard-step=\"\">\n              <h2 data-wb-text-id=\"t87\">Document upload</h2>\n              <p class=\"muted\" data-wb-text-id=\"t88\">Accepted formats: PDF, JPG and PNG, up to 10 MB each. Only the admission office can open your documents.</p>\n              <div class=\"upl\" data-wb-upload-row=\"\">\n                <div>\n                  <b data-wb-text-id=\"t89\">Birth certificate</b>\n                  <br>\n                  <small class=\"muted\" data-wb-text-id=\"t90\">PDF, JPG or PNG</small>\n                </div>\n                <label class=\"btn teal sm\" style=\"margin: 0\" data-wb-text-id=\"t91\">\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M12 16V4M7 9l5-5 5 5\"></path>\n                    <path d=\"M4 16v4h16v-4\"></path>\n                  </svg>\n                  Upload\n                  <input type=\"file\" accept=\".pdf,.jpg,.jpeg,.png\" name=\"doc_birth\" required=\"\" data-wb-file-label=\"Birth certificate\">\n                </label>\n              </div>\n              <div class=\"upl\" data-wb-upload-row=\"\">\n                <div>\n                  <b data-wb-text-id=\"t92\">Previous school report card</b>\n                  <br>\n                  <small class=\"muted\" data-wb-text-id=\"t93\">PDF, JPG or PNG</small>\n                </div>\n                <label class=\"btn teal sm\" style=\"margin: 0\" data-wb-text-id=\"t94\">\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M12 16V4M7 9l5-5 5 5\"></path>\n                    <path d=\"M4 16v4h16v-4\"></path>\n                  </svg>\n                  Upload\n                  <input type=\"file\" accept=\".pdf,.jpg,.jpeg,.png\" name=\"doc_report\" data-wb-file-label=\"Previous school report card\">\n                </label>\n              </div>\n              <div class=\"upl\" data-wb-upload-row=\"\">\n                <div>\n                  <b data-wb-text-id=\"t95\">Transfer certificate</b>\n                  <span class=\"opt muted\" data-wb-text-id=\"t96\">(optional)</span>\n                  <br>\n                  <small class=\"muted\" data-wb-text-id=\"t97\">Class II and above · PDF, JPG or PNG</small>\n                </div>\n                <label class=\"btn teal sm\" style=\"margin: 0\" data-wb-text-id=\"t98\">\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M12 16V4M7 9l5-5 5 5\"></path>\n                    <path d=\"M4 16v4h16v-4\"></path>\n                  </svg>\n                  Upload\n                  <input type=\"file\" accept=\".pdf,.jpg,.jpeg,.png\" name=\"doc_tc\" data-wb-file-label=\"Transfer certificate\">\n                </label>\n              </div>\n              <div class=\"upl\" data-wb-upload-row=\"\">\n                <div>\n                  <b data-wb-text-id=\"t99\">Address proof</b>\n                  <span class=\"opt muted\" data-wb-text-id=\"t100\">(optional)</span>\n                  <br>\n                  <small class=\"muted\" data-wb-text-id=\"t101\">PDF, JPG or PNG</small>\n                </div>\n                <label class=\"btn teal sm\" style=\"margin: 0\" data-wb-text-id=\"t102\">\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M12 16V4M7 9l5-5 5 5\"></path>\n                    <path d=\"M4 16v4h16v-4\"></path>\n                  </svg>\n                  Upload\n                  <input type=\"file\" accept=\".pdf,.jpg,.jpeg,.png\" name=\"doc_address\" data-wb-file-label=\"Address proof\">\n                </label>\n              </div>\n              <div class=\"upl\" data-wb-upload-row=\"\">\n                <div>\n                  <b data-wb-text-id=\"t103\">Student Aadhaar</b>\n                  <span class=\"opt muted\" data-wb-text-id=\"t104\">(optional)</span>\n                  <br>\n                  <small class=\"muted\" data-wb-text-id=\"t105\">PDF, JPG or PNG</small>\n                </div>\n                <label class=\"btn teal sm\" style=\"margin: 0\" data-wb-text-id=\"t106\">\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M12 16V4M7 9l5-5 5 5\"></path>\n                    <path d=\"M4 16v4h16v-4\"></path>\n                  </svg>\n                  Upload\n                  <input type=\"file\" accept=\".pdf,.jpg,.jpeg,.png\" name=\"doc_aadhaar\" data-wb-file-label=\"Student Aadhaar\">\n                </label>\n              </div>\n              \n            </fieldset>\n            <fieldset class=\"wz-step\" data-wb-wizard-step=\"\">\n              <h2 data-wb-text-id=\"t107\">Review and declaration</h2>\n              <p class=\"muted\" data-wb-text-id=\"t108\">Please check every detail before submitting.</p>\n              <div class=\"sumg\" data-wb-wizard-review=\"\"><p class=\"muted\" data-wb-text-id=\"t109\">Your answers appear here for checking.</p></div>\n              <h3 style=\"margin-top: 24px\" data-wb-text-id=\"t110\">Declaration</h3>\n              <label class=\"check\">\n                <input type=\"checkbox\" name=\"consent_c1\" required=\"\" value=\"Agreed\" data-wb-label=\"Declaration: details are true\">\n                <span data-wb-text-id=\"t111\">\n                  I declare that the information provided is true and complete. I understand that false information may\n                  lead to cancellation of admission.\n                </span>\n              </label>\n              <label class=\"check\">\n                <input type=\"checkbox\" name=\"consent_c2\" required=\"\" value=\"Agreed\" data-wb-label=\"Consent: personal data for admission\">\n                <span data-wb-text-id=\"t112\">\n                  As parent/guardian, I consent to the school processing my child’s personal data and documents for\n                  admission, as described in the\n                  <a href=\"/privacy-policy\" data-wb-text-id=\"t113\">Privacy Policy</a>\n                  .\n                </span>\n              </label>\n              <label class=\"check\">\n                <input type=\"checkbox\" name=\"consent_c3\" required=\"\" value=\"Agreed\" data-wb-label=\"Understands admission is not guaranteed\">\n                <span data-wb-text-id=\"t114\">\n                  I understand that submitting this application does not guarantee admission, which is subject to seat\n                  availability and eligibility.\n                </span>\n              </label>\n            </fieldset>\n            \n            <div class=\"fnav wz-nav\">\n              <span>\n                <button type=\"button\" class=\"btn light\" data-wb-wizard-go=\"back\" data-wb-text-id=\"t115\">\n                  <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M19 12H5M11 6l-6 6 6 6\"></path>\n                  </svg>\n                  Back\n                </button>\n              </span>\n              <span style=\"display: flex; gap: 10px; flex-wrap: wrap\">\n                <button type=\"button\" class=\"btn light\" data-wb-wizard-go=\"save\" data-wb-text-id=\"t116\">Save draft</button>\n                <button type=\"button\" class=\"btn sun\" data-wb-wizard-go=\"next\" data-wb-text-id=\"t117\">\n                  Continue\n                  <svg class=\"ico\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </button><button type=\"submit\" class=\"btn sun\" data-wb-text-id=\"t118\">Submit application</button>\n              </span>\n            </div>\n          <input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form><div class=\"formcard formdone\" data-wb-form-step=\"application-done\" hidden=\"\"><div class=\"tickmark\"><svg class=\"ico\" width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12.500l4.500 4.500L19 7.500\"></path></svg></div><h2 data-wb-text-id=\"t119\">Application received</h2><p data-wb-text-id=\"t120\">Thank you. The admission office will check the details and documents and contact you. Keep your reference number to track the application.</p><div class=\"refbox\" data-wb-form-reference-box=\"\"><small class=\"muted\" data-wb-text-id=\"t121\">Your reference number</small><b data-wb-form-reference=\"\" data-wb-text-id=\"t122\">ENQ-1</b></div><p class=\"formnote\" data-wb-form-message=\"\" hidden=\"\"></p><div class=\"donebtns\"><a class=\"btn navy\" href=\"/parent-portal\" data-wb-text-id=\"t123\">Open Parent Portal</a><a class=\"btn light\" href=\"/track-application\" data-wb-text-id=\"t124\">Track application</a></div><form class=\"feeform\" data-wb-booking=\"\" data-wb-booking-group=\"School fees\" data-wb-booking-pick=\"application-fee\" data-wb-booking-single=\"\" data-wb-booking-checkout=\"\">\n<h3 data-wb-text-id=\"t125\">Pay the application fee</h3>\n<div class=\"frow\">\n<div class=\"field\"><label for=\"pf_fee\" data-wb-text-id=\"t126\">Fee</label><select id=\"pf_fee\" data-wb-booking-product=\"\"><option data-wb-text-id=\"t127\">Application fee</option></select></div>\n<div class=\"field\"><label for=\"pf_class\" data-wb-text-id=\"t128\">Class</label><select id=\"pf_class\" data-wb-booking-option=\"\" data-wb-form-carry=\"cls\"><option value=\"\" data-wb-text-id=\"t129\">Select a class</option><option value=\"Pre-KG\" data-wb-text-id=\"t130\">Pre-KG</option><option value=\"LKG\" data-wb-text-id=\"t131\">LKG</option><option value=\"UKG\" data-wb-text-id=\"t132\">UKG</option><option value=\"Class I\" data-wb-text-id=\"t133\">Class I</option><option value=\"Class II\" data-wb-text-id=\"t134\">Class II</option><option value=\"Class III\" data-wb-text-id=\"t135\">Class III</option><option value=\"Class IV\" data-wb-text-id=\"t136\">Class IV</option><option value=\"Class V\" data-wb-text-id=\"t137\">Class V</option><option value=\"Class VI\" data-wb-text-id=\"t138\">Class VI</option><option value=\"Class VII\" data-wb-text-id=\"t139\">Class VII</option><option value=\"Class VIII\" data-wb-text-id=\"t140\">Class VIII</option><option value=\"Class IX\" data-wb-text-id=\"t141\">Class IX</option><option value=\"Class X\" data-wb-text-id=\"t142\">Class X</option><option value=\"Class XI – Science\" data-wb-text-id=\"t143\">Class XI – Science</option><option value=\"Class XI – Commerce\" data-wb-text-id=\"t144\">Class XI – Commerce</option><option value=\"Class XI – Humanities\" data-wb-text-id=\"t145\">Class XI – Humanities</option></select></div>\n</div>\n<div class=\"frow\">\n<div class=\"field\"><label for=\"pf_student\" data-wb-text-id=\"t146\">Student name</label><input id=\"pf_student\" data-wb-booking-note=\"Student\" data-wb-form-carry=\"student_name\" required=\"\" autocomplete=\"off\"></div>\n<div class=\"field\"><label for=\"pf_ref\" data-wb-text-id=\"t147\">Application reference</label><input id=\"pf_ref\" data-wb-booking-note=\"Application\" data-wb-form-reference=\"\" placeholder=\"ENQ-12\"></div>\n</div>\n<p class=\"feetotal\" data-wb-text-id=\"t148\">Total payable <b data-wb-booking-total=\"\" data-wb-text-id=\"t149\">₹300</b></p>\n<button class=\"btn sun\" type=\"submit\" data-wb-text-id=\"t150\">Add to cart and pay</button>\n<p class=\"muted feehint\" data-wb-text-id=\"t151\">You pay in the cart by UPI, card or net banking. The receipt stays in your Parent Portal.</p>\n</form></div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b403526f75cf{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403526f75cf *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403526f75cf{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403526f75cf h2, .wb-site .wbi-b403526f75cf h3, .wb-site .wbi-b403526f75cf h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403526f75cf h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b403526f75cf h3{font-size: 20px;}\n.wb-site .wbi-b403526f75cf p{margin: 0 0 1em;}\n.wb-site .wbi-b403526f75cf a{color: var(--teal);}\n.wb-site .wbi-b403526f75cf svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b403526f75cf button, .wb-site .wbi-b403526f75cf input, .wb-site .wbi-b403526f75cf select, .wb-site .wbi-b403526f75cf textarea{font: inherit;\n  color: inherit;}\n.wb-site .wbi-b403526f75cf input, .wb-site .wbi-b403526f75cf select, .wb-site .wbi-b403526f75cf textarea{font-size: 16px;\n  width: 100%;\n  padding: 11px 13px;\n  border: 1.5px solid var(--line);\n  border-radius: 10px;\n  background: var(--card);}\n.wb-site .wbi-b403526f75cf input:focus, .wb-site .wbi-b403526f75cf select:focus, .wb-site .wbi-b403526f75cf textarea:focus{outline: none;\n  border-color: var(--teal);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--teal) 25%, transparent);}\n.wb-site .wbi-b403526f75cf label{display: block;\n  font-weight: 700;\n  font-size: 14px;\n  margin-bottom: 5px;}\n.wb-site .wbi-b403526f75cf label .opt{font-weight: 400;\n  color: var(--muted);}\n.wb-site .wbi-b403526f75cf :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403526f75cf *, .wb-site .wbi-b403526f75cf *::before, .wb-site .wbi-b403526f75cf *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403526f75cf .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403526f75cf .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b403526f75cf .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b403526f75cf .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b403526f75cf .btn.teal{background: var(--teal);\n  color: #fff;}\n.wb-site .wbi-b403526f75cf .btn.navy{background: var(--navy);\n  color: #fff;}\n.wb-site .wbi-b403526f75cf .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b403526f75cf .btn.sm{min-height: 36px;\n  padding: 6px 14px;\n  font-size: 13px;}\n.wb-site .wbi-b403526f75cf .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b403526f75cf .muted{color: var(--muted);}\n.wb-site .wbi-b403526f75cf .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b403526f75cf .field{margin-bottom: 14px;}\n.wb-site .wbi-b403526f75cf .frow{display: grid;\n  gap: 14px;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));}\n.wb-site .wbi-b403526f75cf [hidden]{display: none !important;}\n@media print{.wb-site .wbi-b403526f75cf .btn{display: none !important;}\n.wb-site .wbi-b403526f75cf{background: #fff}}\n.wb-site .wbi-b403526f75cf .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b403526f75cf .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b403526f75cf .side{order: 2;}}\n.wb-site .wbi-b403526f75cf .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b403526f75cf .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b403526f75cf .side a.on, .wb-site .wbi-b403526f75cf .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b403526f75cf .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b403526f75cf .prose{max-width: 860px;}\n.wb-site .wbi-b403526f75cf .prose h2{font-size: 28px;\n  margin-top: 8px;}\n.wb-site .wbi-b403526f75cf .prose h3{margin-top: 28px;}\n.wb-site .wbi-b403526f75cf .stepper{display: flex;\n  gap: 4px;\n  margin-bottom: 28px;\n  overflow-x: auto;\n  padding-bottom: 4px;}\n.wb-site .wbi-b403526f75cf .stepper div{flex: 1 0 92px;\n  text-align: center;\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--muted);}\n.wb-site .wbi-b403526f75cf .stepper div i{display: block;\n  height: 6px;\n  border-radius: 3px;\n  background: var(--line);\n  margin-bottom: 8px;}\n.wb-site .wbi-b403526f75cf .formcard{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 22px;\n  padding: clamp(20px, 4cqw, 36px);}\n.wb-site .wbi-b403526f75cf .fnav{display: flex;\n  justify-content: space-between;\n  gap: 10px;\n  flex-wrap: wrap;\n  border-top: 1px solid var(--line);\n  padding-top: 20px;\n  margin-top: 10px;}\n.wb-site .wbi-b403526f75cf .choice{display: flex;\n  gap: 10px;\n  flex-wrap: wrap;}\n.wb-site .wbi-b403526f75cf .choice label{display: flex;\n  align-items: center;\n  gap: 8px;\n  border: 1.5px solid var(--line);\n  border-radius: 12px;\n  padding: 10px 14px;\n  cursor: pointer;\n  font-weight: 700;\n  margin: 0;\n  min-height: 44px;}\n.wb-site .wbi-b403526f75cf .choice input{width: auto;}\n.wb-site .wbi-b403526f75cf .choice label:has(input:checked){border-color: var(--teal);\n  background: color-mix(in srgb, var(--teal) 8%, transparent);}\n.wb-site .wbi-b403526f75cf .upl{display: grid;\n  grid-template-columns: 1fr auto;\n  gap: 12px;\n  align-items: center;\n  padding: 14px;\n  border: 1.5px dashed var(--line);\n  border-radius: 14px;\n  margin-bottom: 10px;}\n.wb-site .wbi-b403526f75cf .upl input[type=\"file\"]{display: none;}\n.wb-site .wbi-b403526f75cf .sumg{display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));\n  gap: 14px;}\n.wb-site .wbi-b403526f75cf .check{display: flex;\n  gap: 10px;\n  align-items: flex-start;\n  font-weight: 600;\n  margin-bottom: 12px;}\n.wb-site .wbi-b403526f75cf .check input{width: 20px;\n  height: 20px;\n  flex: none;\n  margin-top: 2px;}\n.wb-site .wbi-b403526f75cf .refbox{background: var(--bg2);\n  border: 2px dashed var(--teal);\n  border-radius: 16px;\n  padding: 18px;\n  text-align: center;\n  margin: 18px 0;}\n.wb-site .wbi-b403526f75cf .refbox b{font-family: var(--hfont);\n  font-size: 26px;\n  color: var(--teal);\n  display: block;}\n.wb-site .wbi-b403526f75cf .wz-step{border: 0;\n  padding: 0;\n  margin: 0 0 28px;\n  min-width: 0;}\n.wb-site .wbi-b403526f75cf .stepper, .wb-site .wbi-b403526f75cf .wz-nav{display: none;}\n.wb-site .wbi-b403526f75cf{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}\n.wb-site .wbi-b403526f75cf .stepper, .wb-site .wbi-b403526f75cf .wz-nav{display:flex}\n.wb-site .wbi-b403526f75cf .wz-nav [data-wb-wizard-go=save]{margin-left:auto}\n.wb-site .wbi-b403526f75cf .stepper{scrollbar-width:none}\n.wb-site .wbi-b403526f75cf .stepper::-webkit-scrollbar{display:none}\n.wb-site .wbi-b403526f75cf .stepper div.is-current{color:var(--ink)}\n.wb-site .wbi-b403526f75cf .stepper div.is-current i{background:var(--sun)}\n.wb-site .wbi-b403526f75cf .stepper div.is-done i{background:var(--teal)}\n.wb-site .wbi-b403526f75cf [data-wb-form-step][hidden]{display:none!important}\n.wb-site .wbi-b403526f75cf .upl{position:relative}\n.wb-site .wbi-b403526f75cf .upl input[type=file]{display:block;position:absolute;width:1px;height:1px;opacity:0;padding:0;border:0;pointer-events:none}\n.wb-site .wbi-b403526f75cf .upl:focus-within{border-color:var(--teal)}\n.wb-site .wbi-b403526f75cf .upl.is-attached{border-style:solid;border-color:var(--teal);background:color-mix(in srgb,var(--teal) 5%,transparent)}\n.wb-site .wbi-b403526f75cf .upl.is-missing{border-style:solid;border-color:#c0392b;background:#fdf1ef}\n.wb-site .wbi-b403526f75cf .formdone{text-align:center;scroll-margin-top:140px}\n.wb-site .wbi-b403526f75cf .formdone .feeform{text-align:left;margin-top:28px;padding-top:24px;border-top:1px solid var(--line)}\n.wb-site .wbi-b403526f75cf .tickmark{width:72px;height:72px;border-radius:50%;background:#e3f6ec;color:#1e8449;display:grid;place-items:center;margin:0 auto 14px}\n.wb-site .wbi-b403526f75cf .formnote{color:#b91c1c;font-weight:700}\n.wb-site .wbi-b403526f75cf .donebtns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px}\n.wb-site .wbi-b403526f75cf .feetotal{display:flex;justify-content:space-between;align-items:center;background:var(--bg2);border-radius:12px;padding:14px 18px;font-weight:700}\n.wb-site .wbi-b403526f75cf .feetotal b{font-family:var(--hfont);font-size:22px}\n.wb-site .wbi-b403526f75cf .feehint{font-size:13px;margin:12px 0 0}",
     "scope": "wbi-b403526f75cf",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Admissions"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admission Procedure"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Admission Eligibility"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Fee Structure"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Online Application"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Admission Enquiry"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Book a Campus Visit"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Track Application"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "1. Admission"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "2. Student"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "3. Parents"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "4. Additional"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "5. Documents"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "6. Review"
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "7. Payment"
      },
      {
       "id": "t15",
       "label": "Heading",
       "value": "Admission selection"
      },
      {
       "id": "t16",
       "label": "Paragraph",
       "value": "Choose the academic year and class you are applying for."
      },
      {
       "id": "t17",
       "label": "Label",
       "value": "Academic year"
      },
      {
       "id": "t18",
       "label": "Option",
       "value": "2027-28"
      },
      {
       "id": "t19",
       "label": "Label",
       "value": "Class seeking admission"
      },
      {
       "id": "t20",
       "label": "Option",
       "value": "Select a class"
      },
      {
       "id": "t21",
       "label": "Option",
       "value": "Pre-KG"
      },
      {
       "id": "t22",
       "label": "Option",
       "value": "LKG"
      },
      {
       "id": "t23",
       "label": "Option",
       "value": "UKG"
      },
      {
       "id": "t24",
       "label": "Option",
       "value": "Class I"
      },
      {
       "id": "t25",
       "label": "Option",
       "value": "Class II"
      },
      {
       "id": "t26",
       "label": "Option",
       "value": "Class III"
      },
      {
       "id": "t27",
       "label": "Option",
       "value": "Class IV"
      },
      {
       "id": "t28",
       "label": "Option",
       "value": "Class V"
      },
      {
       "id": "t29",
       "label": "Option",
       "value": "Class VI"
      },
      {
       "id": "t30",
       "label": "Option",
       "value": "Class VII"
      },
      {
       "id": "t31",
       "label": "Option",
       "value": "Class VIII"
      },
      {
       "id": "t32",
       "label": "Option",
       "value": "Class IX"
      },
      {
       "id": "t33",
       "label": "Option",
       "value": "Class X"
      },
      {
       "id": "t34",
       "label": "Option",
       "value": "Class XI – Science"
      },
      {
       "id": "t35",
       "label": "Option",
       "value": "Class XI – Commerce"
      },
      {
       "id": "t36",
       "label": "Option",
       "value": "Class XI – Humanities"
      },
      {
       "id": "t37",
       "label": "Label",
       "value": "Admission category"
      },
      {
       "id": "t38",
       "label": "Option",
       "value": "General"
      },
      {
       "id": "t39",
       "label": "Option",
       "value": "Sibling of current student"
      },
      {
       "id": "t40",
       "label": "Option",
       "value": "Child of staff"
      },
      {
       "id": "t41",
       "label": "Option",
       "value": "Transfer / relocation case"
      },
      {
       "id": "t42",
       "label": "Heading",
       "value": "Student information"
      },
      {
       "id": "t43",
       "label": "Label",
       "value": "Student full name (as in birth certificate)"
      },
      {
       "id": "t44",
       "label": "Label",
       "value": "Date of birth"
      },
      {
       "id": "t45",
       "label": "Label",
       "value": "Gender"
      },
      {
       "id": "t46",
       "label": "Option",
       "value": "Select"
      },
      {
       "id": "t47",
       "label": "Option",
       "value": "Male"
      },
      {
       "id": "t48",
       "label": "Option",
       "value": "Female"
      },
      {
       "id": "t49",
       "label": "Option",
       "value": "Prefer not to say"
      },
      {
       "id": "t50",
       "label": "Label",
       "value": "Nationality"
      },
      {
       "id": "t51",
       "label": "Label",
       "value": "Previous school"
      },
      {
       "id": "t52",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t53",
       "label": "Label",
       "value": "Previous class"
      },
      {
       "id": "t54",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t55",
       "label": "Bold text",
       "value": "Student photograph"
      },
      {
       "id": "t56",
       "label": "Small text",
       "value": "JPG or PNG"
      },
      {
       "id": "t57",
       "label": "Label",
       "value": "Upload"
      },
      {
       "id": "t58",
       "label": "Heading",
       "value": "Parent and guardian information"
      },
      {
       "id": "t59",
       "label": "Label",
       "value": "Father’s name"
      },
      {
       "id": "t60",
       "label": "Label",
       "value": "Mother’s name"
      },
      {
       "id": "t61",
       "label": "Label",
       "value": "Guardian’s name"
      },
      {
       "id": "t62",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t63",
       "label": "Label",
       "value": "Occupation (primary parent)"
      },
      {
       "id": "t64",
       "label": "Label",
       "value": "Mobile number"
      },
      {
       "id": "t65",
       "label": "Label",
       "value": "Alternative contact number"
      },
      {
       "id": "t66",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t67",
       "label": "Label",
       "value": "Email address"
      },
      {
       "id": "t68",
       "label": "Label",
       "value": "Residential address"
      },
      {
       "id": "t69",
       "label": "Label",
       "value": "Emergency contact (name & number)"
      },
      {
       "id": "t70",
       "label": "Heading",
       "value": "Additional requirements"
      },
      {
       "id": "t71",
       "label": "Label",
       "value": "School transportation required?"
      },
      {
       "id": "t72",
       "label": "Label",
       "value": "Yes"
      },
      {
       "id": "t73",
       "label": "Label",
       "value": "No"
      },
      {
       "id": "t74",
       "label": "Label",
       "value": "Preferred transportation route"
      },
      {
       "id": "t75",
       "label": "Option",
       "value": "Select route"
      },
      {
       "id": "t76",
       "label": "Option",
       "value": "Route 1 – Aluva"
      },
      {
       "id": "t77",
       "label": "Option",
       "value": "Route 3 – Edappally"
      },
      {
       "id": "t78",
       "label": "Option",
       "value": "Route 5 – Vyttila"
      },
      {
       "id": "t79",
       "label": "Option",
       "value": "Route 7 – Tripunithura"
      },
      {
       "id": "t80",
       "label": "Option",
       "value": "Route 9 – Kakkanad"
      },
      {
       "id": "t81",
       "label": "Label",
       "value": "Sibling studying in this school?"
      },
      {
       "id": "t82",
       "label": "Label",
       "value": "Yes"
      },
      {
       "id": "t83",
       "label": "Label",
       "value": "No"
      },
      {
       "id": "t84",
       "label": "Label",
       "value": "Sibling name and class"
      },
      {
       "id": "t85",
       "label": "Label",
       "value": "Additional information relevant to admission (medical needs, learning support, etc.)"
      },
      {
       "id": "t86",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t87",
       "label": "Heading",
       "value": "Document upload"
      },
      {
       "id": "t88",
       "label": "Paragraph",
       "value": "Accepted formats: PDF, JPG and PNG, up to 10 MB each. Only the admission office can open your documents."
      },
      {
       "id": "t89",
       "label": "Bold text",
       "value": "Birth certificate"
      },
      {
       "id": "t90",
       "label": "Small text",
       "value": "PDF, JPG or PNG"
      },
      {
       "id": "t91",
       "label": "Label",
       "value": "Upload"
      },
      {
       "id": "t92",
       "label": "Bold text",
       "value": "Previous school report card"
      },
      {
       "id": "t93",
       "label": "Small text",
       "value": "PDF, JPG or PNG"
      },
      {
       "id": "t94",
       "label": "Label",
       "value": "Upload"
      },
      {
       "id": "t95",
       "label": "Bold text",
       "value": "Transfer certificate"
      },
      {
       "id": "t96",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t97",
       "label": "Small text",
       "value": "Class II and above · PDF, JPG or PNG"
      },
      {
       "id": "t98",
       "label": "Label",
       "value": "Upload"
      },
      {
       "id": "t99",
       "label": "Bold text",
       "value": "Address proof"
      },
      {
       "id": "t100",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t101",
       "label": "Small text",
       "value": "PDF, JPG or PNG"
      },
      {
       "id": "t102",
       "label": "Label",
       "value": "Upload"
      },
      {
       "id": "t103",
       "label": "Bold text",
       "value": "Student Aadhaar"
      },
      {
       "id": "t104",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t105",
       "label": "Small text",
       "value": "PDF, JPG or PNG"
      },
      {
       "id": "t106",
       "label": "Label",
       "value": "Upload"
      },
      {
       "id": "t107",
       "label": "Heading",
       "value": "Review and declaration"
      },
      {
       "id": "t108",
       "label": "Paragraph",
       "value": "Please check every detail before submitting."
      },
      {
       "id": "t109",
       "label": "Paragraph",
       "value": "Your answers appear here for checking."
      },
      {
       "id": "t110",
       "label": "Subheading",
       "value": "Declaration"
      },
      {
       "id": "t111",
       "label": "Text",
       "value": "I declare that the information provided is true and complete. I understand that false information may lead to cancellation of admission."
      },
      {
       "id": "t112",
       "label": "Text",
       "value": "As parent/guardian, I consent to the school processing my child’s personal data and documents for admission, as described in the ."
      },
      {
       "id": "t113",
       "label": "Link",
       "value": "Privacy Policy"
      },
      {
       "id": "t114",
       "label": "Text",
       "value": "I understand that submitting this application does not guarantee admission, which is subject to seat availability and eligibility."
      },
      {
       "id": "t115",
       "label": "Button",
       "value": "Back"
      },
      {
       "id": "t116",
       "label": "Button",
       "value": "Save draft"
      },
      {
       "id": "t117",
       "label": "Button",
       "value": "Continue"
      },
      {
       "id": "t118",
       "label": "Button",
       "value": "Submit application"
      },
      {
       "id": "t119",
       "label": "Heading",
       "value": "Application received"
      },
      {
       "id": "t120",
       "label": "Paragraph",
       "value": "Thank you. The admission office will check the details and documents and contact you. Keep your reference number to track the application."
      },
      {
       "id": "t121",
       "label": "Small text",
       "value": "Your reference number"
      },
      {
       "id": "t122",
       "label": "Bold text",
       "value": "ENQ-1"
      },
      {
       "id": "t123",
       "label": "Link",
       "value": "Open Parent Portal"
      },
      {
       "id": "t124",
       "label": "Link",
       "value": "Track application"
      },
      {
       "id": "t125",
       "label": "Subheading",
       "value": "Pay the application fee"
      },
      {
       "id": "t126",
       "label": "Label",
       "value": "Fee"
      },
      {
       "id": "t127",
       "label": "Option",
       "value": "Application fee"
      },
      {
       "id": "t128",
       "label": "Label",
       "value": "Class"
      },
      {
       "id": "t129",
       "label": "Option",
       "value": "Select a class"
      },
      {
       "id": "t130",
       "label": "Option",
       "value": "Pre-KG"
      },
      {
       "id": "t131",
       "label": "Option",
       "value": "LKG"
      },
      {
       "id": "t132",
       "label": "Option",
       "value": "UKG"
      },
      {
       "id": "t133",
       "label": "Option",
       "value": "Class I"
      },
      {
       "id": "t134",
       "label": "Option",
       "value": "Class II"
      },
      {
       "id": "t135",
       "label": "Option",
       "value": "Class III"
      },
      {
       "id": "t136",
       "label": "Option",
       "value": "Class IV"
      },
      {
       "id": "t137",
       "label": "Option",
       "value": "Class V"
      },
      {
       "id": "t138",
       "label": "Option",
       "value": "Class VI"
      },
      {
       "id": "t139",
       "label": "Option",
       "value": "Class VII"
      },
      {
       "id": "t140",
       "label": "Option",
       "value": "Class VIII"
      },
      {
       "id": "t141",
       "label": "Option",
       "value": "Class IX"
      },
      {
       "id": "t142",
       "label": "Option",
       "value": "Class X"
      },
      {
       "id": "t143",
       "label": "Option",
       "value": "Class XI – Science"
      },
      {
       "id": "t144",
       "label": "Option",
       "value": "Class XI – Commerce"
      },
      {
       "id": "t145",
       "label": "Option",
       "value": "Class XI – Humanities"
      },
      {
       "id": "t146",
       "label": "Label",
       "value": "Student name"
      },
      {
       "id": "t147",
       "label": "Label",
       "value": "Application reference"
      },
      {
       "id": "t148",
       "label": "Paragraph",
       "value": "Total payable"
      },
      {
       "id": "t149",
       "label": "Bold text",
       "value": "₹300"
      },
      {
       "id": "t150",
       "label": "Button",
       "value": "Add to cart and pay"
      },
      {
       "id": "t151",
       "label": "Paragraph",
       "value": "You pay in the cart by UPI, card or net banking. The receipt stays in your Parent Portal."
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "admission-enquiry": [
   {
    "id": "5ee8651c-162e-4855-bdd5-17390f69c268",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Admission Enquiry",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/admission-procedure\" data-wb-text-id=\"t1\">Admissions</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Admission Enquiry</h1>\n          <p data-wb-text-id=\"t3\">Tell us a little about your child and we will call you back.</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b403521098f9{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403521098f9 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403521098f9{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403521098f9 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403521098f9 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b403521098f9 p{margin: 0 0 1em;}\n.wb-site .wbi-b403521098f9 a{color: var(--teal);}\n.wb-site .wbi-b403521098f9 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403521098f9 *, .wb-site .wbi-b403521098f9 *::before, .wb-site .wbi-b403521098f9 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403521098f9 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b403521098f9{background: #fff}}\n.wb-site .wbi-b403521098f9 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b403521098f9 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b403521098f9 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b403521098f9 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b403521098f9 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b403521098f9 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b403521098f9{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b403521098f9",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admissions"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Admission Enquiry"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Tell us a little about your child and we will call you back."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "27dcf73c-e6ad-4d74-8d09-50a748492c4b",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Enquiry received",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Admissions</h4>\n            <a href=\"/admission-procedure\" class=\"\" data-wb-text-id=\"t1\">Admission Procedure</a>\n            <a href=\"/admission-eligibility\" class=\"\" data-wb-text-id=\"t2\">Admission Eligibility</a>\n            <a href=\"/fee-structure\" class=\"\" data-wb-text-id=\"t3\">Fee Structure</a>\n            <a href=\"/apply-online\" class=\"\" data-wb-text-id=\"t4\">Online Application</a>\n            <a href=\"/admission-enquiry\" class=\"on\" data-wb-text-id=\"t5\">Admission Enquiry</a>\n            <a href=\"/book-campus-visit\" class=\"\" data-wb-text-id=\"t6\">Book a Campus Visit</a>\n            <a href=\"/track-application\" class=\"\" data-wb-text-id=\"t7\">Track Application</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <form class=\"formcard\" data-wb-form-next=\"enquiry-done\" data-wb-form-name=\"Admission enquiry\" data-wb-form-hide=\"\" data-wb-imported-form=\"\" data-wb-form-index=\"0\">\n            <div class=\"frow\">\n              <div class=\"field\">\n                <label for=\"eqS\" data-wb-text-id=\"t8\">Student name</label>\n                <input id=\"eqS\" name=\"student\" required=\"\">\n              </div>\n              <div class=\"field\">\n                <label for=\"eqP\" data-wb-text-id=\"t9\">Parent / guardian name</label>\n                <input id=\"eqP\" required=\"\" autocomplete=\"name\" name=\"parent_guardian_name\">\n              </div>\n            </div>\n            <div class=\"frow\">\n              <div class=\"field\">\n                <label for=\"eqM\" data-wb-text-id=\"t10\">Mobile number</label>\n                <input id=\"eqM\" name=\"mobile\" required=\"\" inputmode=\"tel\" placeholder=\"+91\" type=\"tel\">\n              </div>\n              <div class=\"field\">\n                <label for=\"eqE\" data-wb-text-id=\"t11\">Email address</label>\n                <input id=\"eqE\" name=\"email\" type=\"email\" required=\"\" autocomplete=\"email\">\n              </div>\n            </div>\n            <div class=\"frow\">\n              <div class=\"field\">\n                <label for=\"eqY\" data-wb-text-id=\"t12\">Academic year</label>\n                <select id=\"eqY\" name=\"year\">\n                  <option data-wb-text-id=\"t13\">2027-28</option>\n                </select>\n              </div>\n              <div class=\"field\">\n                <label for=\"eqC\" data-wb-text-id=\"t14\">Class seeking admission</label>\n                <select id=\"eqC\" name=\"cls\">\n                  <option value=\"Pre-KG\" data-wb-text-id=\"t15\">Pre-KG</option>\n                  <option value=\"LKG\" data-wb-text-id=\"t16\">LKG</option>\n                  <option value=\"UKG\" data-wb-text-id=\"t17\">UKG</option>\n                  <option value=\"Class I\" data-wb-text-id=\"t18\">Class I</option>\n                  <option value=\"Class II\" data-wb-text-id=\"t19\">Class II</option>\n                  <option value=\"Class III\" data-wb-text-id=\"t20\">Class III</option>\n                  <option value=\"Class IV\" data-wb-text-id=\"t21\">Class IV</option>\n                  <option value=\"Class V\" data-wb-text-id=\"t22\">Class V</option>\n                  <option value=\"Class VI\" data-wb-text-id=\"t23\">Class VI</option>\n                  <option value=\"Class VII\" data-wb-text-id=\"t24\">Class VII</option>\n                  <option value=\"Class VIII\" data-wb-text-id=\"t25\">Class VIII</option>\n                  <option value=\"Class IX\" data-wb-text-id=\"t26\">Class IX</option>\n                  <option value=\"Class X\" data-wb-text-id=\"t27\">Class X</option>\n                  <option value=\"Class XI – Science\" data-wb-text-id=\"t28\">Class XI – Science</option>\n                  <option value=\"Class XI – Commerce\" data-wb-text-id=\"t29\">Class XI – Commerce</option>\n                  <option value=\"Class XI – Humanities\" data-wb-text-id=\"t30\">Class XI – Humanities</option>\n                </select>\n              </div>\n            </div>\n            <div class=\"frow\">\n              <div class=\"field\">\n                <label for=\"eqCur\" data-wb-text-id=\"t31\">\n                  Current school\n                  <span class=\"opt\" data-wb-text-id=\"t32\">(optional)</span>\n                </label>\n                <input id=\"eqCur\" name=\"current\">\n              </div>\n              <div class=\"field\">\n                <label for=\"eqL\" data-wb-text-id=\"t33\">Residential location</label>\n                <input id=\"eqL\" name=\"place\" required=\"\">\n              </div>\n            </div>\n            <div class=\"field\">\n              <label data-wb-text-id=\"t34\">Preferred contact time</label>\n              <div class=\"choice\">\n                <label data-wb-text-id=\"t35\">\n                  <input type=\"radio\" name=\"time\" value=\"Morning\" checked=\"\" data-wb-label=\"Preferred contact time\">\n                  Morning\n                </label>\n                <label data-wb-text-id=\"t36\">\n                  <input type=\"radio\" name=\"time\" value=\"Afternoon\" data-wb-label=\"Preferred contact time\">\n                  Afternoon\n                </label>\n                <label data-wb-text-id=\"t37\">\n                  <input type=\"radio\" name=\"time\" value=\"Evening\" data-wb-label=\"Preferred contact time\">\n                  Evening\n                </label>\n              </div>\n            </div>\n            <div class=\"field\">\n              <label for=\"eqMsg\" data-wb-text-id=\"t38\">\n                Additional message\n                <span class=\"opt\" data-wb-text-id=\"t39\">(optional)</span>\n              </label>\n              <textarea id=\"eqMsg\" name=\"msg\" rows=\"3\"></textarea>\n            </div>\n            <label class=\"check\" data-wb-text-id=\"t40\">\n              <input type=\"checkbox\" name=\"consent\" required=\"\" value=\"Agreed\" data-wb-label=\"Agreed to be contacted\">\n              I agree to be contacted by the school about this enquiry by phone, email, SMS or WhatsApp.\n            </label>\n            <button class=\"btn sun\" type=\"submit\" data-wb-text-id=\"t41\">Submit enquiry</button>\n          <input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form><div class=\"formcard formdone\" data-wb-form-step=\"enquiry-done\" hidden=\"\"><div class=\"tickmark\"><svg class=\"ico\" width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12.500l4.500 4.500L19 7.500\"></path></svg></div><h2 data-wb-text-id=\"t42\">Enquiry received</h2><p data-wb-text-id=\"t43\">Thank you. Our admissions team will call you at the time you chose.</p><div class=\"refbox\" data-wb-form-reference-box=\"\"><small class=\"muted\" data-wb-text-id=\"t44\">Your reference number</small><b data-wb-form-reference=\"\" data-wb-text-id=\"t45\">ENQ-1</b></div><p class=\"formnote\" data-wb-form-message=\"\" hidden=\"\"></p><div class=\"donebtns\"><a class=\"btn navy\" href=\"/apply-online\" data-wb-text-id=\"t46\">Apply online</a><a class=\"btn light\" href=\"/book-campus-visit\" data-wb-text-id=\"t47\">Book a campus visit</a></div></div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b403528952d8{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403528952d8 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403528952d8{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403528952d8 h2, .wb-site .wbi-b403528952d8 h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403528952d8 h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b403528952d8 p{margin: 0 0 1em;}\n.wb-site .wbi-b403528952d8 a{color: var(--teal);}\n.wb-site .wbi-b403528952d8 svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b403528952d8 button, .wb-site .wbi-b403528952d8 input, .wb-site .wbi-b403528952d8 select, .wb-site .wbi-b403528952d8 textarea{font: inherit;\n  color: inherit;}\n.wb-site .wbi-b403528952d8 input, .wb-site .wbi-b403528952d8 select, .wb-site .wbi-b403528952d8 textarea{font-size: 16px;\n  width: 100%;\n  padding: 11px 13px;\n  border: 1.5px solid var(--line);\n  border-radius: 10px;\n  background: var(--card);}\n.wb-site .wbi-b403528952d8 input:focus, .wb-site .wbi-b403528952d8 select:focus, .wb-site .wbi-b403528952d8 textarea:focus{outline: none;\n  border-color: var(--teal);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--teal) 25%, transparent);}\n.wb-site .wbi-b403528952d8 label{display: block;\n  font-weight: 700;\n  font-size: 14px;\n  margin-bottom: 5px;}\n.wb-site .wbi-b403528952d8 label .opt{font-weight: 400;\n  color: var(--muted);}\n.wb-site .wbi-b403528952d8 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403528952d8 *, .wb-site .wbi-b403528952d8 *::before, .wb-site .wbi-b403528952d8 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403528952d8 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403528952d8 .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b403528952d8 .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b403528952d8 .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b403528952d8 .btn.navy{background: var(--navy);\n  color: #fff;}\n.wb-site .wbi-b403528952d8 .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b403528952d8 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b403528952d8 .muted{color: var(--muted);}\n.wb-site .wbi-b403528952d8 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b403528952d8 .field{margin-bottom: 14px;}\n.wb-site .wbi-b403528952d8 .frow{display: grid;\n  gap: 14px;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));}\n.wb-site .wbi-b403528952d8 [hidden]{display: none !important;}\n@media print{.wb-site .wbi-b403528952d8 .btn{display: none !important;}\n.wb-site .wbi-b403528952d8{background: #fff}}\n.wb-site .wbi-b403528952d8 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b403528952d8 .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b403528952d8 .side{order: 2;}}\n.wb-site .wbi-b403528952d8 .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b403528952d8 .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b403528952d8 .side a.on, .wb-site .wbi-b403528952d8 .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b403528952d8 .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b403528952d8 .prose{max-width: 860px;}\n.wb-site .wbi-b403528952d8 .prose h2{font-size: 28px;\n  margin-top: 8px;}\n.wb-site .wbi-b403528952d8 .formcard{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 22px;\n  padding: clamp(20px, 4cqw, 36px);}\n.wb-site .wbi-b403528952d8 .choice{display: flex;\n  gap: 10px;\n  flex-wrap: wrap;}\n.wb-site .wbi-b403528952d8 .choice label{display: flex;\n  align-items: center;\n  gap: 8px;\n  border: 1.5px solid var(--line);\n  border-radius: 12px;\n  padding: 10px 14px;\n  cursor: pointer;\n  font-weight: 700;\n  margin: 0;\n  min-height: 44px;}\n.wb-site .wbi-b403528952d8 .choice input{width: auto;}\n.wb-site .wbi-b403528952d8 .choice label:has(input:checked){border-color: var(--teal);\n  background: color-mix(in srgb, var(--teal) 8%, transparent);}\n.wb-site .wbi-b403528952d8 .check{display: flex;\n  gap: 10px;\n  align-items: flex-start;\n  font-weight: 600;\n  margin-bottom: 12px;}\n.wb-site .wbi-b403528952d8 .check input{width: 20px;\n  height: 20px;\n  flex: none;\n  margin-top: 2px;}\n.wb-site .wbi-b403528952d8 .refbox{background: var(--bg2);\n  border: 2px dashed var(--teal);\n  border-radius: 16px;\n  padding: 18px;\n  text-align: center;\n  margin: 18px 0;}\n.wb-site .wbi-b403528952d8 .refbox b{font-family: var(--hfont);\n  font-size: 26px;\n  color: var(--teal);\n  display: block;}\n.wb-site .wbi-b403528952d8{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}\n.wb-site .wbi-b403528952d8 [data-wb-form-step][hidden]{display:none!important}\n.wb-site .wbi-b403528952d8 .formdone{text-align:center;scroll-margin-top:140px}\n.wb-site .wbi-b403528952d8 .tickmark{width:72px;height:72px;border-radius:50%;background:#e3f6ec;color:#1e8449;display:grid;place-items:center;margin:0 auto 14px}\n.wb-site .wbi-b403528952d8 .formnote{color:#b91c1c;font-weight:700}\n.wb-site .wbi-b403528952d8 .donebtns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px}",
     "scope": "wbi-b403528952d8",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Admissions"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admission Procedure"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Admission Eligibility"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Fee Structure"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Online Application"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Admission Enquiry"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Book a Campus Visit"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Track Application"
      },
      {
       "id": "t8",
       "label": "Label",
       "value": "Student name"
      },
      {
       "id": "t9",
       "label": "Label",
       "value": "Parent / guardian name"
      },
      {
       "id": "t10",
       "label": "Label",
       "value": "Mobile number"
      },
      {
       "id": "t11",
       "label": "Label",
       "value": "Email address"
      },
      {
       "id": "t12",
       "label": "Label",
       "value": "Academic year"
      },
      {
       "id": "t13",
       "label": "Option",
       "value": "2027-28"
      },
      {
       "id": "t14",
       "label": "Label",
       "value": "Class seeking admission"
      },
      {
       "id": "t15",
       "label": "Option",
       "value": "Pre-KG"
      },
      {
       "id": "t16",
       "label": "Option",
       "value": "LKG"
      },
      {
       "id": "t17",
       "label": "Option",
       "value": "UKG"
      },
      {
       "id": "t18",
       "label": "Option",
       "value": "Class I"
      },
      {
       "id": "t19",
       "label": "Option",
       "value": "Class II"
      },
      {
       "id": "t20",
       "label": "Option",
       "value": "Class III"
      },
      {
       "id": "t21",
       "label": "Option",
       "value": "Class IV"
      },
      {
       "id": "t22",
       "label": "Option",
       "value": "Class V"
      },
      {
       "id": "t23",
       "label": "Option",
       "value": "Class VI"
      },
      {
       "id": "t24",
       "label": "Option",
       "value": "Class VII"
      },
      {
       "id": "t25",
       "label": "Option",
       "value": "Class VIII"
      },
      {
       "id": "t26",
       "label": "Option",
       "value": "Class IX"
      },
      {
       "id": "t27",
       "label": "Option",
       "value": "Class X"
      },
      {
       "id": "t28",
       "label": "Option",
       "value": "Class XI – Science"
      },
      {
       "id": "t29",
       "label": "Option",
       "value": "Class XI – Commerce"
      },
      {
       "id": "t30",
       "label": "Option",
       "value": "Class XI – Humanities"
      },
      {
       "id": "t31",
       "label": "Label",
       "value": "Current school"
      },
      {
       "id": "t32",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t33",
       "label": "Label",
       "value": "Residential location"
      },
      {
       "id": "t34",
       "label": "Label",
       "value": "Preferred contact time"
      },
      {
       "id": "t35",
       "label": "Label",
       "value": "Morning"
      },
      {
       "id": "t36",
       "label": "Label",
       "value": "Afternoon"
      },
      {
       "id": "t37",
       "label": "Label",
       "value": "Evening"
      },
      {
       "id": "t38",
       "label": "Label",
       "value": "Additional message"
      },
      {
       "id": "t39",
       "label": "Text",
       "value": "(optional)"
      },
      {
       "id": "t40",
       "label": "Label",
       "value": "I agree to be contacted by the school about this enquiry by phone, email, SMS or WhatsApp."
      },
      {
       "id": "t41",
       "label": "Button",
       "value": "Submit enquiry"
      },
      {
       "id": "t42",
       "label": "Heading",
       "value": "Enquiry received"
      },
      {
       "id": "t43",
       "label": "Paragraph",
       "value": "Thank you. Our admissions team will call you at the time you chose."
      },
      {
       "id": "t44",
       "label": "Small text",
       "value": "Your reference number"
      },
      {
       "id": "t45",
       "label": "Bold text",
       "value": "ENQ-1"
      },
      {
       "id": "t46",
       "label": "Link",
       "value": "Apply online"
      },
      {
       "id": "t47",
       "label": "Link",
       "value": "Book a campus visit"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "book-campus-visit": [
   {
    "id": "5269c5ee-4127-4b83-88d9-c280fb3a3220",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Book a Campus Visit",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/admission-procedure\" data-wb-text-id=\"t1\">Admissions</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Book a Campus Visit</h1>\n          <p data-wb-text-id=\"t3\">Choose a date and time to visit the school or meet our admissions counsellor.</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352216acd{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352216acd *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352216acd{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352216acd h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352216acd h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352216acd p{margin: 0 0 1em;}\n.wb-site .wbi-b40352216acd a{color: var(--teal);}\n.wb-site .wbi-b40352216acd :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352216acd *, .wb-site .wbi-b40352216acd *::before, .wb-site .wbi-b40352216acd *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352216acd .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352216acd{background: #fff}}\n.wb-site .wbi-b40352216acd .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352216acd .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352216acd .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b40352216acd .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352216acd .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352216acd .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352216acd{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352216acd",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admissions"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Book a Campus Visit"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Choose a date and time to visit the school or meet our admissions counsellor."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "0e1c0645-4814-40b8-9882-41a43a3a35c8",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Visit request received",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Admissions</h4>\n            <a href=\"/admission-procedure\" class=\"\" data-wb-text-id=\"t1\">Admission Procedure</a>\n            <a href=\"/admission-eligibility\" class=\"\" data-wb-text-id=\"t2\">Admission Eligibility</a>\n            <a href=\"/fee-structure\" class=\"\" data-wb-text-id=\"t3\">Fee Structure</a>\n            <a href=\"/apply-online\" class=\"\" data-wb-text-id=\"t4\">Online Application</a>\n            <a href=\"/admission-enquiry\" class=\"\" data-wb-text-id=\"t5\">Admission Enquiry</a>\n            <a href=\"/book-campus-visit\" class=\"on\" data-wb-text-id=\"t6\">Book a Campus Visit</a>\n            <a href=\"/track-application\" class=\"\" data-wb-text-id=\"t7\">Track Application</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <form class=\"formcard\" data-wb-form-next=\"visit-done\" data-wb-form-name=\"Campus visit request\" data-wb-form-hide=\"\" data-wb-imported-form=\"\" data-wb-form-index=\"0\">\n            <div class=\"grid g2\" style=\"align-items: start\">\n              <div>\n                <div class=\"field\">\n                  <label for=\"bkType\" data-wb-text-id=\"t8\">Appointment type</label>\n                  <select id=\"bkType\" name=\"type\">\n                    <option data-wb-text-id=\"t9\">Campus visit</option>\n                    <option data-wb-text-id=\"t10\">Admission counselling</option>\n                    <option data-wb-text-id=\"t11\">Parent meeting</option>\n                    <option data-wb-text-id=\"t12\">Interaction (Class XI)</option>\n                  </select>\n                </div>\n                <div class=\"field\">\n                  <label for=\"bkDate\" data-wb-text-id=\"t13\">Preferred date</label>\n                  <input type=\"date\" id=\"bkDate\" name=\"date\" required=\"\" data-wb-visit-date=\"\">\n                </div>\n                <p class=\"muted\" style=\"font-size: 13px\" data-wb-text-id=\"t14\">\n                  Visits are available Monday to Saturday. Interactions for entry-level classes are not conducted, as\n                  required by law.\n                </p>\n              </div>\n              <div>\n                <div class=\"field\">\n                  <label data-wb-text-id=\"t15\">Preferred time</label>\n                  <div class=\"choice\">\n                    <label data-wb-text-id=\"t16\">\n                      <input type=\"radio\" name=\"time\" value=\"09:30\" required=\"\" data-wb-label=\"Preferred time\">\n                      09:30\n                    </label>\n                    <label data-wb-text-id=\"t17\">\n                      <input type=\"radio\" name=\"time\" value=\"10:00\" required=\"\" data-wb-label=\"Preferred time\">\n                      10:00\n                    </label>\n                    <label data-wb-text-id=\"t18\">\n                      <input type=\"radio\" name=\"time\" value=\"11:00\" required=\"\" data-wb-label=\"Preferred time\">\n                      11:00\n                    </label>\n                    <label data-wb-text-id=\"t19\">\n                      <input type=\"radio\" name=\"time\" value=\"11:30\" required=\"\" data-wb-label=\"Preferred time\">\n                      11:30\n                    </label>\n                    <label data-wb-text-id=\"t20\">\n                      <input type=\"radio\" name=\"time\" value=\"14:00\" required=\"\" data-wb-label=\"Preferred time\">\n                      14:00\n                    </label>\n                    <label data-wb-text-id=\"t21\">\n                      <input type=\"radio\" name=\"time\" value=\"15:00\" required=\"\" data-wb-label=\"Preferred time\">\n                      15:00\n                    </label>\n                  </div>\n                </div>\n                <div class=\"field\">\n                  <label for=\"bkN\" data-wb-text-id=\"t22\">Parent name</label>\n                  <input id=\"bkN\" name=\"name\" required=\"\" autocomplete=\"name\">\n                </div>\n                <div class=\"field\">\n                  <label for=\"bkM\" data-wb-text-id=\"t23\">Mobile number</label>\n                  <input id=\"bkM\" name=\"mobile\" required=\"\" inputmode=\"tel\" type=\"tel\">\n                </div>\n                <div class=\"field\"><label for=\"bkE\" data-wb-text-id=\"t24\">Email address <span class=\"opt\" data-wb-text-id=\"t25\">(to follow the visit in the Parent Portal)</span></label><input id=\"bkE\" name=\"email\" type=\"email\" autocomplete=\"email\"></div><button class=\"btn sun\" type=\"submit\" data-wb-text-id=\"t26\">Request this visit</button>\n              </div>\n            </div>\n          <input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form><div class=\"formcard formdone\" data-wb-form-step=\"visit-done\" hidden=\"\"><div class=\"tickmark\"><svg class=\"ico\" width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12.500l4.500 4.500L19 7.500\"></path></svg></div><h2 data-wb-text-id=\"t27\">Visit request received</h2><p data-wb-text-id=\"t28\">Thank you. The admission office will confirm the date and time with you by phone.</p><div class=\"refbox\" data-wb-form-reference-box=\"\"><small class=\"muted\" data-wb-text-id=\"t29\">Your reference number</small><b data-wb-form-reference=\"\" data-wb-text-id=\"t30\">ENQ-1</b></div><p class=\"formnote\" data-wb-form-message=\"\" hidden=\"\"></p><div class=\"donebtns\"><a class=\"btn navy\" href=\"/\" data-wb-text-id=\"t31\">Back to home</a><a class=\"btn light\" href=\"/apply-online\" data-wb-text-id=\"t32\">Apply online</a></div></div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b403523a5483{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403523a5483 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403523a5483{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403523a5483 h2, .wb-site .wbi-b403523a5483 h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403523a5483 h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b403523a5483 p{margin: 0 0 1em;}\n.wb-site .wbi-b403523a5483 a{color: var(--teal);}\n.wb-site .wbi-b403523a5483 svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b403523a5483 button, .wb-site .wbi-b403523a5483 input, .wb-site .wbi-b403523a5483 select{font: inherit;\n  color: inherit;}\n.wb-site .wbi-b403523a5483 input, .wb-site .wbi-b403523a5483 select{font-size: 16px;\n  width: 100%;\n  padding: 11px 13px;\n  border: 1.5px solid var(--line);\n  border-radius: 10px;\n  background: var(--card);}\n.wb-site .wbi-b403523a5483 input:focus, .wb-site .wbi-b403523a5483 select:focus{outline: none;\n  border-color: var(--teal);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--teal) 25%, transparent);}\n.wb-site .wbi-b403523a5483 label{display: block;\n  font-weight: 700;\n  font-size: 14px;\n  margin-bottom: 5px;}\n.wb-site .wbi-b403523a5483 label .opt{font-weight: 400;\n  color: var(--muted);}\n.wb-site .wbi-b403523a5483 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403523a5483 *, .wb-site .wbi-b403523a5483 *::before, .wb-site .wbi-b403523a5483 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403523a5483 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403523a5483 .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b403523a5483 .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b403523a5483 .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b403523a5483 .btn.navy{background: var(--navy);\n  color: #fff;}\n.wb-site .wbi-b403523a5483 .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b403523a5483 .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b403523a5483 .g2{grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));}\n.wb-site .wbi-b403523a5483 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b403523a5483 .muted{color: var(--muted);}\n.wb-site .wbi-b403523a5483 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b403523a5483 .field{margin-bottom: 14px;}\n.wb-site .wbi-b403523a5483 [hidden]{display: none !important;}\n@media print{.wb-site .wbi-b403523a5483 .btn{display: none !important;}\n.wb-site .wbi-b403523a5483{background: #fff}}\n.wb-site .wbi-b403523a5483 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b403523a5483 .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b403523a5483 .side{order: 2;}}\n.wb-site .wbi-b403523a5483 .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b403523a5483 .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b403523a5483 .side a.on, .wb-site .wbi-b403523a5483 .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b403523a5483 .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b403523a5483 .prose{max-width: 860px;}\n.wb-site .wbi-b403523a5483 .prose h2{font-size: 28px;\n  margin-top: 8px;}\n.wb-site .wbi-b403523a5483 .formcard{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 22px;\n  padding: clamp(20px, 4cqw, 36px);}\n.wb-site .wbi-b403523a5483 .choice{display: flex;\n  gap: 10px;\n  flex-wrap: wrap;}\n.wb-site .wbi-b403523a5483 .choice label{display: flex;\n  align-items: center;\n  gap: 8px;\n  border: 1.5px solid var(--line);\n  border-radius: 12px;\n  padding: 10px 14px;\n  cursor: pointer;\n  font-weight: 700;\n  margin: 0;\n  min-height: 44px;}\n.wb-site .wbi-b403523a5483 .choice input{width: auto;}\n.wb-site .wbi-b403523a5483 .refbox{background: var(--bg2);\n  border: 2px dashed var(--teal);\n  border-radius: 16px;\n  padding: 18px;\n  text-align: center;\n  margin: 18px 0;}\n.wb-site .wbi-b403523a5483 .refbox b{font-family: var(--hfont);\n  font-size: 26px;\n  color: var(--teal);\n  display: block;}\n.wb-site .wbi-b403523a5483{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}\n.wb-site .wbi-b403523a5483 [data-wb-form-step][hidden]{display:none!important}\n.wb-site .wbi-b403523a5483 .formdone{text-align:center;scroll-margin-top:140px}\n.wb-site .wbi-b403523a5483 .tickmark{width:72px;height:72px;border-radius:50%;background:#e3f6ec;color:#1e8449;display:grid;place-items:center;margin:0 auto 14px}\n.wb-site .wbi-b403523a5483 .formnote{color:#b91c1c;font-weight:700}\n.wb-site .wbi-b403523a5483 .donebtns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px}",
     "scope": "wbi-b403523a5483",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Admissions"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admission Procedure"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Admission Eligibility"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Fee Structure"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Online Application"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Admission Enquiry"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Book a Campus Visit"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Track Application"
      },
      {
       "id": "t8",
       "label": "Label",
       "value": "Appointment type"
      },
      {
       "id": "t9",
       "label": "Option",
       "value": "Campus visit"
      },
      {
       "id": "t10",
       "label": "Option",
       "value": "Admission counselling"
      },
      {
       "id": "t11",
       "label": "Option",
       "value": "Parent meeting"
      },
      {
       "id": "t12",
       "label": "Option",
       "value": "Interaction (Class XI)"
      },
      {
       "id": "t13",
       "label": "Label",
       "value": "Preferred date"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Visits are available Monday to Saturday. Interactions for entry-level classes are not conducted, as required by law."
      },
      {
       "id": "t15",
       "label": "Label",
       "value": "Preferred time"
      },
      {
       "id": "t16",
       "label": "Label",
       "value": "09:30"
      },
      {
       "id": "t17",
       "label": "Label",
       "value": "10:00"
      },
      {
       "id": "t18",
       "label": "Label",
       "value": "11:00"
      },
      {
       "id": "t19",
       "label": "Label",
       "value": "11:30"
      },
      {
       "id": "t20",
       "label": "Label",
       "value": "14:00"
      },
      {
       "id": "t21",
       "label": "Label",
       "value": "15:00"
      },
      {
       "id": "t22",
       "label": "Label",
       "value": "Parent name"
      },
      {
       "id": "t23",
       "label": "Label",
       "value": "Mobile number"
      },
      {
       "id": "t24",
       "label": "Label",
       "value": "Email address"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "(to follow the visit in the Parent Portal)"
      },
      {
       "id": "t26",
       "label": "Button",
       "value": "Request this visit"
      },
      {
       "id": "t27",
       "label": "Heading",
       "value": "Visit request received"
      },
      {
       "id": "t28",
       "label": "Paragraph",
       "value": "Thank you. The admission office will confirm the date and time with you by phone."
      },
      {
       "id": "t29",
       "label": "Small text",
       "value": "Your reference number"
      },
      {
       "id": "t30",
       "label": "Bold text",
       "value": "ENQ-1"
      },
      {
       "id": "t31",
       "label": "Link",
       "value": "Back to home"
      },
      {
       "id": "t32",
       "label": "Link",
       "value": "Apply online"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "track-application": [
   {
    "id": "eb773445-69dc-4bce-a343-eec7dbe31ac9",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Application Status Tracking",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/admission-procedure\" data-wb-text-id=\"t1\">Admissions</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Application Status Tracking</h1>\n          <p data-wb-text-id=\"t3\">Enter your application reference number and registered mobile number.</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352c2272b{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352c2272b *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352c2272b{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352c2272b h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352c2272b h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352c2272b p{margin: 0 0 1em;}\n.wb-site .wbi-b40352c2272b a{color: var(--teal);}\n.wb-site .wbi-b40352c2272b :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352c2272b *, .wb-site .wbi-b40352c2272b *::before, .wb-site .wbi-b40352c2272b *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352c2272b .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352c2272b{background: #fff}}\n.wb-site .wbi-b40352c2272b .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352c2272b .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352c2272b .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b40352c2272b .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352c2272b .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352c2272b .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352c2272b{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352c2272b",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admissions"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Application Status Tracking"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Enter your application reference number and registered mobile number."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "cb5cf9c3-ef72-4734-9e45-773a45aca832",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Aarav Menon",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Admissions</h4>\n            <a href=\"/admission-procedure\" class=\"\" data-wb-text-id=\"t1\">Admission Procedure</a>\n            <a href=\"/admission-eligibility\" class=\"\" data-wb-text-id=\"t2\">Admission Eligibility</a>\n            <a href=\"/fee-structure\" class=\"\" data-wb-text-id=\"t3\">Fee Structure</a>\n            <a href=\"/apply-online\" class=\"\" data-wb-text-id=\"t4\">Online Application</a>\n            <a href=\"/admission-enquiry\" class=\"\" data-wb-text-id=\"t5\">Admission Enquiry</a>\n            <a href=\"/book-campus-visit\" class=\"\" data-wb-text-id=\"t6\">Book a Campus Visit</a>\n            <a href=\"/track-application\" class=\"on\" data-wb-text-id=\"t7\">Track Application</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <form class=\"formcard\" style=\"max-width: 640px\" data-wb-track-form=\"\">\n            <div class=\"frow\">\n              <div class=\"field\">\n                <label for=\"trR\" data-wb-text-id=\"t8\">Application reference</label>\n                <input id=\"trR\" name=\"reference\" placeholder=\"ENQ-12\" required=\"\">\n              </div>\n              <div class=\"field\">\n                <label for=\"trM\" data-wb-text-id=\"t9\">Registered mobile</label>\n                <input id=\"trM\" name=\"phone\" placeholder=\"+91 98470 00000\" required=\"\" inputmode=\"tel\" type=\"tel\">\n              </div>\n            </div>\n            <button class=\"btn teal\" type=\"submit\" data-wb-text-id=\"t10\">Track application</button>\n            <p class=\"trackstatus\" role=\"status\" data-wb-track-status=\"\"></p>\n          </form>\n          <div class=\"card trackcard\" data-wb-track-result=\"\" hidden=\"\">\n<div class=\"trackhead\"><div><h3 data-wb-track=\"name\" data-wb-text-id=\"t11\">Aarav Menon</h3><small class=\"muted\" data-wb-text-id=\"t12\"><span data-wb-track=\"reference\" data-wb-text-id=\"t13\">ENQ-12</span> · sent <span data-wb-track=\"sent\" data-wb-text-id=\"t14\">12 January 2027</span></small></div></div>\n<div class=\"tl\"><div data-wb-track-stage=\"1\"><i data-wb-text-id=\"t15\">1</i><b data-wb-text-id=\"t16\">Received</b></div><div data-wb-track-stage=\"2\"><i data-wb-text-id=\"t17\">2</i><b data-wb-text-id=\"t18\">Under review</b></div><div data-wb-track-stage=\"3\"><i data-wb-text-id=\"t19\">3</i><b data-wb-text-id=\"t20\">Review complete</b></div></div>\n<p data-wb-track-text=\"1\" data-wb-text-id=\"t21\">We have received it. The admission office will start checking it soon.</p>\n<p data-wb-track-text=\"2\" hidden=\"\" data-wb-text-id=\"t22\">The admission office is checking the details and documents, and will contact you if anything is missing.</p>\n<p data-wb-track-text=\"3\" hidden=\"\" data-wb-text-id=\"t23\">The admission office has finished its review. Please check your phone and email, or contact us for the result.</p>\n<a class=\"btn navy\" href=\"/contact\" data-wb-text-id=\"t24\">Contact the admission office</a></div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b403526a21ef{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403526a21ef *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403526a21ef{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403526a21ef h3, .wb-site .wbi-b403526a21ef h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403526a21ef h3{font-size: 20px;}\n.wb-site .wbi-b403526a21ef p{margin: 0 0 1em;}\n.wb-site .wbi-b403526a21ef a{color: var(--teal);}\n.wb-site .wbi-b403526a21ef button, .wb-site .wbi-b403526a21ef input{font: inherit;\n  color: inherit;}\n.wb-site .wbi-b403526a21ef input{font-size: 16px;\n  width: 100%;\n  padding: 11px 13px;\n  border: 1.5px solid var(--line);\n  border-radius: 10px;\n  background: var(--card);}\n.wb-site .wbi-b403526a21ef input:focus{outline: none;\n  border-color: var(--teal);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--teal) 25%, transparent);}\n.wb-site .wbi-b403526a21ef label{display: block;\n  font-weight: 700;\n  font-size: 14px;\n  margin-bottom: 5px;}\n.wb-site .wbi-b403526a21ef :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403526a21ef *, .wb-site .wbi-b403526a21ef *::before, .wb-site .wbi-b403526a21ef *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403526a21ef .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403526a21ef .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b403526a21ef .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b403526a21ef .btn.teal{background: var(--teal);\n  color: #fff;}\n.wb-site .wbi-b403526a21ef .btn.navy{background: var(--navy);\n  color: #fff;}\n.wb-site .wbi-b403526a21ef .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b403526a21ef .muted{color: var(--muted);}\n.wb-site .wbi-b403526a21ef .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b403526a21ef .field{margin-bottom: 14px;}\n.wb-site .wbi-b403526a21ef .frow{display: grid;\n  gap: 14px;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));}\n.wb-site .wbi-b403526a21ef [hidden]{display: none !important;}\n@media print{.wb-site .wbi-b403526a21ef .btn{display: none !important;}\n.wb-site .wbi-b403526a21ef{background: #fff}}\n.wb-site .wbi-b403526a21ef .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b403526a21ef .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b403526a21ef .side{order: 2;}}\n.wb-site .wbi-b403526a21ef .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b403526a21ef .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b403526a21ef .side a.on, .wb-site .wbi-b403526a21ef .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b403526a21ef .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b403526a21ef .prose{max-width: 860px;}\n.wb-site .wbi-b403526a21ef .prose h3{margin-top: 28px;}\n.wb-site .wbi-b403526a21ef .formcard{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 22px;\n  padding: clamp(20px, 4cqw, 36px);}\n.wb-site .wbi-b403526a21ef .tl{display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: 4px;\n  text-align: center;}\n.wb-site .wbi-b403526a21ef .tl div{position: relative;\n  font-size: 12.5px;\n  color: var(--muted);}\n.wb-site .wbi-b403526a21ef .tl i{display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  margin: 0 auto 6px;\n  border-radius: 50%;\n  border: 2.5px solid var(--line);\n  background: var(--card);\n  font-style: normal;\n  font-weight: 800;\n  position: relative;\n  z-index: 1;}\n.wb-site .wbi-b403526a21ef .tl div:not(:last-child)::after{content: \"\";\n  position: absolute;\n  top: 16px;\n  left: calc(50% + 17px);\n  right: calc(-50% + 17px);\n  height: 3px;\n  background: var(--line);}\n.wb-site .wbi-b403526a21ef .tl b{font-weight: 700;}\n@container wb-site (max-width: 520px){.wb-site .wbi-b403526a21ef .tl{font-size: 11px;}\n.wb-site .wbi-b403526a21ef .tl b{display: none;}}\n.wb-site .wbi-b403526a21ef{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}\n.wb-site .wbi-b403526a21ef [data-wb-track-result][hidden]{display:none!important}\n.wb-site .wbi-b403526a21ef .trackstatus:empty{display:none}\n.wb-site .wbi-b403526a21ef .trackstatus{margin:12px 0 0;font-weight:700;color:#b45309}\n.wb-site .wbi-b403526a21ef .trackcard{margin-top:24px}\n.wb-site .wbi-b403526a21ef .trackhead h3{margin:0}\n.wb-site .wbi-b403526a21ef .trackhead{margin-bottom:16px}\n.wb-site .wbi-b403526a21ef .trackcard .tl{margin-bottom:18px}\n.wb-site .wbi-b403526a21ef .tl div.is-done i{background:var(--teal);border-color:var(--teal);color:#fff}\n.wb-site .wbi-b403526a21ef .tl div.is-current i{background:var(--sun);border-color:var(--sun);color:#111}\n@container wb-site (max-width:520px){.wb-site .wbi-b403526a21ef .tl .is-current b{display:block}}",
     "scope": "wbi-b403526a21ef",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Admissions"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admission Procedure"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Admission Eligibility"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Fee Structure"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Online Application"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Admission Enquiry"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Book a Campus Visit"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Track Application"
      },
      {
       "id": "t8",
       "label": "Label",
       "value": "Application reference"
      },
      {
       "id": "t9",
       "label": "Label",
       "value": "Registered mobile"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Track application"
      },
      {
       "id": "t11",
       "label": "Subheading",
       "value": "Aarav Menon"
      },
      {
       "id": "t12",
       "label": "Small text",
       "value": "· sent"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "ENQ-12"
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "12 January 2027"
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "1"
      },
      {
       "id": "t16",
       "label": "Bold text",
       "value": "Received"
      },
      {
       "id": "t17",
       "label": "Text",
       "value": "2"
      },
      {
       "id": "t18",
       "label": "Bold text",
       "value": "Under review"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "3"
      },
      {
       "id": "t20",
       "label": "Bold text",
       "value": "Review complete"
      },
      {
       "id": "t21",
       "label": "Paragraph",
       "value": "We have received it. The admission office will start checking it soon."
      },
      {
       "id": "t22",
       "label": "Paragraph",
       "value": "The admission office is checking the details and documents, and will contact you if anything is missing."
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "The admission office has finished its review. Please check your phone and email, or contact us for the result."
      },
      {
       "id": "t24",
       "label": "Link",
       "value": "Contact the admission office"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "prospectus": [
   {
    "id": "15bd3836-c50b-43f1-ae80-6cf05501d01e",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "School Prospectus",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/admission-procedure\" data-wb-text-id=\"t1\">Admissions</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">School Prospectus</h1>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352f22548{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352f22548 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352f22548{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352f22548 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352f22548 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352f22548 a{color: var(--teal);}\n.wb-site .wbi-b40352f22548 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352f22548 *, .wb-site .wbi-b40352f22548 *::before, .wb-site .wbi-b40352f22548 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352f22548 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352f22548{background: #fff}}\n.wb-site .wbi-b40352f22548 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352f22548 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352f22548 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352f22548 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352f22548 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352f22548{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352f22548",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admissions"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "School Prospectus"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "08d01f31-7129-4967-a173-3dc1a9282b0d",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Prospectus 2027–28",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Admissions</h4>\n            <a href=\"/admission-procedure\" class=\"\" data-wb-text-id=\"t1\">Admission Procedure</a>\n            <a href=\"/admission-eligibility\" class=\"\" data-wb-text-id=\"t2\">Admission Eligibility</a>\n            <a href=\"/fee-structure\" class=\"\" data-wb-text-id=\"t3\">Fee Structure</a>\n            <a href=\"/apply-online\" class=\"\" data-wb-text-id=\"t4\">Online Application</a>\n            <a href=\"/admission-enquiry\" class=\"\" data-wb-text-id=\"t5\">Admission Enquiry</a>\n            <a href=\"/book-campus-visit\" class=\"\" data-wb-text-id=\"t6\">Book a Campus Visit</a>\n            <a href=\"/track-application\" class=\"\" data-wb-text-id=\"t7\">Track Application</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"split\" style=\"align-items: start\">\n            <div class=\"imgbox\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/campus.svg\" alt=\"\" data-wb-media-key=\"m0\">\n            </div>\n            <div>\n              <h2 data-wb-text-id=\"t8\">Prospectus 2027–28</h2>\n              <p data-wb-text-id=\"t9\">Our prospectus covers academics, facilities, fee structure, transport and the admission procedure.</p>\n              <a class=\"btn sun\" href=\"/contact\" data-wb-school-prospectus=\"\" data-wb-text-id=\"t10\">Request the prospectus</a>\n              <p class=\"muted\" style=\"margin-top: 14px\" data-wb-text-id=\"t11\">\n                Prefer a printed copy?\n                <a href=\"/book-campus-visit\" data-wb-text-id=\"t12\">Book a campus visit</a>\n                and collect it from the admission office.\n              </p>\n            </div>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b4035297c2be{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035297c2be *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035297c2be{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035297c2be h2, .wb-site .wbi-b4035297c2be h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b4035297c2be h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b4035297c2be p{margin: 0 0 1em;}\n.wb-site .wbi-b4035297c2be a{color: var(--teal);}\n.wb-site .wbi-b4035297c2be img{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b4035297c2be :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035297c2be *, .wb-site .wbi-b4035297c2be *::before, .wb-site .wbi-b4035297c2be *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035297c2be .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b4035297c2be .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b4035297c2be .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b4035297c2be .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b4035297c2be .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b4035297c2be .muted{color: var(--muted);}\n.wb-site .wbi-b4035297c2be .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b4035297c2be img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b4035297c2be .btn{display: none !important;}\n.wb-site .wbi-b4035297c2be{background: #fff}}\n.wb-site .wbi-b4035297c2be .split{display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: clamp(28px, 5cqw, 64px);\n  align-items: center;}\n@container wb-site (max-width: 860px){.wb-site .wbi-b4035297c2be .split{grid-template-columns: 1fr;}}\n.wb-site .wbi-b4035297c2be .imgbox{border-radius: 24px;\n  overflow: hidden;\n  position: relative;}\n.wb-site .wbi-b4035297c2be .imgbox .art{width: 100%;\n  aspect-ratio: 3/2;\n  height: auto;}\n.wb-site .wbi-b4035297c2be .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b4035297c2be .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b4035297c2be .side{order: 2;}}\n.wb-site .wbi-b4035297c2be .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b4035297c2be .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b4035297c2be .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b4035297c2be .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b4035297c2be .prose{max-width: 860px;}\n.wb-site .wbi-b4035297c2be .prose h2{font-size: 28px;\n  margin-top: 8px;}\n.wb-site .wbi-b4035297c2be{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035297c2be",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Admissions"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admission Procedure"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Admission Eligibility"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Fee Structure"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Online Application"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Admission Enquiry"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Book a Campus Visit"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Track Application"
      },
      {
       "id": "t8",
       "label": "Heading",
       "value": "Prospectus 2027–28"
      },
      {
       "id": "t9",
       "label": "Paragraph",
       "value": "Our prospectus covers academics, facilities, fee structure, transport and the admission procedure."
      },
      {
       "id": "t10",
       "label": "Link",
       "value": "Request the prospectus"
      },
      {
       "id": "t11",
       "label": "Paragraph",
       "value": "Prefer a printed copy? and collect it from the admission office."
      },
      {
       "id": "t12",
       "label": "Link",
       "value": "Book a campus visit"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/campus.svg"
      }
     ]
    }
   }
  ],
  "infrastructure": [
   {
    "id": "f6e5f81c-6085-4097-8b25-8e8317a36d0e",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Infrastructure and Facilities",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a></div>\n          <h1 data-wb-text-id=\"t1\">Infrastructure and Facilities</h1>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b4035228ce4d{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035228ce4d *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035228ce4d{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035228ce4d h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b4035228ce4d h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b4035228ce4d a{color: var(--teal);}\n.wb-site .wbi-b4035228ce4d :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035228ce4d *, .wb-site .wbi-b4035228ce4d *::before, .wb-site .wbi-b4035228ce4d *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035228ce4d .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b4035228ce4d{background: #fff}}\n.wb-site .wbi-b4035228ce4d .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b4035228ce4d .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b4035228ce4d .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b4035228ce4d .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b4035228ce4d .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b4035228ce4d{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035228ce4d",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Infrastructure and Facilities"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "0737c2b0-4d21-4058-8138-70f8796c51e5",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Smart classrooms",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Infrastructure</h4>\n            <a href=\"/infrastructure\" class=\"on\" data-wb-text-id=\"t1\">Infrastructure &amp; Facilities</a>\n            <a href=\"/transport\" class=\"\" data-wb-text-id=\"t2\">School Transportation</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"grid g2\">\n            <div class=\"card\" style=\"padding: 0; overflow: hidden\">\n              <div style=\"aspect-ratio: 16/9\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/classroom.svg\" alt=\"Smart classrooms\" data-wb-media-key=\"m0\">\n              </div>\n              <div style=\"padding: 18px\">\n                <h3 data-wb-text-id=\"t3\">Smart classrooms</h3>\n                <p class=\"muted\" style=\"margin: 0\" data-wb-text-id=\"t4\">Interactive panels in all 64 classrooms.</p>\n              </div>\n            </div>\n            <div class=\"card\" style=\"padding: 0; overflow: hidden\">\n              <div style=\"aspect-ratio: 16/9\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/lab.svg\" alt=\"Science laboratories\" data-wb-media-key=\"m1\">\n              </div>\n              <div style=\"padding: 18px\">\n                <h3 data-wb-text-id=\"t5\">Science laboratories</h3>\n                <p class=\"muted\" style=\"margin: 0\" data-wb-text-id=\"t6\">Physics, chemistry and biology labs.</p>\n              </div>\n            </div>\n            <div class=\"card\" style=\"padding: 0; overflow: hidden\">\n              <div style=\"aspect-ratio: 16/9\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/computer.svg\" alt=\"Computer laboratories\" data-wb-media-key=\"m2\">\n              </div>\n              <div style=\"padding: 18px\">\n                <h3 data-wb-text-id=\"t7\">Computer laboratories</h3>\n                <p class=\"muted\" style=\"margin: 0\" data-wb-text-id=\"t8\">Two labs · 80 systems · robotics kits.</p>\n              </div>\n            </div>\n            <div class=\"card\" style=\"padding: 0; overflow: hidden\">\n              <div style=\"aspect-ratio: 16/9\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/library.svg\" alt=\"Library\" data-wb-media-key=\"m3\">\n              </div>\n              <div style=\"padding: 18px\">\n                <h3 data-wb-text-id=\"t9\">Library</h3>\n                <p class=\"muted\" style=\"margin: 0\" data-wb-text-id=\"t10\">14,000+ books and digital resources.</p>\n              </div>\n            </div>\n            <div class=\"card\" style=\"padding: 0; overflow: hidden\">\n              <div style=\"aspect-ratio: 16/9\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/sports.svg\" alt=\"Sports facilities\" data-wb-media-key=\"m4\">\n              </div>\n              <div style=\"padding: 18px\">\n                <h3 data-wb-text-id=\"t11\">Sports facilities</h3>\n                <p class=\"muted\" style=\"margin: 0\" data-wb-text-id=\"t12\">Football turf, courts, pool, indoor games.</p>\n              </div>\n            </div>\n            <div class=\"card\" style=\"padding: 0; overflow: hidden\">\n              <div style=\"aspect-ratio: 16/9\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/auditorium.svg\" alt=\"Auditorium\" data-wb-media-key=\"m5\">\n              </div>\n              <div style=\"padding: 18px\">\n                <h3 data-wb-text-id=\"t13\">Auditorium</h3>\n                <p class=\"muted\" style=\"margin: 0\" data-wb-text-id=\"t14\">600-seat air-conditioned auditorium.</p>\n              </div>\n            </div>\n            <div class=\"card\" style=\"padding: 0; overflow: hidden\">\n              <div style=\"aspect-ratio: 16/9\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/bus.svg\" alt=\"School transportation\" data-wb-media-key=\"m6\">\n              </div>\n              <div style=\"padding: 18px\">\n                <h3 data-wb-text-id=\"t15\">School transportation</h3>\n                <p class=\"muted\" style=\"margin: 0\" data-wb-text-id=\"t16\">GPS-enabled buses on 14 routes.</p>\n              </div>\n            </div>\n            <div class=\"card\" style=\"padding: 0; overflow: hidden\">\n              <div style=\"aspect-ratio: 16/9\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/arts.svg\" alt=\"Arts &amp; music\" data-wb-media-key=\"m7\">\n              </div>\n              <div style=\"padding: 18px\">\n                <h3 data-wb-text-id=\"t17\">Arts &amp; music</h3>\n                <p class=\"muted\" style=\"margin: 0\" data-wb-text-id=\"t18\">Studios for art, dance and music.</p>\n              </div>\n            </div>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352c34b70{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352c34b70 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352c34b70{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352c34b70 h3, .wb-site .wbi-b40352c34b70 h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352c34b70 h3{font-size: 20px;}\n.wb-site .wbi-b40352c34b70 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352c34b70 a{color: var(--teal);}\n.wb-site .wbi-b40352c34b70 img{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352c34b70 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352c34b70 *, .wb-site .wbi-b40352c34b70 *::before, .wb-site .wbi-b40352c34b70 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352c34b70 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352c34b70 .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b40352c34b70 .g2{grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));}\n.wb-site .wbi-b40352c34b70 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b40352c34b70 .muted{color: var(--muted);}\n.wb-site .wbi-b40352c34b70 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b40352c34b70 img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b40352c34b70{background: #fff}}\n.wb-site .wbi-b40352c34b70 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352c34b70 .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b40352c34b70 .side{order: 2;}}\n.wb-site .wbi-b40352c34b70 .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b40352c34b70 .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b40352c34b70 .side a.on, .wb-site .wbi-b40352c34b70 .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b40352c34b70 .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b40352c34b70 .prose{max-width: 860px;}\n.wb-site .wbi-b40352c34b70 .prose h3{margin-top: 28px;}\n.wb-site .wbi-b40352c34b70{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352c34b70",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Infrastructure"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Infrastructure & Facilities"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "School Transportation"
      },
      {
       "id": "t3",
       "label": "Subheading",
       "value": "Smart classrooms"
      },
      {
       "id": "t4",
       "label": "Paragraph",
       "value": "Interactive panels in all 64 classrooms."
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Science laboratories"
      },
      {
       "id": "t6",
       "label": "Paragraph",
       "value": "Physics, chemistry and biology labs."
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Computer laboratories"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Two labs · 80 systems · robotics kits."
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Library"
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "14,000+ books and digital resources."
      },
      {
       "id": "t11",
       "label": "Subheading",
       "value": "Sports facilities"
      },
      {
       "id": "t12",
       "label": "Paragraph",
       "value": "Football turf, courts, pool, indoor games."
      },
      {
       "id": "t13",
       "label": "Subheading",
       "value": "Auditorium"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "600-seat air-conditioned auditorium."
      },
      {
       "id": "t15",
       "label": "Subheading",
       "value": "School transportation"
      },
      {
       "id": "t16",
       "label": "Paragraph",
       "value": "GPS-enabled buses on 14 routes."
      },
      {
       "id": "t17",
       "label": "Subheading",
       "value": "Arts & music"
      },
      {
       "id": "t18",
       "label": "Paragraph",
       "value": "Studios for art, dance and music."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/classroom.svg",
       "alt": "Smart classrooms"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/lab.svg",
       "alt": "Science laboratories"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/computer.svg",
       "alt": "Computer laboratories"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/library.svg",
       "alt": "Library"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/sports.svg",
       "alt": "Sports facilities"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/auditorium.svg",
       "alt": "Auditorium"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/bus.svg",
       "alt": "School transportation"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/arts.svg",
       "alt": "Arts & music"
      }
     ]
    }
   }
  ],
  "transport": [
   {
    "id": "f0f0dfaa-0ee8-4f96-b4d2-3cf1a8206831",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "School Transportation",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/infrastructure\" data-wb-text-id=\"t1\">Infrastructure</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">School Transportation</h1>\n          <p data-wb-text-id=\"t3\">Safe, GPS-tracked buses covering Kochi (sample routes).</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b4035219e018{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035219e018 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035219e018{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035219e018 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b4035219e018 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b4035219e018 p{margin: 0 0 1em;}\n.wb-site .wbi-b4035219e018 a{color: var(--teal);}\n.wb-site .wbi-b4035219e018 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035219e018 *, .wb-site .wbi-b4035219e018 *::before, .wb-site .wbi-b4035219e018 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035219e018 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b4035219e018{background: #fff}}\n.wb-site .wbi-b4035219e018 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b4035219e018 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b4035219e018 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b4035219e018 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b4035219e018 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b4035219e018 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b4035219e018{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035219e018",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Infrastructure"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "School Transportation"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Safe, GPS-tracked buses covering Kochi (sample routes)."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "aea2e8fc-7182-435f-acca-6e9e254e9e92",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Transport block 2",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Infrastructure</h4>\n            <a href=\"/infrastructure\" class=\"\" data-wb-text-id=\"t1\">Infrastructure &amp; Facilities</a>\n            <a href=\"/transport\" class=\"on\" data-wb-text-id=\"t2\">School Transportation</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"imgbox\" style=\"margin-bottom: 24px\">\n            <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/bus.svg\" alt=\"\" data-wb-media-key=\"m0\">\n          </div>\n          <p data-wb-text-id=\"t3\">\n            Our fleet of 22 buses runs on 14 routes. Every bus has a trained driver, a lady attendant, GPS tracking,\n            CCTV and a speed governor, in line with Motor Vehicles Department guidelines.\n          </p>\n          <div class=\"scroll\">\n            <table class=\"stack\">\n              <thead>\n                <tr>\n                  <th data-wb-text-id=\"t4\">Route</th>\n                  <th data-wb-text-id=\"t5\">Key stops</th>\n                  <th data-wb-text-id=\"t6\">Pick-up from</th>\n                  <th data-wb-text-id=\"t7\">Term fee</th>\n                </tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td data-l=\"Route\"><b data-wb-text-id=\"t8\">Route 1 – Aluva</b></td>\n                  <td data-l=\"Key stops\" data-wb-text-id=\"t9\">Aluva, Kalamassery, HMT</td>\n                  <td data-l=\"Pick-up from\" data-wb-text-id=\"t10\">7:05 am</td>\n                  <td data-l=\"Term fee\" data-wb-text-id=\"t11\">₹9,500</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Route\"><b data-wb-text-id=\"t12\">Route 3 – Edappally</b></td>\n                  <td data-l=\"Key stops\" data-wb-text-id=\"t13\">Edappally, Palarivattom</td>\n                  <td data-l=\"Pick-up from\" data-wb-text-id=\"t14\">7:20 am</td>\n                  <td data-l=\"Term fee\" data-wb-text-id=\"t15\">₹8,200</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Route\"><b data-wb-text-id=\"t16\">Route 5 – Vyttila</b></td>\n                  <td data-l=\"Key stops\" data-wb-text-id=\"t17\">Vyttila, Kadavanthra</td>\n                  <td data-l=\"Pick-up from\" data-wb-text-id=\"t18\">7:15 am</td>\n                  <td data-l=\"Term fee\" data-wb-text-id=\"t19\">₹8,200</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Route\"><b data-wb-text-id=\"t20\">Route 7 – Tripunithura</b></td>\n                  <td data-l=\"Key stops\" data-wb-text-id=\"t21\">Tripunithura, Eroor</td>\n                  <td data-l=\"Pick-up from\" data-wb-text-id=\"t22\">7:00 am</td>\n                  <td data-l=\"Term fee\" data-wb-text-id=\"t23\">₹9,500</td>\n                </tr>\n                <tr>\n                  <td data-l=\"Route\"><b data-wb-text-id=\"t24\">Route 9 – Kakkanad</b></td>\n                  <td data-l=\"Key stops\" data-wb-text-id=\"t25\">Infopark, Vazhakkala</td>\n                  <td data-l=\"Pick-up from\" data-wb-text-id=\"t26\">7:35 am</td>\n                  <td data-l=\"Term fee\" data-wb-text-id=\"t27\">₹6,500</td>\n                </tr>\n              </tbody>\n            </table>\n          </div>\n          <p class=\"sample\" style=\"margin-top: 12px\" data-wb-text-id=\"t28\">Sample routes and fees</p>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b4035218c4ab{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035218c4ab *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035218c4ab{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035218c4ab h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b4035218c4ab p{margin: 0 0 1em;}\n.wb-site .wbi-b4035218c4ab a{color: var(--teal);}\n.wb-site .wbi-b4035218c4ab img{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b4035218c4ab :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n.wb-site .wbi-b4035218c4ab .scroll{overflow-x: auto;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035218c4ab *, .wb-site .wbi-b4035218c4ab *::before, .wb-site .wbi-b4035218c4ab *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035218c4ab .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b4035218c4ab .sample{display: inline-block;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--muted);\n  background: var(--bg2);\n  border: 1px dashed var(--line);\n  border-radius: 6px;\n  padding: 2px 8px;}\n.wb-site .wbi-b4035218c4ab .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b4035218c4ab .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b4035218c4ab table{width: 100%;\n  border-collapse: collapse;\n  font-size: 14px;}\n.wb-site .wbi-b4035218c4ab th{text-align: left;\n  font-size: 12px;\n  color: var(--muted);\n  font-weight: 800;\n  padding: 10px;\n  border-bottom: 2px solid var(--line);\n  white-space: nowrap;}\n.wb-site .wbi-b4035218c4ab td{padding: 10px;\n  border-bottom: 1px solid var(--line);\n  vertical-align: middle;}\n@container wb-site (max-width: 600px){.wb-site .wbi-b4035218c4ab table{font-size: 13px;}\n.wb-site .wbi-b4035218c4ab .stack thead{display: none;}\n.wb-site .wbi-b4035218c4ab .stack tr{display: grid;\n    padding-block: 10px;\n    border-bottom: 1px solid var(--line);}\n.wb-site .wbi-b4035218c4ab .stack td{display: flow-root;\n    border: 0;\n    padding: 3px 0;\n    padding-inline-start: 8em;\n    text-align: start;}\n.wb-site .wbi-b4035218c4ab .stack td::before{content: attr(data-l);\n    float: inline-start;\n    width: 7.5em;\n    margin-inline-start: -8em;\n    white-space: normal;\n    color: var(--muted);\n    font-size: 12px;\n    font-weight: 700;}}\n.wb-site .wbi-b4035218c4ab img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b4035218c4ab{background: #fff}}\n@container wb-site (max-width: 600px){.wb-site .wbi-b4035218c4ab .stack td{text-align: start !important;}}\n.wb-site .wbi-b4035218c4ab .imgbox{border-radius: 24px;\n  overflow: hidden;\n  position: relative;}\n.wb-site .wbi-b4035218c4ab .imgbox .art{width: 100%;\n  aspect-ratio: 3/2;\n  height: auto;}\n.wb-site .wbi-b4035218c4ab .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b4035218c4ab .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b4035218c4ab .side{order: 2;}}\n.wb-site .wbi-b4035218c4ab .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b4035218c4ab .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b4035218c4ab .side a.on, .wb-site .wbi-b4035218c4ab .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b4035218c4ab .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b4035218c4ab .prose{max-width: 860px;}\n.wb-site .wbi-b4035218c4ab{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035218c4ab",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Infrastructure"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Infrastructure & Facilities"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "School Transportation"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Our fleet of 22 buses runs on 14 routes. Every bus has a trained driver, a lady attendant, GPS tracking, CCTV and a speed governor, in line with Motor Vehicles Department guidelines."
      },
      {
       "id": "t4",
       "label": "Table heading",
       "value": "Route"
      },
      {
       "id": "t5",
       "label": "Table heading",
       "value": "Key stops"
      },
      {
       "id": "t6",
       "label": "Table heading",
       "value": "Pick-up from"
      },
      {
       "id": "t7",
       "label": "Table heading",
       "value": "Term fee"
      },
      {
       "id": "t8",
       "label": "Bold text",
       "value": "Route 1 – Aluva"
      },
      {
       "id": "t9",
       "label": "Table cell",
       "value": "Aluva, Kalamassery, HMT"
      },
      {
       "id": "t10",
       "label": "Table cell",
       "value": "7:05 am"
      },
      {
       "id": "t11",
       "label": "Table cell",
       "value": "₹9,500"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "Route 3 – Edappally"
      },
      {
       "id": "t13",
       "label": "Table cell",
       "value": "Edappally, Palarivattom"
      },
      {
       "id": "t14",
       "label": "Table cell",
       "value": "7:20 am"
      },
      {
       "id": "t15",
       "label": "Table cell",
       "value": "₹8,200"
      },
      {
       "id": "t16",
       "label": "Bold text",
       "value": "Route 5 – Vyttila"
      },
      {
       "id": "t17",
       "label": "Table cell",
       "value": "Vyttila, Kadavanthra"
      },
      {
       "id": "t18",
       "label": "Table cell",
       "value": "7:15 am"
      },
      {
       "id": "t19",
       "label": "Table cell",
       "value": "₹8,200"
      },
      {
       "id": "t20",
       "label": "Bold text",
       "value": "Route 7 – Tripunithura"
      },
      {
       "id": "t21",
       "label": "Table cell",
       "value": "Tripunithura, Eroor"
      },
      {
       "id": "t22",
       "label": "Table cell",
       "value": "7:00 am"
      },
      {
       "id": "t23",
       "label": "Table cell",
       "value": "₹9,500"
      },
      {
       "id": "t24",
       "label": "Bold text",
       "value": "Route 9 – Kakkanad"
      },
      {
       "id": "t25",
       "label": "Table cell",
       "value": "Infopark, Vazhakkala"
      },
      {
       "id": "t26",
       "label": "Table cell",
       "value": "7:35 am"
      },
      {
       "id": "t27",
       "label": "Table cell",
       "value": "₹6,500"
      },
      {
       "id": "t28",
       "label": "Paragraph",
       "value": "Sample routes and fees"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/bus.svg"
      }
     ]
    }
   }
  ],
  "sports-activities": [
   {
    "id": "de47c368-bf6f-47ea-9795-61b8d30e6962",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Sports and Activities",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a></div>\n          <h1 data-wb-text-id=\"t1\">Sports and Activities</h1>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352ed061d{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352ed061d *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352ed061d{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352ed061d h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352ed061d h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352ed061d a{color: var(--teal);}\n.wb-site .wbi-b40352ed061d :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352ed061d *, .wb-site .wbi-b40352ed061d *::before, .wb-site .wbi-b40352ed061d *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352ed061d .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352ed061d{background: #fff}}\n.wb-site .wbi-b40352ed061d .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352ed061d .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352ed061d .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352ed061d .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352ed061d .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352ed061d{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352ed061d",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Sports and Activities"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "4b68231a-330d-4654-9d84-286130036703",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Clubs and houses",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Student Life</h4>\n            <a href=\"/sports-activities\" class=\"on\" data-wb-text-id=\"t1\">Sports &amp; Activities</a>\n            <a href=\"/achievements\" class=\"\" data-wb-text-id=\"t2\">Achievements</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"grid g3\">\n            <div class=\"card\" style=\"padding: 0; overflow: hidden\">\n              <div style=\"aspect-ratio: 16/10\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/sports.svg\" alt=\"\" data-wb-media-key=\"m0\">\n              </div>\n              <div style=\"padding: 14px 16px\"><b data-wb-text-id=\"t3\">Football</b></div>\n            </div>\n            <div class=\"card\" style=\"padding: 0; overflow: hidden\">\n              <div style=\"aspect-ratio: 16/10\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/sports.svg\" alt=\"\" data-wb-media-key=\"m1\">\n              </div>\n              <div style=\"padding: 14px 16px\"><b data-wb-text-id=\"t4\">Athletics</b></div>\n            </div>\n            <div class=\"card\" style=\"padding: 0; overflow: hidden\">\n              <div style=\"aspect-ratio: 16/10\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/arts.svg\" alt=\"\" data-wb-media-key=\"m2\">\n              </div>\n              <div style=\"padding: 14px 16px\"><b data-wb-text-id=\"t5\">Classical dance</b></div>\n            </div>\n            <div class=\"card\" style=\"padding: 0; overflow: hidden\">\n              <div style=\"aspect-ratio: 16/10\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/music.svg\" alt=\"\" data-wb-media-key=\"m3\">\n              </div>\n              <div style=\"padding: 14px 16px\"><b data-wb-text-id=\"t6\">Music &amp; band</b></div>\n            </div>\n            <div class=\"card\" style=\"padding: 0; overflow: hidden\">\n              <div style=\"aspect-ratio: 16/10\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/computer.svg\" alt=\"\" data-wb-media-key=\"m4\">\n              </div>\n              <div style=\"padding: 14px 16px\"><b data-wb-text-id=\"t7\">Robotics club</b></div>\n            </div>\n            <div class=\"card\" style=\"padding: 0; overflow: hidden\">\n              <div style=\"aspect-ratio: 16/10\">\n                <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/trip.svg\" alt=\"\" data-wb-media-key=\"m5\">\n              </div>\n              <div style=\"padding: 14px 16px\"><b data-wb-text-id=\"t8\">Eco club</b></div>\n            </div>\n          </div>\n          <h3 data-wb-text-id=\"t9\">Clubs and houses</h3>\n          <p data-wb-text-id=\"t10\">\n            Students belong to one of four houses – Periyar, Bharathapuzha, Pampa and Chaliyar – and take part in\n            inter-house sports, debates, quizzes and cultural events through the year.\n          </p>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352404b7b{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352404b7b *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352404b7b{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352404b7b h3, .wb-site .wbi-b40352404b7b h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352404b7b h3{font-size: 20px;}\n.wb-site .wbi-b40352404b7b p{margin: 0 0 1em;}\n.wb-site .wbi-b40352404b7b a{color: var(--teal);}\n.wb-site .wbi-b40352404b7b img{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352404b7b :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352404b7b *, .wb-site .wbi-b40352404b7b *::before, .wb-site .wbi-b40352404b7b *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352404b7b .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352404b7b .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b40352404b7b .g3{grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));}\n.wb-site .wbi-b40352404b7b .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b40352404b7b .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b40352404b7b img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b40352404b7b{background: #fff}}\n.wb-site .wbi-b40352404b7b .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352404b7b .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b40352404b7b .side{order: 2;}}\n.wb-site .wbi-b40352404b7b .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b40352404b7b .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b40352404b7b .side a.on, .wb-site .wbi-b40352404b7b .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b40352404b7b .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b40352404b7b .prose{max-width: 860px;}\n.wb-site .wbi-b40352404b7b .prose h3{margin-top: 28px;}\n.wb-site .wbi-b40352404b7b{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352404b7b",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Student Life"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Sports & Activities"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Achievements"
      },
      {
       "id": "t3",
       "label": "Bold text",
       "value": "Football"
      },
      {
       "id": "t4",
       "label": "Bold text",
       "value": "Athletics"
      },
      {
       "id": "t5",
       "label": "Bold text",
       "value": "Classical dance"
      },
      {
       "id": "t6",
       "label": "Bold text",
       "value": "Music & band"
      },
      {
       "id": "t7",
       "label": "Bold text",
       "value": "Robotics club"
      },
      {
       "id": "t8",
       "label": "Bold text",
       "value": "Eco club"
      },
      {
       "id": "t9",
       "label": "Subheading",
       "value": "Clubs and houses"
      },
      {
       "id": "t10",
       "label": "Paragraph",
       "value": "Students belong to one of four houses – Periyar, Bharathapuzha, Pampa and Chaliyar – and take part in inter-house sports, debates, quizzes and cultural events through the year."
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/sports.svg"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/sports.svg"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/arts.svg"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/music.svg"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/computer.svg"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/trip.svg"
      }
     ]
    }
   }
  ],
  "achievements": [
   {
    "id": "e6e2e5eb-da74-4f31-b6aa-58223ef37d71",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Student Achievements",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/sports-activities\" data-wb-text-id=\"t1\">Student Life</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Student Achievements</h1>\n          <p data-wb-text-id=\"t3\">A few of the results our students are proud of.</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b403521e90c0{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403521e90c0 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403521e90c0{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403521e90c0 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403521e90c0 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b403521e90c0 p{margin: 0 0 1em;}\n.wb-site .wbi-b403521e90c0 a{color: var(--teal);}\n.wb-site .wbi-b403521e90c0 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403521e90c0 *, .wb-site .wbi-b403521e90c0 *::before, .wb-site .wbi-b403521e90c0 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403521e90c0 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b403521e90c0{background: #fff}}\n.wb-site .wbi-b403521e90c0 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b403521e90c0 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b403521e90c0 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b403521e90c0 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b403521e90c0 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b403521e90c0 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b403521e90c0{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b403521e90c0",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Student Life"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Student Achievements"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "A few of the results our students are proud of."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "c50b2079-e885-4cf4-998a-34cfa23558e3",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Academic",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Student Life</h4>\n            <a href=\"/sports-activities\" class=\"\" data-wb-text-id=\"t1\">Sports &amp; Activities</a>\n            <a href=\"/achievements\" class=\"on\" data-wb-text-id=\"t2\">Achievements</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\">\n          <div class=\"ach\">\n            <div style=\"background: #12305a\">\n              <svg class=\"ico\" width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M8 4h8v5a4 4 0 01-8 0z\"></path>\n                <path d=\"M8 6H4a3 3 0 003 4M16 6h4a3 3 0 01-3 4M12 13v4M8 21h8M9 17h6\"></path>\n              </svg>\n              <b data-wb-text-id=\"t3\">98.6%</b>\n              <h3 data-wb-text-id=\"t4\">Academic</h3>\n              <p data-wb-text-id=\"t5\">Class XII pass percentage with 42 distinctions.</p>\n            </div>\n            <div style=\"background: #0f8b8d\">\n              <svg class=\"ico\" width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <circle cx=\"12\" cy=\"12\" r=\"9\"></circle>\n                <path d=\"M12 7l4 3-1.5 5h-5L8 10z\"></path>\n              </svg>\n              <b data-wb-text-id=\"t6\">24</b>\n              <h3 data-wb-text-id=\"t7\">Sports</h3>\n              <p data-wb-text-id=\"t8\">District &amp; state medals in athletics and football.</p>\n            </div>\n            <div style=\"background: #ef6f5e\">\n              <svg class=\"ico\" width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M9 18V5l11-2v13\"></path>\n                <circle cx=\"6\" cy=\"18\" r=\"3\"></circle>\n                <circle cx=\"17\" cy=\"16\" r=\"3\"></circle>\n              </svg>\n              <b data-wb-text-id=\"t9\">17</b>\n              <h3 data-wb-text-id=\"t10\">Cultural</h3>\n              <p data-wb-text-id=\"t11\">Prizes at the CBSE Kerala Sahodaya Kalotsavam.</p>\n            </div>\n            <div style=\"background: #c98a12\">\n              <svg class=\"ico\" width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                <path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"></path>\n              </svg>\n              <b data-wb-text-id=\"t12\">11</b>\n              <h3 data-wb-text-id=\"t13\">Competitions</h3>\n              <p data-wb-text-id=\"t14\">Olympiad, quiz and robotics national finalists.</p>\n            </div>\n          </div>\n          <h3 data-wb-text-id=\"t15\">Recent highlights</h3>\n          <ul>\n            <li data-wb-text-id=\"t16\">Gold medal, CBSE South Zone athletics (U-17 relay)</li>\n            <li data-wb-text-id=\"t17\">National finalist, Robotics Olympiad 2026</li>\n            <li data-wb-text-id=\"t18\">First prize, Sahodaya Kalotsavam – Mohiniyattam</li>\n            <li data-wb-text-id=\"t19\">42 students with 95%+ in Class XII board exams</li>\n          </ul>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352217636{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352217636 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352217636{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352217636 h3, .wb-site .wbi-b40352217636 h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352217636 h3{font-size: 20px;}\n.wb-site .wbi-b40352217636 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352217636 a{color: var(--teal);}\n.wb-site .wbi-b40352217636 svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352217636 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352217636 *, .wb-site .wbi-b40352217636 *::before, .wb-site .wbi-b40352217636 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352217636 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352217636 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b40352217636 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n@media print{.wb-site .wbi-b40352217636{background: #fff}}\n.wb-site .wbi-b40352217636 .ach{display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 16px;}\n@container wb-site (max-width: 1000px){.wb-site .wbi-b40352217636 .ach{grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 520px){.wb-site .wbi-b40352217636 .ach{grid-template-columns: 1fr;}}\n.wb-site .wbi-b40352217636 .ach div{border-radius: 20px;\n  padding: 24px;\n  color: #fff;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352217636 .ach b{font-family: var(--hfont);\n  font-size: 40px;\n  display: block;\n  line-height: 1;}\n.wb-site .wbi-b40352217636 .ach h3{font-size: 17px;\n  margin: 10px 0 6px;}\n.wb-site .wbi-b40352217636 .ach p{font-size: 14px;\n  opacity: 0.9;\n  margin: 0;}\n.wb-site .wbi-b40352217636 .ach .ico{position: absolute;\n  right: 14px;\n  top: 14px;\n  opacity: 0.35;}\n.wb-site .wbi-b40352217636 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352217636 .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b40352217636 .side{order: 2;}}\n.wb-site .wbi-b40352217636 .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b40352217636 .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b40352217636 .side a.on, .wb-site .wbi-b40352217636 .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b40352217636 .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b40352217636 .prose{max-width: 860px;}\n.wb-site .wbi-b40352217636 .prose h3{margin-top: 28px;}\n.wb-site .wbi-b40352217636 .prose ul{padding-left: 20px;}\n.wb-site .wbi-b40352217636 .prose li{margin-bottom: 6px;}\n.wb-site .wbi-b40352217636{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352217636",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Student Life"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Sports & Activities"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Achievements"
      },
      {
       "id": "t3",
       "label": "Bold text",
       "value": "98.6%"
      },
      {
       "id": "t4",
       "label": "Subheading",
       "value": "Academic"
      },
      {
       "id": "t5",
       "label": "Paragraph",
       "value": "Class XII pass percentage with 42 distinctions."
      },
      {
       "id": "t6",
       "label": "Bold text",
       "value": "24"
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Sports"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "District & state medals in athletics and football."
      },
      {
       "id": "t9",
       "label": "Bold text",
       "value": "17"
      },
      {
       "id": "t10",
       "label": "Subheading",
       "value": "Cultural"
      },
      {
       "id": "t11",
       "label": "Paragraph",
       "value": "Prizes at the CBSE Kerala Sahodaya Kalotsavam."
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "11"
      },
      {
       "id": "t13",
       "label": "Subheading",
       "value": "Competitions"
      },
      {
       "id": "t14",
       "label": "Paragraph",
       "value": "Olympiad, quiz and robotics national finalists."
      },
      {
       "id": "t15",
       "label": "Subheading",
       "value": "Recent highlights"
      },
      {
       "id": "t16",
       "label": "List item",
       "value": "Gold medal, CBSE South Zone athletics (U-17 relay)"
      },
      {
       "id": "t17",
       "label": "List item",
       "value": "National finalist, Robotics Olympiad 2026"
      },
      {
       "id": "t18",
       "label": "List item",
       "value": "First prize, Sahodaya Kalotsavam – Mohiniyattam"
      },
      {
       "id": "t19",
       "label": "List item",
       "value": "42 students with 95%+ in Class XII board exams"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "news-events": [
   {
    "id": "2f8de994-5641-477d-9a63-0941546709c5",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "News and Events",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a></div>\n          <h1 data-wb-text-id=\"t1\">News and Events</h1>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b4035263815c{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b4035263815c *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b4035263815c{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b4035263815c h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b4035263815c h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b4035263815c a{color: var(--teal);}\n.wb-site .wbi-b4035263815c :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b4035263815c *, .wb-site .wbi-b4035263815c *::before, .wb-site .wbi-b4035263815c *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b4035263815c .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b4035263815c{background: #fff}}\n.wb-site .wbi-b4035263815c .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b4035263815c .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b4035263815c .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b4035263815c .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b4035263815c .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b4035263815c{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b4035263815c",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "News and Events"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "24140d7b-cb7a-4f4e-a007-c8552503d5f1",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Annual Science Exhibition \"Curiosity 2026\"",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"grid-template-columns: 1fr\">\n        <div class=\"prose fade\" style=\"max-width: none\">\n          <div class=\"grid g2\" data-wb-school-news=\"\">\n            <article class=\"news\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/lab.svg\" alt=\"Annual Science Exhibition &quot;Curiosity 2026&quot;\" data-wb-media-key=\"m0\">\n              <div class=\"bd\">\n                <div class=\"meta\">\n                  <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-item=\"category\" data-wb-text-id=\"t0\">Event</span>\n                  <span><svg class=\"ico\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                      <rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"></rect>\n                      <path d=\"M3 10h18M8 3v4M16 3v4\"></path>\n                    </svg> <span data-wb-school-item=\"date\" data-wb-text-id=\"t1\">5 Dec 2026</span></span>\n                </div>\n                <h3 data-wb-school-item=\"title\" data-wb-text-id=\"t2\">Annual Science Exhibition \"Curiosity 2026\"</h3>\n                <p data-wb-school-item=\"text\" data-wb-text-id=\"t3\">Students from Classes VI–XII presented 120+ working models on renewable energy, water conservation and\n                  robotics.</p>\n                <a class=\"more\" style=\"min-height: 44px\" href=\"/news-events\" data-wb-text-id=\"t4\">\n                  Read more\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </a>\n              </div>\n            </article>\n            <article class=\"news\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/sports.svg\" alt=\"Inter-School Football Champions\" data-wb-media-key=\"m1\">\n              <div class=\"bd\">\n                <div class=\"meta\">\n                  <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-item=\"category\" data-wb-text-id=\"t5\">Sports</span>\n                  <span><svg class=\"ico\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                      <rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"></rect>\n                      <path d=\"M3 10h18M8 3v4M16 3v4\"></path>\n                    </svg> <span data-wb-school-item=\"date\" data-wb-text-id=\"t6\">22 Nov 2026</span></span>\n                </div>\n                <h3 data-wb-school-item=\"title\" data-wb-text-id=\"t7\">Inter-School Football Champions</h3>\n                <p data-wb-school-item=\"text\" data-wb-text-id=\"t8\">Our Under-14 team won the district inter-school football tournament held at the Kaloor stadium\n                  grounds.</p>\n                <a class=\"more\" style=\"min-height: 44px\" href=\"/news-events\" data-wb-text-id=\"t9\">\n                  Read more\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </a>\n              </div>\n            </article>\n            <article class=\"news\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/campus.svg\" alt=\"Admissions for 2027–28 Now Open\" data-wb-media-key=\"m2\">\n              <div class=\"bd\">\n                <div class=\"meta\">\n                  <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-item=\"category\" data-wb-text-id=\"t10\">Admissions</span>\n                  <span><svg class=\"ico\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                      <rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"></rect>\n                      <path d=\"M3 10h18M8 3v4M16 3v4\"></path>\n                    </svg> <span data-wb-school-item=\"date\" data-wb-text-id=\"t11\">1 Nov 2026</span></span>\n                </div>\n                <h3 data-wb-school-item=\"title\" data-wb-text-id=\"t12\">Admissions for 2027–28 Now Open</h3>\n                <p data-wb-school-item=\"text\" data-wb-text-id=\"t13\">Online applications are open for Pre-KG to Class IX and Class XI. Book a campus visit to meet our\n                  teachers.</p>\n                <a class=\"more\" style=\"min-height: 44px\" href=\"/news-events\" data-wb-text-id=\"t14\">\n                  Read more\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </a>\n              </div>\n            </article>\n            <article class=\"news\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/arts.svg\" alt=\"Kerala Piravi Celebrations\" data-wb-media-key=\"m3\">\n              <div class=\"bd\">\n                <div class=\"meta\">\n                  <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-item=\"category\" data-wb-text-id=\"t15\">Culture</span>\n                  <span><svg class=\"ico\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                      <rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"></rect>\n                      <path d=\"M3 10h18M8 3v4M16 3v4\"></path>\n                    </svg> <span data-wb-school-item=\"date\" data-wb-text-id=\"t16\">1 Nov 2026</span></span>\n                </div>\n                <h3 data-wb-school-item=\"title\" data-wb-text-id=\"t17\">Kerala Piravi Celebrations</h3>\n                <p data-wb-school-item=\"text\" data-wb-text-id=\"t18\">Students celebrated Kerala Piravi with Thiruvathira, Oppana and a Malayalam literary quiz.</p>\n                <a class=\"more\" style=\"min-height: 44px\" href=\"/news-events\" data-wb-text-id=\"t19\">\n                  Read more\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </a>\n              </div>\n            </article>\n            <article class=\"news\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/auditorium.svg\" alt=\"Parent Workshop: Screen Time &amp; Wellbeing\" data-wb-media-key=\"m4\">\n              <div class=\"bd\">\n                <div class=\"meta\">\n                  <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-item=\"category\" data-wb-text-id=\"t20\">Upcoming</span>\n                  <span><svg class=\"ico\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                      <rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"></rect>\n                      <path d=\"M3 10h18M8 3v4M16 3v4\"></path>\n                    </svg> <span data-wb-school-item=\"date\" data-wb-text-id=\"t21\">10 Jan 2027</span></span>\n                </div>\n                <h3 data-wb-school-item=\"title\" data-wb-text-id=\"t22\">Parent Workshop: Screen Time &amp; Wellbeing</h3>\n                <p data-wb-school-item=\"text\" data-wb-text-id=\"t23\">A workshop for parents of primary students led by our school counsellor.</p>\n                <a class=\"more\" style=\"min-height: 44px\" href=\"/news-events\" data-wb-text-id=\"t24\">\n                  Read more\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </a>\n              </div>\n            </article>\n            <article class=\"news\">\n              <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/arts.svg\" alt=\"Annual Day 2027 – &quot;Rhythms of India&quot;\" data-wb-media-key=\"m5\">\n              <div class=\"bd\">\n                <div class=\"meta\">\n                  <span class=\"pill\" style=\"background: color-mix(in srgb, #5b6b82 14%, transparent); color: #5b6b82\" data-wb-school-item=\"category\" data-wb-text-id=\"t25\">Upcoming</span>\n                  <span><svg class=\"ico\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                      <rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"></rect>\n                      <path d=\"M3 10h18M8 3v4M16 3v4\"></path>\n                    </svg> <span data-wb-school-item=\"date\" data-wb-text-id=\"t26\">6 Feb 2027</span></span>\n                </div>\n                <h3 data-wb-school-item=\"title\" data-wb-text-id=\"t27\">Annual Day 2027 – \"Rhythms of India\"</h3>\n                <p data-wb-school-item=\"text\" data-wb-text-id=\"t28\">Our 26th Annual Day celebration featuring classical dance, music and drama.</p>\n                <a class=\"more\" style=\"min-height: 44px\" href=\"/news-events\" data-wb-text-id=\"t29\">\n                  Read more\n                  <svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M5 12h14M13 6l6 6-6 6\"></path>\n                  </svg>\n                </a>\n              </div>\n            </article>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352a97efc{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352a97efc *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352a97efc{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352a97efc h3{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352a97efc h3{font-size: 20px;}\n.wb-site .wbi-b40352a97efc p{margin: 0 0 1em;}\n.wb-site .wbi-b40352a97efc a{color: var(--teal);}\n.wb-site .wbi-b40352a97efc img, .wb-site .wbi-b40352a97efc svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352a97efc :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352a97efc *, .wb-site .wbi-b40352a97efc *::before, .wb-site .wbi-b40352a97efc *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352a97efc .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352a97efc .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b40352a97efc .g2{grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));}\n.wb-site .wbi-b40352a97efc .pill{display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 3px 10px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;}\n.wb-site .wbi-b40352a97efc .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b40352a97efc img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b40352a97efc .more{display: none !important;}\n.wb-site .wbi-b40352a97efc{background: #fff}}\n.wb-site .wbi-b40352a97efc .more{font-weight: 800;\n  color: var(--teal);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 14px;}\n.wb-site .wbi-b40352a97efc .news{background: var(--card);\n  border-radius: 20px;\n  overflow: hidden;\n  border: 1px solid var(--line);\n  display: flex;\n  flex-direction: column;}\n.wb-site .wbi-b40352a97efc .news .art{aspect-ratio: 16/9;\n  width: 100%;\n  height: auto;}\n.wb-site .wbi-b40352a97efc .news .bd{padding: 18px 20px;\n  flex: 1;\n  display: flex;\n  flex-direction: column;}\n.wb-site .wbi-b40352a97efc .news .meta{display: flex;\n  gap: 10px;\n  align-items: center;\n  font-size: 13px;\n  color: var(--muted);\n  margin-bottom: 8px;}\n.wb-site .wbi-b40352a97efc .news h3{font-size: 18px;}\n.wb-site .wbi-b40352a97efc .news p{color: var(--muted);\n  font-size: 14.5px;\n  flex: 1;}\n.wb-site .wbi-b40352a97efc .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352a97efc .content{grid-template-columns: 1fr;}}\n.wb-site .wbi-b40352a97efc .prose{max-width: 860px;}\n.wb-site .wbi-b40352a97efc .prose h3{margin-top: 28px;}\n.wb-site .wbi-b40352a97efc{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352a97efc",
     "texts": [
      {
       "id": "t0",
       "label": "Text",
       "value": "Event"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "5 Dec 2026"
      },
      {
       "id": "t2",
       "label": "Subheading",
       "value": "Annual Science Exhibition \"Curiosity 2026\""
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Students from Classes VI–XII presented 120+ working models on renewable energy, water conservation and robotics."
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Read more"
      },
      {
       "id": "t5",
       "label": "Text",
       "value": "Sports"
      },
      {
       "id": "t6",
       "label": "Text",
       "value": "22 Nov 2026"
      },
      {
       "id": "t7",
       "label": "Subheading",
       "value": "Inter-School Football Champions"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Our Under-14 team won the district inter-school football tournament held at the Kaloor stadium grounds."
      },
      {
       "id": "t9",
       "label": "Link",
       "value": "Read more"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Admissions"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "1 Nov 2026"
      },
      {
       "id": "t12",
       "label": "Subheading",
       "value": "Admissions for 2027–28 Now Open"
      },
      {
       "id": "t13",
       "label": "Paragraph",
       "value": "Online applications are open for Pre-KG to Class IX and Class XI. Book a campus visit to meet our teachers."
      },
      {
       "id": "t14",
       "label": "Link",
       "value": "Read more"
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Culture"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "1 Nov 2026"
      },
      {
       "id": "t17",
       "label": "Subheading",
       "value": "Kerala Piravi Celebrations"
      },
      {
       "id": "t18",
       "label": "Paragraph",
       "value": "Students celebrated Kerala Piravi with Thiruvathira, Oppana and a Malayalam literary quiz."
      },
      {
       "id": "t19",
       "label": "Link",
       "value": "Read more"
      },
      {
       "id": "t20",
       "label": "Text",
       "value": "Upcoming"
      },
      {
       "id": "t21",
       "label": "Text",
       "value": "10 Jan 2027"
      },
      {
       "id": "t22",
       "label": "Subheading",
       "value": "Parent Workshop: Screen Time & Wellbeing"
      },
      {
       "id": "t23",
       "label": "Paragraph",
       "value": "A workshop for parents of primary students led by our school counsellor."
      },
      {
       "id": "t24",
       "label": "Link",
       "value": "Read more"
      },
      {
       "id": "t25",
       "label": "Text",
       "value": "Upcoming"
      },
      {
       "id": "t26",
       "label": "Text",
       "value": "6 Feb 2027"
      },
      {
       "id": "t27",
       "label": "Subheading",
       "value": "Annual Day 2027 – \"Rhythms of India\""
      },
      {
       "id": "t28",
       "label": "Paragraph",
       "value": "Our 26th Annual Day celebration featuring classical dance, music and drama."
      },
      {
       "id": "t29",
       "label": "Link",
       "value": "Read more"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/lab.svg",
       "alt": "Annual Science Exhibition \"Curiosity 2026\""
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/sports.svg",
       "alt": "Inter-School Football Champions"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/campus.svg",
       "alt": "Admissions for 2027–28 Now Open"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/arts.svg",
       "alt": "Kerala Piravi Celebrations"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/auditorium.svg",
       "alt": "Parent Workshop: Screen Time & Wellbeing"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/arts.svg",
       "alt": "Annual Day 2027 – \"Rhythms of India\""
      }
     ]
    }
   }
  ],
  "gallery": [
   {
    "id": "eb0325d3-e892-489b-b96f-88e688b4f3d2",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Photo and Video Gallery",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a></div>\n          <h1 data-wb-text-id=\"t1\">Photo and Video Gallery</h1>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352bf77c7{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352bf77c7 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352bf77c7{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352bf77c7 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352bf77c7 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352bf77c7 a{color: var(--teal);}\n.wb-site .wbi-b40352bf77c7 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352bf77c7 *, .wb-site .wbi-b40352bf77c7 *::before, .wb-site .wbi-b40352bf77c7 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352bf77c7 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352bf77c7{background: #fff}}\n.wb-site .wbi-b40352bf77c7 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352bf77c7 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352bf77c7 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352bf77c7 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352bf77c7 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352bf77c7{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352bf77c7",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Photo and Video Gallery"
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "b38d450d-8dca-472e-ac11-2a438a3524cf",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Gallery block 2",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"grid-template-columns: 1fr\">\n        <div class=\"prose fade\" style=\"max-width: none\">\n          <div>\n            <div class=\"galbox\">\n              <div class=\"gtabs\" data-wb-filter-chips=\"school-gallery\">\n                <button type=\"button\" data-wb-filter-chip=\"\" aria-pressed=\"true\" data-wb-text-id=\"t0\">All</button>\n                <button type=\"button\" data-wb-filter-chip=\"Campus\" aria-pressed=\"false\" data-wb-text-id=\"t1\">Campus</button>\n                <button type=\"button\" data-wb-filter-chip=\"Classroom\" aria-pressed=\"false\" data-wb-text-id=\"t2\">Classroom</button>\n                <button type=\"button\" data-wb-filter-chip=\"Annual Day\" aria-pressed=\"false\" data-wb-text-id=\"t3\">Annual Day</button>\n                <button type=\"button\" data-wb-filter-chip=\"Sports Day\" aria-pressed=\"false\" data-wb-text-id=\"t4\">Sports Day</button>\n                <button type=\"button\" data-wb-filter-chip=\"Cultural\" aria-pressed=\"false\" data-wb-text-id=\"t5\">Cultural</button>\n                <button type=\"button\" data-wb-filter-chip=\"Trips\" aria-pressed=\"false\" data-wb-text-id=\"t6\">Trips</button>\n                \n              </div>\n              <div class=\"gal\" data-wb-filter=\"school-gallery\" data-wb-lightbox=\"\">\n                <figure data-wb-filter-item=\"Campus\">\n                  <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/campus.svg\" alt=\"Campus photographs\" data-wb-media-key=\"m0\">\n                  <span data-wb-text-id=\"t7\">Campus photographs</span>\n                </figure>\n                <figure data-wb-filter-item=\"Classroom\">\n                  <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/classroom.svg\" alt=\"Classroom activities\" data-wb-media-key=\"m1\">\n                  <span data-wb-text-id=\"t8\">Classroom activities</span>\n                </figure>\n                <figure data-wb-filter-item=\"Annual Day\">\n                  <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/annual.svg\" alt=\"Annual day\" data-wb-media-key=\"m2\">\n                  <span data-wb-text-id=\"t9\">Annual day</span>\n                </figure>\n                <figure data-wb-filter-item=\"Sports Day\">\n                  <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/sports.svg\" alt=\"Sports day\" data-wb-media-key=\"m3\">\n                  <span data-wb-text-id=\"t10\">Sports day</span>\n                </figure>\n                <figure data-wb-filter-item=\"Cultural\">\n                  <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/arts.svg\" alt=\"Cultural programmes\" data-wb-media-key=\"m4\">\n                  <span data-wb-text-id=\"t11\">Cultural programmes</span>\n                </figure>\n                <figure data-wb-filter-item=\"Trips\">\n                  <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/trip.svg\" alt=\"Educational trips\" data-wb-media-key=\"m5\">\n                  <span data-wb-text-id=\"t12\">Educational trips</span>\n                </figure>\n                <figure data-wb-filter-item=\"Classroom\">\n                  <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/lab.svg\" alt=\"Science exhibition\" data-wb-media-key=\"m6\">\n                  <span data-wb-text-id=\"t13\">Science exhibition</span>\n                </figure>\n                <figure data-wb-filter-item=\"Classroom\">\n                  <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/library.svg\" alt=\"Reading week\" data-wb-media-key=\"m7\">\n                  <span data-wb-text-id=\"t14\">Reading week</span>\n                </figure>\n                <figure data-wb-filter-item=\"Cultural\">\n                  <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/music.svg\" alt=\"Music festival\" data-wb-media-key=\"m8\">\n                  <span data-wb-text-id=\"t15\">Music festival</span>\n                </figure>\n                <figure data-wb-filter-item=\"Classroom\">\n                  <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/kg.svg\" alt=\"Kindergarten fun day\" data-wb-media-key=\"m9\">\n                  <span data-wb-text-id=\"t16\">Kindergarten fun day</span>\n                </figure>\n                <figure data-wb-filter-item=\"Campus\">\n                  <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/bus.svg\" alt=\"Transport\" data-wb-media-key=\"m10\">\n                  <span data-wb-text-id=\"t17\">Transport</span>\n                </figure>\n                <figure data-wb-filter-item=\"Annual Day\">\n                  <img class=\"art\" src=\"{{SCHOOL_ASSETS}}/images/auditorium.svg\" alt=\"Prize distribution\" data-wb-media-key=\"m11\">\n                  <span data-wb-text-id=\"t18\">Prize distribution</span>\n                </figure>\n              </div>\n            </div>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b403520fea6f{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403520fea6f *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403520fea6f{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403520fea6f img{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b403520fea6f button{font: inherit;\n  color: inherit;}\n.wb-site .wbi-b403520fea6f :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403520fea6f *, .wb-site .wbi-b403520fea6f *::before, .wb-site .wbi-b403520fea6f *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403520fea6f .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403520fea6f .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b403520fea6f img.art{display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  background: var(--bg2);}\n@media print{.wb-site .wbi-b403520fea6f{background: #fff}}\n.wb-site .wbi-b403520fea6f .gtabs{display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-bottom: 22px;}\n.wb-site .wbi-b403520fea6f .gtabs button{min-height: 40px;\n  padding: 8px 16px;\n  border-radius: 999px;\n  border: 1.5px solid var(--line);\n  background: var(--card);\n  font-weight: 800;\n  cursor: pointer;\n  font-size: 14px;}\n.wb-site .wbi-b403520fea6f .gal{display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  grid-auto-rows: 200px;\n  gap: 12px;}\n@container wb-site (max-width: 760px){.wb-site .wbi-b403520fea6f .gal{grid-template-columns: repeat(2, minmax(0, 1fr));\n    grid-auto-rows: 140px;}}\n.wb-site .wbi-b403520fea6f .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b403520fea6f .content{grid-template-columns: 1fr;}}\n.wb-site .wbi-b403520fea6f .prose{max-width: 860px;}\n.wb-site .wbi-b403520fea6f{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}\n.wb-site .wbi-b403520fea6f .gal figure{margin:0;border-radius:16px;overflow:hidden;cursor:zoom-in;position:relative}\n.wb-site .wbi-b403520fea6f .gal figure .art{width:100%;height:100%;object-fit:cover}\n.wb-site .wbi-b403520fea6f .gal figure span{position:absolute;left:10px;bottom:10px;background:rgba(10,22,44,.75);color:#fff;font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px}\n.wb-site .wbi-b403520fea6f .gtabs button[aria-pressed=true]{background:var(--navy);color:#fff;border-color:var(--navy)}",
     "scope": "wbi-b403520fea6f",
     "texts": [
      {
       "id": "t0",
       "label": "Button",
       "value": "All"
      },
      {
       "id": "t1",
       "label": "Button",
       "value": "Campus"
      },
      {
       "id": "t2",
       "label": "Button",
       "value": "Classroom"
      },
      {
       "id": "t3",
       "label": "Button",
       "value": "Annual Day"
      },
      {
       "id": "t4",
       "label": "Button",
       "value": "Sports Day"
      },
      {
       "id": "t5",
       "label": "Button",
       "value": "Cultural"
      },
      {
       "id": "t6",
       "label": "Button",
       "value": "Trips"
      },
      {
       "id": "t7",
       "label": "Text",
       "value": "Campus photographs"
      },
      {
       "id": "t8",
       "label": "Text",
       "value": "Classroom activities"
      },
      {
       "id": "t9",
       "label": "Text",
       "value": "Annual day"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "Sports day"
      },
      {
       "id": "t11",
       "label": "Text",
       "value": "Cultural programmes"
      },
      {
       "id": "t12",
       "label": "Text",
       "value": "Educational trips"
      },
      {
       "id": "t13",
       "label": "Text",
       "value": "Science exhibition"
      },
      {
       "id": "t14",
       "label": "Text",
       "value": "Reading week"
      },
      {
       "id": "t15",
       "label": "Text",
       "value": "Music festival"
      },
      {
       "id": "t16",
       "label": "Text",
       "value": "Kindergarten fun day"
      },
      {
       "id": "t17",
       "label": "Text",
       "value": "Transport"
      },
      {
       "id": "t18",
       "label": "Text",
       "value": "Prize distribution"
      }
     ],
     "mediaSlots": [
      {
       "key": "m0",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/campus.svg",
       "alt": "Campus photographs"
      },
      {
       "key": "m1",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/classroom.svg",
       "alt": "Classroom activities"
      },
      {
       "key": "m2",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/annual.svg",
       "alt": "Annual day"
      },
      {
       "key": "m3",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/sports.svg",
       "alt": "Sports day"
      },
      {
       "key": "m4",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/arts.svg",
       "alt": "Cultural programmes"
      },
      {
       "key": "m5",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/trip.svg",
       "alt": "Educational trips"
      },
      {
       "key": "m6",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/lab.svg",
       "alt": "Science exhibition"
      },
      {
       "key": "m7",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/library.svg",
       "alt": "Reading week"
      },
      {
       "key": "m8",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/music.svg",
       "alt": "Music festival"
      },
      {
       "key": "m9",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/kg.svg",
       "alt": "Kindergarten fun day"
      },
      {
       "key": "m10",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/bus.svg",
       "alt": "Transport"
      },
      {
       "key": "m11",
       "kind": "image",
       "url": "{{SCHOOL_ASSETS}}/images/auditorium.svg",
       "alt": "Prize distribution"
      }
     ]
    }
   }
  ],
  "mandatory-disclosure": [
   {
    "id": "fd570c41-15dc-4838-a96f-34dcac5edb38",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Mandatory Public Disclosure",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a></div>\n          <h1 data-wb-text-id=\"t1\">Mandatory Public Disclosure</h1>\n          <p data-wb-text-id=\"t2\">\n            As required under CBSE Affiliation Bye-Laws (Appendix IX). \n          </p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352067755{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352067755 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352067755{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352067755 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352067755 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352067755 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352067755 a{color: var(--teal);}\n.wb-site .wbi-b40352067755 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352067755 *, .wb-site .wbi-b40352067755 *::before, .wb-site .wbi-b40352067755 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352067755 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352067755{background: #fff}}\n.wb-site .wbi-b40352067755 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352067755 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352067755 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b40352067755 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352067755 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352067755 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352067755{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352067755",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Mandatory Public Disclosure"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "As required under CBSE Affiliation Bye-Laws (Appendix IX)."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "4fd30708-8753-4d39-b8f5-0a8f48277262",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "A. General information",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"grid-template-columns: 1fr\">\n        <div class=\"prose fade\" style=\"max-width: none\">\n          <h3 data-wb-text-id=\"t0\">A. General information</h3>\n          <table>\n            <tbody>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t1\">Name of the school</td>\n                <td><b data-wb-text-id=\"t2\">Your School Name</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t3\">Affiliation No.</td>\n                <td><b data-wb-text-id=\"t4\">9300XXX (sample)</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t5\">School code</td>\n                <td><b data-wb-text-id=\"t6\">7XXXX (sample)</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t7\">Complete address</td>\n                <td><b data-wb-text-id=\"t8\">School Campus, NH Bypass Road, Kakkanad, Kochi, Kerala 682030</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t9\">Principal name &amp; qualification</td>\n                <td><b data-wb-text-id=\"t10\">Dr. Lakshmi Varma, Ph.D.</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t11\">School email</td>\n                <td><b data-wb-text-id=\"t12\">admissions@example.com</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t13\">Contact details</td>\n                <td><b data-wb-text-id=\"t14\">+91 484 000 0000</b></td>\n              </tr>\n            </tbody>\n          </table>\n          <h3 data-wb-text-id=\"t15\">C. Result and academics</h3>\n          <table>\n            <tbody>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t16\">Fee structure</td>\n                <td><b data-wb-text-id=\"t17\">See Fee Structure page</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t18\">Annual academic calendar</td>\n                <td><b data-wb-text-id=\"t19\">Download below</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t20\">School Management Committee list</td>\n                <td><b data-wb-text-id=\"t21\">Download below</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t22\">Parent Teacher Association list</td>\n                <td><b data-wb-text-id=\"t23\">Download below</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t24\">Last three years’ board results</td>\n                <td><b data-wb-text-id=\"t25\">Download below</b></td>\n              </tr>\n            </tbody>\n          </table>\n          <h3 data-wb-text-id=\"t26\">D. Staff (teaching)</h3>\n          <table>\n            <tbody>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t27\">Principal</td>\n                <td><b data-wb-text-id=\"t28\">1</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t29\">Total number of teachers</td>\n                <td><b data-wb-text-id=\"t30\">120 (PGT 28, TGT 46, PRT 38, NTT 8)</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t31\">Teacher–student ratio</td>\n                <td><b data-wb-text-id=\"t32\">1 : 18</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t33\">Special educator</td>\n                <td><b data-wb-text-id=\"t34\">2</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t35\">Counsellor &amp; wellness teacher</td>\n                <td><b data-wb-text-id=\"t36\">2</b></td>\n              </tr>\n            </tbody>\n          </table>\n          <h3 data-wb-text-id=\"t37\">E. School infrastructure</h3>\n          <table>\n            <tbody>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t38\">Total campus area</td>\n                <td><b data-wb-text-id=\"t39\">48,560 sq m (sample)</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t40\">Number &amp; size of classrooms</td>\n                <td><b data-wb-text-id=\"t41\">64 · 50 sq m each</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t42\">Number &amp; size of laboratories</td>\n                <td><b data-wb-text-id=\"t43\">7 · 80 sq m each</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t44\">Internet facility</td>\n                <td><b data-wb-text-id=\"t45\">Yes</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t46\">Number of girls’ toilets</td>\n                <td><b data-wb-text-id=\"t47\">28</b></td>\n              </tr>\n              <tr>\n                <td style=\"width: 45%\" data-wb-text-id=\"t48\">Number of boys’ toilets</td>\n                <td><b data-wb-text-id=\"t49\">26</b></td>\n              </tr>\n            </tbody>\n          </table>\n          <h3 data-wb-text-id=\"t50\">B. Documents and information</h3>\n          <div class=\"grid g2\">\n            <div class=\"card\" style=\"display: flex; gap: 12px; align-items: center; padding: 14px\">\n              <span style=\"color: #c0392b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M6 3h8l4 4v14H6z\"></path>\n                  <path d=\"M14 3v4h4\"></path>\n                </svg>\n              </span>\n              <span style=\"flex: 1; font-weight: 700; font-size: 14.5px\" data-wb-text-id=\"t51\">Affiliation / upgradation letter</span>\n              <a class=\"btn light sm\" href=\"/contact\" data-wb-text-id=\"t52\"><svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 4v12M7 11l5 5 5-5\"></path>\n                  <path d=\"M4 20h16\"></path>\n                </svg>\n                PDF</a>\n            </div>\n            <div class=\"card\" style=\"display: flex; gap: 12px; align-items: center; padding: 14px\">\n              <span style=\"color: #c0392b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M6 3h8l4 4v14H6z\"></path>\n                  <path d=\"M14 3v4h4\"></path>\n                </svg>\n              </span>\n              <span style=\"flex: 1; font-weight: 700; font-size: 14.5px\" data-wb-text-id=\"t53\">Society / trust registration certificate</span>\n              <a class=\"btn light sm\" href=\"/contact\" data-wb-text-id=\"t54\"><svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 4v12M7 11l5 5 5-5\"></path>\n                  <path d=\"M4 20h16\"></path>\n                </svg>\n                PDF</a>\n            </div>\n            <div class=\"card\" style=\"display: flex; gap: 12px; align-items: center; padding: 14px\">\n              <span style=\"color: #c0392b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M6 3h8l4 4v14H6z\"></path>\n                  <path d=\"M14 3v4h4\"></path>\n                </svg>\n              </span>\n              <span style=\"flex: 1; font-weight: 700; font-size: 14.5px\" data-wb-text-id=\"t55\">No Objection Certificate (NOC)</span>\n              <a class=\"btn light sm\" href=\"/contact\" data-wb-text-id=\"t56\"><svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 4v12M7 11l5 5 5-5\"></path>\n                  <path d=\"M4 20h16\"></path>\n                </svg>\n                PDF</a>\n            </div>\n            <div class=\"card\" style=\"display: flex; gap: 12px; align-items: center; padding: 14px\">\n              <span style=\"color: #c0392b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M6 3h8l4 4v14H6z\"></path>\n                  <path d=\"M14 3v4h4\"></path>\n                </svg>\n              </span>\n              <span style=\"flex: 1; font-weight: 700; font-size: 14.5px\" data-wb-text-id=\"t57\">Recognition certificate (RTE Act)</span>\n              <a class=\"btn light sm\" href=\"/contact\" data-wb-text-id=\"t58\"><svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 4v12M7 11l5 5 5-5\"></path>\n                  <path d=\"M4 20h16\"></path>\n                </svg>\n                PDF</a>\n            </div>\n            <div class=\"card\" style=\"display: flex; gap: 12px; align-items: center; padding: 14px\">\n              <span style=\"color: #c0392b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M6 3h8l4 4v14H6z\"></path>\n                  <path d=\"M14 3v4h4\"></path>\n                </svg>\n              </span>\n              <span style=\"flex: 1; font-weight: 700; font-size: 14.5px\" data-wb-text-id=\"t59\">Building safety certificate</span>\n              <a class=\"btn light sm\" href=\"/contact\" data-wb-text-id=\"t60\"><svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 4v12M7 11l5 5 5-5\"></path>\n                  <path d=\"M4 20h16\"></path>\n                </svg>\n                PDF</a>\n            </div>\n            <div class=\"card\" style=\"display: flex; gap: 12px; align-items: center; padding: 14px\">\n              <span style=\"color: #c0392b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M6 3h8l4 4v14H6z\"></path>\n                  <path d=\"M14 3v4h4\"></path>\n                </svg>\n              </span>\n              <span style=\"flex: 1; font-weight: 700; font-size: 14.5px\" data-wb-text-id=\"t61\">Fire safety certificate</span>\n              <a class=\"btn light sm\" href=\"/contact\" data-wb-text-id=\"t62\"><svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 4v12M7 11l5 5 5-5\"></path>\n                  <path d=\"M4 20h16\"></path>\n                </svg>\n                PDF</a>\n            </div>\n            <div class=\"card\" style=\"display: flex; gap: 12px; align-items: center; padding: 14px\">\n              <span style=\"color: #c0392b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M6 3h8l4 4v14H6z\"></path>\n                  <path d=\"M14 3v4h4\"></path>\n                </svg>\n              </span>\n              <span style=\"flex: 1; font-weight: 700; font-size: 14.5px\" data-wb-text-id=\"t63\">DEO certificate for self-certification</span>\n              <a class=\"btn light sm\" href=\"/contact\" data-wb-text-id=\"t64\"><svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 4v12M7 11l5 5 5-5\"></path>\n                  <path d=\"M4 20h16\"></path>\n                </svg>\n                PDF</a>\n            </div>\n            <div class=\"card\" style=\"display: flex; gap: 12px; align-items: center; padding: 14px\">\n              <span style=\"color: #c0392b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M6 3h8l4 4v14H6z\"></path>\n                  <path d=\"M14 3v4h4\"></path>\n                </svg>\n              </span>\n              <span style=\"flex: 1; font-weight: 700; font-size: 14.5px\" data-wb-text-id=\"t65\">\n                Water, health &amp; sanitation certificates\n              </span>\n              <a class=\"btn light sm\" href=\"/contact\" data-wb-text-id=\"t66\"><svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 4v12M7 11l5 5 5-5\"></path>\n                  <path d=\"M4 20h16\"></path>\n                </svg>\n                PDF</a>\n            </div>\n            <div class=\"card\" style=\"display: flex; gap: 12px; align-items: center; padding: 14px\">\n              <span style=\"color: #c0392b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M6 3h8l4 4v14H6z\"></path>\n                  <path d=\"M14 3v4h4\"></path>\n                </svg>\n              </span>\n              <span style=\"flex: 1; font-weight: 700; font-size: 14.5px\" data-wb-text-id=\"t67\">Academic calendar</span>\n              <a class=\"btn light sm\" href=\"/contact\" data-wb-text-id=\"t68\"><svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 4v12M7 11l5 5 5-5\"></path>\n                  <path d=\"M4 20h16\"></path>\n                </svg>\n                PDF</a>\n            </div>\n            <div class=\"card\" style=\"display: flex; gap: 12px; align-items: center; padding: 14px\">\n              <span style=\"color: #c0392b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M6 3h8l4 4v14H6z\"></path>\n                  <path d=\"M14 3v4h4\"></path>\n                </svg>\n              </span>\n              <span style=\"flex: 1; font-weight: 700; font-size: 14.5px\" data-wb-text-id=\"t69\">School Management Committee</span>\n              <a class=\"btn light sm\" href=\"/contact\" data-wb-text-id=\"t70\"><svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 4v12M7 11l5 5 5-5\"></path>\n                  <path d=\"M4 20h16\"></path>\n                </svg>\n                PDF</a>\n            </div>\n            <div class=\"card\" style=\"display: flex; gap: 12px; align-items: center; padding: 14px\">\n              <span style=\"color: #c0392b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M6 3h8l4 4v14H6z\"></path>\n                  <path d=\"M14 3v4h4\"></path>\n                </svg>\n              </span>\n              <span style=\"flex: 1; font-weight: 700; font-size: 14.5px\" data-wb-text-id=\"t71\">PTA members</span>\n              <a class=\"btn light sm\" href=\"/contact\" data-wb-text-id=\"t72\"><svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 4v12M7 11l5 5 5-5\"></path>\n                  <path d=\"M4 20h16\"></path>\n                </svg>\n                PDF</a>\n            </div>\n            <div class=\"card\" style=\"display: flex; gap: 12px; align-items: center; padding: 14px\">\n              <span style=\"color: #c0392b\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M6 3h8l4 4v14H6z\"></path>\n                  <path d=\"M14 3v4h4\"></path>\n                </svg>\n              </span>\n              <span style=\"flex: 1; font-weight: 700; font-size: 14.5px\" data-wb-text-id=\"t73\">Last 3 years’ board results</span>\n              <a class=\"btn light sm\" href=\"/contact\" data-wb-text-id=\"t74\"><svg class=\"ico\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 4v12M7 11l5 5 5-5\"></path>\n                  <path d=\"M4 20h16\"></path>\n                </svg>\n                PDF</a>\n            </div>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352b98aee{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352b98aee *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352b98aee{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352b98aee h3{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352b98aee h3{font-size: 20px;}\n.wb-site .wbi-b40352b98aee a{color: var(--teal);}\n.wb-site .wbi-b40352b98aee svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352b98aee :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352b98aee *, .wb-site .wbi-b40352b98aee *::before, .wb-site .wbi-b40352b98aee *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352b98aee .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352b98aee .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b40352b98aee .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b40352b98aee .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b40352b98aee .btn.sm{min-height: 36px;\n  padding: 6px 14px;\n  font-size: 13px;}\n.wb-site .wbi-b40352b98aee .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b40352b98aee .g2{grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));}\n.wb-site .wbi-b40352b98aee .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b40352b98aee .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b40352b98aee table{width: 100%;\n  border-collapse: collapse;\n  font-size: 14px;}\n.wb-site .wbi-b40352b98aee td{padding: 10px;\n  border-bottom: 1px solid var(--line);\n  vertical-align: middle;}\n@container wb-site (max-width: 600px){.wb-site .wbi-b40352b98aee table{font-size: 13px;}}\n@media print{.wb-site .wbi-b40352b98aee .btn{display: none !important;}\n.wb-site .wbi-b40352b98aee{background: #fff}}\n.wb-site .wbi-b40352b98aee .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352b98aee .content{grid-template-columns: 1fr;}}\n.wb-site .wbi-b40352b98aee .prose{max-width: 860px;}\n.wb-site .wbi-b40352b98aee .prose h3{margin-top: 28px;}\n.wb-site .wbi-b40352b98aee{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352b98aee",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "A. General information"
      },
      {
       "id": "t1",
       "label": "Table cell",
       "value": "Name of the school"
      },
      {
       "id": "t2",
       "label": "Bold text",
       "value": "Your School Name"
      },
      {
       "id": "t3",
       "label": "Table cell",
       "value": "Affiliation No."
      },
      {
       "id": "t4",
       "label": "Bold text",
       "value": "9300XXX (sample)"
      },
      {
       "id": "t5",
       "label": "Table cell",
       "value": "School code"
      },
      {
       "id": "t6",
       "label": "Bold text",
       "value": "7XXXX (sample)"
      },
      {
       "id": "t7",
       "label": "Table cell",
       "value": "Complete address"
      },
      {
       "id": "t8",
       "label": "Bold text",
       "value": "School Campus, NH Bypass Road, Kakkanad, Kochi, Kerala 682030"
      },
      {
       "id": "t9",
       "label": "Table cell",
       "value": "Principal name & qualification"
      },
      {
       "id": "t10",
       "label": "Bold text",
       "value": "Dr. Lakshmi Varma, Ph.D."
      },
      {
       "id": "t11",
       "label": "Table cell",
       "value": "School email"
      },
      {
       "id": "t12",
       "label": "Bold text",
       "value": "admissions@example.com"
      },
      {
       "id": "t13",
       "label": "Table cell",
       "value": "Contact details"
      },
      {
       "id": "t14",
       "label": "Bold text",
       "value": "+91 484 000 0000"
      },
      {
       "id": "t15",
       "label": "Subheading",
       "value": "C. Result and academics"
      },
      {
       "id": "t16",
       "label": "Table cell",
       "value": "Fee structure"
      },
      {
       "id": "t17",
       "label": "Bold text",
       "value": "See Fee Structure page"
      },
      {
       "id": "t18",
       "label": "Table cell",
       "value": "Annual academic calendar"
      },
      {
       "id": "t19",
       "label": "Bold text",
       "value": "Download below"
      },
      {
       "id": "t20",
       "label": "Table cell",
       "value": "School Management Committee list"
      },
      {
       "id": "t21",
       "label": "Bold text",
       "value": "Download below"
      },
      {
       "id": "t22",
       "label": "Table cell",
       "value": "Parent Teacher Association list"
      },
      {
       "id": "t23",
       "label": "Bold text",
       "value": "Download below"
      },
      {
       "id": "t24",
       "label": "Table cell",
       "value": "Last three years’ board results"
      },
      {
       "id": "t25",
       "label": "Bold text",
       "value": "Download below"
      },
      {
       "id": "t26",
       "label": "Subheading",
       "value": "D. Staff (teaching)"
      },
      {
       "id": "t27",
       "label": "Table cell",
       "value": "Principal"
      },
      {
       "id": "t28",
       "label": "Bold text",
       "value": "1"
      },
      {
       "id": "t29",
       "label": "Table cell",
       "value": "Total number of teachers"
      },
      {
       "id": "t30",
       "label": "Bold text",
       "value": "120 (PGT 28, TGT 46, PRT 38, NTT 8)"
      },
      {
       "id": "t31",
       "label": "Table cell",
       "value": "Teacher–student ratio"
      },
      {
       "id": "t32",
       "label": "Bold text",
       "value": "1 : 18"
      },
      {
       "id": "t33",
       "label": "Table cell",
       "value": "Special educator"
      },
      {
       "id": "t34",
       "label": "Bold text",
       "value": "2"
      },
      {
       "id": "t35",
       "label": "Table cell",
       "value": "Counsellor & wellness teacher"
      },
      {
       "id": "t36",
       "label": "Bold text",
       "value": "2"
      },
      {
       "id": "t37",
       "label": "Subheading",
       "value": "E. School infrastructure"
      },
      {
       "id": "t38",
       "label": "Table cell",
       "value": "Total campus area"
      },
      {
       "id": "t39",
       "label": "Bold text",
       "value": "48,560 sq m (sample)"
      },
      {
       "id": "t40",
       "label": "Table cell",
       "value": "Number & size of classrooms"
      },
      {
       "id": "t41",
       "label": "Bold text",
       "value": "64 · 50 sq m each"
      },
      {
       "id": "t42",
       "label": "Table cell",
       "value": "Number & size of laboratories"
      },
      {
       "id": "t43",
       "label": "Bold text",
       "value": "7 · 80 sq m each"
      },
      {
       "id": "t44",
       "label": "Table cell",
       "value": "Internet facility"
      },
      {
       "id": "t45",
       "label": "Bold text",
       "value": "Yes"
      },
      {
       "id": "t46",
       "label": "Table cell",
       "value": "Number of girls’ toilets"
      },
      {
       "id": "t47",
       "label": "Bold text",
       "value": "28"
      },
      {
       "id": "t48",
       "label": "Table cell",
       "value": "Number of boys’ toilets"
      },
      {
       "id": "t49",
       "label": "Bold text",
       "value": "26"
      },
      {
       "id": "t50",
       "label": "Subheading",
       "value": "B. Documents and information"
      },
      {
       "id": "t51",
       "label": "Text",
       "value": "Affiliation / upgradation letter"
      },
      {
       "id": "t52",
       "label": "Link",
       "value": "PDF"
      },
      {
       "id": "t53",
       "label": "Text",
       "value": "Society / trust registration certificate"
      },
      {
       "id": "t54",
       "label": "Link",
       "value": "PDF"
      },
      {
       "id": "t55",
       "label": "Text",
       "value": "No Objection Certificate (NOC)"
      },
      {
       "id": "t56",
       "label": "Link",
       "value": "PDF"
      },
      {
       "id": "t57",
       "label": "Text",
       "value": "Recognition certificate (RTE Act)"
      },
      {
       "id": "t58",
       "label": "Link",
       "value": "PDF"
      },
      {
       "id": "t59",
       "label": "Text",
       "value": "Building safety certificate"
      },
      {
       "id": "t60",
       "label": "Link",
       "value": "PDF"
      },
      {
       "id": "t61",
       "label": "Text",
       "value": "Fire safety certificate"
      },
      {
       "id": "t62",
       "label": "Link",
       "value": "PDF"
      },
      {
       "id": "t63",
       "label": "Text",
       "value": "DEO certificate for self-certification"
      },
      {
       "id": "t64",
       "label": "Link",
       "value": "PDF"
      },
      {
       "id": "t65",
       "label": "Text",
       "value": "Water, health & sanitation certificates"
      },
      {
       "id": "t66",
       "label": "Link",
       "value": "PDF"
      },
      {
       "id": "t67",
       "label": "Text",
       "value": "Academic calendar"
      },
      {
       "id": "t68",
       "label": "Link",
       "value": "PDF"
      },
      {
       "id": "t69",
       "label": "Text",
       "value": "School Management Committee"
      },
      {
       "id": "t70",
       "label": "Link",
       "value": "PDF"
      },
      {
       "id": "t71",
       "label": "Text",
       "value": "PTA members"
      },
      {
       "id": "t72",
       "label": "Link",
       "value": "PDF"
      },
      {
       "id": "t73",
       "label": "Text",
       "value": "Last 3 years’ board results"
      },
      {
       "id": "t74",
       "label": "Link",
       "value": "PDF"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "contact": [
   {
    "id": "77cfe94d-d4bf-4a7a-9e7a-6659e7a14731",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Contact Us",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a></div>\n          <h1 data-wb-text-id=\"t1\">Contact Us</h1>\n          <p data-wb-text-id=\"t2\">We are happy to help with admissions and general enquiries.</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352e8780a{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352e8780a *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352e8780a{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352e8780a h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352e8780a h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352e8780a p{margin: 0 0 1em;}\n.wb-site .wbi-b40352e8780a a{color: var(--teal);}\n.wb-site .wbi-b40352e8780a :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352e8780a *, .wb-site .wbi-b40352e8780a *::before, .wb-site .wbi-b40352e8780a *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352e8780a .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352e8780a{background: #fff}}\n.wb-site .wbi-b40352e8780a .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352e8780a .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352e8780a .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b40352e8780a .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352e8780a .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352e8780a .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352e8780a{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352e8780a",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Contact Us"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "We are happy to help with admissions and general enquiries."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "107e9a09-9d72-45d2-87c6-f27a44f0fde2",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Admission office",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"grid-template-columns: 1fr\">\n        <div class=\"prose fade\" style=\"max-width: none\">\n          <div class=\"grid g2\">\n            <div class=\"card\">\n              <h3 data-wb-text-id=\"t0\">Admission office</h3>\n              <p style=\"display: flex; gap: 10px\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z\"></path>\n                  <circle cx=\"12\" cy=\"9\" r=\"2.5\"></circle>\n                </svg>\n                <span data-wb-text-id=\"t1\">School Campus, NH Bypass Road, Kakkanad, Kochi, Kerala 682030</span>\n              </p>\n              <p style=\"display: flex; gap: 10px\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z\"></path>\n                </svg>\n                <span data-wb-text-id=\"t2\">+91 484 000 0000 · +91 90000 00000</span>\n              </p>\n              <p style=\"display: flex; gap: 10px\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"></rect>\n                  <path d=\"M3 7l9 6 9-6\"></path>\n                </svg>\n                <span style=\"overflow-wrap: anywhere\" data-wb-text-id=\"t3\">admissions@example.com</span>\n              </p>\n              <p style=\"display: flex; gap: 10px\">\n                <svg class=\"ico\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <circle cx=\"12\" cy=\"12\" r=\"9\"></circle>\n                  <path d=\"M12 7v5l3 2\"></path>\n                </svg>\n                <span data-wb-text-id=\"t4\">Mon–Sat, 9:00 am – 4:00 pm</span>\n              </p>\n              <div class=\"\">\n                <iframe class=\"mapframe\" title=\"School location\" src=\"https://www.google.com/maps?q=Kakkanad,+Kochi,+Kerala&amp;output=embed\" loading=\"lazy\"></iframe>\n              </div>\n            </div>\n            <div class=\"card\">\n              <h3 data-wb-text-id=\"t5\">Send a message</h3>\n              <form data-wb-form-next=\"contact-done\" data-wb-form-hide=\"\" data-wb-imported-form=\"\" data-wb-form-index=\"0\">\n                <div class=\"field\">\n                  <label for=\"cn\" data-wb-text-id=\"t6\">Name</label>\n                  <input id=\"cn\" name=\"name\" required=\"\" autocomplete=\"name\">\n                </div>\n                <div class=\"frow\">\n                  <div class=\"field\">\n                    <label for=\"cm\" data-wb-text-id=\"t7\">Mobile</label>\n                    <input id=\"cm\" name=\"mobile\" required=\"\" inputmode=\"tel\" type=\"tel\">\n                  </div>\n                  <div class=\"field\">\n                    <label for=\"ce\" data-wb-text-id=\"t8\">Email</label>\n                    <input id=\"ce\" name=\"email\" type=\"email\">\n                  </div>\n                </div>\n                <div class=\"field\">\n                  <label for=\"cmsg\" data-wb-text-id=\"t9\">Message</label>\n                  <textarea id=\"cmsg\" name=\"msg\" rows=\"4\" required=\"\"></textarea>\n                </div>\n                <button class=\"btn teal\" type=\"submit\" data-wb-text-id=\"t10\">Send message</button>\n              <input type=\"text\" name=\"_wb_hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-10000px;width:1px;height:1px;opacity:0\"></form><div class=\"formdone\" data-wb-form-step=\"contact-done\" hidden=\"\"><div class=\"tickmark\"><svg class=\"ico\" width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12.500l4.500 4.500L19 7.500\"></path></svg></div><h2 data-wb-text-id=\"t11\">Message sent</h2><p data-wb-text-id=\"t12\">Thank you. We will get back to you soon.</p><div class=\"refbox\" data-wb-form-reference-box=\"\"><small class=\"muted\" data-wb-text-id=\"t13\">Your reference number</small><b data-wb-form-reference=\"\" data-wb-text-id=\"t14\">ENQ-1</b></div><p class=\"formnote\" data-wb-form-message=\"\" hidden=\"\"></p><div class=\"donebtns\"><a class=\"btn light\" href=\"/\" data-wb-text-id=\"t15\">Back to home</a></div></div>\n            </div>\n          </div>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352889819{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352889819 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352889819{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352889819 h2, .wb-site .wbi-b40352889819 h3{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352889819 h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b40352889819 h3{font-size: 20px;}\n.wb-site .wbi-b40352889819 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352889819 a{color: var(--teal);}\n.wb-site .wbi-b40352889819 svg{max-width: 100%;\n  display: block;}\n.wb-site .wbi-b40352889819 button, .wb-site .wbi-b40352889819 input, .wb-site .wbi-b40352889819 textarea{font: inherit;\n  color: inherit;}\n.wb-site .wbi-b40352889819 input, .wb-site .wbi-b40352889819 textarea{font-size: 16px;\n  width: 100%;\n  padding: 11px 13px;\n  border: 1.5px solid var(--line);\n  border-radius: 10px;\n  background: var(--card);}\n.wb-site .wbi-b40352889819 input:focus, .wb-site .wbi-b40352889819 textarea:focus{outline: none;\n  border-color: var(--teal);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--teal) 25%, transparent);}\n.wb-site .wbi-b40352889819 label{display: block;\n  font-weight: 700;\n  font-size: 14px;\n  margin-bottom: 5px;}\n.wb-site .wbi-b40352889819 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352889819 *, .wb-site .wbi-b40352889819 *::before, .wb-site .wbi-b40352889819 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352889819 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352889819 .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b40352889819 .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b40352889819 .btn.teal{background: var(--teal);\n  color: #fff;}\n.wb-site .wbi-b40352889819 .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b40352889819 .grid{display: grid;\n  gap: 20px;}\n.wb-site .wbi-b40352889819 .g2{grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));}\n.wb-site .wbi-b40352889819 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b40352889819 .muted{color: var(--muted);}\n.wb-site .wbi-b40352889819 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b40352889819 .field{margin-bottom: 14px;}\n.wb-site .wbi-b40352889819 .frow{display: grid;\n  gap: 14px;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));}\n.wb-site .wbi-b40352889819 [hidden]{display: none !important;}\n@media print{.wb-site .wbi-b40352889819 .btn{display: none !important;}\n.wb-site .wbi-b40352889819{background: #fff}}\n.wb-site .wbi-b40352889819 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352889819 .content{grid-template-columns: 1fr;}}\n.wb-site .wbi-b40352889819 .prose{max-width: 860px;}\n.wb-site .wbi-b40352889819 .prose h2{font-size: 28px;\n  margin-top: 8px;}\n.wb-site .wbi-b40352889819 .prose h3{margin-top: 28px;}\n.wb-site .wbi-b40352889819 .refbox{background: var(--bg2);\n  border: 2px dashed var(--teal);\n  border-radius: 16px;\n  padding: 18px;\n  text-align: center;\n  margin: 18px 0;}\n.wb-site .wbi-b40352889819 .refbox b{font-family: var(--hfont);\n  font-size: 26px;\n  color: var(--teal);\n  display: block;}\n.wb-site .wbi-b40352889819{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}\n.wb-site .wbi-b40352889819 [data-wb-form-step][hidden]{display:none!important}\n.wb-site .wbi-b40352889819 .formdone{text-align:center;scroll-margin-top:140px}\n.wb-site .wbi-b40352889819 .tickmark{width:72px;height:72px;border-radius:50%;background:#e3f6ec;color:#1e8449;display:grid;place-items:center;margin:0 auto 14px}\n.wb-site .wbi-b40352889819 .formnote{color:#b91c1c;font-weight:700}\n.wb-site .wbi-b40352889819 .donebtns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px}\n.wb-site .wbi-b40352889819 .mapframe{width:100%;height:200px;border:0;border-radius:14px;display:block}",
     "scope": "wbi-b40352889819",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Admission office"
      },
      {
       "id": "t1",
       "label": "Text",
       "value": "School Campus, NH Bypass Road, Kakkanad, Kochi, Kerala 682030"
      },
      {
       "id": "t2",
       "label": "Text",
       "value": "+91 484 000 0000 · +91 90000 00000"
      },
      {
       "id": "t3",
       "label": "Text",
       "value": "admissions@example.com"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "Mon–Sat, 9:00 am – 4:00 pm"
      },
      {
       "id": "t5",
       "label": "Subheading",
       "value": "Send a message"
      },
      {
       "id": "t6",
       "label": "Label",
       "value": "Name"
      },
      {
       "id": "t7",
       "label": "Label",
       "value": "Mobile"
      },
      {
       "id": "t8",
       "label": "Label",
       "value": "Email"
      },
      {
       "id": "t9",
       "label": "Label",
       "value": "Message"
      },
      {
       "id": "t10",
       "label": "Button",
       "value": "Send message"
      },
      {
       "id": "t11",
       "label": "Heading",
       "value": "Message sent"
      },
      {
       "id": "t12",
       "label": "Paragraph",
       "value": "Thank you. We will get back to you soon."
      },
      {
       "id": "t13",
       "label": "Small text",
       "value": "Your reference number"
      },
      {
       "id": "t14",
       "label": "Bold text",
       "value": "ENQ-1"
      },
      {
       "id": "t15",
       "label": "Link",
       "value": "Back to home"
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "privacy-policy": [
   {
    "id": "84762328-b93f-438d-92f9-b6fef8baabd1",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Privacy Policy",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a></div>\n          <h1 data-wb-text-id=\"t1\">Privacy Policy</h1>\n          <p data-wb-text-id=\"t2\">Sample policy – review with your legal advisor.</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b403525704a5{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403525704a5 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403525704a5{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403525704a5 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403525704a5 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b403525704a5 p{margin: 0 0 1em;}\n.wb-site .wbi-b403525704a5 a{color: var(--teal);}\n.wb-site .wbi-b403525704a5 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403525704a5 *, .wb-site .wbi-b403525704a5 *::before, .wb-site .wbi-b403525704a5 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403525704a5 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b403525704a5{background: #fff}}\n.wb-site .wbi-b403525704a5 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b403525704a5 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b403525704a5 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b403525704a5 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b403525704a5 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b403525704a5 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b403525704a5{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b403525704a5",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Privacy Policy"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Sample policy – review with your legal advisor."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "11190508-c119-4fc1-b393-f535723527fa",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Privacy Policy block 2",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"grid-template-columns: 1fr\">\n        <div class=\"prose fade\" style=\"max-width: none\">\n          <p data-wb-text-id=\"t0\">\n            We collect only the personal data needed to process admission enquiries and applications, with the consent\n            of the parent or guardian. Student records and documents are stored securely, accessible only to authorised\n            staff, and retained for the period set by the school’s data-retention policy.\n          </p>\n          <p data-wb-text-id=\"t1\">\n            Parents can request access, correction or deletion of their data by writing to the admission office, in line\n            with the Digital Personal Data Protection Act, 2023.\n          </p>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352e380b7{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352e380b7 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352e380b7{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352e380b7 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352e380b7 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352e380b7 *, .wb-site .wbi-b40352e380b7 *::before, .wb-site .wbi-b40352e380b7 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352e380b7 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352e380b7 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n@media print{.wb-site .wbi-b40352e380b7{background: #fff}}\n.wb-site .wbi-b40352e380b7 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352e380b7 .content{grid-template-columns: 1fr;}}\n.wb-site .wbi-b40352e380b7 .prose{max-width: 860px;}\n.wb-site .wbi-b40352e380b7{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352e380b7",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "We collect only the personal data needed to process admission enquiries and applications, with the consent of the parent or guardian. Student records and documents are stored securely, accessible only to authorised staff, and retained for the period set by the school’s data-retention policy."
      },
      {
       "id": "t1",
       "label": "Paragraph",
       "value": "Parents can request access, correction or deletion of their data by writing to the admission office, in line with the Digital Personal Data Protection Act, 2023."
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "terms-conditions": [
   {
    "id": "25bd07a3-9e32-4e6d-bf8c-e74c8e7e7fa5",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Terms and Conditions",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\"><a href=\"/\" data-wb-text-id=\"t0\">Home</a></div>\n          <h1 data-wb-text-id=\"t1\">Terms and Conditions</h1>\n          <p data-wb-text-id=\"t2\">Sample terms.</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352b6ded7{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352b6ded7 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352b6ded7{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352b6ded7 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352b6ded7 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352b6ded7 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352b6ded7 a{color: var(--teal);}\n.wb-site .wbi-b40352b6ded7 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352b6ded7 *, .wb-site .wbi-b40352b6ded7 *::before, .wb-site .wbi-b40352b6ded7 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352b6ded7 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352b6ded7{background: #fff}}\n.wb-site .wbi-b40352b6ded7 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352b6ded7 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352b6ded7 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b40352b6ded7 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352b6ded7 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352b6ded7 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352b6ded7{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352b6ded7",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Heading",
       "value": "Terms and Conditions"
      },
      {
       "id": "t2",
       "label": "Paragraph",
       "value": "Sample terms."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "850d5843-1d9a-4268-b2c5-24e9b5d7d3c1",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Terms Conditions block 2",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"grid-template-columns: 1fr\">\n        <div class=\"prose fade\" style=\"max-width: none\">\n          <p data-wb-text-id=\"t0\">\n            Submitting an application does not guarantee admission. Admission is subject to seat availability,\n            eligibility and verification of documents. Fees once paid are subject to the school’s refund policy.\n          </p>\n        </div>\n      </div></main>",
     "css": ".wb-site .wbi-b40352b65910{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352b65910 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352b65910{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352b65910 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352b65910 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352b65910 *, .wb-site .wbi-b40352b65910 *::before, .wb-site .wbi-b40352b65910 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352b65910 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352b65910 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n@media print{.wb-site .wbi-b40352b65910{background: #fff}}\n.wb-site .wbi-b40352b65910 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b40352b65910 .content{grid-template-columns: 1fr;}}\n.wb-site .wbi-b40352b65910 .prose{max-width: 860px;}\n.wb-site .wbi-b40352b65910{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352b65910",
     "texts": [
      {
       "id": "t0",
       "label": "Paragraph",
       "value": "Submitting an application does not guarantee admission. Admission is subject to seat availability, eligibility and verification of documents. Fees once paid are subject to the school’s refund policy."
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "pay-fees": [
   {
    "id": "e0442471-9d47-4e5d-87fb-eb0bc219d70b",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Pay School Fees",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/admission-procedure\" data-wb-text-id=\"t1\">Admissions</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Pay School Fees</h1>\n          <p data-wb-text-id=\"t3\">Application and admission fees, paid online.</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352793068{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352793068 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352793068{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352793068 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352793068 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352793068 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352793068 a{color: var(--teal);}\n.wb-site .wbi-b40352793068 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352793068 *, .wb-site .wbi-b40352793068 *::before, .wb-site .wbi-b40352793068 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352793068 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352793068{background: #fff}}\n.wb-site .wbi-b40352793068 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352793068 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352793068 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b40352793068 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352793068 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352793068 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352793068{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352793068",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admissions"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Pay School Fees"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Application and admission fees, paid online."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "0160f249-cc10-47de-bcbc-ea32a9745b6a",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Fee details",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap content\" style=\"\">\n        <aside class=\"side\">\n          <div class=\"card\">\n            <h4 data-wb-text-id=\"t0\">Admissions</h4>\n            <a href=\"/admission-procedure\" class=\"\" data-wb-text-id=\"t1\">Admission Procedure</a>\n            <a href=\"/admission-eligibility\" class=\"\" data-wb-text-id=\"t2\">Admission Eligibility</a>\n            <a href=\"/fee-structure\" class=\"\" data-wb-text-id=\"t3\">Fee Structure</a>\n            <a href=\"/apply-online\" class=\"\" data-wb-text-id=\"t4\">Online Application</a>\n            <a href=\"/admission-enquiry\" class=\"\" data-wb-text-id=\"t5\">Admission Enquiry</a>\n            <a href=\"/book-campus-visit\" class=\"\" data-wb-text-id=\"t6\">Book a Campus Visit</a>\n            <a href=\"/track-application\" class=\"\" data-wb-text-id=\"t7\">Track Application</a>\n          </div>\n        </aside>\n        <div class=\"prose fade\" style=\"\"><div class=\"feepage\"><form class=\"formcard\" data-wb-booking=\"\" data-wb-booking-group=\"School fees\" data-wb-booking-single=\"\" data-wb-booking-checkout=\"\">\n<h3 data-wb-text-id=\"t8\">Fee details</h3>\n<div class=\"frow\">\n<div class=\"field\"><label for=\"pf_fee\" data-wb-text-id=\"t9\">Fee</label><select id=\"pf_fee\" data-wb-booking-product=\"\"><option data-wb-text-id=\"t10\">Application fee</option></select></div>\n<div class=\"field\"><label for=\"pf_class\" data-wb-text-id=\"t11\">Class</label><select id=\"pf_class\" data-wb-booking-option=\"\"><option value=\"\" data-wb-text-id=\"t12\">Select a class</option><option value=\"Pre-KG\" data-wb-text-id=\"t13\">Pre-KG</option><option value=\"LKG\" data-wb-text-id=\"t14\">LKG</option><option value=\"UKG\" data-wb-text-id=\"t15\">UKG</option><option value=\"Class I\" data-wb-text-id=\"t16\">Class I</option><option value=\"Class II\" data-wb-text-id=\"t17\">Class II</option><option value=\"Class III\" data-wb-text-id=\"t18\">Class III</option><option value=\"Class IV\" data-wb-text-id=\"t19\">Class IV</option><option value=\"Class V\" data-wb-text-id=\"t20\">Class V</option><option value=\"Class VI\" data-wb-text-id=\"t21\">Class VI</option><option value=\"Class VII\" data-wb-text-id=\"t22\">Class VII</option><option value=\"Class VIII\" data-wb-text-id=\"t23\">Class VIII</option><option value=\"Class IX\" data-wb-text-id=\"t24\">Class IX</option><option value=\"Class X\" data-wb-text-id=\"t25\">Class X</option><option value=\"Class XI – Science\" data-wb-text-id=\"t26\">Class XI – Science</option><option value=\"Class XI – Commerce\" data-wb-text-id=\"t27\">Class XI – Commerce</option><option value=\"Class XI – Humanities\" data-wb-text-id=\"t28\">Class XI – Humanities</option></select></div>\n</div>\n<div class=\"frow\">\n<div class=\"field\"><label for=\"pf_student\" data-wb-text-id=\"t29\">Student name</label><input id=\"pf_student\" data-wb-booking-note=\"Student\" required=\"\" autocomplete=\"off\"></div>\n<div class=\"field\"><label for=\"pf_ref\" data-wb-text-id=\"t30\">Application reference <span class=\"opt\" data-wb-text-id=\"t31\">(if you have one)</span></label><input id=\"pf_ref\" data-wb-booking-note=\"Application\" placeholder=\"ENQ-12\"></div>\n</div>\n<p class=\"feetotal\" data-wb-text-id=\"t32\">Total payable <b data-wb-booking-total=\"\" data-wb-text-id=\"t33\">₹300</b></p>\n<button class=\"btn sun\" type=\"submit\" data-wb-text-id=\"t34\">Add to cart and pay</button>\n<p class=\"muted feehint\" data-wb-text-id=\"t35\">You pay in the cart by UPI, card or net banking. The receipt stays in your Parent Portal.</p>\n</form><div class=\"info\" data-wb-text-id=\"t36\">The application fee and the admission fee are separate payments. Pay the admission fee, which includes the registration fee, only after the school has approved the application.</div></div></div>\n      </div></main>",
     "css": ".wb-site .wbi-b403525935a4{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b403525935a4 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b403525935a4{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b403525935a4 h3, .wb-site .wbi-b403525935a4 h4{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b403525935a4 h3{font-size: 20px;}\n.wb-site .wbi-b403525935a4 p{margin: 0 0 1em;}\n.wb-site .wbi-b403525935a4 a{color: var(--teal);}\n.wb-site .wbi-b403525935a4 button, .wb-site .wbi-b403525935a4 input, .wb-site .wbi-b403525935a4 select{font: inherit;\n  color: inherit;}\n.wb-site .wbi-b403525935a4 input, .wb-site .wbi-b403525935a4 select{font-size: 16px;\n  width: 100%;\n  padding: 11px 13px;\n  border: 1.5px solid var(--line);\n  border-radius: 10px;\n  background: var(--card);}\n.wb-site .wbi-b403525935a4 input:focus, .wb-site .wbi-b403525935a4 select:focus{outline: none;\n  border-color: var(--teal);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--teal) 25%, transparent);}\n.wb-site .wbi-b403525935a4 label{display: block;\n  font-weight: 700;\n  font-size: 14px;\n  margin-bottom: 5px;}\n.wb-site .wbi-b403525935a4 label .opt{font-weight: 400;\n  color: var(--muted);}\n.wb-site .wbi-b403525935a4 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b403525935a4 *, .wb-site .wbi-b403525935a4 *::before, .wb-site .wbi-b403525935a4 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b403525935a4 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b403525935a4 .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b403525935a4 .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b403525935a4 .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b403525935a4 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b403525935a4 .muted{color: var(--muted);}\n.wb-site .wbi-b403525935a4 .fade{animation: wbi-b40352-fade 0.45s ease both;}\n@keyframes wbi-b40352-fade{from {\n    opacity: 0;\n    transform: translateY(8px);\n  }}\n.wb-site .wbi-b403525935a4 .field{margin-bottom: 14px;}\n.wb-site .wbi-b403525935a4 .frow{display: grid;\n  gap: 14px;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));}\n@media print{.wb-site .wbi-b403525935a4 .btn{display: none !important;}\n.wb-site .wbi-b403525935a4{background: #fff}}\n.wb-site .wbi-b403525935a4 .content{display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 40px;\n  padding: 48px 20px 80px;}\n@container wb-site (max-width: 900px){.wb-site .wbi-b403525935a4 .content{grid-template-columns: 1fr;}\n.wb-site .wbi-b403525935a4 .side{order: 2;}}\n.wb-site .wbi-b403525935a4 .side .card{position: sticky;\n  top: 100px;\n  padding: 10px;}\n.wb-site .wbi-b403525935a4 .side a{display: block;\n  padding: 10px 12px;\n  border-radius: 10px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;}\n.wb-site .wbi-b403525935a4 .side a:hover{background: var(--bg2);\n  color: var(--teal);}\n.wb-site .wbi-b403525935a4 .side h4{padding: 8px 12px 4px;\n  font-size: 12px;\n  color: var(--muted);}\n.wb-site .wbi-b403525935a4 .prose{max-width: 860px;}\n.wb-site .wbi-b403525935a4 .prose h3{margin-top: 28px;}\n.wb-site .wbi-b403525935a4 .info{background: var(--bg2);\n  border-radius: 14px;\n  padding: 16px 18px;\n  border-left: 4px solid var(--sun);\n  font-size: 15px;\n  margin: 18px 0;}\n.wb-site .wbi-b403525935a4 .formcard{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 22px;\n  padding: clamp(20px, 4cqw, 36px);}\n.wb-site .wbi-b403525935a4{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}\n.wb-site .wbi-b403525935a4 .feetotal{display:flex;justify-content:space-between;align-items:center;background:var(--bg2);border-radius:12px;padding:14px 18px;font-weight:700}\n.wb-site .wbi-b403525935a4 .feetotal b{font-family:var(--hfont);font-size:22px}\n.wb-site .wbi-b403525935a4 .feehint{font-size:13px;margin:12px 0 0}\n.wb-site .wbi-b403525935a4 .feepage{display:grid;gap:20px;max-width:760px}",
     "scope": "wbi-b403525935a4",
     "texts": [
      {
       "id": "t0",
       "label": "Subheading",
       "value": "Admissions"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admission Procedure"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Admission Eligibility"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Fee Structure"
      },
      {
       "id": "t4",
       "label": "Link",
       "value": "Online Application"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Admission Enquiry"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Book a Campus Visit"
      },
      {
       "id": "t7",
       "label": "Link",
       "value": "Track Application"
      },
      {
       "id": "t8",
       "label": "Subheading",
       "value": "Fee details"
      },
      {
       "id": "t9",
       "label": "Label",
       "value": "Fee"
      },
      {
       "id": "t10",
       "label": "Option",
       "value": "Application fee"
      },
      {
       "id": "t11",
       "label": "Label",
       "value": "Class"
      },
      {
       "id": "t12",
       "label": "Option",
       "value": "Select a class"
      },
      {
       "id": "t13",
       "label": "Option",
       "value": "Pre-KG"
      },
      {
       "id": "t14",
       "label": "Option",
       "value": "LKG"
      },
      {
       "id": "t15",
       "label": "Option",
       "value": "UKG"
      },
      {
       "id": "t16",
       "label": "Option",
       "value": "Class I"
      },
      {
       "id": "t17",
       "label": "Option",
       "value": "Class II"
      },
      {
       "id": "t18",
       "label": "Option",
       "value": "Class III"
      },
      {
       "id": "t19",
       "label": "Option",
       "value": "Class IV"
      },
      {
       "id": "t20",
       "label": "Option",
       "value": "Class V"
      },
      {
       "id": "t21",
       "label": "Option",
       "value": "Class VI"
      },
      {
       "id": "t22",
       "label": "Option",
       "value": "Class VII"
      },
      {
       "id": "t23",
       "label": "Option",
       "value": "Class VIII"
      },
      {
       "id": "t24",
       "label": "Option",
       "value": "Class IX"
      },
      {
       "id": "t25",
       "label": "Option",
       "value": "Class X"
      },
      {
       "id": "t26",
       "label": "Option",
       "value": "Class XI – Science"
      },
      {
       "id": "t27",
       "label": "Option",
       "value": "Class XI – Commerce"
      },
      {
       "id": "t28",
       "label": "Option",
       "value": "Class XI – Humanities"
      },
      {
       "id": "t29",
       "label": "Label",
       "value": "Student name"
      },
      {
       "id": "t30",
       "label": "Label",
       "value": "Application reference"
      },
      {
       "id": "t31",
       "label": "Text",
       "value": "(if you have one)"
      },
      {
       "id": "t32",
       "label": "Paragraph",
       "value": "Total payable"
      },
      {
       "id": "t33",
       "label": "Bold text",
       "value": "₹300"
      },
      {
       "id": "t34",
       "label": "Button",
       "value": "Add to cart and pay"
      },
      {
       "id": "t35",
       "label": "Paragraph",
       "value": "You pay in the cart by UPI, card or net banking. The receipt stays in your Parent Portal."
      },
      {
       "id": "t36",
       "label": "Text",
       "value": "The application fee and the admission fee are separate payments. Pay the admission fee, which includes the registration fee, only after the school has approved the application."
      }
     ],
     "mediaSlots": []
    }
   }
  ],
  "parent-portal": [
   {
    "id": "22bbcfdc-2727-41e4-8800-889cb1075045",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Parent Portal",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><section class=\"pagehero\">\n        <div class=\"wrap\" style=\"position: relative; z-index: 1\">\n          <div class=\"crumb\">\n            <a href=\"/\" data-wb-text-id=\"t0\">Home</a>\n            /\n            <a href=\"/admission-procedure\" data-wb-text-id=\"t1\">Admissions</a>\n          </div>\n          <h1 data-wb-text-id=\"t2\">Parent Portal</h1>\n          <p data-wb-text-id=\"t3\">Applications, documents, fees, visits and messages in one place.</p>\n        </div>\n      </section></main>",
     "css": ".wb-site .wbi-b40352595200{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352595200 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352595200{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352595200 h1{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352595200 h1{font-size: clamp(32px, 5cqw, 54px);}\n.wb-site .wbi-b40352595200 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352595200 a{color: var(--teal);}\n.wb-site .wbi-b40352595200 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352595200 *, .wb-site .wbi-b40352595200 *::before, .wb-site .wbi-b40352595200 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352595200 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n@media print{.wb-site .wbi-b40352595200{background: #fff}}\n.wb-site .wbi-b40352595200 .pagehero{background: var(--navyband);\n  color: #fff;\n  padding: 48px 0 54px;\n  position: relative;\n  overflow: hidden;}\n.wb-site .wbi-b40352595200 .pagehero h1{color: #fff;\n  font-size: clamp(30px, 4cqw, 46px);}\n.wb-site .wbi-b40352595200 .pagehero p{color: #c3d0e3;\n  max-width: 680px;\n  margin: 0;}\n.wb-site .wbi-b40352595200 .pagehero::after{content: \"\";\n  position: absolute;\n  right: -40px;\n  top: -80px;\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background: var(--teal);\n  opacity: 0.4;}\n.wb-site .wbi-b40352595200 .crumb{font-size: 13px;\n  color: #9fb0c8;\n  margin-bottom: 10px;}\n.wb-site .wbi-b40352595200 .crumb a{color: #fff;\n  text-decoration: none;}\n.wb-site .wbi-b40352595200{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}",
     "scope": "wbi-b40352595200",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Home"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Admissions"
      },
      {
       "id": "t2",
       "label": "Heading",
       "value": "Parent Portal"
      },
      {
       "id": "t3",
       "label": "Paragraph",
       "value": "Applications, documents, fees, visits and messages in one place."
      }
     ],
     "mediaSlots": []
    }
   },
   {
    "id": "58fcaa27-5597-4ebc-88c4-1e98f9672a09",
    "type": "imported_html",
    "hidden": false,
    "settings": {
     "background": "default",
     "hideOnMobile": false
    },
    "data": {
     "title": "Hello, Suresh Menon",
     "html": "<main style=\"margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0;min-height:0;height:auto\" data-wb-import-ancestor=\"\"><div class=\"wrap sp-wrap\" data-wb-school-portal=\"\"><div class=\"pbody\">\n<nav class=\"pside\" aria-label=\"Parent Portal\"><a class=\"is-on\" href=\"/parent-portal\" data-wb-text-id=\"t0\">Overview</a><a href=\"/parent-portal\" data-wb-text-id=\"t1\">Aarav Menon</a><a href=\"/parent-portal\" data-wb-text-id=\"t2\">Campus visits</a><a href=\"/parent-portal\" data-wb-text-id=\"t3\">Updates<em data-wb-text-id=\"t4\">1</em></a><a href=\"/account?panel=orders\" data-wb-text-id=\"t5\">Payments</a><a href=\"/account\" data-wb-text-id=\"t6\">Account and log out</a></nav>\n<div class=\"pmain\"><p class=\"info sp-note\" hidden=\"\"></p>\n<div class=\"phead\"><div><h2 data-wb-text-id=\"t7\">Hello, Suresh Menon</h2><p class=\"muted\" data-wb-text-id=\"t8\">Follow your child's admission here.</p></div><a class=\"btn sun\" href=\"/apply-online\" data-wb-text-id=\"t9\">New application</a></div>\n<div class=\"kpis\"><div class=\"kpi\"><span style=\"background:var(--navy)\" data-wb-text-id=\"t10\">A</span><b data-wb-text-id=\"t11\">1</b><small data-wb-text-id=\"t12\">Applications</small></div><div class=\"kpi\"><span style=\"background:#b45309\">!</span><b data-wb-text-id=\"t13\">1</b><small data-wb-text-id=\"t14\">Actions needed</small></div><div class=\"kpi\"><span style=\"background:var(--teal)\">₹</span><b data-wb-text-id=\"t15\">₹750</b><small data-wb-text-id=\"t16\">Fees paid</small></div><div class=\"kpi\"><span style=\"background:#7c3aed\">✉</span><b data-wb-text-id=\"t17\">1</b><small data-wb-text-id=\"t18\">New updates</small></div></div>\n<div class=\"pgrid\"><div class=\"sp-stack\"><div class=\"card child\"><div class=\"ch-top\"><span class=\"av big\" data-wb-text-id=\"t19\">AM</span><div><h3 style=\"margin:0\" data-wb-text-id=\"t20\">Aarav Menon</h3><small class=\"muted\" data-wb-text-id=\"t21\">Class IX · 2027-28 · ENQ-12</small></div><span class=\"pill\" style=\"background:color-mix(in srgb,#b45309 14%,transparent);color:#b45309\" data-wb-text-id=\"t22\">Documents &amp; review</span></div>\n<div class=\"tl\"><div class=\"is-done\"><i>✓</i><b data-wb-text-id=\"t23\">Application submitted</b></div><div class=\"is-current\"><i data-wb-text-id=\"t24\">2</i><b data-wb-text-id=\"t25\">Documents &amp; review</b></div><div class=\"\"><i data-wb-text-id=\"t26\">3</i><b data-wb-text-id=\"t27\">Verification complete</b></div><div class=\"\"><i data-wb-text-id=\"t28\">4</i><b data-wb-text-id=\"t29\">Admission approved</b></div><div class=\"\"><i data-wb-text-id=\"t30\">5</i><b data-wb-text-id=\"t31\">Admission confirmed</b></div></div><p class=\"sp-text\" data-wb-text-id=\"t32\">The admission office is checking the details and documents.</p><div class=\"next\"><span data-wb-text-id=\"t33\">Upload: Transfer certificate</span><a class=\"btn sun sm\" href=\"/parent-portal\" data-wb-text-id=\"t34\">Upload</a></div><div class=\"sp-links\"><a class=\"btn light sm\" href=\"/parent-portal\" data-wb-text-id=\"t35\">Open application</a></div></div>\n<div class=\"card\"><h3 data-wb-text-id=\"t36\">Documents</h3><div class=\"docs\"><div class=\"doc\"><div class=\"sp-grow\"><b data-wb-text-id=\"t37\">Birth certificate</b><br><small class=\"muted\" data-wb-text-id=\"t38\">birth-certificate.pdf</small></div><span class=\"pill\" style=\"background:color-mix(in srgb,#1e8449 14%,transparent);color:#1e8449\" data-wb-text-id=\"t39\">Verified</span></div></div></div>\n<div class=\"card\"><h3 data-wb-text-id=\"t40\">Fees paid</h3><div class=\"payrow\"><span><b data-wb-text-id=\"t41\">Application fee</b><br><small class=\"muted\" data-wb-text-id=\"t42\">12 Jan 2027</small></span><b data-wb-text-id=\"t43\">₹750</b></div></div>\n<div class=\"card\"><h3 data-wb-text-id=\"t44\">Messages and updates</h3><div class=\"sp-msg\"><small class=\"muted\" data-wb-text-id=\"t45\">Admission office · 13 Jan 2027</small><p data-wb-text-id=\"t46\">Please upload: Transfer certificate.</p></div><div class=\"sp-msg is-mine\"><small class=\"muted\" data-wb-text-id=\"t47\">You · 13 Jan 2027</small><p data-wb-text-id=\"t48\">I will send it today.</p></div><div class=\"field\"><textarea rows=\"3\" aria-label=\"Your message\" placeholder=\"Write to the admission office\"></textarea></div></div></div>\n<div class=\"sp-stack\"><div class=\"card\"><h3 data-wb-text-id=\"t49\">Next visit</h3><div class=\"appt\"><div class=\"dt\"><b data-wb-text-id=\"t50\">20</b><small data-wb-text-id=\"t51\">Jan</small></div><div><b data-wb-text-id=\"t52\">Campus visit</b><div class=\"muted\" data-wb-text-id=\"t53\">10:00</div></div></div><a class=\"more\" href=\"/book-campus-visit\" data-wb-text-id=\"t54\">Book a visit</a></div>\n<div class=\"card\"><h3 data-wb-text-id=\"t55\">Updates</h3><div class=\"nt unread\"><small class=\"muted\" data-wb-text-id=\"t56\">13 Jan 2027 · Aarav Menon</small><p data-wb-text-id=\"t57\">Please upload: Transfer certificate.</p></div></div></div></div>\n</div></div></div></main>",
     "css": ".wb-site .wbi-b40352202b89{--navy: #12305a;--teal: #0f8b8d;--sun: #f6b93b;--coral: #ef6f5e;--leaf: #3aa76d;--sky: #dff3f2;--bg: #ffffff;--bg2: #f4f8fb;--card: #ffffff;--ink: #14213d;--muted: #5b6b82;--line: #e3e9f1;--navyband: var(--navy);--hfont: \"Lexend\", system-ui, sans-serif;--bfont: \"Nunito Sans\", system-ui, sans-serif;--r: 16px;--shadow: 0 10px 30px -12px rgba(18, 48, 90, 0.25)}\n.wb-site .wbi-b40352202b89 *{box-sizing: border-box;\n  min-width: 0;}\n.wb-site .wbi-b40352202b89{background: var(--bg);color: var(--ink);font: 16px/1.6 var(--bfont)}\n.wb-site .wbi-b40352202b89 h2, .wb-site .wbi-b40352202b89 h3{font-family: var(--hfont);\n  line-height: 1.12;\n  margin: 0 0 0.5em;\n  letter-spacing: -0.01em;}\n.wb-site .wbi-b40352202b89 h2{font-size: clamp(26px, 3.4cqw, 40px);}\n.wb-site .wbi-b40352202b89 h3{font-size: 20px;}\n.wb-site .wbi-b40352202b89 p{margin: 0 0 1em;}\n.wb-site .wbi-b40352202b89 a{color: var(--teal);}\n.wb-site .wbi-b40352202b89 textarea{font: inherit;\n  color: inherit;}\n.wb-site .wbi-b40352202b89 textarea{font-size: 16px;\n  width: 100%;\n  padding: 11px 13px;\n  border: 1.5px solid var(--line);\n  border-radius: 10px;\n  background: var(--card);}\n.wb-site .wbi-b40352202b89 textarea:focus{outline: none;\n  border-color: var(--teal);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--teal) 25%, transparent);}\n.wb-site .wbi-b40352202b89 :focus-visible{outline: 3px solid var(--sun);\n  outline-offset: 2px;}\n@media (prefers-reduced-motion: reduce){.wb-site .wbi-b40352202b89 *, .wb-site .wbi-b40352202b89 *::before, .wb-site .wbi-b40352202b89 *::after{animation: none !important;\n    transition: none !important;\n    scroll-x-x-behavior: auto !important;}}\n.wb-site .wbi-b40352202b89 .wrap{max-width: 1240px;\n  margin: 0 auto;\n  padding: 0 20px;}\n.wb-site .wbi-b40352202b89 .btn{display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border-radius: 999px;\n  border: 0;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 15px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    transform 0.15s,\n    box-shadow 0.15s,\n    background 0.15s;\n  white-space: nowrap;}\n.wb-site .wbi-b40352202b89 .btn:hover{transform: translateY(-1px);}\n.wb-site .wbi-b40352202b89 .btn.sun{background: var(--sun);\n  color: #1b1b1b;\n  box-shadow: 0 8px 20px -8px rgba(246, 185, 59, 0.8);}\n.wb-site .wbi-b40352202b89 .btn.light{background: var(--bg2);\n  color: var(--ink);\n  border: 1px solid var(--line);}\n.wb-site .wbi-b40352202b89 .btn.sm{min-height: 36px;\n  padding: 6px 14px;\n  font-size: 13px;}\n.wb-site .wbi-b40352202b89 .card{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  padding: 22px;}\n.wb-site .wbi-b40352202b89 .muted{color: var(--muted);}\n.wb-site .wbi-b40352202b89 .pill{display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 3px 10px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;}\n.wb-site .wbi-b40352202b89 .field{margin-bottom: 14px;}\n.wb-site .wbi-b40352202b89 [hidden]{display: none !important;}\n@media print{.wb-site .wbi-b40352202b89 .pside, .wb-site .wbi-b40352202b89 .btn, .wb-site .wbi-b40352202b89 .more{display: none !important;}\n.wb-site .wbi-b40352202b89 .pmain{padding: 0;}\n.wb-site .wbi-b40352202b89{background: #fff}}\n.wb-site .wbi-b40352202b89 .more{font-weight: 800;\n  color: var(--teal);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 14px;}\n.wb-site .wbi-b40352202b89 .info{background: var(--bg2);\n  border-radius: 14px;\n  padding: 16px 18px;\n  border-left: 4px solid var(--sun);\n  font-size: 15px;\n  margin: 18px 0;}\n.wb-site .wbi-b40352202b89 .child .ch-top > div{min-width: 150px;}\n.wb-site .wbi-b40352202b89 .av{width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: var(--teal);\n  color: #fff;\n  display: grid;\n  place-items: center;\n  font-weight: 800;\n  font-family: var(--hfont);\n  font-size: 14px;\n  flex: none;}\n.wb-site .wbi-b40352202b89 .av.big{width: 52px;\n  height: 52px;\n  font-size: 18px;}\n.wb-site .wbi-b40352202b89 .pbody{display: grid;\n  grid-template-columns: 250px minmax(0, 1fr);\n  max-width: 1400px;\n  margin: 0 auto;}\n.wb-site .wbi-b40352202b89 .pside{padding: 20px 12px;\n  position: sticky;\n  top: 68px;\n  align-self: start;\n  display: grid;\n  gap: 2px;}\n.wb-site .wbi-b40352202b89 .pside a{display: flex;\n  gap: 10px;\n  align-items: center;\n  padding: 11px 14px;\n  border-radius: 12px;\n  color: var(--ink);\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 14.5px;\n  min-height: 44px;}\n.wb-site .wbi-b40352202b89 .pside a:hover{background: var(--card);}\n.wb-site .wbi-b40352202b89 .pside em{margin-left: auto;\n  font-style: normal;\n  background: var(--coral);\n  color: #fff;\n  font-size: 11px;\n  border-radius: 9px;\n  padding: 1px 7px;}\n.wb-site .wbi-b40352202b89 .pmain{padding: 24px clamp(16px, 3cqw, 36px) 100px;}\n.wb-site .wbi-b40352202b89 .phead{display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 16px;\n  flex-wrap: wrap;\n  margin-bottom: 20px;}\n.wb-site .wbi-b40352202b89 .phead p{margin: 0;}\n.wb-site .wbi-b40352202b89 .kpis{display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 14px;\n  margin-bottom: 22px;}\n.wb-site .wbi-b40352202b89 .kpi{background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 16px;\n  padding: 16px;\n  display: grid;\n  grid-template-columns: 44px 1fr;\n  column-gap: 12px;\n  align-items: center;}\n.wb-site .wbi-b40352202b89 .kpi span{grid-row: span 2;\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  color: #fff;\n  display: grid;\n  place-items: center;}\n.wb-site .wbi-b40352202b89 .kpi b{font-family: var(--hfont);\n  font-size: 24px;\n  line-height: 1.1;}\n.wb-site .wbi-b40352202b89 .kpi small{color: var(--muted);\n  font-weight: 700;}\n.wb-site .wbi-b40352202b89 .pgrid{display: grid;\n  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);\n  gap: 18px;}\n.wb-site .wbi-b40352202b89 .child .ch-top{display: flex;\n  gap: 14px;\n  align-items: center;\n  margin-bottom: 18px;\n  flex-wrap: wrap;}\n.wb-site .wbi-b40352202b89 .next{display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n  background: var(--bg2);\n  border-radius: 12px;\n  padding: 12px 14px;\n  margin: 16px 0 8px;}\n.wb-site .wbi-b40352202b89 .next span{display: flex;\n  gap: 8px;\n  align-items: center;\n  color: var(--ink);}\n.wb-site .wbi-b40352202b89 .tl{display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: 4px;\n  text-align: center;}\n.wb-site .wbi-b40352202b89 .tl div{position: relative;\n  font-size: 12.5px;\n  color: var(--muted);}\n.wb-site .wbi-b40352202b89 .tl i{display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  margin: 0 auto 6px;\n  border-radius: 50%;\n  border: 2.5px solid var(--line);\n  background: var(--card);\n  font-style: normal;\n  font-weight: 800;\n  position: relative;\n  z-index: 1;}\n.wb-site .wbi-b40352202b89 .tl div:not(:last-child)::after{content: \"\";\n  position: absolute;\n  top: 16px;\n  left: calc(50% + 17px);\n  right: calc(-50% + 17px);\n  height: 3px;\n  background: var(--line);}\n.wb-site .wbi-b40352202b89 .tl b{font-weight: 700;}\n.wb-site .wbi-b40352202b89 .appt{display: flex;\n  gap: 14px;\n  align-items: center;}\n.wb-site .wbi-b40352202b89 .appt .dt{width: 56px;\n  height: 60px;\n  border-radius: 12px;\n  background: var(--sun);\n  color: #1b1b1b;\n  display: grid;\n  place-items: center;\n  text-align: center;\n  line-height: 1;\n  padding: 6px;\n  flex: none;}\n.wb-site .wbi-b40352202b89 .appt .dt b{font-size: 22px;\n  font-family: var(--hfont);}\n.wb-site .wbi-b40352202b89 .appt .dt small{font-weight: 800;\n  font-size: 12px;}\n.wb-site .wbi-b40352202b89 .nt{border-bottom: 1px solid var(--line);\n  padding: 10px 0;}\n.wb-site .wbi-b40352202b89 .nt:last-of-type{border: 0;}\n.wb-site .wbi-b40352202b89 .nt p{margin: 2px 0 0;\n  font-size: 14.5px;}\n.wb-site .wbi-b40352202b89 .nt.unread p{font-weight: 800;}\n.wb-site .wbi-b40352202b89 .nt.unread small::before{content: \"● \";\n  color: var(--coral);}\n.wb-site .wbi-b40352202b89 .docs{display: grid;\n  gap: 8px;}\n.wb-site .wbi-b40352202b89 .doc{display: flex;\n  gap: 12px;\n  align-items: center;\n  padding: 12px;\n  border: 1px solid var(--line);\n  border-radius: 12px;\n  flex-wrap: wrap;}\n.wb-site .wbi-b40352202b89 .payrow{display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--line);}\n@container wb-site (max-width: 1000px){.wb-site .wbi-b40352202b89 .pgrid{grid-template-columns: 1fr;}\n.wb-site .wbi-b40352202b89 .kpis{grid-template-columns: repeat(2, minmax(0, 1fr));}}\n@container wb-site (max-width: 820px){.wb-site .wbi-b40352202b89 .pbody{grid-template-columns: 1fr;}\n.wb-site .wbi-b40352202b89 .pside{position: sticky;\n    top: 68px;\n    z-index: 50;\n    display: flex;\n    overflow-x: auto;\n    padding: 8px 12px;\n    background: var(--bg2);\n    border-bottom: 1px solid var(--line);}\n.wb-site .wbi-b40352202b89 .pside a{flex: none;\n    font-size: 13.5px;\n    padding: 8px 12px;}}\n@container wb-site (max-width: 520px){.wb-site .wbi-b40352202b89 .tl{font-size: 11px;}\n.wb-site .wbi-b40352202b89 .tl b{display: none;}}\n.wb-site .wbi-b40352202b89{color-scheme:light;--hfont:\"Lexend Variable\",\"Lexend\",system-ui,sans-serif;--bfont:\"Nunito Variable\",\"Nunito\",system-ui,sans-serif}\n.wb-site .wbi-b40352202b89 .tl div.is-done i{background:var(--teal);border-color:var(--teal);color:#fff}\n.wb-site .wbi-b40352202b89 .tl div.is-current i{background:var(--sun);border-color:var(--sun);color:#111}\n.wb-site .wbi-b40352202b89 .sp-wrap{padding-block:28px 70px}\n.wb-site .wbi-b40352202b89 .sp-wrap .pbody{gap:22px}\n.wb-site .wbi-b40352202b89 .sp-wrap{scroll-margin-top:130px}\n.wb-site .wbi-b40352202b89 .sp-wrap .pside{top:150px;padding:0}\n.wb-site .wbi-b40352202b89 .sp-wrap .pside a.is-on{background:var(--navy);color:#fff}\n.wb-site .wbi-b40352202b89 .sp-wrap .pmain{padding:0;min-width:0}\n.wb-site .wbi-b40352202b89 .sp-wrap .pgrid{align-items:start}\n.wb-site .wbi-b40352202b89 .sp-wrap .phead h2{margin:0 0 4px;font-size:clamp(24px,2.6cqw,32px)}\n.wb-site .wbi-b40352202b89 .sp-wrap .phead p{margin:0}\n.wb-site .wbi-b40352202b89 .sp-wrap .tl .is-done::after{background:var(--teal)}\n@container wb-site (max-width:520px){.wb-site .wbi-b40352202b89 .tl .is-current b{display:block}}\n.wb-site .wbi-b40352202b89 .sp-wrap .pside{scrollbar-width:none}\n.wb-site .wbi-b40352202b89 .sp-stack{display:grid;gap:18px;align-content:start;min-width:0}\n.wb-site .wbi-b40352202b89 .sp-text{margin:16px 0 8px}\n.wb-site .wbi-b40352202b89 .sp-links{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}\n.wb-site .wbi-b40352202b89 .sp-grow{flex:1;min-width:160px;overflow-wrap:anywhere}\n.wb-site .wbi-b40352202b89 .sp-note{margin:0 0 18px;font-weight:700}\n.wb-site .wbi-b40352202b89 .sp-note[hidden]{display:none}\n.wb-site .wbi-b40352202b89 .sp-note.is-bad{border-color:#b91c1c;color:#b91c1c}\n.wb-site .wbi-b40352202b89 .sp-msg{background:var(--bg2);border-radius:12px;padding:10px 14px;margin:0 40px 10px 0;overflow-wrap:anywhere}\n.wb-site .wbi-b40352202b89 .sp-msg p{margin:2px 0 0;white-space:pre-line}\n.wb-site .wbi-b40352202b89 .sp-msg.is-mine{margin:0 0 10px 40px;background:color-mix(in srgb,var(--teal) 12%,transparent)}\n@container wb-site (max-width:820px){.wb-site .wbi-b40352202b89 .sp-wrap .pside{position:static;margin-inline:-4px;padding:4px}}",
     "scope": "wbi-b40352202b89",
     "texts": [
      {
       "id": "t0",
       "label": "Link",
       "value": "Overview"
      },
      {
       "id": "t1",
       "label": "Link",
       "value": "Aarav Menon"
      },
      {
       "id": "t2",
       "label": "Link",
       "value": "Campus visits"
      },
      {
       "id": "t3",
       "label": "Link",
       "value": "Updates"
      },
      {
       "id": "t4",
       "label": "Text",
       "value": "1"
      },
      {
       "id": "t5",
       "label": "Link",
       "value": "Payments"
      },
      {
       "id": "t6",
       "label": "Link",
       "value": "Account and log out"
      },
      {
       "id": "t7",
       "label": "Heading",
       "value": "Hello, Suresh Menon"
      },
      {
       "id": "t8",
       "label": "Paragraph",
       "value": "Follow your child's admission here."
      },
      {
       "id": "t9",
       "label": "Link",
       "value": "New application"
      },
      {
       "id": "t10",
       "label": "Text",
       "value": "A"
      },
      {
       "id": "t11",
       "label": "Bold text",
       "value": "1"
      },
      {
       "id": "t12",
       "label": "Small text",
       "value": "Applications"
      },
      {
       "id": "t13",
       "label": "Bold text",
       "value": "1"
      },
      {
       "id": "t14",
       "label": "Small text",
       "value": "Actions needed"
      },
      {
       "id": "t15",
       "label": "Bold text",
       "value": "₹750"
      },
      {
       "id": "t16",
       "label": "Small text",
       "value": "Fees paid"
      },
      {
       "id": "t17",
       "label": "Bold text",
       "value": "1"
      },
      {
       "id": "t18",
       "label": "Small text",
       "value": "New updates"
      },
      {
       "id": "t19",
       "label": "Text",
       "value": "AM"
      },
      {
       "id": "t20",
       "label": "Subheading",
       "value": "Aarav Menon"
      },
      {
       "id": "t21",
       "label": "Small text",
       "value": "Class IX · 2027-28 · ENQ-12"
      },
      {
       "id": "t22",
       "label": "Text",
       "value": "Documents & review"
      },
      {
       "id": "t23",
       "label": "Bold text",
       "value": "Application submitted"
      },
      {
       "id": "t24",
       "label": "Text",
       "value": "2"
      },
      {
       "id": "t25",
       "label": "Bold text",
       "value": "Documents & review"
      },
      {
       "id": "t26",
       "label": "Text",
       "value": "3"
      },
      {
       "id": "t27",
       "label": "Bold text",
       "value": "Verification complete"
      },
      {
       "id": "t28",
       "label": "Text",
       "value": "4"
      },
      {
       "id": "t29",
       "label": "Bold text",
       "value": "Admission approved"
      },
      {
       "id": "t30",
       "label": "Text",
       "value": "5"
      },
      {
       "id": "t31",
       "label": "Bold text",
       "value": "Admission confirmed"
      },
      {
       "id": "t32",
       "label": "Paragraph",
       "value": "The admission office is checking the details and documents."
      },
      {
       "id": "t33",
       "label": "Text",
       "value": "Upload: Transfer certificate"
      },
      {
       "id": "t34",
       "label": "Link",
       "value": "Upload"
      },
      {
       "id": "t35",
       "label": "Link",
       "value": "Open application"
      },
      {
       "id": "t36",
       "label": "Subheading",
       "value": "Documents"
      },
      {
       "id": "t37",
       "label": "Bold text",
       "value": "Birth certificate"
      },
      {
       "id": "t38",
       "label": "Small text",
       "value": "birth-certificate.pdf"
      },
      {
       "id": "t39",
       "label": "Text",
       "value": "Verified"
      },
      {
       "id": "t40",
       "label": "Subheading",
       "value": "Fees paid"
      },
      {
       "id": "t41",
       "label": "Bold text",
       "value": "Application fee"
      },
      {
       "id": "t42",
       "label": "Small text",
       "value": "12 Jan 2027"
      },
      {
       "id": "t43",
       "label": "Bold text",
       "value": "₹750"
      },
      {
       "id": "t44",
       "label": "Subheading",
       "value": "Messages and updates"
      },
      {
       "id": "t45",
       "label": "Small text",
       "value": "Admission office · 13 Jan 2027"
      },
      {
       "id": "t46",
       "label": "Paragraph",
       "value": "Please upload: Transfer certificate."
      },
      {
       "id": "t47",
       "label": "Small text",
       "value": "You · 13 Jan 2027"
      },
      {
       "id": "t48",
       "label": "Paragraph",
       "value": "I will send it today."
      },
      {
       "id": "t49",
       "label": "Subheading",
       "value": "Next visit"
      },
      {
       "id": "t50",
       "label": "Bold text",
       "value": "20"
      },
      {
       "id": "t51",
       "label": "Small text",
       "value": "Jan"
      },
      {
       "id": "t52",
       "label": "Bold text",
       "value": "Campus visit"
      },
      {
       "id": "t53",
       "label": "Text",
       "value": "10:00"
      },
      {
       "id": "t54",
       "label": "Link",
       "value": "Book a visit"
      },
      {
       "id": "t55",
       "label": "Subheading",
       "value": "Updates"
      },
      {
       "id": "t56",
       "label": "Small text",
       "value": "13 Jan 2027 · Aarav Menon"
      },
      {
       "id": "t57",
       "label": "Paragraph",
       "value": "Please upload: Transfer certificate."
      }
     ],
     "mediaSlots": []
    }
   }
  ]
 }
};

export const SCHOOL_DESIGN = JSON.parse(JSON.stringify(DESIGN).replaceAll("{{SCHOOL_ASSETS}}", ASSETS)) as { header: TemplateHeader; footer: TemplateFooter; blocks: Blocks };
