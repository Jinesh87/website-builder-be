// Production build: turns src/**/*.ts into dist/**/*.js with esbuild (no type check).
// Type-checking with tsc needs ~700 MB of memory, which the shared server doesn't have,
// so run `npm run typecheck` on your machine before you push (same rule as the frontend).
import { readdirSync, rmSync } from "node:fs";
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
console.log(`Built ${entryPoints.length} files into dist/ in ${Date.now() - started} ms`);
