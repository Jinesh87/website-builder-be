import http from "node:http";
import app from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { prisma } from "./config/prisma.js";
import { connectRedis, redis } from "./config/redis.js";
import { seedDesignLibrary } from "./seeder/seed-design-library.js";
import { seedSuperAdmin } from "./seeder/seed-super-admin.js";
import { refreshTempleLivePages } from "./seeder/refresh-temple-live-pages.js";
import { upgradeTempleCopies } from "./seeder/upgrade-temple-copies.js";
import { upgradeTempleWebsites } from "./seeder/upgrade-temple-websites.js";
import { upgradeTempleFestivalSevas } from "./seeder/upgrade-temple-festival-sevas.js";
import { upgradeInstituteSites } from "./modules/institute/institute-upgrade.js";
import { ensureAiUsageTable } from "./modules/admin-ai-usage/services/ai-usage.service.js";
import { domainChecker } from "./modules/domains/services/domain-checker.js";
import { generationWorker } from "./modules/websites/services/website-generation.service.js";
import { ensureTemplateStudio } from "./modules/websites/services/template-studio.js";
import { exchangeRateService } from "./modules/wallet/services/exchange-rate.service.js";
import { hostingBillingWorker } from "./modules/hosting/services/hosting-billing.worker.js";
import { websiteBackupWorker } from "./modules/websites/services/website-backup.worker.js";
import { shopRazorpayTokenWorker } from "./modules/shop/services/shop-razorpay-token.worker.js";
import { appointmentReminderWorker } from "./modules/appointments/appointment-reminder.worker.js";
import { poojaReminderWorker } from "./modules/pooja-subscriptions/pooja-reminder.worker.js";
import { chatCleanupWorker } from "./modules/chatbot/services/chat-cleanup.worker.js";
import { sweepUploadTemp } from "./common/middleware/receive-file.js";
import { newsletterSendWorker } from "./modules/newsletter/newsletter-send.worker.js";
import { stockAlertWorker } from "./modules/shop-requests/services/stock-alert.worker.js";
import { loyaltyExpiryWorker } from "./modules/shop-loyalty/services/loyalty-expiry.worker.js";
import { giftCardWorker } from "./modules/shop-gift-cards/services/gift-card.worker.js";
import { projectReminderWorker } from "./modules/projects/project-reminder.worker.js";
import { followUpReminderWorker } from "./modules/crm/crm-follow-up-reminder.worker.js";
import { roomBookingWorker } from "./modules/room-booking/services/room-booking.worker.js";
import { freeConnectsWorker } from "./modules/free-connects/services/free-connects.worker.js";

async function bootstrap() {
  await prisma.$connect();
  logger.info("Database connected");
  await ensureAiUsageTable();
  await connectRedis();
  await seedSuperAdmin();
  await seedDesignLibrary();
  await ensureTemplateStudio();
  await upgradeTempleCopies();
  await upgradeTempleWebsites();
  await upgradeTempleFestivalSevas();
  await refreshTempleLivePages();
  await upgradeInstituteSites();

  const server = http.createServer(app);
  server.listen(env.PORT, "0.0.0.0", () => {
    logger.info({ port: env.PORT }, "API listening");
  });
  generationWorker.start();
  domainChecker.start();
  exchangeRateService.start();
  hostingBillingWorker.start();
  websiteBackupWorker.start();
  shopRazorpayTokenWorker.start();
  appointmentReminderWorker.start();
  poojaReminderWorker.start();
  chatCleanupWorker.start();
  newsletterSendWorker.start();
  stockAlertWorker.start();
  loyaltyExpiryWorker.start();
  giftCardWorker.start();
  projectReminderWorker.start();
  followUpReminderWorker.start();
  roomBookingWorker.start();
  freeConnectsWorker.start();
  // Temp upload files a crash left behind.
  void sweepUploadTemp();
  if (env.NODE_ENV === "production" && env.SITE_SERVER_IPS.length === 0 && !env.SITE_CNAME_TARGET) {
    logger.warn("SITE_SERVER_IPS is not set: custom domains are verified by TXT record only and customers get no A record to add");
  }

  const shutdown = (signal: NodeJS.Signals) => {
    logger.info({ signal }, "Shutting down");
    generationWorker.stop();
    domainChecker.stop();
    exchangeRateService.stop();
    hostingBillingWorker.stop();
    websiteBackupWorker.stop();
    shopRazorpayTokenWorker.stop();
    appointmentReminderWorker.stop();
    poojaReminderWorker.stop();
    chatCleanupWorker.stop();
    newsletterSendWorker.stop();
    stockAlertWorker.stop();
    loyaltyExpiryWorker.stop();
    giftCardWorker.stop();
    projectReminderWorker.stop();
    followUpReminderWorker.stop();
    roomBookingWorker.stop();
    freeConnectsWorker.stop();
    server.close(() => {
      void Promise.allSettled([prisma.$disconnect(), redis.quit()]).finally(() => process.exit(0));
    });
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

bootstrap().catch((error: unknown) => {
  logger.fatal({ err: error }, "Failed to start server");
  process.exit(1);
});
