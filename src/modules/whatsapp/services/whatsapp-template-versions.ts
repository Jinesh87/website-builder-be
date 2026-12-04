/**
 * Versions of each hosting notice's WhatsApp text. Version 1 is the built-in text; a Super Admin's edit
 * becomes version 2, 3, … and is submitted to Meta under its own name. Notices use the newest version
 * Meta approved, so an edit in review (or rejected) never stops them. "Reset to default" retires the edits.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { env } from "../../../config/env.js";
import { prisma } from "../../../config/prisma.js";
import { createTemplate, listTemplates, type CloudCredentials, type NewTemplate, type TemplateStatus } from "./whatsapp-cloud.client.js";
import {
  HOSTING_TEMPLATES,
  WHATSAPP_BUTTON_TEXT,
  WHATSAPP_TEMPLATE_CATEGORY,
  WHATSAPP_TEMPLATE_LANGUAGE,
  compileBody,
  exampleValues,
  hostingButtonSuffix,
  hostingButtonUrl,
  paramsFor,
  templateDef,
  validateBody,
  type HostingNoticeKind,
} from "./whatsapp-hosting-templates.js";

export type TemplateVersion = { version: number; name: string; body: string; createdAt: Date | null };

/** The Meta template for a version: compiled body, example values and the "Open hosting" button. */
export function metaTemplate(kind: HostingNoticeKind, name: string, body: string): NewTemplate {
  return {
    name,
    language: WHATSAPP_TEMPLATE_LANGUAGE,
    category: WHATSAPP_TEMPLATE_CATEGORY,
    body: compileBody(body).metaBody,
    bodyExample: paramsFor(body, exampleValues(kind)),
    button: {
      text: WHATSAPP_BUTTON_TEXT,
      url: hostingButtonUrl(env.FRONTEND_URL),
      example: `${env.FRONTEND_URL}/websites/${hostingButtonSuffix("3f2b9c1e-website")}`,
    },
  };
}

export function statusOf(statuses: TemplateStatus[], name: string): TemplateStatus | null {
  return statuses.find((item) => item.name === name && item.language === WHATSAPP_TEMPLATE_LANGUAGE) ?? null;
}

/** The version notices use: the newest one Meta approved. Null when none is approved yet. */
export function pickLive(versions: TemplateVersion[], statuses: TemplateStatus[]): TemplateVersion | null {
  return [...versions].sort((a, b) => b.version - a.version).find((item) => statusOf(statuses, item.name)?.status === "APPROVED") ?? null;
}

class WhatsAppTemplateVersions {
  /** Version 1 plus the admin's edits that weren't reset, oldest first. */
  async versions(kind: HostingNoticeKind): Promise<TemplateVersion[]> {
    return (await this.allVersions()).get(kind) ?? [];
  }

  async allVersions(): Promise<Map<HostingNoticeKind, TemplateVersion[]>> {
    const rows = await prisma.whatsAppTemplateVersion.findMany({ where: { retiredAt: null }, orderBy: { version: "asc" } });
    return new Map(
      HOSTING_TEMPLATES.map((def) => [
        def.kind,
        [
          { version: 1, name: def.name, body: def.body, createdAt: null },
          ...rows.filter((row) => row.kind === def.kind).map(({ version, name, body, createdAt }) => ({ version, name, body, createdAt })),
        ],
      ]),
    );
  }

  /** Which version each notice sends right now (one call to Meta). */
  async liveVersions(creds: CloudCredentials): Promise<Map<HostingNoticeKind, TemplateVersion | null>> {
    const [all, statuses] = await Promise.all([this.allVersions(), listTemplates(creds)]);
    return new Map([...all].map(([kind, versions]) => [kind, pickLive(versions, statuses)]));
  }

  /** Submits the edited text to Meta as the next version; it starts sending once Meta approves it. */
  async saveEdit(creds: CloudCredentials, kind: HostingNoticeKind, rawBody: string): Promise<TemplateVersion> {
    const body = rawBody.trim().replace(/\r\n/g, "\n");
    const problem = validateBody(kind, body);
    if (problem) throw new AppError(400, problem, "VALIDATION_ERROR", [{ path: ["body"], message: problem }]);
    const current = await this.versions(kind);
    if (current.at(-1)?.body === body) throw new AppError(400, "That's the text already submitted.", "TEMPLATE_UNCHANGED");

    // Retired versions keep their numbers: Meta won't take a name again for a while after it's deleted.
    const latest = await prisma.whatsAppTemplateVersion.aggregate({ where: { kind }, _max: { version: true } });
    const version = Math.max(latest._max.version ?? 1, 1) + 1;
    const name = `${templateDef(kind).name}_v${version}`;
    await createTemplate(creds, metaTemplate(kind, name, body));
    const row = await prisma.whatsAppTemplateVersion.create({ data: { kind, version, name, body } });
    return { version: row.version, name: row.name, body: row.body, createdAt: row.createdAt };
  }

  /**
   * Submits every current version Meta doesn't have yet (on a new WhatsApp account that's all six built-in
   * texts). Review usually takes minutes, sometimes up to a day.
   */
  async submitMissing(creds: CloudCredentials): Promise<{ submitted: string[]; failed: { name: string; error: string }[] }> {
    const [all, statuses] = await Promise.all([this.allVersions(), listTemplates(creds)]);
    const submitted: string[] = [];
    const failed: { name: string; error: string }[] = [];
    for (const [kind, versions] of all) {
      const missing = versions.filter((item) => !statusOf(statuses, item.name));
      for (const item of missing) {
        try {
          await createTemplate(creds, metaTemplate(kind, item.name, item.body));
          submitted.push(item.name);
        } catch (error) {
          failed.push({ name: item.name, error: error instanceof Error ? error.message : "Failed" });
        }
      }
    }
    return { submitted, failed };
  }

  /** Back to the built-in text (version 1). It must be approved at Meta for the notice to send. */
  async reset(kind: HostingNoticeKind): Promise<void> {
    await prisma.whatsAppTemplateVersion.updateMany({ where: { kind, retiredAt: null }, data: { retiredAt: new Date() } });
  }
}

export const whatsappTemplateVersions = new WhatsAppTemplateVersions();
