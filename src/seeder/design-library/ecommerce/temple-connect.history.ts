/**
 * Temple Connect About page: "Our history" (requirement sheet 4.5: historical text alongside relevant images, the
 * text moving slowly upward on the page). Each step of the story is a row: its picture on the left stays in place
 * (sticky) while the visitor scrolls past the step, and the step's words rise in gently beside it (data-wb-rise,
 * frontend imported-ui-runtime.js; words simply show without scripts, in the editor and with animations off).
 * Steps are repeated items, so the owner adds, removes and reorders them, picture and words together.
 */
import type { TemplateSection } from "../../../modules/websites/types/template.types.js";

const SCOPE = "wbi-templehistory";

type Step = { when: string; title: string; text: string; file: string; caption: string };

const STEPS: Step[] = [
  { when: "Centuries ago", title: "The sacred kavu", file: "gallery/chuttuvilakku-night.svg", caption: "Lamps in the kavu", text: "Villagers first lit lamps for the Devi in a grove of old trees beside a spring-fed pond. The kavu became a place of refuge for every family of the village." },
  { when: "The first sreekovil", title: "A shrine in the Kerala style", file: "gallery/sreekovil-dawn.svg", caption: "The old temple", text: "A sreekovil of laterite and carved wood was raised for Sri Durga Devi, with a copper roof and a golden kalasam. The hereditary Thantri set the daily rites." },
  { when: "The temple pond", title: "Kokkarani, the holy tank", file: "gallery/temple-pond.svg", caption: "The temple pond", text: "The pond that gives the temple its name was stepped in stone. Aarattu, the holy bath at the close of the festival, has been held here ever since." },
  { when: "Years of devotion", title: "Festivals of the village", file: "gallery/utsavam-procession.svg", caption: "Festival procession", text: "Pooram, Navarathri and the monthly Mahanivedhyam brought the village together, with annadanam for all and lamps around the temple walls." },
  { when: "Today", title: "A new temple rises", file: "hero-temple.svg", caption: "The proposed temple", text: "With the support of devotees, the temple is being rebuilt. The proposed temple keeps the old sreekovil's form while giving pilgrims more room." },
];

const S = `.wb-site .${SCOPE}`;
const CSS = [
  `${S}{--ink:#2a1712;--muted:#6b5a4e;--maroon:#7a1526;--gold:#9a6c17;--line:#e7dac3;--paper:#fffdf8;color:var(--ink)}`,
  `${S} .hist{padding:clamp(40px,6cqw,80px) max(5cqw,16px);background:var(--paper)}`,
  `${S} .wrap{max-width:1180px;margin:0 auto}`,
  `${S} .eyebrow{color:var(--gold);font-weight:600;margin-bottom:8px}`,
  `${S} h2{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:clamp(28px,3.6cqw,40px);line-height:1.15;margin:0 0 .4em}`,
  `${S} .lead{color:var(--muted);max-width:60ch;margin:0 0 clamp(24px,4cqw,44px)}`,
  `${S} .steps{display:grid;gap:clamp(16px,3cqw,32px)}`,
  `${S} .step{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(20px,4cqw,56px);align-items:start;min-height:clamp(340px,46cqw,520px)}`,
  `${S} figure{margin:0;position:sticky;top:120px;border-radius:14px;overflow:hidden;border:1px solid var(--line);background:#f3e9d8}`,
  `${S} figure img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}`,
  `${S} figcaption{position:absolute;left:10px;bottom:10px;padding:4px 10px;border-radius:999px;background:rgba(42,23,18,.72);color:#fff;font-size:13px}`,
  `${S} .txt{padding-top:clamp(8px,3cqw,48px);border-top:1px solid var(--line)}`,
  `${S} .when{display:inline-block;margin-top:18px;color:var(--maroon);font-size:13px;font-weight:600;letter-spacing:.04em;text-transform:uppercase}`,
  `${S} .step h3{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:clamp(22px,2.4cqw,28px);margin:8px 0 10px}`,
  `${S} .step p{margin:0;color:var(--muted);line-height:1.75;max-width:52ch}`,
  `@container wb-site (max-width:760px){${S} .step{grid-template-columns:1fr;min-height:0;gap:14px}${S} figure{position:relative;top:auto}${S} .txt{padding-top:0;border-top:0}${S} .when{margin-top:0}}`,
].join("\n");

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The "Our history" block, pictures from `assets` (the template's picture folder). */
export function historyBlock(assets: string): TemplateSection {
  const texts: { id: string; label: string; value: string }[] = [];
  const mediaSlots: { key: string; kind: string; url: string; alt: string }[] = [];
  const t = (label: string, value: string) => {
    const id = `t${texts.length}`;
    texts.push({ id, label, value });
    return `data-wb-text-id="${id}"`;
  };
  const head =
    `<div class="eyebrow" ${t("Text", "Our history")}>Our history</div>` +
    `<h2 ${t("Heading", "From a sacred grove to a new temple")}>From a sacred grove to a new temple</h2>` +
    `<p class="lead" ${t("Paragraph", "Sample text: replace with the temple's own history, old photographs and the proposed temple.")}>Sample text: replace with the temple's own history, old photographs and the proposed temple.</p>`;
  const steps = STEPS.map((s) => {
    const key = `m${mediaSlots.length}`;
    const url = `${assets}/${s.file}`;
    mediaSlots.push({ key, kind: "image", url, alt: s.caption });
    return (
      `<article class="step"><figure><img src="${url}" alt="${esc(s.caption)}" loading="lazy" data-wb-media-key="${key}">` +
      `<figcaption ${t("Text", s.caption)}>${esc(s.caption)}</figcaption></figure>` +
      `<div class="txt" data-wb-rise=""><span class="when" ${t("Text", s.when)}>${esc(s.when)}</span>` +
      `<h3 ${t("Heading", s.title)}>${esc(s.title)}</h3><p ${t("Paragraph", s.text)}>${esc(s.text)}</p></div></article>`
    );
  }).join("");
  const html = `<section class="hist"><div class="wrap">${head}<div class="steps">${steps}</div></div></section>`;
  return {
    type: "imported_html",
    hidden: false,
    settings: { background: "default", hideOnMobile: false },
    data: { title: "Our history", html, css: CSS, scope: SCOPE, texts, mediaSlots },
  } as TemplateSection;
}

const scopeOf = (s: { data?: unknown }) => (s.data as { scope?: string } | undefined)?.scope;

/** True when the About page already has the history block (copies upgraded once only). */
export const hasHistoryBlock = (sections: { data?: unknown }[]) => sections.some((s) => scopeOf(s) === SCOPE);

/** True for the first history design (a text box scrolling by itself), replaced by the picture-beside-text rows. */
export const isOldHistoryBlock = (s: { data?: unknown }) =>
  scopeOf(s) === SCOPE && String((s.data as { html?: string }).html ?? "").includes("data-wb-scroll-up");
