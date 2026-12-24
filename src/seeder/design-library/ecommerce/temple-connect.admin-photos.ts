/**
 * Temple Connect About page, Temple administration: a square photo above the name on each member card (sheet 4.6), starting as a
 * plain person outline until the temple sends real photos. Each photo is an editable picture, so the owner uploads
 * or changes it in the editor, and a card copied with "Add a copy below" brings its own photo spot.
 */
type Slot = { key: string; kind: string; url: string; alt?: string };
type Data = { html?: string; css?: string; scope?: string; mediaSlots?: Slot[] };

const PHOTO_CSS = (scope: string) =>
  `\n.wb-site .${scope} .pill3 .person{display:block;width:100%;height:auto;aspect-ratio:1/1;border-radius:10px;object-fit:cover;margin:0 0 14px;border:1px solid #e7dac3;background:#f3e9d8}`;
/** The first design's round 88px photo rule. */
const ROUND_PHOTO = /\n\.wb-site \.(wbi-[a-z0-9]+) \.pill3 \.person\{display:block;width:88px;height:88px;border-radius:50%;[^}]*\}/;

/** The administration block with square photos instead of the first round ones; null when nothing to change. */
export function withSquarePhotos<T extends { data?: unknown }>(s: T): T | null {
  const data = (s.data ?? {}) as Data;
  const css = data.css ?? "";
  const round = ROUND_PHOTO.exec(css);
  if (!round) return null;
  return { ...s, data: { ...data, css: css.replace(round[0], PHOTO_CSS(round[1]!)) } };
}

/** The administration block with a photo on every card; null when it isn't that block or already has photos. */
export function withAdminPhotos<T extends { data?: unknown }>(s: T, assets: string): T | null {
  const data = (s.data ?? {}) as Data;
  const html = data.html ?? "";
  const at = html.indexOf('class="pill3"');
  if (at < 0 || html.includes('class="person"') || !data.scope) return null;
  const used = [...html.matchAll(/data-wb-media-key="m(\d+)"/g)].map((m) => Number(m[1]));
  let n = used.length ? Math.max(...used) + 1 : 0;
  const slots: Slot[] = [];
  const url = `${assets}/person.svg`;
  const cards = html.slice(at).replace(/<div class="card">(\s*)<h3([^>]*)>([^<]*)<\/h3>/g, (_all, gap: string, attrs: string, title: string) => {
    const key = `m${n++}`;
    const alt = `Photo of the ${title.trim() || "member"}`;
    slots.push({ key, kind: "image", url, alt });
    return `<div class="card">${gap}<img class="person" src="${url}" alt="${alt}" loading="lazy" data-wb-media-key="${key}"><h3${attrs}>${title}</h3>`;
  });
  if (slots.length === 0) return null;
  return {
    ...s,
    data: { ...data, html: html.slice(0, at) + cards, css: `${data.css ?? ""}${PHOTO_CSS(data.scope)}`, mediaSlots: [...(data.mediaSlots ?? []), ...slots] },
  };
}
