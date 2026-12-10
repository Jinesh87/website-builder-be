/**
 * Institute templates (Fashion Institute): courses and workshops the admin manages in Shop → Courses / Workshops.
 * Stored on the website as JSON; each one has its own live page (/course-<id>, /workshop-<id>) built from the
 * design's course / workshop page, and a linked shop product that takes its fees.
 */

export type InstituteImage = { mediaId: string | null; url: string };

/** One syllabus module, e.g. { title: "Blouse stitching", detail: "plain, princess cut, lining" }. */
export type SyllabusModule = { title: string; detail: string };

export type InstituteCourse = {
  /** Address key: the course page is /course-<id>. Made from the name on first save. */
  id: string;
  name: string;
  /** One line under the title and on course cards. */
  summary: string;
  duration: string;
  eligibility: string;
  mode: string;
  overview: string;
  objectives: string[];
  syllabus: SyllabusModule[];
  outcomes: string[];
  skills: string[];
  practical: string[];
  careers: string[];
  /** Choices in the fee form's Batch list, e.g. "January 2027 · Weekday". */
  batches: string[];
  /** Fees in whole rupees: admission (Apply page), seat reservation and the full course fee. */
  applicationFee: number;
  reservationFee: number;
  fullFee: number;
  /** Seats left (the linked product's stock); read from the product, saved back to it. */
  seats: number;
  image: InstituteImage;
  /** Shown in the home page's Featured courses. */
  featured: boolean;
  /** Linked shop product (its three fee choices); "" until the first save. */
  productId: string;
};

export type InstituteWorkshop = {
  /** Address key: the workshop page is /workshop-<id>. */
  id: string;
  name: string;
  /** YYYY-MM-DD; past workshops leave the lists by themselves. */
  date: string;
  /** e.g. "10:00 am". */
  time: string;
  /** e.g. "3 hours", "1 day". */
  duration: string;
  instructor: string;
  description: string;
  /** Fee per seat in whole rupees. */
  fee: number;
  /** Seats left (the linked product's stock). */
  seats: number;
  image: InstituteImage;
  productId: string;
};

export const INSTITUTE_COURSES_MAX = 40;
export const INSTITUTE_WORKSHOPS_MAX = 60;
/** Shop groups whose categories and products belong to the Courses / Workshops sections, not Products. */
export const COURSE_GROUP = "Courses";
export const WORKSHOP_GROUP = "Workshops";
export const INSTITUTE_GROUPS = [COURSE_GROUP, WORKSHOP_GROUP];
/** The three fee choices of a course product, in this order. */
export const FEE_OPTION = "Fee";
export const APPLICATION_FEE = "Application fee";
export const SEAT_RESERVATION = "Seat reservation";
export const FULL_COURSE_FEE = "Full course fee";

export const INSTITUTE_TEMPLATE_KEY = "fashion-institute";

type SetupPage = { templateKey: string | null; slug?: string; sections?: unknown };

/**
 * A Fashion Institute site without its Courses / Workshops yet: one made before they existed, or one made from a
 * Template Studio copy (another template key, so the template's starting courses weren't loaded). Copies are
 * recognised by their pages: Courses, Workshops, and either the shared course page (current design) or an Apply
 * page whose fee step charges the shared "Admissions" application fee (older design).
 */
export function canSetUpInstitute(site: { instituteCourses: unknown; pages: SetupPage[] }): boolean {
  if (site.instituteCourses != null) return false;
  if (site.pages.some((page) => page.templateKey === INSTITUTE_TEMPLATE_KEY)) return true;
  const slugs = new Set(site.pages.map((page) => page.slug));
  if (!slugs.has("/courses") || !slugs.has("/workshops")) return false;
  const coursePage = JSON.stringify(site.pages.find((page) => page.slug === "/course")?.sections ?? "");
  if (coursePage.includes("data-wb-course-page")) return true;
  const apply = JSON.stringify(site.pages.find((page) => page.slug === "/apply")?.sections ?? "");
  return /data-wb-form-step=\\?["']fee/.test(apply) && /data-wb-booking-group=\\?["']Admissions/.test(apply);
}

export function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "item";
}

/** An id from the name that no other item uses ("tailoring", "tailoring-2", …). */
export function uniqueId(name: string, taken: Set<string>): string {
  const base = slugify(name);
  let id = base;
  for (let n = 2; taken.has(id); n += 1) id = `${base}-${n}`;
  taken.add(id);
  return id;
}

const text = (v: unknown) => (typeof v === "string" ? v : "");
const money = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.round(v) : 0);
const lines = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
const objects = (value: unknown[]) =>
  value.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object" && !Array.isArray(item));
function image(v: unknown): InstituteImage {
  const o = v && typeof v === "object" ? (v as Record<string, unknown>) : {};
  return { mediaId: typeof o.mediaId === "string" && o.mediaId ? o.mediaId : null, url: text(o.url) };
}

/** Stored courses; null when the website isn't an institute website. */
export function readInstituteCourses(value: unknown): InstituteCourse[] | null {
  if (!Array.isArray(value)) return null;
  return objects(value)
    .map((c) => ({
      id: text(c.id),
      name: text(c.name),
      summary: text(c.summary),
      duration: text(c.duration),
      eligibility: text(c.eligibility),
      mode: text(c.mode),
      overview: text(c.overview),
      objectives: lines(c.objectives),
      syllabus: Array.isArray(c.syllabus) ? objects(c.syllabus).map((m) => ({ title: text(m.title), detail: text(m.detail) })) : [],
      outcomes: lines(c.outcomes),
      skills: lines(c.skills),
      practical: lines(c.practical),
      careers: lines(c.careers),
      batches: lines(c.batches),
      applicationFee: money(c.applicationFee),
      reservationFee: money(c.reservationFee),
      fullFee: money(c.fullFee),
      seats: money(c.seats),
      image: image(c.image),
      featured: c.featured === true,
      productId: text(c.productId),
    }))
    .filter((c) => c.id && c.name)
    .slice(0, INSTITUTE_COURSES_MAX);
}

/** Stored workshops; null when the website isn't an institute website. */
export function readInstituteWorkshops(value: unknown): InstituteWorkshop[] | null {
  if (!Array.isArray(value)) return null;
  return objects(value)
    .map((w) => ({
      id: text(w.id),
      name: text(w.name),
      date: text(w.date),
      time: text(w.time),
      duration: text(w.duration),
      instructor: text(w.instructor),
      description: text(w.description),
      fee: money(w.fee),
      seats: money(w.seats),
      image: image(w.image),
      productId: text(w.productId),
    }))
    .filter((w) => w.id && w.name && /^\d{4}-\d{2}-\d{2}$/.test(w.date))
    .slice(0, INSTITUTE_WORKSHOPS_MAX);
}
