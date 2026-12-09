/**
 * Empty picture spots: sections whose design shows a picture but the template left it empty, so the site
 * draws a placeholder there (e.g. the premium boutique's hero collage). Super Admin can fill them.
 * A spot is addressed as `slot:<page slug>|<section index>|<field path>`, stored like a picture's url.
 * Keep in step with frontend/src/site-kit/template-image-replace.ts.
 */

export type EmptyPictureSpot = { key: string; label: string; place: string };

type Data = Record<string, unknown>;
type Rule = (data: Data) => { path: string; label: string }[];

const SLOT_PREFIX = "slot:";

/** Picture fields each section design draws a placeholder for when they are empty. */
const RULES: Record<string, Rule> = {
  hero: (data) => {
    if (data.variant !== "arch-collage") return [];
    const count = data.collagePhotos === 1 || data.collagePhotos === 2 ? data.collagePhotos : 3;
    return ["image", "secondaryImage", "tertiaryImage"].slice(0, count).map((path, index) => ({ path, label: `Hero photo ${index + 1}` }));
  },
  services: (data) =>
    data.variant === "collection-cards" && Array.isArray(data.items)
      ? data.items.map((item, index) => ({
          path: `items.${index}.image`,
          label: `${typeof (item as Data)?.title === "string" ? (item as Data).title : `Card ${index + 1}`} picture`,
        }))
      : [],
  cta: (data) => (data.variant === "split-banner" ? [{ path: "image", label: "Banner picture" }] : []),
  split: () => [{ path: "image", label: "Section picture" }],
  media: () => [{ path: "image", label: "Picture" }],
  auth: (data) =>
    data.variant === "illustration-frame" || data.variant === "product-showcase" ? [{ path: "panel.image", label: "Login picture" }] : [],
};

function getAt(value: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((current, part) => (current && typeof current === "object" ? (current as Data)[part] : undefined), value);
}

function setAt(target: Data, path: string, value: unknown): void {
  const parts = path.split(".");
  let current: Data = target;
  for (const part of parts.slice(0, -1)) {
    if (!current[part] || typeof current[part] !== "object") current[part] = {};
    current = current[part] as Data;
  }
  current[parts[parts.length - 1]] = value;
}

const hasPicture = (value: unknown) => typeof (value as { url?: unknown })?.url === "string" && (value as { url: string }).url.trim() !== "";

type PageLike = { name?: unknown; slug?: unknown; sections?: unknown };

/** Every empty picture spot of a template's pages. */
export function collectEmptySpots(pages: unknown): EmptyPictureSpot[] {
  if (!Array.isArray(pages)) return [];
  return (pages as PageLike[]).flatMap((page) => {
    const sections = Array.isArray(page.sections) ? (page.sections as { type?: unknown; data?: unknown }[]) : [];
    return sections.flatMap((section, index) => {
      const rule = typeof section.type === "string" ? RULES[section.type] : undefined;
      const data = (section.data ?? {}) as Data;
      if (!rule) return [];
      return rule(data)
        .filter((spot) => !hasPicture(getAt(data, spot.path)))
        .map((spot) => ({
          key: `${SLOT_PREFIX}${String(page.slug)}|${index}|${spot.path}`,
          label: spot.label,
          place: typeof page.name === "string" ? page.name : "Page",
        }));
    });
  });
}

export const isSpotKey = (key: string) => key.startsWith(SLOT_PREFIX);

/** Puts the chosen pictures into their empty spots. `pages` is changed in place (pass a copy). */
export function fillEmptySpots(pages: unknown, filled: ReadonlyMap<string, string>): void {
  if (!Array.isArray(pages)) return;
  for (const [key, url] of filled) {
    if (!isSpotKey(key)) continue;
    const [slug, index, path] = key.slice(SLOT_PREFIX.length).split("|");
    const page = (pages as PageLike[]).find((candidate) => candidate.slug === slug);
    const section = Array.isArray(page?.sections) ? (page.sections as { data?: unknown }[])[Number(index)] : undefined;
    if (!section?.data || typeof section.data !== "object" || !path) continue;
    // Only an empty spot: if the template's code gives it a picture later, that one wins.
    if (!hasPicture(getAt(section.data, path))) setAt(section.data as Data, path, { url, alt: "" });
  }
}
