/**
 * School template (School Admissions): what the school manages in Shop → Admissions, Campus visits, Classes, seats & fees,
 * Downloads, News & events and Admission letter. Stored on the website as JSON; null on every other website, which
 * keeps all of this switched off there.
 */
export type SchoolImage = { mediaId: string | null; url: string };
/** Fees in rupees; 0 = nothing to pay. */
export type SchoolClass = { name: string; seats: number; applicationFee: number; registrationFee: number; admissionFee: number };
export type SchoolDownload = { title: string; category: string; mediaId: string | null; url: string; size: string };
export type SchoolNews = { title: string; category: string; date: string; text: string; image: SchoolImage };
export type SchoolLetter = { prefix: string; address: string; yearStarts: string; orientation: string; note: string; signatory: string; role: string };
export type SchoolContent = { classes: SchoolClass[]; downloads: SchoolDownload[]; news: SchoolNews[]; letter: SchoolLetter };

export const APPLICATION = "APPLICATION";
export const VISIT = "VISIT";
export type RecordKind = typeof APPLICATION | typeof VISIT;

/** The shop products behind the fees (school-fees.ts); parents pay the registration fee together with the admission fee. */
export const FEE_GROUP = "School fees";
export const FEE_CATEGORY = "Admission fees";
export const APPLICATION_FEE = "Application fee";
export const ADMISSION_FEE = "Admission fee";
export const payable = (c: SchoolClass) => ({ application: c.applicationFee, admission: c.registrationFee + c.admissionFee });

/** Subjects the design's forms give their enquiries (data-wb-form-name). */
export const FORM_KINDS: Record<string, RecordKind> = { "Admission application": APPLICATION, "Campus visit request": VISIT };

/** The stages parents see, in order. */
export const STEPS: Record<RecordKind, [id: string, label: string][]> = {
  APPLICATION: [
    ["SUBMITTED", "Application submitted"],
    ["REVIEW", "Documents & review"],
    ["VERIFIED", "Verification complete"],
    ["APPROVED", "Admission approved"],
    ["CONFIRMED", "Admission confirmed"],
  ],
  VISIT: [
    ["REQUESTED", "Requested"],
    ["CONFIRMED", "Confirmed"],
    ["DONE", "Completed"],
  ],
};
export const STAGES: Record<RecordKind, string[]> = {
  APPLICATION: [...STEPS.APPLICATION.map(([id]) => id), "REJECTED"],
  VISIT: [...STEPS.VISIT.map(([id]) => id), "CANCELLED"],
};
/** Stages that hold a seat in the class. */
export const SEAT_STAGES = ["APPROVED", "CONFIRMED"];

export const DOCUMENT_LABELS = ["Birth certificate", "Student photograph", "Previous school report card", "Transfer certificate", "Address proof", "Student Aadhaar"];

/** What a parent is told at each stage. */
export const STAGE_TEXT: Record<RecordKind, Record<string, string>> = {
  APPLICATION: {
    SUBMITTED: "We have received the application. The admission office will start checking it soon.",
    REVIEW: "The admission office is checking the details and documents.",
    VERIFIED: "The documents are verified. The school will now decide on the admission.",
    APPROVED: "The admission is approved. Please pay the admission fee to confirm the seat.",
    CONFIRMED: "The admission is confirmed. The confirmation letter is in the Parent Portal.",
    REJECTED: "The school could not offer admission this time. Please contact the admission office for details.",
  },
  VISIT: {
    REQUESTED: "We have received the visit request. The admission office will confirm the date and time.",
    CONFIRMED: "The visit is confirmed. Please come to the admission office at the time shown.",
    DONE: "Thank you for visiting our school.",
    CANCELLED: "This visit is cancelled. You can book another day at any time.",
  },
};

const text = (v: unknown, max = 2000) => (typeof v === "string" ? v.slice(0, max) : "");
const object = (v: unknown) => (v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {});
const rows = (v: unknown) => (Array.isArray(v) ? v.filter((x) => x && typeof x === "object").map(object) : []);
const whole = (v: unknown) => Math.max(0, Math.round(Number(v) || 0));
const media = (v: unknown) => (typeof v === "string" && v ? v : null);

/** Stored content; null when the website isn't a school website. */
export function readSchoolContent(value: unknown): SchoolContent | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const o = object(value);
  const letter = object(o.letter);
  return {
    classes: rows(o.classes)
      .map((c) => ({
        name: text(c.name, 80),
        seats: whole(c.seats),
        applicationFee: whole(c.applicationFee),
        registrationFee: whole(c.registrationFee),
        admissionFee: whole(c.admissionFee),
      }))
      .filter((c) => c.name),
    downloads: rows(o.downloads)
      .map((d) => ({ title: text(d.title, 160), category: text(d.category, 40), mediaId: media(d.mediaId), url: text(d.url), size: text(d.size, 20) }))
      .filter((d) => d.title),
    news: rows(o.news)
      .map((n) => ({
        title: text(n.title, 160),
        category: text(n.category, 40),
        date: text(n.date, 10),
        text: text(n.text, 5000),
        image: { mediaId: media(object(n.image).mediaId), url: text(object(n.image).url) },
      }))
      .filter((n) => n.title),
    letter: {
      prefix: text(letter.prefix, 20),
      address: text(letter.address, 300),
      yearStarts: text(letter.yearStarts, 60),
      orientation: text(letter.orientation, 60),
      note: text(letter.note),
      signatory: text(letter.signatory, 120),
      role: text(letter.role, 120),
    },
  };
}

/** The enquiry's answers, read by their form labels. */
export function answersOf(fields: unknown) {
  const list = rows(fields);
  const find = (pattern: RegExp) => text(list.find((f) => pattern.test(text(f.label)))?.value);
  return {
    student: find(/^student (full )?name/i),
    className: find(/^class seeking/i),
    year: find(/^academic year/i),
    father: find(/^father/i),
    mother: find(/^mother/i),
    address: find(/^residential address/i),
    date: find(/^preferred date/i),
    time: find(/^preferred time/i),
    type: find(/^appointment type/i),
  };
}

/** "ENQ-1" in a fee's note, but not in "ENQ-12". */
export function noteHasReference(note: string | null, enquiryNumber: number): boolean {
  return new RegExp(`\\bENQ[\\s-]*${enquiryNumber}(?!\\d)`, "i").test(note ?? "");
}
