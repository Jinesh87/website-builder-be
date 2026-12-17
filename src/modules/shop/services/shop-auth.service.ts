import { randomUUID } from "node:crypto";
import { mergeCartNote } from "../utils/shop-cart-note.js";
import { markSlotStockLines, onSlotStock } from "./shop-slot-stock.service.js";
import { shopDeliveryService } from "./shop-delivery.service.js";
import { customerLoyalty } from "../../shop-loyalty/services/loyalty-account.service.js";
import { addressPinData } from "../utils/shop-address-pin.js";
import { AppError } from "../../../common/errors/AppError.js";
import { DomainStatus } from "../../../common/constants/website.js";
import { UserStatus } from "../../../common/constants/roles.js";
import type { AuthTokens } from "../../../common/utils/cookies.js";
import { parseDurationMs } from "../../../common/utils/duration.js";
import { hashPassword, sha256, verifyPassword } from "../../../common/utils/hash.js";
import { signShopAccessToken, signShopRefreshToken, verifyShopRefreshToken } from "../../../common/utils/jwt.js";
import { env, isProduction } from "../../../config/env.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { Prisma, type ShopCustomer, type ShopCustomerAddress } from "../../../generated/prisma/client.js";
import { emailService } from "../../email/services/email.service.js";
import { clearLoginLockout, getLoginLockStatus, recordFailedLoginAttempt } from "../../auth/utils/login-lockout.js";
import {
  checkVerificationCode,
  generateVerificationCode,
  getResendCooldownSeconds,
  RESEND_COOLDOWN_SECONDS,
  storeVerificationCode,
  VERIFICATION_CODE_TTL_SECONDS,
  type VerifyCodeResult,
} from "../../auth/utils/verification-code.js";
import { consumeShopPasswordResetToken, createShopPasswordResetToken, SHOP_RESET_TOKEN_TTL_SECONDS } from "../utils/shop-password-reset.js";
import {
  clearPendingShopSignup,
  getPendingShopSignup,
  pendingSignupSubject,
  storePendingShopSignup,
  type PendingShopSignup,
} from "../utils/shop-pending-signup.js";
import { mediaUrl } from "../../media/services/media.service.js";
import { effectiveGst, payableUnitPaise } from "../utils/shop-gst.js";
import type {
  ShopAddToCartInput,
  ShopCartItemSummary,
  ShopWishlistItemSummary,
  ShopCustomerAccountView,
  ShopCustomerAddressInput,
  ShopCustomerAddressView,
  ShopAuthResult,
  ShopProfileUpdateInput,
  ShopCustomerView,
  ShopLoginInput,
  ShopSignupInput,
  ShopVerificationDispatch,
} from "../types/shop-auth.types.js";
import { shopCheckoutService } from "./shop-checkout.service.js";
import { assertPricesShown, hidesPrice } from "../utils/shop-price-request.js";
import { liveSale, saleUnit, type SalePricing } from "../../offers/offer-sale.js";

const dummyPasswordHash = hashPassword(randomUUID());
const MAX_ADDRESSES = 10;

const INVALID_CREDENTIALS = () => new AppError(401, "Email or password is incorrect.", "INVALID_CREDENTIALS");
const INVALID_REFRESH = () => new AppError(401, "Your session has expired. Please log in again.", "INVALID_TOKEN");
const INVALID_RESET = () => new AppError(400, "This reset link is invalid or has expired.", "INVALID_RESET_TOKEN");

function toPublicCustomer(customer: ShopCustomer): ShopCustomerView {
  return {
    id: customer.id,
    websiteId: customer.websiteId,
    email: customer.email,
    fullName: customer.fullName,
    phone: customer.phone,
    emailVerified: customer.emailVerifiedAt !== null,
    createdAt: customer.createdAt.toISOString(),
  };
}

function toAddress(row: ShopCustomerAddress): ShopCustomerAddressView {
  return {
    id: row.id,
    label: row.label,
    fullName: row.fullName,
    phone: row.phone,
    line1: row.line1,
    line2: row.line2,
    city: row.city,
    state: row.state,
    postalCode: row.postalCode,
    country: row.country,
    isDefault: row.isDefault,
    email: row.email,
    lat: row.lat,
    lng: row.lng,
    updatedAt: row.updatedAt.toISOString(),
  };
}

