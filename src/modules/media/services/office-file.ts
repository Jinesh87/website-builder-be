import AdmZip from "adm-zip";
import { MediaKind } from "../../../common/constants/media.js";
import type { DetectedFile } from "./file-signature.js";

const OLD_OFFICE = Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]);
const ZIP = Buffer.from([0x50, 0x4b, 0x03, 0x04]);
const word = (extension: string, mimeType: string): DetectedFile => ({ kind: MediaKind.DOCUMENT, mimeType, extension });
const DOCX = word("docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
const XLSX = word("xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
const DOC = word("doc", "application/msword");
const XLS = word("xls", "application/vnd.ms-excel");

/** Could be a Word or Excel file, judged by its first bytes; detectOffice decides from the whole file. */
export const looksLikeOffice = (head: Buffer): boolean => head.subarray(0, 8).equals(OLD_OFFICE) || head.subarray(0, 4).equals(ZIP);

/**
 * Word and Excel files (project stages only), recognised from their contents, not their name.
 * Files with macros are refused ("macros"): they can carry viruses. Null = not Word or Excel.
 */
export function detectOffice(buffer: Buffer): DetectedFile | "macros" | null {
  if (buffer.subarray(0, 8).equals(OLD_OFFICE)) {
    // The old formats name their parts in UTF-16.
    const has = (name: string) => buffer.includes(Buffer.from(name, "utf16le"));
    const found = has("WordDocument") ? DOC : has("Workbook") ? XLS : null;
    return found && has("_VBA_PROJECT") ? "macros" : found;
  }
  if (!buffer.subarray(0, 4).equals(ZIP)) return null;
  let names: string[];
  try {
    names = new AdmZip(buffer).getEntries().map((entry) => entry.entryName.toLowerCase());
  } catch {
    return null;
  }
  if (!names.includes("[content_types].xml")) return null;
  const found = names.includes("word/document.xml") ? DOCX : names.includes("xl/workbook.xml") ? XLSX : null;
  return found && names.some((name) => name.endsWith("vbaproject.bin")) ? "macros" : found;
}
