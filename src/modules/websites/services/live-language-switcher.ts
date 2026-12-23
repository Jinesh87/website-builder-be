import { siteLanguage } from "../../site-languages/site-languages.types.js";
import type { LanguageButtonSettings } from "../types/site-content.types.js";

/** One language in the visitor's menu. */
type SwitcherItem = { code: string; name: string; href: string };

type SwitcherConfig = {
  current: string;
  position: NonNullable<LanguageButtonSettings["position"]>;
  label: NonNullable<LanguageButtonSettings["label"]>;
  icon: boolean;
  items: SwitcherItem[];
};

/** JSON that is safe inside a <script> element. */
function scriptJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}

/**
 * The visitor's language menu. The page carries the languages as data; a small script builds the
 * menu where the owner chose (header, floating corner, footer) and fills every "Language switcher"
 * block on the page. Links are left as given, so the caller adds the local base path.
 */
export function languageSwitcher(
  codes: string[],
  current: string,
  href: (code: string) => string,
  settings: LanguageButtonSettings | undefined,
): string {
  const config: SwitcherConfig = {
    current,
    position: settings?.position ?? "auto",
    label: settings?.label ?? "name",
    icon: settings?.icon !== false,
    items: codes.map((code) => ({ code, name: siteLanguage(code)?.nativeName ?? code, href: href(code) })),
  };
  return `<script type="application/json" data-wb-lang-data>${scriptJson(config)}</script>
    <style>${SWITCHER_CSS}</style>
    <script>${SWITCHER_SCRIPT}</script>`;
}

const SWITCHER_CSS = [
  ".wb-lang{position:fixed;left:16px;bottom:16px;z-index:2147482000;font-family:inherit;font-size:14px;font-weight:500;line-height:1.2;color:var(--color-text,#111)}",
  ".wb-lang.is-right{left:auto;right:16px}",
  ".wb-lang.is-right.above-chat{bottom:92px}",
  ".wb-lang.in-header,.wb-lang.in-slot{position:relative;left:auto;right:auto;bottom:auto;z-index:50;color:inherit}",
  "body:has([data-wb-menu]:not([hidden])) .wb-lang.is-floating{display:none}",
  ".wb-lang summary{list-style:none;display:flex;align-items:center;gap:6px;cursor:pointer;padding:8px 12px;border-radius:999px;border:1px solid rgba(0,0,0,.12);background:var(--color-background,#fff);box-shadow:0 4px 14px rgba(0,0,0,.12)}",
  ".wb-lang.in-header summary,.wb-lang.in-slot summary{box-shadow:none;padding:6px 10px;background:transparent;border-color:currentColor;border-color:color-mix(in srgb,currentColor 25%,transparent)}",
  ".wb-lang summary::-webkit-details-marker{display:none}",
  ".wb-lang ul{position:absolute;left:0;bottom:calc(100% + 6px);margin:0;padding:6px;list-style:none;min-width:150px;border-radius:12px;border:1px solid rgba(0,0,0,.1);background:var(--color-background,#fff);color:var(--color-text,#111);box-shadow:0 10px 30px rgba(0,0,0,.15)}",
  ".wb-lang.is-right ul,.wb-lang.in-header ul{left:auto;right:0}",
  ".wb-lang.in-header ul,.wb-lang.in-slot ul{bottom:auto;top:calc(100% + 6px)}",
  ".wb-lang a{display:block;font:inherit;padding:8px 10px;border-radius:8px;color:inherit;text-decoration:none}",
  ".wb-lang a:hover{background:rgba(0,0,0,.06)}",
  '.wb-lang a[aria-current="true"],.wb-lang-inline a[aria-current="true"]{font-weight:700;text-decoration:underline;text-underline-offset:3px}',
  ".wb-lang-inline{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;font-size:14px;line-height:1.4}",
  ".wb-lang-inline a{color:inherit;text-decoration:none;opacity:.85}",
  ".wb-lang-inline a:hover{opacity:1;text-decoration:underline}",
  ".wb-lang-inline .wb-lang-sep{opacity:.4}",
  ".wb-lang-inline svg{opacity:.7}",
  ".wb-lang.in-imported{margin-inline-start:12px;align-self:center}",
  // Imported sites bring their own list and link styles; the menu keeps its look inside them.
  ".wb-lang ul,.wb-lang li{list-style:none!important;margin:0!important}",
  ".wb-lang li{padding:0!important;display:block!important;background:none!important;border:0!important}",
  ".wb-lang li::before,.wb-lang li::marker{content:none!important}",
  ".wb-lang ul a{display:block!important;color:inherit!important;text-decoration:none!important;background:none;padding:8px 10px!important;font-family:inherit!important;font-size:inherit!important;font-weight:inherit}",
  ".wb-lang summary span{color:inherit!important;font-family:inherit!important}",
  ".wb-lang-li{list-style:none!important;display:flex!important;align-items:center;padding:0!important;margin:0!important;background:none!important;border:0!important}",
  ".wb-lang-li::before,.wb-lang-li::marker{content:none!important}",
  ".wb-lang-footer{display:flex;justify-content:center;padding:14px 16px}",
  ".wb-lang-in-menu{padding:16px 20px;border-top:1px solid rgba(0,0,0,.08)}",
].join("");

