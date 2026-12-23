/**
 * The installer page's 3D script. A production build has it in dist/public (scripts/build.mjs bundles it); in
 * development it is bundled from browser/ on first use, and again when the source changes.
 */
import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";

export type Asset = { body: Buffer; version: string };

const BUILT = fileURLToPath(new URL("../../../public/installer-3d.js", import.meta.url));
const SOURCE = fileURLToPath(new URL("../../../../browser/installer-3d.ts", import.meta.url));

let cached: (Asset & { stamp: number }) | null = null;

const asset = (body: Buffer, stamp: number) => ({ body, stamp, version: createHash("sha256").update(body).digest("hex").slice(0, 12) });

async function bundleSource(): Promise<Asset | null> {
  const source = await stat(SOURCE).catch(() => null);
  if (!source) return null;
  if (cached?.stamp === source.mtimeMs) return cached;
  // Only in development: esbuild is a dev dependency.
  const { build } = await import("esbuild");
  const result = await build({ entryPoints: [SOURCE], bundle: true, minify: true, platform: "browser", format: "iife", target: "es2020", write: false, logLevel: "silent" });
  cached = asset(Buffer.from(result.outputFiles[0]!.contents), source.mtimeMs);
  return cached;
}

export async function installer3dScript(): Promise<Asset | null> {
  if (cached && cached.stamp === -1) return cached;
  const built = await readFile(BUILT).catch(() => null);
  if (built) {
    cached = asset(built, -1);
    return cached;
  }
  return bundleSource().catch(() => null);
}
