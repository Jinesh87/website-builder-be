import { Router, type NextFunction, type Request, type Response } from "express";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { env } from "../../config/env.js";
import { handleChatRequest, isChatRequest } from "../chatbot/chatbot-public.js";
import { handleNewsletterSignup, isNewsletterSignup } from "../newsletter/newsletter-signup.js";
import { handleProductAsk, isProductAsk } from "../shop-requests/controllers/product-ask.controller.js";
import { handleQuoteRequest, isQuoteRequest } from "../shop-requests/controllers/quote-request.controller.js";
import { handleEnquiryFiles, isEnquiryFiles } from "../website-enquiries/enquiry-files.controller.js";
import { handleEnquiryStatus, isEnquiryStatus } from "../website-enquiries/enquiry-status.controller.js";
import { handleProductionFile, isProductionRequest } from "../production-qr/services/production-public.js";
import { extractIdentifier, publicSiteController } from "./controllers/public-site.controller.js";

export const publicSiteRouter = Router();

const contactLimit = rateLimit({ name: "site-contact", max: 10, windowSeconds: 10 * 60 });
const submitContact = (req: Request, res: Response, next: NextFunction) =>
  contactLimit(req, res, (error?: unknown) => (error ? next(error) : publicSiteController.submitContact(req, res, next)));

const challengeLimit = rateLimit({ name: "site-contact-challenge", max: 60, windowSeconds: 10 * 60 });
const contactChallenge = (req: Request, res: Response, next: NextFunction) =>
  challengeLimit(req, res, (error?: unknown) => (error ? next(error) : publicSiteController.contactChallenge(req, res, next)));
const newsletterLimit = rateLimit({ name: "site-newsletter", max: 10, windowSeconds: 10 * 60 });
const newsletterSignup = (req: Request, res: Response, next: NextFunction) =>
  newsletterLimit(req, res, (error?: unknown) => (error ? next(error) : handleNewsletterSignup(extractIdentifier(req), req, res, next)));

const productAskLimit = rateLimit({ name: "site-product-ask", max: 15, windowSeconds: 10 * 60 });
const productAsk = (req: Request, res: Response, next: NextFunction) =>
  productAskLimit(req, res, (error?: unknown) => (error ? next(error) : handleProductAsk(extractIdentifier(req), req, res, next)));

const quoteLimit = rateLimit({ name: "site-quote-request", max: 10, windowSeconds: 10 * 60 });
const quoteRequest = (req: Request, res: Response, next: NextFunction) =>
  quoteLimit(req, res, (error?: unknown) => (error ? next(error) : handleQuoteRequest(extractIdentifier(req), req, res, next)));

const filesLimit = rateLimit({ name: "site-enquiry-files", max: 10, windowSeconds: 10 * 60 });
const enquiryFiles = (req: Request, res: Response, next: NextFunction) =>
  filesLimit(req, res, (error?: unknown) => (error ? next(error) : handleEnquiryFiles(extractIdentifier(req), req, res, next)));

const statusLimit = rateLimit({ name: "site-enquiry-status", max: 15, windowSeconds: 10 * 60 });
const enquiryStatus = (req: Request, res: Response, next: NextFunction) =>
  statusLimit(req, res, (error?: unknown) => (error ? next(error) : handleEnquiryStatus(extractIdentifier(req), req, res, next)));

const isChallenge = (req: Request) => req.method === "GET" && (req.path === "/contact/challenge" || req.path === "/api/contact/challenge");

// Public contact form endpoint for client websites, and its anti-bot challenge
publicSiteRouter.post("/api/public/site/:subdomain/contact", submitContact);
publicSiteRouter.get("/api/public/site/:subdomain/contact/challenge", contactChallenge);
publicSiteRouter.post("/api/public/site/:subdomain/newsletter", newsletterSignup);
publicSiteRouter.post("/api/public/site/:subdomain/product-ask", productAsk);
publicSiteRouter.post("/api/public/site/:subdomain/quote-request", quoteRequest);
publicSiteRouter.post("/api/public/site/:subdomain/enquiry-files", enquiryFiles);
publicSiteRouter.post("/api/public/site/:subdomain/enquiry-status", enquiryStatus);

