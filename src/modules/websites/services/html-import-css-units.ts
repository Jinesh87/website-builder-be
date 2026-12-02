/**
 * Viewport-width units in imported CSS → container units.
 *
 * Imported @media width queries already become `@container wb-site` queries (html-import-css.ts),
 * so a narrow device preview inside a wide builder window gets phone breakpoints. `vw` lengths need
 * the same treatment: `padding: max(4vw, 16px)` is 55px in a 1366px window even when the preview
 * frame is 390px wide. `cqw` resolves against `.wb-site` (the nearest inline-size container), which
 * on the live site spans the page, so published pages look the same.
 */

/** url(…) and quoted strings are copied as-is; everything else may hold lengths. */
const SKIP_TOKEN = /url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/gi;
/** `4vw`, `.5vw`, `100dvw` (dynamic/small/large viewport widths too); not part of a longer word. */
const VIEWPORT_WIDTH = /(^|[^\w.])(\d*\.?\d+)(?:[dsl])?vw\b/gi;

export function viewportWidthToContainer(css: string): string {
  let out = "";
  let last = 0;
  for (const match of css.matchAll(SKIP_TOKEN)) {
    out += css.slice(last, match.index).replace(VIEWPORT_WIDTH, "$1$2cqw") + match[0];
    last = match.index + match[0].length;
  }
  return out + css.slice(last).replace(VIEWPORT_WIDTH, "$1$2cqw");
}

/**
 * A stylesheet that sets up its own containers would see `cqw` resolve against those instead of the
 * page, so its `vw` lengths are left alone.
 */
export function definesOwnContainers(css: string): boolean {
  return /(?:^|[;{\s])container(?:-type)?\s*:/i.test(css);
}
