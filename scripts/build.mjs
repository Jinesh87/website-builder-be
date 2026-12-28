// Production build: turns src/**/*.ts into dist/**/*.js with esbuild (no type check).
// Type-checking with tsc needs ~700 MB of memory, which the shared server doesn't have,
// so run `npm run typecheck` on your machine before you push (same rule as the frontend).
import { cpSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { build } from "esbuild";

/** Every .ts file under `dir`, skipping tests (tsconfig excludes src/**\/*.test.ts too). */
function sourceFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return entry.name.endsWith(".ts") && !entry.name.endsWith(".test.ts") ? [path] : [];
  });
}

const started = Date.now();
rmSync("dist", { recursive: true, force: true });
const entryPoints = sourceFiles("src");
await build({
  entryPoints,
  outdir: "dist",
  outbase: "src",
  platform: "node",
  format: "esm",
  target: "node24",
  sourcemap: true,
  logLevel: "warning",
});
// Browser code served by the API: the Production QR installer page's 3D view (three.js bundled in).
await build({
  entryPoints: ["browser/installer-3d.ts"],
  outfile: "dist/public/installer-3d.js",
  bundle: true,
  minify: true,
  platform: "browser",
  format: "iife",
  target: "es2020",
  logLevel: "warning",
});
// The SketchUp extension the SketchUp QR page offers as a download (packed into an .rbz when asked for).
cpSync("sketchup-extension", "dist/public/sketchup-extension", { recursive: true });
console.log(`Built ${entryPoints.length} files into dist/ in ${Date.now() - started} ms`);
