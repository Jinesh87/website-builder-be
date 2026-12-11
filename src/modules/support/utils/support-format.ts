/** Shared shaping of ticket rows into API views. */
import type { Prisma } from "../../../generated/prisma/client.js";
import type { SupportMessageView, SupportTicketSummary } from "../types/support.types.js";

export function ticketReference(prefix: string, number: number): string {
  return `${prefix}-${number}`;
}

export const summarySelect = {
  id: true,
  number: true,
  subject: true,
  status: true,
  priority: true,
  customerName: true,
  customerEmail: true,
  staffUnread: true,
  lastMessageAt: true,
  createdAt: true,
  website: { select: { id: true, name: true, supportDesk: { select: { ticketPrefix: true } } } },
  category: { select: { id: true, name: true } },
  assignee: { select: { id: true, fullName: true } },
} as const satisfies Prisma.SupportTicketSelect;

export type SummaryRow = Prisma.SupportTicketGetPayload<{ select: typeof summarySelect }>;

export function toSummary(row: SummaryRow): SupportTicketSummary {
  return {
    id: row.id,
    reference: ticketReference(row.website.supportDesk?.ticketPrefix ?? "T", row.number),
    number: row.number,
    subject: row.subject,
    status: row.status,
    priority: row.priority,
    website: { id: row.website.id, name: row.website.name },
    category: row.category,
    customerName: row.customerName,
    customerEmail: row.customerEmail,
    assignee: row.assignee,
    unread: row.staffUnread,
    lastMessageAt: row.lastMessageAt.toISOString(),
    createdAt: row.createdAt.toISOString(),
  };
}

export const messageSelect = {
  id: true,
  author: true,
  authorName: true,
  body: true,
  internal: true,
  createdAt: true,
  attachments: { select: { id: true, fileName: true, mimeType: true, sizeBytes: true }, orderBy: { createdAt: "asc" } },
} as const satisfies Prisma.SupportTicketMessageSelect;

export type MessageRow = Prisma.SupportTicketMessageGetPayload<{ select: typeof messageSelect }>;

export function toMessage(row: MessageRow): SupportMessageView {
  return {
    id: row.id,
    author: row.author,
    authorName: row.authorName,
    body: row.body,
    internal: row.internal,
    attachments: row.attachments,
    createdAt: row.createdAt.toISOString(),
  };
}
