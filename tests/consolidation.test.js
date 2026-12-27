import { it, expect } from "vitest";
import fs from "node:fs";
import { stock, grants, bundle } from "../src/rules/creation-loadout";
import { equipmentPlan } from "../src/rules/equipment";
import {
  ammunitionCompatibility,
  materialDiagnostics,
} from "../src/rules/personal-material";
import { STARTING_EQUIPMENT_PACKAGES as kits } from "../src/rules/starting-equipment";
const root = "content/personal/packs/";
const models = new Map(
  fs
    .readdirSync(root, { recursive: true })
    .filter((x) => x.startsWith("material-") && x.endsWith(".json"))
    .map((f) => {
      const x = JSON.parse(fs.readFileSync(root + f, "utf8"));
      return [x.relisId, x];
    }),
);
function make(k, id = k) {
  const x = globalThis.structuredClone(models.get(stock[k].relisId));
  x.id = id;
  x.uuid = "Actor.X.Item." + id;
  x.system.meta = { relisId: id };
  return x;
}
const body = { id: "primary", carrying: { hands: 2 } };
function equip(items, x, h, state = "installed") {
  return equipmentPlan(items, body, { itemId: x.id, state, hostId: h.id });
}
function apply(x, result) {
  expect(result.errors, x.name).toEqual([]);
  for (const [k, v] of Object.entries(result.patch))
    x.system.physical[k.split(".").pop()] = v;
}
it("exige un magasin de cinq et dix cartouches libres pour la précision balistique", () => {
  const x = make("201"),
    b = bundle("201", "sniper", 3);
  expect(x.system.weaponProfile).toMatchObject({
    feedKind: "internal",
    internalCapacity: 5,
    chamberId: "BAL-762L",
    pressureClass: "rifleHeavy",
    ammunitionConsumption: { single: 1 },
  });
  expect(
    b.lines.filter((l) => l.key === "BAL-762L").map((l) => l.quantity),
  ).toEqual([5, 5, 5]);
  expect(b.lines.filter((l) => l.link)).toHaveLength(1);
  expect([b.price, b.grams]).toEqual([1860, 4100]);
});
const hosts = {
  115: 3,
  127: 1,
  132: 2,
  134: 2,
  168: 1,
  171: 2,
  184: 2,
  202: 2,
  203: 2,
  222: 1,
  223: 2,
};
for (const [k, b] of Object.entries(hosts))
  it("cycle réel de la cellule sur " + k, () => {
    const h = make(k),
      x = make("BAT" + b),
      y = make("BAT" + b, "reserve"),
      bad = make(b === 1 ? "BAT6" : b === 2 ? "BAT10" : "BAT7"),
      items = [x, y, h, bad];
    const initial = JSON.stringify([
      x.system.energyProfile,
      x.system.physical.massEach,
      x.system.physical.quantity,
    ]);
    apply(x, equip(items, x, h));
    expect(x.system.physical.hostRef.uuid).toBe(h.uuid);
    expect(equip(items, y, h).errors.length).toBeGreaterThan(0);
    for (let i = 0; i < 2; i++) {
      apply(x, equip(items, x, h, "stored"));
      expect(equip(items, bad, h).errors.length).toBeGreaterThan(0);
      if (!i) apply(x, equip(items, x, h));
    }
    apply(y, equip(items, y, h));
    expect(
      JSON.stringify([
        x.system.energyProfile,
        x.system.physical.massEach,
        x.system.physical.quantity,
      ]),
    ).toBe(initial);
  });
