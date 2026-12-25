import type { CharacterCreationDraft } from "./character-creation";
import records from "./material-index.json";
import rights from "./creation-grants.json";

export const medicalAgents = ["PHA14", "227", "228"] as const;
export interface Stock {
  relisId: string;
  name: string;
  type: string;
  packId: string;
  price: number | null;
  g: number | null;
  level: number | null;
  sale: boolean;
  packSize: number;
  feed?: (string | number)[];
  battery?: string;
}
export const stock: Record<string, Stock> = records;
export const materialById = new Map(
  Object.entries(stock).map(([key, row]) => [row.relisId, { ...row, key }]),
);
export const initialLevel = (value: unknown) => value === 0 || value === 1;
export interface Line {
  key: string;
  relisId: string;
  quantity: number;
  origin: string;
  occurrence: string;
  link?: string;
  relation?: "hostRef" | "containerRef" | "internal" | "agent";
}
export interface Bundle {
  lines: Line[];
  rights: string[];
  grams: number;
  price: number;
  missing: number;
  summary: string;
}
export function bundle(
  spec: string,
  origin: string,
  sets: number | "article" = 2,
): Bundle {
  const lines: Line[] = [],
    rights: string[] = [];
  let grams = 0,
    price = 0,
    missing = 0;
  function add(
    key: string,
    quantity = 1,
    parent?: Line,
    relation?: Line["relation"],
  ) {
    const row = stock[key];
    if (
      !row ||
      !initialLevel(row.level) ||
      !Number.isSafeInteger(quantity) ||
      quantity < 1
    )
      throw Error(
        "Matériel inadmissible · " + (row?.name ?? "référence inconnue"),
      );
    if (row.g === null) missing++;
    else grams += quantity * row.g;
    if (row.price == null && key !== "229")
      throw Error("Tarif non défini · " + row.name);
    if (row.price !== null) price += quantity * row.price;
    const line: Line = {
      key,
      relisId: row.relisId,
      quantity,
      origin,
      occurrence: origin + "#" + lines.length,
      ...(parent && relation ? { link: parent.occurrence, relation } : {}),
    };
    lines.push(line);
    return line;
  }
  let prior: Line | undefined;
  for (const token of spec.split(" ").filter(Boolean)) {
    if (token.startsWith("@")) {
      rights.push(token.slice(1).replaceAll("_", " "));
      continue;
    }
    const [key = "", q = "1"] = token.split("*"),
      row = stock[key];
    if (!row) throw Error("Référence absente du catalogue.");
    const count = Number(q);
    if (!Number.isSafeInteger(count) || count < 1 || count > 999)
      throw Error("Quantité incorrecte.");
    const stacked =
      ["ammunition", "consumable", "resource"].includes(row.type) &&
      !key.startsWith("BAT");
    const module =
      prior &&
      [
        "84",
        "137",
        "148",
        "160",
        "180",
        "192",
        "193",
        "MOD1",
        "MOD2",
        "MOD17",
      ].includes(key);
    for (let i = 0; i < (stacked ? 1 : count); i++) {
      const item = add(
        key,
        stacked ? count : 1,
        module ? prior : undefined,
        "hostRef",
      );
      if (!module) prior = item;
      // En achat libre, le conditionnement fixe la quantité, jamais les accessoires.
      if (sets === "article") continue;
      const total =
        key === "133" || key === "132" ? 2 : row.type === "weapon" ? sets : 1;
      if (row.feed) {
        const [mag, ammo, n] = row.feed;
        for (let j = 0; j < total; j++) {
          const parent = mag
            ? add(String(mag), 1, j ? undefined : item, "hostRef")
            : item;
          const shot = add(
            String(ammo),
            Number(n),
            mag || (!j && !["WPN77", "WPN80"].includes(key))
              ? parent
              : undefined,
            mag ? "containerRef" : "internal",
          );
          if (key === "133")
            for (const agent of medicalAgents) add(agent, 1, shot, "agent");
        }
      }
      if (row.battery)
        for (let j = 0; j < total; j++)
          add(row.battery, 1, j ? undefined : item, "hostRef");
    }
  }
  const names = new Map<string, number>();
  for (const line of lines)
    names.set(
      stock[line.key]!.name,
      (names.get(stock[line.key]!.name) || 0) + line.quantity,
    );
  return {
    lines,
    rights,
    price,
    grams,
    missing,
    summary: [
      ...Array.from(names, ([name, q]) => q + " × " + name),
      ...rights,
    ].join(" · "),
  };
}
export const grants = rights;
export function activeGrants(d: CharacterCreationDraft) {
  const ids = new Set([
    "base",
    "tenue",
    "choix",
    d.profile.profile?.relisId + "::profil",
    d.path.path?.relisId + "::voie",
    d.path.primarySpecialization?.relisId + "::principale",
    ...d.path.secondarySpecializations.map((s) => s.relisId + "::secondaire"),
  ]);
  return rights
    .filter((x) => ids.has(x.id))
    .map((x) => {
      const current = d.resources.grantChoices?.[x.id];
      const selected =
        x.options.length === 1
          ? x.options[0]
          : x.options.find((t) => t === current);
      const opts = x.options.map((spec) => ({
        ...bundle(spec, x.id, ["voie", "principale"].includes(x.role) ? 3 : 2),
        spec,
        grantId: x.id,
        selected: spec === selected,
      }));
      return {
        ...x,
        label: x.role + " · " + x.label,
        opts,
        automatic: opts.length === 1,
        chosen: opts.find((v) => v.selected),
      };
    });
}
export function chooseGrant(
  d: CharacterCreationDraft,
  id: string,
  spec: string,
) {
  const source = activeGrants(d).find((x) => x.id === id);
  if (!source?.options.includes(spec))
    throw Error("Choix étranger à cette dotation.");
  (d.resources.grantChoices ??= {})[id] = spec;
}
export function permittedPurchase(id: string) {
  const row = materialById.get(id);
  return (
    !!row?.sale && initialLevel(row.level) && row.price != null && row.price > 0
  );
}
export function matchFacets(
  facets: Record<string, string[]>,
  criteria: Record<string, string[]>,
) {
  return Object.entries(criteria).every(
    ([k, values]) =>
      !values.length || values.some((v) => facets[k]?.includes(v)),
  );
}
