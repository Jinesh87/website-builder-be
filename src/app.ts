import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { errorHandler, notFoundHandler } from "./common/middleware/error-handler.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import authRouter from "./modules/auth/auth.routes.js";
import loginOtpRecipientsRouter from "./modules/auth/login-otp-recipients.routes.js";
import { domainSyncRouter, websiteDomainsRouter } from "./modules/domains/domain.routes.js";
import clientsRouter from "./modules/clients/client.routes.js";
import emailSettingsRouter from "./modules/email/email.routes.js";
import clientEmailRouter from "./modules/email/client-email.routes.js";
import aiSettingsRouter from "./modules/admin-settings/ai-settings.routes.js";
import clientAiSettingsRouter from "./modules/admin-settings/client-ai-settings.routes.js";
import { accountAiKeyRouter, adminClientAiKeyRouter } from "./modules/client-ai-key/client-ai-key.routes.js";
import { accountModulesRouter, adminClientModulesRouter } from "./modules/client-modules/client-modules.routes.js";
import freeConnectsRouter from "./modules/free-connects/free-connects.routes.js";
import aiUsageRouter from "./modules/admin-ai-usage/ai-usage.routes.js";
import healthRouter from "./modules/health/health.routes.js";
import {
  adminHostingRouter,
  hostingSettingsRouter,
  publicPricingRouter,
  websiteHostingRouter,
} from "./modules/hosting/hosting.routes.js";
import notificationsRouter from "./modules/notifications/notification.routes.js";
import { whatsappSettingsRouter, whatsappWebhookRouter } from "./modules/whatsapp/whatsapp.routes.js";
import mediaRouter from "./modules/media/media.routes.js";
import adminTemplatesRouter from "./modules/websites/admin-template.routes.js";
import { adminTemplateImagesRouter, publicTemplateImagesRouter } from "./modules/template-images/template-images.routes.js";
import publicTemplatesRouter from "./modules/websites/public-template.routes.js";
import publicSiteRouter from "./modules/websites/public-site.routes.js";
import templateCategoriesRouter from "./modules/websites/template-category.routes.js";
import shopRouter, { shopRazorpayWebhookRouter } from "./modules/shop/shop.routes.js";
import { shopRazorpayOAuthRouter, shopRazorpayPartnerWebhookRouter } from "./modules/shop/shop-razorpay.routes.js";
import shopAuthRouter from "./modules/shop/shop-auth.routes.js";
import {
  shopperWhatsAppOffersRouter,
  shopWhatsAppAdminRouter,
  shopWhatsAppWebhookRouter,
} from "./modules/shop-whatsapp/shop-whatsapp.routes.js";
import websitesRouter from "./modules/websites/website.routes.js";
import adminEnquiriesRouter from "./modules/contact/admin-enquiry.routes.js";
import websiteEnquiriesRouter, { websiteEnquiriesSummaryRouter } from "./modules/website-enquiries/website-enquiry.routes.js";
import appointmentSlotsRouter from "./modules/appointments/appointment-slot.routes.js";
import { adminAppointmentsRouter, siteAppointmentsRouter } from "./modules/appointments/appointment-booking.routes.js";
import appointmentWhatsAppRouter from "./modules/appointments/appointment-whatsapp.routes.js";
import shopOrderAlertsRouter from "./modules/shop-whatsapp/shop-order-alerts.routes.js";
import offersRouter from "./modules/offers/offer.routes.js";
import festivalsRouter from "./modules/festivals/festival.routes.js";
import chatbotRouter, { chatbotStatusRouter } from "./modules/chatbot/chatbot.routes.js";
import newsletterRouter from "./modules/newsletter/newsletter.routes.js";
import qrCodesRouter from "./modules/qr-codes/qr-codes.routes.js";
import productionRouter, { productionConnectRouter } from "./modules/production-qr/production.routes.js";
import stockAlertsRouter from "./modules/shop-requests/stock-alerts.routes.js";
import { loyaltyAdminRouter, loyaltyPublicRouter } from "./modules/shop-loyalty/shop-loyalty.routes.js";
import { giftCardAdminRouter, giftCardShopRouter } from "./modules/shop-gift-cards/shop-gift-cards.routes.js";
import { myWorkRouter } from "./modules/projects/my-work.routes.js";
import { projectsRouter } from "./modules/projects/projects.routes.js";
import { roomAdminRouter, roomGuestRouter } from "./modules/room-booking/room-booking.routes.js";
import { accountsRouter } from "./modules/accounts/accounts.routes.js";
import newsletterPublicRouter from "./modules/newsletter/newsletter-public.routes.js";
import teamRouter from "./modules/team/team.routes.js";
import supportRouter from "./modules/support/support.routes.js";
import crmRouter from "./modules/crm/crm.routes.js";
import siteSupportRouter from "./modules/support/support-site.routes.js";
import siteLanguagesRouter from "./modules/site-languages/site-languages.routes.js";
import templeScheduleRouter from "./modules/temple-schedule/temple-schedule.routes.js";
import { templeFestivalsRouter, templeProgrammesRouter } from "./modules/temple-schedule/temple-content.routes.js";
import { instituteCoursesRouter, instituteWorkshopsRouter } from "./modules/institute/institute.routes.js";
import { schoolRouter } from "./modules/school/school.routes.js";
import { schoolPortalRouter } from "./modules/school/school-portal.routes.js";
import { jewelleryCollectionsRouter, jewelleryPortfolioRouter } from "./modules/jewellery/jewellery.routes.js";
import { searchConsoleSettingsRouter } from "./modules/search-console/search-console-settings.routes.js";
import { searchConsoleSummaryRouter, websiteSearchConsoleRouter } from "./modules/search-console/search-console.routes.js";
import contactRouter from "./modules/contact/contact.routes.js";
import adminQuestionnairesRouter from "./modules/questionnaire/admin-questionnaire.routes.js";
import questionnaireRouter from "./modules/questionnaire/questionnaire.routes.js";
import partnerRouter from "./modules/partner/partner.routes.js";
import adminPartnerRouter from "./modules/partner/admin-partner.routes.js";
import {
  adminWalletRouter,
  billingSettingsRouter,
  paymentSettingsRouter,
  razorpayWebhookRouter,
  walletRouter,
} from "./modules/wallet/wallet.routes.js";


