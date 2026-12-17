/**
 * The points ledger. Entries that add points are lots with a `remaining` count; taking points uses the lots that
 * expire first. Every change runs in a transaction that holds the shopper's row lock, so two changes at once
 * (a webhook and the browser confirming the same payment, say) never spend the same points twice.
 */
import type { Prisma, ShopLoyaltyEntryKind } from "../../../generated/prisma/client.js";
import { prisma } from "../../../config/prisma.js";

type Tx = Prisma.TransactionClient;
type Db = Tx | typeof prisma;

/** Kinds that add points and so are lots. */
export const LOT_KINDS: ShopLoyaltyEntryKind[] = ["EARN", "REFUND", "ADJUST"];

const unexpired = (now: Date): Prisma.ShopLoyaltyEntryWhereInput => ({
  remaining: { gt: 0 },
  OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
});

/** Serialises points changes for one shopper. */
export async function lockCustomer(tx: Tx, customerId: string): Promise<void> {
  await tx.$queryRaw`SELECT id FROM shop_customers WHERE id = ${customerId}::uuid FOR UPDATE`;
}

/** Points a shopper can use now. */
export async function balanceOf(db: Db, customerId: string, now = new Date()): Promise<number> {
  const sum = await db.shopLoyaltyEntry.aggregate({
    where: { customerId, ...unexpired(now) },
    _sum: { remaining: true },
  });
  return sum._sum.remaining ?? 0;
}

type Owner = { websiteId: string; clientId: string; customerId: string };

/** Adds a lot of points. */
export async function addPoints(
  tx: Tx,
  owner: Owner,
  entry: { kind: ShopLoyaltyEntryKind; points: number; expiresAt: Date | null; orderId?: string; note?: string; userId?: string },
): Promise<void> {
  await tx.shopLoyaltyEntry.create({
    data: {
      ...owner,
      kind: entry.kind,
      points: entry.points,
      remaining: entry.points,
      expiresAt: entry.expiresAt,
      orderId: entry.orderId ?? null,
      note: entry.note ?? null,
      userId: entry.userId ?? null,
    },
  });
}

/**
 * Takes up to `points` from the shopper's unexpired lots, soonest to expire first, and records it as one
 * entry. Returns how many were taken: fewer than asked when the balance is short.
 */
export async function takePoints(
  tx: Tx,
  owner: Owner,
  entry: { kind: ShopLoyaltyEntryKind; points: number; orderId?: string; note?: string; userId?: string },
  now = new Date(),
): Promise<number> {
  const lots = await tx.shopLoyaltyEntry.findMany({
    where: { customerId: owner.customerId, ...unexpired(now) },
    orderBy: [{ expiresAt: { sort: "asc", nulls: "last" } }, { createdAt: "asc" }],
    select: { id: true, remaining: true },
  });
  let left = entry.points;
  for (const lot of lots) {
    if (left <= 0) break;
    const used = Math.min(lot.remaining, left);
    await tx.shopLoyaltyEntry.update({ where: { id: lot.id }, data: { remaining: lot.remaining - used } });
    left -= used;
  }
  const taken = entry.points - left;
  if (taken > 0) {
    await tx.shopLoyaltyEntry.create({
      data: {
        ...owner,
        kind: entry.kind,
        points: -taken,
        orderId: entry.orderId ?? null,
        note: entry.note ?? null,
        userId: entry.userId ?? null,
      },
    });
  }
  return taken;
}

/** Marks every lot of one shopper that has passed its date as expired. Returns the points expired. */
export async function expireLots(tx: Tx, owner: Owner, now = new Date()): Promise<number> {
  const lots = await tx.shopLoyaltyEntry.findMany({
    where: { customerId: owner.customerId, remaining: { gt: 0 }, expiresAt: { lte: now } },
    select: { id: true, remaining: true },
  });
  const points = lots.reduce((sum, lot) => sum + lot.remaining, 0);
  if (points === 0) return 0;
  await tx.shopLoyaltyEntry.updateMany({ where: { id: { in: lots.map((lot) => lot.id) } }, data: { remaining: 0 } });
  await tx.shopLoyaltyEntry.create({ data: { ...owner, kind: "EXPIRE", points: -points, note: "Points expired" } });
  return points;
}
