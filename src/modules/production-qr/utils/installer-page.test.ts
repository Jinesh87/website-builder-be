import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { installerPage } from "./installer-page.js";
import { readPanels } from "./release-panels.js";

const panels = readPanels({
  panels: [
    { id: "P-1", name: "Left side", cabinet: "Base 600", cabinet_id: "c1", dimensions_mm: [720, 560, 18], material: "18mm ply", cut_status: "REVIEW REQUIRED", vertices: [[0, 0, 0]] },
    { id: "P-2", name: "<b>Shelf</b>", cabinet: "Base 600", cabinet_id: "c1", dimensions_mm: [564, 540.04, 18], materials: ["8mm ply"], edge_band: { front: "1mm PVC" } },
    { id: "P-3", cabinet_id: "c2", dimensions_mm: ["x", 1, 2] },
    { name: "no id" },
    "junk",
  ],
});

const page = (partId: string | null, newer: { revision: string; href: string } | null = null) =>
  installerPage({ business: "Vaathil", logoUrl: null, color: "#2f2119", onColor: "#ffffff", textColor: "#2f2119", project: "Kitchen", revision: "R04", panels, partId, newer });

describe("installer page", () => {
  it("keeps only plain panel facts and skips panels it can't name", () => {
    assert.deepEqual(panels.map((panel) => panel.id), ["P-1", "P-2", "P-3"]);
    assert.deepEqual(panels[0]!.sizeMm, [720, 560, 18]);
    assert.equal(panels[1]!.material, "8mm ply");
    assert.equal(panels[1]!.edgeBand, "front: 1mm PVC");
    assert.equal(panels[2]!.name, "P-3");
    assert.equal(panels[2]!.sizeMm, null);
    assert.ok(!("vertices" in panels[0]!));
  });

  it("shows the scanned panel, its cabinet and a link to the 3D viewer", () => {
    const html = page("P-1");
    assert.match(html, /<h1>Left side<\/h1>/);
    assert.match(html, /720 × 560 × 18 mm/);
    assert.match(html, /Panel 1 of 2 in this cabinet/);
    assert.match(html, /href="\?view=3d&part=P-1"/);
    assert.match(html, /class="warn">REVIEW REQUIRED/);
  });

  it("escapes what comes from the release", () => {
    const html = page("P-2");
    assert.ok(!html.includes("<b>Shelf</b>"));
    assert.match(html, /&lt;b&gt;Shelf&lt;\/b&gt;/);
  });

  it("lists the whole job, and says when a label's panel isn't in this revision", () => {
    assert.match(page(null), /3 panels · 2 cabinets/);
    assert.match(page("P-9"), /isn't in R04/);
  });

  it("carries the release data for the 3D view without letting it end the script", () => {
    const html = installerPage({
      business: "Vaathil", logoUrl: null, color: "#2f2119", onColor: "#ffffff", textColor: "#2f2119", project: "Kitchen", revision: "R04", panels, partId: "P-1", newer: null,
      script3d: "../../_assets/installer-3d.js?v=1", assemblyJson: '{"name":"</script><script>alert(1)</script>"}',
    });
    assert.match(html, /<section id="v3d" class="v3d" data-part="P-1" hidden>/);
    assert.ok(!html.includes("</script><script>alert"));
    assert.match(html, /\\u003c\/script>/);
    assert.ok(!page("P-1").includes('id="v3d"'));
  });

  it("points to a newer revision", () => {
    assert.match(page("P-1", { revision: "R05", href: "/production/t/K-R05/index.html?part=P-1" }), /Open R05/);
    assert.ok(!page("P-1").includes("newer revision"));
  });
});