function addressData(input: ShopCustomerAddressInput) {
  return {
    label: input.label?.trim() || null,
    fullName: input.fullName.trim(),
    phone: input.phone.trim(),
    line1: input.line1.trim(),
    line2: input.line2?.trim() || null,
    city: input.city.trim(),
    state: input.state.trim(),
    postalCode: input.postalCode.trim(),
    country: (input.country?.trim() || "IN").toUpperCase(),
    isDefault: input.isDefault === true,
    ...addressPinData(input),
  };
}

function assertCodeAccepted(result: VerifyCodeResult): void {
  if (result === "expired") throw new AppError(400, "The code has expired. Request a new one.", "CODE_EXPIRED");
  if (result === "too_many_attempts") {
    throw new AppError(429, "Too many incorrect attempts. Request a new code.", "CODE_ATTEMPTS_EXCEEDED");
  }
  if (result === "invalid") throw new AppError(400, "The code is incorrect.", "INVALID_CODE");
}

function lockedError(lockedUntil: Date) {
  return new AppError(429, "Too many failed attempts. Try again in 15 minutes.", "LOGIN_LOCKED", {
    lockedUntil: lockedUntil.toISOString(),
  });
}

function lockoutKey(websiteId: string, customerId: string | null, email: string): string {
  return customerId ? `shop:${websiteId}:user:${customerId}` : `shop:${websiteId}:email:${email}`;
}

function siteUrl(subdomain: string, customDomain: string | null): string {
  if (customDomain) return `https://${customDomain}`;
  return `${env.API_PUBLIC_URL}/live/${subdomain}`;
}

type OpenShop = {
  id: string;
  clientId: string;
  subdomain: string;
  name: string;
  customDomain: string | null;
};

export class ShopAuthService {
  private async openShop(websiteId: string): Promise<OpenShop> {
    const website = await prisma.website.findUnique({
      where: { id: websiteId },
      select: {
        id: true,
        clientId: true,
        subdomain: true,
        name: true,
        shopEnabled: true,
        appointmentsEnabled: true,
        client: { select: { shopFeatureEnabled: true, appointmentsFeatureEnabled: true } },
        domains: {
          where: { status: DomainStatus.ACTIVE },
          orderBy: { isPrimary: "desc" },
          select: { hostname: true },
          take: 1,
        },
      },
    });
    const shopOn = website?.shopEnabled && website.client.shopFeatureEnabled;
    const appointmentsOn = website?.appointmentsEnabled && website.client.appointmentsFeatureEnabled;
    if (!website || (!shopOn && !appointmentsOn)) {
      throw new AppError(404, "Shop is not available on this website.", "SHOP_DISABLED");
    }
    return {
      id: website.id,
      clientId: website.clientId,
      subdomain: website.subdomain,
      name: website.name,
      customDomain: website.domains[0]?.hostname ?? null,
    };
  }

  async signup(websiteId: string, input: ShopSignupInput): Promise<ShopVerificationDispatch> {
    const website = await this.openShop(websiteId);
    const email = input.email.toLowerCase();
    const existing = await prisma.shopCustomer.findUnique({
      where: { websiteId_email: { websiteId, email } },
      select: { id: true, status: true },
    });
    if (existing?.status === UserStatus.PENDING_VERIFICATION) {
      // Legacy incomplete signups are not real accounts — drop them so OTP can start fresh.
      await prisma.shopCustomer.delete({ where: { id: existing.id } });
    } else if (existing) {
      throw new AppError(409, "An account with this email already exists.", "EMAIL_TAKEN");
    }

    const pending: PendingShopSignup = {
      websiteId,
      clientId: website.clientId,
      email,
      passwordHash: await hashPassword(input.password),
      fullName: input.fullName.trim(),
      phone: input.phone?.trim() || null,
    };
    await storePendingShopSignup(pending);
    logger.info({ websiteId, email }, "Shop customer signup pending email verification");
    return this.dispatchPendingVerificationCode(pending);
  }

  async resendVerification(websiteId: string, rawEmail: string): Promise<ShopVerificationDispatch> {
    await this.openShop(websiteId);
    const email = rawEmail.toLowerCase();
    const pending = await getPendingShopSignup(websiteId, email);
    if (!pending) {
      return { email, emailSent: true, resendAvailableInSeconds: RESEND_COOLDOWN_SECONDS };
    }
    const subject = pendingSignupSubject(websiteId, email);
    const cooldown = await getResendCooldownSeconds(subject, "shop-signup");
    if (cooldown > 0) {
      throw new AppError(429, `Please wait ${cooldown}s before requesting another code.`, "RESEND_COOLDOWN", {
        retryAfterSeconds: cooldown,
      });
    }
    await storePendingShopSignup(pending);
    return this.dispatchPendingVerificationCode(pending);
  }

