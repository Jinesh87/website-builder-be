import assert from "node:assert/strict";
import { test } from "node:test";
import { SCHOOL_DESIGN } from "../../../seeder/design-library/education/school-admissions.design.js";
import { SCHOOL_CONTENT } from "../../../seeder/design-library/education/school-admissions.content.js";
import { fillSchoolHtml } from "../school-live.js";
import { schoolFilledContent } from "../school-translation.js";

const html = (page: string) => SCHOOL_DESIGN.blocks[page]!.map((s) => (s.data as { html?: string }).html ?? "").join("");
const ml = { t: (text: string) => (text ? `ML:${text}` : text), locale: "ml" };

test("seats and news are shown in the page's language, also when the class names are translated", () => {
  // On a translated page the design's class names are already translated.
  const names = SCHOOL_CONTENT.classes.map((c) => c.name);
  const translatedPage = names.reduce((out, name) => out.split(`>${name}<`).join(`>ML:${name}<`), html("programme-secondary"));
  const out = fillSchoolHtml(translatedPage, SCHOOL_CONTENT, new Map(), ml);
  assert.ok(out.includes("2 ML:available"));
  const news = fillSchoolHtml(html("news-events"), SCHOOL_CONTENT, new Map(), ml);
  assert.ok(news.includes(`ML:${SCHOOL_CONTENT.news[0]!.title}`));
});

test("the Languages page lists the school's wording on the pages that show it", () => {
  const content = schoolFilledContent(SCHOOL_CONTENT)!;
  const news = content.textsShownIn(JSON.stringify(SCHOOL_DESIGN.blocks["news-events"]));
  assert.ok(news.includes(SCHOOL_CONTENT.news[0]!.title));
  assert.ok(content.textsShownIn(JSON.stringify(SCHOOL_DESIGN.blocks["admission-eligibility"])).includes("Few seats left"));
  assert.deepEqual(content.textsShownIn(JSON.stringify(SCHOOL_DESIGN.blocks.gallery)), []);
  assert.ok(!content.withoutSamples(html("news-events")).includes(SCHOOL_CONTENT.news[1]?.title ?? "\u0000"));
});
