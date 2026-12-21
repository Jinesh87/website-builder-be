import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SCHOOL_DESIGN } from "../../../seeder/design-library/education/school-admissions.design.js";
import { SCHOOL_CONTENT } from "../../../seeder/design-library/education/school-admissions.content.js";
import { SCHOOL_ADMISSIONS } from "../../../seeder/design-library/education/school-admissions.js";
import { templateProblems } from "../../../seeder/seed-design-library.js";
import { fillSchoolHtml } from "../school-live.js";
import { documentsOf } from "../school-records.js";
import { answersOf, noteHasReference, readSchoolContent } from "../school.types.js";

const html = (page: string) => SCHOOL_DESIGN.blocks[page]!.map((s) => (s.data as { html?: string }).html ?? "").join("");

describe("school content", () => {
  it("is off for a website without it and drops broken rows", () => {
    assert.equal(readSchoolContent(null), null);
    assert.equal(readSchoolContent([]), null);
    assert.deepEqual(readSchoolContent({ classes: [{ name: "LKG", seats: "4" }, { seats: 3 }, null] })!.classes, [{ name: "LKG", seats: 4, applicationFee: 0, registrationFee: 0, admissionFee: 0 }]);
  });

  it("reads the application's answers by label", () => {
    const answers = answersOf([{ label: "Student full name", value: "Aarav" }, { label: "Class seeking admission", value: "LKG" }]);
    assert.deepEqual([answers.student, answers.className, answers.father], ["Aarav", "LKG", ""]);
  });

  it("matches a fee to exactly one application", () => {
    assert.equal(noteHasReference("Student: Aarav · Application: ENQ-1", 1), true);
    assert.equal(noteHasReference("application: enq 1", 1), true);
    assert.equal(noteHasReference("Application: ENQ-12", 1), false);
    assert.equal(noteHasReference(null, 1), false);
  });

  it("knows which documents came, were asked for and are verified", () => {
    const row = {
      documents: { "Birth certificate": { status: "VERIFIED" }, "Address proof": { status: "REQUESTED", note: "Not clear" }, "Transfer certificate": { status: "VERIFIED" } },
      enquiry: { attachments: [{ id: "a", label: "Birth certificate", fileName: "b.pdf" }, { id: "c", label: "Student photograph", fileName: "p.jpg" }] },
    };
    const state = Object.fromEntries(documentsOf(row).map((d) => [d.label, d.status]));
    assert.deepEqual({ ...state, ...{ "Birth certificate": "VERIFIED", "Address proof": "REQUESTED", "Student photograph": "RECEIVED", "Transfer certificate": "MISSING", "Student Aadhaar": "MISSING" } }, state);
  });
});

describe("school template", () => {
  it("passes the checks a template needs to appear in the gallery", () => {
    assert.deepEqual(templateProblems(SCHOOL_ADMISSIONS.template), []);
  });
});

describe("school pages", () => {
  const fill = (page: string, content = SCHOOL_CONTENT, taken = new Map<string, number>()) => fillSchoolHtml(html(page), content, taken);

  it("shows the seats left", () => {
    assert.ok(fill("programme-secondary").includes("2 available"));
    assert.match(fill("programme-secondary", SCHOOL_CONTENT, new Map([["Class X", 2]])), /data-wb-school-seats="left"[^>]*>Full</);
    assert.ok(fill("admission-eligibility").includes("Few seats left"));
  });

  it("shows each class's fees and the total paid on admission", () => {
    const cells = (page: string) => [...page.matchAll(/data-wb-school-fee="(\w+)"[^>]*>([^<]*)</g)].slice(0, 4).map((m) => [m[1], m[2]]);
    const [first, ...rest] = SCHOOL_CONTENT.classes;
    const content = { ...SCHOOL_CONTENT, classes: [{ ...first!, applicationFee: 0, registrationFee: 1500, admissionFee: 120000 }, ...rest] };
    assert.deepEqual(cells(fill("fee-structure", content)), [["application", "–"], ["registration", "₹1,500"], ["admission", "₹1,20,000"], ["total", "₹1,21,500"]]);
    assert.ok(fill("programme-kindergarten", content).includes("₹1,20,000"));
    assert.ok(fill("fee-structure").includes("₹17,000"));
  });

  it("asks for no payment after applying when no class has an application fee", () => {
    const free = { ...SCHOOL_CONTENT, classes: SCHOOL_CONTENT.classes.map((c) => ({ ...c, applicationFee: 0 })) };
    assert.ok(fill("apply-online").includes("application-fee"));
    assert.ok(!fill("apply-online", free).includes("application-fee"));
  });

  it("links files and keeps Request copy without one", () => {
    const [first, ...rest] = SCHOOL_CONTENT.downloads;
    const content = { ...SCHOOL_CONTENT, downloads: [{ ...first!, url: "https://x.test/p.pdf", size: "2 MB" }, ...rest] };
    const page = fill("downloads", content);
    assert.ok(page.includes('href="https://x.test/p.pdf"'));
    assert.equal(page.match(/Request copy/g)?.length, rest.length);
    assert.ok(fill("prospectus", content).includes('href="https://x.test/p.pdf"'));
  });

  it("puts news on Home (three) and the News page (all), as plain text", () => {
    const news = [{ title: "<i>Sports</i> Day", category: "Sports", date: "2027-03-01", text: "Fun", image: { mediaId: null, url: "" } }, ...SCHOOL_CONTENT.news];
    const content = { ...SCHOOL_CONTENT, news };
    assert.equal(fill("home", content).match(/<article/g)?.length, 3);
    assert.equal(fill("news-events", content).match(/<article/g)?.length, 7);
    assert.ok(fill("home", content).includes("&lt;i&gt;Sports"));
  });

  it("never shows the sample family on the live portal", () => {
    assert.ok(html("parent-portal").includes("Aarav Menon"));
    assert.ok(!fill("parent-portal").includes("Aarav Menon"));
  });
});
