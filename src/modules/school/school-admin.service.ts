/** Shop → Admissions / Campus visits / school content, for people who may manage the website. */
import { AppError } from "../../common/errors/AppError.js";
import type { AuthUser } from "../../common/middleware/authenticate.js";
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import type { ContactInquiryStatus, Prisma } from "../../generated/prisma/client.js";
import { mediaUrl } from "../media/services/media.service.js";
import { websiteEnquiryService } from "../website-enquiries/website-enquiry.service.js";
import { translationSyncService } from "../site-languages/services/translation-sync.service.js";
import { purgeWebsitePages } from "../websites/services/purge-website-pages.js";
import { scopeFor } from "../websites/services/website.service.js";
import { ensureFees, syncFees } from "./school-fees.js";
import { ensureRecords, paidFees, recordInclude, seatsTaken, viewOf, type RecordRow, type RecordView } from "./school-records.js";
import { APPLICATION, readSchoolContent, SEAT_STAGES, STAGE_TEXT, STAGES, type RecordKind, type SchoolContent } from "./school.types.js";

export type RecordUpdate = {
  stage?: string;
  visitDate?: string;
  visitTime?: string;
  document?: { label: string; status: "VERIFIED" | "REQUESTED" | "RECEIVED"; note?: string };
  /** Words added to the update the parent gets. */
  note?: string;
};

/** The enquiry's own status follows the stage, so the Enquiries list stays right. */
function enquiryStatus(kind: RecordKind, stage: string): ContactInquiryStatus {
  if (stage === "SUBMITTED" || stage === "REQUESTED") return "NEW";
  if (["REJECTED", "DONE", "CANCELLED"].includes(stage) || (kind === APPLICATION && stage === "CONFIRMED")) return "RESOLVED";
  return "IN_PROGRESS";
}

/** The school website the actor may manage; 404 for any other website. */
async function load(websiteId: string, actor: AuthUser) {
  const website = await prisma.website.findFirst({ where: { id: websiteId, ...scopeFor(actor) }, select: { id: true, clientId: true, name: true, businessName: true, schoolContent: true } });
  if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  const content = readSchoolContent(website.schoolContent);
  if (!content) throw new AppError(404, "This website has no school section", "SCHOOL_SITE_NOT_FOUND");
  return { school: website.businessName || website.name, content, site: { id: website.id, clientId: website.clientId } };
}

async function find(websiteId: string, id: string): Promise<RecordRow> {
  const row = await prisma.schoolRecord.findFirst({ where: { id, websiteId }, include: recordInclude });
  if (!row) throw new AppError(404, "This application no longer exists.", "SCHOOL_RECORD_NOT_FOUND");
  return row;
}

async function view(websiteId: string, id: string): Promise<RecordView> {
  const row = await find(websiteId, id);
  return viewOf(row, await paidFees(websiteId, [row.enquiry.enquiryNumber]));
}

/** Emails the parent; the portal shows the same words, so a failed email loses nothing. */
async function email(row: RecordRow, school: string, message: string, actor: AuthUser): Promise<boolean> {
  if (!row.enquiry.email) return false;
  try {
    await websiteEnquiryService.reply(row.websiteId, row.enquiryId, { subject: `${school}: update on ENQ-${row.enquiry.enquiryNumber}`, message }, actor.id);
    return true;
  } catch (err) {
    logger.warn({ err, recordId: row.id }, "School update not emailed");
    return false;
  }
}

/** The changed columns and the sentences the parent is told. */
async function changes(row: RecordRow, content: SchoolContent, input: RecordUpdate) {
  const kind = row.kind as RecordKind;
  const data: Prisma.SchoolRecordUpdateInput = {};
  const told: string[] = [];
  if (input.stage && input.stage !== row.stage) {
    if (!STAGES[kind].includes(input.stage)) throw new AppError(400, "Choose a stage from the list.", "INVALID_STAGE");
    if (kind === APPLICATION && SEAT_STAGES.includes(input.stage) && !SEAT_STAGES.includes(row.stage)) {
      const seats = content.classes.find((c) => c.name === row.className)?.seats;
      const taken = (await seatsTaken(row.websiteId)).get(row.className ?? "") ?? 0;
      if (seats !== undefined && taken >= seats) throw new AppError(409, `${row.className} has no seats left. Add seats in Classes, seats & fees first.`, "CLASS_FULL");
    }
    data.stage = input.stage;
    if (kind === APPLICATION && input.stage === "CONFIRMED" && !row.admissionNumber) {
      data.admissionNumber = `${content.letter.prefix}${String(row.enquiry.enquiryNumber).padStart(4, "0")}`;
      data.confirmedAt = new Date();
    }
    told.push(STAGE_TEXT[kind][input.stage]!);
  }
  if (kind !== APPLICATION) {
    const date = input.visitDate ?? row.visitDate;
    const time = input.visitTime ?? row.visitTime;
    const moved = date !== row.visitDate || time !== row.visitTime;
    if (moved) Object.assign(data, { visitDate: date, visitTime: time });
    if (moved || data.stage === "CONFIRMED") told.push(`Date and time: ${date?.split("-").reverse().join("-")} at ${time}.`);
  }
  if (input.document) {
    const { label, status, note = "" } = input.document;
    data.documents = { ...((row.documents ?? {}) as object), [label]: { status, note } };
    if (status === "REQUESTED") told.push(`Please upload: ${label}.${note ? ` ${note}` : ""}`);
    if (status === "VERIFIED") told.push(`${label} is verified.`);
  }
  if (input.note) told.push(input.note);
  return { data, body: told.join(" ") };
}

