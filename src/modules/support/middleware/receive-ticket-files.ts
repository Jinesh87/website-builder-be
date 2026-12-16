import { receiveFiles } from "../../../common/middleware/receive-file.js";
import { MAX_ATTACHMENT_MB, MAX_FILES_PER_MESSAGE } from "../services/support-attachments.js";
import type { UploadedFile } from "../types/support.types.js";

/** Multipart middleware for message forms: text fields plus up to 5 files in "files", kept in temp files (not memory). */
export const receiveTicketFiles = receiveFiles({
  toDisk: true,
  maxBytes: MAX_ATTACHMENT_MB * 1024 * 1024,
  maxFiles: MAX_FILES_PER_MESSAGE,
  tooLarge: (mb) => ({ message: `Each file can be at most ${mb} MB.`, code: "FILE_TOO_LARGE" }),
});

/** The files receiveTicketFiles put on the request (none when the form had no files). */
export function uploadedFiles(raw: unknown): UploadedFile[] {
  return Array.isArray(raw) ? (raw as UploadedFile[]) : [];
}
