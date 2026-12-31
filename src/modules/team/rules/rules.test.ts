import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanPermissions } from "../../../common/constants/staff-permissions.js";
import { ACCOUNTS_RULES } from "./accounts-rules.js";
import { NEWSLETTER_RULES, ROOM_RULES } from "./booking-rules.js";
import { neededFor } from "./rule.js";
import { OFFERS_RULES, SALES_RULES } from "./sales-rules.js";
import { ENQUIRY_RULES, MEDIA_RULES, WEBSITE_RULES } from "./website-rules.js";

test("what belongs to the owner is closed to staff", () => {
  for (const [rules, method, path] of [
    [ACCOUNTS_RULES, "PUT", "/settings"],
    [SALES_RULES, "PUT", "/razorpay"],
    [SALES_RULES, "GET", "/razorpay"],
    [SALES_RULES, "POST", "/products/a1/seo/suggest"],
    [WEBSITE_RULES, "PATCH", "/a1"],
    [WEBSITE_RULES, "DELETE", "/a1"],
    [WEBSITE_RULES, "POST", "/"],
    [WEBSITE_RULES, "POST", "/a1/unpublish"],
    [WEBSITE_RULES, "POST", "/a1/ai/suggest"],
    [ENQUIRY_RULES, "DELETE", "/a1"],
    [MEDIA_RULES, "DELETE", "/a1"],
    [MEDIA_RULES, "POST", "/variations"],
    [NEWSLETTER_RULES, "GET", "/subscribers/export"],
    [NEWSLETTER_RULES, "DELETE", "/subscribers/a1"],
    [ROOM_RULES, "POST", "/bookings/a1/refunds"],
    [ROOM_RULES, "PUT", "/settings"],
  ] as const) {
    assert.equal(neededFor(rules, method, path), null, `${method} ${path}`);
  }
});

test("each action asks for its own permission", () => {
  assert.deepEqual(neededFor(ACCOUNTS_RULES, "GET", "/invoices"), ["accounts.view"]);
  assert.deepEqual(neededFor(ACCOUNTS_RULES, "POST", "/invoices"), ["accounts.edit"]);
  assert.deepEqual(neededFor(ACCOUNTS_RULES, "POST", "/invoices/a1/payments"), ["accounts.edit"]);
  assert.deepEqual(neededFor(ACCOUNTS_RULES, "POST", "/invoices/a1/cancel"), ["accounts.delete"]);
  assert.deepEqual(neededFor(ACCOUNTS_RULES, "GET", "/report"), ["accounts.reports"]);
  assert.deepEqual(neededFor(SALES_RULES, "DELETE", "/products/a1"), ["sales.delete"]);
  assert.deepEqual(neededFor(OFFERS_RULES, "POST", "/"), ["sales.offers"]);
  assert.deepEqual(neededFor(WEBSITE_RULES, "PUT", "/a1/draft"), ["website.edit"]);
  assert.deepEqual(neededFor(WEBSITE_RULES, "POST", "/a1/publish"), ["website.publish"]);
  assert.deepEqual(neededFor(WEBSITE_RULES, "GET", "/themes"), ["website.edit"]);
  assert.deepEqual(neededFor(SALES_RULES, "HEAD", "/orders"), ["sales.view"]);
});

test("anything that can give money back needs the refund permission", () => {
  const order = (body: unknown) => neededFor(SALES_RULES, "PATCH", "/orders/a1", body);
  assert.deepEqual(order({ status: "shipped" }), ["sales.orders"]);
  for (const body of [{ status: "cancelled" }, { status: "returned" }, { status: ["shipped"] }, {}, undefined]) assert.deepEqual(order(body), ["sales.refunds"]);
  assert.deepEqual(neededFor(SALES_RULES, "POST", "/orders/a1/refund"), ["sales.refunds"]);
  const cancelRoom = (body: unknown) => neededFor(ROOM_RULES, "POST", "/bookings/a1/cancel", body);
  assert.deepEqual(cancelRoom({ refundPaise: 0 }), ["rooms.manage"]);
  assert.deepEqual(cancelRoom({ refundPaise: 500 }), []);
});

test("a permission brings the ones it can't work without", () => {
  assert.deepEqual(cleanPermissions(["accounts.edit"]), ["accounts.view", "accounts.edit"]);
  assert.deepEqual(cleanPermissions(["sales.refunds"]), ["sales.view", "sales.orders", "sales.refunds"]);
  assert.deepEqual(cleanPermissions(["sales.pos"]), ["sales.pos"]);
  assert.deepEqual(cleanPermissions(["website.publish", "made.up"]), ["website.edit", "website.publish"]);
});
