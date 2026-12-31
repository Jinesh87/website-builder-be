import type { StaffCrmAccess } from "../../../generated/prisma/enums.js";
import type { StaffPermission } from "../../../common/constants/staff-permissions.js";
import type { AuthTokens } from "../../../common/utils/cookies.js";
import type { UserRole, UserStatus } from "../../../common/constants/roles.js";

export type PublicUser = {
  id: string;
  email: string | null;
  username: string | null;
  fullName: string;
  phone: string | null;
  /** Hosting notices also go to `phone` on WhatsApp. */
  whatsappNotices: boolean;
  role: UserRole;
  status: UserStatus;
  emailVerified: boolean;
  /** Staff only: what they may do, e.g. "projects.own". Empty for everyone else. */
  permissions: StaffPermission[];
  /** Staff only: their team or department. */
  team: string | null;
  /** Staff only: which leads (CRM app) they see. */
  crmAccess: StaffCrmAccess;
  /** shopFeatureEnabled: the Super Admin turned the shop on for this client (shows the Shop menu). */
  /** posEnabled: at least one of the client's shops has the POS till on (shows POS in the Shop menu). */
  client: {
    id: string;
    businessName: string;
    shopFeatureEnabled: boolean;
    posEnabled: boolean;
    /** Super Admin switch: appointments (shows the Appointments menu). */
    appointmentsFeatureEnabled: boolean;
    /** Super Admin switch: support tickets and the Team page. */
    supportTicketsFeatureEnabled: boolean;
    /** Super Admin switches: AI chatbot and newsletter (show their menus). */
    chatbotFeatureEnabled: boolean;
    newsletterFeatureEnabled: boolean;
    accountsFeatureEnabled: boolean;
    /** Keys of every module and submodule that is on, e.g. "accounts.reports". */
    activeModules: string[];
  } | null;
  createdAt: string;
};

export type AuthResult = {
  user: PublicUser;
  tokens: AuthTokens;
  remember: boolean;
};

export type SignupInput = {
  fullName: string;
  businessName: string;
  email: string;
  password: string;
  phone?: string;
  referralCode?: string | null;
};

export type LoginInput = {
  /** Email or username, already lowercased by the validator. */
  identifier: string;
  password: string;
  remember: boolean;
};

export type ChangePasswordInput = {
  newPassword: string;
};

export type UpdateProfileInput = {
  /** Empty string clears the phone number (and turns WhatsApp notices off). Omitted = unchanged. */
  phone?: string;
  whatsappNotices?: boolean;
};

export type VerificationDispatch = {
  email: string;
  emailSent: boolean;
  resendAvailableInSeconds: number;
};

/** One inbox the login code can go to, as the login page shows it (email partly hidden). */
export type LoginOtpOption = { id: number; email: string; label: string | null; isAccount: boolean };

/** Returned by login instead of a session when an emailed code is still needed. */
export type LoginOtpChallenge = {
  otpRequired: true;
  /** Opaque id of the pending login; sent back with the code. */
  challengeId: string;
  /** True while the user still has to pick which inbox gets the code (accounts with several inboxes). */
  chooseRecipient: boolean;
  /** Every inbox the code can be sent to; one is picked by its id. */
  options: LoginOtpOption[];
  /** Id of the option the code went to; null until one is chosen. */
  chosenId: number | null;
  /** Masked inbox the code was sent to; empty until one is chosen. */
  sentTo: string[];
  expiresInMinutes: number;
  resendAvailableInSeconds: number;
};
