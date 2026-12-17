import type { Request, Response } from "express";
import { giftCardAccountService } from "../services/gift-card-account.service.js";
import { giftCardPurchaseService } from "../services/gift-card-purchase.service.js";
import type { GiftCardPurchaseInput, GiftCardRecipientUpdate } from "../types/gift-card.types.js";

type ShopParams = { websiteId: string };
type ShopCardParams = { websiteId: string; giftCardId: string };

/** Live site: the account page's Gift cards tab, and the public balance check. */
export class GiftCardShopController {
  list = async (req: Request<ShopParams>, res: Response) => {
    res.json(await giftCardAccountService.list(req.params.websiteId, req.shopCustomer!.id));
  };

  sent = async (req: Request<ShopParams>, res: Response) => {
    const cursor = typeof req.query.cursor === "string" ? req.query.cursor : undefined;
    res.json(await giftCardAccountService.sentPage(req.params.websiteId, req.shopCustomer!.id, cursor));
  };

  buy = async (req: Request<ShopParams>, res: Response) => {
    res.json({ checkout: await giftCardPurchaseService.start(req.params.websiteId, req.shopCustomer!.id, req.body as GiftCardPurchaseInput) });
  };

  confirm = async (req: Request<ShopParams>, res: Response) => {
    res.json({ card: await giftCardPurchaseService.confirm(req.params.websiteId, req.shopCustomer!.id, req.body) });
  };

  update = async (req: Request<ShopCardParams>, res: Response) => {
    res.json({
      card: await giftCardAccountService.update(
        req.params.websiteId,
        req.shopCustomer!.id,
        req.params.giftCardId,
        req.body as GiftCardRecipientUpdate,
      ),
    });
  };

  sendNow = async (req: Request<ShopCardParams>, res: Response) => {
    res.json({ card: await giftCardAccountService.sendNow(req.params.websiteId, req.shopCustomer!.id, req.params.giftCardId) });
  };

  check = async (req: Request<ShopParams>, res: Response) => {
    res.setHeader("Cache-Control", "no-store");
    res.json({ card: await giftCardAccountService.check(req.params.websiteId, String(req.body.code)) });
  };
}

export const giftCardShopController = new GiftCardShopController();
