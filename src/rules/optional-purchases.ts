import type { InventoryItemLike } from "./inventory";
import type { CatalogSelection } from "./character-creation";
import { equipmentPlan, equipmentStates } from "./equipment";
import { ammunitionCompatibility } from "./personal-material";
import {
  materialById,
  permittedPurchase,
  medicalAgents,
  stock,
} from "./creation-loadout";
import { purchaseBundle } from "./creation-plan";
import { purchaseAllowed } from "./picker-state";

export type Accessory = { id: string; group: string };
export type OrderLine = { selection: CatalogSelection; quantity: number };
export function atCreation(entry: CatalogSelection) {
  const ref = materialById.get(entry.relisId);
  return (
    !!ref &&
    permittedPurchase(entry.relisId) &&
    entry.type === ref.type &&
    entry.packId === ref.packId &&
    entry.catalog.selectable !== false &&
    entry.catalog.saleAtCreation === true &&
    (entry.level === 0 || entry.level === 1) &&
    entry.referencePrice?.amount === ref.price
  );
}
// Le moteur matériel reçoit des exemplaires de catalogue indépendants,
// sans supposer que les accessoires seront déjà montés ou chargés.
export function compatibleAccessories(
  host: InventoryItemLike,
  offers: InventoryItemLike[],
): Accessory[] {
  const result: Accessory[] = [],
    targets = [host];
  const add = (id: string, group: string) => {
    if (id !== host.id && !result.some((r) => r.id === id))
      result.push({ id, group });
  };
  for (const part of offers) {
    if (part.id === host.id || !equipmentStates(part).includes("installed"))
      continue;
    // Un accessoire sans interface ni contrainte ne fournit aucune preuve positive de compatibilité.
    const profile = part.system.physical?.equipmentProfile;
    if (
      profile?.installable &&
      !part.system.energyProfile?.kind &&
      !part.system.magazineProfile &&
      ![
        profile.hostTypes,
        profile.compatibleInterfaces,
        profile.compatibleSizes,
        profile.compatibleFamilies,
      ].some((x) => x?.length) &&
      !Object.keys(profile.requiredSlots ?? {}).length
    )
      continue;
    if (
      equipmentPlan(
        [host, part],
        { id: "primary", carrying: { hands: 2 } },
        { state: "installed", hostId: host.id, itemId: part.id },
      ).errors.length
    )
      continue;
    if (part.type === "container" && part.system.containerKind === "magazine") {
      add(part.id, "Chargeurs et cassettes");
      targets.push(part);
    } else if (
      ["battery", "pranaCrystal"].includes(part.system.energyProfile?.kind)
    )
      add(part.id, "Alimentations");
    else add(part.id, "Modules et accessoires");
  }
  for (const part of offers) {
    if (part.type !== "ammunition" || part.id === host.id) continue;
    if (targets.some((t) => !ammunitionCompatibility(part, t).length)) {
      add(part.id, "Munitions et projectiles");
    }
  }
  const dart = stock["DARD-9"]!.relisId;
  if (host.id === dart || result.some((r) => r.id === dart))
    for (const key of medicalAgents) {
      const id = stock[key]!.relisId;
      if (offers.some((p) => p.id === id))
        add(id, "Agents pour les dards médicaux");
    }
  return result;
}
export function quoteOrder(
  main: CatalogSelection,
  n: number,
  extras: ReadonlyMap<string, number>,
  compatible: Accessory[],
  catalog: ReadonlyMap<string, CatalogSelection>,
  previous: ReadonlyMap<string, number>,
  budget: number,
) {
  const rows: OrderLine[] = [];
  let price = 0,
    grams = 0;
  function add(s: CatalogSelection, q: number) {
    if (!atCreation(s) || catalog.get(s.relisId)?.uuid !== s.uuid)
      throw Error("Article indisponible à la création.");
    if (!purchaseAllowed(q, 0, 0, previous.get(s.relisId) ?? 0))
      throw Error(
        "Quantité invalide · " + s.name + " (limite cumulée de 999 unités).",
      );
    const part = purchaseBundle(s.relisId, q);
    price += part.price;
    grams += part.grams;
    rows.push({ selection: s, quantity: q });
  }
  add(main, n);
  for (const [id, q] of extras) {
    if (q === 0) continue;
    const entry = catalog.get(id);
    if (id === main.relisId || !entry || !compatible.some((x) => x.id === id))
      throw Error("Accessoire incompatible ou indisponible.");
    add(entry, q);
  }
  const balance = budget - price;
  if (!Number.isFinite(balance)) throw Error("Budget indisponible.");
  const required = materialById.get(main.relisId)!;
  const warnings: string[] = [];
  const includes = (group: string) =>
    compatible.some((c) => c.group === group && (extras.get(c.id) ?? 0) > 0);
  if (required.feed?.[0] && !includes("Chargeurs et cassettes"))
    warnings.push("chargeur ou cassette");
  if (
    (required.feed ||
      compatible.some((c) => c.group === "Munitions et projectiles")) &&
    !includes("Munitions et projectiles")
  )
    warnings.push("munitions");
  if (
    (required.battery || compatible.some((c) => c.group === "Alimentations")) &&
    !includes("Alimentations")
  )
    warnings.push("alimentation");
  if (
    compatible.some((c) => c.group === "Agents pour les dards médicaux") &&
    !includes("Agents pour les dards médicaux")
  )
    warnings.push("agent médical");
  return { rows, price, grams, balance, warnings };
}
export function mergeOrder(
  current: CatalogSelection[],
  rows: OrderLine[],
  budget: number,
) {
  const next = current.slice();
  let total = 0;
  for (const { selection, quantity } of rows) {
    const id = selection.relisId;
    if (!atCreation(selection)) throw Error("Article devenu indisponible.");
    const i = next.findIndex((x) => x.relisId === id);
    const count =
      quantity + (i < 0 ? 0 : (next[i]!.catalog.creationPurchaseQuantity ?? 1));
    if (!purchaseAllowed(quantity, 0, 0, count - quantity))
      throw Error("Quantité cumulée invalide.");
    total += purchaseBundle(id, quantity).price;
    const item = {
      ...selection,
      catalog: {
        ...selection.catalog,
        creationPurchaseQuantity: count,
        creationPurchaseUnitPrice: materialById.get(id)!.price,
      },
    };
    if (i < 0) next.push(item);
    else next[i] = item;
  }
  if (!Number.isFinite(budget) || total > budget)
    throw Error("Solde insuffisant.");
  return next;
}
export function repriceCart(items: CatalogSelection[]) {
  const changed: string[] = [];
  for (const item of items) {
    const ref = materialById.get(item.relisId);
    if (!ref || !permittedPurchase(item.relisId)) continue;
    if (item.catalog.creationPurchaseUnitPrice !== ref.price) {
      changed.push(item.name);
      item.catalog.creationPurchaseUnitPrice = ref.price;
    }
  }
  return changed;
}
