import type { NextFunction, Request, Response } from "express";
import { aiPricingService, type AiModelPriceInput } from "../../admin-settings/services/ai-pricing.service.js";
import { clientService } from "../services/client.service.js";
import type { ClientListQuery } from "../types/client.types.js";

type IdParams = { id: string };

export class ClientController {
  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json(await clientService.list(req.query as unknown as ClientListQuery));
    } catch (error) {
      next(error);
    }
  };

  get = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ client: await clientService.get(req.params.id) });
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.status(201).json(await clientService.create(req.body, req.user!.id));
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ client: await clientService.update(req.params.id, req.body, req.user!.id) });
    } catch (error) {
      next(error);
    }
  };

  setLanguagesFeature = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      const { languagesFeatureEnabled } = req.body as { languagesFeatureEnabled: boolean };
      res.json({ client: await clientService.setLanguagesFeature(req.params.id, languagesFeatureEnabled, req.user!.id) });
    } catch (error) {
      next(error);
    }
  };

  setSupportTicketsFeature = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      const { supportTicketsFeatureEnabled } = req.body as { supportTicketsFeatureEnabled: boolean };
      res.json({ client: await clientService.setSupportTicketsFeature(req.params.id, supportTicketsFeatureEnabled, req.user!.id) });
    } catch (error) {
      next(error);
    }
  };

  setLoyaltyFeature = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      const { loyaltyFeatureEnabled } = req.body as { loyaltyFeatureEnabled: boolean };
      res.json({ client: await clientService.setLoyaltyFeature(req.params.id, loyaltyFeatureEnabled, req.user!.id) });
    } catch (error) {
      next(error);
    }
  };

  setGiftCardFeature = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      const { giftCardFeatureEnabled } = req.body as { giftCardFeatureEnabled: boolean };
      res.json({ client: await clientService.setGiftCardFeature(req.params.id, giftCardFeatureEnabled, req.user!.id) });
    } catch (error) {
      next(error);
    }
  };

  setAccountsFeature = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      const { accountsFeatureEnabled } = req.body as { accountsFeatureEnabled: boolean };
      res.json({ client: await clientService.setAccountsFeature(req.params.id, accountsFeatureEnabled, req.user!.id) });
    } catch (error) {
      next(error);
    }
  };

  setNewsletterFeature = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      const { newsletterFeatureEnabled } = req.body as { newsletterFeatureEnabled: boolean };
      res.json({ client: await clientService.setNewsletterFeature(req.params.id, newsletterFeatureEnabled, req.user!.id) });
    } catch (error) {
      next(error);
    }
  };

  setChatbotFeature = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      const { chatbotFeatureEnabled } = req.body as { chatbotFeatureEnabled: boolean };
      res.json({ client: await clientService.setChatbotFeature(req.params.id, chatbotFeatureEnabled, req.user!.id) });
    } catch (error) {
      next(error);
    }
  };

  setAppointmentsFeature = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      const { appointmentsFeatureEnabled } = req.body as { appointmentsFeatureEnabled: boolean };
      res.json({ client: await clientService.setAppointmentsFeature(req.params.id, appointmentsFeatureEnabled, req.user!.id) });
    } catch (error) {
      next(error);
    }
  };

  setShopFeature = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      const { shopFeatureEnabled } = req.body as { shopFeatureEnabled: boolean };
      res.json({ client: await clientService.setShopFeature(req.params.id, shopFeatureEnabled, req.user!.id) });
    } catch (error) {
      next(error);
    }
  };

  suspend = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ client: await clientService.suspend(req.params.id, req.user!.id) });
    } catch (error) {
      next(error);
    }
  };

  reactivate = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ client: await clientService.reactivate(req.params.id, req.user!.id) });
    } catch (error) {
      next(error);
    }
  };

  aiPrices = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ prices: await aiPricingService.listForClient(req.params.id) });
    } catch (error) {
      next(error);
    }
  };

  updateAiPrices = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      const { prices } = req.body as { prices: AiModelPriceInput[] };
      res.json({ prices: await aiPricingService.updateForClient(req.params.id, prices) });
    } catch (error) {
      next(error);
    }
  };

  setPassword = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ client: await clientService.setPassword(req.params.id, req.body.password, req.user!.id) });
    } catch (error) {
      next(error);
    }
  };

  resendEmail = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
    try {
      res.json(await clientService.resendEmail(req.params.id));
    } catch (error) {
      next(error);
    }
  };
}

export const clientController = new ClientController();
