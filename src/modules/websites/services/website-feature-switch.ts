import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { moduleActive, moduleStateSelect } from "../../client-modules/utils/module-state.js";

type SwitchInput = { shopEnabled?: boolean; appointmentsEnabled?: boolean };

/**
 * Checks a website update that turns the shop or appointments on: a website takes either shop orders or
 * appointments, never both, and appointments need the company's feature. Returns the appointments
 * part of the update (the shop part is handled with the rest of the shop settings).
 */
export async function appointmentsSwitch(websiteId: string, input: SwitchInput): Promise<{ appointmentsEnabled?: boolean }> {
  if (!input.shopEnabled && !input.appointmentsEnabled) {
    return input.appointmentsEnabled === undefined ? {} : { appointmentsEnabled: false };
  }
  const website = await prisma.website.findUniqueOrThrow({
    where: { id: websiteId },
    select: { shopEnabled: true, appointmentsEnabled: true, client: { select: { appointmentsFeatureEnabled: true } } },
  });
  const shopAfter = input.shopEnabled ?? website.shopEnabled;
  const appointmentsAfter = input.appointmentsEnabled ?? website.appointmentsEnabled;
  if (shopAfter && appointmentsAfter) {
    throw new AppError(
      409,
      input.appointmentsEnabled
        ? "Turn the shop off first. A website can take shop orders or appointments, not both."
        : "Turn appointments off first. A website can take shop orders or appointments, not both.",
      "SHOP_OR_APPOINTMENTS",
    );
  }
  if (input.appointmentsEnabled && !website.client.appointmentsFeatureEnabled) {
    throw new AppError(
      403,
      "Appointments isn't installed. You can install it under Apps.",
      "APPOINTMENTS_NOT_ALLOWED",
    );
  }
  return input.appointmentsEnabled === undefined ? {} : { appointmentsEnabled: input.appointmentsEnabled };
}

/** POS and Cash on Delivery can only be turned on while the company has them under Apps. */
export async function checkShopExtras(clientId: string, input: { shopPosEnabled?: boolean; shopCodEnabled?: boolean }): Promise<void> {
  if (!input.shopPosEnabled && !input.shopCodEnabled) return;
  const client = await prisma.client.findUniqueOrThrow({ where: { id: clientId }, select: moduleStateSelect });
  const off = input.shopPosEnabled && !moduleActive(client, "shop.pos") ? "POS till" : input.shopCodEnabled && !moduleActive(client, "shop.cod") ? "Cash on Delivery" : null;
  if (off) throw new AppError(403, `${off} is turned off. You can turn it on under Apps.`, "MODULE_OFF");
}