const app = express();

app.disable("x-powered-by");
app.set("trust proxy", env.TRUST_PROXY ? 1 : false);
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        imgSrc: ["'self'", "data:", "blob:", "https:", "http:"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "data:", "https://fonts.gstatic.com"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        connectSrc: ["'self'", "https:", "http:"],
      },
    },
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);
app.use(
  cors({
    origin: env.CORS_ORIGIN?.split(",").map((value) => value.trim()) ?? false,
    credentials: true,
  }),
);
app.use("/api/payments/razorpay/webhook", razorpayWebhookRouter);
app.use("/api/shop/razorpay/webhook", shopRazorpayWebhookRouter);
app.use("/api/shop/razorpay/partner-webhook", shopRazorpayPartnerWebhookRouter);
app.use("/api/shop/razorpay/oauth", shopRazorpayOAuthRouter);
app.use("/api/whatsapp/webhook", whatsappWebhookRouter);
app.use("/api/shop/whatsapp/webhook/:websiteId", shopWhatsAppWebhookRouter);
// Editor saves parse their own (larger) JSON body after sign-in; see EDITOR_SAVE_BODY_LIMIT.
const EDITOR_SAVE_PATH = /^\/api\/websites\/[^/]+\/(draft|pages\/[^/]+\/content|imported-html\/rebuild)\/?$/;
const jsonBody = express.json({ limit: "1mb" });
app.use((req, res, next) => (EDITOR_SAVE_PATH.test(req.path) ? next() : jsonBody(req, res, next)));
app.use(cookieParser());

app.use((req, res, next) => {
  const started = Date.now();
  res.on("finish", () => {
    logger.info(
      {
        method: req.method,
        path: req.path,
        statusCode: res.statusCode,
        durationMs: Date.now() - started,
      },
      "request",
    );
  });
  next();
});

