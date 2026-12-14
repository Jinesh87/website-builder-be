import { prisma } from "../../../config/prisma.js";
import { applyTranslations } from "../../site-languages/services/translatable-text.js";
import { siteLanguage } from "../../site-languages/site-languages.types.js";
import type { PublishSnapshot } from "../types/website.types.js";

/** The language a live page is shown in, and how to reach the same page in the site's other languages. */
export type LiveLanguage = {
  /** html lang, e.g. "hi". */
  code: string;
  /** URL prefix of this language: "" for the main language, "/hi" otherwise. */
  prefix: string;
  /** The page path without the language prefix. */
  slug: string;
  /** The published content, translated into this language where translations exist. */
  snapshot: PublishSnapshot;
  /** hreflang links, so search engines know the page's other languages. */
  headTags: (origin: string, pagePath: string) => string;
  /** The visitor's language switcher; links are left as given, so add the local base path here. */
  switcher: (basePath: string, pagePath: string) => string;
};

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** "/about" in a language: "/hi/about"; the home page is "/hi", or "" for the main language (like the canonical URL). */
function pathIn(prefix: string, pagePath: string): string {
  return pagePath === "/" ? prefix : `${prefix}${pagePath}`;
}

/** URL prefixes of every language a live site is shown in: "" for the main language, then "/hi" and so on. */
export async function liveLanguagePrefixes(websiteId: string): Promise<string[]> {
  const config = await prisma.siteLanguageConfig.findUnique({
    where: { websiteId },
    select: { languages: true, website: { select: { client: { select: { languagesFeatureEnabled: true } } } } },
  });
  const languages = config?.website.client.languagesFeatureEnabled ? config.languages : [];
  return ["", ...languages.map((code) => `/${code}`)];
}

/**
 * Splits a language prefix off the requested path (`/hi/about` → Hindi, `/about`) when the site has
 * that language, and translates the snapshot. Sites without extra languages are returned unchanged.
 */
export async function resolveLiveLanguage(websiteId: string, path: string, snapshot: PublishSnapshot): Promise<LiveLanguage> {
  const config = await prisma.siteLanguageConfig.findUnique({
    where: { websiteId },
    select: { mainLanguage: true, languages: true, website: { select: { client: { select: { languagesFeatureEnabled: true } } } } },
  });
  const languages = config?.website.client.languagesFeatureEnabled ? config.languages : [];
  const main = config?.mainLanguage ?? snapshot.site?.language ?? "en";
  if (!languages.length) {
    return { code: main, prefix: "", slug: path, snapshot, headTags: () => "", switcher: () => "" };
  }

  const [, first = "", ...rest] = path.split("/");
  const code = languages.includes(first) ? first : main;
  const prefix = code === main ? "" : `/${code}`;
  const slug = prefix ? `/${rest.join("/")}`.replace(/\/+$/, "") || "/" : path;

  let translated = snapshot;
  if (prefix) {
    const rows = await prisma.siteTranslation.findMany({ where: { websiteId, language: code }, select: { source: true, text: true } });
    translated = applyTranslations(snapshot, new Map(rows.map((row) => [row.source, row.text])));
  }

  const all = [main, ...languages];
  const prefixOf = (language: string) => (language === main ? "" : `/${language}`);
  return {
    code,
    prefix,
    slug,
    snapshot: translated,
    headTags: (origin, pagePath) =>
      [
        ...all.map(
          (language) =>
            `<link rel="alternate" hreflang="${language}" href="${escapeHtml(`${origin}${pathIn(prefixOf(language), pagePath)}`)}" />`,
        ),
        `<link rel="alternate" hreflang="x-default" href="${escapeHtml(`${origin}${pathIn("", pagePath)}`)}" />`,
      ].join("\n    "),
    switcher: (basePath, pagePath) =>
      languageSwitcher(all, code, (language) => `${basePath}${pathIn(prefixOf(language), pagePath)}` || "/"),
  };
}

