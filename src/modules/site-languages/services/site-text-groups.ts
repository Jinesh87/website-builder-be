import { readTempleFestivals, readTempleProgrammes } from "../../temple-schedule/temple-content.types.js";
import { readTempleSchedule } from "../../temple-schedule/temple-schedule.types.js";
import { templeTextKinds, templeTextsShownIn, withoutTempleSamples } from "../../temple-schedule/temple-translation.js";
import type { PublishSnapshot } from "../../websites/types/website.types.js";
import { collectTranslatableGroups, HEADER_FOOTER_KEY, textGroup, type TextGroup } from "./translatable-text.js";

/** Key of a temple's admin content (schedule, festivals, programmes) among the Languages page's groups. */
export const TEMPLE_CONTENT_KEY = "temple-content";

/** What a website's translatable text is read from: the live version plus content filled in on the live page. */
export type SiteTextSource = {
  snapshot: unknown;
  translateMenu: boolean;
  templeSchedule?: unknown;
  templeFestivals?: unknown;
  templeProgrammes?: unknown;
};

type ImportedPart = { imported?: { html?: unknown } | null };

function strippedPart<T>(part: T): T {
  const imported = (part as ImportedPart | null)?.imported;
  if (!imported || typeof imported.html !== "string") return part;
  return { ...part, imported: { ...imported, html: withoutTempleSamples(imported.html) } };
}

/** The snapshot as visitors read it: without the design's sample festivals, programmes and schedule rows. */
function withoutSamples(snapshot: PublishSnapshot): PublishSnapshot {
  return {
    ...snapshot,
    header: strippedPart(snapshot.header),
    footer: strippedPart(snapshot.footer),
    pages: snapshot.pages.map((page) => ({
      ...page,
      sections: page.sections.map((section) => {
        const data = section.data as { html?: unknown } | undefined;
        if (section.type !== "imported_html" || typeof data?.html !== "string") return section;
        return { ...section, data: { ...data, html: withoutTempleSamples(data.html) } } as typeof section;
      }),
    })),
  };
}

/**
 * The live site's text by page, then the header and footer, then a temple's schedule, festivals and programmes
 * (they are kept in admin, not in the page, and filled in when a page is shown). Each page also lists the temple
 * wording it shows (festival cards under Festivals, the countdown on Home), and not the design's samples the
 * live page replaces. [] before the first publish.
 */
export function siteTextGroups(source: SiteTextSource): TextGroup[] {
  if (!source.snapshot) return [];
  const snapshot = withoutSamples(source.snapshot as PublishSnapshot);
  const groups = collectTranslatableGroups(snapshot, { translateMenu: source.translateMenu });
  const kinds = templeTextKinds({
    schedule: readTempleSchedule(source.templeSchedule),
    festivals: readTempleFestivals(source.templeFestivals),
    programmes: readTempleProgrammes(source.templeProgrammes),
  });
  const shownOn = (key: string): string[] => {
    const page = snapshot.pages.find((candidate) => candidate.id === key);
    if (page) return templeTextsShownIn(JSON.stringify(page.sections), kinds);
    return key === HEADER_FOOTER_KEY ? templeTextsShownIn(JSON.stringify([snapshot.header, snapshot.footer]), kinds) : [];
  };
  const withTemple = groups.map((group) => {
    const shown = shownOn(group.key);
    return shown.length ? { ...group, texts: textGroup(group.key, group.name, [...group.texts, ...shown]).texts } : group;
  });
  // The temple's own row lists only what some page shows.
  const shown = [...new Set(withTemple.flatMap((group) => shownOn(group.key)))];
  if (!shown.length) return withTemple;
  return [...withTemple, textGroup(TEMPLE_CONTENT_KEY, "Temple schedule, festivals & programmes", shown)];
}
