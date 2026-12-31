import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { test } from "node:test";
import type { HostingEvent } from "../../hosting/types/hosting-events.js";
import { graphErrorMessage } from "./whatsapp-cloud.client.js";
import { HOSTING_TEMPLATES, cleanParam, compileBody, fillBody, hostingValues, paramsFor, validateBody } from "./whatsapp-hosting-templates.js";
import { pickLive } from "./whatsapp-template-versions.js";
import { adminConsent, newAccountConsent, selfConsent } from "./whatsapp-consent.js";
import { isStatusAdvance, webhookStatus } from "./whatsapp-message-log.js";
import { maskWhatsAppNumber, toWhatsAppNumber } from "./whatsapp-phone.js";
import { isValidSignature, parseWebhook } from "./whatsapp-webhook.js";

test("phone numbers become WhatsApp numbers with the country code", () => {
  assert.equal(toWhatsAppNumber("98765 43210"), "919876543210");
  assert.equal(toWhatsAppNumber("098765-43210"), "919876543210");
  assert.equal(toWhatsAppNumber("+91 98765 43210"), "919876543210");
  assert.equal(toWhatsAppNumber("0091 9876543210"), "919876543210");
  assert.equal(toWhatsAppNumber("+1 (415) 555-0100"), "14155550100");
  assert.equal(toWhatsAppNumber("12345"), null);
  assert.equal(toWhatsAppNumber(""), null);
  assert.equal(toWhatsAppNumber(null), null);
  assert.equal(maskWhatsAppNumber("919876543210"), "+91 ••••• 43210");
});

test("every built-in template follows Meta's rules", () => {
  const names = new Set<string>();
  for (const template of HOSTING_TEMPLATES) {
    assert.match(template.name, /^[a-z0-9_]{1,512}$/, template.name);
    assert.ok(!names.has(template.name), `duplicate ${template.name}`);
    names.add(template.name);
    assert.equal(validateBody(template.kind, template.body), null, template.name);
    const { keys } = compileBody(template.body);
    assert.deepEqual(new Set(keys), new Set(template.placeholders.map((item) => item.key)), `${template.name}: placeholders`);
  }
});

test("built-in texts compile to the exact text already submitted to Meta", () => {
  assert.equal(
    compileBody(HOSTING_TEMPLATES[0]!.body).metaBody,
    "Hello {{1}}, hosting for your website {{2}} renews on {{3}}. Amount: {{4}}.\n\n{{5}}\n\nYou can see the details on your dashboard.",
  );
  assert.equal(
    compileBody(HOSTING_TEMPLATES[3]!.body).metaBody,
    "Hello {{1}}, hosting for your website {{2}} has expired unpaid. Amount due: {{3}}.\n\nThe site goes offline on {{4}} unless it's renewed. Please renew from your dashboard.",
  );
});

test("edited texts are checked before they go to Meta", () => {
  assert.equal(validateBody("SUSPENDED", "Hi {name}, {website} is offline. Please renew."), null);
  assert.match(validateBody("SUSPENDED", "{name}, your site is offline.")!, /start/);
  assert.match(validateBody("SUSPENDED", "Your site is offline, {name}")!, /end/);
  assert.equal(validateBody("SUSPENDED", "Your site is offline, {name}."), null);
  assert.match(validateBody("SUSPENDED", "Hi {name}, renew by {date}.")!, /Unknown placeholder \{date\}/);
  assert.match(validateBody("SUSPENDED", "Hi {name} {website} now.")!, /between two placeholders/);
  assert.match(validateBody("SUSPENDED", "Hi {{1}} there.")!, /named placeholders/);
  assert.match(validateBody("SUSPENDED", "   ")!, /Enter/);
  assert.match(validateBody("SUSPENDED", `Hi {name} ${"x".repeat(1100)}`)!, /under 1024/);
});

test("placeholders become ordered slot values, repeats included", () => {
  const body = "Hi {name}, {website} renews on {date}. Thanks {name}!";
  assert.deepEqual(compileBody(body), { metaBody: "Hi {{1}}, {{2}} renews on {{3}}. Thanks {{4}}!", keys: ["name", "website", "date", "name"] });
  assert.deepEqual(paramsFor(body, { name: "Anita\nK", website: "Green Leaf", date: "" }), ["Anita K", "Green Leaf", "-", "Anita K"]);
  assert.equal(fillBody(body, { name: "A", website: "B", date: "C" }), "Hi A, B renews on C. Thanks A!");
});

