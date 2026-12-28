/**
 * The SketchUp extension's download (.rbz, a zip SketchUp installs from Extension Manager), built from the
 * sketchup-extension folder with our API address filled in. A production build copies that folder to
 * dist/public/sketchup-extension (scripts/build.mjs).
 */
import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import AdmZip from "adm-zip";
import { env } from "../../../config/env.js";

const BUILT = fileURLToPath(new URL("../../../public/sketchup-extension", import.meta.url));
const SOURCE = fileURLToPath(new URL("../../../../sketchup-extension", import.meta.url));

async function folder(): Promise<string> {
  return (await stat(BUILT).catch(() => null)) ? BUILT : SOURCE;
}

async function filesIn(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => (entry.isDirectory() ? filesIn(join(dir, entry.name)) : [join(dir, entry.name)])));
  return nested.flat();
}

/** "1.0.0", from the extension's version.rb. */
export const versionOf = (versionRb: string) => /VERSION\s*=\s*'([^']+)'/.exec(versionRb)?.[1] ?? "0.0.0";

const VERSION_FILE = "bytezora_sketchup_qr/version.rb";
type Files = { stamp: string; files: { name: string; data: Buffer }[]; version: string };
let read: Files | null = null;

/** The extension's files, read again when they change (in development). */
async function extensionFiles(): Promise<Files> {
  const root = await folder();
  const paths = (await filesIn(root)).sort();
  const stamps = await Promise.all(paths.map(async (path) => (await stat(path)).mtimeMs));
  const stamp = `${paths.join(",")}|${stamps.join(",")}`;
  if (read?.stamp !== stamp) {
    const files = await Promise.all(paths.map(async (path) => ({ name: relative(root, path).split("\\").join("/"), data: await readFile(path) })));
    const versionRb = files.find((file) => file.name === VERSION_FILE)?.data.toString("utf8") ?? "";
    read = { stamp, files, version: versionOf(versionRb) };
  }
  return read;
}

/** The newest extension version, e.g. "1.0.0". */
export async function extensionVersion(): Promise<string> {
  return (await extensionFiles()).version;
}

/**
 * The .rbz for one download, with our API address and the website's connect code filled in, so the extension
 * connects by itself the first time it opens.
 */
export async function sketchupExtension(connectCode: string): Promise<{ file: Buffer; version: string; fileName: string }> {
  const { files, version } = await extensionFiles();
  const zip = new AdmZip();
  for (const file of files) {
    const data =
      file.name === VERSION_FILE
        ? Buffer.from(file.data.toString("utf8").replace("%%API_URL%%", env.API_PUBLIC_URL).replace("%%CONNECT_CODE%%", connectCode), "utf8")
        : file.data;
    zip.addFile(file.name, data);
  }
  return { file: zip.toBuffer(), version, fileName: `SketchUp-QR-${version}.rbz` };
}
