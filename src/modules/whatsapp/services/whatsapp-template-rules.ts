/**
 * Meta's rules for template text written with named placeholders ("Hello {name}, …"), shared by the
 * platform's hosting notices and shops' offer templates.
 */
export const NAMED_PLACEHOLDER = /\{([A-Za-z]+)\}/g;

/** Why Meta would reject this text, or null when it's fine to submit. */
export function templateTextProblem(body: string, allowedKeys: readonly string[], maxLength: number): string | null {
  const text = body.trim();
  if (!text) return "Enter the message text.";
  if (text.length > maxLength) return `Keep the message under ${maxLength} characters.`;
  const allowed = new Set(allowedKeys);
  const unknown = [...text.matchAll(NAMED_PLACEHOLDER)].map((match) => match[1]!).filter((key) => !allowed.has(key));
  if (unknown.length) return `Unknown placeholder {${unknown[0]}}. Use: ${allowedKeys.map((key) => `{${key}}`).join(", ")}.`;
  if (/\{\{|\}\}/.test(text)) return "Use named placeholders like {name}, not {{1}}.";
  if (/^\{[A-Za-z]+\}/.test(text)) return "WhatsApp doesn't allow a placeholder at the very start. Add a word before it.";
  if (/\{[A-Za-z]+\}$/.test(text)) return "WhatsApp doesn't allow a placeholder at the very end. Add a few words after it.";
  if (/\{[A-Za-z]+\} ?\{[A-Za-z]+\}/.test(text)) return "Put some words between two placeholders.";
  return null;
}

/** "{name}" placeholders → Meta's numbered "{{1}}", and which key each number stands for. */
export function compileNamedBody(body: string): { metaBody: string; keys: string[] } {
  const keys: string[] = [];
  const metaBody = body.replace(NAMED_PLACEHOLDER, (_, key: string) => {
    keys.push(key);
    return `{{${keys.length}}}`;
  });
  return { metaBody, keys };
}
