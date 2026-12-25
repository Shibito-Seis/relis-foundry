import { matchFacets } from "./creation-loadout";
import { visibleFacets, type Facets } from "./catalog-navigation";
export type PickerRow = {
  name: string;
  search: string;
  facets: Facets;
  level?: number | null;
  price?: number | null;
  mass?: number | null;
  disabled: boolean;
};
export const normalizeCatalogSearch = (v: unknown) =>
  String(v ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/gu, "")
    .trim()
    .toLocaleLowerCase("fr");
export function orders(rows: PickerRow[]) {
  const options: Record<string, string> = { name: "Nom" };
  for (const [key, label] of [
    ["level", "Niveau"],
    ["price", "Prix"],
    ["mass", "Masse"],
  ] as const) {
    const values = new Set(rows.map((r) => r[key]).filter(Number.isFinite));
    if (values.size > 1) options[key] = label;
  }
  return options;
}
export function catalogView(
  rows: PickerRow[],
  query: string,
  requested: Facets,
  order: string,
  selection: number | null,
) {
  const allowed = visibleFacets(
    rows.map((r) => r.facets),
    requested,
  );
  const criteria = Object.fromEntries(
    Object.entries(requested).map(([k, v]) => [
      k,
      v.filter((x) => allowed[k]?.has(x)),
    ]),
  );
  const needle = normalizeCatalogSearch(query);
  const visible = rows.map(
    (r) => r.search.includes(needle) && matchFacets(r.facets, criteria),
  );
  const value = (r: PickerRow) => {
    const n =
      order === "level"
        ? r.level
        : order === "price"
          ? r.price
          : order === "mass"
            ? r.mass
            : 0;
    return Number.isFinite(n) ? Number(n) : Infinity;
  };
  const indices = rows
    .map((_, i) => i)
    .sort(
      (a, b) =>
        value(rows[a]!) - value(rows[b]!) ||
        rows[a]!.name.localeCompare(rows[b]!.name, "fr"),
    );
  const selected = selectedIndex(rows, selection);
  return {
    allowed,
    visible,
    indices,
    selected,
    count: visible.filter(Boolean).length,
  };
}
export function purchaseAllowed(
  quantity: number,
  total: number,
  budget: number,
  owned = 0,
) {
  return (
    Number.isSafeInteger(quantity) &&
    quantity > 0 &&
    quantity + owned <= 999 &&
    Number.isFinite(total) &&
    total >= 0 &&
    total <= budget
  );
}
export function preventSearchSubmit(event: KeyboardEvent) {
  if (event.key === "Enter" && !event.isComposing) {
    event.preventDefault();
    event.stopPropagation();
  }
}
export function reconcileSkills<T>(
  profile: T[],
  required: T[],
  path: T[],
  free: T[],
) {
  const taken = new Set([...profile, ...required]);
  const choices = path.filter((k) => !taken.has(k));
  for (const k of choices) taken.add(k);
  return {
    pathChoices: choices,
    freeChoices: free.filter((k) => !taken.has(k)),
  };
}
export function selectedIndex(rows: PickerRow[], raw: unknown): number | null {
  if (typeof raw !== "string" && typeof raw !== "number") return null;
  if (!/^(0|[1-9]\d*)$/u.test(String(raw))) return null;
  const i = Number(raw);
  return rows[i] && !rows[i].disabled ? i : null;
}
export function paintSelection(rows: HTMLElement[], selected: number | null) {
  rows.forEach((row, i) => {
    const active = selected === i;
    row.classList.toggle("is-selected", active);
    const radio = row.querySelector<HTMLInputElement>(
      'input[name="selection"]',
    );
    if (radio && radio.checked !== active) radio.checked = active;
    row
      .querySelector("[data-catalog-select-index]")
      ?.setAttribute("aria-pressed", String(active));
  });
}
