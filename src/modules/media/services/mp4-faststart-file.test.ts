import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { optimizeMp4FastStartFile } from "./mp4-faststart-file.js";
import { optimizeMp4FastStart } from "./mp4-faststart.service.js";

function box(type: string, payload: Buffer): Buffer {
  const header = Buffer.alloc(8);
  header.writeUInt32BE(8 + payload.length, 0);
  header.write(type, 4, 4, "ascii");
  return Buffer.concat([header, payload]);
}

/** ftyp + mdat (bigger than one 1 MB copy piece) + moov at the end, like a phone recording. */
function slowStartMp4(): Buffer {
  const ftyp = box("ftyp", Buffer.from("mp42\x00\x00\x00\x00mp42isom", "binary"));
  const mdat = box("mdat", randomBytes(2.5 * 1024 * 1024));
  const tkhd = Buffer.alloc(84);
  tkhd.writeUInt16BE(1280, 76);
  tkhd.writeUInt16BE(720, 80);
  const stco = Buffer.alloc(16);
  stco.writeUInt32BE(2, 4);
  stco.writeUInt32BE(ftyp.length + 8, 8);
  stco.writeUInt32BE(ftyp.length + 8 + 1000, 12);
  const moov = box("moov", box("trak", Buffer.concat([box("tkhd", tkhd), box("mdia", box("minf", box("stbl", box("stco", stco))))])));
  return Buffer.concat([ftyp, mdat, moov]);
}

async function withTempDir(run: (dir: string) => Promise<void>) {
  const dir = await mkdtemp(join(tmpdir(), "faststart-test-"));
  try {
    await run(dir);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

describe("optimizeMp4FastStartFile", () => {
  it("writes exactly what the in-memory version produces, into a new file", async () => {
    await withTempDir(async (dir) => {
      const video = slowStartMp4();
      const path = join(dir, "in.mp4");
      await writeFile(path, video);

      const result = await optimizeMp4FastStartFile(path, video.length);
      assert.equal(result.optimized, true);
      assert.notEqual(result.path, path);
      assert.equal(result.width, 1280);
      assert.equal(result.height, 720);
      assert.equal(result.size, video.length);
      assert.deepEqual(await readFile(result.path), optimizeMp4FastStart(video).buffer);
      // The original is left alone.
      assert.deepEqual(await readFile(path), video);
    });
  });

  it("keeps a video that already starts fast, and still reads its size", async () => {
    await withTempDir(async (dir) => {
      const fast = optimizeMp4FastStart(slowStartMp4()).buffer;
      const path = join(dir, "fast.mp4");
      await writeFile(path, fast);
      const result = await optimizeMp4FastStartFile(path, fast.length);
      assert.equal(result.optimized, false);
      assert.equal(result.path, path);
      assert.equal(result.width, 1280);
    });
  });

  it("leaves a file that isn't an MP4 unchanged", async () => {
    await withTempDir(async (dir) => {
      const path = join(dir, "x.mp4");
      await writeFile(path, "not a video");
      const result = await optimizeMp4FastStartFile(path, 11);
      assert.deepEqual(result, { path, size: 11, optimized: false });
    });
  });
});
