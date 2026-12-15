/**
 * Sends newsletters in the background, fairly: newsletters going out at the same time take turns,
 * a batch each, so a big list never holds up a small one. Newsletters sent through different accounts
 * (ours, or a client's own Resend/Brevo) go side by side, each at the pace its account allows.
 * A lease (`lockedUntil`) keeps two servers from sending the same newsletter.
 */
import { logger } from "../../config/logger.js";
import { prisma } from "../../config/prisma.js";
import { NewsletterCampaignStatus, type NewsletterCampaign } from "../../generated/prisma/client.js";
import { NewsletterSendJob, type TurnResult } from "./newsletter-send-job.js";
import { newsletterScheduleService } from "./newsletter-schedule.service.js";

const POLL_MS = 60 * 1000;
/** Renewed every minute while this server holds the newsletter; another server takes over once it runs out. */
const LEASE_MS = 2 * 60 * 1000;
/** Emails a newsletter sends before the next one in its lane gets a turn. */
const TURN = 25;
/** Newsletters one server sends at once; the rest wait for a free place. */
const MAX_HELD = 20;

class NewsletterSendWorker {
  private timer: NodeJS.Timeout | null = null;
  private stopped = true;
  private ticking = false;
  private claiming = false;
  private claimAgain = false;
  /** Lane → its newsletters waiting for their next turn. A lane runs while it has any. */
  private readonly lanes = new Map<string, NewsletterSendJob[]>();
  /** Newsletters this server holds the lease on. */
  private readonly held = new Set<string>();

  start(): void {
    if (this.timer) return;
    this.stopped = false;
    this.timer = setInterval(() => void this.tick(), POLL_MS);
    this.timer.unref();
    void this.tick();
  }

  stop(): void {
    this.stopped = true;
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  /** Look for newsletters waiting to send: called when one is started, and every minute. */
  kick(): void {
    if (this.stopped) return;
    if (this.claiming) {
      this.claimAgain = true;
      return;
    }
    this.claiming = true;
    void this.claimAll()
      .catch((error) => logger.error({ err: error }, "Couldn't pick up newsletters to send"))
      .finally(() => {
        this.claiming = false;
        if (this.claimAgain) {
          this.claimAgain = false;
          this.kick();
        }
      });
  }

  /** Every minute, even while sending: keep our leases, start scheduled newsletters that are due, pick them up. */
  private async tick(): Promise<void> {
    await this.renewLeases().catch((error) => logger.error({ err: error }, "Couldn't renew newsletter leases"));
    if (this.ticking || this.stopped) return;
    this.ticking = true;
    try {
      await newsletterScheduleService.startDue();
    } catch (error) {
      logger.error({ err: error }, "Couldn't start scheduled newsletters");
    } finally {
      this.ticking = false;
    }
    this.kick();
  }

  private async renewLeases(): Promise<void> {
    if (this.held.size === 0) return;
    await prisma.newsletterCampaign.updateMany({
      where: { id: { in: [...this.held] }, status: NewsletterCampaignStatus.SENDING },
      data: { lockedUntil: new Date(Date.now() + LEASE_MS) },
    });
  }

  private async claimAll(): Promise<void> {
    while (!this.stopped && this.held.size < MAX_HELD) {
      const campaign = await this.claimNext();
      if (!campaign) return;
      let job: NewsletterSendJob;
      try {
        job = await NewsletterSendJob.load(campaign);
      } catch (error) {
        // Its lease runs out and it's tried again later.
        logger.error({ err: error, campaignId: campaign.id }, "Couldn't load newsletter to send");
        continue;
      }
      this.held.add(job.id);
      const queue = this.lanes.get(job.lane);
      if (queue) {
        queue.push(job);
      } else {
        this.lanes.set(job.lane, [job]);
        void this.runLane(job.lane);
      }
    }
  }

  /** A sending newsletter no other server holds, leased to this one. Oldest first. */
  private async claimNext(): Promise<NewsletterCampaign | null> {
    const now = new Date();
    const free = { status: NewsletterCampaignStatus.SENDING, OR: [{ lockedUntil: null }, { lockedUntil: { lt: now } }] };
    const candidate = await prisma.newsletterCampaign.findFirst({ where: free, orderBy: { startedAt: "asc" } });
    if (!candidate) return null;
    const { count } = await prisma.newsletterCampaign.updateMany({
      where: { id: candidate.id, ...free },
      data: { lockedUntil: new Date(now.getTime() + LEASE_MS) },
    });
    return count === 1 ? candidate : this.claimNext();
  }

  /** Gives each newsletter in the lane a turn in order, round and round, until all have finished. */
  private async runLane(lane: string): Promise<void> {
    const queue = this.lanes.get(lane)!;
    for (let job = queue.shift(); job && !this.stopped; job = queue.shift()) {
      let result: TurnResult = "done";
      try {
        result = await job.turn(TURN, () => this.stopped);
      } catch (error) {
        // Let go of it: once its lease runs out it's picked up again and carries on from the saved place.
        logger.error({ err: error, campaignId: job.id }, "Newsletter sending stopped unexpectedly");
      }
      if (result === "more" && !this.stopped) queue.push(job);
      else this.held.delete(job.id);
    }
    this.lanes.delete(lane);
  }
}

export const newsletterSendWorker = new NewsletterSendWorker();
