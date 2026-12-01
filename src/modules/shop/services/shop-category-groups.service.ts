import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { openShopForAdmin } from "./shop-admin-access.js";
import { purgeShopPages } from "./shop-cache.js";

/**
 * Shows or hides a whole category group (e.g. "Fresh meat") on the live site by switching every
 * category in it. A group with no visible category drops out of the menu and tiles on its own.
 */
export async function setCategoryGroupVisible(
  websiteId: string,
  group: string,
  visible: boolean,
  actor: AuthUser,
): Promise<{ updated: number }> {
  await openShopForAdmin(websiteId, actor);
  const { count } = await prisma.shopCategory.updateMany({
    where: { websiteId, group: { equals: group.trim(), mode: "insensitive" } },
    data: { visible },
  });
  purgeShopPages(websiteId);
  return { updated: count };
}
