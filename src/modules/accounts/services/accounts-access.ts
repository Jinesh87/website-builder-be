import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { scopeFor } from "../../websites/services/website.service.js";

/** The website, when this user may manage it and the Super Admin gave the company Accounts. No shop is needed. */
export async function openAccounts(websiteId: string, actor: AuthUser) {
  const website = await prisma.website.findFirst({
    where: { id: websiteId, ...scopeFor(actor) },
    select: {
      id: true,
      clientId: true,
      name: true,
      businessName: true,
      gstin: true,
      address: true,
      contactPhone: true,
      contactEmail: true,
      shopEnabled: true,
      shopGstPercent: true,
      shopPriceIncludesGst: true,
      client: { select: { businessName: true, accountsFeatureEnabled: true, shopFeatureEnabled: true } },
    },
  });
  if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  if (!website.client.accountsFeatureEnabled) {
    throw new AppError(403, "Accounts isn't installed. You can install it under Apps.", "ACCOUNTS_NOT_ALLOWED");
  }
  return website;
}

export type AccountsWebsite = Awaited<ReturnType<typeof openAccounts>>;
