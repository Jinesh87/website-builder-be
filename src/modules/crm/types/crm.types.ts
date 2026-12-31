import type { ContactInquiryActivityKind, LeadOrigin, LeadPriority, LeadSource, LeadStage } from "../../../generated/prisma/enums.js";

export type { LeadOrigin, LeadPriority, LeadSource, LeadStage };

/** Admin = the business owner; MANAGER and STAFF come from the staff member's CRM access (Team page). */
export type CrmRole = "ADMIN" | "MANAGER" | "STAFF";

/** `teamIds`: the sales teams this person is in; staff see those teams' leads too. */
export type CrmActor = { userId: string; clientId: string; fullName: string; role: CrmRole; teamIds: string[] };

export type CrmTeamView = { id: string; name: string; memberIds: string[] };
export type CrmTeamInput = { name: string; memberIds: string[] };

export type LeadPerson = { id: string; fullName: string };

/** A planned next step on a lead. */
export type FollowUpView = {
  id: string;
  leadId: string;
  dueAt: string;
  note: string;
  assignee: LeadPerson | null;
  createdBy: LeadPerson | null;
  doneAt: string | null;
  outcome: string | null;
  overdue: boolean;
};

/** A follow-up with the lead it belongs to, for the calendar and the "My follow-ups" list. */
export type FollowUpWithLead = FollowUpView & {
  lead: { id: string; referenceId: string; name: string; company: string | null; stage: LeadStage; phone: string | null };
};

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
  team: { id: string; name: string } | null;
  createdBy: LeadPerson | null;
  lostReason: string | null;
  read: boolean;
  createdAt: string;
  updatedAt: string;
  stageChangedAt: string | null;
  /** The soonest open follow-up, if one is planned. */
  nextFollowUp: FollowUpView | null;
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

export type LeadDetail = { lead: LeadView; activity: LeadActivityView[]; files: LeadFile[]; followUps: FollowUpView[] };

export type LeadSort = "newest" | "oldest" | "updated" | "priority" | "name";

export type LeadListQuery = {
  search?: string;
  /** ALL = every stage but Spam. */
  stage?: LeadStage | "ALL" | "OPEN";
  source?: LeadSource;
  origin?: LeadOrigin;
  priority?: LeadPriority;
  tag?: string;
  /** OVERDUE: an open follow-up is past due. TODAY: one is due today. NONE: an open lead with nothing planned. */
  followUp?: "OVERDUE" | "TODAY" | "NONE";
  /** A person's id, "me" or "none" (not assigned). */
  owner?: string;
  /** A team's id, or "none". */
  team?: string;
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
  /** Open follow-ups on the leads this person may see: past due, and due at any time today (overlapping). */
  followUps: { overdue: number; today: number };
};

/** Kanban board: the first leads of each stage, with each stage's full count. */
export type LeadBoard = { columns: { stage: LeadStage; total: number; items: LeadView[] }[] };

export type FollowUpInput = { dueAt: string; note: string; assigneeId?: string | null };
export type FollowUpUpdate = { dueAt?: string; note?: string; assigneeId?: string | null; done?: boolean; outcome?: string | null };
export type FollowUpRangeQuery = { from: string; to: string; assignee?: string };

/** What the Leads page needs once: who can own leads, the websites, tags in use, and what this person may do. */
export type CrmMeta = {
  role: CrmRole;
  me: LeadPerson;
  people: (LeadPerson & { role: CrmRole })[];
  websites: { id: string; name: string }[];
  tags: string[];
  teams: CrmTeamView[];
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
  teamId?: string | null;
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
