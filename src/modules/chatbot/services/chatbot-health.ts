import { WebsiteStatus } from "../../../common/constants/website.js";
import type { AuthUser } from "../../../common/middleware/authenticate.js";
import { prisma } from "../../../config/prisma.js";
import { clientAiKeyService } from "../../client-ai-key/client-ai-key.service.js";
import { ownKeyStatus } from "../../client-ai-key/own-key-status.js";
import { aiBillingService } from "../../wallet/services/ai-billing.service.js";
import { scopeFor } from "../../websites/services/website.service.js";
import type { WebsiteChatbotProblems } from "../chatbot.types.js";
import { chatLimits } from "./chat-limits.js";
import { chatbotProblems, hasEnoughForAi } from "./chatbot-problems.js";
import { knowledgeSyncService } from "./knowledge-sync.service.js";

/** For the dashboard: every live chatbot of the actor's websites that has a problem. */
export async function chatbotProblemsFor(actor: AuthUser): Promise<WebsiteChatbotProblems[]> {
  const websites = await prisma.website.findMany({
    where: {
      ...scopeFor(actor),
      status: WebsiteStatus.PUBLISHED,
      liveVersionId: { not: null },
      client: { chatbotFeatureEnabled: true },
      chatbot: { enabled: true },
    },
    orderBy: { name: "asc" },
    select: { id: true, name: true, clientId: true, chatbot: { select: { dailyMessageLimit: true, knowledgeStatus: true, knowledgeError: true } } },
  });
  if (!websites.length) return [];

  const clientIds = [...new Set(websites.map((website) => website.clientId))];
  const [billing, wallets, keys, failures] = await Promise.all([
    aiBillingService.config(),
    prisma.wallet.findMany({ where: { clientId: { in: clientIds } }, select: { clientId: true, balance: true } }),
    Promise.all(clientIds.map((clientId) => clientAiKeyService.view(clientId))),
    Promise.all(clientIds.map((clientId) => ownKeyStatus.failure(clientId))),
  ]);

  const results = await Promise.all(
    websites.map(async (website) => {
      const index = clientIds.indexOf(website.clientId);
      const ownKey = keys[index].inUse;
      const balance = Number(wallets.find((wallet) => wallet.clientId === website.clientId)?.balance ?? 0);
      const problems = chatbotProblems({
        live: true,
        connectsEnough: hasEnoughForAi(balance, billing.minAiBalance, ownKey),
        ownKeyInUse: ownKey,
        ownKeyFailure: failures[index],
        today: await chatLimits.dailyCount(website.id),
        dailyLimit: website.chatbot?.dailyMessageLimit ?? 500,
        knowledgeStatus: knowledgeSyncService.isRunning(website.id) ? "SYNCING" : (website.chatbot?.knowledgeStatus ?? "IDLE"),
        knowledgeError: website.chatbot?.knowledgeError ?? null,
      });
      return { websiteId: website.id, websiteName: website.name, problems };
    }),
  );
  return results.filter((result) => result.problems.length > 0);
}
