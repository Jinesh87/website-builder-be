/**
 * Website languages for an institute's courses and workshops: they are filled in when a live page is shown, so
 * they are translated there with the site's own translations, and listed on the Languages page under the pages
 * that show them.
 */
import { cleanTexts, stripSamples, textsAtSpots, type FilledContent, type Spot } from "../../common/utils/content-language.js";
import { indiaToday } from "../temple-schedule/temple-content.types.js";
import { readInstituteCourses, readInstituteWorkshops, type InstituteCourse, type InstituteWorkshop } from "./institute.types.js";

/** Words the course and workshop wording is built from; translated like the courses themselves. */
export const INSTITUTE_WORDS = {
  free: "Free",
  fullyBooked: "Fully booked",
  seatLeft: "seat left",
  seatsLeft: "seats left",
  reserve: "reserve a seat for",
} as const;

/** The course as a visitor reads it in the page's language (fees, ids and pictures unchanged). */
export function translateCourse(c: InstituteCourse, t: (text: string) => string): InstituteCourse {
  const all = (values: string[]) => values.map(t);
  return {
    ...c,
    name: t(c.name),
    summary: t(c.summary),
    duration: t(c.duration),
    eligibility: t(c.eligibility),
    mode: t(c.mode),
    overview: t(c.overview),
    objectives: all(c.objectives),
    outcomes: all(c.outcomes),
    practical: all(c.practical),
    careers: all(c.careers),
    skills: all(c.skills),
    batches: all(c.batches),
    syllabus: c.syllabus.map((m) => ({ title: t(m.title), detail: t(m.detail) })),
  };
}

/** The workshop in the page's language. The instructor is a person, so the name stays. */
export function translateWorkshop(w: InstituteWorkshop, t: (text: string) => string): InstituteWorkshop {
  return { ...w, name: t(w.name), description: t(w.description), duration: t(w.duration) };
}

/** An institute's courses and workshops on the Languages page; null for other websites. */
export function instituteFilledContent(storedCourses: unknown, storedWorkshops: unknown, today = indiaToday()): FilledContent | null {
  const courses = readInstituteCourses(storedCourses);
  if (!courses) return null;
  const workshops = readInstituteWorkshops(storedWorkshops) ?? [];
  const upcoming = workshops.filter((w) => w.date >= today);
  // The shared workshop page shows the first workshop when none is coming up.
  const onPage = upcoming.length ? upcoming : workshops.slice(0, 1);
  const names = courses.map((c) => c.name);
  const cards = courses.flatMap((c) => [c.name, c.summary, c.duration, c.eligibility]);
  const coursePage = courses.flatMap((c) => [
    ...[c.name, c.summary, c.overview, c.duration, c.eligibility, c.mode],
    ...c.objectives, ...c.outcomes, ...c.practical, ...c.careers, ...c.skills, ...c.batches,
    ...c.syllabus.flatMap((m) => [m.title, m.detail]),
    ...(c.reservationFee > 0 ? [INSTITUTE_WORDS.reserve] : []),
  ]);
  const freeWord = (list: InstituteWorkshop[]) => (list.some((w) => w.fee <= 0) ? [INSTITUTE_WORDS.free] : []);
  const workshopCards = [...upcoming.flatMap((w) => [w.name, w.duration]), ...freeWord(upcoming)];
  const workshopPage = [
    ...onPage.flatMap((w) => [w.name, w.description, w.duration]),
    ...freeWord(onPage),
    ...(onPage.length ? [INSTITUTE_WORDS.fullyBooked, INSTITUTE_WORDS.seatLeft, INSTITUTE_WORDS.seatsLeft] : []),
  ];
  const spots: Spot[] = [
    [/data-wb-courses(?![-\w])/, cards],
    [/data-wb-course-(?:links|options)(?![-\w])/, names],
    [/data-wb-course-page/, coursePage],
    [/data-wb-workshops(?![-\w])/, workshopCards],
    [/data-wb-workshop-page/, workshopPage],
  ];
  return {
    key: "institute-content",
    name: "Courses & workshops",
    textsShownIn: (markup) => cleanTexts(textsAtSpots(markup, spots)),
    withoutSamples: (html) =>
      stripSamples(html, {
        marks: /data-wb-(?:course|workshop)/,
        lists: [
          ["[data-wb-courses]", "[data-wb-course-card]"],
          ["[data-wb-course-links]", "[data-wb-course-link-item]"],
          ["[data-wb-workshops]", "[data-wb-workshop-card]"],
          ["[data-wb-course-list]", ""],
          ["[data-wb-course-syllabus]", ""],
          ["[data-wb-course-skills]", ""],
        ],
        dropped: ["option[data-wb-course-option]", "select[data-wb-course-batches] option", "[data-wb-booking-product] option"],
        filled: [
          ...["name", "summary", "overview", "duration", "eligibility", "mode", "fee", "appfee"].map((m) => `[data-wb-course-${m}]`),
          ...["day", "month", "name", "meta", "desc", "date", "time", "duration", "instructor", "seats", "fee"].map((m) => `[data-wb-workshop-${m}]`),
          "[data-wb-course-link-item]",
          "[data-wb-course-list] > *",
          "[data-wb-course-skills] > *",
          "[data-wb-course-syllabus] summary",
          "[data-wb-course-syllabus] p",
        ],
      }),
  };
}
