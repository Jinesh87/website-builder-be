/** Which websites had their sample data cleared on Analytics ("Clear sample data" / "Show sample data"). */
import { prisma } from "../../config/prisma.js";

export async function isSampleHidden(websiteId: string): Promise<boolean> {
  const row = await prisma.searchConsoleSampleHidden.findUnique({ where: { websiteId } }).catch(() => null);
  return row !== null;
}

/** show=false clears the sample for these websites; show=true brings it back. */
export async function setSampleShown(websiteIds: string[], show: boolean): Promise<void> {
  if (websiteIds.length === 0) return;
  if (show) {
    await prisma.searchConsoleSampleHidden.deleteMany({ where: { websiteId: { in: websiteIds } } });
  } else {
    await prisma.searchConsoleSampleHidden.createMany({ data: websiteIds.map((websiteId) => ({ websiteId })), skipDuplicates: true });
  }
}
