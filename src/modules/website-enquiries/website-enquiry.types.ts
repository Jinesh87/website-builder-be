import type {
  ContactInquiryActivityKind,
  ContactInquiryStatus,
  InquiryEmailStatus,
} from "../../common/constants/contact.js";
import type { EnquiryActivityView, EnquiryCounts, EnquiryListQuery, EnquiryReplyInput, UpdateEnquiryInput } from "../contact/enquiry.types.js";

export type { EnquiryActivityView, EnquiryCounts, EnquiryListQuery, EnquiryReplyInput, UpdateEnquiryInput };
export type { ContactInquiryActivityKind, ContactInquiryStatus, InquiryEmailStatus };

export type WebsiteEnquiryField = { label: string; value: string };

export type WebsiteEnquiryView = {
  id: string;
  enquiryNumber: number;
  referenceId: string;
  name: string;
  /** Null when the form has no email field; such enquiries can't be replied to by email. */
  email: string | null;
  phone: string | null;
  subject: string;
  message: string;
  /** Every answer of a customized form, in form order; empty for the standard form. */
  fields: WebsiteEnquiryField[];
  status: ContactInquiryStatus;
  /** False until the website owner opens it. */
  read: boolean;
  emailStatus: InquiryEmailStatus;
  emailError: string | null;
  createdAt: string;
};

export type WebsiteEnquiryDetail = {
  enquiry: WebsiteEnquiryView;
  /** Newest first. */
  activity: EnquiryActivityView[];
};

export type WebsiteEnquiryListResult = {
  items: WebsiteEnquiryView[];
  total: number;
  page: number;
  pageSize: number;
  counts: EnquiryCounts;
};

/** What a visitor sent, already checked against the published form. */
export type WebsiteEnquiryInput = {
  senderName: string;
  senderEmail?: string;
  senderPhone?: string;
  message: string;
  fields: WebsiteEnquiryField[];
  /** Set by the site itself (e.g. "Price request: Teak sofa"); otherwise taken from a form's Subject answer. */
  subject?: string;
};