  async verifyEmail(websiteId: string, rawEmail: string, code: string): Promise<ShopAuthResult> {
    const website = await this.openShop(websiteId);
    const email = rawEmail.toLowerCase();
    const existing = await prisma.shopCustomer.findUnique({
      where: { websiteId_email: { websiteId, email } },
      select: { id: true, status: true },
    });
    if (existing && existing.status !== UserStatus.PENDING_VERIFICATION) {
      throw new AppError(409, "This email is already verified. Please log in.", "ALREADY_VERIFIED");
    }

    const pending = await getPendingShopSignup(websiteId, email);
    if (!pending) throw new AppError(400, "The code is incorrect.", "INVALID_CODE");

    assertCodeAccepted(await checkVerificationCode(pendingSignupSubject(websiteId, email), code, "shop-signup"));

    let verified: ShopCustomer;
    try {
      if (existing?.status === UserStatus.PENDING_VERIFICATION) {
        verified = await prisma.shopCustomer.update({
          where: { id: existing.id },
          data: {
            passwordHash: pending.passwordHash,
            fullName: pending.fullName,
            phone: pending.phone,
            status: UserStatus.ACTIVE,
            emailVerifiedAt: new Date(),
            lastSignedInAt: new Date(),
          },
        });
      } else {
        verified = await prisma.shopCustomer.create({
          data: {
            websiteId,
            clientId: website.clientId,
            email,
            passwordHash: pending.passwordHash,
            fullName: pending.fullName,
            phone: pending.phone,
            status: UserStatus.ACTIVE,
            emailVerifiedAt: new Date(),
            lastSignedInAt: new Date(),
          },
        });
      }
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        throw new AppError(409, "This email is already verified. Please log in.", "ALREADY_VERIFIED");
      }
      throw error;
    }

