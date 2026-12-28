import type { FilledContent } from "../../../common/utils/content-language.js";
import { instituteFilledContent } from "../../institute/institute-translation.js";
import { jewelleryFilledContent } from "../../jewellery/jewellery-translation.js";
import { schoolFilledContent } from "../../school/school-translation.js";
import { templeFilledContent } from "../../temple-schedule/temple-translation.js";
import type { PublishSnapshot } from "../../websites/types/website.types.js";
import { collectTranslatableGroups, HEADER_FOOTER_KEY, textGroup, type TextGroup } from "./translatable-text.js";
import { SHOP_PRODUCTS_KEY, SHOP_PRODUCTS_NAME } from "./product-translation.js";
import { bookingWordsContent } from "./booking-words.js";

/** Key of a temple's admin content (schedule, festivals, programmes) among the Languages page's groups. */
export const TEMPLE_CONTENT_KEY = "temple-content";

/** What a website's translatable text is read from: the live version plus content filled in on the live page. */
export type SiteTextSource = {
  snapshot: unknown;
  translateMenu: boolean;
  translateFooter?: boolean;
  templeSchedule?: unknown;
  templeFestivals?: unknown;
  templeProgrammes?: unknown;
  instituteCourses?: unknown;
  instituteWorkshops?: unknown;
  jewelleryCollections?: unknown;
  jewelleryPortfolio?: unknown;
  schoolContent?: unknown;
  /** Shop product words (Languages → "Translate shop products"); absent or [] when that is off. */
  productTexts?: string[];
};

/** The website fields `SiteTextSource` reads besides the snapshot, for a Prisma select. */
export const FILLED_CONTENT_FIELDS = {
  templeSchedule: true,
  templeFestivals: true,
  templeProgrammes: true,
  instituteCourses: true,
  instituteWorkshops: true,
  jewelleryCollections: true,
  jewelleryPortfolio: true,
  schoolContent: true,
} as const;

type ImportedPart = { imported?: { html?: unknown } | null };

function filledContents(source: SiteTextSource): FilledContent[] {
  return [
    templeFilledContent(source),
    instituteFilledContent(source.instituteCourses, source.instituteWorkshops),
    jewelleryFilledContent(source.jewelleryCollections, source.jewelleryPortfolio),
    schoolFilledContent(source.schoolContent),
    bookingWordsContent,
  ].filter((content): content is FilledContent => Boolean(content));
}

/** The snapshot as visitors read it: without the design's samples that the live page replaces. */
function withoutSamples(snapshot: PublishSnapshot, contents: FilledContent[]): PublishSnapshot {
  const strip = (html: string) => contents.reduce((out, content) => content.withoutSamples(out), html);
  const part = <T,>(value: T): T => {
    const imported = (value as ImportedPart | null)?.imported;
    if (!imported || typeof imported.html !== "string") return value;
    return { ...value, imported: { ...imported, html: strip(imported.html) } };
  };
  return {
    ...snapshot,
    header: part(snapshot.header),
    footer: part(snapshot.footer),
    pages: snapshot.pages.map((page) => ({
      ...page,
      sections: page.sections.map((section) => {
        const data = section.data as { html?: unknown } | undefined;
        if (section.type !== "imported_html" || typeof data?.html !== "string") return section;
        return { ...section, data: { ...data, html: strip(data.html) } } as typeof section;
      }),
    })),
  };
}

/**
 * The live site's text by page, then the header and footer, then content kept in admin and filled in when a page
 * is shown (a temple's festivals, an institute's courses, a jeweller's collections, a school's news), one row
 * each. Each page also lists the admin wording it shows, and not the design's samples the live page replaces.
 * [] before the first publish.
 */
export function siteTextGroups(source: SiteTextSource): TextGroup[] {
  if (!source.snapshot) return [];
  const contents = filledContents(source);
  const snapshot = withoutSamples(source.snapshot as PublishSnapshot, contents);
  const groups = collectTranslatableGroups(snapshot, { translateMenu: source.translateMenu, translateFooter: source.translateFooter });
  const markupOf = (key: string): string => {
    const page = snapshot.pages.find((candidate) => candidate.id === key);
    if (page) return JSON.stringify(page.sections);
    return key === HEADER_FOOTER_KEY ? JSON.stringify([snapshot.header, snapshot.footer]) : "";
  };
  const shownOn = (key: string): string[] => {
    const markup = markupOf(key);
    return markup ? contents.flatMap((content) => content.textsShownIn(markup)) : [];
  };
  const withContent = groups.map((group) => {
    const shown = shownOn(group.key);
    return shown.length ? { ...group, texts: textGroup(group.key, group.name, [...group.texts, ...shown]).texts } : group;
  });
  // Each content's own row lists only what some page shows.
  const rows = contents.flatMap((content) => {
    const shown = [...new Set(withContent.flatMap((group) => content.textsShownIn(markupOf(group.key))))];
    return shown.length ? [textGroup(content.key, content.name, shown)] : [];
  });
  const products = source.productTexts?.length ? [textGroup(SHOP_PRODUCTS_KEY, SHOP_PRODUCTS_NAME, source.productTexts)] : [];
  return [...withContent, ...rows, ...products];
}
