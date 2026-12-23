/**
 * Temple Connect home banner as a picture slider (requirement: Deity, Temple and one more picture, each with its
 * own words). The banner's text-and-picture row becomes slide 1 and two more slides are added after it; the page
 * runtime fades between them (frontend imported-ui-runtime.js, data-wb-slider). One slide left = a plain banner.
 * Owners add, remove, reorder and edit slides in the editor ("Slides" list of the block).
 * Also used to upgrade copies of the template made before the slider (see upgrade-temple-copies.ts).
 */
type ImportedData = {
  html: string;
  css?: string;
  scope?: string;
  texts?: { id: string; label: string; value: string }[];
  mediaSlots?: { key: string; kind: string; url: string; alt?: string }[];
};

type Slide = { eyebrow: string; heading: string; lead: string; buttons: [{ label: string; href: string }, { label: string; href: string }]; image: string; alt: string };

const OPEN = '<div class="hero"><div class="wrap">';
/** End of the first (only) row: its picture, then the row and the banner close, then the quick-links bar. */
const ROW_END = /(<img class="scene"[^>]*data-wb-media-key="m\d+"[^>]*>\s*)<\/div><\/div>(<nav class="quick")/;

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function slidesFor(assets: string): Slide[] {
  return [
    {
      eyebrow: "Sree Durga Devi",
      heading: "Seek the blessings of the Devi",
      lead: "Daily poojas at the sreekovil from early morning. Book your offering in your birth star and we will perform it for you.",
      buttons: [
        { label: "Book an offering", href: "/poojas" },
        { label: "Contact the temple", href: "/contact" },
      ],
      image: `${assets}/gallery/sreekovil-dawn.svg`,
      alt: "The sreekovil at dawn with oil lamps lit",
    },
    {
      eyebrow: "Festivals",
      heading: "Celebrate every festival with us",
      lead: "Pooram, Navarathri and the monthly Mahanivedhyam. See the dates, sponsor a day and take part.",
      buttons: [
        { label: "Festival calendar", href: "/festivals" },
        { label: "Make a donation", href: "/donate" },
      ],
      image: `${assets}/gallery/utsavam-procession.svg`,
      alt: "Temple festival procession with caparisoned elephants",
    },
  ];
}

const SLIDE_CSS = (scope: string) =>
  `\n.wb-site .${scope} .hero [data-wb-slide] h2{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.1;text-wrap:balance;margin:0 0 .4em;font-size:clamp(34px,5cqw,52px)}` +
  `\n.wb-site .${scope} .hero [data-wb-slider]{padding-bottom:clamp(30px,4cqw,44px)}`;

/** True when the banner is already a slider (or isn't the Temple Connect banner at all). */
export function hasHeroSlides(html: string): boolean {
  return html.includes("data-wb-slider") || !html.includes(OPEN) || !ROW_END.test(html);
}

/** The banner block with slides; returns it unchanged when it already has them or isn't the temple banner. */
export function withHeroSlides<T extends { data: unknown }>(section: T, assets: string): T {
  const data = section.data as ImportedData;
  if (typeof data?.html !== "string" || hasHeroSlides(data.html)) return section;
  const numbers = (attr: string) => [...data.html.matchAll(new RegExp(`${attr}="[tm](\\d+)"`, "g"))].map((m) => Number(m[1]));
  let text = Math.max(-1, ...numbers("data-wb-text-id"));
  let media = Math.max(-1, ...numbers("data-wb-media-key"));
  const texts = [...(data.texts ?? [])];
  const mediaSlots = [...(data.mediaSlots ?? [])];
  const t = (label: string, value: string) => {
    const id = `t${++text}`;
    texts.push({ id, label, value });
    return `data-wb-text-id="${id}"`;
  };

  const slides = slidesFor(assets)
    .map((slide) => {
      const key = `m${++media}`;
      mediaSlots.push({ key, kind: "image", url: slide.image, alt: slide.alt });
      const [first, second] = slide.buttons;
      return (
        `<div class="wrap" data-wb-slide="">\n <div>\n  <div class="eyebrow" ${t("Text", slide.eyebrow)}>${esc(slide.eyebrow)}</div>\n` +
        `  <h2 ${t("Heading", slide.heading)}>${esc(slide.heading)}</h2>\n  <p class="lead" ${t("Paragraph", slide.lead)}>${esc(slide.lead)}</p>\n` +
        `  <div class="cta"><a class="btn" href="${first.href}" ${t("Link", first.label)}>${esc(first.label)}</a>` +
        `<a class="btn ghost" href="${second.href}" ${t("Link", second.label)}>${esc(second.label)}</a></div>\n </div>\n` +
        ` <img class="scene" src="${slide.image}" alt="${esc(slide.alt)}" data-wb-media-key="${key}">\n</div>`
      );
    })
    .join("");

  const html = data.html
    .replace(OPEN, '<div class="hero"><div data-wb-slider=""><div class="wrap" data-wb-slide="">')
    .replace(ROW_END, (_all, picture: string, nav: string) => `${picture}</div>${slides}</div></div>${nav}`);
  // Entries follow page order: the new slides come right after the first slide's parts.
  const order = [...html.matchAll(/data-wb-text-id="(t\d+)"/g)].map((m) => m[1]);
  texts.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const css = `${data.css ?? ""}${data.scope ? SLIDE_CSS(data.scope) : ""}`;
  return { ...section, data: { ...data, html, css, texts, mediaSlots } } as T;
}
