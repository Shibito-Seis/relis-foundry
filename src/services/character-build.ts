import { illustration } from "../rules/illustration";
import {
  catalogView,
  paintSelection,
  selectedIndex,
  normalizeCatalogSearch,
  orders,
  preventSearchSubmit,
  type PickerRow,
} from "../rules/picker-state";
import { facetLabel, searchTerms, levels } from "../rules/catalog-navigation";
import { toolAuthorized, needsImprovised } from "./creation-approval";
import { equipmentPlan as planInstallation } from "../rules/equipment";
import { assertAmmunitionLoad } from "../rules/personal-material";
import type { InventoryItemLike } from "../rules/inventory";
import {
  initialLevel,
  stock,
  materialById,
  type Line,
} from "../rules/creation-loadout";
import { equipmentPlan } from "../rules/creation-plan";
import {
  compatibleAccessories,
  quoteOrder,
  type Accessory,
  type OrderLine,
} from "../rules/optional-purchases";
import { renderCompatible } from "../ui/compatible-purchases";
import type {
  CatalogSelection,
  CharacterCreationDraft,
} from "../rules/character-creation";
import {
  characterActorSource,
  deriveCharacterCreation,
  draftSelections,
  startingPurchaseTotal,
  remainingPhysicalCredits,
} from "../rules/character-creation";

export const MATERIAL_PACK_IDS = [
  "relis.material-weapons",
  "relis.material-armor",
  "relis.material-equipment",
  "relis.material-consumables",
  "relis.material-ammunition",
  "relis.material-resources",
  "relis.material-containers",
];

const MATERIAL_ITEM_TYPES = new Set([
  "weapon",
  "armor",
  "equipment",
  "consumable",
  "ammunition",
  "resource",
  "container",
]);

export const BUILD_ITEM_TYPES = new Set([
  "ancestry",
  "profile",
  "origin",
  "advantage",
  "drawback",
  "path",
  "specialization",
  "post",
]);

export const BUILD_SLOT_DEFINITIONS = {
  ancestry: {
    label: "Ascendance",
    packId: "relis.creation-ancestries",
    itemType: "ancestry",
    path: "system.build.ancestryRef",
    multiple: false,
  },
  profile: {
    label: "Profil",
    packId: "relis.creation-profiles",
    itemType: "profile",
    path: "system.build.profileRef",
    multiple: false,
  },
  origin: {
    label: "Origine",
    packId: "relis.creation-origins",
    itemType: "origin",
    path: "system.build.originRef",
    multiple: false,
  },
  advantages: {
    label: "Atouts",
    packId: "relis.creation-advantages",
    itemType: "advantage",
    path: "system.build.advantageRefs",
    multiple: true,
  },
  drawbacks: {
    label: "Handicaps",
    packId: "relis.creation-drawbacks",
    itemType: "drawback",
    path: "system.build.drawbackRefs",
    multiple: true,
  },
  path: {
    label: "Voie principale",
    packId: "relis.progression-paths",
    itemType: "path",
    path: "system.build.pathRef",
    multiple: false,
  },
  primarySpecialization: {
    label: "Spécialisation Principale",
    packId: "relis.progression-specializations",
    itemType: "specialization",
    path: "system.build.primarySpecializationRef",
    multiple: false,
  },
  secondarySpecializations: {
    label: "Spécialisations secondaires",
    packId: "relis.progression-specializations",
    itemType: "specialization",
    path: "system.build.secondarySpecializations",
    multiple: true,
  },
  primaryPost: {
    label: "Poste principal",
    packId: "relis.creation-posts",
    itemType: "post",
    path: "system.post.primaryRef",
    multiple: false,
  },
  secondaryPosts: {
    label: "Postes secondaires",
    packId: "relis.creation-posts",
    itemType: "post",
    path: "system.post.secondaryRefs",
    multiple: true,
  },
} as const;

export type BuildSlotKey = keyof typeof BUILD_SLOT_DEFINITIONS;

export interface BuildSlotRow {
  key: BuildSlotKey;
  label: string;
  packId: string;
  multiple: boolean;
  items: Array<{
    id: string;
    name: string;
    img: string;
    relisId: string;
    selected: boolean;
    legacy: boolean;
    cssClass: string;
    slotKey: BuildSlotKey;
  }>;
  empty: boolean;
  diagnostic: string;
}

function referenceFromSelection(
  selection: CatalogSelection,
  embedded: Item,
): Record<string, any> {
  return {
    relisId: selection.relisId,
    uuid: embedded.uuid,
    documentName: "Item",
    type: selection.type,
    state: "resolved",
    labelSnapshot: selection.name,
    missingPolicy: "diagnose",
  };
}

export function sourceRelisId(item: Item): string {
  return String(
    item.system?.meta?.sourceRef?.relisId ||
      item.flags?.relis?.canonicalId ||
      item.system?.meta?.relisId ||
      "",
  );
}

function referenceMatches(item: Item, reference: any): boolean {
  return Boolean(
    reference?.uuid
      ? reference.uuid === item.uuid
      : reference?.relisId && reference.relisId === sourceRelisId(item),
  );
}

function getPath(source: any, path: string): any {
  return path.split(".").reduce((value, key) => value?.[key], source);
}

export function buildSlotRows(actor: Actor): BuildSlotRow[] {
  const items = Array.from(actor.items ?? []) as Item[];
  return Object.entries(BUILD_SLOT_DEFINITIONS).map(([key, definition]) => {
    const candidates = items.filter(
      (item) => item.type === definition.itemType,
    );
    const raw = getPath(actor, definition.path);
    const references = definition.multiple
      ? Array.from(raw ?? []).map((entry: any) => entry?.ref ?? entry)
      : raw
        ? [raw]
        : [];
    const rows = candidates.map((item) => {
      const selected = references.some((reference) =>
        referenceMatches(item, reference),
      );
      return {
        id: item.id,
        name: item.name,
        img: illustration(item),
        relisId: sourceRelisId(item),
        selected,
        legacy: !selected,
        cssClass: selected
          ? "relis-build-item"
          : "relis-build-item relis-build-item--legacy",
        slotKey: key as BuildSlotKey,
      };
    });
    let diagnostic = "";
    if (!definition.multiple && candidates.length > 1)
      diagnostic = `${candidates.length} Items ${definition.label} sont embarqués. Aucun n’est supprimé automatiquement.`;
    else if (
      !definition.multiple &&
      candidates.length === 1 &&
      !rows[0]?.selected
    )
      diagnostic = "Item historique non rattaché à la référence active.";
    else if (definition.multiple && rows.some((row) => row.legacy)) {
      const legacyCount = rows.filter((row) => row.legacy).length;
      diagnostic = `${legacyCount} Item${legacyCount > 1 ? "s" : ""} ${definition.label} historique${legacyCount > 1 ? "s" : ""} non rattaché${legacyCount > 1 ? "s" : ""}. Aucun n’est supprimé automatiquement.`;
    } else if (
      references.some(
        (reference) =>
          !candidates.some((item) => referenceMatches(item, reference)),
      )
    )
      diagnostic =
        "Une référence active ne correspond plus à aucun Item embarqué.";
    return {
      key: key as BuildSlotKey,
      label: definition.label,
      packId: definition.packId,
      multiple: definition.multiple,
      items: rows,
      empty: rows.length === 0,
      diagnostic,
    };
  });
}

