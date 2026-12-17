/** Shop → Loyalty points: totals, shoppers and their balances, history, and adding or removing points by hand. */
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import type { LoyaltyAdjustInput, LoyaltyEntryView, LoyaltyMemberView, LoyaltySummaryView } from "../types/shop-loyalty.types.js";
import { DEFAULT_LOYALTY_RULE, expiryFrom } from "../utils/loyalty-math.js";
import { ENTRY_SELECT, toEntryView } from "./loyalty-account.service.js";
import { addPoints, balanceOf, lockCustomer, takePoints } from "./loyalty-ledger.js";
import { openLoyaltyForAdmin } from "./loyalty-settings.service.js";

const PAGE_SIZE = 25;

type MemberRow = {
  customerId: string;
  fullName: string;
  email: string;
  balance: number;
  earned: number;
  used: number;
  lastActivityAt: Date | null;
};

export class LoyaltyAdminService {
  async summary(websiteId: string, actor: AuthUser): Promise<LoyaltySummaryView> {
    await openLoyaltyForAdmin(websiteId, actor);
    const now = new Date();
    const [byKind, outstanding, members, settings] = await Promise.all([
      prisma.shopLoyaltyEntry.groupBy({ by: ["kind"], where: { websiteId }, _sum: { points: true } }),
      prisma.shopLoyaltyEntry.aggregate({
        where: { websiteId, remaining: { gt: 0 }, OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] },
        _sum: { remaining: true },
      }),
      prisma.shopLoyaltyEntry.findMany({ where: { websiteId }, distinct: ["customerId"], select: { customerId: true } }),
      prisma.shopLoyaltySettings.findUnique({ where: { websiteId }, select: { pointValuePaise: true } }),
    ]);
    const sum = (kind: string) => byKind.find((row) => row.kind === kind)?._sum.points ?? 0;
    const held = outstanding._sum.remaining ?? 0;
    return {
      // Earned plus hand adjustments, less points taken back on returns. Points given back on a cancelled
      // order were the shopper's already, so they only reduce "used".
      given: sum("EARN") + sum("ADJUST") + sum("REVOKE"),
      used: -sum("REDEEM") - sum("REFUND"),
      expired: -sum("EXPIRE"),
      outstanding: held,
      outstandingValuePaise: held * (settings?.pointValuePaise ?? DEFAULT_LOYALTY_RULE.pointValuePaise),
      members: members.length,
    };
  }

  /** Shoppers with any points activity, biggest balance first. */
  async members(websiteId: string, actor: AuthUser, query: { search?: string; page?: number }): Promise<{ items: LoyaltyMemberView[]; total: number; pageSize: number }> {
    await openLoyaltyForAdmin(websiteId, actor);
    const search = query.search?.trim() ? `%${query.search.trim()}%` : null;
    const page = Math.max(1, query.page ?? 1);
    const now = new Date();
    const rows = await prisma.$queryRaw<(MemberRow & { total: bigint })[]>`
      SELECT c.id AS "customerId", c."fullName", c.email,
        COALESCE(SUM(e.remaining) FILTER (WHERE e.remaining > 0 AND (e."expiresAt" IS NULL OR e."expiresAt" > ${now})), 0)::int AS balance,
        -- Net of returns and cancellations: points taken back or given back cancel out.
        COALESCE(SUM(e.points) FILTER (WHERE e.kind IN ('EARN', 'REVOKE')), 0)::int AS earned,
        COALESCE(-SUM(e.points) FILTER (WHERE e.kind IN ('REDEEM', 'REFUND')), 0)::int AS used,
        MAX(e."createdAt") AS "lastActivityAt",
        COUNT(*) OVER () AS total
      FROM shop_loyalty_entries e
      JOIN shop_customers c ON c.id = e."customerId"
      WHERE e."websiteId" = ${websiteId}::uuid
        AND (${search}::text IS NULL OR c."fullName" ILIKE ${search} OR c.email ILIKE ${search})
      GROUP BY c.id
      ORDER BY balance DESC, "lastActivityAt" DESC
      LIMIT ${PAGE_SIZE} OFFSET ${(page - 1) * PAGE_SIZE}`;
    return {
      items: rows.map(({ total: _total, ...row }) => ({ ...row, lastActivityAt: row.lastActivityAt?.toISOString() ?? null })),
      total: Number(rows[0]?.total ?? 0),
      pageSize: PAGE_SIZE,
    };
  }

  async history(websiteId: string, customerId: string, actor: AuthUser): Promise<{ balance: number; entries: LoyaltyEntryView[] }> {
    await openLoyaltyForAdmin(websiteId, actor);
    await this.customerOf(websiteId, customerId);
    const [balance, rows] = await Promise.all([
      balanceOf(prisma, customerId),
      prisma.shopLoyaltyEntry.findMany({ where: { websiteId, customerId }, orderBy: { createdAt: "desc" }, take: 200, select: ENTRY_SELECT }),
    ]);
    return { balance, entries: rows.map(toEntryView) };
  }

  /** Adds (positive) or removes (negative) points by hand, with a note the shopper sees in their history. */
  async adjust(websiteId: string, customerId: string, input: LoyaltyAdjustInput, actor: AuthUser): Promise<{ balance: number }> {
    const website = await openLoyaltyForAdmin(websiteId, actor);
    await this.customerOf(websiteId, customerId);
    const owner = { websiteId, clientId: website.clientId, customerId };
    const settings = await prisma.shopLoyaltySettings.findUnique({ where: { websiteId }, select: { expiryMonths: true } });
    const note = input.note.trim();
    const balance = await prisma.$transaction(async (tx) => {
      await lockCustomer(tx, customerId);
      if (input.points > 0) {
        const expiresAt = expiryFrom(new Date(), settings?.expiryMonths ?? DEFAULT_LOYALTY_RULE.expiryMonths);
        await addPoints(tx, owner, { kind: "ADJUST", points: input.points, expiresAt, note, userId: actor.id });
      } else {
        const have = await balanceOf(tx, customerId);
        if (have < -input.points) {
          throw new AppError(400, `They have only ${have} points to remove.`, "NOT_ENOUGH_POINTS");
        }
        await takePoints(tx, owner, { kind: "ADJUST", points: -input.points, note, userId: actor.id });
      }
      return balanceOf(tx, customerId);
    });
    logger.info({ websiteId, customerId, actorId: actor.id, points: input.points }, "Loyalty points adjusted");
    return { balance };
  }

  private async customerOf(websiteId: string, customerId: string): Promise<void> {
    const found = await prisma.shopCustomer.findFirst({ where: { id: customerId, websiteId }, select: { id: true } });
    if (!found) throw new AppError(404, "Customer not found.", "CUSTOMER_NOT_FOUND");
  }
}

export const loyaltyAdminService = new LoyaltyAdminService();
