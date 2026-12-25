import {
  activeGrants,
  bundle,
  materialById,
  permittedPurchase,
  stock,
  type Bundle,
  type Line,
} from "./creation-loadout";
import { startingEquipmentPackage } from "./starting-equipment";
import { carriedMass, type EquipmentBody } from "./equipment";
import type { CharacterCreationDraft } from "./character-creation";

export function purchaseBundle(id: string, n: number) {
  const row = materialById.get(id);
  if (!row || !permittedPurchase(id))
    throw Error("Objet non commercialisable à la création.");
  return bundle(row.key + "*" + n, "achat-" + row.key, "article");
}
export function equipmentPlan(
  d: CharacterCreationDraft,
  body: EquipmentBody = { id: "primary" },
) {
  const grants = activeGrants(d),
    errors: string[] = [],
    warnings: string[] = [],
    rights: { source: string; label: string }[] = [];
  const free: Line[] = [],
    paid: Line[] = [];
  if (d.resources.initialEquipment.length)
    errors.push("Réviser les anciennes dotations libres avant de créer.");
  for (const g of grants) {
    if (!g.chosen) {
      errors.push("Choisir la dotation · " + g.label);
      continue;
    }
    free.push(...g.chosen.lines);
    for (const label of g.chosen.rights) rights.push({ source: g.id, label });
  }
  for (const [v, role] of [
    [d.profile.profile, "profil"],
    [d.path.path, "voie"],
    [d.path.primarySpecialization, "principale"],
    ...d.path.secondarySpecializations.map((x) => [x, "secondaire"] as const),
  ] as const)
    if (v && !grants.some((x) => x.id === v.relisId + "::" + role))
      errors.push("Source sans correspondance · " + v.name);
  const bought = new Set<string>();
  let price = 0;
  for (const item of d.resources.purchasedEquipment) {
    if (
      bought.has(item.relisId) ||
      !permittedPurchase(item.relisId) ||
      !Number.isSafeInteger(item.catalog.creationPurchaseQuantity ?? 1) ||
      (item.catalog.creationPurchaseQuantity ?? 1) < 1 ||
      (item.catalog.creationPurchaseQuantity ?? 1) > 999
    ) {
      errors.push("Achat à retirer ou à corriger · " + item.name);
      continue;
    }
    bought.add(item.relisId);
    const purchase = purchaseBundle(
      item.relisId,
      item.catalog.creationPurchaseQuantity ?? 1,
    );
    price += purchase.price;
    paid.push(...purchase.lines);
  }
  for (const id of d.resources.purchasedPackageIds) {
    const kit = startingEquipmentPackage(id);
    if (!kit || bought.has(id)) {
      errors.push("Paquetage invalide ou sélectionné plusieurs fois.");
      continue;
    }
    bought.add(id);
    price += kit.cost;
    paid.push(...kit.contents);
  }
  const all = [...free, ...paid],
    seen = new Map<string, Line>();
  for (const line of all) {
    const before = seen.get(line.key),
      item = stock[line.key]!;
    if (
      before &&
      before.origin !== line.origin &&
      !line.link &&
      !["consumable", "ammunition", "resource"].includes(item.type)
    ) {
      const source = grants.find((g) => g.id === line.origin);
      const alternative = source?.opts.find(
        (x) => !x.lines.some((y) => y.key === line.key),
      );
      const msg =
        item.name +
        " · " +
        (source?.label || "achat personnel") +
        " déjà présent. " +
        (alternative
          ? "Autre choix de la même source disponible · " + alternative.summary
          : "Occurrences distinctes conservées.");
      if (line.key === "229") errors.push(msg);
      else warnings.push(msg);
    }
    seen.set(line.key, line);
  }
  function project(lines: Line[]) {
    return carriedMass(
      lines.map((x) => {
        const row = stock[x.key]!;
        return {
          id: x.occurrence,
          name: row.name,
          type: row.type,
          system: {
            physical: {
              massEach: row.g === null ? null : row.g / 1000,
              quantity: x.quantity,
              unit: "count",
            },
          },
        };
      }),
      body,
    );
  }
  return {
    price,
    free,
    paid,
    all,
    grants,
    errors,
    warnings,
    rights,
    freeMass: project(free).mass,
    paidMass: project(paid).mass,
    total: project(all),
    overloaded: project(all).status === "Surchargé",
  };
}
export function optionLabel(v: Bundle) {
  return v.summary + " · " + v.grams + " g";
}
