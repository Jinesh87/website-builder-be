import type { StaffPermission } from "../../../common/constants/staff-permissions.js";
import type { StaffCrmAccess, StaffTicketAccess } from "../../../generated/prisma/enums.js";

/** INVITED: hasn't set a password yet. DISABLED: the owner turned the login off. */
export type StaffStatus = "INVITED" | "ACTIVE" | "DISABLED";

export type StaffMemberView = {
  /** The staff member's login (user) id. */
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  ticketAccess: StaffTicketAccess;
  /** Leads (CRM app): NONE, STAFF (their own leads) or MANAGER (every lead). */
  crmAccess: StaffCrmAccess;
  permissions: StaffPermission[];
  team: string | null;
  status: StaffStatus;
  lastSignedInAt: string | null;
  createdAt: string;
};

export type AddStaffInput = {
  fullName: string;
  email: string;
  phone?: string;
  ticketAccess: StaffTicketAccess;
  crmAccess?: StaffCrmAccess;
  permissions: StaffPermission[];
  team?: string;
};

export type UpdateStaffInput = {
  fullName?: string;
  phone?: string;
  ticketAccess?: StaffTicketAccess;
  crmAccess?: StaffCrmAccess;
  permissions?: StaffPermission[];
  team?: string;
};
