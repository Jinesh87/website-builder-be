import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { moduleActive, moduleStateSelect } from "../../client-modules/utils/module-state.js";
import { scopeFor } from "../../websites/services/website.service.js";

/** The website, when this user may manage its shop and the shop is switched on. */
export async function openShopForAdmin(websiteId: string, actor: AuthUser) {
  const website = await prisma.website.findFirst({
    where: { id: websiteId, ...scopeFor(actor) },
    select: { id: true, shopEnabled: true, client: { select: { shopFeatureEnabled: true } } },
  });
  if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  if (!website.client.shopFeatureEnabled) {
    throw new AppError(403, "The shop isn't installed. You can install it under Apps.", "SHOP_NOT_ALLOWED");
  }
  if (!website.shopEnabled) {
    throw new AppError(403, "Turn the shop on before managing orders.", "SHOP_OFF");
  }
  return website;
}

/** Like {@link openShopForAdmin}, and the shop owner has turned the POS till on in shop settings. */
export async function openPosForAdmin(websiteId: string, actor: AuthUser) {
  const website = await openShopForAdmin(websiteId, actor);
  const { shopPosEnabled, client } = await prisma.website.findUniqueOrThrow({
    where: { id: websiteId },
    select: { shopPosEnabled: true, client: { select: moduleStateSelect } },
  });
  if (!moduleActive(client, "shop.pos")) {
    throw new AppError(403, "POS till is turned off. You can turn it on under Apps.", "MODULE_OFF");
  }
  if (!shopPosEnabled) {
    throw new AppError(403, "Turn on POS in the shop settings to sell in store.", "POS_OFF");
  }
  return website;
}

/**
 * Products' stock, purchases and invoice design: open while the client has the Accounts module, with or
 * without a shop, otherwise under the shop's own rules.
 */
export async function openStockForAdmin(websiteId: string, actor: AuthUser, needs: "accounts" | "accounts.stock" = "accounts") {
  const website = await prisma.website.findFirst({
    where: { id: websiteId, ...scopeFor(actor) },
    select: { id: true, clientId: true, logoMediaId: true, client: { select: moduleStateSelect } },
  });
  if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  if (!moduleActive(website.client, needs)) await openShopForAdmin(websiteId, actor);
  return website;
}
