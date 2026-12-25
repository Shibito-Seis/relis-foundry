import type { CatalogSelection } from "../rules/character-creation";
import { materialById } from "../rules/creation-loadout";
import type { Accessory } from "../rules/optional-purchases";

export function renderCompatible(
  panel: HTMLDetailsElement,
  parts: Accessory[],
  catalog: ReadonlyMap<string, CatalogSelection>,
  counts: Map<string, number>,
  owned: ReadonlyMap<string, number>,
  refresh: () => void,
  read: (entry: CatalogSelection) => void,
) {
  panel.replaceChildren();
  panel.open = false;
  panel.hidden = !parts.length;
  if (!parts.length) return;
  const title = document.createElement("summary");
  title.textContent = "Accessoires et consommables compatibles";
  const hint = document.createElement("p");
  hint.textContent =
    "Facultatifs, achetés séparément et livrés non installés. Pour le projecteur, la cassette reçoit les dards et chaque dard reçoit un agent.";
  if (!parts.some((p) => p.group.startsWith("Agents")))
    hint.textContent =
      "Facultatifs, achetés séparément et livrés non installés.";
  panel.append(title, hint);
  for (const group of new Set(parts.map((p) => p.group))) {
    const heading = document.createElement("h4");
    heading.textContent = group;
    panel.append(heading);
    for (const { id } of parts.filter((p) => p.group === group)) {
      const item = catalog.get(id)!,
        ref = materialById.get(id)!;
      const row = document.createElement("div");
      row.className = "relis-extra-row";
      const img = document.createElement("img");
      img.loading = "lazy";
      img.src = item.img;
      img.alt = "";
      img.className = "relis-choice-img";
      const label = document.createElement("span");
      label.textContent =
        item.name +
        " · " +
        ref.price +
        " cr · " +
        (ref.g === null ? "Masse à préciser" : ref.g + " g") +
        " · " +
        (ref.packSize > 1 ? "Lot de " + ref.packSize : "Unité") +
        (owned.has(id) ? " · Déjà acquis × " + owned.get(id) : "");
      const quantity = document.createElement("input");
      quantity.type = "number";
      quantity.min = "0";
      quantity.max = "999";
      quantity.step = "1";
      quantity.value = "0";
      quantity.setAttribute(
        "aria-label",
        "Quantité supplémentaire · " + item.name,
      );
      const update = () => {
        counts.set(id, quantity.valueAsNumber);
        refresh();
      };
      quantity.addEventListener("input", update);
      const button = (text: string, click: () => void) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = text;
        b.addEventListener("click", click);
        return b;
      };
      row.append(
        img,
        label,
        quantity,
        button("Lire", () => read(item)),
      );
      if (ref.packSize > 1)
        row.append(
          button("+ 1 lot", () => {
            quantity.value = String(
              (quantity.valueAsNumber || 0) + ref.packSize,
            );
            update();
          }),
        );
      panel.append(row);
    }
  }
  panel.scrollTop = 0;
}
