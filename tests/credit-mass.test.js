import { it, expect, vi } from "vitest";
import credit from "../content/personal/packs/material-resources/physical-currency/MAT-RES-CREDIT.json";
import { carriedMass } from "../src/rules/equipment";
import { cashSummary } from "../src/rules/personal-material";
it("conserve le solde en crédits sans masse ni charge inconnue", async () => {
  expect(credit.system.physical.massEach).toBe(0);
  expect(credit.system.catalog.measure.gParSupport).toBe(0);
  vi.stubGlobal("foundry", {
    data: { fields: {} },
    abstract: {
      TypeDataModel: class {
        prepareDerivedData() {}
      },
    },
  });
  try {
    const { ResourceData } = await import("../src/data/item-models");
    for (const [currencyId, massEach, expected] of [
      ["credit", 0, 0],
      ["credit", null, 0],
      ["credit", 0.01, 0.01],
      ["other", null, null],
    ]) {
      const system = Object.assign(new ResourceData(), {
        physical: { quantity: 5000, unit: "count", massEach },
        currencyProfile: { ...credit.system.currencyProfile, currencyId },
      });
      system.prepareDerivedData();
      expect(system.physical.massEach).toBe(expected);
      if (expected !== 0) continue;
      expect(system.derived.physical.mass).toBe(0);
      const items = [{ id: "cash", type: "resource", system }];
      expect(carriedMass(items, { id: "primary" })).toMatchObject({
        mass: 0,
        missing: 0,
      });
      expect(cashSummary(items)[0].amount).toBe(5000);
    }
  } finally {
    vi.unstubAllGlobals();
  }
});
