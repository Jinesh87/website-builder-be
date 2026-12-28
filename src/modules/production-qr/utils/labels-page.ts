/**
 * Our label sheet for a release: one sticker per panel with its QR code, ready to print. The QR codes already hold the
 * release's link (made on the server), so there is nothing to type in. Pure: the QR images are passed in.
 */
import type { ReleasePanel } from "../types/production.types.js";
import type { ReleaseBrand } from "./release-brand.js";

export type LabelsPageInput = ReleaseBrand & {
  project: string;
  revision: string;
  panels: ReleasePanel[];
  /** Panel id → its QR code as SVG markup. */
  qr: Map<string, string>;
  /** The installer page, for the "Back" link. */
  backHref: string;
};

/** Sticker sheets people commonly buy. `cols` 0 = a label printer: one sticker per page. */
export const LABEL_SHEETS = [
  { id: "a4-24", name: "A4 sheet, 24 labels (70 × 37 mm)", page: "210mm 297mm", w: 70, h: 37, cols: 3 },
  { id: "a4-14", name: "A4 sheet, 14 labels (105 × 42 mm)", page: "210mm 297mm", w: 105, h: 42, cols: 2 },
  { id: "roll-50x25", name: "Label printer, 50 × 25 mm", page: "50mm 25mm", w: 50, h: 25, cols: 0 },
  { id: "roll-100x50", name: "Label printer, 100 × 50 mm", page: "100mm 50mm", w: 100, h: 50, cols: 0 },
] as const;

const esc = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const mm = (value: number) => (Number.isInteger(value) ? String(value) : value.toFixed(1));

function sticker(input: LabelsPageInput, panel: ReleasePanel): string {
  const size = panel.sizeMm ? `${panel.sizeMm.map(mm).join(" × ")} mm` : "";
  const brand = input.logoUrl ? `<img src="${esc(input.logoUrl)}" alt="">` : `<b class="biz">${esc(input.business)}</b>`;
  return `<article class="sticker" data-cab="${esc(panel.cabinetId)}">
<div class="qr">${input.qr.get(panel.id) ?? ""}</div>
<div class="txt">${brand}<span class="job">${esc(input.project)} · ${esc(input.revision)}</span>
<strong>${esc(panel.name)}</strong><span>${esc(panel.cabinet)}</span><span>${esc(size)}</span><code>${esc(panel.id)}</code></div></article>`;
}

const STYLE = `
*{box-sizing:border-box}body{margin:0;background:#f3f4f6;color:#111827;font:14px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.bar{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 16px;background:var(--brand);color:var(--on-brand)}
.bar h1{font-size:16px;margin:0;flex:1;min-width:200px}.bar h1 small{display:block;font-weight:400;opacity:.85;font-size:13px}
.bar select,.bar a,.bar button{font:inherit;font-size:14px;border-radius:8px;border:1px solid rgba(0,0,0,.15);padding:8px 10px;background:#fff;color:#111827;text-decoration:none}
.bar button{font-weight:700;padding:8px 16px}
.help{max-width:900px;margin:12px auto 0;padding:0 16px;color:#4b5563;font-size:13px}
.sheet{display:grid;justify-content:center;gap:0;margin:16px auto 40px;background:#fff;box-shadow:0 1px 6px rgba(0,0,0,.12);width:max-content}
.sticker{display:flex;gap:2.2mm;align-items:center;padding:2.2mm 2.6mm;overflow:hidden;outline:1px dashed #d1d5db;outline-offset:-1px;break-inside:avoid;page-break-inside:avoid}
.qr{flex:none;height:100%;aspect-ratio:1}.qr svg{display:block;width:100%;height:100%}
.txt{min-width:0;display:flex;flex-direction:column;justify-content:center;line-height:1.2;font-size:2.5mm;color:#111827}
.txt img{max-height:5mm;max-width:24mm;object-fit:contain;object-position:left;margin-bottom:.6mm}
.txt .biz{font-size:2.6mm;color:var(--accent-text)}.txt .job{color:#4b5563}
.txt strong{font-size:3.3mm;margin:.5mm 0 .2mm;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.txt span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.txt code{font:2.3mm ui-monospace,monospace;color:#374151}
body.small .txt{font-size:2mm}body.small .txt strong{font-size:2.7mm;margin:.3mm 0 .1mm}body.small .txt .biz,body.small .txt img{display:none}
body.roll .sheet{display:flex;flex-direction:column;gap:6mm;background:none;box-shadow:none}
body.roll .sticker{background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.15)}
@media print{body{background:#fff}.bar,.help{display:none}.sheet{margin:0;box-shadow:none;zoom:1!important}.sticker{outline:none}
body.roll .sheet{gap:0}body.roll .sticker{box-shadow:none;page-break-after:always;break-after:page}}
`;