export function legacyBuildDiagnostics(actor: Actor): string[] {
  return buildSlotRows(actor)
    .map((slot) => slot.diagnostic)
    .filter(Boolean);
}

export async function loadCatalogSelections(
  packId: string,
  predicate?: (selection: CatalogSelection) => boolean,
  profiles?: Map<string, InventoryItemLike>,
): Promise<CatalogSelection[]> {
  const pack = game.packs?.get(packId);
  if (!pack) throw new Error("Le compendium demandé est introuvable.");
  if (pack.visible === false) throw Error("Catalogue non accessible.");
  const index = await pack.getIndex({
    fields: [
      "flags.relis.canonicalId",
      "system.meta.relisId",
      "system.catalog",
      ...(!packId.startsWith("relis.material-") ? ["system.description"] : []),
      "system.level",
      "system.requirementRefs",
      "system.referencePrice",
      ...(!profiles ? ["system.physical.massEach"] : []),
      ...(profiles
        ? [
            "system.physical",
            "system.weaponProfile",
            "system.ammunitionProfile",
            "system.energyProfile",
            "system.containerKind",
            "system.magazineProfile",
            "system.supplyProfile",
            "system.protectionProfile",
          ]
        : []),
    ],
  });
  const documents = Array.from(index.values()) as Item[];
  if (profiles)
    for (const doc of documents) {
      const id = sourceRelisId(doc);
      profiles.set(id, {
        id,
        name: doc.name,
        type: doc.type,
        system: doc.system as Record<string, any>,
      });
    }
  return documents
    .map((document) => ({
      packId,
      uuid:
        document.uuid ||
        "Compendium." + packId + ".Item." + (document as any)._id,
      relisId: sourceRelisId(document),
      name: document.name,
      type: document.type,
      img: illustration(document),
      catalog: JSON.parse(JSON.stringify(document.system?.catalog ?? {})),
      level:
        document.system?.level === null || document.system?.level === undefined
          ? null
          : Number.isFinite(Number(document.system.level))
            ? Number(document.system.level)
            : null,
      requirementRefs: JSON.parse(
        JSON.stringify(document.system?.requirementRefs ?? []),
      ),
      description: String(document.system?.description ?? ""),
      referencePrice: JSON.parse(
        JSON.stringify(document.system?.referencePrice ?? {}),
      ),
    }))
    .filter(
      (selection) =>
        selection.catalog.selectable !== false &&
        (!predicate || predicate(selection)),
    )
    .sort((left, right) => left.name.localeCompare(right.name, "fr"));
}

export async function loadCatalogSelectionsFromPacks(
  packIds: string[],
  predicate?: (selection: CatalogSelection) => boolean,
  profiles?: Map<string, InventoryItemLike>,
): Promise<CatalogSelection[]> {
  const groups = await Promise.all(
    packIds.map((packId) => loadCatalogSelections(packId, predicate, profiles)),
  );
  return groups
    .flat()
    .sort((left, right) => left.name.localeCompare(right.name, "fr"));
}

async function renderCatalogDocumentSheet(document: any): Promise<void> {
  const sheet = document?.sheet;
  if (!sheet) return;
  await sheet.render(true);
  if (typeof sheet.bringToFront === "function") sheet.bringToFront();
  else if (typeof sheet.bringToTop === "function") sheet.bringToTop();
}

export async function openCatalogSelectionDocument(
  selection: CatalogSelection,
): Promise<void> {
  if (selection.type === "ancestry") {
    const pack = game.packs?.get("relis.creation-ancestry-journals");
    if (pack) {
      const journals = Array.from(
        (
          await pack.getIndex({ fields: ["flags.relis.ancestryRelisId"] })
        ).values(),
      ) as any[];
      const journal = journals.find(
        (entry: any) =>
          entry.flags?.relis?.ancestryRelisId === selection.relisId,
      );
      if (journal) {
        await renderCatalogDocumentSheet(await pack.getDocument(journal._id));
        return;
      }
    }
  }
  const document = await fromUuid(selection.uuid);
  if (!document)
    throw new Error(`Source de catalogue introuvable : ${selection.name}.`);
  await renderCatalogDocumentSheet(document);
}

function plainText(value: unknown): string {
  const container = document.createElement("div");
  container.innerHTML = String(value ?? "");
  return (container.textContent ?? "").trim();
}

function catalogMetadata(selection: CatalogSelection): string {
  const value = String(selection.catalog.value ?? "").trim();
  const level =
    selection.level === null || selection.level === undefined
      ? ""
      : `Niveau ${selection.level}`;
  const row = materialById.get(selection.relisId);
  const price = selection.referencePrice?.amount;
  return [
    value ? `Valeur ${value}` : "",
    selection.catalog.pathName,
    selection.catalog.branchName,
    row
      ? (selection.catalog.facets?.["Sous-famille"] ?? [])
          .map((v: string) => facetLabel("Sous-famille", v))
          .join(", ")
      : selection.catalog.family,
    selection.catalog.postTier === "primary"
      ? "Poste principal"
      : selection.catalog.postTier === "secondary"
        ? "Poste secondaire"
        : "",
    level,
    row ? (row.g === null ? "Masse à préciser" : row.g + " g") : "",
    row?.packSize && row.packSize > 1 ? "Lot de " + row.packSize : "",
    typeof price === "number" && Number.isFinite(price) && price >= 0
      ? `${price.toLocaleString("fr-FR")} crédits`
      : "",
  ]
    .filter(Boolean)
    .join(" · ");
}

