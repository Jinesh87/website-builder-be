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
  /** shopFeatureEnabled: the Super Admin turned the shop on for this client (shows the Shop menu). */
  /** posEnabled: at least one of the client's shops has the POS till on (shows POS in the Shop menu). */
  client: {
    id: string;
    businessName: string;
    shopFeatureEnabled: boolean;
    posEnabled: boolean;
    /** Super Admin switch: support tickets and the Team page. */
    supportTicketsFeatureEnabled: boolean;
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

/** Returned by login instead of a session when an emailed code is still needed. */
export type LoginOtpChallenge = {
  otpRequired: true;
  /** Opaque id of the pending login; sent back with the code. */
  challengeId: string;
  /** Masked inboxes the code was sent to. */
  sentTo: string[];
  expiresInMinutes: number;
  resendAvailableInSeconds: number;
};
