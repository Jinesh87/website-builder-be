/**
 * Phone app (installable PWA) for a published site: head tags, the web app manifest and the service worker.
 *
 * The service worker stores nothing on the phone: pages, cart, checkout and prices always come fresh from the
 * internet; only when the phone is offline does it show a small "You're offline" page. When the owner turns the
 * app off, /sw.js serves a worker that removes itself, so phones that installed it are cleaned up on their own.
 */
import { env } from "../../../config/env.js";
import type { SiteAppSettings, ThemeSettings } from "../types/site-content.types.js";
import { absolute, mimeTypeOf } from "./live-site-favicon.js";

export type AppSite = {
  name: string;
  businessName?: string | null;
  logo?: { id: string; mimeType: string } | null;
};

type Theme = Pick<ThemeSettings, "app" | "favicon" | "colors"> | null | undefined;

/** The app settings when the owner switched the app on, else null. */
export function enabledApp(theme: Theme): SiteAppSettings | null {
  return theme?.app?.enabled === true ? theme.app : null;
}

function escapeAttr(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** JSON that is safe inside an inline <script>. */
function scriptJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

const appName = (app: SiteAppSettings, site: AppSite) =>
  (app.name?.trim() || site.businessName?.trim() || site.name).slice(0, 45);
/** Name under the icon: the owner's short name, else as many whole words of the app name as fit in 12 letters. */
function appShortName(app: SiteAppSettings, site: AppSite): string {
  const own = app.shortName?.trim();
  if (own) return own.slice(0, 12);
  const name = appName(app, site);
  let short = "";
  for (const word of name.split(/\s+/)) {
    const next = short ? `${short} ${word}` : word;
    if (next.length > 12) break;
    short = next;
  }
  return short || name.slice(0, 12);
}
const appColor = (app: SiteAppSettings, theme: Theme) => app.themeColor?.trim() || theme?.colors?.primary || "#111111";

/** Home-screen icon: the app icon, else the favicon, else the website logo. */
async function appIcon(app: SiteAppSettings, theme: Theme, site: AppSite): Promise<{ url: string; type: string } | null> {
  const own = app.icon?.url?.trim() || theme?.favicon?.url?.trim();
  if (own) return { url: absolute(own), type: (await mimeTypeOf(own)) ?? "image/png" };
  if (site.logo) return { url: `${env.API_PUBLIC_URL}/api/media/files/${site.logo.id}`, type: site.logo.mimeType };
  return null;
}

/** Registers the service worker; shows "Install app" (Android/Chrome) or the "Add to Home Screen" hint (iPhone). */
const INSTALL_SCRIPT = `(function(c){
if(!("serviceWorker" in navigator))return;
window.addEventListener("load",function(){navigator.serviceWorker.register(c.sw,{scope:c.scope}).catch(function(){});});
if(!c.button)return;
if((window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone)return;
var KEY="wb-app-hint-closed";try{if(localStorage.getItem(KEY))return;}catch(e){}
var shown=null;
function bar(text,label,onClick){
if(shown)shown.remove();
var el=document.createElement("div");el.setAttribute("data-wb-app-install","");
el.style.cssText="position:fixed;left:12px;right:12px;bottom:16px;margin:0 auto;width:max-content;box-sizing:border-box;z-index:2147483000;display:flex;align-items:center;gap:10px;max-width:calc(100% - 24px);padding:10px 12px 10px 16px;border-radius:999px;background:#fff;color:#111;box-shadow:0 6px 24px rgba(0,0,0,.18);font:500 14px/1.3 system-ui,sans-serif";
var t=document.createElement("span");t.textContent=text;el.appendChild(t);
if(label){var b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="border:0;border-radius:999px;padding:8px 14px;background:"+c.color+";color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer";b.onclick=onClick;el.appendChild(b);}
var x=document.createElement("button");x.type="button";x.setAttribute("aria-label","Close");x.textContent="\\u00d7";x.style.cssText="border:0;background:none;font-size:20px;line-height:1;color:#666;cursor:pointer;padding:0 4px";
x.onclick=function(){el.remove();try{localStorage.setItem(KEY,"1");}catch(e){}};el.appendChild(x);
document.body.appendChild(el);shown=el;}
var deferred=null;
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;
bar("Get the "+c.name+" app","Install",function(){if(!deferred)return;deferred.prompt();deferred=null;if(shown)shown.remove();});});
window.addEventListener("appinstalled",function(){if(shown)shown.remove();});
var ua=navigator.userAgent;
if(/iphone|ipad|ipod/i.test(ua)&&/safari/i.test(ua)&&!/crios|fxios|edgios/i.test(ua)){
setTimeout(function(){bar("Install this app: tap Share, then \\u201cAdd to Home Screen\\u201d");},2500);}
})`;

/** Head tags for an app-enabled site; empty when the app is off. `basePath` is "/live/<subdomain>" in preview. */
export async function appHeadTags(theme: Theme, site: AppSite, basePath = ""): Promise<string> {
  const app = enabledApp(theme);
  if (!app) return "";
  const name = appName(app, site);
  const color = appColor(app, theme);
  const icon = await appIcon(app, theme, site);
  const config = {
    sw: `${basePath}/sw.js`,
    scope: `${basePath}/`,
    button: app.installButton !== false,
    name,
    color,
  };
  return [
    `<link rel="manifest" href="${escapeAttr(`${basePath}/manifest.webmanifest`)}" />`,
    `<meta name="theme-color" content="${escapeAttr(color)}" />`,
    `<meta name="mobile-web-app-capable" content="yes" />`,
    `<meta name="apple-mobile-web-app-capable" content="yes" />`,
    `<meta name="apple-mobile-web-app-title" content="${escapeAttr(appShortName(app, site))}" />`,
    icon && /^image\/(png|jpeg)$/.test(icon.type) ? `<link rel="apple-touch-icon" href="${escapeAttr(icon.url)}" />` : "",
    `<script>${INSTALL_SCRIPT}(${scriptJson(config)});</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
}

/** The web app manifest, or null when the app is off. */
export async function appManifest(theme: Theme, site: AppSite, basePath = ""): Promise<Record<string, unknown> | null> {
  const app = enabledApp(theme);
  if (!app) return null;
  const icon = await appIcon(app, theme, site);
  const start = `${basePath}/`;
  return {
    id: start,
    name: appName(app, site),
    short_name: appShortName(app, site),
    start_url: start,
    scope: start,
    display: "standalone",
    background_color: theme?.colors?.background || "#ffffff",
    theme_color: appColor(app, theme),
    icons: icon
      ? ["192x192", "512x512"].map((sizes) => ({ src: icon.url, sizes, type: icon.type, purpose: "any" }))
      : [],
  };
}

const OFFLINE_PAGE = (name: string) =>
  `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeAttr(name)}</title></head>` +
  `<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;text-align:center;padding:24px;box-sizing:border-box">` +
  `<div><h1 style="font-size:20px;margin:0 0 8px">You're offline</h1><p style="margin:0 0 16px;color:#555">Check your internet connection and try again.</p>` +
  `<button onclick="location.reload()" style="border:0;border-radius:999px;padding:10px 18px;background:#111;color:#fff;font:600 14px system-ui">Try again</button></div></body></html>`;

/** Service worker for an app-enabled site: no storage, pages always from the network, offline page as fallback. */
export function appServiceWorker(name: string): string {
  return `// Phone app helper. Nothing is stored on the phone: pages, cart and prices always load fresh.
const OFFLINE = ${JSON.stringify(OFFLINE_PAGE(name))};
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;
  event.respondWith(
    fetch(event.request).catch(
      () => new Response(OFFLINE, { headers: { "Content-Type": "text/html; charset=utf-8" } }),
    ),
  );
});
`;
}

/** Served when the app is off: removes itself from phones that installed it earlier. */
export const APP_REMOVER_WORKER = `// The phone app is switched off for this site: remove this helper.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.registration.unregister()));
`;

/** The manifest (or null when off) and the service worker text for a published site. */
export async function appFiles(theme: Theme, site: AppSite, basePath = "") {
  const app = enabledApp(theme);
  return {
    manifest: await appManifest(theme, site, basePath),
    worker: app ? appServiceWorker(appName(app, site)) : APP_REMOVER_WORKER,
  };
}
