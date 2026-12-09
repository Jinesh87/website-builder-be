/**
 * Month-by-month report of the community programmes linked to a donation fund: online donations,
 * offline cash and the total against the target, for the last months (India time).
 */
import type { TempleProgramme } from "./temple-content.types.js";
import { monthKey, paidFundLines, programmeProgress, type ProgrammeProgress } from "./temple-programme-progress.js";

export type ProgrammeReportMonth = {
  month: string;
  onlineRupees: number;
  offlineRupees: number;
  donations: number;
  /** Total in the programme's unit (rupees, or rupees ÷ perUnit). */
  done: number;
};

export type ProgrammeReport = {
  title: string;
  fundId: string;
  period: TempleProgramme["period"];
  target: number;
  unit: string;
  money: boolean;
  current: ProgrammeProgress;
  months: ProgrammeReportMonth[];
};

const IST_OFFSET_MS = 330 * 60_000;

/** The last `count` months, newest first, as { key, year, month }. */
function lastMonths(count: number, now: Date) {
  const ist = new Date(now.getTime() + IST_OFFSET_MS);
  let year = ist.getUTCFullYear();
  let month = ist.getUTCMonth() + 1;
  const out: { key: string; year: number; month: number }[] = [];
  for (let i = 0; i < count; i++) {
    out.push({ key: monthKey(year, month), year, month });
    month -= 1;
    if (month === 0) {
      month = 12;
      year -= 1;
    }
  }
  return out;
}

const monthOf = (at: Date) => {
  const ist = new Date(at.getTime() + IST_OFFSET_MS);
  return monthKey(ist.getUTCFullYear(), ist.getUTCMonth() + 1);
};

export async function programmeReport(
  websiteId: string,
  programmes: TempleProgramme[],
  monthsBack = 12,
  now = new Date(),
): Promise<ProgrammeReport[]> {
  const linked = programmes.filter((p) => p.fundId);
  if (linked.length === 0) return [];
  const months = lastMonths(monthsBack, now);
  const oldest = months[months.length - 1]!;
  const from = new Date(Date.UTC(oldest.year, oldest.month - 1, 1) - IST_OFFSET_MS);
  const [lines, progress] = await Promise.all([
    paidFundLines(websiteId, [...new Set(linked.map((p) => p.fundId))], from),
    programmeProgress(websiteId, linked, now),
  ]);
  return linked.map((programme, index) => {
    const money = !(programme.perUnit > 0);
    const rows = months.map(({ key }) => {
      const mine = lines.filter((line) => line.productId === programme.fundId && line.paidAt && monthOf(line.paidAt) === key);
      const onlineRupees = Math.round(mine.reduce((sum, line) => sum + line.lineTotalPaise, 0) / 100);
      // Offline cash is kept per month only for monthly programmes.
      const offlineRupees = programme.period === "month" ? (programme.offline[key] ?? 0) : 0;
      const total = onlineRupees + offlineRupees;
      return {
        month: key,
        onlineRupees,
        offlineRupees,
        donations: new Set(mine.map((line) => line.orderId)).size,
        done: money ? total : Math.floor(total / programme.perUnit),
      };
    });
    return {
      title: programme.title,
      fundId: programme.fundId,
      period: programme.period,
      target: programme.target,
      unit: programme.unit,
      money,
      current: progress[index]!,
      months: rows,
    };
  });
}
