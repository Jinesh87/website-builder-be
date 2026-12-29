import { AppError } from "../../../common/errors/AppError.js";
import { DomainStatus } from "../../../generated/prisma/client.js";
import { env } from "../../../config/env.js";
import { prisma } from "../../../config/prisma.js";
import { moduleActive, moduleStateSelect } from "../../client-modules/utils/module-state.js";

export const ROOMS_MODULE = "rooms";

export type RoomSite = { id: string; clientId: string; name: string; baseUrl: string };

/** A website whose client has Room booking installed; anything else is "not found" for guests. */
export async function openRoomSite(websiteId: string): Promise<RoomSite> {
  const website = await prisma.website.findUnique({
    where: { id: websiteId },
    select: {
      id: true,
      clientId: true,
      name: true,
      businessName: true,
      subdomain: true,
      client: { select: moduleStateSelect },
      domains: { where: { status: DomainStatus.ACTIVE }, orderBy: { isPrimary: "desc" }, select: { hostname: true }, take: 1 },
    },
  });
  if (!website || !moduleActive(website.client, ROOMS_MODULE)) {
    throw new AppError(404, "Room booking isn't available on this website.", "ROOMS_OFF");
  }
  const host = website.domains[0]?.hostname;
  const baseUrl = host ? `https://${host}` : `${env.API_PUBLIC_URL}/live/${website.subdomain}`;
  return { id: website.id, clientId: website.clientId, name: website.businessName || website.name, baseUrl };
}