test("each hosting event has a value for every placeholder of its template", () => {
  const events: HostingEvent[] = [
    { kind: "RENEWAL_REMINDER", periodEnd: new Date("2027-01-12T00:00:00Z"), price: 300000, renewsBy: "AUTOPAY" },
    { kind: "OVERDUE_REMINDER", periodEnd: new Date("2027-01-12T00:00:00Z"), daysOverdue: 3, graceEndsAt: null, price: null },
    {
      kind: "PAID",
      periodStart: new Date("2027-01-12T00:00:00Z"),
      periodEnd: new Date("2028-01-11T00:00:00Z"),
      packageName: null,
      amountPaise: 0,
      connects: null,
      method: "RAZORPAY",
      paidBy: "CLIENT",
      restored: true,
    },
    { kind: "EXPIRED", graceEndsAt: new Date("2027-01-19T00:00:00Z"), price: 300000 },
    { kind: "SUSPENDED" },
    { kind: "AUTOPAY_STOPPED", reason: "PLAN_CHANGED" },
  ];
  for (const event of events) {
    const values = hostingValues(event, "Anita", "Green Leaf");
    const def = HOSTING_TEMPLATES.find((item) => item.kind === event.kind)!;
    for (const { key } of def.placeholders) assert.ok(values[key], `${event.kind}: ${key}`);
    assert.doesNotMatch(fillBody(def.body, values), /\{[a-zA-Z]+\}/);
  }
  assert.equal(hostingValues(events[0]!, "A", "B").amount, "₹3,000");
  assert.equal(hostingValues(events[1]!, "A", "B").amount, "as per your plan");
  assert.equal(hostingValues(events[2]!, "A", "B").note, "Your site is live again.");
});

test("the newest approved version is the one sent", () => {
  const versions = [
    { version: 1, name: "t", body: "a", createdAt: null },
    { version: 2, name: "t_v2", body: "b", createdAt: null },
    { version: 3, name: "t_v3", body: "c", createdAt: null },
  ];
  const status = (name: string, value: string) => ({ name, language: "en", status: value, category: "UTILITY" });
  assert.equal(pickLive(versions, [status("t", "APPROVED"), status("t_v2", "APPROVED"), status("t_v3", "PENDING")])?.name, "t_v2");
  assert.equal(pickLive(versions, [status("t", "APPROVED"), status("t_v3", "REJECTED")])?.name, "t");
  assert.equal(pickLive(versions, [status("t", "PENDING")]), null);
});

test("cleanParam never sends an empty value", () => {
  assert.equal(cleanParam("  "), "-");
  assert.equal(cleanParam("a\n\nb\tc     d"), "a b c d");
});

test("webhook signatures are checked against the raw body", () => {
  const body = Buffer.from('{"object":"whatsapp_business_account"}');
  const signature = `sha256=${createHmac("sha256", "secret").update(body).digest("hex")}`;
  assert.equal(isValidSignature(body, signature, "secret"), true);
  assert.equal(isValidSignature(body, signature, "other"), false);
  assert.equal(isValidSignature(Buffer.from("{}"), signature, "secret"), false);
  assert.equal(isValidSignature(body, undefined, "secret"), false);
  assert.equal(isValidSignature(body, "sha256=abc", "secret"), false);
});

test("webhook payloads give statuses and STOP replies", () => {
  const parsed = parseWebhook({
    object: "whatsapp_business_account",
    entry: [
      {
        changes: [
          {
            field: "messages",
            value: {
              statuses: [
                { id: "wamid.1", status: "delivered" },
                { id: "wamid.2", status: "failed", errors: [{ code: 131026, title: "Message undeliverable", error_data: { details: "Not on WhatsApp" } }] },
              ],
              messages: [
                { from: "919876543210", type: "text", text: { body: " STOP " } },
                { id: "wamid.in1", from: "919876543211", type: "text", text: { body: "Thanks" } },
                { id: "wamid.in2", from: "919876543212", type: "image", image: {} },
              ],
              contacts: [{ wa_id: "919876543211", profile: { name: "Anu" } }],
            },
          },
        ],
      },
    ],
  });
  assert.deepEqual(parsed.statuses, [
    { waMessageId: "wamid.1", status: "delivered", error: null },
    { waMessageId: "wamid.2", status: "failed", error: "Message undeliverable: Not on WhatsApp" },
  ]);
  assert.deepEqual(parsed.optOuts, ["919876543210"]);
  assert.deepEqual(parsed.inbound, [
    { waMessageId: "wamid.in1", from: "919876543211", name: "Anu", text: "Thanks" },
    { waMessageId: "wamid.in2", from: "919876543212", name: null, text: "(Sent a photo)" },
  ]);
  assert.deepEqual(parseWebhook({ object: "page" }), { statuses: [], optOuts: [], inbound: [] });
});

