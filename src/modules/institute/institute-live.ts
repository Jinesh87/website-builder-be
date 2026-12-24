/**
 * Live pages of an institute website: /course-<id> and /workshop-<id> show the design's course / workshop page
 * (/course, /workshop) filled with that item, and every list of courses and workshops comes from admin.
 */
import * as cheerio from "cheerio";
import { WRITTEN_LANGUAGE, type ContentLanguage } from "../../common/utils/content-language.js";
import { indiaToday } from "../temple-schedule/temple-content.types.js";
import type { PublishSnapshot } from "../websites/types/website.types.js";
import { fillCoursePage, fillWorkshopPage } from "./institute-detail-render.js";
import { productFacts } from "./institute-products.js";
import { fillCourseLists, fillWorkshopLists } from "./institute-render.js";
import { translateCourse, translateWorkshop } from "./institute-translation.js";
import { readInstituteCourses, readInstituteWorkshops, type InstituteCourse, type InstituteWorkshop } from "./institute.types.js";

const MARKS = /data-wb-(?:course|workshop)/;
type ImportedData = { html?: unknown };
type Filler = (html: string) => string;

function fillImported<T extends { imported?: ImportedData | null }>(part: T, fill: Filler): T {
  const html = part.imported?.html;
  if (typeof html !== "string" || !MARKS.test(html)) return part;
  return { ...part, imported: { ...part.imported, html: fill(html) } };
}

/** Which page the address shows, and the course or workshop it is about. */
function route(snapshot: PublishSnapshot, slug: string, courses: InstituteCourse[], workshops: InstituteWorkshop[], upcoming: InstituteWorkshop[]) {
  const own = snapshot.pages.some((page) => page.slug === slug);
  const courseId = !own && /^\/course-([a-z0-9-]+)$/.exec(slug)?.[1];
  const workshopId = !own && /^\/workshop-([a-z0-9-]+)$/.exec(slug)?.[1];
  if (courseId) {
    const course = courses.find((c) => c.id === courseId);
    return course ? { target: "/course", course } : { target: slug };
  }
  if (workshopId) {
    // Past workshops are gone from the site, their pages too.
    const workshop = upcoming.find((w) => w.id === workshopId);
    return workshop ? { target: "/workshop", workshop } : { target: slug };
  }
  if (slug === "/course") return { target: slug, course: courses[0] };
  if (slug === "/workshop") return { target: slug, workshop: upcoming[0] ?? workshops[0] };
  return { target: slug };
}

/**
 * The snapshot with this page's course / workshop content filled in, and the page slug to render.
 * Websites without courses get both back unchanged.
 */
export async function applyInstituteContent<S extends PublishSnapshot>(
  websiteId: string,
  snapshot: S,
  slug: string,
  stored: { courses: unknown; workshops: unknown },
  /** The page's language: courses and workshops are shown in it. */
  language: ContentLanguage = WRITTEN_LANGUAGE,
): Promise<{ snapshot: S; slug: string }> {
  const read = readInstituteCourses(stored.courses);
  if (!read) return { snapshot, slug };
  const courses = read.map((c) => translateCourse(c, language.t));
  const workshops = (readInstituteWorkshops(stored.workshops) ?? []).map((w) => translateWorkshop(w, language.t));
  const today = indiaToday();
  const upcoming = workshops.filter((w) => w.date >= today);
  const { target, course, workshop } = route(snapshot, slug, courses, workshops, upcoming);
  const facts = await productFacts(websiteId, [course?.productId ?? "", workshop?.productId ?? ""]);

  const fill: Filler = (html) => {
    const $ = cheerio.load(html, null, false);
    fillCourseLists($, courses, course);
    fillWorkshopLists($, upcoming, language);
    if (course) fillCoursePage($, course, facts.get(course.productId)?.slug ?? "", language);
    if (workshop) {
      const fact = facts.get(workshop.productId);
      fillWorkshopPage($, workshop, fact?.slug ?? "", fact?.seats ?? workshop.seats, language);
    }
    return $.html();
  };
  const title = course?.name ?? workshop?.name;
  const filled = {
    ...snapshot,
    header: snapshot.header ? fillImported(snapshot.header as { imported?: ImportedData | null }, fill) : snapshot.header,
    footer: snapshot.footer ? fillImported(snapshot.footer as { imported?: ImportedData | null }, fill) : snapshot.footer,
    pages: snapshot.pages.map((page) => {
      if (page.slug !== target) return page;
      const sections = page.sections.map((section) => {
        const data = section.data as ImportedData | undefined;
        if (section.type !== "imported_html" || typeof data?.html !== "string" || !MARKS.test(data.html)) return section;
        return { ...section, data: { ...data, html: fill(data.html) } } as typeof section;
      });
      // The course / workshop page is titled after the one it shows.
      return title && (target === "/course" || target === "/workshop") ? { ...page, sections, name: title } : { ...page, sections };
    }),
  } as S;
  return { snapshot: filled, slug: target };
}
