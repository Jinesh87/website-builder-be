import { scriptFontFace, type ScriptFontFace } from "./google-font-faces.js";
import {
  nearestWeight,
  resolveLanguageFonts,
  TEXT_KINDS,
  type LanguageFontChoice,
  type TextStyle,
} from "./language-fonts.js";

/** A translated text with the owner's own size or weight for it. */
export type StyledText = { text: string; style: TextStyle };

/**
 * In the browser: every element with text gets `"wbl-<kind>"` put in front of its own fonts. Those
 * families hold only this language's letters, so English words keep the design's font while, say,
 * Malayalam ones are drawn in the owner's font at its kind's size and weight. Kinds: header menu,
 * buttons (real buttons, or a link or element whose own class says btn/button), headings (h1–h6, or a font only headings use), else text. A text with its own style gets a
 * family of its own weight and a scaled font size. Text the design already sets in a font made for
 * this language (say "Noto Serif Malayalam") is left alone. Content added later (shop lists, the cart) is
 * handled as it appears.
 */
const PAGE_SCRIPT = `(function(c){var HEAD="h1,h2,h3,h4,h5,h6",MENU="header nav,header ul",BTN="button,[role=button],input[type=submit],input[type=button]",BTNCLASS=/(^|[\\s_-])(btn|button)([\\s_-]|$)/i,SKIP={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEMPLATE:1,svg:1,SVG:1},headF={},bodyF={};
function first(s){return String(s||"").split(",")[0].trim().replace(/^["']|["']$/g,"");}
function learn(){headF={};bodyF={};document.querySelectorAll("h1,h2,h3,h4").forEach(function(el){headF[first(getComputedStyle(el).fontFamily)]=1;});[document.body].concat([].slice.call(document.querySelectorAll("p,li"),0,200)).forEach(function(el){if(!el.closest(HEAD))bodyF[first(getComputedStyle(el).fontFamily)]=1;});}
function own(el){for(var n=el.firstChild;n;n=n.nextSibling)if(n.nodeType===3&&/\\S/.test(n.nodeValue))return true;return false;}
function kindOf(el,f){if(el.closest(MENU))return "menu";var a=el.closest("a");if(el.closest(BTN)||(a&&BTNCLASS.test(a.className))||BTNCLASS.test(el.className))return "button";if(el.closest(HEAD)||(headF[f]&&!bodyF[f]))return "heading";return "text";}
function fix(el){if(SKIP[el.tagName]||el.hasAttribute("data-wbl")||!own(el))return;el.setAttribute("data-wbl","");var cs=getComputedStyle(el),f=first(cs.fontFamily);
var o=c.styles[el.textContent.replace(/\\s+/g," ").trim()];if(!o&&f.toLowerCase().indexOf(c.subset)>=0)return;
var k=kindOf(el,f),fam="wbl-"+k+(o&&o.w?"-"+o.w:"");el.style.fontFamily='"'+fam+'",'+cs.fontFamily;if(o&&o.s)el.style.fontSize=(parseFloat(cs.fontSize)*o.s/100)+"px";}
function walk(root){if(root.nodeType!==1)return;fix(root);var all=root.getElementsByTagName("*");for(var i=0;i<all.length;i++)fix(all[i]);}
var queued=[];function later(nodes){queued.push.apply(queued,nodes);if(queued.length===nodes.length)requestAnimationFrame(function(){var list=queued;queued=[];list.forEach(walk);});}
function run(){learn();walk(document.body);new MutationObserver(function(m){var nodes=[];m.forEach(function(r){r.addedNodes.forEach(function(n){nodes.push(n.nodeType===3?n.parentNode:n);});});if(nodes.length)later(nodes);}).observe(document.body,{childList:true,subtree:true});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();})`;

/** One family per CSS weight, all drawn from the same file: the chosen weight wins whatever weight the design asks for. */
function familyRules(family: string, face: ScriptFontFace, size: number): string {
  let css = "";
  for (let weight = 100; weight <= 900; weight += 100) {
    css += `@font-face{font-family:"${family}";src:${face.src};unicode-range:${face.unicodeRange};font-weight:${weight};font-style:normal;font-display:swap;size-adjust:${size}%}`;
  }
  return css;
}

/**
 * Head tags that show a page's `code` letters in the chosen font, or "" for languages written in
 * English letters, or when Google Fonts can't be reached (the device's font is used then, as before).
 */
export async function languageFontTags(code: string, choice: LanguageFontChoice | undefined, styled: StyledText[] = []): Promise<string> {
  const fonts = resolveLanguageFonts(code, choice);
  if (!fonts) return "";
  const styles: Record<string, { s?: number; w?: number }> = {};
  for (const { text, style } of styled) {
    const key = text.replace(/\s+/g, " ").trim();
    if (key) styles[key] = { s: style.size, w: style.weight === undefined ? undefined : nearestWeight(fonts.weights, style.weight) };
  }
  const textWeights = [...new Set(Object.values(styles).flatMap((style) => (style.w === undefined ? [] : [style.w])))];
  const weights = [...new Set([...TEXT_KINDS.map((kind) => fonts.kinds[kind].weight), ...textWeights])];
  const faces = new Map<number, ScriptFontFace>();
  for (const [weight, face] of await Promise.all(weights.map(async (weight) => [weight, await scriptFontFace(fonts.family, weight, fonts.subset)] as const))) {
    if (!face) return "";
    faces.set(weight, face);
  }

  let css = "";
  for (const kind of TEXT_KINDS) {
    const { size, weight } = fonts.kinds[kind];
    css += familyRules(`wbl-${kind}`, faces.get(weight)!, size);
    for (const textWeight of textWeights) css += familyRules(`wbl-${kind}-${textWeight}`, faces.get(textWeight)!, size);
  }
  const config = { styles, subset: fonts.subset };
  const json = JSON.stringify(config).replace(/</g, "\\u003c");
  return [
    `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />`,
    `<style id="wb-language-fonts">${css}</style>`,
    `<script>${PAGE_SCRIPT}(${json});</script>`,
  ].join("\n    ");
}

