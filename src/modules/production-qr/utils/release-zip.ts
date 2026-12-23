/**
 * Reads a release zip from the SketchUp extension ("Vaathil Production Connect"): a folder such as QR_Test-R04/ with
 * index.html (the 3D viewer that also prints the QR labels) and assembly.json (project, revision, panels). Pure, so
 * it can be tested without storage. The files are only stored and served later, never run on the server.
 */
import AdmZip from "adm-zip";
import { AppError } from "../../../common/errors/AppError.js";
import type { ReleasePanel } from "../types/production.types.js";
import { readPanels } from "./release-panels.js";

export const MAX_RELEASE_ZIP_BYTES = 20 * 1024 * 1024;
const MAX_FILES = 200;
const MAX_TOTAL_BYTES = 60 * 1024 * 1024;

/** What a release may contain. Anything else (programs, scripts for a server) is left out. */
const TYPES: Record<string, string> = {
  html: "text/html; charset=utf-8",
  htm: "text/html; charset=utf-8",
  json: "application/json; charset=utf-8",
  csv: "text/csv; charset=utf-8",
  txt: "text/plain; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
  glb: "model/gltf-binary",
  gltf: "model/gltf+json",
  bin: "application/octet-stream",
  woff2: "font/woff2",
  pdf: "application/pdf",
};

export type ReleaseZip = {
  folder: string;
  project: string;
  revision: string;
  panelCount: number;
  panels: ReleasePanel[];
  files: { path: string; type: string; data: Buffer }[];
};

const refuse = (message: string, code = "RELEASE_INVALID") => new AppError(400, message, code);

/** A safe relative path ("models/a.glb"), or null for anything that could leave the folder. */
export function cleanPath(name: string): string | null {
  const parts = name.replace(/\\/g, "/").split("/").filter((part) => part !== "" && part !== ".");
  if (!parts.length || name.startsWith("/") || /^[a-z]:/i.test(name)) return null;
  if (parts.some((part) => part === ".." || part.length > 120 || /[\u0000-\u001f]/.test(part))) return null;
  return parts.join("/");
}

/** "QR_Test-R04" as it can sit in a link. */
export function folderName(value: string): string {
  return value.replace(/[^A-Za-z0-9._-]+/g, "-").replace(/^[-.]+|[-.]+$/g, "").slice(0, 120) || "release";
}

const text = (value: unknown, max: number): string | null =>
  typeof value === "string" && value.trim() && value.trim().length <= max ? value.trim() : null;

export function readReleaseZip(zipBytes: Buffer): ReleaseZip {
  let entries: AdmZip.IZipEntry[];
  try {
    entries = new AdmZip(zipBytes).getEntries();
  } catch {
    throw refuse("That file isn't a zip. Upload the zip of the release folder from the SketchUp extension.", "RELEASE_NOT_ZIP");
  }
  const kept: { path: string; entry: AdmZip.IZipEntry }[] = [];
  for (const entry of entries) {
    if (entry.isDirectory) continue;
    const path = cleanPath(entry.entryName);
    if (!path) throw refuse("The zip has a file outside its folder. Zip the release folder again and upload it.");
    // Leftovers from Mac and Windows zips.
    if (path.split("/").some((part) => part.startsWith(".") || part === "__MACOSX") || /(^|\/)Thumbs\.db$/i.test(path)) continue;
    kept.push({ path, entry });
  }
  // The extension's folder (QR_Test-R04/) is the release; files may also sit at the top of the zip.
  const tops = new Set(kept.map(({ path }) => (path.includes("/") ? path.split("/")[0] : "")));
  const top = tops.size === 1 && !tops.has("") ? [...tops][0]! : null;
  const files = kept
    .map(({ path, entry }) => ({ path: top ? path.slice(top.length + 1) : path, entry }))
    .filter(({ path }) => TYPES[path.split(".").pop()!.toLowerCase()]);
  if (files.length > MAX_FILES) throw refuse(`A release can have up to ${MAX_FILES} files.`);
  if (!files.some(({ path }) => path === "index.html")) {
    throw refuse("There's no index.html in this zip. Upload the release folder the SketchUp extension made.", "RELEASE_NO_VIEWER");
  }
  let total = 0;
  const read = files.map(({ path, entry }) => {
    total += entry.header.size;
    if (total > MAX_TOTAL_BYTES) throw refuse("The release is too big once unzipped. It can be up to 60 MB.", "RELEASE_TOO_LARGE");
    const data = entry.getData();
    if (data.length !== entry.header.size) throw refuse("The zip is damaged. Zip the release folder again and upload it.");
    return { path, type: TYPES[path.split(".").pop()!.toLowerCase()]!, data };
  });
  const assembly = read.find(({ path }) => path === "assembly.json");
  if (!assembly) {
    throw refuse("There's no assembly.json in this zip, so it isn't a release from the SketchUp extension.", "RELEASE_NO_ASSEMBLY");
  }
  let info: { project?: unknown; revision?: unknown; panels?: unknown };
  try {
    info = JSON.parse(assembly.data.toString("utf8"));
  } catch {
    throw refuse("The release's assembly.json can't be read. Make the release again in SketchUp.");
  }
  const project = text(info.project, 160);
  const revision = text(info.revision, 40);
  if (!project || !revision) throw refuse("The release's assembly.json has no project name or revision.");
  return {
    folder: folderName(top ?? `${project}-${revision}`),
    project,
    revision,
    panelCount: Array.isArray(info.panels) ? info.panels.length : 0,
    panels: readPanels(info),
    files: read,
  };
}
