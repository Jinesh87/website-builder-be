import assert from "node:assert/strict";
import { test } from "node:test";
import AdmZip from "adm-zip";
import { detectOffice, looksLikeOffice } from "./office-file.js";

function zip(...names: string[]): Buffer {
  const file = new AdmZip();
  for (const name of names) file.addFile(name, Buffer.from("x"));
  return file.toBuffer();
}
const old = (...parts: string[]) => Buffer.concat([Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]), Buffer.alloc(504), ...parts.map((part) => Buffer.from(part, "utf16le"))]);
const extension = (buffer: Buffer) => {
  const found = detectOffice(buffer);
  return found && found !== "macros" ? found.extension : found;
};

test("Word and Excel files are recognised from their contents", () => {
  assert.equal(extension(zip("[Content_Types].xml", "word/document.xml")), "docx");
  assert.equal(extension(zip("[Content_Types].xml", "xl/workbook.xml")), "xlsx");
  assert.equal(extension(old("WordDocument")), "doc");
  assert.equal(extension(old("Workbook")), "xls");
});

test("files with macros, other zips and broken files are refused", () => {
  assert.equal(extension(zip("[Content_Types].xml", "word/document.xml", "word/vbaProject.bin")), "macros");
  assert.equal(extension(old("Workbook", "_VBA_PROJECT")), "macros");
  assert.equal(extension(zip("run.exe")), null);
  assert.equal(extension(old("Something")), null);
  assert.equal(extension(Buffer.from("PK\u0003\u0004 not really a zip file")), null);
  assert.equal(looksLikeOffice(Buffer.from("%PDF-1.7 abcdef")), false);
});
