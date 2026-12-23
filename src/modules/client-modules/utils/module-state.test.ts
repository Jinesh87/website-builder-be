import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { activeModules, changeModule, featureColumns, moduleActive, moduleKeys, moduleViews } from "./module-state.js";

const none = { installedModules: [], blockedModules: [], grantedModules: [] };

describe("client modules", () => {
  it("allows everything and installs nothing for a new client", () => {
    assert.deepEqual(activeModules(none), []);
    assert.ok(moduleViews(none).every((module) => module.allowed === !module.adminOnly && !module.installed));
  });

  it("keeps a Super Admin only module off until the Super Admin allows it", () => {
    const installed = changeModule(none, "production", { installed: true });
    assert.equal(moduleActive(installed, "production"), false);
    const allowed = changeModule(installed, "production", { allowed: true });
    assert.deepEqual(allowed.grantedModules, ["production"]);
    assert.equal(moduleActive(allowed, "production"), true);
    assert.equal(moduleViews(allowed).find((module) => module.key === "production")?.allowed, true);
    const blocked = changeModule(allowed, "production", { allowed: false });
    assert.equal(moduleActive(blocked, "production"), false);
    assert.deepEqual([blocked.grantedModules, blocked.blockedModules], [[], []]);
    assert.equal(moduleActive(changeModule(blocked, "production", { allowed: true }), "production"), true);
  });

  it("turns on the usual submodules at the first install only", () => {
    const first = changeModule(none, "shop", { installed: true });
    assert.deepEqual(activeModules(first), ["shop", "shop.pos", "shop.cod"]);
    const removed = changeModule(changeModule(first, "shop.cod", { installed: false }), "shop", { installed: false });
    assert.deepEqual(activeModules(removed), []);
    assert.deepEqual(activeModules(changeModule(removed, "shop", { installed: true })), ["shop", "shop.pos"]);
  });

  it("brings a blocked module back as it was once allowed again", () => {
    const on = changeModule(none, "accounts", { installed: true });
    const blocked = changeModule(on, "accounts", { allowed: false });
    assert.deepEqual(activeModules(blocked), []);
    assert.deepEqual(activeModules(changeModule(blocked, "accounts", { allowed: true })), activeModules(on));
  });

  it("blocks one submodule without touching the rest", () => {
    const state = changeModule(changeModule(none, "accounts", { installed: true }), "accounts.expenses", { allowed: false });
    assert.equal(moduleActive(state, "accounts.expenses"), false);
    assert.equal(moduleActive(state, "accounts.reports"), true);
  });

  it("keeps the feature columns in step, and off for a removed module's submodules", () => {
    const shop = changeModule(changeModule(none, "shop", { installed: true }), "shop.loyalty", { installed: true });
    assert.equal(featureColumns(shop).loyaltyFeatureEnabled, true);
    const off = featureColumns(changeModule(shop, "shop", { installed: false }));
    assert.deepEqual([off.shopFeatureEnabled, off.loyaltyFeatureEnabled], [false, false]);
  });

  it("has unique keys and ignores unknown ones", () => {
    assert.equal(new Set(moduleKeys()).size, moduleKeys().length);
    assert.equal(moduleActive({ installedModules: ["nope"], blockedModules: [] }, "nope"), false);
  });
});
