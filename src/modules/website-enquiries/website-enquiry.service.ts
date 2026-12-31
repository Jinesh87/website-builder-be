import { AppError } from "../../common/errors/AppError.js";
import { ContactInquiryActivityKind, ContactInquiryStatus, InquiryEmailStatus } from "../../common/constants/contact.js";
import { logger } from "../../config/logger.js";
import { removeEnquiryFiles } from "./enquiry-attachments.js";
import { prisma } from "../../config/prisma.js";
import { Prisma } from "../../generated/prisma/client.js";
import { inquiryEmailFailure } from "../contact/enquiry-email.js";
import { formatEnquiryReferenceId } from "../contact/enquiry.service.js";
import type { LeadOrigin, LeadSource } from "../../generated/prisma/enums.js";
import { stageForStatus } from "../crm/utils/lead-stage.js";
import { emailOwner, emailReply, enquirySiteSelect, type EnquirySite } from "./website-enquiry-mail.js";
import type {
  EnquiryActivityView,
  EnquiryCounts,
  EnquiryListQuery,
  EnquiryReplyInput,
  UpdateEnquiryInput,
  WebsiteEnquiryDetail,
  WebsiteEnquiryField,
  WebsiteEnquiryInput,
  WebsiteEnquiryListResult,
  WebsiteEnquiryView,
} from "./website-enquiry.types.js";

const NOT_FOUND = () => new AppError(404, "Enquiry not found", "ENQUIRY_NOT_FOUND");
const DEFAULT_SUBJECT = "Website enquiry";
const NUMBER_RETRIES = 5;

const activityInclude = { actor: { select: { fullName: true } } } as const satisfies Prisma.WebsiteEnquiryActivityInclude;

type EnquiryRow = Prisma.WebsiteEnquiryGetPayload<Record<string, never>>;
type ActivityRow = Prisma.WebsiteEnquiryActivityGetPayload<{ include: typeof activityInclude }>;
type EmailOutcome = { emailStatus: InquiryEmailStatus; emailError: string | null };

function storedFields(value: Prisma.JsonValue): WebsiteEnquiryField[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    const field = item as { label?: unknown; value?: unknown } | null;
    return field && typeof field.label === "string" && typeof field.value === "string" ? [{ label: field.label, value: field.value }] : [];
  });
}

function toView(row: EnquiryRow): WebsiteEnquiryView {
  return {
    id: row.id,
    enquiryNumber: row.enquiryNumber,
    referenceId: formatEnquiryReferenceId(row.enquiryNumber),
    name: row.name,
    email: row.email,
    phone: row.phone,
    subject: row.subject,
    message: row.message,
    fields: storedFields(row.fields),
    status: row.status,
    read: row.readAt !== null,
    emailStatus: row.emailStatus,
    emailError: row.emailError,
    createdAt: row.createdAt.toISOString(),
  };
}

function toActivityView(row: ActivityRow): EnquiryActivityView {
  return { id: row.id, kind: row.kind, body: row.body, actorName: row.actor?.fullName ?? null, createdAt: row.createdAt.toISOString() };
}

function clip(value: string | undefined, max: number): string | null {
  const text = value?.replace(/[\r\n]+/g, " ").trim();
  return text ? text.slice(0, max) : null;
}

/** A "Subject" answer of a customized form, when it has one. */
function subjectOf(fields: readonly WebsiteEnquiryField[]): string {
  const answer = fields.find((field) => /subject|topic|regarding|enquiry type|inquiry type/i.test(field.label))?.value;
  return clip(answer, 200) ?? DEFAULT_SUBJECT;
}

