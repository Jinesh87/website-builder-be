/**
 * Automatic progress for community programmes linked to a donation fund: paid donations to the fund in the
 * programme's period (this month, this financial year or all time, India time) plus the cash collected
 * offline for that period. Unpaid, failed, cancelled, returned and refunded orders never count.
 */
import { prisma } from "../../config/prisma.js";
import { ShopOrderStatus, ShopRefundStatus } from "../../generated/prisma/client.js";
import type { ProgrammePeriod, TempleProgramme } from "./temple-content.types.js";

const NOT_A_SALE = [ShopOrderStatus.PENDING, ShopOrderStatus.FAILED, ShopOrderStatus.CANCELLED, ShopOrderStatus.RETURNED];
const IST_OFFSET_MS = 330 * 60_000;

/** A programme as the site shows it: "done" worked out, money says the figures are rupees. */
export type LiveProgramme = TempleProgramme & { money: boolean };

/** Where a linked programme stands in its current period. */
export type ProgrammeProgress = {
  periodKey: string;
  onlineRupees: number;
  offlineRupees: number;
  donations: number;
  done: number;
  money: boolean;
};

function istYearMonth(at: Date): { year: number; month: number } {
  const ist = new Date(at.getTime() + IST_OFFSET_MS);
  return { year: ist.getUTCFullYear(), month: ist.getUTCMonth() + 1 };
}
const istMidnight = (year: number, month: number) => new Date(Date.UTC(year, month - 1, 1) - IST_OFFSET_MS);
export const monthKey = (year: number, month: number) => `${year}-${String(month).padStart(2, "0")}`;
const fyStart = (year: number, month: number) => (month >= 4 ? year : year - 1);

/** "2026-12", "FY2026-27" or "all": the key offline cash is stored under. */
export function periodKey(period: ProgrammePeriod, now = new Date()): string {
  const { year, month } = istYearMonth(now);
  if (period === "month") return monthKey(year, month);
  if (period === "year") {
    const fy = fyStart(year, month);
    return `FY${fy}-${String((fy + 1) % 100).padStart(2, "0")}`;
  }
  return "all";
}

/** The paid-at window of a period; null for all time. */
export function periodRange(period: ProgrammePeriod, now = new Date()): { from: Date; to: Date } | null {
  const { year, month } = istYearMonth(now);
  if (period === "month") return { from: istMidnight(year, month), to: istMidnight(month === 12 ? year + 1 : year, (month % 12) + 1) };
  if (period === "year") {
    const fy = fyStart(year, month);
    return { from: istMidnight(fy, 4), to: istMidnight(fy + 1, 4) };
  }
  return null;
}

type PaidLine = { productId: string | null; orderId: string; lineTotalPaise: number; paidAt: Date | null };

/** Paid donation lines of these funds since `from` (all of them when from is null). */
export async function paidFundLines(websiteId: string, fundIds: string[], from: Date | null): Promise<PaidLine[]> {
  if (fundIds.length === 0) return [];
  const rows = await prisma.shopOrderItem.findMany({
    where: {
      productId: { in: fundIds },
      // A refunded donation no longer counts.
      order: { websiteId, status: { notIn: NOT_A_SALE }, refundStatus: { not: ShopRefundStatus.PROCESSED }, paidAt: from ? { gte: from } : { not: null } },
    },
    select: { productId: true, orderId: true, lineTotalPaise: true, order: { select: { paidAt: true } } },
  });
  return rows.map((row) => ({ productId: row.productId, orderId: row.orderId, lineTotalPaise: row.lineTotalPaise, paidAt: row.order.paidAt }));
}

function progressFrom(programme: TempleProgramme, lines: PaidLine[], now: Date): ProgrammeProgress {
  const range = periodRange(programme.period, now);
  const mine = lines.filter(
    (line) => line.productId === programme.fundId && line.paidAt && (!range || (line.paidAt >= range.from && line.paidAt < range.to)),
  );
  const key = periodKey(programme.period, now);
  const onlineRupees = Math.round(mine.reduce((sum, line) => sum + line.lineTotalPaise, 0) / 100);
  const offlineRupees = programme.offline[key] ?? 0;
  const total = onlineRupees + offlineRupees;
  const money = !(programme.perUnit > 0);
  return {
    periodKey: key,
    onlineRupees,
    offlineRupees,
    donations: new Set(mine.map((line) => line.orderId)).size,
    done: money ? total : Math.floor(total / programme.perUnit),
    money,
  };
}

/** Current-period progress of every programme; null for manual ones (no fund linked). */
export async function programmeProgress(
  websiteId: string,
  programmes: TempleProgramme[],
  now = new Date(),
): Promise<(ProgrammeProgress | null)[]> {
  const linked = programmes.filter((p) => p.fundId);
  if (linked.length === 0) return programmes.map(() => null);
  const starts = linked.map((p) => periodRange(p.period, now)?.from ?? null);
  const from = starts.includes(null) ? null : new Date(Math.min(...starts.map((d) => d!.getTime())));
  const lines = await paidFundLines(websiteId, [...new Set(linked.map((p) => p.fundId))], from);
  return programmes.map((p) => (p.fundId ? progressFrom(p, lines, now) : null));
}

/** The programmes as the live Donate page shows them. A failed lookup keeps the stored figures. */
export async function liveProgrammes(websiteId: string, programmes: TempleProgramme[] | null): Promise<LiveProgramme[] | null> {
  if (!programmes) return null;
  const progress = await programmeProgress(websiteId, programmes).catch(() => programmes.map(() => null));
  return programmes.map((p, i) => {
    const live = progress[i];
    return live ? { ...p, done: live.done, money: live.money } : { ...p, money: false };
  });
}
