import type { NextFunction, Request, Response } from "express";
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { scopeFor } from "../../websites/services/website.service.js";
import { findModule, moduleActive, moduleStateSelect } from "../utils/module-state.js";

/** For routes under /api/websites/:id: refuses while the website's client has this module or submodule off. */
export function requireModule(key: string) {
  return async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const website = await prisma.website.findFirst({
        where: { id: String(req.params.id), ...scopeFor(req.user!) },
        select: { client: { select: moduleStateSelect } },
      });
      if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
      if (!moduleActive(website.client, key)) throw moduleOff(key);
      next();
    } catch (error) {
      next(error);
    }
  };
}

export function moduleOff(key: string): AppError {
  const found = findModule(key);
  const name = (found?.submodule ?? found?.module)?.name ?? "This";
  return new AppError(403, `${name} is turned off. You can turn it on under Apps.`, "MODULE_OFF");
}
