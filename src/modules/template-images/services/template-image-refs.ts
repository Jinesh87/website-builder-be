/** One picture used by a template, and where it appears. */
export type TemplateImageUse = {
  /** The picture's identity (see pictureId); replacements are keyed by it. */
  url: string;
  /** One full url of it, for showing a thumbnail. */
  sampleUrl: string;
  alt: string;
  places: string[];
};

/**
 * The same photo appears at several sizes (`…/photo-123?w=1000` and `?w=1400`), so a web address without
 * its query is one picture: replacing it changes every size. Other urls (data:, paths) are used as they are.
 */
export function pictureId(url: string): string {
  return /^https?:\/\//i.test(url) ? url.split(/[?#]/)[0] : url;
}

type TemplateContent = { header: unknown; footer: unknown; pages: unknown };

/**
 * A picture in site content is `{ url, alt }`, or an imported-HTML media slot `{ key, kind: "image", url }`.
 * Links use `href`, so they never match.
 */
function isImageRef(value: unknown): value is { url: string; alt: unknown } {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const { url } = value as { url?: unknown };
  if (typeof url !== "string" || url.trim() === "") return false;
  return "alt" in value || (value as { kind?: unknown }).kind === "image";
}

/**
 * Imported HTML is published as its markup, so a replaced media slot's picture is also written into the
 * markup (as the editor does), in plain and `&amp;`-escaped form.
 */
function syncImportedHtml(original: Record<string, unknown>, next: Record<string, unknown>): void {
  if (typeof next.html !== "string" || !Array.isArray(original.mediaSlots) || !Array.isArray(next.mediaSlots)) return;
  let html = next.html;
  original.mediaSlots.forEach((slot, index) => {
    const before = (slot as { url?: unknown })?.url;
    const after = (next.mediaSlots as { url?: unknown }[])[index]?.url;
    if (typeof before !== "string" || typeof after !== "string" || before === after || !before) return;
    html = html.split(before).join(after).split(before.replace(/&/g, "&amp;")).join(after.replace(/&/g, "&amp;"));
  });
  next.html = html;
}

function walk(value: unknown, visit: (image: { url: string; alt: unknown }) => void): void {
  if (Array.isArray(value)) {
    value.forEach((item) => walk(item, visit));
    return;
  }
  if (typeof value !== "object" || value === null) return;
  if (isImageRef(value)) visit(value);
  Object.values(value).forEach((item) => walk(item, visit));
}

/** Every distinct picture in a template, in order of first use, with the pages (or header/footer) it is on. */
export function collectTemplateImages(template: TemplateContent): TemplateImageUse[] {
  const byUrl = new Map<string, TemplateImageUse>();
  const note = (place: string) => (image: { url: string; alt: unknown }) => {
    const id = pictureId(image.url);
    const use = byUrl.get(id) ?? { url: id, sampleUrl: image.url, alt: typeof image.alt === "string" ? image.alt : "", places: [] };
    if (!use.alt && typeof image.alt === "string") use.alt = image.alt;
    if (!use.places.includes(place)) use.places.push(place);
    byUrl.set(id, use);
  };
  walk(template.header, note("Header"));
  const pages = Array.isArray(template.pages) ? template.pages : [];
  for (const page of pages) {
    const name = typeof (page as { name?: unknown })?.name === "string" ? (page as { name: string }).name : "Page";
    walk(page, note(name));
  }
  walk(template.footer, note("Footer"));
  return [...byUrl.values()];
}

/** A copy of `value` with every picture whose pictureId is in `replacements` pointing at its new url. */
export function replaceImageUrls<T>(value: T, replacements: ReadonlyMap<string, string>): T {
  if (replacements.size === 0) return value;
  const copy = (item: unknown): unknown => {
    if (Array.isArray(item)) return item.map(copy);
    if (typeof item !== "object" || item === null) return item;
    const entries = Object.entries(item).map(([key, child]) => [key, copy(child)] as const);
    const next = Object.fromEntries(entries) as Record<string, unknown>;
    if (isImageRef(item) && replacements.has(pictureId(item.url))) next.url = replacements.get(pictureId(item.url));
    syncImportedHtml(item as Record<string, unknown>, next);
    return next;
  };
  return copy(value) as T;
}
