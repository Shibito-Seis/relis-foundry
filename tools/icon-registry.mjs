import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import { validatePersonalContent } from "./personal-content.mjs";
import { iconSpec, pending, reserved } from "./icon-policy.mjs";
const root = "assets/icons",
  index = "src/data/illustrations.json";
const json = (v) => JSON.stringify(v, null, 2) + "\n";
const filesAt = (dir) =>
  fs
    .readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((d) => !d.isDirectory())
    .map((d) => {
      if (!d.isFile()) throw Error("Lien interdit " + d.name);
      return path
        .relative(dir, path.join(d.parentPath, d.name))
        .split(path.sep)
        .join("/");
    })
    .sort();
const digest = (b) => createHash("sha256").update(b).digest("hex");
export function auditIcons(specs, files) {
  const expected = new Map(),
    used = new Set(),
    counts = new Map(),
    hashes = new Map(),
    issues = [];
  for (const s of specs) {
    if (s.expected) {
      const prev = expected.get(s.expected);
      if (
        prev &&
        (s.policy !== "mutualisée" ||
          prev.category !== s.category ||
          prev.sub !== s.sub)
      )
        issues.push("Ambiguïté " + s.expected);
      expected.set(s.expected, s);
    }
    for (const f of [s.expected, ...s.generic]) if (f) used.add(f);
  }
  for (const [f, h] of files) {
    if (!used.has(f)) issues.push("Orphelin " + f);
    if (hashes.has(h)) issues.push("Doublon " + f + " / " + hashes.get(h));
    hashes.set(h, f);
  }
  const rows = specs.map((s) => {
    const available = !!s.expected && files.has(s.expected),
      fallback = s.generic.find((f) => files.has(f)),
      actual = available ? s.expected : fallback;
    if (!actual) issues.push("Remplacement absent " + s.id);
    counts.set(actual, (counts.get(actual) ?? 0) + 1);
    return {
      ...s,
      available,
      actual,
      fallback: available ? null : fallback,
      anomaly: actual ? null : "aucune image",
    };
  });
  for (const row of rows) row.shared = counts.get(row.actual);
  const uses = new Map();
  for (const s of specs)
    if (s.expected) uses.set(s.expected, (uses.get(s.expected) ?? 0) + 1);
  const missing = [...expected.values()]
    .filter((s) => !files.has(s.expected))
    .map((s) => ({
      policy: s.policy,
      documents: uses.get(s.expected),
      ...(s.policy === "individuelle" ? { id: s.id, name: s.name } : {}),
      expected: s.expected,
      category: s.category,
      sub: s.sub,
    }));
  return { rows, issues, missing };
}
export function generate(mode, source) {
  const specs = validatePersonalContent()
    .entries.map(({ entry, pack }) => iconSpec(entry, pack))
    .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const accepted = new Set(specs.flatMap((s) => [s.expected, ...s.generic]));
  let names = filesAt(root),
    files = new Map(
      names.map((f) => [f, digest(fs.readFileSync(path.join(root, f)))]),
    ),
    copies = [];
  if (mode === "sync") {
    if (!source || path.resolve(source) === path.resolve(root))
      throw Error("Indiquer le répertoire externe des icônes.");
    for (const f of filesAt(source)) {
      if (reserved.includes(f) || !f.endsWith(".webp")) continue;
      if (!accepted.has(f))
        throw Error("Illustration sans correspondance " + f);
      const input = path.join(source, f),
        raw = fs.readFileSync(input);
      if (
        raw.toString("ascii", 0, 4) !== "RIFF" ||
        raw.toString("ascii", 8, 12) !== "WEBP" ||
        raw.readUInt32LE(4) + 8 !== raw.length
      )
        throw Error("WebP invalide " + f);
      files.set(f, digest(raw));
      copies.push([input, path.join(root, f)]);
    }
  }
  const { rows, issues, missing } = auditIcons(specs, files);
  if (issues.length) throw Error(issues.join("\n"));
  const data = {
    hashes: Object.fromEntries(
      [...files.keys()].sort().map((k) => [k, files.get(k)]),
    ),
    images: Object.fromEntries(
      rows
        .filter((r) => r.actual.endsWith(".webp"))
        .map((r) => [r.id, r.actual]),
    ),
    defaults: Object.fromEntries(
      [...new Set(rows.map((r) => r.type))]
        .sort()
        .map((t) => [t, "defaults/relis-" + t + ".svg"]),
    ),
  };
  if (["sync", "build"].includes(mode)) {
    for (const [from, to] of copies) {
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(from, to);
    }
    fs.writeFileSync(index, json(data));
  } else if (
    JSON.stringify(JSON.parse(fs.readFileSync(index, "utf8"))) !==
    JSON.stringify(data)
  )
    throw Error("Registre obsolète, exécuter npm run icons:build.");
  if (mode === "inventory") {
    fs.mkdirSync("build", { recursive: true });
    fs.writeFileSync("build/illustrations.json", json(rows));
    fs.writeFileSync("build/illustrations-manquantes.json", json(missing));
  }
  const count = (p) => missing.filter((x) => x.policy === p).length;
  console.log({
    webp: [...files.keys()].filter((f) => f.endsWith(".webp")).length,
    files: files.size,
    documents: rows.length,
    illustrated: rows.filter((r) => r.available).length,
    individualMissing: count("individuelle"),
    sharedMissing: count("mutualisée"),
    pending: rows.filter((r) => r.policy === pending).length,
    undecided: [
      ...new Set(
        rows.filter((r) => r.policy === pending).map((r) => r.category),
      ),
    ],
  });
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  generate(process.argv[2] ?? "check", process.argv[3]);
