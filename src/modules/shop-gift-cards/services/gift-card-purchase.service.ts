/**
 * Buying a gift card from the account page. The card is created PENDING with a Razorpay order; once the payment
 * is verified (browser confirm, or the shop's Razorpay webhook as a backup) its money is added and it is either
 * sent now or waits for its date. Either path may arrive first or twice: the card's row lock and its state make
 * the second one do nothing.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { UserStatus } from "../../../common/constants/roles.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma } from "../../../generated/prisma/client.js";
import { shopRazorpayAuth } from "../../shop/services/shop-razorpay-auth.js";
import { verifyCheckoutPayment } from "../../shop/services/shop-payment-verify.js";
import { razorpayErrorMessage, recordPaymentLog } from "../../shop/utils/shop-payment-log.js";
import { checkoutKeyOf, createRazorpayOrder, toRazorpayContact } from "../../wallet/services/razorpay.client.js";
import { PAYMENT_CURRENCY, type RazorpayWebhookEvent } from "../../wallet/services/wallet.service.js";
import type { GiftCardPurchaseInput, GiftCardPurchaseSession, GiftCardView } from "../types/gift-card.types.js";
import { newGiftCardCode, sendAtFor } from "../utils/gift-card-rules.js";
import { giftCardDeliveryService } from "./gift-card-delivery.service.js";
import { lockCard, moveBalance } from "./gift-card-ledger.js";
import { giftCardSettingsService } from "./gift-card-settings.service.js";
import { shopBrand } from "./gift-card-site.js";

const CODE_ATTEMPTS = 5;

/** Creates a card with a fresh code, retrying on the (very unlikely) clash with an existing one. */
export async function createWithNewCode(data: Omit<Prisma.ShopGiftCardUncheckedCreateInput, "code">) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await prisma.shopGiftCard.create({ data: { ...data, code: newGiftCardCode() } });
    } catch (error) {
      const clash = error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
      if (!clash || attempt >= CODE_ATTEMPTS) throw error;
    }
  }
}

/** Throws unless the shop sells this amount. */
function assertAmount(amountPaise: number, settings: { amountsPaise: number[]; customAmount: boolean; minCustomPaise: number; maxCustomPaise: number }) {
  if (settings.amountsPaise.includes(amountPaise)) return;
  if (settings.customAmount && amountPaise >= settings.minCustomPaise && amountPaise <= settings.maxCustomPaise && amountPaise % 100 === 0) return;
  throw new AppError(400, "Choose one of the gift card amounts on offer.", "GIFT_CARD_AMOUNT_INVALID");
}

export class GiftCardPurchaseService {
  async start(websiteId: string, customerId: string, input: GiftCardPurchaseInput): Promise<GiftCardPurchaseSession> {
    const settings = await giftCardSettingsService.active(websiteId);
    if (!settings) throw new AppError(400, "This shop isn't selling gift cards right now.", "GIFT_CARDS_OFF");
    assertAmount(input.amountPaise, settings);
    const sendAt = sendAtFor(input.sendDate);
    if (!sendAt) throw new AppError(400, "Pick a send date from today up to a year ahead.", "GIFT_CARD_DATE_INVALID");

    const customer = await prisma.shopCustomer.findFirst({
      where: { id: customerId, websiteId, status: UserStatus.ACTIVE },
      select: { id: true, clientId: true, fullName: true, email: true, phone: true },
    });
    if (!customer) throw new AppError(401, "Authentication required", "UNAUTHORIZED");
    const keys = await shopRazorpayAuth(websiteId);
    if (!keys) throw new AppError(400, "This shop isn't set up to take payments yet.", "PAYMENTS_NOT_CONFIGURED");

    // Unpaid cards from earlier attempts are never shown; clear them so they don't pile up.
    await prisma.shopGiftCard.updateMany({
      where: { websiteId, buyerCustomerId: customer.id, state: "PENDING" },
      data: { state: "CANCELLED" },
    });

    const card = await createWithNewCode({
      websiteId,
      clientId: customer.clientId,
      source: "PURCHASE",
      state: "PENDING",
      initialPaise: input.amountPaise,
      balancePaise: 0,
      buyerCustomerId: customer.id,
      buyerName: customer.fullName,
      buyerEmail: customer.email,
      recipientName: input.recipientName.trim(),
      recipientEmail: input.recipientEmail.trim().toLowerCase(),
      message: input.message?.trim() || null,
      sendAt,
      validityMonths: settings.validityMonths,
    });

    let razorpay;
    try {
      razorpay = await createRazorpayOrder(keys, {
        amountPaise: input.amountPaise,
        currency: PAYMENT_CURRENCY,
        receipt: `gc_${card.id.replace(/-/g, "").slice(0, 32)}`,
        notes: { purpose: "shop_gift_card", websiteId, giftCardId: card.id, customerId: customer.id },
      });
    } catch (error) {
      void recordPaymentLog({ websiteId, kind: "order_created", success: false, amountPaise: input.amountPaise, message: `Gift card: ${razorpayErrorMessage(error)}` });
      await prisma.shopGiftCard.update({ where: { id: card.id }, data: { state: "CANCELLED" } });
      throw error;
    }
    await prisma.shopGiftCard.update({ where: { id: card.id }, data: { razorpayOrderId: razorpay.id } });
    void recordPaymentLog({
      websiteId,
      kind: "order_created",
      success: true,
      amountPaise: input.amountPaise,
      razorpayRef: razorpay.id,
      message: `Gift card for ${card.recipientName}: payment started.`,
    });

    const brand = await shopBrand(websiteId);
    const contact = toRazorpayContact(customer.phone);
    return {
      giftCardId: card.id,
      keyId: checkoutKeyOf(keys),
      razorpayOrderId: razorpay.id,
      amountPaise: input.amountPaise,
      currency: PAYMENT_CURRENCY,
      businessName: brand.shopName,
      prefill: { name: customer.fullName, email: customer.email, ...(contact ? { contact } : {}) },
    };
  }

