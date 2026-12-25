import { registerItemHooks } from "../src/hooks/items";
import fs from "node:fs";
import { it, expect, vi } from "vitest";
import { createCharacterDraft } from "../src/rules/character-creation";
import { finalizeCharacterDraft } from "../src/services/character-build";
import { stock } from "../src/rules/creation-loadout";
import { equipmentPlan } from "../src/rules/creation-plan";
import { buildOwnedItemSystem } from "../src/data/item-defaults";
vi.mock("../src/rules/character-creation", async (importOriginal) => ({
  ...(await importOriginal()),
  deriveCharacterCreation: () => ({ diagnostics: [] }),
  characterActorSource: (d) => ({
    system: { progression: { automaticGrants: [] } },
    flags: { relis: { characterCreation: { draftId: d.id } } },
  }),
}));
it("nettoie une tentative partielle puis relit la nouvelle sans double création", async () => {
  const d = createCharacterDraft("transaction");
  d.resources.grantChoices = { tenue: "136", choix: "WPN31" };
  d.resources.purchasedPackageIds = ["medecin-terrain"];
  const registry = new Map(),
    packs = new Map();
  for (const k of [
    ...equipmentPlan(d).all.map((x) => x.key),
    "MAT-RES-CREDIT",
  ]) {
    const r = stock[k],
      uuid = "Compendium." + r.packId + ".Item." + k;
    const folder = "content/personal/packs/" + r.packId.slice(6) + "/";
    const file = fs
      .readdirSync(folder, { recursive: true })
      .find((f) => f.endsWith(r.relisId + ".json"));
    const model = JSON.parse(fs.readFileSync(folder + file, "utf8"));
    const data = {
      name: r.name,
      type: r.type,
      system: {
        meta: { relisId: r.relisId },
        ...model.system,
        level: r.level,
        physical: { ...model.system.physical, quantity: 1 },
        referencePrice: { amount: r.price },
      },
    };
    const doc = {
      ...data,
      documentName: "Item",
      pack: r.packId,
      uuid,
      toObject: () => globalThis.structuredClone(data),
    };
    registry.set(uuid, doc);
    if (!packs.has(r.packId)) packs.set(r.packId, new Map());
    packs.get(r.packId).set(k, doc);
  }
  const world = {
    user: { isGM: true },
    actors: [],
    packs: {
      get: (id) => ({ getIndex: async () => packs.get(id) ?? new Map() }),
    },
  };
  let fail = true,
    rejectOne = false;
  const hooks = {},
    warn = vi.fn();
  vi.stubGlobal("Hooks", {
    on: (name, fn) => {
      hooks[name] = fn;
    },
  });
  vi.stubGlobal("ui", { notifications: { warn } });
  registerItemHooks();
  const update = (obj, patch) => {
    for (const [path, value] of Object.entries(patch)) {
      const names = path.split("."),
        end = names.pop();
      const target = names.reduce((a, k) => (a[k] ??= {}), obj);
      target[end] = value;
    }
  };
  const create = vi.fn(async (data) => {
    const actor = {
      ...data,
      uuid: "Actor." + data._id,
      items: new Map(),
      delete: async () => {
        registry.delete(actor.uuid);
        world.actors.pop();
      },
      update: async (patch) => update(actor, patch),
      createEmbeddedDocuments: async (_, sources) => {
        const items = sources.map((x, i) => ({
          ...globalThis.structuredClone(x),
          parent: actor,
          id: String(i),
          uuid: actor.uuid + ".Item." + i,
          system: buildOwnedItemSystem(
            x.system,
            x.flags.core.sourceId,
            x.name,
            x.type,
            true,
            () => String(i).padStart(16, "0"),
          ),
        }));
        if (fail) items.pop();
        for (const item of items) actor.items.set(item.id, item);
        actor.items[Symbol.iterator] = actor.items.values;
        return items.reverse();
      },
      updateEmbeddedDocuments: async (_, updates, options = {}) =>
        updates.flatMap((u, i) => {
          const x = actor.items.get(u._id);
          if (
            hooks.preUpdateItem(x, u, options) === false ||
            (rejectOne && i === 0)
          )
            return [];
          update(x, u);
          return [x];
        }),
    };
    world.actors.push(actor);
    registry.set(actor.uuid, actor);
    return actor;
  });
  vi.stubGlobal("game", world);
  vi.stubGlobal("Actor", { implementation: { create } });
  vi.stubGlobal("fromUuid", async (uuid) => registry.get(uuid));
  try {
    const before = globalThis.structuredClone(d);
    await expect(finalizeCharacterDraft(d)).rejects.toThrow("partielle");
    expect(world.actors).toHaveLength(0);
    expect(d).toEqual(before);
    fail = false;
    rejectOne = true;
    await expect(finalizeCharacterDraft(d)).rejects.toThrow(
      "Raccordement incomplet",
    );
    expect(world.actors).toHaveLength(0);
    expect(d).toEqual(before);
    rejectOne = false;
    const [first, second] = await Promise.all([
      finalizeCharacterDraft(d),
      finalizeCharacterDraft(d),
    ]);
    expect(second).toBe(first);
    expect(first.flags.relis.characterCreation.status).toBe("complete");
    expect(await finalizeCharacterDraft(d)).toBe(first);
    expect(create).toHaveBeenCalledTimes(3);
    expect(world.actors).toHaveLength(1);
    expect(warn).not.toHaveBeenCalled();
    const installed = [...first.items.values()].filter(
      (x) => x.system.physical?.hostRef?.uuid,
    );
    expect(installed.length).toBeGreaterThan(0);
    for (const x of installed) {
      expect(
        x.system.physical.hostRef.uuid.startsWith(first.uuid + ".Item."),
      ).toBe(true);
      expect(x.system.provenance?.manualOverrides ?? []).toEqual([]);
    }
    expect(
      hooks.preUpdateItem(
        installed[0],
        { system: { physical: { equipState: "carried" } } },
        {},
      ),
    ).toBe(false);
    expect(warn).toHaveBeenCalledWith(
      "Changer l’état d’équipement depuis l’inventaire de l’Actor.",
    );
  } finally {
    vi.unstubAllGlobals();
  }
});
