import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { matchDeliveryZone, pinOf, stateKey } from "./shop-delivery-zones.js";

const zone = (name: string, over: Partial<{ pincodes: string[]; pincodePrefixes: string[]; states: string[] }>) => ({
  name,
  pincodes: [],
  pincodePrefixes: [],
  states: [],
  feePaise: 0,
  freeAbovePaise: null,
  ...over,
});

describe("delivery zones", () => {
  const state = zone("Kerala", { states: ["Kerala"] });
  const district = zone("Ernakulam", { pincodePrefixes: ["682", "683"] });
  const city = zone("Kochi", { pincodePrefixes: ["6820"] });
  const exact = zone("Fort Kochi", { pincodes: ["682001"] });
  const zones = [state, district, city, exact];

  it("prefers an exact PIN, then the longest prefix, then the state", () => {
    assert.equal(matchDeliveryZone(zones, { postalCode: "682001", state: "Kerala" })?.name, "Fort Kochi");
    assert.equal(matchDeliveryZone(zones, { postalCode: "682016", state: "Kerala" })?.name, "Kochi");
    assert.equal(matchDeliveryZone(zones, { postalCode: "683101", state: "Kerala" })?.name, "Ernakulam");
    assert.equal(matchDeliveryZone(zones, { postalCode: "695001", state: "Kerala" })?.name, "Kerala");
    assert.equal(matchDeliveryZone(zones, { postalCode: "560001", state: "Karnataka" }), null);
    assert.equal(matchDeliveryZone(zones, null), null);
  });

  it("lets the zone listed first win a tie", () => {
    const first = zone("First", { states: ["Goa"] });
    const second = zone("Second", { states: ["goa"] });
    assert.equal(matchDeliveryZone([first, second], { state: "GOA" })?.name, "First");
  });

  it("reads PIN codes and state names loosely", () => {
    assert.equal(pinOf(" 682 001 "), "682001");
    assert.equal(pinOf("68200"), "");
    assert.equal(stateKey("Tamil Nadu"), stateKey("tamilnadu"));
    assert.equal(stateKey("TN"), "tamilnadu");
    assert.equal(stateKey("Orissa"), "odisha");
    assert.equal(stateKey("New Delhi"), "delhi");
  });
});