// Shared stylesheet and runtime of the live renderer, identical for every site.
publicSiteRouter.get("/_wb/site.css", publicSiteController.serveAsset("css"));
publicSiteRouter.get("/_wb/site.js", publicSiteController.serveAsset("js"));
publicSiteRouter.get("/_wb/chat.js", publicSiteController.serveAsset("chat"));

// 1. Explicit path routes for previews & local testing (/live/:subdomain and inner slugs)
publicSiteRouter.use("/live/:subdomain", (req, res, next) => {
  if (req.method === "POST" && (req.path === "/contact" || req.path === "/api/contact")) {
    return submitContact(req, res, next);
  }
  if (isChallenge(req)) return contactChallenge(req, res, next);
  if (isNewsletterSignup(req)) return newsletterSignup(req, res, next);
  if (isProductAsk(req)) return productAsk(req, res, next);
  if (isQuoteRequest(req)) return quoteRequest(req, res, next);
  if (isEnquiryFiles(req)) return enquiryFiles(req, res, next);
  if (isEnquiryStatus(req)) return enquiryStatus(req, res, next);
  if (isChatRequest(req)) return handleChatRequest(extractIdentifier(req), req, res, next);
  if (isProductionRequest(req)) return handleProductionFile(extractIdentifier(req), req, res, next);
  if (req.path === "/sitemap.xml") {
    return publicSiteController.serveSitemap(req, res, next);
  }
  if (req.path === "/robots.txt") {
    return publicSiteController.serveRobots(req, res, next);
  }
  if (req.path === "/manifest.webmanifest") {
    return publicSiteController.serveAppFile("manifest")(req, res, next);
  }
  if (req.path === "/sw.js") {
    return publicSiteController.serveAppFile("worker")(req, res, next);
  }
  return publicSiteController.servePage(req, res, next);
});

// 2. Production Host-based routing (e.g. https://<subdomain>.<PUBLIC_SITE_DOMAIN> or custom domain)
publicSiteRouter.use((req, res, next) => {
  const host = (req.hostname || req.headers.host || "").toLowerCase().split(":")[0];
  const publicDomain = env.PUBLIC_SITE_DOMAIN;
  const isCustomOrSubdomain =
    host &&
    host !== "localhost" &&
    host !== "127.0.0.1" &&
    (host.endsWith(`.${publicDomain}`) ? !["www", "api", "app"].includes(host.replace(`.${publicDomain}`, "")) : true);

  if (!isCustomOrSubdomain) {
    return next();
  }

  // Intercept contact submissions on the host domain
  if (req.method === "POST" && (req.path === "/contact" || req.path === "/api/contact")) {
    return submitContact(req, res, next);
  }
  if (isChallenge(req)) return contactChallenge(req, res, next);
  if (isNewsletterSignup(req)) return newsletterSignup(req, res, next);
  if (isProductAsk(req)) return productAsk(req, res, next);
  if (isQuoteRequest(req)) return quoteRequest(req, res, next);
  if (isEnquiryFiles(req)) return enquiryFiles(req, res, next);
  if (isEnquiryStatus(req)) return enquiryStatus(req, res, next);
  // Website chatbot
  if (isChatRequest(req)) return handleChatRequest(extractIdentifier(req), req, res, next);
  // Production QR releases, opened from panel labels
  if (isProductionRequest(req)) return handleProductionFile(extractIdentifier(req), req, res, next);

  // Intercept root sitemap & robots for the domain
  if (req.path === "/sitemap.xml") {
    return publicSiteController.serveSitemap(req, res, next);
  }
  if (req.path === "/robots.txt") {
    return publicSiteController.serveRobots(req, res, next);
  }
  // Phone app (PWA) files
  if (req.path === "/manifest.webmanifest") {
    return publicSiteController.serveAppFile("manifest")(req, res, next);
  }
  if (req.path === "/sw.js") {
    return publicSiteController.serveAppFile("worker")(req, res, next);
  }

  // Skip internal API routes if any match
  if (req.path.startsWith("/api/")) {
    return next();
  }

  return publicSiteController.servePage(req, res, next);
});

export default publicSiteRouter;
