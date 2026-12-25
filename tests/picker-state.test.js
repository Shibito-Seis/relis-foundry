import { it, expect, vi } from "vitest";
import {
  catalogView,
  orders,
  normalizeCatalogSearch,
  paintSelection,
  selectedIndex,
  purchaseAllowed,
  preventSearchSubmit,
  reconcileSkills,
} from "../src/rules/picker-state";
import { purchaseBundle } from "../src/rules/creation-plan";
import { stock } from "../src/rules/creation-loadout";
const rows = [
  {
    name: "Épée",
    search: "epee",
    level: 1,
    price: 80,
    mass: 900,
    facets: { Catégorie: ["Armes"], Famille: ["Lames"], Mains: ["one"] },
    disabled: false,
  },
  {
    name: "Arc",
    search: "arc",
    level: 0,
    price: 95,
    mass: 500,
    facets: { Catégorie: ["Armes"], Famille: ["Arcs"], Mains: ["two"] },
    disabled: true,
  },
  {
    name: "Casque",
    search: "casque",
    level: 1,
    price: 60,
    mass: null,
    facets: { Catégorie: ["Protections"], Famille: ["Casques"] },
    disabled: false,
  },
];
it("garde la référence malgré le tri, la recherche et le masquage, puis réinitialise sans débloquer", () => {
  const view = catalogView(rows, " ÉPÉE ", { Catégorie: ["Armes"] }, "mass", 0);
  expect(view.visible).toEqual([true, false, false]);
  expect(view.count).toBe(1);
  expect(view.indices).toEqual([1, 0, 2]);
  expect(normalizeCatalogSearch("  ÉpÉe  ")).toBe("epee");
  const other = catalogView(
    rows,
    "",
    { Catégorie: ["Protections"], Famille: ["Lames"], Mains: ["one"] },
    "price",
    view.selected,
  );
  expect(other.indices).toEqual([2, 0, 1]);
  expect(other.visible).toEqual([false, false, true]);
  expect(other.selected).toBe(0);
  const reset = catalogView(rows, "", {}, "name", other.selected);
  expect(reset.count).toBe(3);
  expect(reset.selected).toBe(0);
  expect(selectedIndex(rows, "1")).toBeNull();
  expect(catalogView(rows, "absent", {}, "level", 0).count).toBe(0);
  expect(catalogView(rows, "", {}, "level", null).selected).toBeNull();
});
it("cumule les valeurs d’un même groupe et croise les autres dimensions", () => {
  const v = catalogView(
    rows,
    "",
    { Catégorie: ["Armes"], Famille: ["Arcs", "Lames"], Mains: ["two"] },
    "name",
    1,
  );
  expect(v.visible).toEqual([false, true, false]);
  expect(v.selected).toBeNull();
});
it("ne propose que les tris applicables", () => {
  expect(orders(rows)).toEqual({
    name: "Nom",
    level: "Niveau",
    mass: "Masse",
    price: "Prix",
  });
  expect(
    orders(rows.map((r) => ({ ...r, level: 1, mass: null, price: null }))),
  ).toEqual({ name: "Nom" });
});
it("refuse les retours annulés, vides, indisponibles ou injectés, y compris les faux zéros", () => {
  for (const v of [
    null,
    false,
    undefined,
    NaN,
    {},
    [],
    1,
    "1",
    "",
    " ",
    -1,
    "2.0",
    3,
  ])
    expect(selectedIndex(rows, v)).toBeNull();
  expect(selectedIndex(rows, "0")).toBe(0);
  expect(selectedIndex(rows, 2)).toBe(2);
});
it("répercute surbrillance, radio et bouton après changement de ligne puis effacement", () => {
  const controls = rows.map(() => ({
    checked: false,
    pressed: "false",
    highlight: false,
  }));
  const targets = controls.map((c) => ({
    classList: {
      toggle: (k, on) => {
        if (k === "is-selected") c.highlight = on;
      },
    },
    querySelector: (q) =>
      q.startsWith("input")
        ? c
        : {
            setAttribute: (k, v) => {
              if (k === "aria-pressed") c.pressed = v;
            },
          },
  }));
  for (const index of [0, 2, null]) {
    paintSelection(targets, index);
    controls.forEach((v, i) =>
      expect(v).toEqual({
        checked: i === index,
        pressed: String(i === index),
        highlight: i === index,
      }),
    );
  }
});
it("intercepte Entrée dans la recherche sans bloquer la navigation", () => {
  const e = {
    key: "ArrowDown",
    preventDefault: vi.fn(),
    stopPropagation: vi.fn(),
  };
  preventSearchSubmit(e);
  expect(e.preventDefault).not.toHaveBeenCalled();
  e.key = "Enter";
  preventSearchSubmit(e);
  expect(e.preventDefault).toHaveBeenCalledOnce();
  expect(e.stopPropagation).toHaveBeenCalledOnce();
});
it("vérifie quantité cumulée, lot et solde avant confirmation", () => {
  const x = stock["BAL-357M"],
    lot = purchaseBundle(x.relisId, x.packSize);
  expect(lot.price).toBe(90);
  expect(purchaseAllowed(30, lot.price, 89)).toBe(false);
  expect(purchaseAllowed(30, lot.price, 90, 969)).toBe(true);
  expect(purchaseAllowed(30, lot.price, 90, 970)).toBe(false);
  for (const n of [0, NaN, -1, 1.5, 1000])
    expect(purchaseAllowed(n, 1, 100)).toBe(false);
});
it("libère les places masquées après un changement de Profil ou de Voie sans supprimer les autres choix", () => {
  const path = ["a", "c"],
    free = ["b", "c", "d"];
  expect(reconcileSkills(["a"], ["b"], path, free)).toEqual({
    pathChoices: ["c"],
    freeChoices: ["d"],
  });
  expect(path).toEqual(["a", "c"]);
  expect(free).toEqual(["b", "c", "d"]);
});
