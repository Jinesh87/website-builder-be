import { createHash, randomBytes } from "node:crypto";
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { moduleActive, moduleStateSelect } from "../../client-modules/utils/module-state.js";
import { moduleOff } from "../../client-modules/services/require-module.js";
import type { ConnectKeyView } from "../types/production.types.js";

/** Connect codes start with this, so people (and the extension) can tell them apart. */
export const CONNECT_CODE_PREFIX = "skq_";
const MAX_KEYS = 20;
/** lastUsedAt is written at most this often. */
const TOUCH_MS = 5 * 60 * 1000;

const hash = (code: string) => createHash("sha256").update(code).digest("hex");

export type ConnectedSite = {
  keyId: string;
  createdById: string | null;
  website: { id: string; clientId: string; name: string; subdomain: string; logoMediaId: string | null };
};

/** The codes that let the SketchUp extension upload to one website's SketchUp QR. */
class ConnectKeysService {
  async list(websiteId: string): Promise<ConnectKeyView[]> {
    const keys = await prisma.productionConnectKey.findMany({ where: { websiteId }, orderBy: { createdAt: "desc" } });
    return keys.map((key) => ({
      id: key.id,
      name: key.name,
      hint: key.hint,
      lastUsedAt: key.lastUsedAt?.toISOString() ?? null,
      createdAt: key.createdAt.toISOString(),
    }));
  }

  /** Makes a code. It is only returned now; afterwards only its last characters are shown. */
  async create(websiteId: string, clientId: string, name: string, actorId: string): Promise<{ code: string; keys: ConnectKeyView[] }> {
    if ((await prisma.productionConnectKey.count({ where: { websiteId } })) >= MAX_KEYS) {
      throw new AppError(409, `You can have up to ${MAX_KEYS} connect codes. Remove ones you no longer use.`, "PRODUCTION_KEYS_FULL");
    }
    const code = `${CONNECT_CODE_PREFIX}${randomBytes(24).toString("base64url")}`;
    await prisma.productionConnectKey.create({
      data: { websiteId, clientId, name: name.trim(), tokenHash: hash(code), hint: code.slice(-4), createdById: actorId },
    });
    return { code, keys: await this.list(websiteId) };
  }

  async remove(websiteId: string, keyId: string): Promise<ConnectKeyView[]> {
    const removed = await prisma.productionConnectKey.deleteMany({ where: { id: keyId, websiteId } });
    if (!removed.count) throw new AppError(404, "Connect code not found", "PRODUCTION_KEY_NOT_FOUND");
    return this.list(websiteId);
  }

  /** The website a code connects to; refused when the code is wrong or SketchUp QR is turned off. */
  async resolve(code: string): Promise<ConnectedSite> {
    const key = code.startsWith(CONNECT_CODE_PREFIX)
      ? await prisma.productionConnectKey.findUnique({
          where: { tokenHash: hash(code) },
          include: {
            website: {
              select: { id: true, clientId: true, name: true, subdomain: true, logoMediaId: true, client: { select: moduleStateSelect } },
            },
          },
        })
      : null;
    if (!key) {
      throw new AppError(401, "This connect code isn't valid. Make a new one under SketchUp QR in your website dashboard.", "PRODUCTION_KEY_INVALID");
    }
    if (!moduleActive(key.website.client, "production")) throw moduleOff("production");
    if (!key.lastUsedAt || Date.now() - key.lastUsedAt.getTime() > TOUCH_MS) {
      await prisma.productionConnectKey.update({ where: { id: key.id }, data: { lastUsedAt: new Date() } });
    }
    const { id, clientId, name, subdomain, logoMediaId } = key.website;
    return { keyId: key.id, createdById: key.createdById, website: { id, clientId, name, subdomain, logoMediaId } };
  }
}

export const connectKeysService = new ConnectKeysService();
