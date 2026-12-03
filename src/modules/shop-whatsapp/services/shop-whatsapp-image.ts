/**
 * Product photos for WhatsApp. WhatsApp image headers take JPEG or PNG up to 5 MB; shops often upload WebP,
 * AVIF or very large photos, so those are redrawn as a JPEG (at most 1200 px wide) in headless Chrome.
 */
import { openBrowser } from "../../../common/browser.js";
import { readObject } from "../../../common/storage/object-storage.js";
import { prisma } from "../../../config/prisma.js";
import type { WhatsAppImage } from "./shop-whatsapp-cloud.js";

const MAX_BYTES = 5 * 1024 * 1024;
const MAX_WIDTH = 1200;

/** The first photo's media id: the product's own photos first, then its variants'. */
export function firstImageId(product: { images: unknown; variants?: { images: unknown }[] }): string | null {
  for (const list of [product.images, ...(product.variants ?? []).map((variant) => variant.images)]) {
    const first = Array.isArray(list) ? (list as { mediaId?: unknown }[]).find((image) => typeof image?.mediaId === "string") : null;
    if (first) return first.mediaId as string;
  }
  return null;
}

async function redrawAsJpeg(buffer: Buffer, mimeType: string): Promise<Buffer> {
  const browser = await openBrowser(["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"]);
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: MAX_WIDTH, height: MAX_WIDTH });
    await page.setContent(
      `<body style="margin:0;background:#fff"><img id="p" style="display:block;max-width:${MAX_WIDTH}px" src="data:${mimeType};base64,${buffer.toString("base64")}"></body>`,
      { waitUntil: "load", timeout: 20_000 },
    );
    const image = await page.$("#p");
    const box = await image?.boundingBox();
    if (!image || !box || box.width < 2 || box.height < 2) throw new Error("Photo couldn't be read");
    return Buffer.from(await image.screenshot({ type: "jpeg", quality: 85 }));
  } finally {
    await browser.close();
  }
}

/** The photo ready for WhatsApp, or null when the media is missing or isn't a photo Chrome can draw. */
export async function whatsappImageFromMedia(mediaId: string, clientId: string): Promise<WhatsAppImage | null> {
  const media = await prisma.mediaFile.findFirst({
    where: { id: mediaId, clientId },
    select: { storageKey: true, mimeType: true },
  });
  if (!media?.mimeType.startsWith("image/")) return null;
  const buffer = await readObject(media.storageKey).catch(() => null);
  if (!buffer) return null;
  if ((media.mimeType === "image/jpeg" || media.mimeType === "image/png") && buffer.length <= MAX_BYTES) {
    return { buffer, mimeType: media.mimeType };
  }
  try {
    const jpeg = await redrawAsJpeg(buffer, media.mimeType);
    return jpeg.length <= MAX_BYTES ? { buffer: jpeg, mimeType: "image/jpeg" } : null;
  } catch {
    return null;
  }
}