/**
 * A small "language ▾" menu. On wider screens it moves itself into the header's button area when the
 * design has a visible one; on phones (crowded headers) and other designs it floats in the bottom-left
 * corner, away from the chat button on the right.
 */
function languageSwitcher(codes: string[], current: string, href: (code: string) => string): string {
  const label = (code: string) => siteLanguage(code)?.nativeName ?? code;
  const items = codes
    .map(
      (code) =>
        `<li><a href="${escapeHtml(href(code))}" hreflang="${code}" lang="${code}"${code === current ? ' aria-current="true"' : ""}>${escapeHtml(label(code))}</a></li>`,
    )
    .join("");
  return `<details class="wb-lang" data-wb-lang>
      <summary aria-label="Change language"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg><span>${escapeHtml(label(current))}</span></summary>
      <ul>${items}</ul>
    </details>
    <style>${SWITCHER_CSS}</style>
    <script>${SWITCHER_SCRIPT}</script>`;
}

const SWITCHER_CSS = [
  ".wb-lang{position:fixed;left:16px;bottom:16px;z-index:2147482000;font-family:inherit;font-size:14px;font-weight:500;line-height:1.2;color:var(--color-text,#111)}",
  ".wb-lang.in-header{position:relative;left:auto;bottom:auto;z-index:50}",
  "body:has([data-wb-menu]:not([hidden])) .wb-lang:not(.in-header){display:none}",
  ".wb-lang summary{list-style:none;display:flex;align-items:center;gap:6px;cursor:pointer;padding:8px 12px;border-radius:999px;border:1px solid rgba(0,0,0,.12);background:var(--color-background,#fff);box-shadow:0 4px 14px rgba(0,0,0,.12)}",
  ".wb-lang.in-header summary{box-shadow:none;padding:6px 10px}",
  ".wb-lang summary::-webkit-details-marker{display:none}",
  ".wb-lang ul{position:absolute;left:0;bottom:calc(100% + 6px);margin:0;padding:6px;list-style:none;min-width:150px;border-radius:12px;border:1px solid rgba(0,0,0,.1);background:var(--color-background,#fff);box-shadow:0 10px 30px rgba(0,0,0,.15)}",
  ".wb-lang.in-header ul{bottom:auto;top:calc(100% + 6px);left:auto;right:0}",
  ".wb-lang a{display:block;font:inherit;padding:8px 10px;border-radius:8px;color:inherit;text-decoration:none}",
  ".wb-lang a:hover{background:rgba(0,0,0,.06)}",
  '.wb-lang a[aria-current="true"]{font-weight:700}',
].join("");

/** Puts the menu in the first visible header button area on wider screens; re-checked on resize. */
const SWITCHER_SCRIPT = `(function(){var el=document.querySelector("[data-wb-lang]");if(!el)return;var site=document.querySelector(".wb-site");if(site)el.style.fontFamily=getComputedStyle(site).fontFamily;var home=el.parentNode,next=el.nextSibling;var spots=["header .wb-header-actions","header .wb-actions-right","header .wb-header-dock-actions","header .wb-stacked-actions","header .wb-side-actions","header .wb-header-cta"];function visible(n){var r=n.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(n).visibility!=="hidden";}function place(){var spot=null;if(window.innerWidth>=768)for(var i=0;i<spots.length&&!spot;i++){var list=document.querySelectorAll(spots[i]);for(var j=0;j<list.length;j++){if(visible(list[j])){spot=list[j];break;}}}if(spot){if(el.parentNode!==spot)spot.insertBefore(el,spot.firstChild);el.classList.add("in-header");}else{if(el.parentNode!==home)home.insertBefore(el,next);el.classList.remove("in-header");}}place();var t;window.addEventListener("resize",function(){clearTimeout(t);t=setTimeout(place,150);});document.addEventListener("click",function(e){if(el.open&&!el.contains(e.target))el.open=false;});})();`;
