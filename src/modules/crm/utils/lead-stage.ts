/**
 * Lead stages and the old enquiry status they match. The simple Enquiries page (CRM app not installed) still reads
 * and writes `status`, so the two are always kept in step: whichever one changes, the other follows.
 */
import type { ContactInquiryStatus, LeadStage } from "../../../generated/prisma/enums.js";

export const LEAD_STAGES = ["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL_SENT", "NEGOTIATION", "WON", "LOST", "ON_HOLD", "SPAM"] as const;
export const LEAD_SOURCES = ["WEBSITE", "WHATSAPP", "PHONE", "EMAIL", "SOCIAL_MEDIA", "MANUAL"] as const;
export const LEAD_ORIGINS = ["CONTACT_FORM", "QUOTE_REQUEST", "PRICE_REQUEST", "MANUAL", "WHATSAPP"] as const;
export const LEAD_PRIORITIES = ["HIGH", "MEDIUM", "LOW"] as const;

/** Leads still being worked on (not won, lost or spam). */
export const OPEN_STAGES: LeadStage[] = ["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL_SENT", "NEGOTIATION", "ON_HOLD"];

export const STAGE_LABEL: Record<LeadStage, string> = {
  NEW: "New",
  CONTACTED: "Contacted",
  QUALIFIED: "Qualified",
  PROPOSAL_SENT: "Proposal sent",
  NEGOTIATION: "Negotiation",
  WON: "Won",
  LOST: "Lost",
  ON_HOLD: "On hold",
  SPAM: "Spam",
};

/** The old status a stage shows as on the simple Enquiries page. */
export function statusForStage(stage: LeadStage): ContactInquiryStatus {
  if (stage === "NEW") return "NEW";
  if (stage === "SPAM") return "SPAM";
  if (stage === "WON" || stage === "LOST") return "RESOLVED";
  return "IN_PROGRESS";
}

/** The stage after someone changes the old status: unchanged when the stage already means that status. */
export function stageForStatus(current: LeadStage, status: ContactInquiryStatus): LeadStage {
  if (statusForStage(current) === status) return current;
  if (status === "NEW") return "NEW";
  if (status === "SPAM") return "SPAM";
  if (status === "RESOLVED") return "WON";
  return "CONTACTED";
}
