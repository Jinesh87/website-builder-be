/**
 * What happens to a contact-form message once its anti-bot check has run: accept it, keep it in the
 * Spam tab (it may still be a person), or drop it without telling the sender (it can't be a person).
 */
import type { ProofResult } from "./contact-proof.js";

export type SpamVerdict = { action: "accept" } | { action: "spam"; reason: string } | { action: "drop"; reason: string };

/** More links than this in one message is the usual shape of link spam. */
const MAX_LINKS = 2;
const LINK = /\b(?:https?:\/\/|www\.)\S+|\[url=/gi;

const SPAM_REASONS: Record<string, string> = {
  missing: "Sent without the anti-bot check (an old copy of the page, or a script)",
  expired: "The form was open for hours before it was sent",
  "too-fast": "Sent within seconds of the page loading",
};

export function linkCount(text: string): number {
  return text.match(LINK)?.length ?? 0;
}

/** `text` is everything the visitor typed. */
export function spamVerdict(proof: ProofResult, text: string): SpamVerdict {
  if (!proof.ok) {
    const reason = SPAM_REASONS[proof.reason];
    return reason ? { action: "spam", reason } : { action: "drop", reason: proof.reason };
  }
  if (linkCount(text) > MAX_LINKS) return { action: "spam", reason: "The message is full of links" };
  return { action: "accept" };
}
