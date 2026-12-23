import { AppError } from "../../../common/errors/AppError.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { UserRole } from "../../../common/constants/roles.js";
import { logger } from "../../../config/logger.js";
import { prisma } from "../../../config/prisma.js";
import { purgeWebsitePages } from "../../websites/services/purge-website-pages.js";
import type { ModuleChange, ModuleView } from "../types/client-modules.types.js";
import { changeModule, featureColumns, findModule, moduleActive, moduleAllowed, moduleStateSelect, moduleViews } from "../utils/module-state.js";

const visibleTo = (modules: ModuleView[], forClient: boolean) => (forClient ? modules.filter((module) => !module.adminOnly || module.allowed) : modules);

const NOT_FOUND = () => new AppError(404, "Client not found", "CLIENT_NOT_FOUND");

class ClientModulesService {
  /** `forClient`: leaves out "Super Admin only" modules the client wasn't given, so they never see them. */
  async list(clientId: string, forClient = false): Promise<ModuleView[]> {
    const client = await prisma.client.findUnique({ where: { id: clientId }, select: moduleStateSelect });
    if (!client) throw NOT_FOUND();
    return visibleTo(moduleViews(client), forClient);
  }

  /** Installs or removes a module (client and Super Admin), or allows or blocks it (Super Admin only). Data is always kept. */
  async change(clientId: string, key: string, change: ModuleChange, actor: AuthUser): Promise<ModuleView[]> {
    const found = findModule(key);
    if (!found) throw new AppError(404, "Module not found", "MODULE_NOT_FOUND");
    if (change.allowed !== undefined && actor.role !== UserRole.SUPER_ADMIN) {
      throw new AppError(403, "Only an admin can allow or block a module.", "FORBIDDEN");
    }
    const { before, after } = await prisma.$transaction(async (tx) => {
      // Two changes at once must not undo each other.
      await tx.$queryRaw`SELECT id FROM clients WHERE id = ${clientId}::uuid FOR UPDATE`;
      const before = await tx.client.findUnique({ where: { id: clientId }, select: moduleStateSelect });
      if (!before) throw NOT_FOUND();
      // A client mustn't learn of a "Super Admin only" module they weren't given.
      if (actor.role !== UserRole.SUPER_ADMIN && found.module.adminOnly && !moduleAllowed(before, found.module.key)) {
        throw new AppError(404, "Module not found", "MODULE_NOT_FOUND");
      }
      const after = changeModule(before, key, change);
      if (change.installed) {
        if (!moduleAllowed(after, key) || !moduleAllowed(after, found.module.key)) {
          throw new AppError(403, `${(found.submodule ?? found.module).name} isn't available for this account.`, "MODULE_RESTRICTED");
        }
        if (found.submodule && !after.installedModules.includes(found.module.key)) {
          throw new AppError(409, `Install ${found.module.name} first.`, "MODULE_NOT_INSTALLED");
        }
      }
      await tx.client.update({ where: { id: clientId }, data: { ...after, ...featureColumns(after) } });
      return { before, after };
    });
    logger.info({ clientId, actorId: actor.id, module: key, ...change }, "Client module changed");
    if (found.module.onLiveSite && moduleActive(before, key) !== moduleActive(after, key)) await this.refreshLiveSites(clientId);
    return visibleTo(moduleViews(after), actor.role !== UserRole.SUPER_ADMIN);
  }

  /** Shop pages, chat, language switcher and forms are part of the cached live pages. */
  private async refreshLiveSites(clientId: string): Promise<void> {
    const websites = await prisma.website.findMany({ where: { clientId, liveVersionId: { not: null } }, select: { id: true } });
    for (const website of websites) purgeWebsitePages(website.id, "client modules");
  }
}

export const clientModulesService = new ClientModulesService();
