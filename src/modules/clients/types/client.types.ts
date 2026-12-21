import type { ClientSource, UserStatus } from "../../../common/constants/roles.js";

export type ClientOwner = {
  id: string;
  fullName: string;
  email: string | null;
  /** Set only for clients whose login was created by a Super Admin. */
  username: string | null;
  phone: string | null;
  /** Hosting notices also go to `phone` on WhatsApp. */
  whatsappNotices: boolean;
  /** Set when the client turned WhatsApp off themselves; the admin can't turn it on again then. */
  whatsappOptedOutAt: string | null;
  status: UserStatus;
  emailVerified: boolean;
  lastSignedInAt: string | null;
};

export type ClientView = {
  id: string;
  businessName: string;
  address: string | null;
  /** More contact emails (not used to log in). */
  otherEmails: string[];
  source: ClientSource;
  /** When true, the client may turn a shop on for each website. */
  shopFeatureEnabled: boolean;
  /** When true, the client may turn appointment booking on for each website. */
  appointmentsFeatureEnabled: boolean;
  chatbotFeatureEnabled: boolean;
  newsletterFeatureEnabled: boolean;
  supportTicketsFeatureEnabled: boolean;
  /** When true, the client may run loyalty points on their shops. */
  loyaltyFeatureEnabled: boolean;
  /** When true, the client may sell gift cards on their shops. */
  giftCardFeatureEnabled: boolean;
  accountsFeatureEnabled: boolean;
  /** When true, the client may show each website in extra languages. */
  languagesFeatureEnabled: boolean;
  createdAt: string;
  updatedAt: string;
  /** The client's login account. Null only if the user row was removed manually. */
  owner: ClientOwner | null;
};

export type ClientListQuery = {
  search?: string;
  source?: ClientSource;
  status?: UserStatus;
  page: number;
  pageSize: number;
};

export type ClientListResult = {
  items: ClientView[];
  total: number;
  page: number;
  pageSize: number;
};

export type ClientDetailsInput = {
  businessName: string;
  fullName: string;
  email?: string;
  /** Only for clients that already log in with a username. */
  username?: string;
  phone?: string;
  /** Omitted = the default (on when a phone is given) or unchanged. */
  whatsappNotices?: boolean;
  address?: string;
  /** More contact emails; replaces the saved list when sent. */
  otherEmails?: string[];
};

export type CreateClientInput = Omit<ClientDetailsInput, "username"> & {
  username: string;
  password: string;
};

export type CreateClientResult = {
  client: ClientView;
};
