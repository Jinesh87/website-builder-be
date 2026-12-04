/**
 * Thin client for Meta's WhatsApp Cloud API (Graph API). Only what the platform's notices need:
 * send a template message, list templates and create one.
 */
import { AppError } from "../../../common/errors/AppError.js";

/** Graph API versions stay available for about two years; bump when Meta announces the end of this one. */
export const GRAPH_VERSION = "v25.0";
const GRAPH = `https://graph.facebook.com/${GRAPH_VERSION}`;
const TIMEOUT_MS = 15_000;

export type CloudCredentials = { phoneNumberId: string; businessAccountId: string; accessToken: string };

export type TemplateStatus = { name: string; language: string; status: string; category: string; rejected_reason?: string };

type GraphError = { error?: { message?: string; code?: number; error_subcode?: number; error_data?: { details?: string } } };

/** Graph errors as a short sentence; the token itself is never included. */
export function graphErrorMessage(body: unknown, httpStatus: number): string {
  const error = (body as GraphError | null)?.error;
  if (!error) return `WhatsApp API request failed (HTTP ${httpStatus}).`;
  if (error.code === 190) return "The access token is invalid or has expired. Create a new permanent token in Meta Business settings.";
  const detail = error.error_data?.details;
  const text = detail && !error.message?.includes(detail) ? `${error.message} ${detail}` : error.message;
  return `${text ?? "WhatsApp API request failed."}${error.code ? ` (code ${error.code})` : ""}`.slice(0, 300);
}

export async function graph<T>(path: string, token: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${GRAPH}${path}`, {
      method: init.method ?? "GET",
      headers: { authorization: `Bearer ${token}`, ...(init.body ? { "content-type": "application/json" } : {}) },
      body: init.body ? JSON.stringify(init.body) : undefined,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new AppError(502, "Couldn't reach the WhatsApp API. Try again in a moment.", "WHATSAPP_UNREACHABLE");
  }
  const body = (await response.json().catch(() => null)) as unknown;
  if (!response.ok) throw new AppError(502, graphErrorMessage(body, response.status), "WHATSAPP_API_ERROR");
  return body as T;
}

export type TemplateMessage = {
  to: string;
  template: string;
  language: string;
  bodyParams: string[];
  /** Fills the {{1}} of the template's URL button. */
  buttonUrlSuffix?: string;
};

/** Returns Meta's message id ("wamid…"); delivery is reported later on the webhook. */
export async function sendTemplateMessage(creds: CloudCredentials, message: TemplateMessage): Promise<string> {
  const components: unknown[] = [];
  if (message.bodyParams.length) {
    components.push({ type: "body", parameters: message.bodyParams.map((text) => ({ type: "text", text })) });
  }
  if (message.buttonUrlSuffix) {
    components.push({ type: "button", sub_type: "url", index: "0", parameters: [{ type: "text", text: message.buttonUrlSuffix }] });
  }
  const result = await graph<{ messages?: { id: string }[] }>(`/${creds.phoneNumberId}/messages`, creds.accessToken, {
    method: "POST",
    body: {
      messaging_product: "whatsapp",
      to: message.to,
      type: "template",
      template: { name: message.template, language: { code: message.language }, ...(components.length ? { components } : {}) },
    },
  });
  const id = result.messages?.[0]?.id;
  if (!id) throw new AppError(502, "WhatsApp accepted the request but returned no message id.", "WHATSAPP_API_ERROR");
  return id;
}

export async function listTemplates(creds: CloudCredentials): Promise<TemplateStatus[]> {
  const result = await graph<{ data?: TemplateStatus[] }>(
    `/${creds.businessAccountId}/message_templates?fields=name,language,status,category,rejected_reason&limit=500`,
    creds.accessToken,
  );
  return result.data ?? [];
}

export type NewTemplate = {
  name: string;
  language: string;
  category: string;
  body: string;
  bodyExample: string[];
  button: { text: string; url: string; example: string };
};

export async function createTemplate(creds: CloudCredentials, template: NewTemplate): Promise<{ status: string }> {
  return graph<{ status: string }>(`/${creds.businessAccountId}/message_templates`, creds.accessToken, {
    method: "POST",
    body: {
      name: template.name,
      language: template.language,
      category: template.category,
      components: [
        { type: "BODY", text: template.body, ...(template.bodyExample.length ? { example: { body_text: [template.bodyExample] } } : {}) },
        { type: "BUTTONS", buttons: [{ type: "URL", text: template.button.text, url: template.button.url, example: [template.button.example] }] },
      ],
    },
  });
}

/** Checks the phone number ID and token together; returns the number as WhatsApp shows it. */
export async function getPhoneNumber(creds: CloudCredentials): Promise<{ displayPhoneNumber: string; verifiedName: string }> {
  const result = await graph<{ display_phone_number?: string; verified_name?: string }>(
    `/${creds.phoneNumberId}?fields=display_phone_number,verified_name`,
    creds.accessToken,
  );
  return { displayPhoneNumber: result.display_phone_number ?? "", verifiedName: result.verified_name ?? "" };
}