const SCRIPT = `<script>
var SHEETS=${JSON.stringify(LABEL_SHEETS)};
var sheet=document.getElementById("sheet"),pick=document.getElementById("size"),cab=document.getElementById("cab"),count=document.getElementById("count"),page=document.getElementById("page");
function apply(){var s=SHEETS.filter(function(x){return x.id===pick.value})[0]||SHEETS[0];
try{localStorage.setItem("skq-sheet",s.id)}catch(e){}
document.body.classList.toggle("roll",!s.cols);document.body.classList.toggle("small",s.h<30);
sheet.style.gridTemplateColumns=s.cols?"repeat("+s.cols+","+s.w+"mm)":"";
[].forEach.call(sheet.children,function(el){el.style.width=s.w+"mm";el.style.height=s.h+"mm";el.hidden=cab.value!==""&&el.getAttribute("data-cab")!==cab.value});
page.textContent="@page{size:"+s.page+";margin:0}";
var n=[].filter.call(sheet.children,function(el){return !el.hidden}).length;
fit();count.textContent=n+" label"+(n===1?"":"s")+(s.cols?" · "+Math.ceil(n/(s.cols*Math.floor(297/s.h)))+" sheet(s)":"")}
try{var saved=localStorage.getItem("skq-sheet");if(saved&&SHEETS.some(function(x){return x.id===saved}))pick.value=saved}catch(e){}
// On a narrow screen the sheet preview is shrunk to fit; printing always uses the real size.
function fit(){sheet.style.zoom="";var w=sheet.scrollWidth,room=document.documentElement.clientWidth-16;sheet.style.zoom=w>room?String(room/w):""}
window.addEventListener("resize",fit);pick.onchange=apply;cab.onchange=apply;document.getElementById("print").onclick=function(){window.print()};apply();
</script>`;

export function labelsPage(input: LabelsPageInput): string {
  const cabinets = new Map<string, string>();
  for (const panel of input.panels) if (!cabinets.has(panel.cabinetId)) cabinets.set(panel.cabinetId, panel.cabinet);
  const cabinetPicker =
    cabinets.size > 1
      ? `<option value="">All cabinets</option>${[...cabinets].map(([id, name]) => `<option value="${esc(id)}">${esc(name)}</option>`).join("")}`
      : `<option value="">All panels</option>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Labels · ${esc(input.project)} ${esc(input.revision)}</title>
<style>${STYLE}:root{--brand:${esc(input.color)};--on-brand:${esc(input.onColor)};--accent-text:${esc(input.textColor)}}</style><style id="page"></style></head><body>
<div class="bar"><h1>QR labels · ${esc(input.project)} ${esc(input.revision)}<small id="count"></small></h1>
<select id="size" aria-label="Sticker size">${LABEL_SHEETS.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select>
<select id="cab" aria-label="Which panels"${cabinets.size > 1 ? "" : " hidden"}>${cabinetPicker}</select>
<a href="${esc(input.backHref)}">Back</a><a href="?labels=zip" download>Download QR images</a><button id="print" type="button">Print</button></div>
<p class="help">Pick your sticker size and press Print. In the print window set the scale to 100% (“Actual size”) and turn off headers and footers. Each code opens its panel on a phone. Download QR images gives one picture per panel (with a list of links), for label printer software.</p>
<main id="sheet" class="sheet">${input.panels.map((panel) => sticker(input, panel)).join("\n")}</main>
${SCRIPT}</body></html>`;
}
