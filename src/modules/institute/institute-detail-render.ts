/**
 * Fills one course or workshop into the design's course / workshop page (the page the live site shows at
 * /course-<id> and /workshop-<id>). Marks live inside `data-wb-course-page` / `data-wb-workshop-page`:
 *
 * Course — `-name`, `-summary`, `-overview`, `-duration`, `-eligibility`, `-mode`, `-fee`, `-appfee`, `-image`;
 * `data-wb-course-list="objectives|outcomes|practical|careers"` (first li is the design; an empty list hides
 * with its heading), `data-wb-course-syllabus` (first <details>), `data-wb-course-skills` (first chip),
 * `data-wb-course-apply` (href), `data-wb-course-whatsapp` (its message names the course in place of
 * `data-wb-course-sample`), `select[data-wb-course-batches]`, and the fee form (`data-wb-booking-pick`).
 *
 * Workshop — `-name`, `-desc`, `-date`, `-time`, `-duration`, `-instructor`, `-seats`, `-fee`, `-image`, fee form.
 */
import type * as cheerio from "cheerio";
import { WRITTEN_LANGUAGE, type ContentLanguage } from "../../common/utils/content-language.js";
import { inr, longDate, setImage, setText, unText, workshopFee } from "./institute-render.js";
import { INSTITUTE_WORDS } from "./institute-translation.js";
import type { InstituteCourse, InstituteWorkshop } from "./institute.types.js";

type $T = cheerio.CheerioAPI;
type Node = ReturnType<$T>;
const esc = (s: string) => s.replace(/[&<>"]/g, (ch) => `&#${ch.charCodeAt(0)};`);

/** First child is the design: one copy per value; nothing left hides the list and the heading before it. */
function fillList($: $T, list: Node, values: string[], fill: (item: Node, value: string, index: number) => void): void {
  const design = list.children().first();
  if (!design.length) return;
  const copies = values.map((value, index) => {
    const item = design.clone();
    unText(item);
    fill(item, value, index);
    return $.html(item);
  });
  list.empty().append(copies.join(""));
  const heading = list.prev("h2, h3");
  if (values.length) {
    list.removeAttr("hidden");
    heading.removeAttr("hidden");
  } else {
    list.attr("hidden", "");
    heading.attr("hidden", "");
  }
}

function fillBooking(page: Node, name: string, productSlug: string): void {
  const form = page.find("form[data-wb-booking]");
  if (productSlug) form.attr("data-wb-booking-pick", productSlug);
  form.find("[data-wb-booking-product]").html(`<option>${esc(name)}</option>`);
}

/** `c` is already in the page's language (translateCourse); `language` words the fee. */
export function fillCoursePage($: $T, c: InstituteCourse, productSlug: string, language: ContentLanguage = WRITTEN_LANGUAGE): void {
  $("[data-wb-course-page]").each((_, el) => {
    const page = $(el);
    setText(page, "data-wb-course-name", c.name);
    setText(page, "data-wb-course-summary", c.summary);
    setText(page, "data-wb-course-overview", c.overview);
    setText(page, "data-wb-course-duration", c.duration);
    setText(page, "data-wb-course-eligibility", c.eligibility);
    setText(page, "data-wb-course-mode", c.mode);
    setText(page, "data-wb-course-fee", c.reservationFee > 0 ? `${inr(c.fullFee)} (${language.t(INSTITUTE_WORDS.reserve)} ${inr(c.reservationFee)})` : inr(c.fullFee));
    setText(page, "data-wb-course-appfee", inr(c.applicationFee));
    setImage(page, "data-wb-course-image", c.image.url, c.name);
    const lists: Record<string, string[]> = { objectives: c.objectives, outcomes: c.outcomes, practical: c.practical, careers: c.careers };
    page.find("[data-wb-course-list]").each((_, listEl) => {
      const list = $(listEl);
      fillList($, list, lists[list.attr("data-wb-course-list") ?? ""] ?? [], (item, value) => item.text(value));
    });
    page.find("[data-wb-course-syllabus]").each((_, listEl) => {
      fillList($, $(listEl), c.syllabus.map((m) => m.title), (item, _v, i) => {
        const module = c.syllabus[i]!;
        item.find("summary").text(module.title);
        if (module.detail) item.find("p").text(module.detail);
        else item.find("p").remove();
        if (i === 0) item.attr("open", "");
        else item.removeAttr("open");
      });
    });
    page.find("[data-wb-course-skills]").each((_, listEl) => fillList($, $(listEl), c.skills, (item, value) => item.text(value)));
    page.find("[data-wb-course-apply]").attr("href", `/apply?course=${encodeURIComponent(c.name)}${productSlug ? `&pick=${productSlug}` : ""}`);
    page.find("[data-wb-course-whatsapp]").each((_, linkEl) => {
      const link = $(linkEl);
      const sample = link.attr("data-wb-course-sample") ?? "";
      const href = link.attr("href") ?? "";
      const at = href.indexOf("text=");
      if (!sample || at < 0) return;
      const message = decodeURIComponent(href.slice(at + 5)).split(sample).join(c.name);
      link.attr("href", `${href.slice(0, at + 5)}${encodeURIComponent(message)}`).attr("data-wb-course-sample", c.name);
    });
    page.find("select[data-wb-course-batches]").each((_, selectEl) => {
      if (c.batches.length) $(selectEl).html(c.batches.map((b) => `<option>${esc(b)}</option>`).join(""));
    });
    fillBooking(page, c.name, productSlug);
  });
}

/** `w` is already in the page's language (translateWorkshop); `language` words the date, seats and fee. */
export function fillWorkshopPage($: $T, w: InstituteWorkshop, productSlug: string, seatsLeft: number, language: ContentLanguage = WRITTEN_LANGUAGE): void {
  const { t } = language;
  $("[data-wb-workshop-page]").each((_, el) => {
    const page = $(el);
    setText(page, "data-wb-workshop-name", w.name);
    setText(page, "data-wb-workshop-desc", w.description);
    setText(page, "data-wb-workshop-date", longDate(w.date, language));
    setText(page, "data-wb-workshop-time", w.time);
    setText(page, "data-wb-workshop-duration", w.duration);
    setText(page, "data-wb-workshop-instructor", w.instructor);
    setText(page, "data-wb-workshop-seats", seatsLeft > 0 ? `${seatsLeft} ${t(seatsLeft === 1 ? INSTITUTE_WORDS.seatLeft : INSTITUTE_WORDS.seatsLeft)}` : t(INSTITUTE_WORDS.fullyBooked));
    setText(page, "data-wb-workshop-fee", workshopFee(w, language));
    setImage(page, "data-wb-workshop-image", w.image.url, w.name);
    fillBooking(page, w.name, productSlug);
  });
}
