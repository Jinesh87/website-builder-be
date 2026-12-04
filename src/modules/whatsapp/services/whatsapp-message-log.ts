import { prisma } from "../../../config/prisma.js";
import { WhatsAppMessageStatus } from "../../../generated/prisma/enums.js";

export type WhatsAppSend = {
  to: string;
  kind: string;
  template: string;
  userId?: string | null;
  clientId?: string | null;
  send: () => Promise<string>;
};

/** Webhook statuses arrive out of order (read can come before delivered); a status never moves backwards. */
const RANK: Record<WhatsAppMessageStatus, number> = { SENT: 0, DELIVERED: 1, READ: 2, FAILED: 3 };

const WEBHOOK_STATUS: Record<string, WhatsAppMessageStatus> = {
  sent: WhatsAppMessageStatus.SENT,
  delivered: WhatsAppMessageStatus.DELIVERED,
  read: WhatsAppMessageStatus.READ,
  failed: WhatsAppMessageStatus.FAILED,
};

export function webhookStatus(status: string): WhatsAppMessageStatus | null {
  return WEBHOOK_STATUS[status] ?? null;
}

export function isStatusAdvance(current: WhatsAppMessageStatus, next: WhatsAppMessageStatus): boolean {
  return RANK[next] > RANK[current];
}

export type WhatsAppMessageView = {
  id: string;
  toPhone: string;
  kind: string;
  template: string;
  status: WhatsAppMessageStatus;
  error: string | null;
  recipientName: string | null;
  createdAt: string;
  updatedAt: string;
};

class WhatsAppMessageLog {
  /** Records the message whether or not the send works, then rethrows a failure. */
  async send(message: WhatsAppSend): Promise<{ to: string; waMessageId: string }> {
    const base = {
      toPhone: message.to,
      kind: message.kind,
      template: message.template,
      userId: message.userId ?? null,
      clientId: message.clientId ?? null,
    };
    try {
      const waMessageId = await message.send();
      await prisma.whatsAppMessage.create({ data: { ...base, status: WhatsAppMessageStatus.SENT, waMessageId } });
      return { to: message.to, waMessageId };
    } catch (error) {
      const text = error instanceof Error ? error.message : "Send failed";
      await prisma.whatsAppMessage.create({ data: { ...base, status: WhatsAppMessageStatus.FAILED, error: text.slice(0, 300) } });
      throw error;
    }
  }

  async applyStatus(waMessageId: string, status: WhatsAppMessageStatus, error: string | null): Promise<void> {
    const message = await prisma.whatsAppMessage.findUnique({ where: { waMessageId }, select: { id: true, status: true } });
    if (!message || !isStatusAdvance(message.status, status)) return;
    await prisma.whatsAppMessage.update({
      where: { id: message.id },
      data: { status, ...(error ? { error: error.slice(0, 300) } : {}) },
    });
  }

  async listRecent(limit = 50): Promise<WhatsAppMessageView[]> {
    const rows = await prisma.whatsAppMessage.findMany({ orderBy: { createdAt: "desc" }, take: limit });
    const userIds = [...new Set(rows.map((row) => row.userId).filter((id): id is string => Boolean(id)))];
    const users = await prisma.user.findMany({ where: { id: { in: userIds } }, select: { id: true, fullName: true } });
    const names = new Map(users.map((user) => [user.id, user.fullName]));
    return rows.map((row) => ({
      id: row.id,
      toPhone: row.toPhone,
      kind: row.kind,
      template: row.template,
      status: row.status,
      error: row.error,
      recipientName: row.userId ? (names.get(row.userId) ?? null) : null,
      createdAt: row.createdAt.toISOString(),
      updatedAt: row.updatedAt.toISOString(),
    }));
  }
}

export const whatsappMessageLog = new WhatsAppMessageLog();
