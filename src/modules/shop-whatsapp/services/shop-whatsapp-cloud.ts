/**
 * The Graph API calls only shop offers need: images (a sample for the template review, and the photo on each
 * offer) and creating a template with an image header and two buttons.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { GRAPH_VERSION, graph, graphErrorMessage, type CloudCredentials } from "../../whatsapp/services/whatsapp-cloud.client.js";

const GRAPH = `https://graph.facebook.com/${GRAPH_VERSION}`;
const UPLOAD_TIMEOUT_MS = 30_000;

export type ShopCloudCredentials = CloudCredentials & { appId: string };

export type WhatsAppImage = { buffer: Buffer; mimeType: "image/jpeg" | "image/png" };

async function upload<T>(url: string, init: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, { ...init, signal: AbortSignal.timeout(UPLOAD_TIMEOUT_MS) });
  } catch {
    throw new AppError(502, "Couldn't reach the WhatsApp API. Try again in a moment.", "WHATSAPP_UNREACHABLE");
  }
  const body = (await response.json().catch(() => null)) as unknown;
  if (!response.ok) throw new AppError(502, graphErrorMessage(body, response.status), "WHATSAPP_API_ERROR");
  return body as T;
}

/** Uploads a photo to the shop's number; the id goes in the offer's image header. Ids last 30 days. */
export async function uploadMessageImage(creds: CloudCredentials, image: WhatsAppImage): Promise<string> {
  const form = new FormData();
  form.append("messaging_product", "whatsapp");
  form.append("type", image.mimeType);
  form.append("file", new Blob([new Uint8Array(image.buffer)], { type: image.mimeType }), image.mimeType === "image/png" ? "offer.png" : "offer.jpg");
  const result = await upload<{ id?: string }>(`${GRAPH}/${creds.phoneNumberId}/media`, {
    method: "POST",
    headers: { authorization: `Bearer ${creds.accessToken}` },
    body: form,
  });
  if (!result.id) throw new AppError(502, "WhatsApp didn't return an id for the photo.", "WHATSAPP_API_ERROR");
  return result.id;
}

/** Meta's resumable upload: returns the handle a template's sample header image needs. */
export async function uploadTemplateSample(creds: ShopCloudCredentials, image: WhatsAppImage): Promise<string> {
  const query = new URLSearchParams({
    file_name: image.mimeType === "image/png" ? "sample.png" : "sample.jpg",
    file_length: String(image.buffer.length),
    file_type: image.mimeType,
  });
  const session = await upload<{ id?: string }>(`${GRAPH}/${creds.appId}/uploads?${query}`, {
    method: "POST",
    headers: { authorization: `Bearer ${creds.accessToken}` },
  });
  if (!session.id) throw new AppError(502, "WhatsApp didn't start the image upload.", "WHATSAPP_API_ERROR");
  const result = await upload<{ h?: string }>(`${GRAPH}/${session.id}`, {
    method: "POST",
    headers: { authorization: `OAuth ${creds.accessToken}`, file_offset: "0" },
    body: new Uint8Array(image.buffer),
  });
  if (!result.h) throw new AppError(502, "WhatsApp didn't accept the sample image.", "WHATSAPP_API_ERROR");
  return result.h;
}

export async function createTemplateWithComponents(
  creds: CloudCredentials,
  template: { name: string; language: string; category: string; components: unknown[] },
): Promise<{ id?: string; status?: string }> {
  return graph(`/${creds.businessAccountId}/message_templates`, creds.accessToken, { method: "POST", body: template });
}

/** The app ID and token belong together: the token's app must be the one pasted. */
export async function checkAppId(creds: ShopCloudCredentials): Promise<void> {
  await graph(`/${creds.appId}?fields=id`, creds.accessToken).catch(() => {
    throw new AppError(400, "The App ID doesn't match this access token. Copy it from the Meta app's dashboard.", "WHATSAPP_APP_MISMATCH");
  });
}

/** Sends a template with ready-made `components` (image headers, carousel cards); returns Meta's message id. */
export async function sendTemplateComponents(
  creds: CloudCredentials,
  message: { to: string; template: string; language: string; components: unknown[] },
): Promise<string> {
  const result = await graph<{ messages?: { id: string }[] }>(`/${creds.phoneNumberId}/messages`, creds.accessToken, {
    method: "POST",
    body: {
      messaging_product: "whatsapp",
      to: message.to,
      type: "template",
      template: { name: message.template, language: { code: message.language }, components: message.components },
    },
  });
  const id = result.messages?.[0]?.id;
  if (!id) throw new AppError(502, "WhatsApp accepted the request but returned no message id.", "WHATSAPP_API_ERROR");
  return id;
}
