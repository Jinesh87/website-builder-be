import type { NewsletterCampaignStatus, NewsletterSender, NewsletterSubscriberStatus } from "../../generated/prisma/client.js";

export type SubscriberView = {
  id: string;
  email: string;
  status: NewsletterSubscriberStatus;
  source: string | null;
  pagePath: string | null;
  subscribedAt: string;
  unsubscribedAt: string | null;
  createdAt: string;
};

export type SubscriberCounts = { subscribed: number; unsubscribed: number };

export type SubscriberListQuery = {
  status?: NewsletterSubscriberStatus;
  search?: string;
  page: number;
  pageSize: number;
};

export type SubscriberListResult = {
  items: SubscriberView[];
  total: number;
  page: number;
  pageSize: number;
  counts: SubscriberCounts;
};

export type NewsletterDesign = "newsletter" | "personal" | "promotion" | "announcement" | "event" | "custom";

/** What the owner writes. Blank optional fields are left out of the email. */
export type CampaignContent = {
  /** A NewsletterDesign; missing or unknown = the plain "newsletter" design. */
  design?: string | null;
  subject: string;
  heading?: string | null;
  body: string;
  imageUrl?: string | null;
  buttonLabel?: string | null;
  buttonUrl?: string | null;
  /** Promotion design. */
  couponCode?: string | null;
  /** Event design: date, time and place. */
  eventDetails?: string | null;
  /** Custom HTML design: the owner's own email HTML. */
  customHtml?: string | null;
};

export type CampaignView = Required<CampaignContent> & {
  id: string;
  status: NewsletterCampaignStatus;
  /** When a SCHEDULED newsletter starts sending (ISO). */
  scheduledAt: string | null;
  /** Subscribers who unsubscribed after this was sent and before the next one (null until it's sent). */
  unsubscribedAfter: number | null;
  sender: NewsletterSender | null;
  recipientCount: number;
  sentCount: number;
  failedCount: number;
  lastError: string | null;
  startedAt: string | null;
  finishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

/** A newsletter saved to start new ones from. */
export type TemplateView = Required<CampaignContent> & { id: string; name: string; createdAt: string };

/** Monthly sending allowance of one website through the platform's email account. */
export type NewsletterQuota = {
  /** The client's own Resend/Brevo account is switched on: sends are free and unlimited. */
  ownAccount: boolean;
  /** Null = unlimited. 0 = the website's plan includes no platform sending. */
  monthlyLimit: number | null;
  /** Platform emails reserved by newsletters started this month. */
  usedThisMonth: number;
  /** Null = unlimited. */
  remaining: number | null;
  /** Name of the hosting package that sets the limit, if any. */
  planName: string | null;
  /** When the monthly count starts again (ISO). */
  resetsAt: string;
};

export type NewsletterOverview = {
  quota: NewsletterQuota;
  counts: SubscriberCounts;
};
