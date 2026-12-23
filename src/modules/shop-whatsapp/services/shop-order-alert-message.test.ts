import assert from "node:assert/strict";
import { test } from "node:test";
import { orderAlertParams, orderAlertText, type AlertOrder } from "./shop-order-alert-message.js";

const item = (name: string, variant = "Standard", note: string | null = null) => ({
  productName: name,
  variantName: variant,
  quantity: 2,
  unit: null,
  lineTotalPaise: 150000,
  note,
});

const order = (patch: Partial<AlertOrder> = {}): AlertOrder => ({
  number: 1042,
  buyer: { name: "Ravi Kumar", phone: "+91 98470 12345", email: "ravi@example.com" },
  items: [item("Silk saree", "Red"), item("Ganapathi Homam", "Rohini", "Devotee: Ravi\nDate: 25 Dec")],
  totalPaise: 335100,
  deliveryPaise: 5000,
  couponCode: "DIWALI",
  discountPaise: 20000,
  loyaltyDiscountPaise: 0,
  giftCardPaise: 0,
  cashOnDelivery: false,
  shippingAddress: { fullName: "Ravi Kumar", line1: "12 MG Road", line2: null, city: "Kochi", state: "Kerala", postalCode: "682001", phone: "9847012345" },
  deliveryLabel: "Standard delivery",
  deliverySlotLabel: null,
  ...patch,
});

test("order alert: every detail, one line per value", () => {
  const params = orderAlertParams(order(), "Lotus Sarees");
  assert.equal(params.length, 7);
  assert.equal(params[0], "1042");
  assert.equal(params[2], "Ravi Kumar, +91 98470 12345, ravi@example.com");
  assert.equal(params[3], "2 × Silk saree (Red) ₹1,500; 2 × Ganapathi Homam (Rohini) ₹1,500, Devotee: Ravi Date: 25 Dec");
  assert.equal(params[4], "Total ₹3,351 (delivery ₹50, coupon DIWALI −₹200)");
  assert.equal(params[5], "Paid online");
  assert.equal(params[6], "Ravi Kumar, 12 MG Road, Kochi, Kerala 682001, phone 9847012345. Standard delivery");
  for (const value of params) assert.doesNotMatch(value, /[\n\t]| {5}/);
});

test("order alert: long orders stay under 1024 characters with +N more", () => {
  const items = Array.from({ length: 40 }, (_, index) => item(`Handloom cotton saree with zari border number ${index + 1}`, "Maroon / Free size"));
  const params = orderAlertParams(order({ items }), "Lotus Sarees");
  assert.ok(orderAlertText(params).length <= 1024);
  assert.match(params[3], /; \+\d+ more items$/);
});

test("order alert: cash on delivery and gift card payments", () => {
  assert.equal(orderAlertParams(order({ cashOnDelivery: true }), "Shop")[5], "Cash on delivery, collect ₹3,351");
  assert.equal(orderAlertParams(order({ totalPaise: 0, giftCardPaise: 50000 }), "Shop")[5], "Paid by gift card");
  assert.equal(orderAlertParams(order({ shippingAddress: null, deliveryLabel: null }), "Shop")[6], "No address (pickup or service)");
});