function searchWhere(search: string): Prisma.WebsiteEnquiryWhereInput {
  const number = search.match(/^ENQ-?(\d+)$/i) ?? search.match(/^(\d+)$/);
  const parsed = number ? Number.parseInt(number[1], 10) : NaN;
  return {
    OR: [
      ...(Number.isSafeInteger(parsed) && parsed > 0 && parsed <= 2_147_483_647 ? [{ enquiryNumber: parsed }] : []),
      { name: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
      { phone: { contains: search, mode: "insensitive" } },
      { subject: { contains: search, mode: "insensitive" } },
      { message: { contains: search, mode: "insensitive" } },
    ],
  };
}

function isNumberClash(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
}

export class WebsiteEnquiryService {
  /**
   * Saves a visitor's message, then emails the website's inbox. The enquiry is kept even if the email fails,
   * so the owner still sees it in the dashboard.
   */
  async record(
    websiteId: string,
    input: WebsiteEnquiryInput,
    options: { spamReason?: string; origin?: LeadOrigin; source?: LeadSource } = {},
  ): Promise<{ enquiry: WebsiteEnquiryView; emailed: boolean }> {
    const site = await prisma.website.findUniqueOrThrow({ where: { id: websiteId }, select: enquirySiteSelect });
    const row = await this.createNumbered(site, input, options.spamReason, options.origin, options.source);
    logger.info({ websiteId, enquiryId: row.id, enquiryNumber: row.enquiryNumber, spam: Boolean(options.spamReason) }, "Website enquiry received");
    // Likely spam waits in the Spam tab; the owner isn't emailed about it.
    if (options.spamReason) return { enquiry: toView(row), emailed: false };
    const outcome = await this.notifyOwner(site, row, null);
    return { enquiry: toView({ ...row, ...outcome }), emailed: outcome.emailStatus === InquiryEmailStatus.SENT };
  }

  async list(websiteId: string, query: EnquiryListQuery): Promise<WebsiteEnquiryListResult> {
    const search = query.search?.trim();
    const where: Prisma.WebsiteEnquiryWhereInput = {
      websiteId,
      status: query.status ?? { not: ContactInquiryStatus.SPAM },
      ...(search ? searchWhere(search) : {}),
    };
    const [total, rows, counts] = await Promise.all([
      prisma.websiteEnquiry.count({ where }),
      prisma.websiteEnquiry.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (query.page - 1) * query.pageSize,
        take: query.pageSize,
      }),
      this.counts(websiteId),
    ]);
    return { items: rows.map(toView), total, page: query.page, pageSize: query.pageSize, counts };
  }

  /** Enquiries still marked New on one website, for its picker. */
  async newCount(websiteId: string): Promise<number> {
    return prisma.websiteEnquiry.count({ where: { websiteId, status: ContactInquiryStatus.NEW } });
  }

  /** New enquiries across every website the user may manage, per website, for the sidebar badge. */
  async newCounts(websites: Prisma.WebsiteWhereInput): Promise<{ total: number; byWebsite: Record<string, number> }> {
    const grouped = await prisma.websiteEnquiry.groupBy({
      by: ["websiteId"],
      where: { status: ContactInquiryStatus.NEW, website: websites },
      _count: { _all: true },
    });
    const byWebsite = Object.fromEntries(grouped.map((group) => [group.websiteId, group._count._all]));
    return { total: grouped.reduce((sum, group) => sum + group._count._all, 0), byWebsite };
  }

  async detail(websiteId: string, id: string): Promise<WebsiteEnquiryDetail> {
    const row = await prisma.websiteEnquiry.findFirst({
      where: { id, websiteId },
      include: { activity: { include: activityInclude, orderBy: { createdAt: "desc" } } },
    });
    if (!row) throw NOT_FOUND();
    const { activity, ...enquiry } = row;
    return { enquiry: toView(enquiry), activity: activity.map(toActivityView) };
  }

  /** Changing the status also marks the enquiry read, unless the caller explicitly marks it unread. */
  async update(websiteId: string, id: string, input: UpdateEnquiryInput, actorId: string): Promise<WebsiteEnquiryView> {
    const existing = await this.findOrThrow(websiteId, id);
    const statusChanged = input.status !== undefined && input.status !== existing.status;
    const read = input.read ?? (statusChanged ? true : undefined);

    const data: Prisma.WebsiteEnquiryUpdateInput = {};
    if (read !== undefined) data.readAt = read ? (existing.readAt ?? new Date()) : null;
    if (statusChanged) {
      data.status = input.status;
      // The CRM stage follows (see crm/utils/lead-stage.ts).
      const stage = stageForStatus(existing.stage, input.status!);
      if (stage !== existing.stage) Object.assign(data, { stage, stageChangedAt: new Date() });
      data.activity = { create: { kind: ContactInquiryActivityKind.STATUS_CHANGED, body: input.status, actorId } };
    }
    if (Object.keys(data).length === 0) return toView(existing);
    return toView(await prisma.websiteEnquiry.update({ where: { id }, data }));
  }

  async addNote(websiteId: string, id: string, body: string, actorId: string): Promise<EnquiryActivityView> {
    await this.findOrThrow(websiteId, id);
    const note = await prisma.websiteEnquiryActivity.create({
      data: { enquiryId: id, kind: ContactInquiryActivityKind.NOTE, body: body.trim(), actorId },
      include: activityInclude,
    });
    return toActivityView(note);
  }

  /** Emails the visitor. A New enquiry moves to In progress; nothing is recorded unless the email went out. */
  async reply(websiteId: string, id: string, input: EnquiryReplyInput, actorId: string): Promise<WebsiteEnquiryView> {
    const existing = await this.findOrThrow(websiteId, id);
    if (!existing.email) {
      throw new AppError(400, "This enquiry has no email address to reply to. Call or message them instead.", "ENQUIRY_NO_EMAIL");
    }
    const site = await prisma.website.findUniqueOrThrow({ where: { id: websiteId }, select: enquirySiteSelect });
    const message = input.message.trim();
    await emailReply(site, {
      to: existing.email,
      subject: input.subject.trim(),
      message,
      customerName: existing.name,
      originalMessage: existing.message,
      submittedAt: existing.createdAt,
    });
    logger.info({ websiteId, enquiryId: id, actorId }, "Website enquiry reply sent");

    const startHandling = existing.status === ContactInquiryStatus.NEW;
    const row = await prisma.websiteEnquiry.update({
      where: { id },
      data: {
        readAt: existing.readAt ?? new Date(),
        ...(startHandling ? { status: ContactInquiryStatus.IN_PROGRESS, stage: stageForStatus(existing.stage, ContactInquiryStatus.IN_PROGRESS), stageChangedAt: new Date() } : {}),
        activity: {
          create: [
            { kind: ContactInquiryActivityKind.REPLY_SENT, body: message, actorId },
            ...(startHandling ? [{ kind: ContactInquiryActivityKind.STATUS_CHANGED, body: ContactInquiryStatus.IN_PROGRESS, actorId }] : []),
          ],
        },
      },
    });
    return toView(row);
  }

  async resendEmail(websiteId: string, id: string, actorId: string): Promise<WebsiteEnquiryView> {
    const existing = await this.findOrThrow(websiteId, id);
    if (existing.emailStatus === InquiryEmailStatus.SENT) {
      throw new AppError(409, "The email for this enquiry was already sent.", "ENQUIRY_EMAIL_ALREADY_SENT");
    }
    const site = await prisma.website.findUniqueOrThrow({ where: { id: websiteId }, select: enquirySiteSelect });
    const outcome = await this.notifyOwner(site, existing, actorId);
    return toView({ ...existing, ...outcome });
  }

  async remove(websiteId: string, id: string): Promise<void> {
    // Stored files first: the rows go with the enquiry (cascade).
    if (await prisma.websiteEnquiry.count({ where: { id, websiteId } })) await removeEnquiryFiles([id]);
    const { count } = await prisma.websiteEnquiry.deleteMany({ where: { id, websiteId } });
    if (count === 0) throw NOT_FOUND();
  }

  /** Numbers count up per website; two enquiries arriving together retry on the unique (websiteId, number). */
  private async createNumbered(site: EnquirySite, input: WebsiteEnquiryInput, spamReason?: string, origin?: LeadOrigin, source?: LeadSource): Promise<EnquiryRow> {
    const data = {
      websiteId: site.id,
      clientId: site.clientId,
      name: clip(input.senderName, 120) ?? "Website visitor",
      email: clip(input.senderEmail?.toLowerCase(), 255),
      phone: clip(input.senderPhone, 50),
      subject: clip(input.subject, 200) ?? subjectOf(input.fields),
      message: input.message.trim().slice(0, 10_000),
      fields: input.fields,
      ...(origin ? { origin } : {}),
      ...(source ? { source } : {}),
      ...(spamReason
        ? {
            status: ContactInquiryStatus.SPAM,
            stage: "SPAM" as const,
            emailStatus: InquiryEmailStatus.SKIPPED,
            emailError: "Not emailed: marked as spam automatically",
            activity: { create: { kind: ContactInquiryActivityKind.NOTE, body: `Marked as spam automatically: ${spamReason}.` } },
          }
        : {}),
    };
    for (let attempt = 1; ; attempt += 1) {
      const { _max } = await prisma.websiteEnquiry.aggregate({ where: { websiteId: site.id }, _max: { enquiryNumber: true } });
      try {
        return await prisma.websiteEnquiry.create({ data: { ...data, enquiryNumber: (_max.enquiryNumber ?? 0) + 1 } });
      } catch (error) {
        if (!isNumberClash(error) || attempt >= NUMBER_RETRIES) throw error;
      }
    }
  }

  private async counts(websiteId: string): Promise<EnquiryCounts> {
    const grouped = await prisma.websiteEnquiry.groupBy({ by: ["status"], where: { websiteId }, _count: { _all: true } });
    const counts: EnquiryCounts = { ALL: 0, NEW: 0, IN_PROGRESS: 0, RESOLVED: 0, SPAM: 0 };
    for (const group of grouped) {
      counts[group.status] = group._count._all;
      if (group.status !== ContactInquiryStatus.SPAM) counts.ALL += group._count._all;
    }
    return counts;
  }

  private async findOrThrow(websiteId: string, id: string): Promise<EnquiryRow> {
    const row = await prisma.websiteEnquiry.findFirst({ where: { id, websiteId } });
    if (!row) throw NOT_FOUND();
    return row;
  }

  private async notifyOwner(site: EnquirySite, row: EnquiryRow, actorId: string | null): Promise<EmailOutcome> {
    let outcome: EmailOutcome;
    try {
      await emailOwner(site, {
        senderName: row.name,
        senderEmail: row.email ?? undefined,
        senderPhone: row.phone ?? undefined,
        message: row.message,
        fields: storedFields(row.fields),
      });
      outcome = { emailStatus: InquiryEmailStatus.SENT, emailError: null };
    } catch (error) {
      outcome = inquiryEmailFailure(error);
      logger.warn({ err: error, websiteId: site.id, enquiryId: row.id, emailStatus: outcome.emailStatus }, "Website enquiry email not sent");
    }
    try {
      await prisma.websiteEnquiry.update({
        where: { id: row.id },
        data: {
          ...outcome,
          activity: {
            create: {
              kind: outcome.emailStatus === InquiryEmailStatus.SENT ? ContactInquiryActivityKind.EMAIL_SENT : ContactInquiryActivityKind.EMAIL_NOT_SENT,
              body: outcome.emailError,
              actorId,
            },
          },
        },
      });
    } catch (error) {
      logger.error({ err: error, enquiryId: row.id }, "Could not record website enquiry email result");
    }
    return outcome;
  }
}

export const websiteEnquiryService = new WebsiteEnquiryService();
