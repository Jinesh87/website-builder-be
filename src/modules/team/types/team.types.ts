import type { StaffTicketAccess } from "../../../generated/prisma/enums.js";

/** INVITED: hasn't set a password yet. DISABLED: the owner turned the login off. */
export type StaffStatus = "INVITED" | "ACTIVE" | "DISABLED";

export type StaffMemberView = {
  /** The staff member's login (user) id. */
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  ticketAccess: StaffTicketAccess;
  status: StaffStatus;
  lastSignedInAt: string | null;
  createdAt: string;
};

export type AddStaffInput = {
  fullName: string;
  email: string;
  phone?: string;
  ticketAccess: StaffTicketAccess;
};

export type UpdateStaffInput = {
  fullName?: string;
  phone?: string;
  ticketAccess?: StaffTicketAccess;
};