  /** The browser's callback after Razorpay Checkout. */
  async confirm(
    websiteId: string,
    customerId: string,
    proof: { razorpayOrderId: string; razorpayPaymentId: string; razorpaySignature: string },
  ): Promise<Pick<GiftCardView, "id" | "status">> {
    const card = await prisma.shopGiftCard.findFirst({
      where: { websiteId, buyerCustomerId: customerId, razorpayOrderId: proof.razorpayOrderId },
    });
    if (!card) throw new AppError(404, "Gift card not found.", "GIFT_CARD_NOT_FOUND");
    const keys = await shopRazorpayAuth(websiteId);
    if (!keys) throw new AppError(400, "This shop isn't set up to take payments yet.", "PAYMENTS_NOT_CONFIGURED");
    const payment = await verifyCheckoutPayment(
      websiteId,
      keys,
      { id: card.id, razorpayOrderId: card.razorpayOrderId, totalPaise: card.initialPaise, currency: PAYMENT_CURRENCY },
      proof,
    );
    await this.markPaid(card.id, payment.id);
    const after = await prisma.shopGiftCard.findUniqueOrThrow({ where: { id: card.id }, select: { id: true, state: true } });
    return { id: after.id, status: after.state === "SCHEDULED" ? "scheduled" : after.state === "UNDELIVERED" ? "undelivered" : "sent" };
  }

  /** Adds the paid money to the card, then sends it now or leaves it for its date. Safe to call twice. */
  async markPaid(giftCardId: string, razorpayPaymentId: string): Promise<void> {
    const now = new Date();
    const paid = await prisma.$transaction(async (tx) => {
      await lockCard(tx, giftCardId);
      const card = await tx.shopGiftCard.findUnique({ where: { id: giftCardId } });
      // Paid after the shopper gave up on it (a newer attempt cancelled it): still theirs, so honour it.
      if (!card || (card.state !== "PENDING" && card.state !== "CANCELLED") || card.paidAt) return null;
      const updated = await tx.shopGiftCard.update({
        where: { id: card.id },
        data: { state: "SCHEDULED", paidAt: now, razorpayPaymentId },
      });
      await moveBalance(tx, card, { kind: "ISSUE", amountPaise: card.initialPaise, note: "Bought online" });
      return updated;
    });
    if (!paid) return;
    logger.info({ giftCardId, websiteId: paid.websiteId, amountPaise: paid.initialPaise }, "Gift card paid");
    if (paid.sendAt <= now) {
      const result = await giftCardDeliveryService.send(paid.id, "purchase");
      if (result.sent) await giftCardDeliveryService.sendSentReceipt(paid.id);
    } else {
      await giftCardDeliveryService.sendScheduledReceipt(paid);
    }
  }

  /** The shop's Razorpay webhook, for payments that belong to a gift card. Returns false when none matches. */
  async applyWebhook(websiteId: string, event: RazorpayWebhookEvent): Promise<boolean> {
    const payment = event.payload?.payment?.entity;
    if (!payment?.order_id || !payment.id) return false;
    const card = await prisma.shopGiftCard.findFirst({
      where: { websiteId, razorpayOrderId: payment.order_id },
      select: { id: true, state: true },
    });
    if (!card) return false;
    if (event.event === "payment.captured" || event.event === "order.paid") {
      await this.markPaid(card.id, payment.id);
      return true;
    }
    if (event.event === "payment.failed") {
      if (card.state === "PENDING") await prisma.shopGiftCard.update({ where: { id: card.id }, data: { state: "CANCELLED" } });
      return true;
    }
    return false;
  }
}

export const giftCardPurchaseService = new GiftCardPurchaseService();
