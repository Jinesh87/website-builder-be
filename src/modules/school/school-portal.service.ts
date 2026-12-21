/**
 * Parent portal of a school website. A parent sees the applications and visits sent with the email address of their
 * account; that address was confirmed with a code when they signed up, so nobody sees another family's records.
 */
import { AppError } from "../../common/errors/AppError.js";
import { prisma } from "../../config/prisma.js";
import type { UploadedFile } from "../support/types/support.types.js";
import { storeEnquiryFiles } from "../website-enquiries/enquiry-attachments.js";
import { ensureRecords, paidFees, recordInclude, viewOf, type RecordRow } from "./school-records.js";
import { APPLICATION, payable, readSchoolContent, STAGE_TEXT, STEPS, VISIT, type RecordKind, type SchoolContent } from "./school.types.js";

/** Files one application can hold: the first six, and what the school asks for later. */
const MAX_FILES = 20;
const CLOSED = (message: string) => new AppError(409, message, "SCHOOL_RECORD_CLOSED");

async function parent(websiteId: string, customerId: string) {
  const [customer, website] = await Promise.all([
    prisma.shopCustomer.findFirst({ where: { id: customerId, websiteId, isGuest: false, status: "ACTIVE" }, select: { email: true, fullName: true, emailVerifiedAt: true } }),
    prisma.website.findUnique({ where: { id: websiteId }, select: { schoolContent: true, name: true, businessName: true } }),
  ]);
  const content = readSchoolContent(website?.schoolContent);
  if (!website || !content) throw new AppError(404, "This website has no parent portal", "SCHOOL_SITE_NOT_FOUND");
  if (!customer?.emailVerifiedAt) throw new AppError(403, "Please confirm your email address first, then open the portal again.", "EMAIL_NOT_VERIFIED");
  return { customer, content, school: website.businessName || website.name };
}

const mine = (websiteId: string, email: string) => ({ websiteId, enquiry: { email: { equals: email, mode: "insensitive" as const }, status: { not: "SPAM" as const } } });

async function own(websiteId: string, customerId: string, id: string): Promise<RecordRow> {
  const { customer } = await parent(websiteId, customerId);
  const row = await prisma.schoolRecord.findFirst({ where: { id, ...mine(websiteId, customer.email) }, include: recordInclude });
  if (!row) throw new AppError(404, "We couldn't find this application in your account.", "SCHOOL_RECORD_NOT_FOUND");
  return row;
}

/** What this child's class pays, in rupees. */
function toPay(content: SchoolContent, className: string | null) {
  const item = content.classes.find((c) => c.name === className);
  return item ? payable(item) : { application: 0, admission: 0 };
}

export const schoolPortalService = {
  async overview(websiteId: string, customerId: string) {
    const { customer, content, school } = await parent(websiteId, customerId);
    await ensureRecords(websiteId);
    const rows = await prisma.schoolRecord.findMany({ where: mine(websiteId, customer.email), include: recordInclude, orderBy: { createdAt: "desc" }, take: 100 });
    const fees = await paidFees(websiteId, rows.map((row) => row.enquiry.enquiryNumber));
    return {
      parent: customer.fullName,
      email: customer.email,
      school,
      letter: content.letter,
      steps: STEPS,
      records: rows.map((row) => ({ ...viewOf(row, fees), payable: toPay(content, row.className), text: STAGE_TEXT[row.kind as RecordKind][row.stage] ?? "" })),
    };
  },

  async message(websiteId: string, customerId: string, id: string, body: string): Promise<void> {
    const row = await own(websiteId, customerId, id);
    await prisma.schoolMessage.create({ data: { recordId: row.id, fromSchool: false, body } });
    // The enquiry shows as unread again, so the office notices.
    await prisma.websiteEnquiry.update({ where: { id: row.enquiryId }, data: { readAt: null } });
  },

  async upload(websiteId: string, customerId: string, id: string, label: string, files: UploadedFile[]): Promise<void> {
    const row = await own(websiteId, customerId, id);
    if (row.kind !== APPLICATION || ["CONFIRMED", "REJECTED"].includes(row.stage)) throw CLOSED("Documents can't be added to this application any more.");
    if (files.length !== 1) throw new AppError(400, "Choose one file.", "FILE_REQUIRED");
    await storeEnquiryFiles(websiteId, row.enquiryId, files, [label], MAX_FILES);
    // A new file has to be checked again.
    const { [label]: _replaced, ...documents } = (row.documents ?? {}) as Record<string, object>;
    await prisma.schoolRecord.update({ where: { id: row.id }, data: { documents, messages: { create: { fromSchool: false, kind: "UPDATE", body: `Uploaded: ${label}.` } } } });
  },

  async cancelVisit(websiteId: string, customerId: string, id: string): Promise<void> {
    const row = await own(websiteId, customerId, id);
    if (row.kind !== VISIT || !["REQUESTED", "CONFIRMED"].includes(row.stage)) throw CLOSED("This visit can't be cancelled any more.");
    await prisma.schoolRecord.update({ where: { id: row.id }, data: { stage: "CANCELLED", messages: { create: { fromSchool: false, kind: "UPDATE", body: "The parent cancelled this visit." } } } });
    await prisma.websiteEnquiry.update({ where: { id: row.enquiryId }, data: { status: "RESOLVED" } });
  },

  async markRead(websiteId: string, customerId: string): Promise<void> {
    const { customer } = await parent(websiteId, customerId);
    await prisma.schoolMessage.updateMany({ where: { fromSchool: true, readAt: null, record: mine(websiteId, customer.email) }, data: { readAt: new Date() } });
  },
};