app.use("/api/health", healthRouter);
app.use("/api/auth", authRouter);
app.use("/api/admin/settings/email", emailSettingsRouter);
app.use("/api/admin/settings/login-otp", loginOtpRecipientsRouter);
app.use("/api/admin/settings/ai", aiSettingsRouter);
app.use("/api/admin/settings/whatsapp", whatsappSettingsRouter);
app.use("/api/account/ai-settings", clientAiSettingsRouter);
app.use("/api/account/ai-key", accountAiKeyRouter);
app.use("/api/account/email", clientEmailRouter);
app.use("/api/account/modules", accountModulesRouter);
app.use("/api/account/wallet", walletRouter);
app.use("/api/account/team", teamRouter);
app.use("/api/account/my-work", myWorkRouter);
app.use("/api/admin/settings/payments", paymentSettingsRouter);
app.use("/api/admin/settings/billing", billingSettingsRouter);
app.use("/api/admin/settings/hosting", hostingSettingsRouter);
app.use("/api/admin/settings/search-console", searchConsoleSettingsRouter);
app.use("/api/admin/wallet", adminWalletRouter);
app.use("/api/admin/hosting", adminHostingRouter);
app.use("/api/notifications", notificationsRouter);
app.use("/api/admin/clients/:id/ai-key", adminClientAiKeyRouter);
app.use("/api/admin/clients/:id/modules", adminClientModulesRouter);
app.use("/api/admin/clients/:id/free-connects", freeConnectsRouter);
app.use("/api/admin/clients", clientsRouter);
app.use("/api/admin/enquiries", adminEnquiriesRouter);
app.use("/api/admin/questionnaires", adminQuestionnairesRouter);
app.use("/api/admin/ai-usage", aiUsageRouter);
app.use("/api/admin/templates/:templateId/images", adminTemplateImagesRouter);
app.use("/api/admin/templates", adminTemplatesRouter);
app.use("/api/template-images", publicTemplateImagesRouter);
app.use("/api/admin/template-categories", templateCategoriesRouter);
app.use("/api/templates", publicTemplatesRouter);
app.use("/api/pricing", publicPricingRouter);
app.use("/api/internal/domains", domainSyncRouter);
app.use("/api/websites/:id/domains", websiteDomainsRouter);
app.use("/api/websites/:id/hosting", websiteHostingRouter);
app.use("/api/websites/:id/enquiries", websiteEnquiriesRouter);
app.use("/api/websites/:id/search-console", websiteSearchConsoleRouter);
app.use("/api/search-console", searchConsoleSummaryRouter);
app.use("/api/websites/:id/appointments/slots", appointmentSlotsRouter);
app.use("/api/websites/:id/appointments/whatsapp", appointmentWhatsAppRouter);
app.use("/api/websites/:id/appointments", adminAppointmentsRouter);
app.use("/api/shop/:websiteId/appointments", siteAppointmentsRouter);
app.use("/api/websites/:id/offers", offersRouter);
app.use("/api/websites/:id/festivals", festivalsRouter);
app.use("/api/support", supportRouter);
app.use("/api/crm", crmRouter);
app.use("/api/shop/:websiteId/support", siteSupportRouter);
app.use("/api/websites/:id/chatbot", chatbotRouter);
app.use("/api/chatbot", chatbotStatusRouter);
app.use("/api/websites/:id/newsletter", newsletterRouter);
app.use("/api/websites/:id/qr-codes", qrCodesRouter);
app.use("/api/websites/:id/production", productionRouter);
app.use("/api/production-connect", productionConnectRouter);
app.use("/api/websites/:id/stock-alerts", stockAlertsRouter);
app.use("/api/websites/:id/loyalty", loyaltyAdminRouter);
app.use("/api/shop/:websiteId/loyalty", loyaltyPublicRouter);
app.use("/api/websites/:id/gift-cards", giftCardAdminRouter);
app.use("/api/websites/:id/accounts", accountsRouter);
app.use("/api/shop/:websiteId/gift-cards", giftCardShopRouter);
app.use("/api/websites/:id/projects", projectsRouter);
app.use("/api/websites/:id/rooms", roomAdminRouter);
app.use("/api/shop/:websiteId/rooms", roomGuestRouter);
app.use("/api/public/newsletter", newsletterPublicRouter);
app.use("/api/websites/:id/languages", siteLanguagesRouter);
app.use("/api/websites/:id/temple-schedule", templeScheduleRouter);
app.use("/api/websites/:id/temple-festivals", templeFestivalsRouter);
app.use("/api/websites/:id/temple-programmes", templeProgrammesRouter);
app.use("/api/websites/:id/institute-courses", instituteCoursesRouter);
app.use("/api/websites/:id/institute-workshops", instituteWorkshopsRouter);
app.use("/api/websites/:id/school", schoolRouter);
app.use("/api/websites/:id/jewellery-collections", jewelleryCollectionsRouter);
app.use("/api/websites/:id/jewellery-portfolio", jewelleryPortfolioRouter);
app.use("/api/website-enquiries", websiteEnquiriesSummaryRouter);
app.use("/api/shop/:websiteId/auth/whatsapp-offers", shopperWhatsAppOffersRouter);
app.use("/api/shop/:websiteId/auth/school", schoolPortalRouter);
app.use("/api/shop/:websiteId/auth", shopAuthRouter);
app.use("/api/websites/:id/shop/whatsapp/order-alerts", shopOrderAlertsRouter);
app.use("/api/websites/:id/shop/whatsapp", shopWhatsAppAdminRouter);
app.use("/api/websites/:id/shop", shopRouter);
app.use("/api/websites", websitesRouter);
app.use("/api/media", mediaRouter);
app.use("/api/contact", contactRouter);
app.use("/api/questionnaire", questionnaireRouter);
app.use("/api/partner", partnerRouter);
app.use("/api/admin/partners", adminPartnerRouter);

app.use(publicSiteRouter);

app.use(notFoundHandler);

app.use(errorHandler);

export default app;
