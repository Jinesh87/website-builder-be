/** Tickets in the dashboard: list, open, reply or add an internal note, and change status, priority, category or assignee. */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import type { Prisma } from "../../../generated/prisma/client.js";
import { assignablePeople, TICKET_NOT_FOUND, visibleTickets } from "./support-access.js";
import { assertAllowedFiles, removeStoredFiles, sendTicketFile, storeTicketFiles } from "./support-attachments.js";
import { messageSelect, summarySelect, toMessage, toSummary } from "../utils/support-format.js";
import { emailCustomer, notifyCompany, type TicketMailInfo } from "./support-notify.js";
import type {
  SupportActor,
  SupportTicketDetail,
  SupportTicketStatus,
  SupportTicketSummary,
  TicketListQuery,
  TicketStatusCounts,
  TicketUpdateInput,
  UploadedFile,
} from "../types/support.types.js";
import type { Response } from "express";

const STATUSES: SupportTicketStatus[] = ["OPEN", "IN_PROGRESS", "WAITING_ON_CUSTOMER", "RESOLVED", "CLOSED"];
const STATUS_LABEL: Record<SupportTicketStatus, string> = {
  OPEN: "Open",
  IN_PROGRESS: "In progress",
  WAITING_ON_CUSTOMER: "Waiting on customer",
  RESOLVED: "Resolved",
  CLOSED: "Closed",
};
const PRIORITY_LABEL = { LOW: "Low", MEDIUM: "Medium", HIGH: "High", URGENT: "Urgent" } as const;

const detailSelect = {
  ...summarySelect,
  websiteId: true,
  clientId: true,
  assigneeId: true,
  customerId: true,
  customerPhone: true,
  resolvedAt: true,
  closedAt: true,
  messages: { select: messageSelect, orderBy: { createdAt: "asc" } },
} as const satisfies Prisma.SupportTicketSelect;

/** Filters other than status, so the status tabs can show counts for the rest of the filters. */
function filtersWhere(actor: SupportActor, query: TicketListQuery): Prisma.SupportTicketWhereInput[] {
  const where: Prisma.SupportTicketWhereInput[] = [visibleTickets(actor)];
  if (query.priority) where.push({ priority: query.priority });
  if (query.websiteId) where.push({ websiteId: query.websiteId });
  if (query.categoryId) where.push({ categoryId: query.categoryId });
  if (query.assignee === "me") where.push({ assigneeId: actor.userId });
  else if (query.assignee === "unassigned") where.push({ assigneeId: null });
  else if (query.assignee) where.push({ assigneeId: query.assignee });
  const search = query.search?.trim();
  if (search) {
    const number = Number(search.replace(/^[A-Za-z]+-/, ""));
    where.push({
      OR: [
        { subject: { contains: search, mode: "insensitive" } },
        { customerName: { contains: search, mode: "insensitive" } },
        { customerEmail: { contains: search, mode: "insensitive" } },
        ...(Number.isInteger(number) && number > 0 ? [{ number }] : []),
      ],
    });
  }
  return where;
}

function statusWhere(status: TicketListQuery["status"]): Prisma.SupportTicketWhereInput {
  if (!status) return {};
  if (status === "ACTIVE") return { status: { in: ["OPEN", "IN_PROGRESS", "WAITING_ON_CUSTOMER"] } };
  return { status };
}

async function findVisible(actor: SupportActor, id: string) {
  const ticket = await prisma.supportTicket.findFirst({ where: { AND: [{ id }, visibleTickets(actor)] }, select: detailSelect });
  if (!ticket) throw TICKET_NOT_FOUND();
  return ticket;
}

type DetailRow = Awaited<ReturnType<typeof findVisible>>;

