export type Facets = Record<string, string[]>;
export const levels = ["Catégorie", "Famille", "Sous-famille"];
export function visibleFacets(rows: Facets[], criteria: Facets) {
  let subset = rows;
  const visible: Record<string, Set<string>> = {};
  function collect(key: string, values: string[]) {
    const set = (visible[key] ??= new Set());
    for (const v of values) set.add(v);
  }
  for (const level of levels) {
    for (const f of subset) collect(level, f[level] ?? []);
    const selected = criteria[level]?.filter((v) => visible[level]?.has(v));
    if (selected?.length)
      subset = subset.filter((f) =>
        selected.some((v) => f[level]?.includes(v)),
      );
  }
  for (const f of subset)
    for (const [k, v] of Object.entries(f))
      if (!levels.includes(k)) collect(k, v);
  return visible;
}
const groups: Record<string, string> = {
  Famille: "Family",
  "Sous-famille": "Subtype",
  Accès: "Access",
  Fonction: "Function",
  Port: "Wear",
  Emplacement: "Wear",
  Technologie: "Tech",
  "Technologie de batterie": "Tech",
  Compatibilité: "Interface",
  Alimentation: "Feed",
  "Format électrique": "Format",
  "Classe de puissance": "Power",
  Usage: "Use",
  Mains: "Hands",
  Compétence: "Skill",
  Dégâts: "Damage",
  Source: "Source",
  Signature: "Signature",
  Protection: "Protection",
  Cadence: "Rate",
};
export function facetLabel(group: string, value: string) {
  const key = "RELIS.Catalog." + groups[group] + "." + value;
  if (groups[group] && /^[a-z][a-zA-Z]*$/.test(value) && game.i18n?.has?.(key))
    return game.i18n.localize(key);
  return value.charAt(0).toLocaleUpperCase("fr") + value.slice(1);
}
export function searchTerms(facets: Facets) {
  return Object.entries(facets)
    .flatMap(([group, values]) => values.map((v) => facetLabel(group, v)))
    .join(" ");
}
