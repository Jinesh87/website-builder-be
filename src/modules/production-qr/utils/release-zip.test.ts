import assert from "node:assert/strict";
import { describe, it } from "node:test";
import AdmZip from "adm-zip";
import { cleanPath, folderName, readReleaseZip } from "./release-zip.js";

const assembly = JSON.stringify({ project: "QR_Test", revision: "R04", panels: [{ id: "P-1" }, { id: "P-2" }] });

function zip(files: Record<string, string>): Buffer {
  const archive = new AdmZip();
  for (const [name, body] of Object.entries(files)) archive.addFile(name, Buffer.from(body));
  return archive.toBuffer();
}

describe("release zip", () => {
  it("reads the extension's folder, project, revision and panels", () => {
    const release = readReleaseZip(
      zip({ "QR_Test-R04/index.html": "<html>", "QR_Test-R04/assembly.json": assembly, "QR_Test-R04/README.txt": "hi", "QR_Test-R04/.DS_Store": "x" }),
    );
    assert.equal(release.folder, "QR_Test-R04");
    assert.deepEqual([release.project, release.revision, release.panelCount], ["QR_Test", "R04", 2]);
    assert.deepEqual(release.files.map((file) => file.path).sort(), ["README.txt", "assembly.json", "index.html"]);
    assert.equal(release.files.find((file) => file.path === "index.html")?.type, "text/html; charset=utf-8");
  });

  it("names the folder from the project when the files sit at the top", () => {
    const release = readReleaseZip(zip({ "index.html": "<html>", "assembly.json": assembly }));
    assert.equal(release.folder, "QR_Test-R04");
  });

  it("leaves out files a release shouldn't have", () => {
    const release = readReleaseZip(zip({ "index.html": "<html>", "assembly.json": assembly, "run.exe": "MZ", "server.php": "<?php" }));
    assert.deepEqual(release.files.map((file) => file.path).sort(), ["assembly.json", "index.html"]);
  });

  it("refuses zips that aren't releases", () => {
    assert.throws(() => readReleaseZip(Buffer.from("not a zip")), { code: "RELEASE_NOT_ZIP" });
    assert.throws(() => readReleaseZip(zip({ "assembly.json": assembly })), { code: "RELEASE_NO_VIEWER" });
    assert.throws(() => readReleaseZip(zip({ "index.html": "<html>" })), { code: "RELEASE_NO_ASSEMBLY" });
    assert.throws(() => readReleaseZip(zip({ "index.html": "<html>", "assembly.json": "{}" })), { code: "RELEASE_INVALID" });
  });

  it("keeps paths inside the folder", () => {
    assert.equal(cleanPath("a/./b.png"), "a/b.png");
    assert.equal(cleanPath("../x.html"), null);
    assert.equal(cleanPath("a/../../x.html"), null);
    assert.equal(cleanPath("/etc/passwd"), null);
    assert.equal(cleanPath("C:\\x.html"), null);
    assert.equal(folderName("Babu kitchen / R1"), "Babu-kitchen-R1");
  });
});
