/**
 * Festival look for the live page: a greeting ribbon at the top, a decoration along the top edge and a falling
 * effect. Every festival that hasn't ended (and starts within two days) goes into the HTML with its dates; a small
 * script shows the one that is live. Pages are cached for up to a day, so the browser decides when it changes.
 */
import { prisma } from "../../config/prisma.js";
import { FESTIVAL_CSS, FESTIVAL_SCRIPT } from "./live-site-festival-assets.js";
import { FESTIVAL_FALL_SCRIPT } from "./live-site-festival-fall.js";

const LOOKAHEAD_MS = 48 * 60 * 60 * 1000;
const MAX_ON_PAGE = 5;

export type LiveFestival = {
  id: string;
  greeting: string;
  message: string | null;
  showGreeting: boolean;
  ribbon: string;
  effect: string;
  decoration: string;
  color: string;
  accent: string;
  startsAt: Date;
  endsAt: Date;
};

function esc(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

const hex = (value: string, fallback: string) => (/^#[0-9a-f]{6}$/i.test(value) ? value : fallback);

/** Dark text on light festival colours, white on dark ones. */
export function inkFor(color: string): string {
  const n = parseInt(hex(color, "#000000").slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.45 ? "#111827" : "#ffffff";
}

const svgUrl = (width: number, body: string) =>
  `url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="30">${body}</svg>`)}')`;

/** Background layers for a decoration; the second layer (if any) blinks. */
export function decorationLayers(kind: string, color: string, accent: string): string[] {
  if (kind === "lights") {
    const bulbs = [color, accent, "#22c55e", "#fbbf24"];
    const wire = `<path d="M0 3 Q15 15 30 3 T60 3 T90 3 T120 3" fill="none" stroke="#334155" stroke-width="1.4"/>`;
    const bulb = (x: number, c: string) => `<rect x="${x - 2.5}" y="8" width="5" height="4" rx="1" fill="#475569"/><ellipse cx="${x}" cy="16.5" rx="4" ry="6" fill="${c}"/>`;
    const glow = (x: number, c: string) => `<circle cx="${x}" cy="16.5" r="10" fill="${c}" opacity=".35"/><ellipse cx="${x - 1}" cy="14.5" rx="1.6" ry="2.6" fill="#fff" opacity=".8"/>`;
    const xs = [15, 45, 75, 105];
    return [
      svgUrl(120, wire + xs.map((x, i) => bulb(x, bulbs[i])).join("")),
      svgUrl(120, xs.map((x, i) => (i % 2 === 0 ? glow(x, bulbs[i]) : "")).join("")),
    ];
  }
  if (kind === "marigold") {
    const flower = (x: number, y: number, r: number, c: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#c2410c" stroke-width=".8" stroke-dasharray="1.5 1.2"/>`;
    const leaf = `<path d="M36 8 C30 14 31 22 36 27 C41 22 42 14 36 8 Z" fill="#16a34a"/><path d="M36 9 L36 26" stroke="#14532d" stroke-width=".7"/>`;
    return [svgUrl(48, `<path d="M0 3 Q24 11 48 3" fill="none" stroke="#166534" stroke-width="1.4"/>${flower(12, 11, 5, "#ff8c00")}${flower(12, 21, 4.5, "#ffc400")}${leaf}`)];
  }
  if (kind === "bunting") {
    const flags = [color, accent, "#ffffff"].map((c, i) => `<path d="M${i * 22 + 1} 4 L${i * 22 + 21} 4 L${i * 22 + 11} 24 Z" fill="${c}" stroke="rgba(15,23,42,.18)" stroke-width=".8"/>`);
    return [svgUrl(66, `<path d="M0 4 H66" stroke="#334155" stroke-width="1.2"/>${flags.join("")}`)];
  }
  if (kind === "stars") {
    const star = (x: number, len: number, r: number, c: string) => {
      const pts = Array.from({ length: 10 }, (_, i) => {
        const rr = i % 2 ? r * 0.45 : r;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        return `${(x + Math.cos(a) * rr).toFixed(1)},${(len + r + Math.sin(a) * rr).toFixed(1)}`;
      });
      return `<path d="M${x} 0 V${len}" stroke="#94a3b8" stroke-width=".8"/><polygon points="${pts.join(" ")}" fill="${c}" stroke="rgba(15,23,42,.2)" stroke-width=".6"/>`;
    };
    return [svgUrl(80, star(14, 6, 6.5, accent) + star(42, 13, 5, "#fde68a") + star(66, 3, 5.5, "#ffffff"))];
  }
  if (kind === "lanterns") {
    const lamp = (x: number, len: number, c: string) =>
      `<path d="M${x} 0 V${len}" stroke="#78350f" stroke-width=".9"/><rect x="${x - 3}" y="${len}" width="6" height="2" fill="#78350f"/><rect x="${x - 5}" y="${len + 2}" width="10" height="11" rx="3.5" fill="${c}"/><rect x="${x - 2}" y="${len + 5}" width="4" height="5" rx="1" fill="#ffe7a3"/><rect x="${x - 3}" y="${len + 13}" width="6" height="1.6" fill="#78350f"/>`;
    return [svgUrl(72, lamp(16, 3, color) + lamp(52, 9, accent)), svgUrl(72, `<circle cx="16" cy="11" r="9" fill="#ffd27a" opacity=".35"/><circle cx="52" cy="17" r="9" fill="#ffd27a" opacity=".35"/>`)];
  }
  return [];
}

function festivalMarkup(festival: LiveFestival): string {
  const color = hex(festival.color, "#b45309");
  const accent = hex(festival.accent, "#fbbf24");
  const layers = decorationLayers(festival.decoration, color, accent);
  const deco = layers
    .map((layer, i) => `<div class="wbf-deco${i ? " wbf-deco-b" : ""}" aria-hidden="true" style="background-image:${layer}"></div>`)
    .join("");
  const ribbon = festival.showGreeting
    ? `<div class="wbf-ribbon wbf-r-${/^[a-z]{2,12}$/.test(festival.ribbon) ? festival.ribbon : "classic"}${layers.length ? " wbf-with-deco" : ""}" role="note"><span class="wbf-greet">${esc(festival.greeting)}</span>${festival.message ? `<span class="wbf-msg">${esc(festival.message)}</span>` : ""}<button type="button" class="wbf-x" data-wbf-close aria-label="Close greeting">&times;</button></div>`
    : "";
  const fall = festival.effect !== "none" ? `<canvas class="wbf-fall" data-effect="${esc(festival.effect)}" aria-hidden="true"></canvas>` : "";
  return `<div data-wbf data-wbf-id="${esc(festival.id)}" data-start="${festival.startsAt.getTime()}" data-end="${festival.endsAt.getTime()}" data-c="${color}" data-a="${accent}" style="--wbf-c:${color};--wbf-a:${accent};--wbf-ink:${inkFor(color)}" hidden>${ribbon}${deco}${fall}</div>`;
}

/** Markup for festivals that haven't ended, or "" when there are none. Goes at the end of <body>. */
export function festivalTagsFor(festivals: LiveFestival[]): string {
  if (festivals.length === 0) return "";
  const falls = festivals.some((festival) => festival.effect !== "none");
  return `<div class="wbf-root"><style>${FESTIVAL_CSS}</style>
${festivals.map(festivalMarkup).join("\n")}
${falls ? `<script>${FESTIVAL_FALL_SCRIPT}</script>` : ""}<script>${FESTIVAL_SCRIPT}</script></div>`;
}

/** Read at render time, so saving a festival only needs a cache purge (no republish). */
export async function festivalBodyTags(websiteId: string, now = new Date()): Promise<string> {
  const festivals = await prisma.websiteFestival.findMany({
    where: { websiteId, paused: false, endsAt: { gt: now }, startsAt: { lte: new Date(now.getTime() + LOOKAHEAD_MS) } },
    orderBy: { startsAt: "asc" },
    take: MAX_ON_PAGE,
    select: { id: true, greeting: true, message: true, showGreeting: true, ribbon: true, effect: true, decoration: true, color: true, accent: true, startsAt: true, endsAt: true },
  });
  return festivalTagsFor(festivals);
}

export type FestivalPreviewInput = Omit<LiveFestival, "id" | "startsAt" | "endsAt">;

/** The page the form shows while the owner picks a look: a plain sample page with the festival live on it. */
export function festivalPreviewPage(input: FestivalPreviewInput, now = new Date()): string {
  const line = (width: number) => `<div style="height:12px;width:${width}%;margin:14px 0;border-radius:6px;background:#e2e8f0"></div>`;
  const sample = `<div class="wb-site"><div style="height:52px;border-bottom:1px solid #e2e8f0"></div><div style="padding:18px 6%">${line(40)}${line(70)}${line(62)}${line(55)}${line(66)}</div></div>`;
  const festival: LiveFestival = { ...input, greeting: input.greeting || "Your greeting", id: "preview", startsAt: new Date(now.getTime() - 3600_000), endsAt: new Date(now.getTime() + 86_400_000) };
  return `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width" /><style>body{margin:0;overflow:hidden;background:#fff;font-family:system-ui,sans-serif}</style></head><body>${sample}${festivalTagsFor([festival])}</body></html>`;
}
