import { it, expect } from "vitest";
import {
  stock,
  materialById,
  bundle,
  grants,
  chooseGrant,
  matchFacets,
  permittedPurchase,
} from "../src/rules/creation-loadout";
import { equipmentPlan, purchaseBundle } from "../src/rules/creation-plan";
import { createCharacterDraft } from "../src/rules/character-creation";
import { STARTING_EQUIPMENT_PACKAGES as kits } from "../src/rules/starting-equipment";
import { verifyOccurrences } from "../src/services/character-build";
it("vérifie toutes les sources, y compris les niveaux zéro", () => {
  expect(materialById.size).toBe(955);
  expect(
    [...materialById.values()].filter(
      (x) => !x.relisId.startsWith("MAT-D3-") && x.type === "weapon",
    ),
  ).toHaveLength(111);
  for (const row of Object.values(stock)) {
    if (permittedPurchase(row.relisId)) {
      expect([0, 1]).toContain(row.level);
      expect(purchaseBundle(row.relisId, 1).missing, row.name).toBe(0);
    }
  }
  expect(
    matchFacets(
      { type: ["arc"], accès: ["civil"] },
      { type: ["épée", "arc"], accès: ["civil"] },
    ),
  ).toBe(true);
  expect(
    matchFacets({ type: ["arc"] }, { type: ["arc"], accès: ["civil"] }),
  ).toBe(false);
});
it("développe toutes les options avec des liens locaux uniques", () => {
  expect(grants).toHaveLength(235);
  for (const g of grants)
    for (const spec of g.options) {
      const k = bundle(spec, g.id, 3);
      expect(k.missing, spec).toBe(0);
      expect(k.lines.length + k.rights.length).toBeGreaterThan(0);
      expect(new Set(k.lines.map((x) => x.occurrence)).size).toBe(
        k.lines.length,
      );
      for (const l of k.lines)
        if (l.link)
          expect(k.lines.some((x) => x.occurrence === l.link)).toBe(true);
    }
  const d = createCharacterDraft("test"),
    s = grants.find(
      (g) => g.label.includes("Sniper") && g.role === "principale",
    )!;
  expect(() => chooseGrant(d, s.id, "202")).toThrow();
  d.path.primarySpecialization = { relisId: s.id.split("::")[0] } as any;
  expect(() => chooseGrant(d, s.id, "WPN31")).toThrow();
  for (const spec of s.options) {
    chooseGrant(d, s.id, spec);
    const plan = equipmentPlan(d, {
      id: "body",
      carrying: { loaded: 1, overloaded: 2 },
    });
    expect(plan.total.defined).toBe(true);
    expect(plan.free.some((l) => l.key === spec)).toBe(true);
  }
  expect(
    bundle("202", "em", 3).lines.filter((l) => l.key === "EM-4"),
  ).toHaveLength(3);
});
it("valorise huit compositions complètes et deux trios médicaux", () => {
  expect(kits).toHaveLength(8);
  for (const k of kits) {
    expect(k.cost).toBeLessThanOrEqual(5000);
    expect(k.discount).toBeGreaterThanOrEqual(5);
    expect(k.discount).toBeLessThanOrEqual(10);
    expect(k.detail).toBeCloseTo(
      k.contents.reduce((a, l) => a + stock[l.key]!.price! * l.quantity, 0),
    );
  }
  for (const key of ["PHA14", "227", "228"])
    expect(kits[4]!.contents.filter((l) => l.key === key)).toHaveLength(2);
});
it("distingue la copie locale de son modèle et refuse les créations partielles", () => {
  const flags = {
      core: { sourceId: "Compendium.a" },
      relis: { canonicalId: "A", occurrence: "o" },
    },
    source = {
      name: "x",
      flags,
      type: "weapon",
      system: { meta: { relisId: "A" } },
    },
    copy = {
      ...source,
      id: "1",
      uuid: "Actor.y.Item.1",
      system: {
        meta: {
          relisId: "B",
          sourceRef: { relisId: "A", uuid: "Compendium.a" },
        },
      },
    } as any;
  expect(verifyOccurrences([source], [copy]).get("o")).toBe(copy);
  expect(() => verifyOccurrences([source], [])).toThrow();
  copy.system.meta.relisId = "A";
  expect(() => verifyOccurrences([source], [copy])).toThrow();
});

