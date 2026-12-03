import assert from "node:assert/strict";
import { test } from "node:test";
import { footerSchema } from "./site-content.validator.js";

const OPTIONS = { stripUnknown: true, abortEarly: false } as const;
const footer = (iconLayout?: string) => ({
  siteName: "Clinic",
  copyright: "© 2026 Clinic",
  columns: [{ title: "Contact", links: [{ label: "WhatsApp", href: "https://wa.me/1", icon: "brand:whatsapp", iconOnly: true }], iconLayout }],
  social: [],
});

test("footer columns keep the icon-only links layout", () => {
  const { error, value } = footerSchema.validate(footer("stack"), OPTIONS);
  assert.equal(error, undefined);
  assert.equal(value.columns[0].iconLayout, "stack");
  assert.equal(value.columns[0].links[0].iconOnly, true);
});

test("footer columns without the layout stay valid; unknown layouts are rejected", () => {
  assert.equal(footerSchema.validate(footer(), OPTIONS).error, undefined);
  assert.ok(footerSchema.validate(footer("grid"), OPTIONS).error);
});
