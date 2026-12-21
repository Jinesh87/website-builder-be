import { AppError } from "../../../common/errors/AppError.js";
import { moduleActive, moduleStateSelect } from "../../client-modules/utils/module-state.js";
import { prisma } from "../../../config/prisma.js";
import { listDeliverySlots, parseDeliverySlots, type DeliverySlotOption } from "../utils/shop-delivery-slots.js";
import { giftCardSettingsService } from "../../shop-gift-cards/services/gift-card-settings.service.js";
import { readDeliveryAreas, type ShopDeliveryArea } from "../utils/shop-delivery-areas.js";

export type ShopCheckoutOptions = {
  /** Shoppers may choose Cash on Delivery. */
  cod: boolean;
  /** Bookable and closed slots from today; null when the shop has no delivery slots. */
  deliverySlots: DeliverySlotOption[] | null;
  /** First slot still open, for "Next delivery" banners. */
  nextSlot: DeliverySlotOption | null;
  /** Areas for the "Deliver to" picker; empty = picker off. */
  areas: ShopDeliveryArea[];
  /** The shop accepts gift cards at checkout. */
  giftCards: boolean;
};

/** Public: what the checkout should offer right now (COD, delivery slots). */
export async function getShopCheckoutOptions(websiteId: string, now = new Date()): Promise<ShopCheckoutOptions> {
  const website = await prisma.website.findUnique({
    where: { id: websiteId },
    select: {
      shopEnabled: true,
      shopCodEnabled: true,
      shopDeliverySlots: true,
      shopDeliveryAreas: true,
      client: { select: { shopFeatureEnabled: true, ...moduleStateSelect } },
    },
  });
  if (!website?.shopEnabled || !website.client.shopFeatureEnabled) {
    throw new AppError(404, "Shop is not available on this website.", "SHOP_DISABLED");
  }
  const config = parseDeliverySlots(website.shopDeliverySlots);
  const deliverySlots = config ? listDeliverySlots(config, now) : null;
  return {
    cod: website.shopCodEnabled && moduleActive(website.client, "shop.cod"),
    deliverySlots,
    nextSlot: deliverySlots?.find((slot) => slot.available) ?? null,
    areas: readDeliveryAreas(website.shopDeliveryAreas),
    giftCards: Boolean(await giftCardSettingsService.active(websiteId)),
  };
}
