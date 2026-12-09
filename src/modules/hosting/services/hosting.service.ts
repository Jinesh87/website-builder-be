import { UserRole } from "../../../common/constants/roles.js";
import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import {
  BillingCycle,
  DomainStatus,
  HostingPayer,
  HostingPaymentMethod,
  HostingPriceScope,
  HostingStatus,
  PaymentOrderStatus,
  Prisma,
  WalletTransactionSource,
  WalletTransactionType,
  WebsiteOfflineReason,
  WebsiteStatus,
  type HostingAutopay,
  type HostingConfig,
  type HostingPackage,
  type HostingPayment,
  type HostingSubscription,
} from "../../../generated/prisma/client.js";
import { SCHEDULED_AUTOPAY, STOPPABLE_AUTOPAY } from "../../wallet/services/autopay.js";
import { paymentSettingsService } from "../../wallet/services/payment-settings.service.js";
import { applyLedgerEntry, CONNECTS_PER_RUPEE, connectsForPaise, formatConnects } from "../../wallet/services/wallet.service.js";
import { liveSiteEngineService } from "../../websites/services/live-site-engine.service.js";
import type {
  CollectInput,
  HostingAutopayView,
  HostingPackageView,
  HostingPaymentView,
  HostingSubscriptionView,
  PlanChoice,
  PublicHostingPricingView,
  UpdatePlanInput,
  WebsiteHostingView,
} from "../types/hosting.types.js";
import { notifyHostingInBackground } from "./hosting-notifier.js";
import {
  addDays,
  CYCLE_LABELS,
  formatBillingDate,
  formatPeriod,
  customDefaultPrice,
  isHostingLive,
  lockedCustomPrices,
  nextPeriod,
  priceFor,
  renewalOpensAt,
  type CustomPricing,
} from "./hosting-period.js";

const CONFIG_ID = "default";
const RECENT_PAYMENTS = 20;

export type HostingRules = Pick<
  HostingConfig,
  "enabled" | "allowConnectsPayment" | "reminderDaysBefore" | "reminderDaysAfter" | "graceDays"
> & {
  /** Earliest renewal reminder: when renew banners start. 0 when no reminder is set. */
  reminderDays: number;
};

const DEFAULT_CONFIG = { enabled: false, allowConnectsPayment: true, reminderDaysBefore: [3], reminderDaysAfter: [], graceDays: 3 };

type Db = Prisma.TransactionClient | typeof prisma;

export type SubscriptionWithPackage = HostingSubscription & { package: HostingPackage | null };

export const paymentInclude = {
  client: { select: { id: true, businessName: true } },
  recordedBy: { select: { id: true, fullName: true } },
} as const satisfies Prisma.HostingPaymentInclude;

type PaymentRow = Prisma.HostingPaymentGetPayload<{ include: typeof paymentInclude }>;

export const METHOD_LABELS: Record<HostingPaymentMethod, string> = {
  WALLET: "Connects",
  CASH: "Cash",
  UPI: "UPI",
  BANK_TRANSFER: "Bank transfer",
  RAZORPAY: "Online (Razorpay)",
};

const OFFLINE_METHODS: ReadonlySet<HostingPaymentMethod> = new Set([
  HostingPaymentMethod.CASH,
  HostingPaymentMethod.UPI,
  HostingPaymentMethod.BANK_TRANSFER,
]);

const WEBSITE_NOT_FOUND = () => new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
const HOSTING_CHANGED = () =>
  new AppError(409, "Hosting for this website was just updated. Reload and try again.", "HOSTING_CHANGED");
const PACKAGE_NOT_AVAILABLE = (message = "This hosting package isn't available.") =>
  new AppError(400, message, "PACKAGE_NOT_AVAILABLE");

function isUniqueViolation(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
}

function iso(date: Date | null): string | null {
  return date?.toISOString() ?? null;
}

function readCustomFeatures(value: unknown): string[] | null {
  if (value == null) return null;
  if (!Array.isArray(value)) return null;
  return value.filter((item): item is string => typeof item === "string");
}

function featuresJson(value: string[] | null): Prisma.InputJsonValue | typeof Prisma.DbNull {
  return value === null ? Prisma.DbNull : value;
}

export function toSubscriptionView(row: SubscriptionWithPackage): HostingSubscriptionView {
  return {
    id: row.id,
    packageId: row.packageId,
    packageName: row.package?.name ?? null,
    isCustomPackage: row.package?.isCustom ?? false,
    cycle: row.cycle,
    status: row.status,
    autoRenew: row.autoRenew,
    isComplimentary: row.isComplimentary,
    graceDaysOverride: row.graceDaysOverride,
    customQuarterlyPaise: row.customQuarterlyPaise,
    customYearlyPaise: row.customYearlyPaise,
    customFeatures: readCustomFeatures(row.customFeatures),
    currentPeriodStart: iso(row.currentPeriodStart),
    currentPeriodEnd: iso(row.currentPeriodEnd),
    graceEndsAt: iso(row.graceEndsAt),
    suspendedAt: iso(row.suspendedAt),
  };
}

/** Website override when set; otherwise the platform HostingConfig value. */
export function effectiveGraceDays(
  subscription: Pick<HostingSubscription, "graceDaysOverride"> | null | undefined,
  rules: Pick<HostingRules, "graceDays">,
): number {
  return subscription?.graceDaysOverride ?? rules.graceDays;
}

