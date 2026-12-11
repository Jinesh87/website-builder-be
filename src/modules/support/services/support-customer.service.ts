/**
 * Tickets from the visitor's side of a live website. Anyone can raise a ticket (guests pass the contact form's
 * anti-bot check). Visitors signed in to the Support portal (email code, see support-portal-auth.service) see every
 * ticket raised with their email and can reply. Separate from shop / appointment accounts.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import type { SupportVisitor } from "../types/support.types.js";
import { assertAllowedFiles, removeStoredFiles, sendTicketFile, storeTicketFiles } from "./support-attachments.js";
import { messageSelect, ticketReference, toMessage } from "../utils/support-format.js";
import { emailCustomer, notifyCompany, type TicketMailInfo } from "./support-notify.js";
import type { CustomerTicketDetail, CustomerTicketView, NewTicketInput, UploadedFile } from "../types/support.types.js";
import type { Response } from "express";

const DESK_OFF = () => new AppError(404, "Support tickets aren't available on this website.", "SUPPORT_TICKETS_OFF");
const NOT_FOUND = () => new AppError(404, "Ticket not found", "TICKET_NOT_FOUND");

type OpenDesk = { websiteId: string; clientId: string; ticketPrefix: string };

/** A website taking tickets right now; anything else is "not available" for visitors. */
export async function openDesk(websiteId: string): Promise<OpenDesk> {
  const desk = await prisma.supportDesk.findUnique({
    where: { websiteId },
    select: { enabled: true, ticketPrefix: true, clientId: true, website: { select: { client: { select: { supportTicketsFeatureEnabled: true } } } } },
  });
  if (!desk?.enabled || !desk.website.client.supportTicketsFeatureEnabled) throw DESK_OFF();
  return { websiteId, clientId: desk.clientId, ticketPrefix: desk.ticketPrefix };
}

function mineWhere(visitor: SupportVisitor): Prisma.SupportTicketWhereInput {
  return { websiteId: visitor.websiteId, customerEmail: visitor.email };
}

const customerSelect = {
  id: true,
  number: true,
  subject: true,
  status: true,
  priority: true,
  customerUnread: true,
  lastMessageAt: true,
  createdAt: true,
  category: { select: { name: true } },
} as const satisfies Prisma.SupportTicketSelect;

type CustomerRow = Prisma.SupportTicketGetPayload<{ select: typeof customerSelect }>;

function toView(prefix: string, row: CustomerRow): CustomerTicketView {
  return {
    reference: ticketReference(prefix, row.number),
    number: row.number,
    subject: row.subject,
    status: row.status,
    priority: row.priority,
    category: row.category?.name ?? null,
    unread: row.customerUnread,
    lastMessageAt: row.lastMessageAt.toISOString(),
    createdAt: row.createdAt.toISOString(),
  };
}

async function findMine(visitor: SupportVisitor, number: number) {
  const ticket = await prisma.supportTicket.findFirst({
    where: { AND: [mineWhere(visitor), { number }] },
    select: { ...customerSelect, customerName: true, customerEmail: true, assigneeId: true },
  });
  if (!ticket) throw NOT_FOUND();
  return ticket;
}

function mailInfo(desk: OpenDesk, ticket: { id: string; number: number; subject: string; customerName: string; customerEmail: string; assigneeId: string | null }): TicketMailInfo {
  return {
    id: ticket.id,
    websiteId: desk.websiteId,
    clientId: desk.clientId,
    reference: ticketReference(desk.ticketPrefix, ticket.number),
    subject: ticket.subject,
    customerName: ticket.customerName,
    customerEmail: ticket.customerEmail,
    assigneeId: ticket.assigneeId,
  };
}

