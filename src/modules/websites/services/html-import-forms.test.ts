import * as cheerio from "cheerio";
import assert from "node:assert/strict";
import { test } from "node:test";
import { findContactFormFields, leadFromEntries, validateContactSubmission } from "./contact-submission.js";
import { importedFormFields, importedFormName, prepareImportedForms } from "./html-import-forms.js";
import type { PublishSnapshot } from "../types/website.types.js";

const FORM = `<section><form id="f" novalidate action="https://evil.example" method="post">
  <label for="n">Your name *</label><input id="n" name="Name">
  <label>Phone number <input type="tel" name="phone" required></label>
  <label for="s">I'm looking for</label><select id="s"><option value="">Choose…</option><option>Plywood</option><option>Furniture</option></select>
  <textarea placeholder="Message"></textarea><button type="submit">Send enquiry</button></form></section>`;

test("imported forms are marked, named and get a spam trap", () => {
  const html = prepareImportedForms(FORM);
  assert.match(html, /<form[^>]*data-wb-imported-form=""[^>]*data-wb-form-index="0"/);
  assert.doesNotMatch(html, /evil\.example|method=/);
  assert.match(html, /name="name"/, "names are normalised to field ids");
  assert.match(html, /<select id="s" name="i_m_looking_for"/, "unnamed controls get a name from their label");
  assert.match(html, /<textarea placeholder="Message" name="message"/);
  assert.match(html, /name="_wb_hp"/);
  assert.equal(prepareImportedForms(html), html, "idempotent across saves");
});

test("submissions are validated against the published imported form", () => {
  const html = prepareImportedForms(FORM);
  assert.deepEqual(importedFormFields(html, 0), [
    { id: "name", type: "text", label: "Your name", required: true },
    { id: "phone", type: "tel", label: "Phone number", required: true },
    { id: "i_m_looking_for", type: "select", label: "I'm looking for", options: ["Plywood", "Furniture"] },
    { id: "message", type: "textarea", label: "Message" },
  ]);

  const snapshot = {
    header: { imported: { html: prepareImportedForms(`<header><form><input type="email" name="email" required></form></header>`) } },
    footer: {},
    pages: [{ sections: [{ id: "block-1", type: "imported_html", data: { html } }] }],
  } as unknown as PublishSnapshot;

  const fields = findContactFormFields(snapshot, "block-1", 0)!;
  assert.equal(fields.length, 4);
  assert.equal(findContactFormFields(snapshot, "block-1", 3), null);
  assert.equal(findContactFormFields(snapshot, "site-header", 0)?.[0]?.type, "email");

  assert.deepEqual(validateContactSubmission(fields, { name: "Asha" }), { ok: false, error: 'Please fill in "Phone number".' });
  assert.equal(validateContactSubmission(fields, { name: "Asha", phone: "98765 43210", i_m_looking_for: "Cars" }).ok, false);
  const ok = validateContactSubmission(fields, { name: "Asha", phone: "98765 43210", i_m_looking_for: "Plywood", message: "10 sheets", extra: "ignored" });
  assert.equal(ok.ok, true);
  const lead = leadFromEntries(ok.ok ? ok.entries : []);
  assert.equal(lead.senderName, "Asha");
  assert.equal(lead.senderPhone, "98765 43210");
  assert.match(lead.message, /I'm looking for: Plywood/);
  assert.doesNotMatch(lead.message, /ignored/);
});

test("forms without any required field still need a name and a way to reply", () => {
  const html = prepareImportedForms(`<form><label>Your name <input name="name"></label><label>Phone <input type="tel" name="phone"></label>
    <select name="need"><option>Plywood</option><option>Furniture</option></select><textarea name="message"></textarea></form>`);
  const fields = importedFormFields(html, 0)!;
  assert.deepEqual(fields.filter((f) => f.required).map((f) => f.id), ["name", "phone"]);
  // A select always has a value; on its own it is not an enquiry.
  assert.deepEqual(validateContactSubmission(fields, { need: "Plywood" }), { ok: false, error: 'Please fill in "Your name".' });
});

test("search forms are left alone: no contact marker, no spam trap, and contact forms are numbered without them", () => {
  const html =
    '<form class="search" role="search" data-wb-shop-search=""><input type="search" name="q"></form>' +
    '<form><label>Name <input name="name"></label><button>Send</button></form>';
  const out = prepareImportedForms(html);
  const $ = cheerio.load(out, null, false);
  const search = $("form").eq(0);
  assert.equal(search.attr("data-wb-imported-form"), undefined);
  assert.equal(search.find('input[name="_wb_hp"]').length, 0);
  assert.equal($("form").eq(1).attr("data-wb-form-index"), "0");
  assert.deepEqual(importedFormFields(out, 0)?.map((field) => field.id), ["name"]);
});

test("an old save of a search form gets its marker and spam trap removed", () => {
  const old =
    '<form role="search" data-wb-shop-search="" data-wb-imported-form="" data-wb-form-index="0"><input type="search" name="q">' +
    '<input type="text" name="_wb_hp" tabindex="-1"></form>';
  const $ = cheerio.load(prepareImportedForms(old), null, false);
  assert.equal($("form").attr("data-wb-imported-form"), undefined);
  assert.equal($('input[name="_wb_hp"]').length, 0);
});

test("a long application form keeps every field and every class, with its own answer labels and name", () => {
  const classes = Array.from({ length: 16 }, (_, i) => `<option value="Class ${i + 1}">Class ${i + 1}</option>`).join("");
  const extra = Array.from({ length: 30 }, (_, i) => `<label>Detail ${i + 1} <input name="detail_${i + 1}"></label>`).join("");
  const html = prepareImportedForms(`<form data-wb-form-name="Admission application"><label>Student name <input name="student_name" required></label>
    <select name="cls" aria-label="Class">${classes}</select>${extra}
    <label><input type="checkbox" name="consent" value="Agreed" data-wb-label="Declaration"> A very long declaration text</label></form>`);
  const fields = importedFormFields(html, 0)!;
  assert.equal(fields.length, 33);
  assert.equal(importedFormName(html, 0), "Admission application");
  const ok = validateContactSubmission(fields, { student_name: "Aarav", cls: "Class 16", detail_30: "last", consent: "Agreed" });
  assert.equal(ok.ok, true);
  assert.deepEqual(leadFromEntries(ok.ok ? ok.entries : []).fields.at(-1), { label: "Declaration", value: "Agreed" });
});

test("a track form is not an enquiry form", () => {
  const html = prepareImportedForms('<form data-wb-track-form=""><input name="reference"><input type="tel" name="phone"></form>');
  assert.equal(importedFormFields(html, 0), null);
});
