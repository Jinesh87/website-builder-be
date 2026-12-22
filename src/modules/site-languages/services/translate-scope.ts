import type { TextGroup } from "./translatable-text.js";

/** Which pages one translation run covers: every page, or the listed page keys. */
export type TranslateScope = "all" | string[];

/** The owner's saved choice of pages. */
export function savedScope(config: { translateAll: boolean; translatePages: string[] }): TranslateScope {
  return config.translateAll ? "all" : config.translatePages;
}

/** Runs asked for while one was going are done together: their pages combined. */
export function mergeScopes(a: TranslateScope, b: TranslateScope): TranslateScope {
  if (a === "all" || b === "all") return "all";
  return [...new Set([...a, ...b])];
}

/** The distinct texts of the pages in `scope`. */
export function textsInScope(groups: TextGroup[], scope: TranslateScope): string[] {
  const keys = scope === "all" ? null : new Set(scope);
  const texts = new Set<string>();
  for (const group of groups) {
    if (!keys || keys.has(group.key)) for (const text of group.texts) texts.add(text);
  }
  return [...texts];
}
