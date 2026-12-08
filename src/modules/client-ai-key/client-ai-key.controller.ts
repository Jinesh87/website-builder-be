import type { NextFunction, Request, Response } from "express";
import { AppError } from "../../common/errors/AppError.js";
import { clientAiKeyService, type ClientAiKeyView } from "./client-ai-key.service.js";

type Handler = (clientId: string, req: Request) => Promise<ClientAiKeyView>;

/** Client routes act on the signed-in user's company; admin routes on the :id company. */
function handle(fromParams: boolean, run: Handler) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const clientId = fromParams ? String(req.params.id) : req.user?.clientId;
      if (!clientId) throw new AppError(403, "This account is not linked to a client workspace.", "FORBIDDEN");
      res.json({ aiKey: await run(clientId, req) });
    } catch (error) {
      next(error);
    }
  };
}

const get: Handler = (clientId) => clientAiKeyService.view(clientId);
const save: Handler = (clientId, req) => clientAiKeyService.save(clientId, (req.body as { apiKey: string }).apiKey);
const remove: Handler = (clientId) => clientAiKeyService.remove(clientId);
const setAvailable: Handler = (clientId, req) => clientAiKeyService.setAvailable(clientId, (req.body as { available: boolean }).available);

export const clientAiKeyController = {
  account: { get: handle(false, get), save: handle(false, save), remove: handle(false, remove) },
  admin: { get: handle(true, get), save: handle(true, save), remove: handle(true, remove), setAvailable: handle(true, setAvailable) },
};
