/**
 * Our installer page: what a scanned panel label opens on a phone when the release uses it. Built only from the
 * panel facts in assembly.json, never from the extension's own page, so a change to their viewer's look can't break
 * it. Pure: everything it needs is passed in, and every value from the release is escaped.
 */
import type { ReleasePanel } from "../types/production.types.js";
import type { ReleaseBrand } from "./release-brand.js";

export type InstallerPageInput = ReleaseBrand & {
  project: string;
  revision: string;
  panels: ReleasePanel[];
  /** The ?part= of the scanned label; null = the whole release. */
  partId: string | null;
  /** Relative address of the 3D view's script; null = the 2D drawing only. */
  script3d?: string | null;
  /** The release's assembly.json, for the 3D view. */
  assemblyJson?: string | null;
  /** A newer live revision of the same job, if there is one. */
  newer: { revision: string; href: string } | null;
};

const esc = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const mm = (value: number) => (Number.isInteger(value) ? String(value) : value.toFixed(1));
const sizeText = (size: ReleasePanel["sizeMm"]) => (size ? `${size.map(mm).join(" × ")} mm` : "Size not given");

/** A part link on this same page (relative, so it works on any address). */
const partHref = (id: string) => `?part=${encodeURIComponent(id)}`;
const viewerHref = (id: string | null) => `?view=3d${id ? `&part=${encodeURIComponent(id)}` : ""}`;

/** The panel's face to scale, with its two long sides marked. */
function drawing(size: ReleasePanel["sizeMm"]): string {
  if (!size) return "";
  const [length, width] = size;
  const scale = Math.min(260 / length, 130 / width);
  const w = Math.max(24, Math.round(length * scale));
  const h = Math.max(16, Math.round(width * scale));
  const x = Math.round((320 - w) / 2);
  const y = 18;
  return `<svg class="draw" viewBox="0 0 320 ${h + 58}" role="img" aria-label="Panel ${mm(length)} by ${mm(width)} mm">
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="face"/>
<text x="160" y="12" text-anchor="middle">${mm(length)}</text>
<line x1="${x}" y1="${y + h + 12}" x2="${x + w}" y2="${y + h + 12}" class="dim"/>
<text x="${x + w + 8}" y="${y + h / 2 + 4}">${mm(width)}</text>
<text x="160" y="${y + h + 32}" text-anchor="middle" class="muted">${mm(size[2])} mm thick</text>
</svg>`;
}

function fact(label: string, value: string | null, extra = ""): string {
  return value ? `<div class="fact"><dt>${label}</dt><dd${extra}>${esc(value)}</dd></div>` : "";
}

function row(panel: ReleasePanel, current = false): string {
  return `<a class="row${current ? " on" : ""}" href="${partHref(panel.id)}" data-q="${esc(`${panel.name} ${panel.id} ${panel.cabinet} ${panel.material ?? ""}`.toLowerCase())}">
<span><b>${esc(panel.name)}</b><small>${esc(panel.material ?? panel.id)}</small></span><span class="sz">${esc(sizeText(panel.sizeMm))}</span></a>`;
}

function panelCard(panel: ReleasePanel, index: number, inCabinet: ReleasePanel[]): string {
  const review = panel.status && /review|check|pending/i.test(panel.status);
  return `<section class="card">
<p class="kicker">Panel ${index + 1} of ${inCabinet.length} in this cabinet</p>
<h1>${esc(panel.name)}</h1>
<p class="size">${esc(sizeText(panel.sizeMm))}</p>
${drawing(panel.sizeMm)}
<dl>
${fact("Material", panel.material)}
${fact("Cabinet", panel.cabinet)}
${fact("Cut size", panel.rawCut)}
${fact("Edge band", panel.edgeBand)}
${fact("Status", panel.status, review ? ' class="warn"' : "")}
${fact("Panel ID", panel.id, ' class="mono"')}
</dl>
<a class="button quiet" href="${viewerHref(panel.id)}">Open full 3D viewer</a>
</section>`;
}

function cabinetList(cabinet: string, panels: ReleasePanel[], currentId: string | null): string {
  return `<section class="card list"><h2>${esc(cabinet)} <small>${panels.length} panel${panels.length === 1 ? "" : "s"}</small></h2>
${panels.map((panel) => row(panel, panel.id === currentId)).join("\n")}</section>`;
}

