import type { FooterData, HeaderData, Section, ThemeSettings } from "../types/site-content.types.js";
import type { PageView, PublishSnapshot } from "../types/website.types.js";
import { EDITOR_SCHEMA_VERSION } from "../validators/website.validator.js";

type SnapshotSource = {
  theme: ThemeSettings;
  header: HeaderData;
  footer: FooterData;
  pages: PageView[];
};

type SnapshotPage = PublishSnapshot["pages"][number];

/** The fields whose change makes a page's sitemap <lastmod> move forward. */
function pageContentKey(page: Omit<SnapshotPage, "lastModified">): string {
  return JSON.stringify([
    page.name,
    page.slug,
    page.pageType,
    page.seoTitle ?? null,
    page.seoDescription ?? null,
    page.sections,
  ]);
}

/**
 * Builds the immutable content of a published version. Hidden pages and hidden
 * sections are dropped so the snapshot holds exactly what visitors may see.
 * Pages unchanged since the previous live version keep their `lastModified`; the rest get `publishedAt`.
 */
export function buildPublishSnapshot(
  source: SnapshotSource,
  publishedAt: Date,
  previous?: { snapshot: PublishSnapshot; publishedAt: Date } | null,
): PublishSnapshot {
  const previousPages = new Map((previous?.snapshot.pages ?? []).map((page) => [page.id, page]));
  const previousPublishedAt = previous?.publishedAt.toISOString();
  const now = publishedAt.toISOString();

  return {
    schemaVersion: EDITOR_SCHEMA_VERSION,
    site: { language: source.theme.language || "en" },
    theme: source.theme,
    header: source.header,
    footer: source.footer,
    pages: source.pages
      .filter((page) => page.visible)
      .map((page) => {
        const next = {
          id: page.id,
          name: page.name,
          slug: page.slug,
          pageType: page.pageType,
          showInNav: page.showInNav,
          seoTitle: page.seoTitle,
          seoDescription: page.seoDescription,
          seoKeywords: page.seoKeywords,
          // Hidden page-level header/footer still carry page chrome intent ("none" on this page), and on a design-built
          // product page (Material Depot, marked data-wb-pd) the hidden product block keeps /<page>/<product> addresses,
          // so keep those markers in snapshots while dropping other hidden content sections. Hidden blocks are never drawn.
          sections: page.sections.filter(
            (section: Section) =>
              !section.hidden ||
              section.type === "header" ||
              section.type === "footer" ||
              (section.type === "product_detail" && JSON.stringify(page.sections).includes("data-wb-pd")),
          ),
        };
        const before = previousPages.get(page.id);
        const kept = before && pageContentKey(before) === pageContentKey(next) ? (before.lastModified ?? previousPublishedAt) : undefined;
        return { ...next, lastModified: kept ?? now };
      }),
  };
}
