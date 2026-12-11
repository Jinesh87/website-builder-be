/**
 * The Support portal sign-in cookie: one per website, so two sites on the same domain (or /live/<sub>
 * locally) never share a sign-in. Holds a signed token with the visitor's email; there is no account row.
 */
import type { CookieOptions, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../../../config/env.js";
import type { SupportVisitor } from "../types/support.types.js";

export const SESSION_DAYS = 30;
type PortalTokenPayload = { websiteId: string; email: string; type: "support_portal" };

const cookieName = (websiteId: string) => `wb_support_${websiteId}`;

function cookieOptions(): CookieOptions {
  return { httpOnly: true, secure: env.COOKIE_SECURE, sameSite: env.COOKIE_SAMESITE, domain: env.COOKIE_DOMAIN, path: "/" };
}

export const normalEmail = (email: string) => email.trim().toLowerCase();

/** The visitor signed in on the website in `req.params.websiteId`, or null (missing, expired or another site's). */
export function readSupportSession(req: Request): SupportVisitor | null {
  const websiteId = String(req.params.websiteId ?? "");
  const token = (req.cookies as Record<string, string | undefined> | undefined)?.[cookieName(websiteId)];
  if (!websiteId || !token) return null;
  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as PortalTokenPayload;
    if (payload.type !== "support_portal" || payload.websiteId !== websiteId) return null;
    return { websiteId, email: payload.email };
  } catch {
    return null;
  }
}

export function startSupportSession(res: Response, visitor: SupportVisitor): void {
  const payload: PortalTokenPayload = { ...visitor, type: "support_portal" };
  const token = jwt.sign(payload, env.JWT_ACCESS_SECRET, { expiresIn: `${SESSION_DAYS}d` });
  res.cookie(cookieName(visitor.websiteId), token, { ...cookieOptions(), maxAge: SESSION_DAYS * 24 * 60 * 60 * 1000 });
}

export function endSupportSession(res: Response, websiteId: string): void {
  res.clearCookie(cookieName(websiteId), cookieOptions());
}