import {
  startingPackageRows,
  initialPhysicalCredits,
} from "../src/rules/character-creation";
it("vérifie 48 soldes et les boîtes de trente unités", () => {
  for (const [id, budget] of [
    ["CRE-HCP-004-SANS-LE-SOU", 0],
    ["CRE-HCP-003-TRES-PAUVRE", 1250],
    ["CRE-HCP-002-PAUVRE", 2500],
    ["", 5000],
    ["CRE-AVT-015-RICHE", 50000],
    ["CRE-AVT-016-TRES-RICHE", 150000],
  ] as const) {
    const d = createCharacterDraft("budget");
    if (id)
      d.profile[id.includes("HCP") ? "drawbacks" : "advantages"].push({
        relisId: id,
      } as any);
    expect(initialPhysicalCredits(d)).toBe(budget);
    for (const k of startingPackageRows(d)) {
      expect(k.after).toBe(budget - k.cost);
      expect(k.affordable).toBe(k.cost <= budget);
    }
  }
  const box = purchaseBundle("BAL-357M", 30);
  expect(box.price).toBe(90);
  expect(box.lines[0]?.quantity).toBe(30);
});

it("retire les droits inactifs et différencie les doublons utiles", () => {
  const d = createCharacterDraft("droits");
  d.resources.grantChoices = { tenue: "136", choix: "WPN31" };
  const sniper = grants.find(
    (g) => g.label.includes("Sniper") && g.role === "secondaire",
  )!;
  expect(equipmentPlan(d).grants).toHaveLength(3);
  d.path.secondarySpecializations.push({
    relisId: sniper.id.split("::")[0],
  } as any);
  expect(equipmentPlan(d).grants).toHaveLength(4);
  d.path.secondarySpecializations = [];
  expect(() => chooseGrant(d, sniper.id, sniper.options[0]!)).toThrow();
  d.resources.purchasedPackageIds = ["survie-eva"];
  const plan = equipmentPlan(d);
  expect(plan.warnings.length).toBeGreaterThan(0);
  expect(plan.total.mass).toBeCloseTo(plan.paidMass + plan.freeMass);
  expect(plan.all.filter((l) => l.key === "WPN31")).toHaveLength(2);
  expect(plan.price).toBe(1720);
});
import {
  purchaseUnitPrice,
  startingPurchaseTotal,
  remainingPhysicalCredits,
} from "../src/rules/character-creation";

it("vend le projecteur et le pistolet seuls sans altérer la dotation ni le forfait médical", () => {
  const d = createCharacterDraft("remplacement");
  d.resources.grantChoices = { tenue: "136", choix: "WPN31" };
  d.resources.purchasedPackageIds = ["medecin-terrain"];
  const before = equipmentPlan(d);
  const purchases = ["133", "WPN31"].map(
    (key) =>
      ({
        ...stock[key]!,
        catalog: {
          creationPurchaseQuantity: 1,
          creationPurchaseUnitPrice: 9999,
        },
      }) as any,
  );
  d.resources.purchasedEquipment = purchases;
  const after = equipmentPlan(d);
  expect(purchases.map(purchaseUnitPrice)).toEqual([900, 300]);
  expect(after.price).toBe(3500);
  expect(startingPurchaseTotal(d)).toBe(3500);
  expect(remainingPhysicalCredits(d)).toBe(1500);
  expect(after.free).toEqual(before.free);
  expect(after.free.some((x) => x.key === "CHG1")).toBe(true);
  expect(after.paid.slice(2)).toEqual(before.paid);
  expect(after.paid.slice(0, 2).map((x) => x.key)).toEqual(["133", "WPN31"]);
  expect(after.paidMass - before.paidMass).toBeCloseTo(0.94);
});
it("n’ajoute aucun composant implicite aux achats libres du catalogue", () => {
  for (const item of materialById.values()) {
    if (!permittedPurchase(item.relisId)) continue;
    const buy = purchaseBundle(item.relisId, 2);
    expect(buy.price, item.name).toBe(2 * item.price!);
    expect(buy.grams, item.name).toBeCloseTo(2 * item.g!);
    expect(
      buy.lines.every((l) => l.key === item.key && !l.link),
      item.name,
    ).toBe(true);
    expect(buy.lines.reduce((n, l) => n + l.quantity, 0)).toBe(2);
    if (item.type === "weapon")
      expect(new Set(buy.lines.map((l) => l.occurrence)).size).toBe(2);
  }
  for (const key of [
    "M133",
    "DARD-9",
    "PHA14",
    "227",
    "228",
    "CHG1",
    "BAL-22LR",
    "BAT2",
  ])
    expect(permittedPurchase(stock[key]!.relisId), key).toBe(true);
  for (const n of [0, -1, 1.5, 1000])
    expect(() => purchaseBundle(stock["133"]!.relisId, n)).toThrow();
});