it("contrôle les interfaces optiques sans accorder un rail à toutes les armes", () => {
  const tireur = grants.find((x) => x.label === "Tireur" && x.role === "voie");
  for (const k of ["WPN31", "WPN53"])
    for (const m of ["MOD1", "MOD2"]) {
      expect(tireur.options).toContain(k + " " + m);
      const h = make(k),
        x = make(m),
        y = make(m, "autre"),
        bad = make("WPN4");
      expect(equip([x, bad], x, bad).errors.length).toBeGreaterThan(0);
      apply(x, equip([h, x], x, h));
      expect(equip([h, x, y], y, h).errors.length).toBeGreaterThan(0);
    }
});
function check(lines) {
  const map = new Map(
      lines.map((l) => [l.occurrence, make(l.key, l.occurrence)]),
    ),
    items = [...map.values()];
  for (const l of lines) {
    const x = map.get(l.occurrence);
    x.system.physical.quantity = l.quantity;
    expect([0, 1]).toContain(x.system.level);
    if (!l.link) continue;
    const h = map.get(l.link);
    expect(h).toBeDefined();
    if (l.relation === "hostRef") apply(x, equip(items, x, h));
    if (["containerRef", "internal"].includes(l.relation)) {
      expect(ammunitionCompatibility(x, h)).toEqual([]);
      if (h.system.weaponProfile?.feedKind === "chamber") {
        expect(l.quantity).toBe(1);
        expect(
          assertAmmunitionLoad(x, h, l.quantity, items, "chamber").sequenceKey,
        ).toBe("chamberLoad");
      } else
        expect(l.quantity).toBeLessThanOrEqual(
          h.system.magazineProfile?.capacity ??
            h.system.weaponProfile.internalCapacity,
        );
    }
  }
}
it("vérifie chaque lot de chaque rôle et les huit forfaits avec le moteur individuel", () => {
  expect(grants.slice(3).reduce((s, t) => s + t.options.length, 0)).toBe(400);
  for (const g of grants)
    for (const spec of g.options)
      check(
        bundle(spec, g.id, ["principale", "voie"].includes(g.role) ? 3 : 2)
          .lines,
      );
  for (const k of kits) check(k.contents);
  expect(kits.map((k) => k.cost)).toEqual([
    1760, 2790, 2540, 1520, 2300, 2040, 2890, 1720,
  ]);
});
import { vi } from "vitest";
import { slotProfileErrors } from "../src/rules/equipment-slots";
import { assertAmmunitionLoad } from "../src/rules/personal-material";
import { visibleFacets, facetLabel } from "../src/rules/catalog-navigation";
import {
  requestTool,
  approveTool,
  toolAuthorized,
} from "../src/services/creation-approval";
it("vérifie les données des 955 fiches et les descriptions de création", () => {
  expect(models.size).toBe(955);
  const descriptions = new Set();
  for (const k of Object.keys(stock)) {
    const x = make(k),
      s = x.system,
      f = s.catalog.facets;
    expect(
      [
        ...materialDiagnostics(x),
        ...slotProfileErrors(s.physical.equipmentProfile, x.type),
      ],
      k,
    ).toEqual([]);
    for (const n of [
      "Catégorie",
      "Famille",
      "Sous-famille",
      "Fonction",
      "Conditionnement",
      ...(x.type === "weapon"
        ? ["Mains", "Technologie", "Usage", "Compétence"]
        : []),
    ])
      expect(f[n]?.length, k + n).toBeGreaterThan(0);
    expect(stock[k].price, k).not.toBe(0);
    if (stock[k].relisId === "MAT-RES-CREDIT") expect(stock[k].g, k).toBe(0);
    else expect(stock[k].g, k).not.toBe(0);
    if (/^MAT-D3-/.test(stock[k].relisId)) {
      expect(s.description.length, k).toBeGreaterThan(90);
      descriptions.add(s.description);
    }
    for (const t of s.catalog.weaponTraits ?? [])
      expect(t.family, k).not.toMatch(/[;|+]/);
    for (const mode of s.weaponProfile?.modeIds ?? [])
      expect(f.Cadence, k).toContain(mode);
  }
  expect(descriptions.size).toBe(194);
});
it("filtre les familles et traduit les interfaces", () => {
  const fr = JSON.parse(fs.readFileSync("lang/fr.json", "utf8")),
    lookup = (k) => k.split(".").reduce((v, n) => v?.[n], fr);
  vi.stubGlobal("game", {
    i18n: { has: (k) => !!lookup(k), localize: lookup },
  });
  try {
    expect(facetLabel("Mains", "two")).toMatch(/deux|2/i);
    const rows = [make("201"), make("128")].map((x) => x.system.catalog.facets);
    expect([...visibleFacets(rows, { Catégorie: ["Armes"] }).Famille]).toEqual([
      "physicalLongGun",
    ]);
  } finally {
    vi.unstubAllGlobals();
  }
});
it("refuse la surcharge et le mauvais calibre du magasin interne", () => {
  const rifle = make("201"),
    round = make("BAL-762L"),
    wrong = make("EM-4");
  rifle.system.physical.quantity = 1;
  round.system.physical.quantity = wrong.system.physical.quantity = 10;
  const load = (a, n) =>
    assertAmmunitionLoad(a, rifle, n, [a, rifle], "internal");
  expect(() => load(round, 5)).not.toThrow();
  expect(() => load(round, 6)).toThrow();
  expect(() => load(wrong, 1)).toThrow();
});
it("préserve les réserves et les masses des deux autres orientations", () => {
  for (const [k, c, m] of [
    ["202", 5056, 5490],
    ["203", 2760, 3605],
  ]) {
    const b = bundle(k, "sniper", 3);
    expect([b.price, b.grams]).toEqual([c, m]);
    const cells = b.lines.filter((x) => x.key === "BAT2");
    expect(cells.reduce((v, l) => v + l.quantity, 0)).toBe(3);
    expect(cells.filter((x) => x.link)).toHaveLength(1);
    expect(
      b.lines.filter((l) => l.key === "EM-4").map((l) => l.quantity),
    ).toEqual(k === "202" ? [6, 6, 6] : []);
  }
});
it("réserve les deux poignets et sépare anneau, écran, plaque et champ", () => {
  for (const [a, b, ok] of [
    ["27", "134", false],
    ["134", "199", false],
    ["199", "134", false],
    ["134", "171", false],
    ["20", "134", true],
    ["ARM1", "ARM11", true],
    ["150", "134", true],
  ]) {
    const x = make(a),
      y = make(b),
      items = [x, y];
    apply(x, equip(items, x, x, "equipped"));
    expect(equip(items, y, y, "equipped").errors.length === 0, a + b).toBe(ok);
  }
});
it("lie le sixième choix à un accord MJ pour ce joueur et ce brouillon", async () => {
  expect(grants[2].options).toHaveLength(6);
  expect(grants[2].options[5]).toBe("194");
  const user = (id, isGM) => {
    const flags = {};
    return {
      id,
      isGM,
      getFlag: (_, k) => flags[k],
      setFlag: (_, k, v) => (flags[k] = v),
    };
  };
  const player = user("p", false),
    gm = user("g", true),
    session = { user: player, users: [player, gm] },
    d = {
      frame: { ownerId: "p" },
      id: "a",
      resources: { grantChoices: { choix: "194" } },
    };
  vi.stubGlobal("game", session);
  try {
    await requestTool(d);
    expect(toolAuthorized(d)).toBe(false);
    await expect(approveTool("p", d.resources.toolRequest)).rejects.toThrow();
    session.user = gm;
    await approveTool("p", d.resources.toolRequest);
    session.user = player;
    expect(toolAuthorized(d)).toBe(true);
    expect(toolAuthorized({ ...d, id: "b" })).toBe(false);
    expect(toolAuthorized({ ...d, frame: { ownerId: "x" } })).toBe(false);
  } finally {
    vi.unstubAllGlobals();
  }
});
import {
  powerSourceCompatibility,
  magazineCompatibility,
} from "../src/rules/personal-material";
it("vérifie indépendamment les alimentations attendues et les références réellement montables", () => {
  const all = Object.keys(stock).map((k) => make(k)),
    cells = all.filter((x) => /^BAT\d+$/.test(x.id)),
    rounds = all.filter((x) => x.type === "ammunition"),
    mags = all.filter((x) => x.system.containerKind === "magazine");
  const missing = [];
  for (const x of all) {
    const s = x.system,
      h = s.weaponProfile,
      k = x.id;
    if (
      s.catalog.nativeCell &&
      !cells.some(
        (y) =>
          !powerSourceCompatibility(y, x).length &&
          !equip([x, y], y, x).errors.length,
      )
    )
      missing.push(k);
    if (!h) continue;
    if (h.attackMode === "ranged" && !["WPN77", "WPN78", "WPN79"].includes(k))
      expect(
        ["energy", "hybrid", "internal", "chamber", "detachable"],
        k,
      ).toContain(h.feedKind);
    if (["WPN77", "WPN78", "WPN79"].includes(k)) {
      expect(h.ammunitionFamilyIds).toContain("arrow");
      expect(h.feedKind).toBe("none");
    }
    if (h.attackMode === "thrown") expect(h.feedKind).toBe("none");
    if (k === "MAT-WPN-PRANA-TECHNOLAME")
      expect(h.feedKind).toBe("pranaCrystal");
    if (["202", "WPN61", "WPN62"].includes(k))
      expect(h.feedKind).toBe("hybrid");
    if (h.familyId === "energyLongGun") expect(h.feedKind).toBe("energy");
    if (["energy", "hybrid"].includes(h.feedKind))
      expect(s.catalog.nativeCell?.slots, k).toBeGreaterThan(0);
    if (h.feedKind === "internal")
      expect(h.internalCapacity, k).toBeGreaterThan(0);
    if (["internal", "chamber"].includes(h.feedKind)) {
      expect(h.chamberId, k).toBeTruthy();
      if (!rounds.some((y) => !ammunitionCompatibility(y, x).length))
        missing.push(k);
    }
    if (["hybrid", "detachable"].includes(h.feedKind))
      expect(
        mags.some(
          (m) =>
            !magazineCompatibility(m, x).length &&
            !equip([m, x], m, x).errors.length &&
            rounds.some((y) => !ammunitionCompatibility(y, m).length),
        ),
        k,
      ).toBe(true);
  }
  expect(missing.sort()).toEqual(["WPN88", "WPN92"]);
});
it("remplace séparément cellule et cassette sur un même fusil hybride", () => {
  const h = make("202"),
    a = make("M202"),
    b = make("BAT2"),
    c = make("M202", "c"),
    d = make("BAT2", "d"),
    items = [h, a, b, c, d];
  for (const x of [a, b]) apply(x, equip(items, x, h));
  for (const [x, y, z] of [
    [a, c, b],
    [b, d, c],
  ]) {
    expect(equip(items, y, h).errors.length).toBeGreaterThan(0);
    apply(x, equip(items, x, h, "stored"));
    apply(y, equip(items, y, h));
    expect(z.system.physical.hostRef.uuid).toBe(h.uuid);
  }
});
