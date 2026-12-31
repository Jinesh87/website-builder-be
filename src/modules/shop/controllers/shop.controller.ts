import type { NextFunction, Request, Response } from "express";
import { shopCustomersService, type ShopCustomerQuery } from "../services/shop-customers.service.js";
import { shopInventoryService } from "../services/shop-inventory.service.js";
import {
  shopInvoiceTemplateService,
  type ShopInvoiceDesignInput,
} from "../services/shop-invoice-template.service.js";
import {
  shopOrderEmailsService,
  type ShopOrderEmailDesignInput,
  type ShopOrderEmailTemplateInput,
} from "../services/shop-order-emails.service.js";
import { shopOrdersService, type ShopOrderQuery, type ShopOrderStatusLabel } from "../services/shop-orders.service.js";
import { shopRefundsService, type ShopReturnQuery } from "../services/shop-refunds.service.js";
import { shopPaymentLogsService, type ShopPaymentLogQuery } from "../services/shop-payment-logs.service.js";
import {
  shopCouponService,
  type CreateShopCouponInput,
  type UpdateShopCouponInput,
} from "../services/shop-coupon.service.js";
import { shopPaymentService, type UpdateShopPaymentInput } from "../services/shop-payment.service.js";
import { mayDo } from "../../team/services/staff-access.js";
import { withoutCosts } from "../utils/product-costs.js";
import { shopService } from "../services/shop.service.js";
import { setCategoryGroupVisible } from "../services/shop-category-groups.service.js";
import { listHomeProducts, saveHomeProducts } from "../services/shop-product-order.service.js";
import type { ShopCategoryInput, ShopProductInput, ShopProductQuery } from "../types/shop.types.js";
import type { ShopOrderEmailStatusLabel } from "../utils/shop-order-email-defaults.js";

type WebsiteParams = { id: string };
type CategoryParams = WebsiteParams & { categoryId: string };
type ProductParams = WebsiteParams & { productId: string };
type CustomerParams = WebsiteParams & { customerId: string };
type OrderParams = WebsiteParams & { orderId: string };
type CouponParams = WebsiteParams & { couponId: string };