export const supportCustomerService = {
  /** What the "Raise a ticket" form needs. */
  async config(websiteId: string): Promise<{ categories: { id: string; name: string }[] }> {
    await openDesk(websiteId);
    const categories = await prisma.supportCategory.findMany({
      where: { websiteId },
      select: { id: true, name: true },
      orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    });
    return { categories };
  },

  /** `visitor` is the signed-in portal visitor, if any: their signed-in email is used, not a typed one. */
  async create(websiteId: string, visitor: SupportVisitor | null, input: NewTicketInput, files: UploadedFile[]): Promise<{ reference: string; number: number }> {
    const desk = await openDesk(websiteId);
    assertAllowedFiles(files);
    const known = visitor ? await this.profile(visitor) : null;
    if (input.categoryId) {
      const ok = await prisma.supportCategory.count({ where: { id: input.categoryId, websiteId } });
      if (!ok) throw new AppError(400, "Choose one of the listed categories.", "INVALID_CATEGORY");
    }
    const { nextNumber } = await prisma.supportDesk.update({ where: { websiteId }, data: { nextNumber: { increment: 1 } }, select: { nextNumber: true } });
    const number = nextNumber - 1;
    const email = (visitor?.email ?? input.email).trim().toLowerCase();
    const name = (input.name.trim() || known?.name || email.split("@")[0]!).trim();
    const ticket = await prisma.supportTicket.create({
      data: {
        websiteId,
        clientId: desk.clientId,
        number,
        subject: input.subject.trim(),
        priority: input.priority ?? "MEDIUM",
        categoryId: input.categoryId || null,
        customerName: name,
        customerEmail: email,
        customerPhone: input.phone?.trim() || known?.phone || null,
      },
      select: { id: true, number: true, subject: true, customerName: true, customerEmail: true, assigneeId: true },
    });
    const stored = await storeTicketFiles(websiteId, ticket.id, files).catch(async (error: unknown) => {
      await prisma.supportTicket.delete({ where: { id: ticket.id } });
      throw error;
    });
    await prisma.supportTicketMessage.create({
      data: {
        ticketId: ticket.id,
        author: "CUSTOMER",
        authorName: name,
        body: input.message.trim(),
        attachments: { create: stored.map((file) => ({ ...file, ticketId: ticket.id })) },
      },
    });
    logger.info({ websiteId, ticketId: ticket.id, signedIn: Boolean(visitor) }, "Support ticket raised");
    const info = mailInfo(desk, ticket);
    emailCustomer("received", info, input.message.trim());
    notifyCompany("new", info, { message: input.message.trim() });
    return { reference: info.reference, number };
  },

  /** Name and phone from the visitor's latest ticket, to fill the form; null before their first ticket. */
  async profile(visitor: SupportVisitor): Promise<{ email: string; name: string | null; phone: string | null }> {
    const last = await prisma.supportTicket.findFirst({
      where: mineWhere(visitor),
      select: { customerName: true, customerPhone: true },
      orderBy: { createdAt: "desc" },
    });
    return { email: visitor.email, name: last?.customerName ?? null, phone: last?.customerPhone ?? null };
  },

  async listMine(visitor: SupportVisitor): Promise<CustomerTicketView[]> {
    const desk = await openDesk(visitor.websiteId);
    const rows = await prisma.supportTicket.findMany({
      where: mineWhere(visitor),
      select: {
        ...customerSelect,
        messages: { where: { internal: false, author: { not: "SYSTEM" } }, select: { author: true, body: true }, orderBy: { createdAt: "desc" }, take: 1 },
      },
      orderBy: { lastMessageAt: "desc" },
      take: 200,
    });
    return rows.map(({ messages, ...row }) => {
      const last = messages[0];
      const text = last ? last.body.replace(/\s+/g, " ").trim() : "";
      return { ...toView(desk.ticketPrefix, row), latest: last ? { fromTeam: last.author !== "CUSTOMER", text: text.length > 160 ? `${text.slice(0, 157)}…` : text } : null };
    });
  },

  /** Opening a ticket marks the company's replies read. Internal notes are never included. */
  async getMine(visitor: SupportVisitor, number: number): Promise<CustomerTicketDetail> {
    const desk = await openDesk(visitor.websiteId);
    const ticket = await findMine(visitor, number);
    if (ticket.customerUnread) await prisma.supportTicket.update({ where: { id: ticket.id }, data: { customerUnread: false } });
    const messages = await prisma.supportTicketMessage.findMany({
      where: { ticketId: ticket.id, internal: false },
      select: messageSelect,
      orderBy: { createdAt: "asc" },
    });
    return { ...toView(desk.ticketPrefix, { ...ticket, customerUnread: false }), messages: messages.map(toMessage) };
  },

  /** A customer reply opens a resolved, closed or waiting ticket again. */
  async replyMine(visitor: SupportVisitor, number: number, body: string, files: UploadedFile[]): Promise<CustomerTicketDetail> {
    const desk = await openDesk(visitor.websiteId);
    assertAllowedFiles(files);
    const ticket = await findMine(visitor, number);
    const stored = await storeTicketFiles(visitor.websiteId, ticket.id, files);
    const reopen = ticket.status === "WAITING_ON_CUSTOMER" || ticket.status === "RESOLVED" || ticket.status === "CLOSED";
    try {
      await prisma.$transaction([
        prisma.supportTicketMessage.create({
          data: {
            ticketId: ticket.id,
            author: "CUSTOMER",
            authorName: ticket.customerName,
            body: body.trim(),
            attachments: { create: stored.map((file) => ({ ...file, ticketId: ticket.id })) },
          },
        }),
        prisma.supportTicket.update({
          where: { id: ticket.id },
          data: {
            lastMessageAt: new Date(),
            staffUnread: true,
            ...(reopen ? { status: "OPEN", resolvedAt: null, closedAt: null } : {}),
          },
        }),
      ]);
    } catch (error) {
      await removeStoredFiles(stored.map((file) => file.storageKey));
      throw error;
    }
    notifyCompany("customer_reply", mailInfo(desk, ticket), { message: body.trim() });
    return this.getMine(visitor, number);
  },

  async sendFile(visitor: SupportVisitor, number: number, attachmentId: string, res: Response): Promise<void> {
    await openDesk(visitor.websiteId);
    const ticket = await findMine(visitor, number);
    const file = await prisma.supportTicketAttachment.findFirst({ where: { id: attachmentId, ticketId: ticket.id, message: { internal: false } } });
    if (!file) throw new AppError(404, "File not found", "NOT_FOUND");
    await sendTicketFile(res, file);
  },
};
