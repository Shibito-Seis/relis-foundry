import registry from "../data/illustrations.json";
const images: Record<string, string> = registry.images,
  defaults: Record<string, string> = registry.defaults;
const placeholders = new Set(
  Object.values(defaults).map((f) => "systems/relis/assets/icons/" + f),
);
/** Lecture seulement. Ne pas réécrire les images d'un monde existant. */
export function illustration(document: any) {
  const current = document?.img;
  if (
    current &&
    current !== "icons/svg/item-bag.svg" &&
    !placeholders.has(current)
  )
    return current as string;
  const id =
    document?.flags?.relis?.canonicalId ||
    document?.system?.meta?.sourceRef?.relisId ||
    document?.relisId ||
    document?.system?.meta?.relisId;
  const file = images[id] ?? defaults[document?.type];
  return file
    ? "systems/relis/assets/icons/" + file
    : current || "icons/svg/item-bag.svg";
}