export class ShopController {
  listCategories = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ categories: await shopService.listCategories(req.params.id, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  createCategory = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.status(201).json({ category: await shopService.createCategory(req.params.id, req.body as ShopCategoryInput, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  updateCategory = async (req: Request<CategoryParams>, res: Response, next: NextFunction) => {
    try {
      res.json({
        category: await shopService.updateCategory(req.params.id, req.params.categoryId, req.body as ShopCategoryInput, req.user!),
      });
    } catch (error) {
      next(error);
    }
  };

  setCategoryGroupVisibility = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      const { group, visible } = req.body as { group: string; visible: boolean };
      res.json(await setCategoryGroupVisible(req.params.id, group, visible, req.user!));
    } catch (error) {
      next(error);
    }
  };

  homeProducts = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ products: await listHomeProducts(req.params.id, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  saveHomeProducts = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      const { productIds } = req.body as { productIds: string[] };
      res.json({ products: await saveHomeProducts(req.params.id, productIds, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  deleteCategory = async (req: Request<CategoryParams>, res: Response, next: NextFunction) => {
    try {
      await shopService.deleteCategory(req.params.id, req.params.categoryId, req.user!, req.query.withProducts === "true");
      res.status(204).end();
    } catch (error) {
      next(error);
    }
  };

  listProducts = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      const page = await shopService.listProducts(req.params.id, req.query as unknown as ShopProductQuery, req.user!);
      // The website editor shows products too, but only shop staff see what they cost.
      res.json(mayDo(req.user!, "sales.view") ? page : { ...page, products: page.products.map(withoutCosts) });
    } catch (error) {
      next(error);
    }
  };

  createProduct = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.status(201).json({ product: await shopService.createProduct(req.params.id, req.body as ShopProductInput, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  updateProduct = async (req: Request<ProductParams>, res: Response, next: NextFunction) => {
    try {
      res.json({
        product: await shopService.updateProduct(req.params.id, req.params.productId, req.body as ShopProductInput, req.user!),
      });
    } catch (error) {
      next(error);
    }
  };

  getPaymentConfig = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ config: await shopPaymentService.getConfig(req.params.id, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  updatePaymentConfig = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ config: await shopPaymentService.updateConfig(req.params.id, req.body as UpdateShopPaymentInput, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  revealPaymentSecrets = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ secrets: await shopPaymentService.revealSecrets(req.params.id, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  listInventory = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      const { search, page, pageSize, maxQuantity } = req.query as { search?: string; page?: string; pageSize?: string; maxQuantity?: number };
      res.json(
        await shopInventoryService.list(
          req.params.id,
          { search, page: page ? Number(page) : undefined, pageSize: pageSize ? Number(pageSize) : undefined, maxQuantity },
          req.user!,
        ),
      );
    } catch (error) {
      next(error);
    }
  };

  setInventory = async (req: Request<WebsiteParams & { variantId: string }>, res: Response, next: NextFunction) => {
    try {
      const { quantity, note } = req.body as { quantity: number; note?: string };
      res.json({ item: await shopInventoryService.addQuantity(req.params.id, req.params.variantId, quantity, note, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  inventoryLog = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      const search = typeof req.query.search === "string" ? req.query.search : undefined;
      const page = Number(req.query.page) || 1;
      res.json(await shopInventoryService.log(req.params.id, search, page, req.user!));
    } catch (error) {
      next(error);
    }
  };

  listProductReturns = async (req: Request<WebsiteParams & { productId: string }>, res: Response, next: NextFunction) => {
    try {
      res.json(await shopInventoryService.listProductReturns(req.params.id, req.params.productId, req.user!));
    } catch (error) {
      next(error);
    }
  };

  listCustomers = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json(await shopCustomersService.list(req.params.id, req.query as unknown as ShopCustomerQuery, req.user!));
    } catch (error) {
      next(error);
    }
  };

  getCustomer = async (req: Request<CustomerParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ customer: await shopCustomersService.get(req.params.id, req.params.customerId, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  listOrders = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json(await shopOrdersService.list(req.params.id, req.query as unknown as ShopOrderQuery, req.user!));
    } catch (error) {
      next(error);
    }
  };

  getOrder = async (req: Request<OrderParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ order: await shopOrdersService.get(req.params.id, req.params.orderId, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  updateOrderStatus = async (req: Request<OrderParams>, res: Response, next: NextFunction) => {
    try {
      res.json({
        order: await shopOrdersService.updateStatus(
          req.params.id,
          req.params.orderId,
          req.body.status as ShopOrderStatusLabel,
          req.user!,
        ),
      });
    } catch (error) {
      next(error);
    }
  };

  listPaymentLogs = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json(await shopPaymentLogsService.list(req.params.id, req.query as ShopPaymentLogQuery, req.user!));
    } catch (error) {
      next(error);
    }
  };

  returnsSummary = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ counts: await shopRefundsService.summary(req.params.id, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  listReturns = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json(await shopRefundsService.listReturns(req.params.id, req.query as ShopReturnQuery, req.user!));
    } catch (error) {
      next(error);
    }
  };

  retryOrderRefund = async (req: Request<OrderParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ order: await shopRefundsService.refundOrder(req.params.id, req.params.orderId, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  listOrderEmailTemplates = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      const [templates, design] = await Promise.all([
        shopOrderEmailsService.list(req.params.id, req.user!),
        shopOrderEmailsService.getDesign(req.params.id, req.user!),
      ]);
      res.json({
        templates,
        design,
        layouts: shopOrderEmailsService.layouts(),
        placeholders: shopOrderEmailsService.placeholders(),
      });
    } catch (error) {
      next(error);
    }
  };

  updateOrderEmailDesign = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json({
        design: await shopOrderEmailsService.updateDesign(
          req.params.id,
          req.body as ShopOrderEmailDesignInput,
          req.user!,
        ),
      });
    } catch (error) {
      next(error);
    }
  };

  updateOrderEmailTemplate = async (
    req: Request<WebsiteParams & { status: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      res.json({
        template: await shopOrderEmailsService.upsert(
          req.params.id,
          req.params.status as ShopOrderEmailStatusLabel,
          req.body as ShopOrderEmailTemplateInput,
          req.user!,
        ),
      });
    } catch (error) {
      next(error);
    }
  };

  resetOrderEmailTemplate = async (
    req: Request<WebsiteParams & { status: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      res.json({
        template: await shopOrderEmailsService.reset(
          req.params.id,
          req.params.status as ShopOrderEmailStatusLabel,
          req.user!,
        ),
      });
    } catch (error) {
      next(error);
    }
  };

  getInvoiceTemplateDesign = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json({
        design: await shopInvoiceTemplateService.getDesign(req.params.id, req.user!),
        layouts: shopInvoiceTemplateService.layouts(),
      });
    } catch (error) {
      next(error);
    }
  };

  updateInvoiceTemplateDesign = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json({
        design: await shopInvoiceTemplateService.updateDesign(
          req.params.id,
          req.body as ShopInvoiceDesignInput,
          req.user!,
        ),
      });
    } catch (error) {
      next(error);
    }
  };

  razorpayWebhook = async (req: Request<{ websiteId: string }>, res: Response, next: NextFunction) => {
    try {
      const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.from("");
      await shopPaymentService.handleWebhook(req.params.websiteId, rawBody, req.header("x-razorpay-signature"));
      res.json({ ok: true });
    } catch (error) {
      next(error);
    }
  };

  deleteProduct = async (req: Request<ProductParams>, res: Response, next: NextFunction) => {
    try {
      await shopService.deleteProduct(req.params.id, req.params.productId, req.user!);
      res.status(204).end();
    } catch (error) {
      next(error);
    }
  };

  listCoupons = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.json({ coupons: await shopCouponService.list(req.params.id, req.user!) });
    } catch (error) {
      next(error);
    }
  };

  createCoupon = async (req: Request<WebsiteParams>, res: Response, next: NextFunction) => {
    try {
      res.status(201).json({
        coupon: await shopCouponService.create(req.params.id, req.body as CreateShopCouponInput, req.user!),
      });
    } catch (error) {
      next(error);
    }
  };

  updateCoupon = async (req: Request<CouponParams>, res: Response, next: NextFunction) => {
    try {
      res.json({
        coupon: await shopCouponService.update(
          req.params.id,
          req.params.couponId,
          req.body as UpdateShopCouponInput,
          req.user!,
        ),
      });
    } catch (error) {
      next(error);
    }
  };

  listCouponRedemptions = async (req: Request<CouponParams>, res: Response, next: NextFunction) => {
    try {
      res.json({
        redemptions: await shopCouponService.listRedemptions(
          req.params.id,
          req.params.couponId,
          req.user!,
        ),
      });
    } catch (error) {
      next(error);
    }
  };
}

export const shopController = new ShopController();
