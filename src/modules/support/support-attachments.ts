/**
 * Files sent with ticket messages: images, PDF, Word/Excel, text, ZIP and video, up to 15 MB each.
 * They are stored privately and only streamed through the API to people who may see the ticket.
 */
import { randomUUID } from "node:crypto";
import type { Response } from "express";
import { receiveFiles } from "../../common/middleware/receive-file.js";
import { AppError } from "../../common/errors/AppError.js";
import { deleteObject, openObjectStream, putObject } from "../../common/storage/object-storage.js";
import { logger } from "../../config/logger.js";
import type { UploadedFile } from "./support.types.js";

export const MAX_ATTACHMENT_MB = 15;
export const MAX_FILES_PER_MESSAGE = 5;

/** Extension → the type we serve it as (never the browser's claim, so nothing can be served as HTML). */
const ALLOWED: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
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
  zip: "application/zip",
  mp4: "video/mp4",
  m4v: "video/mp4",
  mov: "video/quicktime",
  webm: "video/webm",
  "3gp": "video/3gpp",
  mkv: "video/x-matroska",
  avi: "video/x-msvideo",
};

export const ALLOWED_EXTENSIONS = Object.keys(ALLOWED);

/** Multipart middleware for message forms: text fields plus up to 5 files in "files". */
export const receiveTicketFiles = receiveFiles({
  maxBytes: MAX_ATTACHMENT_MB * 1024 * 1024,
  maxFiles: MAX_FILES_PER_MESSAGE,
  tooLarge: (mb) => ({ message: `Each file can be at most ${mb} MB.`, code: "FILE_TOO_LARGE" }),
});

export function uploadedFiles(raw: unknown): UploadedFile[] {
  return Array.isArray(raw) ? (raw as UploadedFile[]) : [];
}

function extensionOf(fileName: string): string {
  const dot = fileName.lastIndexOf(".");
  return dot < 0 ? "" : fileName.slice(dot + 1).toLowerCase();
}

function cleanName(fileName: string): string {
  const name = fileName.replace(/[\\/\r\n\t"<>]/g, "_").trim();
  return name.slice(-200) || "file";
}

/** Rejects the whole message if any file is of a type we don't accept. */
export function assertAllowedFiles(files: UploadedFile[]): void {
  for (const file of files) {
    if (!ALLOWED[extensionOf(file.originalname)]) {
      throw new AppError(
        400,
        `"${cleanName(file.originalname)}" can't be attached. Use images, PDF, Word, Excel, text, ZIP or video files.`,
        "FILE_TYPE_NOT_ALLOWED",
      );
    }
    if (file.size === 0) throw new AppError(400, `"${cleanName(file.originalname)}" is empty.`, "EMPTY_FILE");
  }
}

export type StoredFile = { fileName: string; mimeType: string; sizeBytes: number; storageKey: string };

/** Stores the files; if one fails, the ones already stored are removed again. */
export async function storeTicketFiles(websiteId: string, ticketId: string, files: UploadedFile[]): Promise<StoredFile[]> {
  const stored: StoredFile[] = [];
  try {
    for (const file of files) {
      const fileName = cleanName(file.originalname);
      const mimeType = ALLOWED[extensionOf(fileName)]!;
      const storageKey = `support/${websiteId}/${ticketId}/${randomUUID()}.${extensionOf(fileName)}`;
      await putObject({ key: storageKey, body: file.buffer, contentType: mimeType, cacheControl: "private, no-store" });
      stored.push({ fileName, mimeType, sizeBytes: file.size, storageKey });
    }
    return stored;
  } catch (error) {
    await removeStoredFiles(stored.map((file) => file.storageKey));
    throw error;
  }
}

export async function removeStoredFiles(keys: string[]): Promise<void> {
  for (const key of keys) {
    await deleteObject(key).catch((error: unknown) => logger.warn({ err: error, key }, "Ticket file not removed"));
  }
}

const INLINE = /^(image\/(jpeg|png|gif|webp)|video\/|application\/pdf$)/;

/** Streams a stored file: pictures, videos and PDFs open in the browser, everything else downloads. */
export async function sendTicketFile(res: Response, file: { fileName: string; mimeType: string; sizeBytes: number; storageKey: string }) {
  const stream = await openObjectStream(file.storageKey);
  const disposition = INLINE.test(file.mimeType) ? "inline" : "attachment";
  res.setHeader("Content-Type", file.mimeType);
  res.setHeader("Content-Length", String(file.sizeBytes));
  res.setHeader("Content-Disposition", `${disposition}; filename*=UTF-8''${encodeURIComponent(file.fileName)}`);
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  stream.on("error", (error) => {
    logger.warn({ err: error, key: file.storageKey }, "Ticket file stream failed");
    res.destroy(error);
  });
  stream.pipe(res);
}
