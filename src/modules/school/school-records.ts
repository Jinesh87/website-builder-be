/** Shared by the school admin, the parent portal and application tracking: records, their documents and paid fees. */
import { prisma } from "../../config/prisma.js";
import type { Prisma } from "../../generated/prisma/client.js";
import { formatEnquiryReferenceId } from "../contact/enquiry.service.js";
import { answersOf, APPLICATION, DOCUMENT_LABELS, FORM_KINDS, noteHasReference, SEAT_STAGES, STAGE_TEXT, STEPS, type RecordKind } from "./school.types.js";

export const recordInclude = {
  enquiry: { include: { attachments: { orderBy: { createdAt: "asc" as const } } } },
  messages: { orderBy: { createdAt: "asc" as const } },
} satisfies Prisma.SchoolRecordInclude;
export type RecordRow = Prisma.SchoolRecordGetPayload<{ include: typeof recordInclude }>;

/** Every application and visit form that arrived gets its record; enquiries marked as spam wait until they aren't. */
export async function ensureRecords(websiteId: string): Promise<void> {
  const missing = await prisma.websiteEnquiry.findMany({
    where: { websiteId, subject: { in: Object.keys(FORM_KINDS) }, status: { not: "SPAM" }, schoolRecord: null },
    select: { id: true, subject: true, fields: true },
  });
  if (!missing.length) return;
  await prisma.schoolRecord.createMany({
    data: missing.map((row) => {
      const kind = FORM_KINDS[row.subject]!;
      const a = answersOf(row.fields);
      return {
        websiteId,
        enquiryId: row.id,
        kind,
        stage: kind === APPLICATION ? "SUBMITTED" : "REQUESTED",
        className: a.className.slice(0, 80) || null,
        visitDate: /^\d{4}-\d{2}-\d{2}$/.test(a.date) ? a.date : null,
        visitTime: a.time.slice(0, 20) || null,
      };
    }),
    skipDuplicates: true,
  });
}

/** Track Application: the steps, how far this one is (1 = first; steps are empty once it is closed) and the words for it. */
export async function trackedStage(websiteId: string, enquiryId: string): Promise<{ steps: string[]; stage: number; text: string } | null> {
  await ensureRecords(websiteId);
  const row = await prisma.schoolRecord.findUnique({ where: { enquiryId }, select: { kind: true, stage: true } });
  if (!row) return null;
  const kind = row.kind as RecordKind;
  const at = STEPS[kind].findIndex(([id]) => id === row.stage);
  return { steps: at < 0 ? [] : STEPS[kind].map(([, label]) => label), stage: at + 1, text: STAGE_TEXT[kind][row.stage] ?? "" };
}

type Mark = { status?: string; note?: string };
export type DocumentView = { label: string; status: "VERIFIED" | "REQUESTED" | "RECEIVED" | "MISSING"; note: string; file: { id: string; name: string } | null };

/** The standard documents plus any other the school asked for or the parent sent; the newest file counts. */
export function documentsOf(row: Pick<RecordRow, "documents"> & { enquiry: { attachments: { id: string; label: string; fileName: string }[] } }): DocumentView[] {
  const marks = (row.documents ?? {}) as Record<string, Mark>;
  const files = new Map(row.enquiry.attachments.map((file) => [file.label, file]));
  const labels = [...new Set([...DOCUMENT_LABELS, ...Object.keys(marks), ...files.keys()])];
  return labels.map((label) => {
    const file = files.get(label);
    const mark = marks[label];
    const status = mark?.status === "VERIFIED" && file ? "VERIFIED" : mark?.status === "REQUESTED" ? "REQUESTED" : file ? "RECEIVED" : "MISSING";
    return { label, status, note: mark?.note ?? "", file: file ? { id: file.id, name: file.fileName } : null };
  });
}

export type FeeView = { reference: number; name: string; className: string; amountPaise: number; paidAt: Date; orderNumber: number };

/** Paid school fees whose note names one of these applications ("Application: ENQ-12"). */
export async function paidFees(websiteId: string, numbers: number[]): Promise<FeeView[]> {
  if (!numbers.length) return [];
  const items = await prisma.shopOrderItem.findMany({
    where: { note: { contains: "ENQ", mode: "insensitive" }, order: { websiteId, paidAt: { not: null }, refundStatus: "NONE", status: { not: "CANCELLED" } } },
    select: { productName: true, variantName: true, lineTotalPaise: true, note: true, order: { select: { number: true, paidAt: true } } },
    orderBy: { order: { paidAt: "desc" } },
    take: 5000,
  });
  return items.flatMap((item) =>
    numbers
      .filter((number) => noteHasReference(item.note, number))
      .map((reference) => ({ reference, name: item.productName, className: item.variantName, amountPaise: item.lineTotalPaise, paidAt: item.order.paidAt!, orderNumber: item.order.number })),
  );
}

/** Seats held per class: approved and confirmed applications. */
export async function seatsTaken(websiteId: string): Promise<Map<string, number>> {
  const grouped = await prisma.schoolRecord.groupBy({ by: ["className"], where: { websiteId, kind: APPLICATION, stage: { in: SEAT_STAGES } }, _count: { _all: true } });
  return new Map(grouped.map((g) => [g.className ?? "", g._count._all]));
}

/** What both the school and the parent see of one record. */
export function viewOf(row: RecordRow, fees: FeeView[]) {
  const { enquiry } = row;
  const a = answersOf(enquiry.fields);
  return {
    id: row.id,
    enquiryId: enquiry.id,
    kind: row.kind as RecordKind,
    reference: formatEnquiryReferenceId(enquiry.enquiryNumber),
    stage: row.stage,
    name: a.student || enquiry.name,
    parents: [a.father, a.mother].filter(Boolean).join(" & ") || enquiry.name,
    address: a.address,
    email: enquiry.email,
    phone: enquiry.phone,
    className: row.className ?? "",
    year: a.year,
    visitType: a.type || "Campus visit",
    visitDate: row.visitDate,
    visitTime: row.visitTime,
    admissionNumber: row.admissionNumber,
    confirmedAt: row.confirmedAt,
    sentAt: enquiry.createdAt,
    documents: row.kind === APPLICATION ? documentsOf(row) : [],
    fees: fees.filter((fee) => fee.reference === enquiry.enquiryNumber),
    messages: row.messages.map(({ id, fromSchool, kind, body, readAt, createdAt }) => ({ id, fromSchool, kind, body, unread: !readAt, createdAt })),
  };
}
export type RecordView = ReturnType<typeof viewOf>;
