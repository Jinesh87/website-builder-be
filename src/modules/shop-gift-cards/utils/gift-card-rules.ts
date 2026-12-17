/**
 * Pure gift card rules: codes, send dates, what a card shows as, and how much of an order it pays.
 * The live site's script repeats giftCardCover() for display; checkout always works it out again.
 */
import { randomInt } from "node:crypto";
import type { ShopGiftCardState } from "../../../generated/prisma/client.js";
import type { GiftCardStatus } from "../types/gift-card.types.js";

/** Razorpay won't take less than ₹1, so an online payment left after the card is never below this. */
export const MIN_ONLINE_CHARGE_PAISE = 100;

/** No 0/O, 1/I/L: codes are read out and typed by hand. */
const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const CODE_GROUPS = 3;
const GROUP_LENGTH = 4;

/** A new random code, e.g. GIFT-7K3M-Q9XA-2PLD (about 59 bits of chance). */
export function newGiftCardCode(): string {
  const groups: string[] = [];
  for (let g = 0; g < CODE_GROUPS; g += 1) {
    let group = "";
    for (let i = 0; i < GROUP_LENGTH; i += 1) group += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
    groups.push(group);
  }
  return `GIFT-${groups.join("-")}`;
}

/**
 * The stored form of what a shopper typed: "gift 7k3m q9xa 2pld", "7K3MQ9XA2PLD" and "GIFT-7K3M-Q9XA-2PLD" are
 * the same card. Returns null when it can't be a code.
 */
export function normalizeGiftCardCode(input: string | null | undefined): string | null {
  const raw = String(input ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  const body = raw.startsWith("GIFT") && raw.length === 4 + CODE_GROUPS * GROUP_LENGTH ? raw.slice(4) : raw;
  if (body.length !== CODE_GROUPS * GROUP_LENGTH) return null;
  const groups = body.match(new RegExp(`.{${GROUP_LENGTH}}`, "g")) ?? [];
  return `GIFT-${groups.join("-")}`;
}

/** Only the last group, for lists that shouldn't show whole codes: "•••• 2PLD". */
export function maskGiftCardCode(code: string): string {
  return `•••• ${code.slice(-GROUP_LENGTH)}`;
}

const IST_OFFSET_MINUTES = 330;
/** Scheduled cards go out at 9 am India time on their day. */
const SEND_HOUR_IST = 9;

/** Today's date in India, YYYY-MM-DD. */
export function todayInIndia(now = new Date()): string {
  return new Date(now.getTime() + IST_OFFSET_MINUTES * 60_000).toISOString().slice(0, 10);
}

/**
 * When a card picked for `date` (YYYY-MM-DD) is sent: now for today or no date, else 9 am India time that day.
 * Returns null for a date in the past or more than a year ahead.
 */
export function sendAtFor(date: string | null | undefined, now = new Date()): Date | null {
  const today = todayInIndia(now);
  if (!date || date === today) return now;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today) return null;
  const at = new Date(`${date}T${String(SEND_HOUR_IST).padStart(2, "0")}:00:00+05:30`);
  if (Number.isNaN(at.getTime())) return null;
  const yearAhead = new Date(now.getTime() + 366 * 24 * 60 * 60 * 1000);
  return at > yearAhead ? null : at;
}

type StatusInput = {
  state: ShopGiftCardState;
  initialPaise: number;
  balancePaise: number;
  expiresAt: Date | null;
  recipientEmail: string | null;
};

/** What a card shows as now. */
export function giftCardStatus(card: StatusInput, now = new Date()): GiftCardStatus {
  if (card.state === "DISABLED") return "disabled";
  if (card.state === "CANCELLED" || card.state === "PENDING") return "cancelled";
  if (card.state === "SCHEDULED") return "scheduled";
  if (card.expiresAt && card.expiresAt <= now) return "expired";
  if (card.balancePaise <= 0) return "used";
  if (card.state === "UNDELIVERED") return "undelivered";
  if (card.balancePaise < card.initialPaise) return "partly_used";
  return card.recipientEmail ? "sent" : "issued";
}

function day(date: Date): string {
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}

function inr(paise: number): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: paise % 100 ? 2 : 0 }).format(
    paise / 100,
  );
}

/** The status in words: "Scheduled: 5 Jan 2027", "Partly used: ₹400 left". */
export function giftCardStatusText(
  status: GiftCardStatus,
  card: { balancePaise: number; sendAt: Date; sentAt: Date | null; expiresAt: Date | null },
): string {
  switch (status) {
    case "scheduled":
      return `Scheduled: ${day(card.sendAt)}`;
    case "sent":
      return card.sentAt ? `Sent: ${day(card.sentAt)}` : "Sent";
    case "issued":
      return "Issued";
    case "undelivered":
      return "Not delivered";
    case "partly_used":
      return `Partly used: ${inr(card.balancePaise)} left`;
    case "used":
      return "Used up";
    case "expired":
      return card.expiresAt ? `Expired: ${day(card.expiresAt)}` : "Expired";
    case "disabled":
      return "Disabled";
    case "cancelled":
      return "Cancelled";
  }
}

/** A card can pay for orders: sent (or issued), not expired, not disabled, money left. */
export function isUsable(card: StatusInput & { activatedAt: Date | null }, now = new Date()): boolean {
  if (!card.activatedAt) return false;
  if (card.state !== "SENT" && card.state !== "UNDELIVERED") return false;
  if (card.expiresAt && card.expiresAt <= now) return false;
  return card.balancePaise > 0;
}

/**
 * How much of `payablePaise` (products after coupon and points, plus delivery) a card with `balancePaise`
 * pays. Online, what is left must be nothing or at least ₹1 (Razorpay's minimum), so the card pays a little
 * less when needed; with Cash on Delivery any amount can be left.
 */
export function giftCardCover(balancePaise: number, payablePaise: number, cashOnDelivery: boolean): number {
  if (balancePaise <= 0 || payablePaise <= 0) return 0;
  let use = Math.min(balancePaise, payablePaise);
  const left = payablePaise - use;
  if (!cashOnDelivery && left > 0 && left < MIN_ONLINE_CHARGE_PAISE) use = payablePaise - MIN_ONLINE_CHARGE_PAISE;
  return Math.max(0, use);
}
