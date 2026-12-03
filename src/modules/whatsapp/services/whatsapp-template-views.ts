import type { TemplateStatus } from "./whatsapp-cloud.client.js";
import { HOSTING_TEMPLATES, type HostingNoticeKind } from "./whatsapp-hosting-templates.js";
import { pickLive, statusOf, type TemplateVersion } from "./whatsapp-template-versions.js";

export type WhatsAppTemplateVersionView = {
  version: number;
  name: string;
  body: string;
  /** Meta's review status (APPROVED, PENDING, REJECTED, …); null = not at Meta (or statuses unknown). */
  status: string | null;
  rejectedReason: string | null;
};

export type WhatsAppTemplateView = {
  kind: HostingNoticeKind;
  label: string;
  placeholders: { key: string; label: string; example: string }[];
  defaultBody: string;
  /** The newest text (what the editor shows). */
  latest: WhatsAppTemplateVersionView;
  /** The version notices send now; null when none is approved. */
  live: WhatsAppTemplateVersionView | null;
};

function versionView(version: TemplateVersion, statuses: TemplateStatus[] | null): WhatsAppTemplateVersionView {
  const status = statuses ? statusOf(statuses, version.name) : null;
  const reason = status?.rejected_reason && status.rejected_reason !== "NONE" ? status.rejected_reason : null;
  return { version: version.version, name: version.name, body: version.body, status: status?.status ?? null, rejectedReason: reason };
}

/** Each notice's newest text and the one that's live. `statuses` is null when WhatsApp isn't connected. */
export function templateViews(all: Map<HostingNoticeKind, TemplateVersion[]>, statuses: TemplateStatus[] | null): WhatsAppTemplateView[] {
  return HOSTING_TEMPLATES.map((def) => {
    const versions = all.get(def.kind) ?? [];
    const live = statuses ? pickLive(versions, statuses) : null;
    return {
      kind: def.kind,
      label: def.label,
      placeholders: def.placeholders,
      defaultBody: def.body,
      latest: versionView(versions.at(-1)!, statuses),
      live: live ? versionView(live, statuses) : null,
    };
  });
}
