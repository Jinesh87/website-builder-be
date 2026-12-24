import assert from "node:assert/strict";
import { test } from "node:test";
import * as cheerio from "cheerio";
import { FASHION_DESIGN } from "../../seeder/design-library/ecommerce/fashion-institute.design.js";
import { FASHION_COURSES, FASHION_WORKSHOPS } from "../../seeder/design-library/ecommerce/fashion-institute.seed.js";
import { fillCoursePage, fillWorkshopPage } from "./institute-detail-render.js";
import { fillCourseLists, fillWorkshopLists } from "./institute-render.js";
import { instituteFilledContent, translateCourse, translateWorkshop } from "./institute-translation.js";

const page = (key: string) => FASHION_DESIGN.blocks[key]!.map((s) => (s.data as { html?: string }).html ?? "").join("");
const ml = { t: (text: string) => (text ? `ML:${text}` : text), locale: "ml" };
const workshop = { ...FASHION_WORKSHOPS[0]!, date: "2027-01-09", fee: 0 };

test("courses and workshops are shown in the page's language", () => {
  const $ = cheerio.load(page("home"), null, false);
  const course = FASHION_COURSES[0]!;
  fillCourseLists($, FASHION_COURSES.map((c) => translateCourse(c, ml.t)));
  fillWorkshopLists($, [translateWorkshop(workshop, ml.t)], ml);
  assert.equal($("[data-wb-course-name]").first().text(), `ML:${course.name}`);
  assert.match($("[data-wb-workshop-meta]").first().text(), /ML:Free$/);
  assert.doesNotMatch($("[data-wb-workshop-month]").first().text(), /Jan/);

  const w = cheerio.load(page("workshop"), null, false);
  fillWorkshopPage(w, translateWorkshop(workshop, ml.t), "", 1, ml);
  assert.equal(w("[data-wb-workshop-seats]").text(), "1 ML:seat left");
  assert.equal(w("[data-wb-workshop-instructor]").text(), workshop.instructor);

  const c = cheerio.load(page("course"), null, false);
  fillCoursePage(c, translateCourse({ ...course, reservationFee: 500 }, ml.t), "", ml);
  assert.match(c("[data-wb-course-fee]").text(), /\(ML:reserve a seat for ₹500\)/);
});

test("the Languages page lists each page's course wording, without the design's samples", () => {
  const content = instituteFilledContent(FASHION_COURSES, [workshop], "2027-01-01")!;
  const course = FASHION_COURSES[0]!;
  const home = content.textsShownIn(JSON.stringify(FASHION_DESIGN.blocks.home));
  assert.ok(home.includes(course.name) && home.includes(course.summary) && home.includes("Free"));
  assert.ok(!home.includes(course.overview), "the overview is only on the course page");
  assert.ok(content.textsShownIn(JSON.stringify(FASHION_DESIGN.blocks.course)).includes(course.overview));
  assert.deepEqual(content.textsShownIn(JSON.stringify(FASHION_DESIGN.blocks.gallery)), []);
  const stripped = cheerio.load(content.withoutSamples(page("courses")), null, false);
  assert.equal(stripped("[data-wb-course-card]").length, 1);
  assert.equal(stripped("[data-wb-course-name]").text(), "");
  assert.equal(instituteFilledContent(null, null), null);
});
