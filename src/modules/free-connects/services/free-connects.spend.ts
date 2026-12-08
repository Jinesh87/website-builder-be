import type { Prisma } from "../../../generated/prisma/client.js";

type Tx = Prisma.TransactionClient;

/** Connects are stored to a thousandth; work in whole thousandths so sums stay exact. */
const toMilli = (connects: number) => Math.round(connects * 1000);
const fromMilli = (milli: number) => milli / 1000;

export type SpendableGrant = { id: string; remaining: number };
export type GrantSpend = { id: string; spent: number; remaining: number };

/**
 * How a debit is taken from free connects: grants in the order given (soonest expiry first),
 * each until it runs out. Whatever is left of the debit comes from paid connects.
 */
export function planFreeSpend(grants: SpendableGrant[], amount: number): GrantSpend[] {
  let left = toMilli(amount);
  const plan: GrantSpend[] = [];
  for (const grant of grants) {
    if (left <= 0) break;
    const available = toMilli(grant.remaining);
    if (available <= 0) continue;
    const spent = Math.min(available, left);
    left -= spent;
    plan.push({ id: grant.id, spent: fromMilli(spent), remaining: fromMilli(available - spent) });
  }
  return plan;
}

/**
 * Takes a debit from the client's free connects first. Runs inside the ledger transaction after the
 * wallet row is updated, so the wallet's row lock keeps two debits from spending the same grant.
 */
export async function spendFreeConnects(tx: Tx, clientId: string, amount: number): Promise<void> {
  const now = new Date();
  const grants = await tx.freeConnectsGrant.findMany({
    where: { clientId, status: "ACTIVE", expiresAt: { gt: now }, remaining: { gt: 0 } },
    orderBy: { expiresAt: "asc" },
    select: { id: true, remaining: true },
  });
  if (grants.length === 0) return;
  const plan = planFreeSpend(
    grants.map((grant) => ({ id: grant.id, remaining: Number(grant.remaining) })),
    amount,
  );
  for (const step of plan) {
    await tx.freeConnectsGrant.update({
      where: { id: step.id },
      data: step.remaining > 0 ? { remaining: step.remaining.toFixed(3) } : { remaining: "0", status: "USED", endedAt: now },
    });
  }
}

export type ActiveFreeConnects = { id: string; connects: number; remaining: number; expiresAt: string; note: string | null };

/** The client's free connects that can still be spent, soonest expiry first. */
export async function activeFreeConnects(db: Tx, clientId: string): Promise<ActiveFreeConnects[]> {
  const rows = await db.freeConnectsGrant.findMany({
    where: { clientId, status: "ACTIVE", expiresAt: { gt: new Date() }, remaining: { gt: 0 } },
    orderBy: { expiresAt: "asc" },
  });
  return rows.map((row) => ({
    id: row.id,
    connects: Number(row.connects),
    remaining: Number(row.remaining),
    expiresAt: row.expiresAt.toISOString(),
    note: row.note,
  }));
}