export async function openCatalogPicker(options: {
  title: string;
  packId?: string;
  packIds?: string[];
  selectedRelisIds?: string[];
  budget?: number;
  owned?: Map<string, number>;
  onOrder?: (rows: OrderLine[]) => void;
  loadPreview?: (grams: number) => string;
  quantities?: Map<string, number>;
  predicate?: (selection: CatalogSelection) => boolean;
}): Promise<CatalogSelection | null> {
  const packIds = options.packIds ?? (options.packId ? [options.packId] : []);
  if (!packIds.length) throw new Error("Aucun catalogue n’a été fourni.");
  const profiles = new Map<string, InventoryItemLike>();
  const entries = await loadCatalogSelectionsFromPacks(
    packIds,
    options.predicate,
    options.budget === undefined ? undefined : profiles,
  );
  const catalog = new Map(entries.map((e) => [e.relisId, e]));
  const offers = entries.map((e) => profiles.get(e.relisId)!);
  const extras = new Map<string, number>();
  const cache = new Map<string, Accessory[]>();
  let active: string | undefined;
  let parts: Accessory[] = [];

  const root = document.createElement("div");
  const browser = document.createElement("section");
  browser.className = "relis-catalog-browser";
  const searchLabel = document.createElement("label");
  searchLabel.textContent = "Rechercher dans le catalogue";
  const search = document.createElement("input");
  search.type = "search";
  search.placeholder = "Nom, famille ou branche…";
  searchLabel.append(search);
  browser.append(searchLabel);
  const status = document.createElement("p");
  status.className = "relis-catalog-browser__status";
  status.setAttribute("role", "status");
  browser.append(status);
  const list = document.createElement("div");
  list.className = "relis-catalog-browser__list";
  list.tabIndex = 0;
  list.setAttribute("aria-label", "Résultats du catalogue");
  const selectedIds = new Set(options.selectedRelisIds ?? []);
  const models: PickerRow[] = [];
  for (const [index, entry] of entries.entries()) {
    const row = document.createElement("article");
    row.className = "relis-catalog-browser__entry";
    if (
      MATERIAL_ITEM_TYPES.has(entry.type) &&
      entry.catalog.facets &&
      initialLevel(entry.level)
    )
      entry.catalog.facets.Niveau = [String(entry.level)];
    row.dataset.search = normalizeCatalogSearch(
      `${entry.name} ${catalogMetadata(entry)} ${plainText(entry.description ?? "")} ${searchTerms(entry.catalog.facets ?? {})}`,
    );
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "selection";
    input.value = String(index);
    input.disabled = selectedIds.has(entry.relisId);
    const material = materialById.get(entry.relisId);
    models.push({
      name: entry.name,
      search: row.dataset.search!,
      disabled: input.disabled,
      facets: material ? (entry.catalog.facets ?? {}) : {},
      level: entry.level ?? null,
      price: material?.price ?? null,
      mass: material?.g ?? null,
    });
    input.setAttribute("aria-label", `Sélectionner ${entry.name}`);
    const image = document.createElement("img");
    image.loading = "lazy";
    image.decoding = "async";
    image.src = entry.img;
    image.alt = "";
    const text = document.createElement("span");
    const strong = document.createElement("strong");
    strong.textContent = entry.name;
    const small = document.createElement("small");
    small.textContent = [
      catalogMetadata(entry),

      selectedIds.has(entry.relisId) ? "Déjà sélectionné" : "",
    ]
      .filter(Boolean)
      .join(" · ");
    text.append(strong, small);
    const actions = document.createElement("span");
    actions.className = "relis-catalog-browser__actions";
    const selectButton = document.createElement("button");
    selectButton.type = "button";
    selectButton.disabled = input.disabled;
    selectButton.dataset.catalogSelectIndex = String(index);
    selectButton.innerHTML =
      '<i class="fa-solid fa-check" aria-hidden="true"></i> Sélectionner';
    const readButton = document.createElement("button");
    readButton.type = "button";
    readButton.dataset.catalogReadIndex = String(index);
    readButton.innerHTML =
      '<i class="fa-solid fa-book-open" aria-hidden="true"></i> Lire';
    actions.append(selectButton, readButton);
    row.append(input, image, text, actions);
    list.append(row);
  }
  const shopping = options.budget !== undefined;
  const facets: Record<string, Set<string>> = {};
  for (const { facets: f } of models) {
    for (const [key, values] of Object.entries(f))
      for (const val of values as string[])
        (facets[key] ??= new Set()).add(val);
  }
  const toolbar = document.createElement("div");
  toolbar.className = "relis-browser-tools";
  const reset = document.createElement("button");
  reset.type = "button";
  reset.textContent = "Réinitialiser";
  const order = document.createElement("select");
  order.setAttribute("aria-label", "Trier par");
  for (const [key, label] of Object.entries(orders(models)))
    order.add(new Option(label, key));
  const clear = document.createElement("button");
  clear.type = "button";
  clear.dataset.clearSelection = "true";
  clear.textContent = "Désélectionner";
  clear.disabled = true;
  reset.dataset.reset = "true";
  toolbar.append(reset, clear);
  if (order.options.length > 1) toolbar.append(order);
  const filters = document.createElement("aside");
  filters.className = "relis-material-facets";
  for (const [name, vals] of Object.entries(facets).sort(
    ([a], [b]) =>
      (levels.includes(a) ? levels.indexOf(a) : 3) -
      (levels.includes(b) ? levels.indexOf(b) : 3),
  )) {
    const details = document.createElement("details"),
      head = document.createElement("summary");
    head.textContent = name;
    details.append(head);
    details.open = name === "Catégorie";
    details.dataset.group = name;
    for (const val of Array.from(vals).sort((a, b) =>
      facetLabel(name, a).localeCompare(facetLabel(name, b), "fr"),
    )) {
      const label = document.createElement("label"),
        box = document.createElement("input");
      box.type = "checkbox";
      box.dataset.facet = name;
      box.value = val;
      label.append(box, document.createTextNode(facetLabel(name, val)));
      details.append(label);
    }
    filters.append(details);
  }
  if (filters.children.length) {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.textContent = "Filtres";
    toggle.dataset.fold = "true";
    toolbar.prepend(toggle);
  }
  if (shopping) {
    const quantity = document.createElement("input");
    quantity.type = "number";
    quantity.name = "quantity";
    quantity.min = "1";
    quantity.max = "999";
    quantity.step = "1";
    quantity.value = "1";
    quantity.setAttribute("aria-label", "Quantité");
    const pack = document.createElement("button");
    pack.type = "button";
    pack.dataset.pack = "true";
    pack.textContent = "Par lot";
    toolbar.append("Qté ", quantity, pack);
  }
  const preview = document.createElement("div");
  preview.className = "relis-browser-preview";
  const main = document.createElement("div");
  main.className = "relis-browser-main";
  if (filters.children.length) main.append(filters);
  main.append(list);
  browser.append(toolbar, main);
  if (shopping) {
    const panel = document.createElement("details");
    panel.className = "relis-compatible";
    panel.hidden = true;
    browser.classList.add("relis-shopping");
    browser.append(panel);
  }
  browser.append(preview);
  root.append(browser);
  status.textContent = `${entries.length} résultat${entries.length > 1 ? "s" : ""}.`;
  const attachBrowserListeners = (_event: Event, dialog: any) => {
    const element = dialog.element as HTMLElement;
    const renderedBrowser = element.querySelector<HTMLElement>(
      ".relis-catalog-browser",
    );
    const renderedSearch = renderedBrowser?.querySelector<HTMLInputElement>(
      'input[type="search"]',
    );
    const renderedStatus = renderedBrowser?.querySelector<HTMLElement>(
      ".relis-catalog-browser__status",
    );
    const renderedList = renderedBrowser?.querySelector<HTMLElement>(
      ".relis-catalog-browser__list",
    );
    if (!renderedBrowser || !renderedSearch || !renderedStatus || !renderedList)
      return;
    if (renderedBrowser.dataset.bound) return;
    renderedBrowser.dataset.bound = "true";
    const box = renderedBrowser.querySelector<HTMLElement>("aside");
    const quantity =
      renderedBrowser.querySelector<HTMLInputElement>('[name="quantity"]');
    const sorter = renderedBrowser.querySelector<HTMLSelectElement>("select");
    const preview = renderedBrowser.querySelector<HTMLElement>(
      ".relis-browser-preview",
    )!;
    const rows = Array.from(
      renderedList.querySelectorAll<HTMLElement>("article"),
    );
    const confirmButton = element.querySelector<HTMLButtonElement>(
      '.form-footer button[data-action="ok"],button[data-action="ok"],.form-footer button[type="submit"]',
    );
    const clearSelection = renderedBrowser.querySelector<HTMLButtonElement>(
      "[data-clear-selection]",
    )!;
    const panel =
      renderedBrowser.querySelector<HTMLDetailsElement>(".relis-compatible");
    function refresh() {
      const radio = renderedList?.querySelector<HTMLInputElement>(
        'input[name="selection"]:checked:not(:disabled)',
      );
      const selected = selectedIndex(models, radio?.value);
      paintSelection(rows, selected);
      const e = selected === null ? null : entries[selected];
      clearSelection.disabled = !e;
      if (panel && active !== e?.relisId) {
        active = e?.relisId;
        extras.clear();
        if (active && !cache.has(active))
          cache.set(
            active,
            compatibleAccessories(profiles.get(active)!, offers),
          );
        parts = active ? cache.get(active)! : [];
        renderCompatible(
          panel,
          parts,
          catalog,
          extras,
          options.owned ?? new Map(),
          refresh,
          (entry) => {
            void openCatalogSelectionDocument(entry).catch(() =>
              ui.notifications.error("Fiche indisponible."),
            );
          },
        );
      }
      let valid = !!e;
      preview.textContent = "";
      if (e) {
        const hidden = radio?.closest("article")?.hidden;
        const prefix = hidden ? "Sélection hors filtre · " : "";
        if (shopping) {
          const n = Number(quantity?.value);
          try {
            if (!Number.isSafeInteger(n) || n < 1 || n > 999) throw Error();
            const quote = quoteOrder(
              e,
              n,
              extras,
              parts,
              catalog,
              options.quantities ?? new Map(),
              options.budget!,
            );
            valid = quote.balance >= 0;
            preview.textContent =
              prefix +
              n +
              " × " +
              e.name +
              (quote.rows.length > 1
                ? " · " + (quote.rows.length - 1) + " complément(s)"
                : "") +
              " · +" +
              quote.grams +
              " g · " +
              quote.price +
              " cr · solde " +
              quote.balance +
              " cr" +
              (options.loadPreview
                ? " · " + options.loadPreview(quote.grams)
                : "") +
              (options.owned?.has(e.relisId)
                ? " · Déjà acquis × " + options.owned.get(e.relisId)
                : "") +
              (!valid ? " · Solde insuffisant." : "") +
              (quote.warnings.length
                ? " · Vérifiez vos réserves. Non inclus dans cet achat : " +
                  quote.warnings.join(", ")
                : "");
          } catch (error) {
            preview.textContent =
              error instanceof Error ? error.message : "Quantité invalide.";
            valid = false;
          }
        } else preview.textContent = prefix + e.name;
      }
      if (confirmButton) confirmButton.disabled = !valid;
      return valid;
    }
    clearSelection.onclick = () => {
      for (const input of renderedList.querySelectorAll<HTMLInputElement>(
        'input[name="selection"]',
      ))
        input.checked = false;
      refresh();
    };
    renderedSearch.addEventListener("keydown", preventSearchSubmit, true);
    panel?.addEventListener(
      "keydown",
      (e) => {
        if (e.target instanceof HTMLInputElement) preventSearchSubmit(e);
      },
      true,
    );
    renderedBrowser.closest("form")?.addEventListener(
      "submit",
      (event) => {
        if (
          (event.submitter as HTMLElement | null)?.dataset.action === "cancel"
        )
          return;
        if (!refresh()) {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
      },
      true,
    );
    const filter = (sort = false) => {
      const query = renderedSearch.value;
      const criteria: Record<string, string[]> = {};
      for (const option of renderedBrowser.querySelectorAll<HTMLInputElement>(
        "[data-facet]:checked",
      ))
        (criteria[option.dataset.facet!] ??= []).push(option.value);
      const checked = renderedList.querySelector<HTMLInputElement>(
        'input[name="selection"]:checked',
      );
      const view = catalogView(
        models,
        query,
        criteria,
        sorter?.value ?? "name",
        checked ? Number(checked.value) : null,
      );
      const { allowed } = view;
      if (sort) {
        for (const i of view.indices) renderedList.append(rows[i]!);
        paintSelection(rows, view.selected);
      }
      for (const details of renderedBrowser.querySelectorAll<HTMLDetailsElement>(
        "details[data-group]",
      )) {
        const group = details.dataset.group!;
        details.hidden = !allowed[group]?.size;
        for (const el of details.querySelectorAll<HTMLInputElement>(
          "input[data-facet]",
        )) {
          const hide = !allowed[group]?.has(el.value);
          el.closest("label")!.hidden = hide;
          if (hide) el.checked = false;
        }
      }
      rows.forEach((row, i) => {
        row.hidden = !view.visible[i];
      });
      renderedList.scrollTop = 0;
      renderedStatus.textContent = view.count
        ? view.count + " / " + rows.length + " résultats"
        : "Aucun résultat pour cette recherche ou ces filtres.";
      refresh();
    };
    if (sorter) sorter.onchange = () => filter(true);
    renderedBrowser.querySelector<HTMLButtonElement>("[data-reset]")!.onclick =
      () => {
        renderedSearch.value = "";
        for (const el of renderedBrowser.querySelectorAll<HTMLInputElement>(
          "[data-facet]",
        ))
          el.checked = false;
        if (sorter) sorter.selectedIndex = 0;
        filter(true);
      };
    box?.addEventListener("change", (event) => {
      const group = (event.target as HTMLInputElement).dataset.facet;
      const depth = levels.indexOf(group ?? "");
      if (depth >= 0 && depth < 2) {
        const next = box.querySelector<HTMLDetailsElement>(
          'details[data-group="' + levels[depth + 1] + '"]',
        );
        if (next) next.open = true;
      }
      filter();
    });
    renderedBrowser
      .querySelector("[data-fold]")
      ?.addEventListener("click", () => {
        if (box) box.hidden = !box.hidden;
      });
    quantity?.addEventListener("input", refresh);
    renderedList.addEventListener("change", refresh);
    renderedBrowser
      .querySelector("[data-pack]")
      ?.addEventListener("click", () => {
        const i =
          renderedList.querySelector<HTMLInputElement>("input:checked")?.value;
        if (i !== undefined && quantity) {
          quantity.value = String(
            materialById.get(entries[Number(i)]!.relisId)?.packSize ?? 1,
          );
          refresh();
        }
      });
    renderedSearch.addEventListener("input", () => filter());
    for (const button of renderedList.querySelectorAll<HTMLButtonElement>(
      "[data-catalog-select-index]",
    ))
      button.addEventListener("click", () => {
        const index = Number(button.dataset.catalogSelectIndex);
        const radio = renderedList.querySelector<HTMLInputElement>(
          `input[name="selection"][value="${index}"]`,
        );
        if (!radio || radio.disabled) return;
        radio.checked = true;
        refresh();
      });
    for (const button of renderedList.querySelectorAll<HTMLButtonElement>(
      "[data-catalog-read-index]",
    ))
      button.addEventListener("click", () => {
        const entry = entries[Number(button.dataset.catalogReadIndex)];
        if (!entry) return;
        void openCatalogSelectionDocument(entry).catch((error) => {
          ui.notifications.error(
            error instanceof Error ? error.message : "Lecture impossible.",
          );
        });
      });
    filter();
  };
  const result = (await foundry.applications.api.DialogV2.input({
    window: { title: options.title, resizable: true },
    position: { width: 760, height: 640 },
    content: root,
    ok: { label: "Valider la sélection" },
    modal: false,
    rejectClose: false,
    render: attachBrowserListeners,
  })) as Record<string, any> | null;
  if (!result) return null;
  const index = selectedIndex(models, result.selection);
  if (index === null) return null;
  const selection = entries[index] ?? null;
  if (selection && options.predicate && !options.predicate(selection))
    throw Error("Sélection non autorisée.");
  if (selection && shopping) {
    if (active !== selection.relisId)
      throw Error("La sélection a changé. Rouvrez les achats.");
    const latest = new Map<string, InventoryItemLike>();
    const allowed = await loadCatalogSelectionsFromPacks(
      packIds,
      options.predicate,
      latest,
    );
    const fresh = new Map(allowed.map((e) => [e.relisId, e]));
    const main = fresh.get(selection.relisId);
    if (!main || main.uuid !== selection.uuid)
      throw Error("Article devenu indisponible.");
    const validParts = compatibleAccessories(
      latest.get(main.relisId)!,
      allowed.map((e) => latest.get(e.relisId)!),
    );
    const quote = quoteOrder(
      main,
      Number(result.quantity),
      extras,
      validParts,
      fresh,
      options.quantities ?? new Map(),
      options.budget!,
    );
    if (
      quote.rows.some(
        (x) => x.selection.uuid !== catalog.get(x.selection.relisId)?.uuid,
      )
    )
      throw Error("Le catalogue a changé. Rouvrez les achats.");
    if (quote.balance < 0) throw Error("Solde insuffisant.");
    options.onOrder?.(quote.rows);
    selection.catalog.creationPurchaseQuantity = Number(result.quantity);
  }
  if (!selection || !["advantage", "drawback"].includes(selection.type))
    return selection;
  const values = [
    ...new Set(
      (String(selection.catalog.value ?? "").match(/[+-]\d+/gu) ?? [])
        .map(Number)
        .filter(Number.isFinite),
    ),
  ];
  if (values.length === 0) return selection;
  if (values.length === 1) {
    selection.catalog.selectedValue = values[0];
    return selection;
  }
  const valueRoot = document.createElement("div");
  const valueField = document.createElement("label");
  valueField.className = "relis-inventory-dialog-field";
  valueField.textContent = `Valeur de ${selection.name}`;
  const valueSelect = document.createElement("select");
  valueSelect.name = "selectedValue";
  for (const value of values) {
    const option = document.createElement("option");
    option.value = String(value);
    option.textContent = value > 0 ? `+${value}` : String(value);
    valueSelect.append(option);
  }
  valueField.append(valueSelect);
  valueRoot.append(valueField);
  const valueResult = (await foundry.applications.api.DialogV2.input({
    window: { title: `Préciser ${selection.name}` },
    content: valueRoot,
    ok: { label: "Valider la valeur" },
    modal: true,
    rejectClose: false,
  })) as Record<string, any> | null;
  if (!valueResult) return null;
  const selectedValue = Number(valueResult.selectedValue);
  if (!values.includes(selectedValue)) return null;
  selection.catalog.selectedValue = selectedValue;
  return selection;
}

async function embeddedSource(
  selection: CatalogSelection,
): Promise<Record<string, any>> {
  const source = await fromUuid(selection.uuid);
  if (!source || source.documentName !== "Item")
    throw new Error(`Source de catalogue introuvable : ${selection.name}.`);
  if (
    sourceRelisId(source) !== selection.relisId ||
    source.type !== selection.type ||
    source.visible === false ||
    source.system.catalog?.selectable === false
  )
    throw Error("Source non autorisée · " + selection.name);
  const data = source.toObject(true);
  data.flags ??= {};
  data.flags.core = { ...data.flags.core, sourceId: selection.uuid };
  data.flags.relis = { ...data.flags.relis, canonicalId: selection.relisId };
  data._stats = { ...data._stats, compendiumSource: selection.uuid };
  delete data._id;
  data.system ??= {};
  data.system.catalog ??= {};
  for (const key of [
    "selectedValue",
    "creationAutomatic",
    "selectedChoices",
    "selectionDetails",
  ])
    if (selection.catalog[key] !== undefined)
      data.system.catalog[key] = selection.catalog[key];
  return data;
}

export async function assignBuildSelection(
  actor: Actor,
  slotKey: BuildSlotKey,
  selection: CatalogSelection,
): Promise<void> {
  if (!actor.isOwner && !game.user?.isGM)
    throw new Error("Vous ne pouvez pas modifier cette construction.");
  const definition = BUILD_SLOT_DEFINITIONS[slotKey];
  if (selection.type !== definition.itemType)
    throw new Error(
      `Le catalogue ne fournit pas un Item ${definition.itemType}.`,
    );
  const current = getPath(actor, definition.path);
  const currentReferences = definition.multiple
    ? Array.from(current ?? []).map((entry: any) => entry?.ref ?? entry)
    : current
      ? [current]
      : [];
  if (
    definition.multiple &&
    currentReferences.some(
      (reference) => reference.relisId === selection.relisId,
    )
  )
    throw new Error(`${selection.name} est déjà sélectionné.`);
  if (
    slotKey === "primarySpecialization" &&
    Array.from(actor.system.build?.secondarySpecializations ?? []).some(
      (entry: any) => (entry?.ref ?? entry)?.relisId === selection.relisId,
    )
  )
    throw new Error(
      "Une Spécialisation secondaire ne peut pas devenir simultanément la Spécialisation Principale.",
    );
  if (
    slotKey === "secondarySpecializations" &&
    actor.system.build?.primarySpecializationRef?.relisId === selection.relisId
  )
    throw new Error(
      "La Spécialisation Principale ne peut pas occuper aussi un emplacement secondaire.",
    );
  const reusable = (Array.from(actor.items ?? []) as Item[]).find(
    (item) =>
      !["advantage", "drawback"].includes(selection.type) &&
      item.type === definition.itemType &&
      sourceRelisId(item) === selection.relisId &&
      !currentReferences.some((reference) => referenceMatches(item, reference)),
  );
  const createdNew = !reusable;
  const [created] = reusable
    ? [reusable]
    : await actor.createEmbeddedDocuments(
        "Item",
        [await embeddedSource(selection)],
        { sourceUuid: selection.uuid },
      );
  if (!created) throw new Error("Foundry n’a pas créé l’Item sélectionné.");
  const reference = referenceFromSelection(selection, created);
  if (definition.multiple) {
    const value =
      slotKey === "secondarySpecializations"
        ? [
            ...Array.from(current ?? []),
            {
              ref: reference,
              rank: "1",
              sourceRef: JSON.parse(
                JSON.stringify(actor.system.build?.pathRef ?? {}),
              ),
            },
          ]
        : [...Array.from(current ?? []), reference];
    try {
      await actor.update({ [definition.path]: value });
    } catch (error) {
      if (createdNew) await actor.deleteEmbeddedDocuments("Item", [created.id]);
      throw error;
    }
    return;
  }
  try {
    await actor.update({ [definition.path]: reference });
  } catch (error) {
    if (createdNew) await actor.deleteEmbeddedDocuments("Item", [created.id]);
    throw error;
  }
}

export async function removeBuildItem(
  actor: Actor,
  slotKey: BuildSlotKey,
  itemId: string,
): Promise<void> {
  if (!actor.isOwner && !game.user?.isGM)
    throw new Error("Vous ne pouvez pas modifier cette construction.");
  const definition = BUILD_SLOT_DEFINITIONS[slotKey];
  const item = actor.items.get(itemId) as Item | undefined;
  if (!item || item.type !== definition.itemType)
    throw new Error("Item de construction introuvable.");
  const current = getPath(actor, definition.path);
  let update: unknown;
  if (definition.multiple) {
    update = Array.from(current ?? []).filter((entry: any) => {
      const reference = entry?.ref ?? entry;
      return !referenceMatches(item, reference);
    });
  } else {
    update = referenceMatches(item, current)
      ? {
          relisId: "",
          uuid: "",
          documentName: "",
          type: "",
          state: "unresolved",
          labelSnapshot: "",
          missingPolicy: "diagnose",
        }
      : current;
  }
  await actor.update({ [definition.path]: update });
  await actor.deleteEmbeddedDocuments("Item", [item.id]);
}

async function selectedItemSources(
  draft: CharacterCreationDraft,
  plan: ReturnType<typeof equipmentPlan>,
) {
  const result: Record<string, any>[] = [];
  const common = draftSelections(draft).filter(
    (x) => !MATERIAL_ITEM_TYPES.has(x.type),
  );
  const seen = new Set<string>();
  for (const [index, selection] of common.entries()) {
    if (seen.has(selection.relisId)) continue;
    seen.add(selection.relisId);
    const enriched = structuredClone(selection);
    const choices = draft.profile.selectionChoices[selection.relisId],
      detail = draft.profile.selectionDetails[selection.relisId];
    if (choices?.length) enriched.catalog.selectedChoices = choices;
    if (detail?.trim()) enriched.catalog.selectionDetails = detail.trim();
    const source = await embeddedSource(enriched);
    source.flags.relis.occurrence = "build-" + index;
    result.push(source);
  }
  const credits = remainingPhysicalCredits(draft);
  const lines = [...plan.all];
  if (credits > 0)
    lines.push({
      relisId: "MAT-RES-CREDIT",
      key: "MAT-RES-CREDIT",
      quantity: credits,
      origin: "starting-credits",
      occurrence: "credits",
    });
  const needed = new Set(lines.map((x) => x.relisId));
  const catalog = new Map(
    (
      await loadCatalogSelectionsFromPacks(MATERIAL_PACK_IDS, (e) =>
        needed.has(e.relisId),
      )
    ).map((x) => [x.relisId, x]),
  );
  const cache = new Map<string, Record<string, any>>();
  const piles = new Map<string, Record<string, any>>();
  for (const line of lines) {
    const selection = catalog.get(line.relisId);
    if (!selection)
      throw Error(
        "Source de matériel manquante · " +
          (materialById.get(line.relisId)?.name ?? "objet inconnu"),
      );
    if (!cache.has(line.relisId))
      cache.set(line.relisId, await embeddedSource(selection));
    const data = structuredClone(cache.get(line.relisId)!);
    const system = data.system,
      row = stock[line.key]!;
    if (
      line.occurrence !== "credits" &&
      (!initialLevel(system.level) ||
        system.level !== row.level ||
        system.referencePrice?.amount !== row.price ||
        system.physical.massEach !== (row.g === null ? null : row.g / 1000))
    )
      throw Error(
        "Niveau, masse ou prix modifié · " +
          selection.name +
          " — actualisez le catalogue.",
      );
    const kind = plan.paid.includes(line)
      ? "creationPurchase"
      : "creationGrant";
    const stackKey = kind + "-" + line.relisId;
    const stackable =
      !line.link &&
      ["consumable", "ammunition", "resource"].includes(data.type) &&
      !line.key.startsWith("BAT");
    const prior = stackable ? piles.get(stackKey) : undefined;
    if (prior) {
      prior.system.physical.quantity += line.quantity;
      prior.flags.relis.origins.push(line);
      continue;
    }
    system.physical.quantity = line.quantity;
    system.provenance = {
      ...system.provenance,
      acquisitionKind: kind,
      lotId: line.origin,
    };
    Object.assign(data.flags.relis, {
      occurrence: line.occurrence,
      origins: [line],
    });
    if (stackable) piles.set(stackKey, data);
    result.push(data);
  }
  const items = new Map(
    result.map((data) => [data.flags.relis.occurrence, data]),
  );
  for (const data of result) {
    const line = data.flags.relis.origins?.[0] as Line | undefined;
    if (!line?.link) continue;
    const host = items.get(line.link);
    if (!host) throw Error("Hôte manquant · " + data.name);
    if (line.relation === "internal") {
      const chamber = host.system.weaponProfile?.feedKind === "chamber";
      const load = assertAmmunitionLoad(
        data as InventoryItemLike,
        host as InventoryItemLike,
        line.quantity,
        [],
        chamber ? "chamber" : "magazine",
      );
      if (!load || load.sequence.length)
        throw Error("Magasin interne déjà chargé.");
      const ammo = data.system.ammunitionProfile;
      host.system.weaponProfile[load.sequenceKey] = [
        {
          ammunitionRef: {
            relisId: line.relisId,
            uuid: data.flags.core.sourceId,
            type: "ammunition",
            documentName: "Item",
            labelSnapshot: data.name,
            state: "resolved",
          },
          quantity: line.quantity,
          massEach: data.system.physical.massEach,
          lotId: line.origin,
          variantId: line.relisId,
          profile: { ...ammo, family: ammo.familyId },
        },
      ];
      host.flags.relis.origins.push(line);
      items.delete(line.occurrence);
    }
  }
  return [...items.values()];
}

export function verifyOccurrences(
  sources: Record<string, any>[],
  items: Item[],
) {
  if (items.length !== sources.length)
    throw Error("Création partielle des Items.");
  const map = new Map(
    items.map((item) => [item.flags?.relis?.occurrence, item]),
  );
  if (
    map.size !== items.length ||
    new Set(items.map((x) => x.uuid)).size !== items.length
  )
    throw Error("Occurrence dupliquée.");
  for (const data of sources) {
    const item = map.get(data.flags.relis.occurrence);
    if (
      !item?.id ||
      !item.uuid ||
      sourceRelisId(item) !== data.system.meta.relisId ||
      item.type !== data.type ||
      !item.system.meta?.relisId ||
      item.system.meta.relisId === data.system.meta.relisId ||
      item.system.meta.sourceRef?.uuid !== data.flags.core.sourceId ||
      item.system.meta.sourceRef?.relisId !== data.system.meta.relisId ||
      item.flags?.relis?.canonicalId !== data.system.meta.relisId
    )
      throw Error("Copie ou provenance invalide · " + data.name);
    if (
      data.system.physical &&
      item.system.physical?.quantity !== data.system.physical.quantity
    )
      throw Error("Quantité incorrecte · " + data.name);
    if (data.flags.relis.origins) {
      const actual = item.flags?.relis?.origins;
      if (
        !Array.isArray(actual) ||
        actual.length !== data.flags.relis.origins.length ||
        data.flags.relis.origins.some((line: Line, i: number) =>
          Object.entries(line).some(([k, v]) => actual[i]?.[k] !== v),
        )
      )
        throw Error("Provenance du lot incomplète · " + data.name);
      if (item.system.physical.massEach !== data.system.physical.massEach)
        throw Error("Masse incohérente · " + data.name);
    }
    for (const location of ["chamberLoad", "loadSequence"])
      for (const [index, segment] of (
        data.system.weaponProfile?.[location] ?? []
      ).entries()) {
        const observed = item.system.weaponProfile?.[location]?.[index];
        if (
          observed?.quantity !== segment.quantity ||
          observed.massEach !== segment.massEach ||
          observed.ammunitionRef?.relisId !== segment.ammunitionRef.relisId
        )
          throw Error("Charge interne incorrecte · " + data.name);
      }
  }
  return map;
}
async function linkInventory(
  actor: Actor,
  sources: Record<string, any>[],
  items: Item[],
) {
  const byOccurrence = verifyOccurrences(sources, items);
  const snapshots = items.map((x) => ({
    id: x.id!,
    uuid: x.uuid,
    name: x.name,
    type: x.type,
    system: JSON.parse(JSON.stringify(x.system)),
    flags: x.flags,
  })) as InventoryItemLike[];
  const byId = new Map(snapshots.map((x) => [x.id, x]));
  const updates: Record<string, any>[] = [];
  for (const item of items) {
    const line = item.flags?.relis?.origins?.[0] as Line | undefined;
    if (!line?.link) continue;
    const target = byOccurrence.get(line.link);
    if (!target) throw Error("Hôte non persisté · " + item.name);
    const ref = {
      relisId: target.system.meta.relisId,
      uuid: target.uuid,
      documentName: "Item",
      type: target.type,
      state: "resolved",
      labelSnapshot: target.name,
      missingPolicy: "diagnose",
    };
    if (line.relation === "agent") {
      updates.push({ _id: item.id, "flags.relis.darts": ref });
      continue;
    }
    const current = byId.get(item.id!)!,
      host = byId.get(target.id!)!;
    if (line.relation === "containerRef") {
      assertAmmunitionLoad(current, host, line.quantity, snapshots);
      current.system.physical.containerRef = ref;
      updates.push({
        _id: item.id,
        "system.physical.containerRef": ref,
        "system.physical.locationKey": "container",
        "system.ammunitionProfile.loadOrder": 1,
      });
      continue;
    }
    if (line.relation !== "hostRef")
      throw Error("Relation de matériel inconnue.");
    const result = planInstallation(
      snapshots,
      { id: "primary", ...actor.system?.bodies?.[0] },
      { itemId: current.id, hostId: host.id, state: "installed" },
    );
    if (result.errors.length)
      throw Error(
        item.name + " → " + target.name + " · " + result.errors.join(" "),
      );
    for (const [path, value] of Object.entries(result.patch))
      current.system.physical[path.split(".").pop()!] = value;
    updates.push({ _id: item.id, ...result.patch });
  }
  if (updates.length) {
    // Les liens validés ci-dessus initialisent l’inventaire et sa provenance.
    const updated = await actor.updateEmbeddedDocuments("Item", updates, {
      relisInventoryOperation: true,
      relisProvenance: true,
    });
    if (updated.length !== updates.length)
      throw Error("Raccordement incomplet des équipements.");
  }
  return updates;
}
async function synchronizeEmbeddedBuildReferences(
  actor: Actor,
  draft: CharacterCreationDraft,
  createdItems: Item[],
): Promise<Record<string, any>> {
  const byRelisId = new Map(
    createdItems
      .map((item) => [sourceRelisId(item), item] as const)
      .filter(([relisId]) => Boolean(relisId)),
  );
  const ref = (selection: CatalogSelection) => {
    const embedded = byRelisId.get(selection.relisId);
    if (!embedded)
      throw new Error(`L’Item embarqué ${selection.name} est introuvable.`);
    return referenceFromSelection(selection, embedded);
  };
  const emptyReference = {
    relisId: "",
    uuid: "",
    documentName: "",
    type: "",
    state: "unresolved",
    labelSnapshot: "",
    missingPolicy: "diagnose",
  };
  const optionalRef = (selection: CatalogSelection | null) =>
    selection ? ref(selection) : emptyReference;
  const pathReference = optionalRef(draft.path.path);
  const refs = {
    "system.build.ancestryRef": optionalRef(draft.body.ancestry),
    "system.build.profileRef": optionalRef(draft.profile.profile),
    "system.build.originRef": optionalRef(draft.profile.origin),
    "system.build.pathRef": pathReference,
    "system.build.primarySpecializationRef": optionalRef(
      draft.path.primarySpecialization,
    ),
    "system.build.secondarySpecializations":
      draft.path.secondarySpecializations.map((selection) => ({
        ref: ref(selection),
        rank: "1",
        sourceRef: pathReference,
      })),
    "system.build.advantageRefs": draft.profile.advantages.map(ref),
    "system.build.drawbackRefs": draft.profile.drawbacks.map(ref),
    "system.post.primaryRef": optionalRef(draft.assignments.primaryPost),
    "system.post.secondaryRefs": draft.assignments.secondaryPosts.map(ref),
  };
  await actor.update(refs);
  return refs;
}

const characterFinalizations = new Map<string, Promise<Actor>>();

async function performCharacterFinalization(
  draft: CharacterCreationDraft,
): Promise<Actor> {
  const existing = Array.from(game.actors ?? []).find(
    (actor: any) => actor.flags?.relis?.characterCreation?.draftId === draft.id,
  ) as Actor | undefined;
  if (existing) {
    const state = existing.flags.relis.characterCreation;
    if (
      state.status !== "complete" ||
      !state.completedAt ||
      existing.items.size !== state.itemCount
    )
      throw Error(
        "Création incomplète ou déjà en cours. Inspectez la tentative " +
          existing.uuid,
      );
    return existing;
  }
  if (!game.user?.isGM && !(game.user as any)?.can?.("ACTOR_CREATE"))
    throw Error("Création d’Actor non autorisée.");
  if (!toolAuthorized(draft))
    throw Error(
      "Accord du MJ requis pour le levier de bris. Brouillon conservé.",
    );
  const plan = equipmentPlan(draft);
  if (plan.errors.length) throw Error(plan.errors.join(" "));
  if (
    draft.resources.grantChoices &&
    Object.entries(draft.resources.grantChoices).some(
      ([id, spec]) =>
        !plan.grants.some((g) => g.id === id && g.options.includes(spec)),
    )
  )
    throw Error("Choix de dotation périmé. Réviser les ressources.");
  if (plan.price !== startingPurchaseTotal(draft))
    throw Error("Le montant a changé. Vérifiez le panier.");
  const pending = draftSelections(draft).filter(
    (s) => !MATERIAL_ITEM_TYPES.has(s.type),
  );
  for (const s of pending) {
    const doc = await fromUuid(s.uuid);
    if (
      !doc ||
      sourceRelisId(doc) !== s.relisId ||
      doc.type !== s.type ||
      !doc.pack ||
      doc.pack !== s.packId
    )
      throw Error("Sélection non canonique · " + s.name);
    const custom = Object.fromEntries(
      [
        "selectedValue",
        "selectedChoices",
        "selectionDetails",
        "creationAutomatic",
      ]
        .filter((k) => s.catalog[k] != null)
        .map((k) => [k, s.catalog[k]]),
    );
    s.catalog = {
      ...JSON.parse(JSON.stringify(doc.system.catalog)),
      ...custom,
    };
    s.level = doc.system.level;
    s.requirementRefs = JSON.parse(
      JSON.stringify(doc.system.requirementRefs ?? []),
    );
  }
  const errors = deriveCharacterCreation(draft).diagnostics.filter(
    (e) => e.level === "error",
  );
  if (errors.length)
    throw Error("Création bloquée · " + errors.map((e) => e.message).join(" "));
  const sources = await selectedItemSources(draft, plan);
  const attempt = crypto.randomUUID(),
    data = characterActorSource(draft);
  const creation = data.flags.relis.characterCreation;
  Object.assign(creation, {
    attempt,
    status: "building",
    completedAt: null,
    itemCount: sources.length,
    rights: plan.rights,
    choices: draft.resources.grantChoices,
    ...(needsImprovised(draft)
      ? {
          improvisedTool: {
            approval: draft.resources.toolRequest,
            tool: "MAT-D3-194",
            player: game.user.id,
          },
        }
      : {}),
  });
  data.system.progression.automaticGrants.push(
    ...plan.rights.map((r, i) => ({
      id: "creation-right-" + i,
      sort: 2 + i,
      status: "active",
      value: r.label + " · " + r.source,
      visibility: "owner",
    })),
  );
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode("relis-character-" + draft.id),
  );
  data._id = Array.from(new Uint8Array(digest).slice(0, 8), (n) =>
    n.toString(16).padStart(2, "0"),
  ).join("");
  let actor: Actor | null = null;
  try {
    actor = await Actor.implementation.create(data, { keepId: true });
    if (!actor || actor.flags.relis.characterCreation?.attempt !== attempt)
      throw Error("Création d’Actor annulée ou concurrente.");
    const items = (await actor.createEmbeddedDocuments(
      "Item",
      sources,
    )) as Item[];
    const updates = await linkInventory(actor, sources, items);
    const references = await synchronizeEmbeddedBuildReferences(
      actor,
      draft,
      items,
    );
    const saved = (await fromUuid(actor.uuid)) as Actor;
    if (
      !saved ||
      saved.flags.relis.characterCreation.attempt !== attempt ||
      saved.flags.relis.characterCreation.status !== "building"
    )
      throw Error("Tentative non retrouvée.");
    verifyOccurrences(sources, Array.from(saved.items) as Item[]);
    for (const u of updates)
      for (const [path, value] of Object.entries(u)) {
        if (path === "_id") continue;
        const observed = getPath(saved.items.get(u._id), path);
        if (
          typeof value !== "object" || value === null
            ? observed !== value
            : observed?.uuid !== value.uuid ||
              observed?.relisId !== value.relisId
        )
          throw Error("Le raccordement des objets du personnage a échoué.");
      }
    for (const [path, expected] of Object.entries(references)) {
      const read = getPath(saved, path);
      const ids = (v: any): string =>
        JSON.stringify(
          [v]
            .flat()
            .map((x) => [
              (x?.ref ?? x)?.uuid,
              (x?.ref ?? x)?.relisId,
              x?.sourceRef?.uuid,
            ]),
        );
      if (ids(read) !== ids(expected))
        throw Error("Une référence du personnage n’a pas été enregistrée.");
    }
    await saved.update({
      "flags.relis.characterCreation.status": "complete",
      "flags.relis.characterCreation.completedAt": Date.now(),
    });
    if (
      (await fromUuid(saved.uuid))?.flags?.relis?.characterCreation?.status !==
      "complete"
    )
      throw Error("Confirmation non persistée.");
    return saved;
  } catch (error) {
    if (
      actor &&
      actor.flags?.relis?.characterCreation?.attempt === attempt &&
      actor.flags.relis.characterCreation.status === "building"
    ) {
      try {
        const uuid = actor.uuid;
        if (actor) await actor.delete();
        if (await fromUuid(uuid))
          throw Error("Actor toujours présent.", { cause: error });
      } catch (cleanup) {
        throw Error(
          "Échec initial · " +
            String(error) +
            " — nettoyage impossible " +
            actor.uuid +
            " · " +
            String(cleanup),
          { cause: cleanup },
        );
      }
    }
    throw error;
  }
}
export async function finalizeCharacterDraft(
  draft: CharacterCreationDraft,
): Promise<Actor> {
  const running = characterFinalizations.get(draft.id);
  if (running) return running;
  const operation = performCharacterFinalization(structuredClone(draft));
  characterFinalizations.set(draft.id, operation);
  try {
    return await operation;
  } finally {
    characterFinalizations.delete(draft.id);
  }
}