export function toAutopayView(row: HostingAutopay | null | undefined): HostingAutopayView | null {
  if (!row || !STOPPABLE_AUTOPAY.has(row.status)) return null;
  return {
    status: row.status,
    packageName: row.packageName,
    cycle: row.cycle,
    amountPaise: row.amountPaise,
    startAt: iso(row.startAt),
    nextChargeAt: iso(row.nextChargeAt),
  };
}

export function toPaymentView(row: PaymentRow): HostingPaymentView {
  return {
    id: row.id,
    websiteId: row.websiteId,
    websiteName: row.websiteName,
    client: row.client,
    packageName: row.packageName,
    cycle: row.cycle,
    amountPaise: row.amountPaise,
    connects: row.connects,
    periodStart: row.periodStart.toISOString(),
    periodEnd: row.periodEnd.toISOString(),
    paidBy: row.paidBy,
    method: row.method,
    collectedPaise: row.collectedPaise,
    reference: row.reference,
    note: row.note,
    recordedBy: row.recordedBy,
    createdAt: row.createdAt.toISOString(),
  };
}

type PackageWebsiteContext = CustomPricing & { customFeatures?: string[] | null };

/** A package as a client or visitor sees it, priced for one website (null = list prices only). */
export function toPackageView(pkg: HostingPackage, website: PackageWebsiteContext | null): HostingPackageView {
  const override = pkg.isCustom ? (website?.customFeatures ?? null) : null;
  return {
    id: pkg.id,
    slug: pkg.slug,
    name: pkg.name,
    description: pkg.description,
    features: override ?? pkg.features,
    defaultFeatures: pkg.isCustom ? pkg.features : null,
    featured: pkg.featured,
    websiteBackupDays: pkg.websiteBackupDays,
    mediaStorageMb: pkg.mediaStorageMb,
    newsletterEmailsPerMonth: pkg.newsletterEmailsPerMonth,
    isCustom: pkg.isCustom,
    prices: {
      QUARTERLY: priceFor(BillingCycle.QUARTERLY, pkg, website),
      YEARLY: priceFor(BillingCycle.YEARLY, pkg, website),
    },
    defaultPrices: {
      QUARTERLY: customDefaultPrice(BillingCycle.QUARTERLY, pkg),
      YEARLY: customDefaultPrice(BillingCycle.YEARLY, pkg),
    },
  };
}

export async function loadHostingRules(db: Db = prisma): Promise<HostingRules> {
  const config = (await db.hostingConfig.findUnique({ where: { id: CONFIG_ID } })) ?? DEFAULT_CONFIG;
  return {
    enabled: config.enabled,
    allowConnectsPayment: config.allowConnectsPayment,
    reminderDaysBefore: config.reminderDaysBefore,
    reminderDaysAfter: config.reminderDaysAfter,
    graceDays: config.graceDays,
    reminderDays: Math.max(0, ...config.reminderDaysBefore),
  };
}