function mailInfo(ticket: DetailRow): TicketMailInfo {
  const summary = toSummary(ticket);
  return {
    id: ticket.id,
    websiteId: ticket.websiteId,
    clientId: ticket.clientId,
    reference: summary.reference,
    subject: ticket.subject,
    customerName: ticket.customerName,
    customerEmail: ticket.customerEmail,
    assigneeId: ticket.assigneeId,
  };
}

function toDetail(ticket: DetailRow): SupportTicketDetail {
  return {
    ...toSummary(ticket),
    customerPhone: ticket.customerPhone,
    hasAccount: ticket.customerId !== null,
    messages: ticket.messages.map(toMessage),
    resolvedAt: ticket.resolvedAt?.toISOString() ?? null,
    closedAt: ticket.closedAt?.toISOString() ?? null,
  };
}

/** Dates that go with a status change. */
function statusDates(status: SupportTicketStatus): Prisma.SupportTicketUpdateInput {
  const now = new Date();
  if (status === "RESOLVED") return { status, resolvedAt: now, closedAt: null };
  if (status === "CLOSED") return { status, closedAt: now };
  return { status, resolvedAt: null, closedAt: null };
}

export const supportTicketsService = {
  async list(
    actor: SupportActor,
    query: TicketListQuery,
  ): Promise<{ items: SupportTicketSummary[]; total: number; page: number; pageSize: number; counts: TicketStatusCounts }> {
    const base = filtersWhere(actor, query);
    const where = { AND: [...base, statusWhere(query.status)] };
    const [rows, total, grouped] = await Promise.all([
      prisma.supportTicket.findMany({
        where,
        select: summarySelect,
        orderBy: { lastMessageAt: "desc" },
        skip: (query.page - 1) * query.pageSize,
        take: query.pageSize,
      }),
      prisma.supportTicket.count({ where }),
      prisma.supportTicket.groupBy({ by: ["status"], where: { AND: base }, _count: { _all: true } }),
    ]);
    const counts = Object.fromEntries(STATUSES.map((status) => [status, 0])) as TicketStatusCounts;
    for (const row of grouped) counts[row.status] = row._count._all;
    return { items: rows.map(toSummary), total, page: query.page, pageSize: query.pageSize, counts };
  },

  /** Number of tickets with customer activity nobody has opened yet (for the sidebar badge). */
  async unreadCount(actor: SupportActor): Promise<number> {
    return prisma.supportTicket.count({
      where: { AND: [visibleTickets(actor), { staffUnread: true, status: { notIn: ["CLOSED"] } }] },
    });
  },

  /** Opening a ticket marks it read for the company. */
  async get(actor: SupportActor, id: string): Promise<SupportTicketDetail> {
    const ticket = await findVisible(actor, id);
    if (ticket.staffUnread) {
      await prisma.supportTicket.update({ where: { id }, data: { staffUnread: false } });
      ticket.staffUnread = false;
    }
    return toDetail(ticket);
  },

  /**
   * A reply is emailed to the customer and, unless another status is chosen, the ticket waits on them.
   * An internal note is only for the company and changes nothing else.
   */
  async reply(
    actor: SupportActor,
    id: string,
    input: { body: string; internal: boolean; status?: SupportTicketStatus },
    files: UploadedFile[],
  ): Promise<SupportTicketDetail> {
    assertAllowedFiles(files);
    const ticket = await findVisible(actor, id);
    const stored = await storeTicketFiles(ticket.websiteId, ticket.id, files);
    const nextStatus = input.internal ? input.status : (input.status ?? "WAITING_ON_CUSTOMER");
    try {
      await prisma.$transaction(async (tx) => {
        await tx.supportTicketMessage.create({
          data: {
            ticketId: id,
            author: "STAFF",
            authorUserId: actor.userId,
            authorName: actor.fullName,
            body: input.body.trim(),
            internal: input.internal,
            attachments: { create: stored.map((file) => ({ ...file, ticketId: id })) },
          },
        });
        await tx.supportTicket.update({
          where: { id },
          data: {
            ...(input.internal ? {} : { lastMessageAt: new Date(), customerUnread: true }),
            ...(nextStatus && nextStatus !== ticket.status ? statusDates(nextStatus) : {}),
          },
        });
      });
    } catch (error) {
      await removeStoredFiles(stored.map((file) => file.storageKey));
      throw error;
    }
    if (!input.internal) emailCustomer(nextStatus === "RESOLVED" ? "resolved" : "reply", mailInfo(ticket), input.body.trim());
    return this.get(actor, id);
  },

  /** Each change is kept as a note in the conversation (company only). */
  async update(actor: SupportActor, id: string, input: TicketUpdateInput): Promise<SupportTicketDetail> {
    const ticket = await findVisible(actor, id);
    const data: Prisma.SupportTicketUpdateInput = {};
    const notes: string[] = [];

    if (input.status && input.status !== ticket.status) {
      Object.assign(data, statusDates(input.status));
      notes.push(`Status changed to ${STATUS_LABEL[input.status]}`);
    }
    if (input.priority && input.priority !== ticket.priority) {
      data.priority = input.priority;
      notes.push(`Priority changed to ${PRIORITY_LABEL[input.priority]}`);
    }
    if (input.categoryId !== undefined && input.categoryId !== (ticket.category?.id ?? null)) {
      if (input.categoryId) {
        const category = await prisma.supportCategory.findFirst({ where: { id: input.categoryId, websiteId: ticket.websiteId }, select: { name: true } });
        if (!category) throw new AppError(400, "That category isn't on this ticket's website.", "INVALID_CATEGORY");
        data.category = { connect: { id: input.categoryId } };
        notes.push(`Category changed to ${category.name}`);
      } else {
        data.category = { disconnect: true };
        notes.push("Category removed");
      }
    }
    let newAssignee: { id: string; fullName: string } | null | undefined;
    if (input.assigneeId !== undefined && input.assigneeId !== ticket.assigneeId) {
      if (actor.assignedOnly) throw new AppError(403, "Only the owner or staff who see all tickets can reassign tickets.", "CANNOT_ASSIGN");
      if (input.assigneeId) {
        const person = (await assignablePeople(actor.clientId)).find((p) => p.id === input.assigneeId);
        if (!person) throw new AppError(400, "That person can't be given tickets.", "INVALID_ASSIGNEE");
        newAssignee = person;
        data.assignee = { connect: { id: person.id } };
        notes.push(`Assigned to ${person.fullName}`);
      } else {
        newAssignee = null;
        data.assignee = { disconnect: true };
        notes.push("Unassigned");
      }
    }
    if (notes.length === 0) return this.get(actor, id);

    await prisma.$transaction([
      prisma.supportTicket.update({ where: { id }, data }),
      ...notes.map((body) =>
        prisma.supportTicketMessage.create({
          data: { ticketId: id, author: "SYSTEM", authorUserId: actor.userId, authorName: actor.fullName, body, internal: true },
        }),
      ),
    ]);

    const info = { ...mailInfo(ticket), assigneeId: newAssignee === undefined ? ticket.assigneeId : (newAssignee?.id ?? null) };
    if (newAssignee) notifyCompany("assigned", info, { exceptUserId: actor.userId });
    if (input.status === "RESOLVED" && ticket.status !== "RESOLVED") emailCustomer("resolved", info);
    // An assigned-only staff member who hands a ticket on can no longer see it.
    if (actor.assignedOnly && info.assigneeId !== actor.userId) throw TICKET_NOT_FOUND();
    return this.get(actor, id);
  },

  async sendFile(actor: SupportActor, ticketId: string, attachmentId: string, res: Response): Promise<void> {
    await findVisible(actor, ticketId);
    const file = await prisma.supportTicketAttachment.findFirst({ where: { id: attachmentId, ticketId } });
    if (!file) throw new AppError(404, "File not found", "NOT_FOUND");
    await sendTicketFile(res, file);
  },
};
