/**
 * "Convert to customer": a lead becomes an Accounts customer of its website. Before adding anyone, customers with
 * the same phone or email (saved ones and website shoppers) are offered, so nobody is added twice.
 */
import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { AccountsPartyKind } from "../../../generated/prisma/client.js";
import { accountsPartiesService, partyData } from "../../accounts/services/accounts-parties.service.js";
import { formatEnquiryReferenceId } from "../../contact/enquiry.service.js";
import type { CrmActor, CustomerChoice, CustomerMatches, LeadView } from "../types/crm.types.js";
import { findLead } from "./crm-access.js";
import { LEAD_INCLUDE, leadView } from "./crm-lead-view.js";

const ACCOUNTS_OFF = () => new AppError(403, "Install Accounts under Apps to keep customers.", "ACCOUNTS_NOT_ALLOWED");
const ALREADY = () => new AppError(409, "This lead is already a customer.", "LEAD_ALREADY_CUSTOMER");

async function assertAccounts(clientId: string): Promise<void> {
  const client = await prisma.client.findUnique({ where: { id: clientId }, select: { accountsFeatureEnabled: true } });
  if (!client?.accountsFeatureEnabled) throw ACCOUNTS_OFF();
}

/** The customer entry to link: one picked from the matches, a website shopper's, or a new one from the lead. */
async function customerFor(lead: { websiteId: string; clientId: string; name: string; phone: string | null; email: string | null; company: string | null; enquiryNumber: number }, choice: CustomerChoice) {
  if (choice.partyId) {
    const party = await prisma.accountsParty.findFirst({
      where: { id: choice.partyId, websiteId: lead.websiteId, kind: AccountsPartyKind.CUSTOMER },
      select: { id: true, name: true },
    });
    if (!party) throw new AppError(400, "Choose one of this website's customers.", "CUSTOMER_INVALID");
    return { ...party, created: false };
  }
  if (choice.shopCustomerId) {
    const party = await accountsPartiesService.customerFromShopper(lead.websiteId, choice.shopCustomerId);
    return { id: party.id, name: party.name, created: false };
  }
  const note = [lead.company, `From lead ${formatEnquiryReferenceId(lead.enquiryNumber)}`].filter(Boolean).join(" · ");
  const party = await prisma.accountsParty.create({
    data: {
      websiteId: lead.websiteId,
      clientId: lead.clientId,
      kind: AccountsPartyKind.CUSTOMER,
      ...partyData({ name: lead.name, phone: lead.phone, email: lead.email, note }),
    },
    select: { id: true, name: true },
  });
  return { ...party, created: true };
}

export const crmCustomerService = {
  /** Customers that look like this lead, to pick from before adding a new one. */
  async matches(actor: CrmActor, leadId: string): Promise<CustomerMatches> {
    const lead = await findLead(actor, leadId);
    await assertAccounts(actor.clientId);
    if (lead.partyId) return { matches: [] };
    const rows = await accountsPartiesService.sameCustomers(lead.websiteId, { phone: lead.phone, email: lead.email });
    return {
      matches: rows.map((row) => ({ partyId: row.partyId, shopCustomerId: row.shopCustomerId, name: row.name, phone: row.phone, email: row.email, onWebsite: row.onWebsite })),
    };
  },

  /** Links the lead to a customer (picked, or added now). Anyone who can open the lead may do it. */
  async convert(actor: CrmActor, leadId: string, choice: CustomerChoice): Promise<LeadView> {
    const lead = await findLead(actor, leadId);
    await assertAccounts(actor.clientId);
    if (lead.partyId) throw ALREADY();
    const party = await customerFor(lead, choice);
    // Only the first of two clicks at the same moment links it.
    const linked = await prisma.websiteEnquiry.updateMany({ where: { id: lead.id, partyId: null }, data: { partyId: party.id } });
    if (linked.count === 0) {
      if (party.created) await prisma.accountsParty.delete({ where: { id: party.id } }).catch(() => undefined);
      throw ALREADY();
    }
    await prisma.websiteEnquiryActivity.create({
      data: {
        enquiryId: lead.id,
        kind: "CONVERTED",
        actorId: actor.userId,
        body: party.created ? `Added ${party.name} to customers` : `Linked to customer ${party.name}`,
        meta: { partyId: party.id, created: party.created },
      },
    });
    return leadView(await prisma.websiteEnquiry.findUniqueOrThrow({ where: { id: lead.id }, include: LEAD_INCLUDE }));
  },
};