/** Packages on sale, in display order. */
export function loadActivePackages(db: Db = prisma): Promise<HostingPackage[]> {
  return db.hostingPackage.findMany({ where: { active: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
}

/** What a plan's next period costs in paise; null when its package or cycle can't be paid as it stands. */
export function planPrice(subscription: SubscriptionWithPackage | null): number | null {
  if (!subscription?.package) return null;
  return priceFor(subscription.cycle, subscription.package, subscription);
}

/**
 * The price of `cycle` on `pkg` for a website. A hidden package can still be renewed by the plans already on it.
 * Throws PACKAGE_NOT_AVAILABLE when it can't be bought.
 */
export function availablePrice(
  pkg: HostingPackage | null,
  cycle: BillingCycle,
  subscription: SubscriptionWithPackage | null,
): number {
  if (!pkg || (!pkg.active && pkg.id !== subscription?.packageId)) throw PACKAGE_NOT_AVAILABLE();
  const price = priceFor(cycle, pkg, subscription);
  if (price === null) {
    throw PACKAGE_NOT_AVAILABLE(
      pkg.isCustom
        ? `${pkg.name} has no ${CYCLE_LABELS[cycle].toLowerCase()} price for this website yet. Contact us to set it up.`
        : `${pkg.name} isn't available with ${CYCLE_LABELS[cycle].toLowerCase()} billing yet.`,
    );
  }
  return price;
}

/** Throws RENEWAL_NOT_OPEN while an active plan is too far from its end to pay the next period. */
export function assertRenewalOpen(subscription: HostingSubscription | null, now: Date): void {
  const opensAt = renewalOpensAt(subscription, now);
  if (opensAt) {
    throw new AppError(
      409,
      `Hosting is paid until ${formatBillingDate(subscription!.currentPeriodEnd!)}. You can renew from ${formatBillingDate(opensAt)}.`,
      "RENEWAL_NOT_OPEN",
    );
  }
}

type AutopayState = Pick<HostingSubscription, "status" | "currentPeriodEnd"> & { autopay: Pick<HostingAutopay, "status"> | null };

/** A plan on scheduled autopay renews by itself; paying it another way as well would charge the client twice. */
export function assertNotOnAutopay(subscription: AutopayState | null): void {
  if (subscription?.status !== HostingStatus.ACTIVE || !subscription.autopay || !SCHEDULED_AUTOPAY.has(subscription.autopay.status)) {
    return;
  }
  throw new AppError(
    409,
    `Autopay renews this plan on ${formatBillingDate(subscription.currentPeriodEnd!)}. Turn autopay off to pay another way.`,
    "AUTOPAY_ACTIVE",
  );
}

type PriceLevel = { quarterly: number | null; yearly: number | null };

/** Logs a price change in paise; does nothing when the prices didn't change. */
export async function recordPriceChange(
  db: Db,
  change: {
    scope: HostingPriceScope;
    clientId?: string | null;
    websiteId?: string | null;
    label: string;
    before: PriceLevel;
    after: PriceLevel;
    actorId: string;
  },
): Promise<void> {
  const { before, after } = change;
  if (before.quarterly === after.quarterly && before.yearly === after.yearly) return;
  await db.hostingPriceChange.create({
    data: {
      scope: change.scope,
      clientId: change.clientId ?? null,
      websiteId: change.websiteId ?? null,
      label: change.label.slice(0, 160),
      oldQuarterlyPrice: before.quarterly,
      newQuarterlyPrice: after.quarterly,
      oldYearlyPrice: before.yearly,
      newYearlyPrice: after.yearly,
      changedById: change.actorId,
    },
  });
}

/** A Razorpay order that has been paid; its package, cycle and price were fixed when it was created. */
export type PaidOrder = {
  id: string;
  razorpayPaymentId: string;
  amountPaise: number;
  packageId: string | null;
  packageName: string;
  cycle: BillingCycle;
  couponId?: string | null;
  listAmountPaise?: number | null;
  discountPaise?: number | null;
};

type SettleCoupon = {
  couponId: string;
  listAmountPaise: number;
  discountPaise: number;
  finalAmountPaise: number;
};

type SettleRequest = {
  websiteId: string;
  /** Package and cycle to pay; auto-renewal leaves it out to keep the plan's own. */
  plan?: PlanChoice;
  payer: HostingPayer;
  method: HostingPaymentMethod;
  actorId: string | null;
  /** Razorpay only. The money is already taken, so the renewal window doesn't apply. */
  order?: PaidOrder;
  /** Connects / non-order checkout: discounted total already quoted for this client. */
  coupon?: SettleCoupon;
  reference?: string | null;
  note?: string | null;
  now?: Date;
};

type Charge = { pkg: HostingPackage | null; packageName: string; cycle: BillingCycle; price: number };

export class HostingService {
  /**
   * Records the next paid period of a website's hosting in one transaction: the connects debit (wallet payments),
   * the new period and the payment record. A period is paid at most once: concurrent payers hit the claim or the
   * unique (subscription, periodStart), and a Razorpay order is applied once.
   * Returns null when the order had already been applied.
   */
  async settle(request: SettleRequest): Promise<HostingPayment | null> {
    const now = request.now ?? new Date();
    const { order } = request;

    let payment: HostingPayment | null;
    try {
      payment = await prisma.$transaction(async (tx) => {
        const website = await tx.website.findUnique({
          where: { id: request.websiteId },
          select: { id: true, name: true, clientId: true, hosting: { include: { package: true } } },
        });
        if (!website) throw WEBSITE_NOT_FOUND();
        const subscription = website.hosting;

        if (order) {
          const claimed = await tx.hostingOrder.updateMany({
            where: { id: order.id, status: { not: PaymentOrderStatus.PAID } },
            data: { status: PaymentOrderStatus.PAID, razorpayPaymentId: order.razorpayPaymentId, paidAt: now, failureReason: null },
          });
          if (claimed.count === 0) return null;
        } else {
          assertRenewalOpen(subscription, now);
        }

        let charge: Charge = order
          ? {
              pkg: order.packageId ? await tx.hostingPackage.findUnique({ where: { id: order.packageId } }) : null,
              packageName: order.packageName,
              cycle: order.cycle,
              price: order.amountPaise,
            }
          : await this.chargeFor(tx, subscription, request.plan);
        if (!order && request.coupon) {
          if (request.coupon.listAmountPaise !== charge.price) {
            throw new AppError(409, "The plan price changed. Refresh and try again.", "HOSTING_CHANGED");
          }
          charge = { ...charge, price: request.coupon.finalAmountPaise };
        }
        const period = nextPeriod(subscription, charge.cycle, now);

        let connects: number | null = null;
        let walletTransactionId: string | null = null;
        if (request.method === HostingPaymentMethod.WALLET) {
          connects = connectsForPaise(charge.price);
          if (connects > 0) {
            if (!(await loadHostingRules(tx)).allowConnectsPayment) {
              throw new AppError(400, "Hosting can't be paid with connects. Please pay online.", "CONNECTS_PAYMENT_DISABLED");
            }
            const wallet = await tx.wallet.findUnique({ where: { clientId: website.clientId }, select: { balance: true } });
            const balance = Number(wallet?.balance ?? 0);
            if (balance < connects) {
              throw new AppError(
                402,
                `Hosting costs ${formatConnects(connects)}, but the balance is ${formatConnects(balance)}. Add connects or pay online.`,
                "INSUFFICIENT_BALANCE",
                { required: connects, balance },
              );
            }
            const entry = await applyLedgerEntry(tx, website.clientId, {
              type: WalletTransactionType.DEBIT,
              source: WalletTransactionSource.HOSTING,
              amount: connects,
              description: `Hosting · ${website.name} · ${charge.packageName} ${CYCLE_LABELS[charge.cycle]} · ${formatPeriod(period.start, period.end)}`,
              userId: request.actorId,
            });
            walletTransactionId = entry.id;
          }
        }

        const periodData = {
          packageId: charge.pkg?.id ?? null,
          cycle: charge.cycle,
          status: HostingStatus.ACTIVE,
          isComplimentary: false,
          currentPeriodStart: period.start,
          currentPeriodEnd: period.end,
          graceEndsAt: null,
          suspendedAt: null,
          ...(charge.pkg?.isCustom ? lockedCustomPrices(charge.pkg, subscription, charge) : {}),
        };
        let subscriptionId: string;
        if (subscription) {
          const claimed = await tx.hostingSubscription.updateMany({
            where: { id: subscription.id, status: subscription.status, currentPeriodEnd: subscription.currentPeriodEnd },
            data: periodData,
          });
          if (claimed.count === 0) throw HOSTING_CHANGED();
          subscriptionId = subscription.id;
        } else {
          const created = await tx.hostingSubscription.create({
            data: { websiteId: website.id, clientId: website.clientId, createdById: request.actorId, ...periodData },
          });
          subscriptionId = created.id;
        }

        const paymentRow = await tx.hostingPayment.create({
          data: {
            subscriptionId,
            clientId: website.clientId,
            websiteId: website.id,
            websiteName: website.name.slice(0, 120),
            packageName: charge.packageName.slice(0, 60),
            cycle: charge.cycle,
            amountPaise: charge.price,
            connects,
            periodStart: period.start,
            periodEnd: period.end,
            paidBy: request.payer,
            method: request.method,
            collectedPaise: OFFLINE_METHODS.has(request.method) ? charge.price : null,
            reference: request.reference?.trim() || null,
            note: request.note?.trim() || null,
            walletTransactionId,
            hostingOrderId: order?.id ?? null,
            recordedById: request.actorId,
          },
        });

        const couponRedeem =
          request.coupon ??
          (order?.couponId && order.listAmountPaise != null && order.discountPaise != null
            ? {
                couponId: order.couponId,
                listAmountPaise: order.listAmountPaise,
                discountPaise: order.discountPaise,
                finalAmountPaise: order.amountPaise,
              }
            : null);
        if (couponRedeem) {
          const { hostingCouponService } = await import("./hosting-coupon.service.js");
          await hostingCouponService.redeemInTransaction(tx, {
            couponId: couponRedeem.couponId,
            clientId: website.clientId,
            userId: request.actorId,
            websiteId: website.id,
            hostingOrderId: order?.id ?? null,
            hostingPaymentId: paymentRow.id,
            listAmountPaise: couponRedeem.listAmountPaise,
            discountPaise: couponRedeem.discountPaise,
            finalAmountPaise: couponRedeem.finalAmountPaise,
            now,
          });
        }

        return paymentRow;
      });
    } catch (error) {
      if (isUniqueViolation(error)) {
        const target = error instanceof Prisma.PrismaClientKnownRequestError ? String(error.meta?.target ?? "") : "";
        if (target.includes("couponId_clientId") || target.includes("couponId")) {
          throw new AppError(400, "Your account has already used this coupon.", "COUPON_ALREADY_USED");
        }
        throw HOSTING_CHANGED();
      }
      throw error;
    }
    if (!payment) return null;

    const restored = await this.restoreIfSuspended(request.websiteId);
    logger.info(
      { websiteId: request.websiteId, paymentId: payment.id, paidBy: payment.paidBy, method: payment.method, restored },
      "Hosting period paid",
    );
    notifyHostingInBackground({ clientId: payment.clientId, websiteId: request.websiteId, websiteName: payment.websiteName }, {
      kind: "PAID",
      periodStart: payment.periodStart,
      periodEnd: payment.periodEnd,
      packageName: payment.packageName,
      amountPaise: payment.amountPaise,
      connects: payment.connects,
      method: payment.method,
      paidBy: payment.paidBy,
      restored,
    });
    return payment;
  }

  private async chargeFor(tx: Db, subscription: SubscriptionWithPackage | null, plan?: PlanChoice): Promise<Charge> {
    const packageId = plan?.packageId ?? subscription?.packageId;
    const cycle = plan?.cycle ?? subscription?.cycle;
    if (!packageId || !cycle) throw new AppError(400, "Choose a hosting package first.", "PLAN_REQUIRED");
    const pkg = await tx.hostingPackage.findUnique({ where: { id: packageId } });
    const price = availablePrice(pkg, cycle, subscription);
    return { pkg, packageName: pkg!.name, cycle, price };
  }

  /**
   * After hosting is paid again: restore any legacy BILLING-unpublished site, and purge caches so
   * custom domains start serving (free subdomain was never unpublished).
   */
  async restoreIfSuspended(websiteId: string): Promise<boolean> {
    const website = await prisma.website.findUnique({
      where: { id: websiteId },
      select: {
        subdomain: true,
        status: true,
        offlineReason: true,
        liveVersionId: true,
        domains: { where: { status: DomainStatus.ACTIVE }, select: { hostname: true } },
      },
    });
    if (!website) return false;

    let restoredPublish = false;
    if (
      website.status === WebsiteStatus.UNPUBLISHED &&
      website.offlineReason === WebsiteOfflineReason.BILLING &&
      website.liveVersionId
    ) {
      const { count } = await prisma.website.updateMany({
        where: { id: websiteId, status: WebsiteStatus.UNPUBLISHED, offlineReason: WebsiteOfflineReason.BILLING },
        data: { status: WebsiteStatus.PUBLISHED, offlineReason: null },
      });
      restoredPublish = count > 0;
    }

    const hostnames = website.domains.map((domain) => domain.hostname);
    await this.purge(website.subdomain, hostnames);
    if (restoredPublish || hostnames.length > 0) {
      logger.info({ websiteId, restoredPublish, customDomains: hostnames.length }, "Hosting restored; custom domains reconnected");
    }
    return restoredPublish || hostnames.length > 0;
  }

  /**
   * Unpaid hosting: keep the free subdomain published; only disconnect custom domains.
   * Serve-time checks already block custom hosts without ACTIVE/GRACE; this clears their caches.
   */
  async takeOffline(websiteId: string): Promise<boolean> {
    const website = await prisma.website.findUnique({
      where: { id: websiteId },
      select: { subdomain: true, domains: { where: { status: DomainStatus.ACTIVE }, select: { hostname: true } } },
    });
    if (!website) return false;
    const hostnames = website.domains.map((domain) => domain.hostname);
    // Purge subdomain too so a cached 301 → custom domain does not keep sending visitors there.
    await this.purge(website.subdomain, hostnames);
    logger.info({ websiteId, customDomains: hostnames.length }, "Custom domains disconnected for unpaid hosting");
    return true;
  }

  async publicPricing(): Promise<PublicHostingPricingView> {
    const [rules, packages] = await Promise.all([loadHostingRules(), loadActivePackages()]);
    return {
      packages: packages.map((pkg) => toPackageView(pkg, null)),
      allowConnectsPayment: rules.allowConnectsPayment,
      reminderDays: rules.reminderDays,
      graceDays: rules.graceDays,
    };
  }

  /**
   * Connecting a custom domain needs a paid (or grace) plan while hosting billing is on.
   * Publishing to the free subdomain does not require this.
   */
  async assertCanConnectDomain(websiteId: string): Promise<void> {
    const rules = await loadHostingRules();
    if (!rules.enabled) return;
    const subscription = await prisma.hostingSubscription.findUnique({ where: { websiteId }, select: { status: true } });
    if (!isHostingLive(subscription?.status)) {
      throw new AppError(
        402,
        "Choose a hosting plan and pay for it before connecting a custom domain.",
        "HOSTING_REQUIRED",
      );
    }
  }

  async getForWebsite(websiteId: string, actor: AuthUser): Promise<WebsiteHostingView> {
    const website = await prisma.website.findFirst({
      where: { id: websiteId, ...this.scopeFor(actor) },
      select: {
        id: true,
        name: true,
        subdomain: true,
        status: true,
        offlineReason: true,
        clientId: true,
        hosting: { include: { package: true, autopay: true } },
        client: { select: { businessName: true, wallet: { select: { balance: true } } } },
      },
    });
    if (!website) throw WEBSITE_NOT_FOUND();

    const [rules, packages, payments, razorpay] = await Promise.all([
      loadHostingRules(),
      loadActivePackages(),
      prisma.hostingPayment.findMany({
        where: { websiteId },
        orderBy: { createdAt: "desc" },
        take: RECENT_PAYMENTS,
        include: paymentInclude,
      }),
      paymentSettingsService.isConfigured(),
    ]);
    const now = new Date();
    const subscription = website.hosting;
    const current = subscription?.package;
    const choices = current && !packages.some((pkg) => pkg.id === current.id) ? [...packages, current] : packages;
    const periodFor = (cycle: BillingCycle) => {
      const period = nextPeriod(subscription, cycle, now);
      return { start: period.start.toISOString(), end: period.end.toISOString() };
    };

    return {
      enabled: rules.enabled,
      reminderDays: rules.reminderDays,
      graceDays: rules.graceDays,
      website: {
        id: website.id,
        name: website.name,
        subdomain: website.subdomain,
        status: website.status,
        offlineReason: website.offlineReason,
        clientId: website.clientId,
        clientName: website.client.businessName,
      },
      subscription: subscription && toSubscriptionView(subscription),
      autopay: toAutopayView(subscription?.autopay),
      packages: choices.map((pkg) =>
        toPackageView(
          pkg,
          subscription
            ? {
                customQuarterlyPaise: subscription.customQuarterlyPaise,
                customYearlyPaise: subscription.customYearlyPaise,
                customFeatures: readCustomFeatures(subscription.customFeatures),
              }
            : null,
        ),
      ),
      nextPeriods: { QUARTERLY: periodFor(BillingCycle.QUARTERLY), YEARLY: periodFor(BillingCycle.YEARLY) },
      renewalOpensAt: iso(renewalOpensAt(subscription, now)),
      payment: {
        razorpay,
        connects: rules.allowConnectsPayment,
        connectsPerRupee: CONNECTS_PER_RUPEE,
        balance: Number(website.client.wallet?.balance ?? 0),
      },
      payments: payments.map(toPaymentView),
    };
  }

  /** The client pays the next period from their own connects (when the platform allows it). */
  async payWithConnects(websiteId: string, plan: PlanChoice, actor: AuthUser): Promise<WebsiteHostingView> {
    await this.assertAccess(websiteId, actor);
    const website = await prisma.website.findFirst({
      where: { id: websiteId, ...this.scopeFor(actor) },
      select: {
        clientId: true,
        hosting: { include: { package: true, autopay: { select: { status: true } } } },
      },
    });
    if (!website) throw WEBSITE_NOT_FOUND();
    assertNotOnAutopay(website.hosting);

    let coupon: SettleCoupon | undefined;
    if (plan.couponCode?.trim()) {
      if (!actor.clientId || actor.clientId !== website.clientId) {
        throw new AppError(403, "Only the website owner can apply a coupon.", "FORBIDDEN");
      }
      const pkg = await prisma.hostingPackage.findUnique({ where: { id: plan.packageId } });
      const listAmountPaise = availablePrice(pkg, plan.cycle, website.hosting);
      const { hostingCouponService } = await import("./hosting-coupon.service.js");
      const applied = await hostingCouponService.quote(listAmountPaise, plan.couponCode, website.clientId);
      if (applied) {
        coupon = {
          couponId: applied.couponId,
          listAmountPaise: applied.listAmountPaise,
          discountPaise: applied.discountPaise,
          finalAmountPaise: applied.finalAmountPaise,
        };
      }
    }

    await this.settle({
      websiteId,
      plan,
      payer: HostingPayer.CLIENT,
      method: HostingPaymentMethod.WALLET,
      actorId: actor.id,
      coupon,
    });
    return this.getForWebsite(websiteId, actor);
  }

  /** Super Admin records a payment: money collected offline (cash, UPI, bank), or a charge to the client's connects. */
  async adminCollect(websiteId: string, input: CollectInput, actor: AuthUser): Promise<WebsiteHostingView> {
    await this.assertAccess(websiteId, actor);
    await this.settle({
      websiteId,
      plan: { packageId: input.packageId, cycle: input.cycle },
      payer: HostingPayer.ADMIN,
      method: input.method,
      actorId: actor.id,
      reference: input.reference,
      note: input.note,
    });
    return this.getForWebsite(websiteId, actor);
  }

  /**
   * Super Admin: activates complimentary hosting for one website for N days and attaches the plan
   * it should renew on after that. Restores a billing-offline site when a live version exists.
   */
  async grantFreePeriod(
    websiteId: string,
    input: PlanChoice & { freeDays: number },
    actor: AuthUser,
  ): Promise<WebsiteHostingView> {
    if (actor.role !== UserRole.SUPER_ADMIN) {
      throw new AppError(403, "Only a Super Admin can grant a free hosting period.", "FORBIDDEN");
    }
    await this.assertAccess(websiteId, actor);

    const website = await prisma.website.findUnique({
      where: { id: websiteId },
      select: { id: true, clientId: true, hosting: { include: { package: true } } },
    });
    if (!website) throw WEBSITE_NOT_FOUND();

    const pkg = await prisma.hostingPackage.findUnique({ where: { id: input.packageId } });
    // Must be renewable once the free days end.
    availablePrice(pkg, input.cycle, website.hosting);

    const now = new Date();
    const periodData = {
      packageId: pkg!.id,
      cycle: input.cycle,
      status: HostingStatus.ACTIVE,
      isComplimentary: true,
      currentPeriodStart: now,
      currentPeriodEnd: addDays(now, input.freeDays),
      graceEndsAt: null,
      suspendedAt: null,
    };

    if (website.hosting) {
      await prisma.hostingSubscription.update({ where: { id: website.hosting.id }, data: periodData });
    } else {
      await prisma.hostingSubscription.create({
        data: {
          websiteId: website.id,
          clientId: website.clientId,
          createdById: actor.id,
          ...periodData,
        },
      });
    }

    const restored = await this.restoreIfSuspended(websiteId);
    logger.info(
      {
        websiteId,
        freeDays: input.freeDays,
        packageId: input.packageId,
        cycle: input.cycle,
        actorId: actor.id,
        restored,
      },
      "Hosting free period granted",
    );
    return this.getForWebsite(websiteId, actor);
  }

  /**
   * Super Admin undoes a recorded payment: deletes the payment row, restores the prior period (or awaiting payment),
   * refunds connects when the period was paid from the wallet, and takes the site offline if hosting is no longer live.
   * Only the latest period can be un-recorded, and online Razorpay payments are left alone.
   */
  async unrecordPayment(websiteId: string, paymentId: string, actor: AuthUser): Promise<WebsiteHostingView> {
    if (actor.role !== UserRole.SUPER_ADMIN) {
      throw new AppError(403, "Only a Super Admin can un-record a hosting payment.", "FORBIDDEN");
    }
    await this.assertAccess(websiteId, actor);

    const payment = await prisma.hostingPayment.findFirst({
      where: { id: paymentId, websiteId },
      select: {
        id: true,
        clientId: true,
        subscriptionId: true,
        websiteName: true,
        packageName: true,
        cycle: true,
        amountPaise: true,
        connects: true,
        periodStart: true,
        periodEnd: true,
        method: true,
        paidBy: true,
        walletTransactionId: true,
        hostingOrderId: true,
      },
    });
    if (!payment) throw new AppError(404, "That hosting payment was not found.", "PAYMENT_NOT_FOUND");
    if (payment.method === HostingPaymentMethod.RAZORPAY || payment.hostingOrderId) {
      throw new AppError(
        400,
        "Online Razorpay payments can't be un-recorded here. Reverse the charge in Razorpay if needed.",
        "PAYMENT_NOT_UNRECORDABLE",
      );
    }

    const latest = await prisma.hostingPayment.findFirst({
      where: { websiteId },
      orderBy: [{ periodStart: "desc" }, { createdAt: "desc" }],
      select: { id: true },
    });
    if (!latest || latest.id !== payment.id) {
      throw new AppError(
        409,
        "Only the latest hosting payment can be un-recorded. Undo newer periods first.",
        "NOT_LATEST_PAYMENT",
      );
    }

    const previous = await prisma.hostingPayment.findFirst({
      where: { websiteId, id: { not: payment.id } },
      orderBy: [{ periodStart: "desc" }, { createdAt: "desc" }],
      select: { periodStart: true, periodEnd: true },
    });
    const [rules, subscriptionGrace] = await Promise.all([
      loadHostingRules(),
      payment.subscriptionId
        ? prisma.hostingSubscription.findUnique({
            where: { id: payment.subscriptionId },
            select: { graceDaysOverride: true },
          })
        : Promise.resolve(null),
    ]);
    const now = new Date();
    const graceDays = effectiveGraceDays(subscriptionGrace, rules);

    let nextStatus: HostingStatus = HostingStatus.AWAITING_PAYMENT;
    let currentPeriodStart: Date | null = null;
    let currentPeriodEnd: Date | null = null;
    let graceEndsAt: Date | null = null;
    let suspendedAt: Date | null = null;
    if (previous) {
      currentPeriodStart = previous.periodStart;
      currentPeriodEnd = previous.periodEnd;
      if (previous.periodEnd.getTime() > now.getTime()) {
        nextStatus = HostingStatus.ACTIVE;
      } else {
        const graceEnd = addDays(previous.periodEnd, graceDays);
        if (graceEnd.getTime() > now.getTime()) {
          nextStatus = HostingStatus.GRACE;
          graceEndsAt = graceEnd;
        } else {
          nextStatus = HostingStatus.SUSPENDED;
          suspendedAt = now;
        }
      }
    }

    await prisma.$transaction(async (tx) => {
      if (payment.walletTransactionId && (payment.connects ?? 0) > 0) {
        await applyLedgerEntry(tx, payment.clientId, {
          type: WalletTransactionType.CREDIT,
          source: WalletTransactionSource.HOSTING,
          amount: payment.connects!,
          description: `Hosting refund · ${payment.websiteName} · ${payment.packageName ?? "Plan"} ${CYCLE_LABELS[payment.cycle]} · ${formatPeriod(payment.periodStart, payment.periodEnd)}`,
          userId: actor.id,
        });
      }

      await tx.hostingPayment.delete({ where: { id: payment.id } });

      if (payment.subscriptionId) {
        const claimed = await tx.hostingSubscription.updateMany({
          where: { id: payment.subscriptionId, websiteId },
          data: {
            status: nextStatus,
            isComplimentary: false,
            currentPeriodStart,
            currentPeriodEnd,
            graceEndsAt,
            suspendedAt,
          },
        });
        if (claimed.count === 0) throw HOSTING_CHANGED();
      }
    });

    if (!isHostingLive(nextStatus)) {
      await this.takeOffline(websiteId);
    }

    logger.info(
      { websiteId, paymentId: payment.id, nextStatus, paidBy: payment.paidBy, method: payment.method, actorId: actor.id },
      "Hosting payment un-recorded",
    );
    return this.getForWebsite(websiteId, actor);
  }

  /**
   * Sets up or changes a website's plan without charging. Package, cycle and prices apply from the next payment;
   * only a Super Admin can set this website's custom price (null = back to the custom package's default).
   */
  async updatePlan(websiteId: string, input: UpdatePlanInput, actor: AuthUser): Promise<WebsiteHostingView> {
    const website = await prisma.website.findFirst({
      where: { id: websiteId, ...this.scopeFor(actor) },
      select: {
        id: true,
        name: true,
        clientId: true,
        hosting: {
          include: {
            package: true,
            autopay: { select: { status: true } },
          },
        },
      },
    });
    if (!website) throw WEBSITE_NOT_FOUND();

    const isAdmin = actor.role === UserRole.SUPER_ADMIN;
    const changesPrice = input.customQuarterlyPaise !== undefined || input.customYearlyPaise !== undefined;
    const changesGrace = input.graceDaysOverride !== undefined;
    const changesFeatures = input.customFeatures !== undefined;
    if ((changesPrice || changesGrace || changesFeatures) && !isAdmin) {
      throw new AppError(403, "Only an admin can change hosting prices, features, or grace period.", "FORBIDDEN");
    }
    const autopay = website.hosting?.autopay;
    if (input.autoRenew && autopay && STOPPABLE_AUTOPAY.has(autopay.status)) {
      throw new AppError(409, "Autopay already renews this plan. Turn it off first to renew from connects.", "AUTOPAY_ACTIVE");
    }

    const current = website.hosting;
    const normalizedFeatures =
      input.customFeatures === undefined
        ? undefined
        : input.customFeatures === null
          ? null
          : input.customFeatures.map((feature) => feature.trim()).filter(Boolean).slice(0, 20);

    // Admin can set grace or custom features alone without re-choosing a package.
    if (
      (changesGrace || changesFeatures) &&
      input.packageId === undefined &&
      input.cycle === undefined &&
      input.autoRenew === undefined &&
      !changesPrice
    ) {
      if (!current) {
        throw new AppError(400, "Set up a hosting plan for this website before changing grace or features.", "PLAN_REQUIRED");
      }
      if (changesGrace) {
        const rules = await loadHostingRules();
        const graceDays = effectiveGraceDays({ graceDaysOverride: input.graceDaysOverride ?? null }, rules);
        const now = new Date();
        const gracePatch: {
          graceDaysOverride: number | null;
          customFeatures?: Prisma.InputJsonValue | typeof Prisma.DbNull;
          graceEndsAt?: Date | null;
          status?: HostingStatus;
          suspendedAt?: Date | null;
        } = {
          graceDaysOverride: input.graceDaysOverride ?? null,
          ...(changesFeatures ? { customFeatures: featuresJson(normalizedFeatures ?? null) } : {}),
        };

        if (current.status === HostingStatus.GRACE && current.currentPeriodEnd) {
          const graceEndsAt = addDays(current.currentPeriodEnd, graceDays);
          gracePatch.graceEndsAt = graceEndsAt;
          if (graceEndsAt.getTime() <= now.getTime()) {
            gracePatch.status = HostingStatus.SUSPENDED;
            gracePatch.suspendedAt = now;
          }
        }

        await prisma.hostingSubscription.update({ where: { id: current.id }, data: gracePatch });
        if (gracePatch.status === HostingStatus.SUSPENDED) {
          await this.takeOffline(websiteId);
        }
        logger.info(
          { websiteId, actorId: actor.id, graceDaysOverride: gracePatch.graceDaysOverride, graceDays },
          "Hosting grace override updated",
        );
        return this.getForWebsite(websiteId, actor);
      }

      await prisma.hostingSubscription.update({
        where: { id: current.id },
        data: { customFeatures: featuresJson(normalizedFeatures ?? null) },
      });
      logger.info({ websiteId, actorId: actor.id, customFeatures: normalizedFeatures }, "Hosting custom features updated");
      return this.getForWebsite(websiteId, actor);
    }

    const before = { quarterly: current?.customQuarterlyPaise ?? null, yearly: current?.customYearlyPaise ?? null };
    const after = {
      quarterly: input.customQuarterlyPaise !== undefined ? input.customQuarterlyPaise : before.quarterly,
      yearly: input.customYearlyPaise !== undefined ? input.customYearlyPaise : before.yearly,
    };

    let packageId = input.packageId ?? current?.packageId ?? null;
    if (!packageId && after.quarterly === null && after.yearly === null) {
      throw new AppError(400, "Choose a hosting package first.", "PLAN_REQUIRED");
    }
    const pkg = packageId
      ? await prisma.hostingPackage.findUnique({ where: { id: packageId } })
      : await prisma.hostingPackage.findFirst({ where: { isCustom: true } });
    if (!pkg || (!pkg.active && pkg.id !== current?.packageId)) throw PACKAGE_NOT_AVAILABLE();
    packageId = pkg.id;
    const priced = { customQuarterlyPaise: after.quarterly, customYearlyPaise: after.yearly };
    if (pkg.isCustom && priceFor(BillingCycle.QUARTERLY, pkg, priced) === null && priceFor(BillingCycle.YEARLY, pkg, priced) === null) {
      throw PACKAGE_NOT_AVAILABLE(
        isAdmin
          ? `Set this website's price, or a default ${pkg.name} price in Settings → Hosting, before choosing ${pkg.name}.`
          : `${pkg.name} has no price for this website yet. Contact us to set it up.`,
      );
    }

    const data = {
      packageId,
      ...(input.cycle ? { cycle: input.cycle } : {}),
      ...(input.autoRenew !== undefined ? { autoRenew: input.autoRenew } : {}),
      ...(changesPrice ? { customQuarterlyPaise: after.quarterly, customYearlyPaise: after.yearly } : {}),
      ...(changesGrace ? { graceDaysOverride: input.graceDaysOverride ?? null } : {}),
      ...(changesFeatures ? { customFeatures: featuresJson(normalizedFeatures ?? null) } : {}),
    };

    try {
      await prisma.$transaction(async (tx) => {
        if (current) {
          await tx.hostingSubscription.update({ where: { id: current.id }, data });
        } else {
          await tx.hostingSubscription.create({
            data: {
              websiteId: website.id,
              clientId: website.clientId,
              cycle: input.cycle ?? BillingCycle.YEARLY,
              createdById: actor.id,
              ...data,
            },
          });
        }
        if (changesPrice) {
          await recordPriceChange(tx, {
            scope: HostingPriceScope.WEBSITE,
            clientId: website.clientId,
            websiteId: website.id,
            label: website.name,
            before,
            after,
            actorId: actor.id,
          });
        }
      });
    } catch (error) {
      if (isUniqueViolation(error)) throw HOSTING_CHANGED();
      throw error;
    }
    logger.info({ websiteId, actorId: actor.id, changes: Object.keys(data) }, "Hosting plan updated");
    return this.getForWebsite(websiteId, actor);
  }

  scopeFor(actor: AuthUser): Prisma.WebsiteWhereInput {
    if (actor.role === UserRole.SUPER_ADMIN) return {};
    if (!actor.clientId) throw new AppError(403, "No client workspace for this account", "FORBIDDEN");
    return { clientId: actor.clientId };
  }

  private async assertAccess(websiteId: string, actor: AuthUser): Promise<void> {
    const found = await prisma.website.count({ where: { id: websiteId, ...this.scopeFor(actor) } });
    if (!found) throw WEBSITE_NOT_FOUND();
  }

  private async purge(subdomain: string, hostnames: string[]): Promise<void> {
    try {
      await liveSiteEngineService.purgeWebsiteCache(subdomain, hostnames);
    } catch (error) {
      logger.warn({ err: error, subdomain }, "Site cache purge failed");
    }
  }
}

export const hostingService = new HostingService();
