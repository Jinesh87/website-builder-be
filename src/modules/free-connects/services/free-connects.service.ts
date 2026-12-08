import { AppError } from "../../../common/errors/AppError.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { WalletTransactionSource, WalletTransactionType, type FreeConnectsGrant } from "../../../generated/prisma/client.js";
import { notificationService } from "../../notifications/services/notification.service.js";
import { applyLedgerEntry, CONNECTS_PER_RUPEE, formatConnects } from "../../wallet/services/wallet.service.js";

export const FREE_CONNECTS_LIMITS = { maxRupees: 100_000, maxDays: 730 } as const;
/** Days before expiry when the client is reminded. */
export const REMINDER_DAYS = 3;

export type GiveFreeConnectsInput = {
  rupees: number;
  /** Last day they can be used, YYYY-MM-DD (India time); they expire at the end of that day. */
  expiresOn: string;
  note?: string | null;
};

export type FreeConnectsGrantView = {
  id: string;
  amountRupees: number;
  connects: number;
  remaining: number;
  expiresAt: string;
  note: string | null;
  status: FreeConnectsGrant["status"];
  createdAt: string;
  endedAt: string | null;
};

const DAY_MS = 24 * 60 * 60 * 1000;

/** End of the given day in India time. */
export function endOfIndiaDay(date: string): Date {
  return new Date(`${date}T23:59:59.999+05:30`);
}

export function formatIndiaDate(date: Date): string {
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}

function toView(row: FreeConnectsGrant): FreeConnectsGrantView {
  return {
    id: row.id,
    amountRupees: row.amountRupees,
    connects: Number(row.connects),
    remaining: Number(row.remaining),
    expiresAt: row.expiresAt.toISOString(),
    note: row.note,
    status: row.status,
    createdAt: row.createdAt.toISOString(),
    endedAt: row.endedAt?.toISOString() ?? null,
  };
}

function notify(clientId: string, title: string, body: string, kind: string): Promise<void> {
  return notificationService
    .notifyClient(clientId, { kind, title, body, link: "/connects" })
    .then(() => undefined)
    .catch((error: unknown) => logger.warn({ err: error, clientId, kind }, "Free connects notice not sent"));
}

/** Free connects a Super Admin gives a client, in rupees, valid until a chosen day. */
export class FreeConnectsService {
  async list(clientId: string): Promise<{ grants: FreeConnectsGrantView[]; connectsPerRupee: number }> {
    const rows = await prisma.freeConnectsGrant.findMany({ where: { clientId }, orderBy: { createdAt: "desc" }, take: 100 });
    return { grants: rows.map(toView), connectsPerRupee: CONNECTS_PER_RUPEE };
  }

  async give(clientId: string, actorId: string, input: GiveFreeConnectsInput): Promise<FreeConnectsGrantView> {
    const client = await prisma.client.findUnique({ where: { id: clientId }, select: { id: true } });
    if (!client) throw new AppError(404, "Client not found");
    const expiresAt = endOfIndiaDay(input.expiresOn);
    const now = Date.now();
    if (Number.isNaN(expiresAt.getTime()) || expiresAt.getTime() <= now) {
      throw new AppError(400, "Choose an expiry date from today onwards.", "VALIDATION_ERROR", [{ message: "Must be today or later", path: ["expiresOn"] }]);
    }
    if (expiresAt.getTime() > now + FREE_CONNECTS_LIMITS.maxDays * DAY_MS) {
      throw new AppError(400, "Free connects can be valid for at most 2 years.", "VALIDATION_ERROR", [{ message: "Too far ahead", path: ["expiresOn"] }]);
    }
    const connects = input.rupees * CONNECTS_PER_RUPEE;
    const note = input.note?.trim() || null;
    const until = formatIndiaDate(expiresAt);

    const grant = await prisma.$transaction(async (tx) => {
      await applyLedgerEntry(tx, clientId, {
        type: WalletTransactionType.CREDIT,
        source: WalletTransactionSource.FREE_CONNECTS,
        amount: connects,
        description: `Free connects from admin · ₹${input.rupees.toLocaleString("en-IN")} · valid until ${until}${note ? ` · ${note}` : ""}`,
        userId: actorId,
      });
      return tx.freeConnectsGrant.create({
        data: { clientId, amountRupees: input.rupees, connects, remaining: connects, expiresAt, note, createdById: actorId },
      });
    });
    logger.info({ clientId, actorId, grantId: grant.id, connects }, "Free connects given");
    await notify(
      clientId,
      `You've got ${formatConnects(connects)} free`,
      `Use them before ${until}. They're spent before the connects you bought, and whatever is left expires after that day.`,
      "free_connects_given",
    );
    return toView(grant);
  }

