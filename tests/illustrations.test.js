import fs from "node:fs";
import { expect, it } from "vitest";
import { iconSpec, pending } from "../tools/icon-policy.mjs";
import { auditIcons } from "../tools/icon-registry.mjs";
import { illustration } from "../src/rules/illustration";
import {
  validatePersonalContent,
  createFoundryItem,
  createAncestryJournal,
} from "../tools/personal-content.mjs";
const { entries, manifest } = validatePersonalContent();
const specs = entries.map(({ entry, pack }) => iconSpec(entry, pack));
const pathFor = (id) =>
  illustration({ relisId: id, type: specs.find((s) => s.id === id).type });
it("distingue les Ascendances, groupes et demi-lignées par leur identité", () => {
  const lineages = specs
    .filter((s) => s.type === "ancestry")
    .sort((a, b) => a.id.localeCompare(b.id));
  expect(lineages.filter((x) => x.policy === pending)).toHaveLength(2);
  const names =
    "X human elman beastkin-fox beastkin-cat beastkin-feline beastkin-dog beastkin-wolf beastkin-lizard beastkin-bear beastkin-mouse X elf half-elf dwarf half-dwarf gnome half-gnome iaa esman half-beastkin-fox half-beastkin-cat half-beastkin-feline half-beastkin-dog half-beastkin-wolf half-beastkin-lizard half-beastkin-bear half-beastkin-mouse".split(
      " ",
    );
  lineages.forEach((s, i) =>
    expect(s.expected).toBe(
      names[i] === "X" ? null : "ancestries/ancestry-" + names[i] + ".webp",
    ),
  );
});
it("réserve les images des pouvoirs et du revolver aux documents exacts", () => {
  for (const [id, file] of Object.entries({
    "MAN-0-01": "mana/ spell-mana-trait-de-mana",
    "PRA-0-01": "prana/ spell-prana-impact-pranique",
    "FLX-0-01": "flux/ spell-flux-cisaillement-de-flux",
    "MAT-WPN-034-REVOLVER-DE-CAMPAGNE": "weapons/ weapon-revolver",
  }))
    expect(pathFor(id)).toContain(file.replace(" ", "") + ".webp");
  expect(specs.some((x) => x.expected?.includes("heavy-revolver"))).toBe(false);
});
it("mutualise les Talents par rattachement, jamais par titre", () => {
  const talents = specs.filter((s) => s.type === "talent");
  expect(new Set(talents.map((s) => s.expected)).size).toBe(144);
  expect(talents.filter((s) => s.key === "talent-shooting")).toHaveLength(10);
  const spe = talents.filter(
    (s) => s.category === "progression-specialization-talents",
  );
  expect(new Set(spe.map((s) => s.expected)).size).toBe(84);
  expect(new Set(spe.map((s) => s.generic[0])).size).toBe(12);
  for (const { entry, pack } of entries.filter(
    (x) => x.entry.type === "talent",
  )) {
    const spec = iconSpec({ ...entry, name: "Tir" }, pack);
    expect(spec.key === "talent-shooting").toBe(
      entry.system.catalog.kind === "talent-competence" &&
        entry.system.catalog.skill === "Tir",
    );
  }
});
it("préserve les images personnelles et résout les anciennes icônes neutres en lecture", () => {
  const doc = {
    img: "worlds/exemple/portrait.webp",
    type: "power",
    system: { meta: { sourceRef: { relisId: "MAN-0-01" } } },
  };
  expect(illustration(doc)).toBe(doc.img);
  expect(illustration({ ...doc, img: "icons/svg/item-bag.svg" })).toContain(
    "spell-mana-trait-de-mana",
  );
  expect(doc.img).toBe("worlds/exemple/portrait.webp");
});
it("détecte orphelins, ambigüités, doublons et absence de repli sans compter deux fois une clé commune", () => {
  const s = specs.find((x) => x.type === "talent"),
    copy = { ...s, id: "copie" };
  const ok = auditIcons([s, copy], new Map([[s.generic.at(-1), "a"]]));
  expect(ok.issues).toEqual([]);
  expect(ok.missing).toHaveLength(1);
  const bad = auditIcons(
    [s, { ...copy, sub: "autre" }],
    new Map([
      ["absent", "a"],
      ["intrus", "a"],
    ]),
  );
  for (const label of [
    "Orphelin",
    "Ambiguïté",
    "Doublon",
    "Remplacement absent",
  ])
    expect(bad.issues.some((x) => x.startsWith(label))).toBe(true);
});
it("génère des chemins natifs disponibles pour les Items et leurs Journaux", () => {
  const files = new Set(
    fs
      .readdirSync("assets/icons", { recursive: true })
      .map((s) => "systems/relis/assets/icons/" + s.replaceAll("\\", "/")),
  );
  for (const { entry, pack } of entries) {
    const item = createFoundryItem(entry, manifest, "0.9.6", pack);
    expect(files.has(item.img), entry.relisId).toBe(true);
    expect(item.img).toBe(illustration(entry));
    if (entry.type === "ancestry" && entry.system.catalog.selectable !== false)
      expect(
        createAncestryJournal(entry, manifest, "0.9.6").pages[0].text.content,
      ).toContain(item.img);
  }
}, 20000);
