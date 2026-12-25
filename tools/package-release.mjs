import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const manifest = JSON.parse(
  fs.readFileSync(path.join(root, "system.json"), "utf8"),
);
const buildRoot = path.join(root, "build");
const stage = path.join(buildRoot, "release-stage");
const archive = path.join(buildRoot, `relis-v${manifest.version}.zip`);
const entries = [
  "system.json",
  "scripts",
  "assets/icons",
  "styles",
  "templates",
  "lang",
  "LICENSE",
  "README.md",
  "CHANGELOG.md",
];

if (
  path.basename(stage) !== "release-stage" ||
  path.basename(buildRoot) !== "build"
) {
  throw new Error("Cible de préparation de Release invalide.");
}

fs.rmSync(stage, { recursive: true, force: true });
fs.mkdirSync(stage, { recursive: true });
for (const entry of entries)
  fs.cpSync(path.join(root, entry), path.join(stage, entry), {
    recursive: true,
  });
const runtimeContent = "content/personal/crystal-attunement.json";
fs.mkdirSync(path.dirname(path.join(stage, runtimeContent)), {
  recursive: true,
});
fs.cpSync(path.join(root, runtimeContent), path.join(stage, runtimeContent));
const generatedPacks = path.join(buildRoot, "content-packs");
if (fs.existsSync(generatedPacks)) {
  for (const entry of fs.readdirSync(generatedPacks, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    fs.cpSync(
      path.join(generatedPacks, entry.name),
      path.join(stage, "packs", entry.name),
      { recursive: true },
    );
  }
}
for (const pack of manifest.packs ?? [])
  if (!fs.existsSync(path.join(stage, pack.path)))
    throw new Error(`Compendium déclaré mais absent du paquet : ${pack.path}`);
fs.rmSync(archive, { force: true });
const windows = process.platform === "win32";
execFileSync(
  windows
    ? path.join(process.env.SystemRoot ?? "C:/Windows", "System32", "tar.exe")
    : "zip",
  windows
    ? ["-a", "-c", "-f", archive, ...fs.readdirSync(stage)]
    : ["-q", "-r", archive, "."],
  {
    cwd: stage,
    stdio: "inherit",
  },
);
console.log(path.relative(root, archive));
