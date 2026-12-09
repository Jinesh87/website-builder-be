/** The website owner's view of their newsletter list: browse, remove, download. */
import { AppError } from "../../common/errors/AppError.js";
import { csvRow } from "../../common/utils/csv.js";
import { prisma } from "../../config/prisma.js";
import { NewsletterSubscriberStatus, type NewsletterSubscriber, type Prisma } from "../../generated/prisma/client.js";
import type { SubscriberCounts, SubscriberListQuery, SubscriberListResult, SubscriberView } from "./newsletter.types.js";

const EXPORT_LIMIT = 100_000;

function toView(row: NewsletterSubscriber): SubscriberView {
  return {
    id: row.id,
    email: row.email,
    status: row.status,
    source: row.source,
    pagePath: row.pagePath,
    subscribedAt: row.subscribedAt.toISOString(),
    unsubscribedAt: row.unsubscribedAt?.toISOString() ?? null,
    createdAt: row.createdAt.toISOString(),
  };
}

function listWhere(websiteId: string, query: Pick<SubscriberListQuery, "status" | "search">): Prisma.NewsletterSubscriberWhereInput {
  const search = query.search?.trim();
  return {
    websiteId,
    ...(query.status ? { status: query.status } : {}),
    ...(search ? { email: { contains: search, mode: "insensitive" } } : {}),
  };
}

export class NewsletterSubscribersService {
  async counts(websiteId: string): Promise<SubscriberCounts> {
    const grouped = await prisma.newsletterSubscriber.groupBy({ by: ["status"], where: { websiteId }, _count: { _all: true } });
    const count = (status: NewsletterSubscriberStatus) => grouped.find((group) => group.status === status)?._count._all ?? 0;
    return {
      subscribed: count(NewsletterSubscriberStatus.SUBSCRIBED),
      unsubscribed: count(NewsletterSubscriberStatus.UNSUBSCRIBED),
    };
  }

  async list(websiteId: string, query: SubscriberListQuery): Promise<SubscriberListResult> {
    const where = listWhere(websiteId, query);
    const [total, rows, counts] = await Promise.all([
      prisma.newsletterSubscriber.count({ where }),
      prisma.newsletterSubscriber.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (query.page - 1) * query.pageSize,
        take: query.pageSize,
      }),
      this.counts(websiteId),
    ]);
    return { items: rows.map(toView), total, page: query.page, pageSize: query.pageSize, counts };
  }

  async remove(websiteId: string, id: string): Promise<void> {
    const { count } = await prisma.newsletterSubscriber.deleteMany({ where: { id, websiteId } });
    if (count === 0) throw new AppError(404, "Subscriber not found", "SUBSCRIBER_NOT_FOUND");
  }

  /** Every subscriber matching the list's filters, for Excel or another mailing tool. */
  async csv(websiteId: string, query: Pick<SubscriberListQuery, "status" | "search">): Promise<string> {
    const rows = await prisma.newsletterSubscriber.findMany({
      where: listWhere(websiteId, query),
      orderBy: { createdAt: "desc" },
      take: EXPORT_LIMIT,
    });
    const lines = rows.map((row) =>
      csvRow([
        row.email,
        row.status.toLowerCase(),
        row.source,
        row.pagePath,
        row.createdAt.toISOString(),
        row.subscribedAt.toISOString(),
        row.unsubscribedAt?.toISOString() ?? null,
      ]),
    );
    return [csvRow(["Email", "Status", "Signed up from", "Page", "First signed up at", "Subscribed at", "Unsubscribed at"]), ...lines].join("\r\n");
  }
}

export const newsletterSubscribersService = new NewsletterSubscribersService();