/**
 * Builds the menu from the page's language data. Positions: "auto" sits in the header's button area on
 * wide screens (in an imported header: after its last link or button, when it fits there) and floats bottom-left on phones; "header" also goes into the phone menu; "footer" is a
 * row of languages at the foot of the page; "manual" only fills Language switcher blocks.
 */
const SWITCHER_SCRIPT = `(function(){
var data=document.querySelector("[data-wb-lang-data]");if(!data)return;var c;try{c=JSON.parse(data.textContent);}catch(e){return;}
var site=document.querySelector(".wb-site");var font=site?getComputedStyle(site).fontFamily:"";
var GLOBE='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>';
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function text(it,label){return label==="code"?it.code.toUpperCase():it.name;}
function link(it,label){return '<a href="'+esc(it.href)+'" hreflang="'+esc(it.code)+'" lang="'+esc(it.code)+'"'+(it.code===c.current?' aria-current="true"':'')+'>'+esc(text(it,label))+'</a>';}
var cur=c.items.filter(function(it){return it.code===c.current;})[0]||c.items[0];
function dropdown(label,icon,cls){var d=document.createElement("details");d.className="wb-lang "+cls;d.innerHTML='<summary aria-label="Change language">'+(icon?GLOBE:"")+'<span>'+esc(text(cur,label))+'</span></summary><ul>'+c.items.map(function(it){return "<li>"+link(it,label)+"</li>";}).join("")+'</ul>';return d;}
function inline(label,icon,cls){var n=document.createElement("nav");n.className="wb-lang-inline "+(cls||"");n.setAttribute("aria-label","Language");n.innerHTML=(icon?GLOBE:"")+c.items.map(function(it){return link(it,label);}).join('<span class="wb-lang-sep" aria-hidden="true">|</span>');return n;}
function visible(n){return n.getClientRects().length>0&&getComputedStyle(n).visibility!=="hidden";}
function fits(n){var r=n.getBoundingClientRect();if(!r.width||r.left<-1||r.right>window.innerWidth+1)return false;for(var p=n.parentElement;p&&p!==document.body;p=p.parentElement){var cs=getComputedStyle(p);if(cs.overflowX!=="visible"||cs.overflowY!=="visible"){var b=p.getBoundingClientRect();if(r.left<b.left-1||r.right>b.right+1||r.top<b.top-1||r.bottom>b.bottom+1)return false;}}return true;}
function siteFooter(){var f=document.querySelector("footer.wb-footer");if(f)return f;var imp=document.querySelector(".wb-imported-html--footer");if(imp){var inner=imp.querySelectorAll("footer");return inner.length?inner[inner.length-1]:imp;}var all=document.querySelectorAll("footer");for(var i=all.length-1;i>=0;i--)if(!all[i].closest("blockquote,figure,article"))return all[i];return null;}
var spots=["header .wb-header-actions","header .wb-actions-right","header .wb-header-dock-actions","header .wb-stacked-actions","header .wb-side-actions","header .wb-header-cta","header .wb-ch-centered-end"];
function headerSpot(anyWidth){if(!anyWidth&&window.innerWidth<768)return null;for(var i=0;i<spots.length;i++){var list=document.querySelectorAll(spots[i]);for(var j=0;j<list.length;j++)if(visible(list[j]))return list[j];}return null;}
var impRoot=document.querySelector(".wb-imported-html--header");
function importedSpots(anyWidth){if(!impRoot||(!anyWidth&&window.innerWidth<768))return [];var items=impRoot.querySelectorAll("a,button"),out=[];for(var i=items.length-1;i>=0&&out.length<30;i--){if(!visible(items[i])||items[i].closest(".wb-lang"))continue;var li=items[i].closest("li");var spot=li&&impRoot.contains(li)?li:items[i];if(out.indexOf(spot)<0)out.push(spot);}return out;}
function othersFit(){var items=impRoot.querySelectorAll("a,button");for(var i=0;i<items.length;i++){var n=items[i];if(n.closest(".wb-lang")||!visible(n))continue;var r=n.getBoundingClientRect();if(r.width&&r.right>window.innerWidth+1)return false;}return true;}
function floating(el,right){el.classList.add("is-floating");if(right){el.classList.add("is-right");if(document.getElementById("wb-chat-config"))el.classList.add("above-chat");}if(font)el.style.fontFamily=font;document.body.appendChild(el);}
var pos=c.position;
if(pos==="footer"){var foot=siteFooter();if(foot){var row=document.createElement("div");row.className="wb-lang-footer";row.appendChild(inline(c.label,c.icon));foot.appendChild(row);}else floating(dropdown(c.label,c.icon,""),false);}
else if(pos==="floating-left"||pos==="floating-right"){floating(dropdown(c.label,c.icon,""),pos==="floating-right");}
else if(pos==="auto"||pos==="header"){
var el=dropdown(c.label,c.icon,"");var any=pos==="header";
var inMenu=false;if(any){var menu=document.querySelector("[data-wb-menu] [role=dialog]");if(menu){var box=document.createElement("div");box.className="wb-lang-in-menu";box.appendChild(inline(c.label,c.icon));menu.appendChild(box);inMenu=true;}}
var holder=null;
var place=function(){if(holder&&holder.parentNode)holder.parentNode.removeChild(holder);holder=null;el.style.fontFamily="";
var spot=headerSpot(any);if(spot){el.className="wb-lang in-header";spot.insertBefore(el,spot.firstChild);holder=el;return;}
// An imported header has no button area: after its last link or button, else after an earlier one with room
// (say a top bar). When it is full everywhere, the menu floats instead of being cut off.
var cands=importedSpots(any);el.className="wb-lang in-header in-imported";for(var ci=0;ci<cands.length;ci++){var after=cands[ci];if(after.tagName==="LI"){holder=document.createElement("li");holder.className="wb-lang-li";holder.appendChild(el);}else holder=el;after.parentNode.insertBefore(holder,after.nextSibling);
if(fits(el)&&othersFit())return;holder.parentNode.removeChild(holder);if(holder!==el)holder.removeChild(el);holder=null;}
if(inMenu)return;el.className="wb-lang";floating(el,false);holder=el;};
place();var t;window.addEventListener("resize",function(){clearTimeout(t);t=setTimeout(place,150);});}
var slots=document.querySelectorAll("[data-wb-lang-slot]");for(var k=0;k<slots.length;k++){var s=slots[k];var label=s.getAttribute("data-label")==="code"?"code":"name";var icon=s.getAttribute("data-icon")!=="0";s.innerHTML="";s.appendChild(s.getAttribute("data-variant")==="inline"?inline(label,icon):dropdown(label,icon,"in-slot"));}
document.addEventListener("click",function(e){var open=document.querySelectorAll("details.wb-lang[open]");for(var i=0;i<open.length;i++)if(!open[i].contains(e.target))open[i].open=false;});
})();`;
