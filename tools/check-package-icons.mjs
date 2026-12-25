import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { ClassicLevel } from "classic-level";
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "relis-icons-"));
const read = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
const index = read("src/data/illustrations.json"),
  manifest = read("system.json");
const zip = path.resolve("build/relis-v" + manifest.version + ".zip");
try {
  const win = process.platform === "win32";
  execFileSync(
    win
      ? path.join(process.env.SystemRoot ?? "C:/Windows", "System32", "tar.exe")
      : "unzip",
    win ? ["-xf", zip] : ["-q", zip],
    { cwd: tmp },
  );
  assert.deepEqual(read(path.join(tmp, "system.json")), manifest);
  const folder = path.join(tmp, "assets/icons");
  const files = fs
    .readdirSync(folder, { recursive: true })
    .filter((f) => fs.statSync(path.join(folder, f)).isFile())
    .map((f) => f.split(path.sep).join("/"));
  assert.deepEqual(files.sort(), Object.keys(index.hashes).sort());
  for (const f of files)
    assert.equal(
      createHash("sha256")
        .update(fs.readFileSync(path.join(folder, f)))
        .digest("hex"),
      index.hashes[f],
      f,
    );
  let items = 0,
    pages = 0,
    journals = 0;
  function expected(id, type) {
    const f = index.images[id] ?? index.defaults[type];
    assert.ok(files.includes(f), String(id) + " " + type);
    return "systems/relis/assets/icons/" + f;
  }
  for (const pack of manifest.packs) {
    const db = new ClassicLevel(path.join(tmp, pack.path), {
      createIfMissing: false,
    });
    try {
      for await (const [key, value] of db.iterator()) {
        const doc = JSON.parse(value);
        if (key.startsWith("!items!")) {
          items++;
          assert.equal(
            doc.img,
            expected(doc.system.meta.relisId, doc.type),
            doc.name,
          );
        }
        if (key.startsWith("!journal!")) journals++;
        if (key.startsWith("!journal.pages!")) {
          pages++;
          assert.ok(
            doc.text.content.includes(
              expected(doc.flags.relis.ancestryRelisId, "ancestry"),
            ),
            doc.name,
          );
        }
      }
    } finally {
      await db.close();
    }
  }
  assert.ok(items > 0 && pages > 0);
  assert.equal(pages, journals);
  console.log({ items, pages, journals, files: files.length });
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
