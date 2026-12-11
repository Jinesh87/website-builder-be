import type { NextFunction, Request, Response } from "express";
import { AppError } from "../../../common/errors/AppError.js";
import type { SupportVisitor } from "../types/support.types.js";
import { readSupportSession } from "../utils/support-portal-session.js";

declare global {
  namespace Express {
    interface Request {
      supportVisitor?: SupportVisitor;
    }
  }
}

/** Only for visitors signed in to this website's Support portal. */
export function requireSupportVisitor(req: Request, _res: Response, next: NextFunction) {
  const visitor = readSupportSession(req);
  if (!visitor) {
    next(new AppError(401, "Sign in to see your tickets.", "UNAUTHORIZED"));
    return;
  }
  req.supportVisitor = visitor;
  next();
}

/** A missing or expired sign-in just means "guest". */
export function optionalSupportVisitor(req: Request, _res: Response, next: NextFunction) {
  req.supportVisitor = readSupportSession(req) ?? undefined;
  next();
}
