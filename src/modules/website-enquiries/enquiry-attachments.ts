/**
 * Files visitors send with website forms (material list, Bill of Quantities, photos): up to 10 MB each, 6 per
 * enquiry. The form is sent first; its reply carries an upload pass for that enquiry (valid 30 minutes), and the
 * page then posts the files with it (enquiry-files.controller.ts). Files are stored privately and only streamed
 * through the API to people who may manage the website.
 */
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { AppError } from "../../common/errors/AppError.js";
import { putObjectFromFile } from "../../common/storage/object-storage.js";
import { env } from "../../config/env.js";
import { prisma } from "../../config/prisma.js";
import { removeStoredFiles } from "../support/services/support-attachments.js";
import type { UploadedFile } from "../support/types/support.types.js";

export const MAX_ENQUIRY_FILE_MB = 10;
export const MAX_ENQUIRY_FILES = 6;
const PASS_MINUTES = 30;

/** Extension → the type we serve it as (never the browser's claim, so nothing can be served as HTML). */
const ALLOWED: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  heic: "image/heic",
  heif: "image/heif",
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  csv: "text/csv",
  txt: "text/plain",
  dwg: "application/acad",
  dxf: "application/dxf",
  zip: "application/zip",
};

const extensionOf = (name: string) => (name.includes(".") ? name.slice(name.lastIndexOf(".") + 1).toLowerCase() : "");
const cleanName = (name: string) => name.replace(/[\\/\r\n\t"<>]/g, "_").trim().slice(-200) || "file";
const sign = (body: string) => createHmac("sha256", env.JWT_ACCESS_SECRET).update(`enquiry-files:${body}`).digest("base64url");

/** Pass the page uses to send the files of the enquiry it just created. */
export function uploadPass(enquiryId: string): string {
  const body = `${enquiryId}.${Date.now() + PASS_MINUTES * 60_000}`;
  return `${body}.${sign(body)}`;
}

/** The enquiry id of a valid, unexpired pass, or null. */
export function readUploadPass(pass: unknown): string | null {
  if (typeof pass !== "string") return null;
  const [id, expires, signature] = pass.split(".");
  if (!id || !expires || !signature || Number(expires) < Date.now()) return null;
  const expected = Buffer.from(sign(`${id}.${expires}`));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given) ? id : null;
}

/** Stores the files on the enquiry; `labels[i]` names the form field file i came from. */
export async function attachEnquiryFiles(websiteId: string, pass: unknown, files: UploadedFile[], labels: string[]): Promise<number> {
  const enquiryId = readUploadPass(pass);
  if (!enquiryId) throw new AppError(403, "This form has expired. Send your files on WhatsApp or by email instead.", "UPLOAD_PASS_INVALID");
  return storeEnquiryFiles(websiteId, enquiryId, files, labels, MAX_ENQUIRY_FILES);
}

/** Checks and stores files on an enquiry that holds at most `max` of them. `uploadedById`: staff adding them from the CRM. */
export async function storeEnquiryFiles(
  websiteId: string,
  enquiryId: string,
  files: UploadedFile[],
  labels: string[],
  max: number,
  uploadedById: string | null = null,
): Promise<number> {
  const enquiry = await prisma.websiteEnquiry.findFirst({
    where: { id: enquiryId, websiteId },
    select: { id: true, _count: { select: { attachments: true } } },
  });
  if (!enquiry) throw new AppError(404, "Enquiry not found.", "ENQUIRY_NOT_FOUND");
  if (enquiry._count.attachments + files.length > max) {
    throw new AppError(400, `You can send at most ${max} files.`, "TOO_MANY_FILES");
  }
  for (const file of files) {
    if (!ALLOWED[extensionOf(file.originalname)]) {
      throw new AppError(400, `"${cleanName(file.originalname)}" can't be sent. Use PDF, Word, Excel, CSV, pictures, CAD or ZIP files.`, "FILE_TYPE_NOT_ALLOWED");
    }
    if (file.size === 0) throw new AppError(400, `"${cleanName(file.originalname)}" is empty.`, "EMPTY_FILE");
  }

  const stored: { label: string; fileName: string; mimeType: string; sizeBytes: number; storageKey: string }[] = [];
  try {
    for (const [index, file] of files.entries()) {
      const fileName = cleanName(file.originalname);
      const ext = extensionOf(fileName);
      const storageKey = `enquiries/${websiteId}/${enquiry.id}/${randomUUID()}.${ext}`;
      await putObjectFromFile({ key: storageKey, path: file.path, size: file.size, contentType: ALLOWED[ext]!, cacheControl: "private, no-store" });
      const label = (labels[index] ?? "").trim().slice(0, 120) || "Attachment";
      stored.push({ label, fileName, mimeType: ALLOWED[ext]!, sizeBytes: file.size, storageKey });
    }
    await prisma.websiteEnquiryAttachment.createMany({ data: stored.map((file) => ({ ...file, enquiryId: enquiry.id, uploadedById })) });
  } catch (error) {
    await removeStoredFiles(stored.map((file) => file.storageKey));
    throw error;
  }
  return stored.length;
}

/** The enquiry's files, for the owner's detail view. */
export function enquiryFiles(enquiryId: string) {
  return prisma.websiteEnquiryAttachment.findMany({
    where: { enquiryId },
    orderBy: { createdAt: "asc" },
    select: { id: true, label: true, fileName: true, mimeType: true, sizeBytes: true, createdAt: true, uploadedBy: { select: { id: true, fullName: true } } },
  });
}

/** Removes the stored files of enquiries that are being deleted. */
export async function removeEnquiryFiles(enquiryIds: string[]): Promise<void> {
  if (enquiryIds.length === 0) return;
  const rows = await prisma.websiteEnquiryAttachment.findMany({ where: { enquiryId: { in: enquiryIds } }, select: { storageKey: true } });
  await removeStoredFiles(rows.map((row) => row.storageKey));
}
