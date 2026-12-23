/**
 * The panel facts our installer page shows, read from a release's assembly.json. Only plain fields are kept (names,
 * sizes, material); the 3D geometry stays in the extension's own viewer. Anything missing or odd is left out rather
 * than failing, so a newer extension that adds or renames fields still uploads.
 */
import type { ReleasePanel } from "../types/production.types.js";

const MAX_PANELS = 3000;

const text = (value: unknown, max = 160): string | null => {
  if (typeof value === "string") return value.trim().slice(0, max) || null;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return null;
};

/** [900, 300, 18] → whole millimetres; null unless it is three positive numbers. */
function size(value: unknown): [number, number, number] | null {
  if (!Array.isArray(value) || value.length !== 3) return null;
  const numbers = value.map((item) => (typeof item === "number" && Number.isFinite(item) && item > 0 ? Math.round(item * 10) / 10 : null));
  return numbers.every((item) => item !== null) ? (numbers as [number, number, number]) : null;
}

/** A short line for fields whose shape the extension may change (text, a list, or { key: value }). */
function detail(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  if (Array.isArray(value)) {
    const parts = value.map((item) => text(item, 60)).filter(Boolean);
    return parts.length ? parts.join(" × ").slice(0, 200) : null;
  }
  if (typeof value === "object") {
    const parts = Object.entries(value as Record<string, unknown>)
      .map(([key, item]) => (text(item, 60) ? `${key}: ${text(item, 60)}` : null))
      .filter(Boolean);
    return parts.length ? parts.join(", ").slice(0, 200) : null;
  }
  return text(value, 200);
}

export function readPanels(info: { panels?: unknown }): ReleasePanel[] {
  if (!Array.isArray(info.panels)) return [];
  const panels: ReleasePanel[] = [];
  for (const raw of info.panels.slice(0, MAX_PANELS)) {
    if (!raw || typeof raw !== "object") continue;
    const panel = raw as Record<string, unknown>;
    const id = text(panel.id, 80);
    if (!id) continue;
    panels.push({
      id,
      name: text(panel.name) ?? id,
      cabinet: text(panel.cabinet) ?? "Panels",
      cabinetId: text(panel.cabinet_id, 80) ?? "root",
      sizeMm: size(panel.dimensions_mm),
      material: text(panel.material) ?? (Array.isArray(panel.materials) ? text(panel.materials[0]) : null),
      rawCut: detail(panel.raw_cut_mm),
      edgeBand: detail(panel.edge_band),
      status: text(panel.cut_status, 60),
    });
  }
  return panels;
}
