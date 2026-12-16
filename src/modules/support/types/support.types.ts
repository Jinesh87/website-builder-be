import type { SupportMessageAuthor, SupportTicketPriority, SupportTicketStatus } from "../../../generated/prisma/enums.js";

export type { SupportMessageAuthor, SupportTicketPriority, SupportTicketStatus };

export type SupportAttachmentView = { id: string; fileName: string; mimeType: string; sizeBytes: number };

export type SupportMessageView = {
  id: string;
  author: SupportMessageAuthor;
  authorName: string;
  body: string;
  /** Internal note: never shown to the customer. */
  internal: boolean;
  attachments: SupportAttachmentView[];
  createdAt: string;
};

export type SupportTicketSummary = {
  id: string;
  /** e.g. "CT-1001". */
  reference: string;
  number: number;
  subject: string;
  status: SupportTicketStatus;
  priority: SupportTicketPriority;
  website: { id: string; name: string };
  category: { id: string; name: string } | null;
  customerName: string;
  customerEmail: string;
  assignee: { id: string; fullName: string } | null;
  unread: boolean;
  lastMessageAt: string;
  createdAt: string;
};

export type SupportTicketDetail = SupportTicketSummary & {
  customerPhone: string | null;
  /** Raised while signed in to the website (otherwise as a guest). */
  hasAccount: boolean;
  messages: SupportMessageView[];
  resolvedAt: string | null;
  closedAt: string | null;
};

export type TicketStatusCounts = Record<SupportTicketStatus, number>;

export type TicketListQuery = {
  status?: SupportTicketStatus | "ACTIVE";
  priority?: SupportTicketPriority;
  websiteId?: string;
  categoryId?: string;
  /** "me", "unassigned" or a login id. */
  assignee?: string;
  search?: string;
  page: number;
  pageSize: number;
};

export type TicketUpdateInput = {
  status?: SupportTicketStatus;
  priority?: SupportTicketPriority;
  categoryId?: string | null;
  assigneeId?: string | null;
};

/** A ticket attachment waiting in a temp file; it is deleted when the request ends. */
export type UploadedFile = { originalname: string; mimetype: string; size: number; path: string };

/** The person answering tickets in the dashboard. */
export type SupportActor = {
  userId: string;
  clientId: string;
  fullName: string;
  isOwner: boolean;
  /** Staff limited to tickets assigned to them. */
  assignedOnly: boolean;
};

export type DeskSettingsView = {
  websiteId: string;
  enabled: boolean;
  ticketPrefix: string;
  categories: { id: string; name: string }[];
};

export type SavedReplyView = { id: string; title: string; body: string };

/** What the visitor's ticket pages show (no internal notes, no staff details). */
export type CustomerTicketView = {
  reference: string;
  number: number;
  subject: string;
  status: SupportTicketStatus;
  priority: SupportTicketPriority;
  category: string | null;
  unread: boolean;
  lastMessageAt: string;
  createdAt: string;
  /** Latest message the visitor can see (internal notes never), shortened; only in the list. */
  latest?: { fromTeam: boolean; text: string } | null;
};

export type CustomerTicketDetail = CustomerTicketView & { messages: SupportMessageView[] };

export type NewTicketInput = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  categoryId?: string;
  priority?: SupportTicketPriority;
  message: string;
};

/** A visitor signed in to a website's Support portal (email code; no account row). */
export type SupportVisitor = { websiteId: string; email: string };
