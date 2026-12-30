import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { moduleActive, moduleStateSelect } from "../../client-modules/utils/module-state.js";
import { scopeFor } from "../../websites/services/website.service.js";

/** The website, when this user may manage it and its client has the Projects app installed. */
export async function openProjects(websiteId: string, actor: AuthUser) {
  const website = await prisma.website.findFirst({
    where: { id: websiteId, ...scopeFor(actor) },
    select: { id: true, clientId: true, client: { select: moduleStateSelect } },
  });
  if (!website) throw new AppError(404, "Website not found", "WEBSITE_NOT_FOUND");
  if (!moduleActive(website.client, "projects")) {
    throw new AppError(403, "Projects isn't installed. You can install it under Apps.", "PROJECTS_NOT_INSTALLED");
  }
  // Bills, quotations and purchases come from Accounts, when it is installed too.
  return { ...website, accountsOn: moduleActive(website.client, "accounts"), shopOn: moduleActive(website.client, "shop") };
}
