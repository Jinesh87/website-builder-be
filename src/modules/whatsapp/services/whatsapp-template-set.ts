/**
 * A set of WhatsApp message templates a feature sends from a website's own number (appointments, room bookings):
 * Meta's review status of each, and submitting the ones Meta doesn't have yet. Utility category, a body and a
 * footer, no buttons, so one set works for every website on the account.
 */
import { graph, listTemplates, type CloudCredentials } from "./whatsapp-cloud.client.js";

export type TemplateStatus = "NOT_SUBMITTED" | "APPROVED" | "PENDING" | "REJECTED" | "PAUSED" | "DISABLED" | "UNKNOWN";
export type TemplateDef = { name: string; label: string; body: string };
export type TemplateView<K extends string> = TemplateDef & { kind: K; status: TemplateStatus; rejectedReason: string | null };
export type TemplateSet<K extends string> = { language: string; footer: string; example: string[]; templates: Record<K, TemplateDef> };

const KNOWN = new Set<TemplateStatus>(["APPROVED", "PENDING", "REJECTED", "PAUSED", "DISABLED"]);

export async function templateStatuses<K extends string>(creds: CloudCredentials, set: TemplateSet<K>): Promise<TemplateView<K>[]> {
  const onMeta = await listTemplates(creds);
  return (Object.keys(set.templates) as K[]).map((kind) => {
    const template = set.templates[kind];
    const found = onMeta.find((item) => item.name === template.name && item.language === set.language);
    const status: TemplateStatus = !found ? "NOT_SUBMITTED" : KNOWN.has(found.status as TemplateStatus) ? (found.status as TemplateStatus) : "UNKNOWN";
    return { kind, ...template, status, rejectedReason: found?.rejected_reason && found.rejected_reason !== "NONE" ? found.rejected_reason : null };
  });
}

/** Sends every template of the set that Meta doesn't have yet for review; returns how many were sent. */
export async function submitMissingTemplates<K extends string>(creds: CloudCredentials, set: TemplateSet<K>): Promise<number> {
  const current = await templateStatuses(creds, set);
  let submitted = 0;
  for (const template of current.filter((item) => item.status === "NOT_SUBMITTED")) {
    await graph(`/${creds.businessAccountId}/message_templates`, creds.accessToken, {
      method: "POST",
      body: {
        name: template.name,
        language: set.language,
        category: "UTILITY",
        components: [
          { type: "BODY", text: template.body, example: { body_text: [set.example] } },
          { type: "FOOTER", text: set.footer },
        ],
      },
    });
    submitted += 1;
  }
  return submitted;
}
