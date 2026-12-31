import type { Prisma } from "../../../generated/prisma/client.js";
import type { ModuleView } from "../types/client-modules.types.js";

/** The on/off columns on Client that the rest of the backend reads. Written only by client-modules.service. */
export type FeatureColumn = Extract<keyof Prisma.ClientUncheckedUpdateInput, `${string}FeatureEnabled`>;

export type SubmoduleDef = {
  key: string;
  name: string;
  summary: string;
  column?: FeatureColumn;
  /** Comes on when the module is first installed. */
  onByDefault: boolean;
};

export type ModuleDef = Pick<ModuleView, "key" | "name" | "summary" | "category" | "installNote" | "removeNote"> & {
  /** A Client column kept in step for older code. New modules don't need one: check moduleActive instead. */
  column?: FeatureColumn;
  /** Hidden from clients until the Super Admin allows it for them (Client.grantedModules). */
  adminOnly?: boolean;
  /** Shows on the live website, so cached pages must be cleared when it changes. */
  onLiveSite: boolean;
  submodules: SubmoduleDef[];
};

/** Every module a client can install. Add a new one here (and an icon in the frontend's module-look.ts). */
export const MODULES: ModuleDef[] = [
  {
    key: "shop",
    name: "E-Commerce",
    summary: "Sell products on your website and manage orders, stock and delivery.",
    category: "business",
    column: "shopFeatureEnabled",
    onLiveSite: true,
    installNote: "A website can have a shop or appointments, not both. If you have several websites, each can use a different one.",
    removeNote: "Your shop closes on all your websites and customers can't order. Finish open orders first, because you can't see them while it's removed.",
    submodules: [
      { key: "shop.pos", name: "POS till", summary: "Sell in your store with the same products and stock.", onByDefault: true },
      { key: "shop.cod", name: "Cash on Delivery", summary: "Let customers pay when the order arrives.", onByDefault: true },
      { key: "shop.loyalty", name: "Loyalty points", summary: "Customers earn points on orders and use them for money off.", column: "loyaltyFeatureEnabled", onByDefault: false },
      { key: "shop.gift-cards", name: "Gift cards", summary: "Customers buy gift cards for friends. While this is off, cards already sold can't be used.", column: "giftCardFeatureEnabled", onByDefault: false },
    ],
  },
  {
    key: "accounts",
    name: "Accounts",
    summary: "GST invoices, customers and items, with or without an online shop.",
    category: "business",
    column: "accountsFeatureEnabled",
    onLiveSite: false,
    installNote: null,
    removeNote: "The Accounts menu is hidden.",
    submodules: [
      { key: "accounts.quotations", name: "Quotations", summary: "Send price offers and turn them into invoices.", onByDefault: true },
      { key: "accounts.purchases", name: "Purchases", summary: "Record what you buy, your suppliers and what you owe them.", onByDefault: true },
      { key: "accounts.stock", name: "Stock", summary: "See and change stock, with its history.", onByDefault: true },
      { key: "accounts.expenses", name: "Expenses", summary: "Rent, salaries and other running costs.", onByDefault: true },
      { key: "accounts.reports", name: "Reports", summary: "Sales, profit, GST and who owes you.", onByDefault: true },
    ],
  },
  {
    key: "projects",
    name: "Projects",
    summary: "Run each job step by step, with your own workflow: site visit, design, approval, work, handover.",
    category: "business",
    column: "projectsFeatureEnabled",
    onLiveSite: false,
    installNote: "You set up your own steps under Projects → Workflow templates. Nothing changes on your website.",
    removeNote: "The Projects menu is hidden. Your workflows are kept and come back when you install it again.",
    submodules: [],
  },
  {
    key: "appointments",
    name: "Appointments",
    summary: "Visitors book a time with you on your website.",
    category: "business",
    column: "appointmentsFeatureEnabled",
    onLiveSite: true,
    installNote: "A website can have appointments or a shop, not both. If you have several websites, each can use a different one.",
    removeNote: "Visitors can't book any more, and you can't see existing bookings while it's removed.",
    submodules: [],
  },
  {
    key: "crm",
    name: "CRM",
    summary: "Turn enquiries into sales: pipeline stages, lead owners, priorities, tags and a full history of every lead.",
    category: "business",
    onLiveSite: false,
    installNote: "Every enquiry from your website forms becomes a lead under Leads. Give your staff access to leads on the Team page.",
    removeNote: "Leads go back to the simple Enquiries page. Stages, owners, tags and history are kept and come back when you install it again.",
    submodules: [],
  },
  {
    key: "rooms",
    name: "Room booking",
    summary: "Guests check free rooms, book and pay online on your website. Set up your room types, prices and bookings under Rooms.",
    category: "business",
    onLiveSite: true,
    installNote: "Guests pay through your Razorpay account: connect it under Rooms → Payments. Add the Room booking section to your website in the editor.",
    removeNote: "Guests can't book rooms, and you can't see bookings while it's removed. Bookings are kept, so installing it again brings them back.",
    submodules: [],
  },
  {
    key: "support",
    name: "Support tickets",
    summary: "Customers raise tickets on your website and your team answers them.",
    category: "business",
    column: "supportTicketsFeatureEnabled",
    onLiveSite: true,
    installNote: null,
    removeNote: "Customers can't raise or follow tickets, and your staff can't open them.",
    submodules: [],
  },
  {
    key: "newsletter",
    name: "Newsletter",
    summary: "Collect subscribers on your website and send them emails.",
    category: "marketing",
    column: "newsletterFeatureEnabled",
    onLiveSite: true,
    installNote: "Sending is free with your own Resend or Brevo account. Otherwise your hosting plan sets a monthly limit.",
    removeNote: "Signup boxes stop saving subscribers, and scheduled newsletters aren't sent.",
    submodules: [],
  },
  {
    key: "chatbot",
    name: "AI Chatbot",
    summary: "An AI assistant that answers visitors on your website.",
    category: "ai",
    column: "chatbotFeatureEnabled",
    onLiveSite: true,
    installNote: "Installing is free. Each visitor chat uses connects from your balance.",
    removeNote: "The chat disappears from all your websites.",
    submodules: [],
  },
  {
    key: "languages",
    name: "Website languages",
    summary: "Show your website in more languages, translated by AI.",
    category: "ai",
    column: "languagesFeatureEnabled",
    onLiveSite: true,
    installNote: "Installing is free. Translating your pages uses connects from your balance.",
    removeNote: "The extra languages disappear from all your websites.",
    submodules: [],
  },
  {
    key: "production",
    name: "SketchUp QR",
    summary: "Send cabinet panels from SketchUp to your website and print a QR label for every panel, so installers can scan and see where it goes.",
    category: "business",
    onLiveSite: false,
    installNote: "Download our SketchUp extension from the SketchUp QR page and connect it with a code. Anyone with a release's link can open it, so share it only with your team.",
    removeNote: "Release links stop working, and scanned labels show nothing. Releases are kept, so installing it again brings them back.",
    submodules: [],
  },
];