const STYLE = `
:root{--ink:#111827;--muted:#6b7280;--line:#e5e7eb;--bg:#f3f4f6;--card:#fff;--brand:#1f2937;--on-brand:#fff;--tint:color-mix(in srgb,var(--brand) 9%,#fff);--accent:color-mix(in srgb,var(--brand) 85%,#000)}
*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-text-size-adjust:100%}
header{display:flex;align-items:center;gap:12px;padding:12px 16px;background:var(--brand);color:var(--on-brand);position:sticky;top:0;z-index:2}
header img{height:36px;max-width:120px;object-fit:contain;border-radius:6px;background:#fff;padding:3px}header .biz{font-weight:600;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
header .rev{font-size:13px;opacity:.85;white-space:nowrap}
main{max-width:560px;margin:0 auto;padding:12px 12px 32px}
.notice{display:flex;gap:10px;align-items:center;justify-content:space-between;background:#fff4d6;border:1px solid #f0d48a;color:#6b4a00;border-radius:12px;padding:12px 14px;margin-bottom:12px;font-size:15px}
.notice a{flex:none;background:#6b4a00;color:#fff;text-decoration:none;border-radius:8px;padding:8px 12px;font-weight:600}
.notice.miss{background:#fdecec;border-color:#f3b8b8;color:#7a1f1f}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;margin-bottom:12px}
.kicker{margin:0;color:var(--muted);font-size:13px;text-transform:uppercase;letter-spacing:.04em}
h1{margin:4px 0 0;font-size:28px;line-height:1.15;word-break:break-word}
.size{margin:6px 0 0;font-size:24px;font-weight:700;color:var(--accent)}
.draw{display:block;width:100%;max-width:340px;margin:14px auto 4px}.draw .face{fill:var(--tint);stroke:var(--brand);stroke-width:2}
.draw .dim{stroke:var(--muted);stroke-dasharray:3 3}.draw text{font-size:12px;fill:var(--ink)}.draw .muted{fill:var(--muted)}
dl{margin:12px 0 16px;display:grid;gap:0}.fact{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:10px 0;border-top:1px solid var(--line)}
dt{color:var(--muted)}dd{margin:0;text-align:right;font-weight:600;word-break:break-word}dd.mono{font:13px ui-monospace,monospace;font-weight:500}
dd.warn{color:#9a5b00}
.button.quiet{background:#fff;color:var(--ink);border:1px solid var(--line);font-size:15px;padding:12px}
.button{display:block;text-align:center;background:var(--brand);color:var(--on-brand);text-decoration:none;font-weight:600;border-radius:12px;padding:14px;font-size:17px}
.list h2{margin:0 0 6px;font-size:18px}.list h2 small{color:var(--muted);font-weight:400;font-size:14px}
.row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 4px;border-top:1px solid var(--line);color:inherit;text-decoration:none}
.row span{display:flex;flex-direction:column;min-width:0}.row small{color:var(--muted);font-size:13px}.row .sz{white-space:nowrap;font-size:14px;color:var(--muted)}
.row.on{background:var(--tint);border-radius:8px;padding-inline:8px}
.search{width:100%;font:inherit;padding:12px 14px;border:1px solid var(--line);border-radius:12px;margin-bottom:12px;background:#fff}
h1.title{font-size:22px;margin:0 0 4px}.sub{color:var(--muted);margin:0 0 12px}
.v3d{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:8px;margin-bottom:12px}
.v3d-stage{position:relative;height:46vh;min-height:260px;border-radius:12px;overflow:hidden;background:radial-gradient(circle at 50% 35%,#fff,#e9ebef);touch-action:none}
.v3d-stage canvas{display:block;width:100%;height:100%}
.v3d-labels{position:absolute;inset:0;pointer-events:none}
.v3d-label{position:absolute;left:0;top:0;background:var(--brand);color:var(--on-brand);font-size:12px;font-weight:700;padding:2px 6px;border-radius:6px;white-space:nowrap;box-shadow:0 1px 3px rgba(0,0,0,.25)}
.v3d-full{position:absolute;top:8px;right:8px;width:40px;height:40px;border-radius:10px;border:1px solid var(--line);background:rgba(255,255,255,.92);font-size:20px;line-height:1;color:var(--ink)}
.v3d-hint{position:absolute;left:0;right:0;bottom:6px;margin:0;text-align:center;font-size:11px;color:var(--muted);pointer-events:none}
.v3d-chip{position:absolute;left:8px;top:8px;right:56px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:rgba(255,255,255,.95);border:1px solid var(--line);border-radius:10px;padding:6px 8px 6px 10px;font-size:14px}
.v3d-chip span{display:flex;flex-direction:column;min-width:0}.v3d-chip small{color:var(--muted)}
.v3d-chip a{flex:none;background:var(--brand);color:var(--on-brand);text-decoration:none;border-radius:8px;padding:6px 10px;font-weight:600}
.v3d-tools{display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between;padding:8px 2px 2px}
.v3d-group{display:flex;gap:4px;flex-wrap:wrap}
.v3d-btn{font:inherit;font-size:14px;font-weight:600;border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:9px;padding:8px 11px;min-height:38px}
.v3d-btn.on{background:var(--brand);border-color:var(--brand);color:var(--on-brand)}
.v3d-explode{display:flex;align-items:center;gap:10px;padding:8px 4px 4px;font-size:14px;font-weight:600;color:var(--muted)}
.v3d-explode input{flex:1;accent-color:var(--brand);height:28px}
.v3d.is-full{position:fixed;inset:0;z-index:50;margin:0;border-radius:0;display:flex;flex-direction:column;padding:8px}
.v3d.is-full .v3d-stage{flex:1;height:auto}
body.v3d-locked{overflow:hidden}
body.has-3d .draw{display:none}
header .labels{flex:none;color:var(--on-brand);border:1px solid currentColor;border-radius:8px;padding:5px 10px;font-size:13px;font-weight:600;text-decoration:none;opacity:.9}
.notice{grid-column:1/-1}
@media (min-width:960px){
main.two{max-width:1320px;display:grid;grid-template-columns:minmax(0,1.6fr) minmax(380px,1fr);gap:20px;align-items:start;padding:20px 24px 40px}
main.two .side3d{position:sticky;top:76px}main.two .v3d-stage{height:calc(100vh - 230px);min-height:420px}
main.one{max-width:760px;padding-top:20px}
body:not(.has-3d) main.two{display:block;max-width:760px}
header{padding:12px 24px}}
footer{color:var(--muted);font-size:13px;text-align:center;padding:4px 16px 24px}
`;

