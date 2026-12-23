import type { NextFunction, Request, Response } from "express";
import { AppError } from "../../../common/errors/AppError.js";
import { clientModulesService } from "../services/client-modules.service.js";

/** `clientOf`: the signed-in company, or the one the Super Admin opened. */
function handlers(clientOf: (req: Request) => string, forClient: boolean) {
  return {
    list: async (req: Request, res: Response, next: NextFunction) => {
      try {
        res.json({ modules: await clientModulesService.list(clientOf(req), forClient) });
      } catch (error) {
        next(error);
      }
    },
    change: async (req: Request, res: Response, next: NextFunction) => {
      try {
        res.json({ modules: await clientModulesService.change(clientOf(req), String(req.params.key), req.body, req.user!) });
      } catch (error) {
        next(error);
      }
    },
  };
}

export const clientModulesController = {
  account: handlers((req) => {
    if (!req.user?.clientId) throw new AppError(403, "This account has no company.", "NO_CLIENT");
    return req.user.clientId;
  }, true),
  admin: handlers((req) => String(req.params.id), false),
};