test("message statuses only move forward", () => {
  assert.equal(webhookStatus("read"), "READ");
  assert.equal(webhookStatus("deleted"), null);
  assert.equal(isStatusAdvance("SENT", "DELIVERED"), true);
  assert.equal(isStatusAdvance("READ", "DELIVERED"), false);
  assert.equal(isStatusAdvance("DELIVERED", "FAILED"), true);
});

test("Graph errors become short messages without secrets", () => {
  assert.match(graphErrorMessage({ error: { message: "Invalid OAuth access token.", code: 190 } }, 401), /access token is invalid/);
  assert.equal(
    graphErrorMessage({ error: { message: "(#100) Invalid parameter", code: 100, error_data: { details: "Param name is invalid" } } }, 400),
    "(#100) Invalid parameter Param name is invalid (code 100)",
  );
  assert.equal(graphErrorMessage(null, 500), "WhatsApp API request failed (HTTP 500).");
});

test("WhatsApp notices are on by default when a phone is given", () => {
  assert.deepEqual(newAccountConsent("98765 43210"), { whatsappNotices: true, whatsappOptedOutAt: null });
  assert.deepEqual(newAccountConsent(" "), { whatsappNotices: false, whatsappOptedOutAt: null });
  const noPhone = { phone: null, whatsappNotices: false, whatsappOptedOutAt: null };
  assert.equal(selfConsent(noPhone, { phone: "98765 43210" }).whatsappNotices, true);
  assert.equal(adminConsent(noPhone, { phone: "98765 43210" }).whatsappNotices, true);
});

test("a client's own opt-out sticks until they turn it on again", () => {
  const now = new Date("2026-12-03T10:00:00Z");
  const on = { phone: "98765 43210", whatsappNotices: true, whatsappOptedOutAt: null };
  const off = selfConsent(on, { phone: on.phone, whatsappNotices: false }, now);
  assert.deepEqual(off, { whatsappNotices: false, whatsappOptedOutAt: now });

  const optedOut = { ...on, ...off };
  assert.throws(() => adminConsent(optedOut, { phone: on.phone, whatsappNotices: true }), /only they can turn them on/);
  // Other admin edits keep it off; changing the phone doesn't undo the opt-out either.
  assert.deepEqual(adminConsent(optedOut, { phone: on.phone }), off);
  assert.equal(selfConsent({ ...optedOut, phone: null }, { phone: "98765 00000" }).whatsappNotices, false);
  // The client can turn it back on, which clears the opt-out.
  assert.deepEqual(selfConsent(optedOut, { phone: on.phone, whatsappNotices: true }), { whatsappNotices: true, whatsappOptedOutAt: null });
});

test("the admin turning notices off is not the client's opt-out", () => {
  const on = { phone: "98765 43210", whatsappNotices: true, whatsappOptedOutAt: null };
  const off = adminConsent(on, { phone: on.phone, whatsappNotices: false });
  assert.deepEqual(off, { whatsappNotices: false, whatsappOptedOutAt: null });
  assert.equal(adminConsent({ ...on, ...off }, { phone: on.phone, whatsappNotices: true }).whatsappNotices, true);
});

test("no phone means no WhatsApp notices", () => {
  const on = { phone: "98765 43210", whatsappNotices: true, whatsappOptedOutAt: null };
  assert.equal(selfConsent(on, { phone: null }).whatsappNotices, false);
  assert.equal(adminConsent(on, { phone: null }).whatsappNotices, false);
  assert.throws(() => selfConsent(on, { phone: null, whatsappNotices: true }), /Add a phone/);
  assert.throws(() => adminConsent(on, { phone: "", whatsappNotices: true }), /Add a phone/);
});