export const schoolAdminService = {
  async content(websiteId: string, actor: AuthUser) {
    const { content, site } = await load(websiteId, actor);
    await ensureFees(site, content.classes);
    return { content, taken: Object.fromEntries(await seatsTaken(websiteId)) };
  },

  async saveContent(websiteId: string, actor: AuthUser, patch: Partial<SchoolContent>) {
    const { content, site } = await load(websiteId, actor);
    const next = readSchoolContent({ ...content, ...patch })!;
    next.downloads = next.downloads.map((d) => ({ ...d, url: d.mediaId ? mediaUrl(d.mediaId) : d.url }));
    next.news = next.news
      .map((n) => (n.image.mediaId ? { ...n, image: { ...n.image, url: mediaUrl(n.image.mediaId) } } : n))
      .sort((a, b) => b.date.localeCompare(a.date));
    await prisma.$transaction(async (tx) => {
      await tx.website.update({ where: { id: websiteId }, data: { schoolContent: next as unknown as Prisma.InputJsonValue } });
      if (patch.classes) await syncFees(tx, site, next.classes);
    });
    purgeWebsitePages(websiteId, "school content");
    // New wording is translated for the site's other languages, as publishing does.
    void translationSyncService.scheduleIfEnabled(websiteId, actor.id).catch(() => undefined);
    return { content: next, taken: Object.fromEntries(await seatsTaken(websiteId)) };
  },

  async list(websiteId: string, actor: AuthUser, kind: RecordKind): Promise<RecordView[]> {
    await load(websiteId, actor);
    await ensureRecords(websiteId);
    const rows = await prisma.schoolRecord.findMany({ where: { websiteId, kind, enquiry: { status: { not: "SPAM" } } }, include: recordInclude, orderBy: { createdAt: "desc" }, take: 1000 });
    const fees = kind === APPLICATION ? await paidFees(websiteId, rows.map((row) => row.enquiry.enquiryNumber)) : [];
    return rows.map((row) => viewOf(row, fees));
  },

  /** Opening a record marks the parent's messages as read. */
  async open(websiteId: string, actor: AuthUser, id: string): Promise<RecordView> {
    await load(websiteId, actor);
    const record = await view(websiteId, id);
    await prisma.schoolMessage.updateMany({ where: { recordId: id, fromSchool: false, readAt: null }, data: { readAt: new Date() } });
    return record;
  },

  async update(websiteId: string, actor: AuthUser, id: string, input: RecordUpdate): Promise<{ record: RecordView; emailed: boolean }> {
    const { school, content } = await load(websiteId, actor);
    const row = await find(websiteId, id);
    const { data, body } = await changes(row, content, input);
    if (!body && !Object.keys(data).length) return { record: await view(websiteId, id), emailed: false };
    await prisma.schoolRecord.update({ where: { id }, data: { ...data, ...(body ? { messages: { create: { fromSchool: true, kind: "UPDATE", body: body.slice(0, 2000) } } } : {}) } });
    // A verified document shows in the portal without an email of its own.
    const quiet = input.document?.status === "VERIFIED" && !data.stage && !input.note;
    const emailed = body && !quiet ? await email(row, school, body, actor) : false;
    if (typeof data.stage === "string") {
      await websiteEnquiryService.update(websiteId, row.enquiryId, { status: enquiryStatus(row.kind as RecordKind, data.stage) }, actor.id);
      purgeWebsitePages(websiteId, "school seats");
    }
    return { record: await view(websiteId, id), emailed };
  },

  async message(websiteId: string, actor: AuthUser, id: string, body: string): Promise<{ record: RecordView; emailed: boolean }> {
    const { school } = await load(websiteId, actor);
    const row = await find(websiteId, id);
    await prisma.schoolMessage.create({ data: { recordId: id, fromSchool: true, body } });
    const emailed = await email(row, school, body, actor);
    return { record: await view(websiteId, id), emailed };
  },
};
