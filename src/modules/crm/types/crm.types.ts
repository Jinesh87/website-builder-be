import type { ContactInquiryActivityKind, LeadOrigin, LeadPriority, LeadSource, LeadStage } from "../../../generated/prisma/enums.js";

export type { LeadOrigin, LeadPriority, LeadSource, LeadStage };

/** Admin = the business owner; MANAGER and STAFF come from the staff member's CRM access (Team page). */
export type CrmRole = "ADMIN" | "MANAGER" | "STAFF";

export type CrmActor = { userId: string; clientId: string; fullName: string; role: CrmRole };

export type LeadPerson = { id: string; fullName: string };

export type LeadView = {
  id: string;
  websiteId: string;
  websiteName: string;
  referenceId: string;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  subject: string;
  message: string;
  fields: { label: string; value: string }[];
  stage: LeadStage;
  source: LeadSource;
  origin: LeadOrigin;
  priority: LeadPriority;
  tags: string[];
  owner: LeadPerson | null;
  createdBy: LeadPerson | null;
  lostReason: string | null;
  read: boolean;
  createdAt: string;
  updatedAt: string;
  stageChangedAt: string | null;
};

export type LeadActivityView = {
  id: string;
  kind: ContactInquiryActivityKind;
  body: string | null;
  meta: Record<string, unknown> | null;
  actorName: string | null;
  createdAt: string;
};

export type LeadFile = { id: string; label: string; fileName: string; mimeType: string; sizeBytes: number };

export type LeadDetail = { lead: LeadView; activity: LeadActivityView[]; files: LeadFile[] };

export type LeadSort = "newest" | "oldest" | "updated" | "priority" | "name";

export type LeadListQuery = {
  search?: string;
  /** ALL = every stage but Spam. */
  stage?: LeadStage | "ALL" | "OPEN";
  source?: LeadSource;
  origin?: LeadOrigin;
  priority?: LeadPriority;
  tag?: string;
  /** A person's id, "me" or "none" (not assigned). */
  owner?: string;
  websiteId?: string;
  from?: string;
  to?: string;
  sort?: LeadSort;
  page: number;
  pageSize: number;
};

export type LeadListResult = {
  items: LeadView[];
  total: number;
  page: number;
  pageSize: number;
  /** Per stage, for the leads this person may see with the other filters applied. */
  counts: Record<LeadStage | "ALL", number>;
};

/** What the Leads page needs once: who can own leads, the websites, tags in use, and what this person may do. */
export type CrmMeta = {
  role: CrmRole;
  me: LeadPerson;
  people: (LeadPerson & { role: CrmRole })[];
  websites: { id: string; name: string }[];
  tags: string[];
};

export type LeadInput = {
  websiteId: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
  subject?: string | null;
  message?: string | null;
  source: LeadSource;
  priority?: LeadPriority;
  tags?: string[];
  ownerId?: string | null;
};

export type LeadUpdate = {
  name?: string;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
  subject?: string;
  source?: LeadSource;
  priority?: LeadPriority;
  tags?: string[];
  stage?: LeadStage;
  lostReason?: string | null;
  read?: boolean;
};

export const LOGGED_KINDS = ["NOTE", "CALL", "MEETING", "EMAIL_LOGGED", "WHATSAPP_LOGGED"] as const;
export type LoggedKind = (typeof LOGGED_KINDS)[number];
export type ActivityInput = { kind: LoggedKind; body: string };
