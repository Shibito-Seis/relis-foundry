import fs from "node:fs";
import { it, expect } from "vitest";
import { stock, materialById } from "../src/rules/creation-loadout";
import {
  createCharacterDraft,
  startingPurchaseTotal,
} from "../src/rules/character-creation";
import { equipmentPlan } from "../src/rules/creation-plan";
import {
  atCreation,
  compatibleAccessories,
  quoteOrder,
  mergeOrder,
  repriceCart,
} from "../src/rules/optional-purchases";
const root = "content/personal/packs/";
const models = fs
  .readdirSync(root, { recursive: true })
  .filter((x) => x.startsWith("material-") && x.endsWith(".json"))
  .map((x) => {
    const e = JSON.parse(fs.readFileSync(root + x, "utf8"));
    return {
      ...e,
      id: e.relisId,
      uuid: "Item." + e.relisId,
      packId: "relis." + x.split(/[\\/]/)[0],
      catalog: e.system.catalog,
      level: e.system.level,
      referencePrice: e.system.referencePrice,
    };
  });
const offers = models.filter(atCreation),
  catalog = new Map(offers.map((e) => [e.id, e])),
  id = (k) => stock[k].relisId,
  get = (k) => catalog.get(id(k)),
  parts = (k) => compatibleAccessories(get(k), offers);
const extras = (k, quantities = {}, previous = new Map(), budget = 5000) =>
  quoteOrder(
    get(k),
    1,
    new Map(Object.entries(quantities).map(([v, n]) => [id(v), n])),
    parts(k),
    catalog,
    previous,
    budget,
  );
it("propose les alimentations effectives du stock vendable, y compris les trente hôtes documentés", () => {
  expect(offers).toHaveLength(490);
  let hosts = 0;
  for (const e of offers) {
    const x = materialById.get(e.id),
      choices = compatibleAccessories(e, offers).map((p) => p.id);
    if (x.feed || x.battery) hosts++;
    for (const ref of [x.battery, ...(x.feed ?? []).slice(0, 2)].filter(
      Boolean,
    ))
      expect(choices, x.name).toContain(id(ref));
    expect(choices).not.toContain(id("138"));
    expect(new Set(choices).size).toBe(choices.length);
  }
  expect(hosts).toBe(30);
}, 20000);
it("limite les offres au catalogue disponible, sans rendre une munition compatible par son prix", () => {
  expect(atCreation({ ...get("M133"), level: 2 })).toBe(false);
  expect(
    atCreation({ ...get("M133"), catalog: { saleAtCreation: false } }),
  ).toBe(false);
  expect(atCreation({ ...get("M133"), referencePrice: { amount: 1 } })).toBe(
    false,
  );
  expect(parts("WPN31").map((p) => p.id)).toEqual(
    expect.arrayContaining(["MOD1", "MOD2", "CHG1", "BAL-22LR"].map(id)),
  );
  expect(() => extras("133", { CHG1: 1 })).toThrow();
  expect(() => extras("WPN31", { "BAL-357M": 1 })).toThrow();
  expect(parts("BAT1")).toHaveLength(0);
  expect(parts("WPN77").map((p) => p.id)).toContain(id("ARW-SHORT"));
});
it("conserve l’article seul par défaut avec avertissement et sans ajout obligatoire", () => {
  const q = extras("133", { M133: 0 });
  expect([q.rows.length, q.price, q.grams]).toEqual([1, 900, 500]);
  expect(q.warnings.length).toBeGreaterThan(0);
  expect(extras("WPN31").price).toBe(300);
});
it("chiffre cassette, dards et doses sans les lier ni les charger", () => {
  const q = extras("133", { M133: 1, "DARD-9": 3, PHA14: 1, 227: 1, 228: 1 });
  expect([q.price, q.grams, q.balance]).toEqual([1218, 766, 3782]);
  expect(q.warnings).toEqual([]);
  const d = createCharacterDraft("vente");
  d.resources.purchasedEquipment = mergeOrder([], q.rows, 5000);
  const plan = equipmentPlan(d);
  expect(plan.paid.every((l) => !l.link)).toBe(true);
  expect(plan.price).toBe(1218);
  expect(startingPurchaseTotal(d)).toBe(plan.price);
  d.resources.purchasedEquipment = d.resources.purchasedEquipment.filter(
    (e) => e.relisId !== id("M133"),
  );
  expect(equipmentPlan(d).price).toBe(1038);
});
it("le panier reste intact pendant la consultation, l’annulation ou le rejet d’une ligne", () => {
  const original = mergeOrder([], extras("WPN31").rows, 300);
  const before = JSON.stringify(original),
    q = extras("WPN31", { CHG1: 1, "BAL-22LR": 4 });
  expect(q.price).toBe(334);
  expect(q.grams).toBe(660);
  expect(JSON.stringify(original)).toBe(before);
  expect(() => mergeOrder(original, q.rows, 333)).toThrow();
  expect(() =>
    mergeOrder(
      original,
      [...q.rows, { selection: get("BAT1"), quantity: 0 }],
      5000,
    ),
  ).toThrow();
  expect(() =>
    extras("WPN31", { CHG1: 2 }, new Map([[id("CHG1"), 998]])),
  ).toThrow();
  expect(JSON.stringify(original)).toBe(before);
  expect(
    mergeOrder(original, q.rows, 334)[0].catalog.creationPurchaseQuantity,
  ).toBe(2);
});
it("recalcule le panier hérité une seule fois sans modifier les quantités", () => {
  const cart = mergeOrder([], extras("133").rows, 900);
  cart[0].catalog.creationPurchaseUnitPrice = 1536;
  expect(repriceCart(cart)).toEqual([get("133").name]);
  expect(cart[0].catalog.creationPurchaseUnitPrice).toBe(900);
  expect(repriceCart(cart)).toEqual([]);
  expect(cart[0].catalog.creationPurchaseQuantity).toBe(1);
});
it("distingue le conditionnement EM-4 et les deux alimentations du fusil hybride", () => {
  const q = extras("202", { M202: 1, BAT2: 1, "EM-4": stock["EM-4"].packSize });
  expect(q.rows[3].quantity).toBe(12);
  expect(q.price).toBe(2800 + 560 + stock.BAT2.price + 144);
  expect(q.grams).toBe(4200 + 220 + stock.BAT2.g + 150);
  expect(q.warnings).toEqual([]);
  expect(() => extras("202", { BAT1: 1 })).toThrow();
});
