/**
 * /api/public/newsletter — the unsubscribe link in newsletter emails.
 * Signing up happens on the website itself (see newsletter-signup.ts).
 */
import { Router, type NextFunction, type Request, type Response } from "express";
import { rateLimit } from "../../common/middleware/rate-limit.js";
import { LINK_EXPIRED, subscriptionPage } from "./newsletter-pages.js";
import { newsletterSubscribeService } from "./newsletter-subscribe.service.js";

type Handler = (req: Request, res: Response) => Promise<void>;
const handle = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => fn(req, res).catch(next);

const TOKEN = /^[A-Za-z0-9_-]{20,64}$/;

function tokenOf(req: Request): string | null {
  const token = String(req.params.token ?? "");
  return TOKEN.test(token) ? token : null;
}

function sendPage(res: Response, html: string, status = 200): void {
  res.status(status).setHeader("Cache-Control", "no-store").type("html").send(html);
}

export const newsletterPublicRouter = Router();
newsletterPublicRouter.use(rateLimit({ name: "newsletter-links", max: 60, windowSeconds: 10 * 60 }));

// Opening the link only asks; the button (or the mail app's one-click unsubscribe) does it.
// Link checkers in mail apps open links on their own, and must not unsubscribe anyone.
newsletterPublicRouter.get(
  "/unsubscribe/:token",
  handle(async (req, res) => {
    const token = tokenOf(req);
    const found = token ? await newsletterSubscribeService.lookup(token) : null;
    if (!found) return sendPage(res, LINK_EXPIRED, 404);
    const site = { siteName: found.siteName, siteUrl: found.siteUrl };
    if (!found.subscribed) {
      return sendPage(res, subscriptionPage({ title: "You're unsubscribed", message: `${found.email} won't get any more emails from us.`, ...site }));
    }
    sendPage(
      res,
      subscriptionPage({
        title: "Unsubscribe?",
        message: `${found.email} will stop getting newsletters from ${found.siteName}.`,
        form: { action: req.originalUrl.split("?")[0], label: "Unsubscribe" },
        ...site,
      }),
    );
  }),
);

newsletterPublicRouter.post(
  "/unsubscribe/:token",
  handle(async (req, res) => {
    const token = tokenOf(req);
    const result = token ? await newsletterSubscribeService.unsubscribe(token) : null;
    if (!result) return sendPage(res, LINK_EXPIRED, 404);
    sendPage(
      res,
      subscriptionPage({ title: "You're unsubscribed", message: "You won't get any more newsletters from us.", ...result }),
    );
  }),
);

export default newsletterPublicRouter;
