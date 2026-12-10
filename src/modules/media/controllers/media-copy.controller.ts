import type { NextFunction, Request, Response } from "express";
import { mediaCopyService } from "../services/media-copy.service.js";

export class MediaCopyController {
  /** Super Admin: copies another client's file into this client's library (or reuses the earlier copy). */
  copyToClient = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const body = req.body as { clientId: string; websiteId?: string };
      res.json(await mediaCopyService.copyToClient(String(req.params.id), body, req.user!));
    } catch (error) {
      next(error);
    }
  };
}

export const mediaCopyController = new MediaCopyController();
