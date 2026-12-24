/**
 * Website languages for a school's seats, downloads and news: they are filled in when a live page is shown, so
 * they are translated there with the site's own translations, and listed on the Languages page under the pages
 * that show them. Class names are the design's own text (the seat and fee tables), translated with the page.
 */
import { cleanTexts, stripSamples, textsAtSpots, type FilledContent, type Spot } from "../../common/utils/content-language.js";
import { readSchoolContent } from "./school.types.js";

/** Words the seat, download and portal wording is built from. */
export const SCHOOL_WORDS = {
  full: "Full",
  fewSeats: "Few seats left",
  open: "Open",
  available: "available",
  download: "Download",
  prospectus: "Download prospectus (PDF)",
  loadingPortal: "Loading your portal…",
} as const;

/** A school's seats, downloads and news on the Languages page; null for other websites. */
export function schoolFilledContent(stored: unknown): FilledContent | null {
  const content = readSchoolContent(stored);
  if (!content) return null;
  const W = SCHOOL_WORDS;
  const prospectus = content.downloads.some((doc) => doc.url && /prospectus/i.test(doc.title));
  const spots: Spot[] = [
    [/data-wb-school-classes/, content.classes.length ? [W.full, W.fewSeats, W.open, W.available] : []],
    [/data-wb-school-downloads/, [...content.downloads.flatMap((doc) => [doc.title, doc.category]), ...(content.downloads.some((doc) => doc.url) ? [W.download] : [])]],
    [/data-wb-school-prospectus/, prospectus ? [W.prospectus] : []],
    [/data-wb-school-news/, content.news.flatMap((item) => [item.title, item.category, item.text])],
    [/data-wb-school-portal/, [W.loadingPortal]],
  ];
  return {
    key: "school-content",
    name: "School downloads & news",
    textsShownIn: (markup) => cleanTexts(textsAtSpots(markup, spots)),
    withoutSamples: (html) =>
      stripSamples(html, {
        marks: /data-wb-school-(?:classes|downloads|news|prospectus|portal)/,
        lists: [
          ["[data-wb-school-downloads]", ""],
          ["[data-wb-school-news]", ""],
        ],
        filled: [
          "[data-wb-school-doc]",
          "[data-wb-school-item]",
          '[data-wb-school-seats="left"]',
          '[data-wb-school-seats="status"] .pill',
          "[data-wb-school-prospectus]",
          "[data-wb-school-portal]",
        ],
      }),
  };
}
