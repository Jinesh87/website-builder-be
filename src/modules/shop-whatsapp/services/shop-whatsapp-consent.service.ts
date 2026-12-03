/**
 * A shopper's "Send me offers on WhatsApp" choice. Only the shopper can turn it on (Meta requires opt-in for
 * marketing); they turn it off here or by tapping Stop offers / replying STOP.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { toWhatsAppNumber } from "../../whatsapp/services/whatsapp-phone.js";

export type ShopperOffersView = {
  /** The shop sends WhatsApp offers; when false the choice isn't shown. */
  available: boolean;
  optedIn: boolean;
  phone: string | null;
  shopName: string;
};

export type ShopperOffersInput = { optIn: boolean; phone?: string };

class ShopWhatsAppConsentService {
  async get(websiteId: string, customerId: string): Promise<ShopperOffersView> {
    const [config, customer, website] = await Promise.all([
      prisma.shopWhatsAppConfig.findUnique({ where: { websiteId }, select: { enabled: true } }),
      prisma.shopCustomer.findFirst({ where: { id: customerId, websiteId }, select: { whatsappOffers: true, phone: true } }),
      prisma.website.findUnique({ where: { id: websiteId }, select: { name: true } }),
    ]);
    if (!customer) throw new AppError(404, "Account not found", "CUSTOMER_NOT_FOUND");
    return {
      available: Boolean(config?.enabled),
      optedIn: customer.whatsappOffers,
      phone: customer.phone,
      shopName: website?.name ?? "",
    };
  }

  async set(websiteId: string, customerId: string, input: ShopperOffersInput): Promise<ShopperOffersView> {
    const current = await this.get(websiteId, customerId);
    const typedPhone = input.phone?.trim();
    const phone = typedPhone || current.phone;
    if (input.optIn) {
      if (!current.available) throw new AppError(400, "This shop doesn't send WhatsApp offers.", "WHATSAPP_OFFERS_UNAVAILABLE");
      if (!toWhatsAppNumber(phone)) {
        throw new AppError(400, "Add your WhatsApp number first.", "VALIDATION_ERROR", [
          { path: ["phone"], message: "Enter your WhatsApp number" },
        ]);
      }
    }
    const now = new Date();
    await prisma.shopCustomer.update({
      where: { id: customerId },
      data: {
        ...(typedPhone ? { phone: typedPhone } : {}),
        ...(input.optIn === current.optedIn
          ? {}
          : input.optIn
            ? { whatsappOffers: true, whatsappOffersAt: now }
            : { whatsappOffers: false, whatsappOffersStopAt: now }),
      },
    });
    return this.get(websiteId, customerId);
  }
}

export const shopWhatsAppConsentService = new ShopWhatsAppConsentService();