  async cancel(clientId: string, grantId: string, actorId: string): Promise<FreeConnectsGrantView> {
    const grant = await this.end(grantId, "CANCELLED", actorId, clientId);
    if (!grant) throw new AppError(409, "These free connects are already used up, expired or cancelled.", "NOT_ACTIVE");
    logger.info({ clientId, actorId, grantId }, "Free connects cancelled");
    return toView(grant);
  }

  /**
   * Ends a grant and takes what's left of it out of the balance (never more than the balance, so paid
   * connects are never touched). Returns null when it isn't active any more.
   */
  async end(grantId: string, status: "EXPIRED" | "CANCELLED", actorId: string | null, clientId?: string): Promise<FreeConnectsGrant | null> {
    return prisma.$transaction(async (tx) => {
      const found = await tx.freeConnectsGrant.findFirst({ where: { id: grantId, ...(clientId ? { clientId } : {}) }, select: { clientId: true } });
      if (!found) throw new AppError(404, "Free connects not found");
      // Lock the wallet first: the same order as debits, so a debit can't spend this grant meanwhile.
      await tx.$queryRaw`SELECT id FROM wallets WHERE "clientId" = ${found.clientId}::uuid FOR UPDATE`;
      const grant = await tx.freeConnectsGrant.findUniqueOrThrow({ where: { id: grantId } });
      if (grant.status !== "ACTIVE") return null;
      const wallet = await tx.wallet.findUnique({ where: { clientId: grant.clientId }, select: { balance: true } });
      const removable = Math.min(Number(grant.remaining), Math.max(Number(wallet?.balance ?? 0), 0));
      if (removable > 0) {
        await applyLedgerEntry(tx, grant.clientId, {
          type: WalletTransactionType.DEBIT,
          source: WalletTransactionSource.FREE_CONNECTS,
          amount: removable,
          description: `Free connects ${status === "EXPIRED" ? "expired" : "cancelled by admin"} · unused from ₹${grant.amountRupees.toLocaleString("en-IN")}`,
          userId: actorId,
        });
      }
      return tx.freeConnectsGrant.update({ where: { id: grant.id }, data: { status, remaining: "0", endedAt: new Date() } });
    });
  }

  /** Ends grants past their expiry. Returns how many ended. */
  async expireDue(): Promise<number> {
    const due = await prisma.freeConnectsGrant.findMany({
      where: { status: "ACTIVE", expiresAt: { lte: new Date() } },
      select: { id: true },
      take: 500,
    });
    let ended = 0;
    for (const { id } of due) {
      try {
        if (await this.end(id, "EXPIRED", null)) ended += 1;
      } catch (error) {
        logger.error({ err: error, grantId: id }, "Could not expire free connects");
      }
    }
    return ended;
  }

  /** Reminds clients once, REMINDER_DAYS before unspent free connects expire. */
  async remindExpiring(): Promise<number> {
    const now = new Date();
    const soon = await prisma.freeConnectsGrant.findMany({
      where: {
        status: "ACTIVE",
        reminderSentAt: null,
        remaining: { gt: 0 },
        expiresAt: { gt: now, lte: new Date(now.getTime() + REMINDER_DAYS * DAY_MS) },
      },
      take: 500,
    });
    let sent = 0;
    for (const grant of soon) {
      const claimed = await prisma.freeConnectsGrant.updateMany({ where: { id: grant.id, reminderSentAt: null }, data: { reminderSentAt: now } });
      if (claimed.count === 0) continue;
      await notify(
        grant.clientId,
        "Your free connects expire soon",
        `${formatConnects(Number(grant.remaining))} of your free connects expire on ${formatIndiaDate(grant.expiresAt)}. Use them before then.`,
        "free_connects_expiring",
      );
      sent += 1;
    }
    return sent;
  }
}

export const freeConnectsService = new FreeConnectsService();