const SEARCH_SCRIPT = `<script>
var box=document.getElementById("q");if(box)box.addEventListener("input",function(){var q=box.value.trim().toLowerCase();
document.querySelectorAll(".row").forEach(function(r){r.style.display=!q||r.getAttribute("data-q").indexOf(q)>=0?"":"none"});
document.querySelectorAll(".list").forEach(function(c){c.style.display=[].some.call(c.querySelectorAll(".row"),function(r){return r.style.display!=="none"})?"":"none"})});
</script>`;

export function installerPage(input: InstallerPageInput): string {
  const { panels, partId, newer } = input;
  const panel = partId ? panels.find((item) => item.id === partId) ?? null : null;
  const cabinets = new Map<string, ReleasePanel[]>();
  for (const item of panels) cabinets.set(item.cabinetId, [...(cabinets.get(item.cabinetId) ?? []), item]);

  let top = "";
  let viewer = "";
  let body = "";
  if (newer) {
    top += `<div class="notice"><span>A newer revision (<b>${esc(newer.revision)}</b>) of this job is out. Check this panel against it.</span><a href="${esc(newer.href)}">Open ${esc(newer.revision)}</a></div>`;
  }
  // The 3D view (our script fills it in; without WebGL it stays hidden and the 2D drawing shows).
  const with3d = Boolean(input.script3d && input.assemblyJson);
  if (with3d) {
    viewer += `<section id="v3d" class="v3d"${panel ? ` data-part="${esc(panel.id)}"` : ""} hidden></section>`;
    // "<" escaped, so nothing in the data can end the script element.
    viewer += `<script type="application/json" id="v3d-data">${input.assemblyJson!.replace(/</g, "\\u003c")}</script>`;
  }
  if (panel) {
    const inCabinet = cabinets.get(panel.cabinetId) ?? [panel];
    body += panelCard(panel, inCabinet.indexOf(panel), inCabinet);
    if (inCabinet.length > 1) body += cabinetList(panel.cabinet, inCabinet, panel.id);
    body += `<a class="button" style="background:#fff;color:var(--ink);border:1px solid var(--line)" href="./">All panels in this job</a>`;
  } else {
    if (partId) {
      top += `<div class="notice miss"><span>This label's panel (<b>${esc(partId)}</b>) isn't in ${esc(input.revision)}. Ask the office for the current label.</span></div>`;
    }
    body += `<h1 class="title">${esc(input.project)}</h1><p class="sub">${panels.length} panels · ${cabinets.size} cabinet${cabinets.size === 1 ? "" : "s"}</p>`;
    body += `<input id="q" class="search" type="search" placeholder="Search panel, material or ID" autocomplete="off">`;
    body += [...cabinets.values()].map((list) => cabinetList(list[0]!.cabinet, list, null)).join("\n");
    body += `<a class="button quiet" href="${viewerHref(null)}">Open full 3D viewer</a>`;
  }

  const title = panel ? `${panel.name} · ${input.project} ${input.revision}` : `${input.project} ${input.revision}`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="${esc(input.color)}"><title>${esc(title)}</title>
<style>${STYLE}:root{--brand:${esc(input.color)};--on-brand:${esc(input.onColor)};--accent:${esc(input.textColor)}}</style></head><body>
<header>${input.logoUrl ? `<img src="${esc(input.logoUrl)}" alt="">` : ""}<span class="biz">${esc(input.business)}</span><span class="rev">${esc(input.project)} · ${esc(input.revision)}</span>
<a class="labels" href="?labels=1">QR labels</a></header>
<main class="${with3d ? "two" : "one"}">${top}${with3d ? `<div class="side3d">${viewer}</div>` : ""}<div class="info">${body}</div></main>
<footer>Sizes are from the 3D model. Check cut sizes and edge banding before production.</footer>
${panel ? "" : SEARCH_SCRIPT}${with3d ? `<script src="${esc(input.script3d!)}" defer></script>` : ""}</body></html>`;
}
