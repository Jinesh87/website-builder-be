import { test } from "node:test";
import assert from "node:assert/strict";
import { labelsPage } from "./labels-page.js";

const panel = (id: string, cabinetId: string) => ({
  id, name: `Side <${id}>`, cabinet: `Cabinet ${cabinetId}`, cabinetId, sizeMm: [900, 300, 18] as [number, number, number],
  material: "Ply", rawCut: null, edgeBand: null, status: null,
});

test("one sticker per panel with its QR code, the website's colour, and a cabinet picker when there are several", () => {
  const html = labelsPage({
    business: "Vaathil", logoUrl: null, color: "#0f7b6c", onColor: "#ffffff", textColor: "#2f2119", project: "Kitchen", revision: "R02",
    panels: [panel("P-1", "a"), panel("P-2", "b")], qr: new Map([["P-1", "<svg>1</svg>"], ["P-2", "<svg>2</svg>"]]), backHref: "./",
  });
  assert.equal(html.match(/class="sticker"/g)?.length, 2);
  assert.ok(html.includes("<svg>1</svg>") && html.includes("Side &lt;P-1&gt;"));
  assert.ok(html.includes("--brand:#0f7b6c"));
  assert.ok(html.includes('<option value="b">Cabinet b</option>'));
  assert.ok(!html.includes("your-host"));
});