    await clearPendingShopSignup(websiteId, email);
    logger.info({ websiteId, customerId: verified.id }, "Shop customer email verified");
    return this.createSession(verified, true);
  }

  async login(websiteId: string, input: ShopLoginInput): Promise<ShopAuthResult> {
    await this.openShop(websiteId);
    const email = input.email.trim().toLowerCase();
    let customer = await prisma.shopCustomer.findUnique({
      where: { websiteId_email: { websiteId, email } },
    });
    // Incomplete (never-verified) rows are not accounts; remove so signup can start clean.
    if (customer?.status === UserStatus.PENDING_VERIFICATION) {
      await prisma.shopCustomer.delete({ where: { id: customer.id } });
      customer = null;
    }

    const lockKey = lockoutKey(websiteId, customer?.id ?? null, email);
    const lock = await getLoginLockStatus(lockKey);
    if (lock.locked) throw lockedError(lock.lockedUntil);

    const pending = customer ? null : await getPendingShopSignup(websiteId, email);
    const passwordHash = customer?.passwordHash ?? pending?.passwordHash ?? (await dummyPasswordHash);
    const passwordOk = await verifyPassword(input.password, passwordHash);
    if ((!customer && !pending) || !passwordOk) {
      const afterFail = await recordFailedLoginAttempt(lockKey);
      if (afterFail.locked) throw lockedError(afterFail.lockedUntil);
      throw INVALID_CREDENTIALS();
    }
    if (pending) {
      throw new AppError(403, "Please verify your email first.", "EMAIL_NOT_VERIFIED", { email: pending.email });
    }
    if (!customer) throw INVALID_CREDENTIALS();
    if (customer.isGuest) {
      throw new AppError(
        403,
        "This email was used for guest checkout. Use the order tracking link from your email, or create an account with a password.",
        "GUEST_ACCOUNT",
      );
    }
    if (customer.status === UserStatus.SUSPENDED) {
      throw new AppError(403, "Your account is suspended. Contact the store.", "ACCOUNT_SUSPENDED");
    }

    await clearLoginLockout(lockKey);
    const updated = await prisma.shopCustomer.update({
      where: { id: customer.id },
      data: { lastSignedInAt: new Date() },
    });
    return this.createSession(updated, Boolean(input.remember));
  }

  async refresh(websiteId: string, rawRefreshToken: string): Promise<ShopAuthResult> {
    let payload;
    try {
      payload = verifyShopRefreshToken(rawRefreshToken);
    } catch {
      throw INVALID_REFRESH();
    }
    if (payload.websiteId !== websiteId) throw INVALID_REFRESH();

    const stored = await prisma.shopCustomerRefreshToken.findUnique({ where: { id: payload.tokenId } });
    if (!stored || stored.tokenHash !== sha256(rawRefreshToken) || stored.customerId !== payload.sub) {
      throw INVALID_REFRESH();
    }
    if (stored.revokedAt) {
      await this.revokeAllSessions(stored.customerId);
      throw INVALID_REFRESH();
    }
    if (stored.expiresAt < new Date()) throw INVALID_REFRESH();

    const customer = await prisma.shopCustomer.findUnique({ where: { id: stored.customerId } });
    if (!customer || customer.websiteId !== websiteId || customer.status !== UserStatus.ACTIVE) {
      await this.revokeAllSessions(stored.customerId);
      throw new AppError(403, "Your account is not active.", "ACCOUNT_INACTIVE");
    }

    await prisma.shopCustomerRefreshToken.updateMany({
      where: { id: stored.id, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return this.createSession(customer, payload.remember);
  }

  async logout(rawRefreshToken: string | undefined): Promise<void> {
    if (!rawRefreshToken) return;
    try {
      const payload = verifyShopRefreshToken(rawRefreshToken);
      await prisma.shopCustomerRefreshToken.updateMany({
        where: { id: payload.tokenId, tokenHash: sha256(rawRefreshToken), revokedAt: null },
        data: { revokedAt: new Date() },
      });
    } catch {
      // nothing to revoke
    }
  }

  async me(websiteId: string, customerId: string): Promise<ShopCustomerView> {
    const customer = await prisma.shopCustomer.findFirst({
      where: { id: customerId, websiteId, status: UserStatus.ACTIVE },
    });
    if (!customer) throw new AppError(401, "Authentication required", "UNAUTHORIZED");
    return toPublicCustomer(customer);
  }

  async account(websiteId: string, customerId: string): Promise<ShopCustomerAccountView> {
    const customer = await this.me(websiteId, customerId);
    const [orders, cartItems, wishlistItems, addresses, cancelUntilStatus, delivery, loyalty] = await Promise.all([
      shopCheckoutService.listCustomerOrders(websiteId, customerId),
      this.listCart(websiteId, customerId),
      this.listWishlist(websiteId, customerId),
      this.listAddresses(websiteId, customerId),
      shopCheckoutService.getCancelUntilStatus(websiteId),
      shopDeliveryService.publicRule(websiteId),
      customerLoyalty(websiteId, customerId),
    ]);
    return { customer, orders, cartItems, wishlistItems, addresses, cancelUntilStatus, delivery, loyalty };
  }

  async listAddresses(websiteId: string, customerId: string): Promise<ShopCustomerAddressView[]> {
    await this.me(websiteId, customerId);
    const rows = await prisma.shopCustomerAddress.findMany({
      where: { websiteId, customerId },
      orderBy: [{ isDefault: "desc" }, { updatedAt: "desc" }],
    });
    return rows.map(toAddress);
  }

  async createAddress(
    websiteId: string,
    customerId: string,
    input: ShopCustomerAddressInput,
  ): Promise<ShopCustomerAddressView[]> {
    const customer = await prisma.shopCustomer.findFirst({
      where: { id: customerId, websiteId, status: UserStatus.ACTIVE },
      select: { id: true, clientId: true },
    });
    if (!customer) throw new AppError(401, "Authentication required", "UNAUTHORIZED");
    const count = await prisma.shopCustomerAddress.count({ where: { customerId: customer.id } });
    if (count >= MAX_ADDRESSES) {
      throw new AppError(409, `You can save up to ${MAX_ADDRESSES} addresses.`, "ADDRESS_LIMIT");
    }
    const data = addressData(input);
    const makeDefault = data.isDefault || count === 0;
    await prisma.$transaction(async (tx) => {
      if (makeDefault) {
        await tx.shopCustomerAddress.updateMany({
          where: { customerId: customer.id, isDefault: true },
          data: { isDefault: false },
        });
      }
      await tx.shopCustomerAddress.create({
        data: {
          websiteId,
          clientId: customer.clientId,
          customerId: customer.id,
          ...data,
          isDefault: makeDefault,
        },
      });
    });
    return this.listAddresses(websiteId, customerId);
  }

  async updateAddress(
    websiteId: string,
    customerId: string,
    addressId: string,
    input: ShopCustomerAddressInput,
  ): Promise<ShopCustomerAddressView[]> {
    await this.me(websiteId, customerId);
    const existing = await prisma.shopCustomerAddress.findFirst({
      where: { id: addressId, websiteId, customerId },
      select: { id: true, isDefault: true },
    });
    if (!existing) throw new AppError(404, "Address not found", "ADDRESS_NOT_FOUND");
    const data = addressData(input);
    const makeDefault = data.isDefault || existing.isDefault;
    await prisma.$transaction(async (tx) => {
      if (makeDefault) {
        await tx.shopCustomerAddress.updateMany({
          where: { customerId, isDefault: true, id: { not: existing.id } },
          data: { isDefault: false },
        });
      }
      await tx.shopCustomerAddress.update({
        where: { id: existing.id },
        data: { ...data, isDefault: makeDefault },
      });
    });
    return this.listAddresses(websiteId, customerId);
  }

  async deleteAddress(websiteId: string, customerId: string, addressId: string): Promise<ShopCustomerAddressView[]> {
    await this.me(websiteId, customerId);
    const existing = await prisma.shopCustomerAddress.findFirst({
      where: { id: addressId, websiteId, customerId },
      select: { id: true, isDefault: true },
    });
    if (!existing) throw new AppError(404, "Address not found", "ADDRESS_NOT_FOUND");
    await prisma.$transaction(async (tx) => {
      await tx.shopCustomerAddress.delete({ where: { id: existing.id } });
      if (existing.isDefault) {
        const next = await tx.shopCustomerAddress.findFirst({
          where: { customerId },
          orderBy: { updatedAt: "desc" },
          select: { id: true },
        });
        if (next) {
          await tx.shopCustomerAddress.update({ where: { id: next.id }, data: { isDefault: true } });
        }
      }
    });
    return this.listAddresses(websiteId, customerId);
  }

  async listCart(websiteId: string, customerId: string): Promise<ShopCartItemSummary[]> {
    await this.me(websiteId, customerId);
    const rows = await prisma.shopCartItem.findMany({
      where: { websiteId, customerId },
      orderBy: { updatedAt: "desc" },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            categoryId: true,
            images: true,
            gstPercent: true,
            priceIncludesGst: true,
            needsDelivery: true,
            website: { select: { shopGstPercent: true, shopPriceIncludesGst: true } },
          },
        },
        variant: { select: { id: true, name: true, pricePaise: true, quantity: true, images: true } },
      },
    });
    const sale = await liveSale(websiteId);
    return markSlotStockLines(websiteId, rows.map((row) => toCartItemSummary(row, sale)));
  }

  async listWishlist(websiteId: string, customerId: string): Promise<ShopWishlistItemSummary[]> {
    await this.me(websiteId, customerId);
    const rows = await prisma.shopWishlistItem.findMany({
      where: { websiteId, customerId, product: { listed: true } },
      orderBy: { updatedAt: "desc" },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            slug: true,
            categoryId: true,
            images: true,
            gstPercent: true,
            priceIncludesGst: true,
            priceMode: true,
            category: { select: { name: true } },
            website: { select: { shopGstPercent: true, shopPriceIncludesGst: true, shopPriceRequest: true } },
          },
        },
        variant: { select: { id: true, name: true, pricePaise: true, images: true } },
      },
    });
    const sale = await liveSale(websiteId);
    return rows.map((row) => toWishlistItemSummary(row, sale));
  }

  async addToWishlist(websiteId: string, customerId: string, variantId: string): Promise<ShopWishlistItemSummary[]> {
    const customer = await prisma.shopCustomer.findFirst({
      where: { id: customerId, websiteId, status: UserStatus.ACTIVE },
      select: { id: true, clientId: true },
    });
    if (!customer) throw new AppError(401, "Authentication required", "UNAUTHORIZED");
    const variant = await prisma.productVariant.findFirst({
      where: { id: variantId, product: { websiteId, listed: true } },
      select: { id: true, productId: true },
    });
    if (!variant) throw new AppError(404, "That variant is no longer available.", "VARIANT_NOT_FOUND");
    await prisma.shopWishlistItem.upsert({
      where: { customerId_variantId: { customerId: customer.id, variantId: variant.id } },
      update: {},
      create: {
        websiteId,
        clientId: customer.clientId,
        customerId: customer.id,
        productId: variant.productId,
        variantId: variant.id,
      },
    });
    return this.listWishlist(websiteId, customerId);
  }

  async removeFromWishlist(websiteId: string, customerId: string, variantId: string): Promise<ShopWishlistItemSummary[]> {
    await this.me(websiteId, customerId);
    const row = await prisma.shopWishlistItem.findFirst({
      where: { websiteId, customerId, variantId },
      select: { id: true },
    });
    if (!row) throw new AppError(404, "That wishlist item was not found.", "WISHLIST_ITEM_NOT_FOUND");
    await prisma.shopWishlistItem.delete({ where: { id: row.id } });
    return this.listWishlist(websiteId, customerId);
  }

  /** Adds a variant to the shopper's cart, or bumps quantity when that line already exists. */
  async addToCart(websiteId: string, customerId: string, input: ShopAddToCartInput): Promise<ShopCartItemSummary[]> {
    const customer = await prisma.shopCustomer.findFirst({
      where: { id: customerId, websiteId, status: UserStatus.ACTIVE },
      select: { id: true, clientId: true },
    });
    if (!customer) throw new AppError(401, "Authentication required", "UNAUTHORIZED");

    const quantity = Math.max(1, Math.min(99, Math.floor(input.quantity ?? 1)));
    const variant = await prisma.productVariant.findFirst({
      where: { id: input.variantId, product: { websiteId } },
      select: {
        id: true,
        name: true,
        pricePaise: true,
        quantity: true,
        productId: true,
        product: { select: { id: true, name: true } },
      },
    });
    if (!variant) throw new AppError(404, "That product is no longer available.", "VARIANT_NOT_FOUND");
    await assertPricesShown(websiteId, [variant.productId]);
    // Out-of-stock variants may still be added; checkout refuses them until restocked.
    const existing = await prisma.shopCartItem.findUnique({
      where: { customerId_variantId: { customerId: customer.id, variantId: variant.id } },
      select: { id: true, quantity: true, note: true },
    });
    const nextQty = Math.min(99, (existing?.quantity ?? 0) + quantity);
    if (variant.quantity > 0 && nextQty > variant.quantity && !(await onSlotStock(websiteId, [variant.productId])).has(variant.productId)) {
      throw new AppError(400, `Only ${variant.quantity} left in stock.`, "INSUFFICIENT_STOCK");
    }

    if (existing) {
      await prisma.shopCartItem.update({ where: { id: existing.id }, data: { quantity: nextQty, note: mergeCartNote(existing.note, input.note) } });
    } else {
      await prisma.shopCartItem.create({
        data: {
          websiteId,
          clientId: customer.clientId,
          customerId: customer.id,
          productId: variant.productId,
          variantId: variant.id,
          quantity,
          note: mergeCartNote(null, input.note),
        },
      });
    }
    return this.listCart(websiteId, customerId);
  }

  async updateCartItem(websiteId: string, customerId: string, itemId: string, quantity: number): Promise<ShopCartItemSummary[]> {
    await this.me(websiteId, customerId);
    const qty = Math.max(1, Math.min(99, Math.floor(quantity)));
    const item = await prisma.shopCartItem.findFirst({
      where: { id: itemId, websiteId, customerId },
      include: { variant: { select: { quantity: true } } },
    });
    if (!item) throw new AppError(404, "That cart item was not found.", "CART_ITEM_NOT_FOUND");
    if (item.variant.quantity > 0 && qty > item.variant.quantity && !(await onSlotStock(websiteId, [item.productId])).has(item.productId)) {
      throw new AppError(400, `Only ${item.variant.quantity} left in stock.`, "INSUFFICIENT_STOCK");
    }
    await prisma.shopCartItem.update({ where: { id: item.id }, data: { quantity: qty } });
    return this.listCart(websiteId, customerId);
  }

  async removeCartItem(websiteId: string, customerId: string, itemId: string): Promise<ShopCartItemSummary[]> {
    await this.me(websiteId, customerId);
    const item = await prisma.shopCartItem.findFirst({
      where: { id: itemId, websiteId, customerId },
      select: { id: true },
    });
    if (!item) throw new AppError(404, "That cart item was not found.", "CART_ITEM_NOT_FOUND");
    await prisma.shopCartItem.delete({ where: { id: item.id } });
    return this.listCart(websiteId, customerId);
  }

  async updateProfile(websiteId: string, customerId: string, input: ShopProfileUpdateInput): Promise<ShopCustomerView> {
    const existing = await prisma.shopCustomer.findFirst({
      where: { id: customerId, websiteId, status: UserStatus.ACTIVE },
      select: { id: true },
    });
    if (!existing) throw new AppError(401, "Authentication required", "UNAUTHORIZED");
    const fullName = input.fullName?.trim();
    const phone = input.phone?.trim();
    const updated = await prisma.shopCustomer.update({
      where: { id: existing.id },
      data: {
        ...(fullName ? { fullName } : {}),
        ...(input.phone !== undefined ? { phone: phone || null } : {}),
      },
    });
    return toPublicCustomer(updated);
  }

  /** A signed-in shopper picks a new password after proving the current one. Other sessions are signed out. */
  async changePassword(websiteId: string, customerId: string, currentPassword: string, newPassword: string): Promise<void> {
    const customer = await prisma.shopCustomer.findFirst({
      where: { id: customerId, websiteId, status: UserStatus.ACTIVE },
      select: { id: true, passwordHash: true },
    });
    if (!customer) throw new AppError(401, "Authentication required", "UNAUTHORIZED");
    if (!(await verifyPassword(currentPassword, customer.passwordHash))) {
      throw new AppError(400, "Your current password is incorrect.", "INVALID_CREDENTIALS");
    }
    const passwordHash = await hashPassword(newPassword);
    await prisma.$transaction([
      prisma.shopCustomer.update({ where: { id: customer.id }, data: { passwordHash } }),
      prisma.shopCustomerRefreshToken.updateMany({ where: { customerId: customer.id, revokedAt: null }, data: { revokedAt: new Date() } }),
    ]);
  }

  async requestPasswordReset(websiteId: string, rawEmail: string): Promise<void> {
    const website = await this.openShop(websiteId);
    const email = rawEmail.toLowerCase();
    const customer = await prisma.shopCustomer.findUnique({
      where: { websiteId_email: { websiteId, email } },
    });
    if (!customer || (customer.status !== UserStatus.ACTIVE && customer.status !== UserStatus.PENDING_VERIFICATION)) {
      return;
    }

    const token = await createShopPasswordResetToken(customer.id);
    const base = siteUrl(website.subdomain, website.customDomain);
    const resetLink = `${base}/login?reset=${encodeURIComponent(token)}`;
    try {
      await emailService.sendPasswordReset({
        to: email,
        fullName: customer.fullName,
        resetLink,
        expiresInMinutes: Math.round(SHOP_RESET_TOKEN_TTL_SECONDS / 60),
      });
    } catch (error) {
      logger.error({ err: error, websiteId, customerId: customer.id }, "Shop password reset email failed");
      if (!isProduction) {
        logger.warn({ resetLink }, "Shop password reset link (development fallback)");
      }
    }
  }

  async resetPassword(websiteId: string, token: string, newPassword: string): Promise<ShopAuthResult> {
    await this.openShop(websiteId);
    const customerId = await consumeShopPasswordResetToken(token);
    if (!customerId) throw INVALID_RESET();

    const existing = await prisma.shopCustomer.findFirst({ where: { id: customerId, websiteId } });
    if (!existing || existing.status === UserStatus.SUSPENDED) throw INVALID_RESET();

    const customer = await prisma.shopCustomer.update({
      where: { id: existing.id },
      data: {
        passwordHash: await hashPassword(newPassword),
        status: UserStatus.ACTIVE,
        emailVerifiedAt: existing.emailVerifiedAt ?? new Date(),
        lastSignedInAt: new Date(),
      },
    });
    await this.revokeAllSessions(customer.id);
    await clearLoginLockout(lockoutKey(websiteId, customer.id, customer.email));
    logger.info({ websiteId, customerId: customer.id }, "Shop customer password reset");
    return this.createSession(customer, false);
  }

  private async dispatchPendingVerificationCode(pending: PendingShopSignup): Promise<ShopVerificationDispatch> {
    const code = generateVerificationCode();
    const subject = pendingSignupSubject(pending.websiteId, pending.email);
    await storeVerificationCode(subject, code, "shop-signup");
    try {
      await emailService.sendVerificationCode({
        to: pending.email,
        fullName: pending.fullName,
        code,
        expiresInMinutes: Math.round(VERIFICATION_CODE_TTL_SECONDS / 60),
      });
    } catch (error) {
      logger.error({ err: error, email: pending.email, websiteId: pending.websiteId }, "Shop verification email failed");
      if (!isProduction) {
        logger.info({ code, email: pending.email }, "Shop verification code (dev fallback)");
      }
    }
    return {
      email: pending.email,
      emailSent: true,
      resendAvailableInSeconds: RESEND_COOLDOWN_SECONDS,
    };
  }

  private async createSession(customer: ShopCustomer, remember: boolean): Promise<ShopAuthResult> {
    const tokens = await this.issueTokens(customer, remember);
    return { customer: toPublicCustomer(customer), tokens, remember };
  }

  private async issueTokens(customer: ShopCustomer, remember: boolean): Promise<AuthTokens> {
    const tokenId = randomUUID();
    const refreshToken = signShopRefreshToken({
      sub: customer.id,
      websiteId: customer.websiteId,
      tokenId,
      remember,
    });
    const accessToken = signShopAccessToken({
      sub: customer.id,
      websiteId: customer.websiteId,
      email: customer.email,
    });
    await prisma.shopCustomerRefreshToken.create({
      data: {
        id: tokenId,
        customerId: customer.id,
        tokenHash: sha256(refreshToken),
        expiresAt: new Date(Date.now() + parseDurationMs(env.JWT_REFRESH_EXPIRES_IN)),
      },
    });
    return { accessToken, refreshToken };
  }

  private async revokeAllSessions(customerId: string): Promise<void> {
    await prisma.shopCustomerRefreshToken.updateMany({
      where: { customerId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}

type CartRow = {
  id: string;
  quantity: number;
  note?: string | null;
  productId: string;
  product: {
    id: string;
    name: string;
    categoryId: string | null;
    images: Prisma.JsonValue;
    gstPercent: number | null;
    priceIncludesGst: boolean | null;
    needsDelivery?: boolean;
    website: { shopGstPercent: number; shopPriceIncludesGst: boolean };
  };
  variant: { id: string; name: string; pricePaise: number; quantity: number; images: Prisma.JsonValue };
};

type WishlistRow = {
  id: string;
  updatedAt: Date;
  productId: string;
  variantId: string;
  product: {
    id: string;
    name: string;
    categoryId: string | null;
    slug: string;
    images: Prisma.JsonValue;
    gstPercent: number | null;
    priceIncludesGst: boolean | null;
    priceMode: string | null;
    website: { shopGstPercent: number; shopPriceIncludesGst: boolean; shopPriceRequest: boolean };
    category: { name: string } | null;
  };
  variant: { id: string; name: string; pricePaise: number; images: Prisma.JsonValue };
};

function firstImageUrl(images: Prisma.JsonValue): string | undefined {
  if (!Array.isArray(images) || images.length === 0) return undefined;
  const first = images[0];
  if (!first || typeof first !== "object" || Array.isArray(first)) return undefined;
  const mediaId = (first as { mediaId?: unknown }).mediaId;
  return typeof mediaId === "string" && mediaId ? mediaUrl(mediaId) : undefined;
}

function toCartItemSummary(row: CartRow, sale: SalePricing): ShopCartItemSummary {
  const gst = effectiveGst(row.product, row.product.website);
  const price = saleUnit(sale, { id: row.productId, categoryId: row.product.categoryId }, row.variant.pricePaise, (paise) => payableUnitPaise(paise, gst));
  return {
    id: row.id,
    productId: row.productId,
    variantId: row.variant.id,
    productName: row.product.name,
    variantName: row.variant.name,
    quantity: row.quantity,
    ...price,
    imageUrl: firstImageUrl(row.variant.images) ?? firstImageUrl(row.product.images),
    outOfStock: row.variant.quantity <= 0,
    needsDelivery: row.product.needsDelivery !== false,
    ...(row.note ? { note: row.note } : {}),
  };
}

function toWishlistItemSummary(row: WishlistRow, sale: SalePricing): ShopWishlistItemSummary {
  const hidden = hidesPrice(row.product, row.product.website);
  const gst = effectiveGst(row.product, row.product.website);
  // A hidden price stays hidden (0) and never shows a sale.
  const price = hidden
    ? { pricePaise: 0 }
    : saleUnit(sale, { id: row.productId, categoryId: row.product.categoryId }, row.variant.pricePaise, (paise) => payableUnitPaise(paise, gst));
  return {
    id: row.id,
    productId: row.productId,
    variantId: row.variantId,
    productName: row.product.name,
    variantName: row.variant.name,
    productSlug: row.product.slug,
    categoryName: row.product.category?.name ?? "",
    ...price,
    imageUrl:
      firstImageUrl(row.product.images) ??
      firstImageUrl(row.variant.images),
    ...(hidden ? { priceOnRequest: true as const } : {}),
    addedAt: row.updatedAt.toISOString(),
  };
}

export const shopAuthService = new ShopAuthService();
