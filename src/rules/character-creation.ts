import ancestryAccess from "./ancestry-catalogs.json";
import { reconcileSkills } from "./picker-state";
import {
  activeGrants,
  materialById,
  permittedPurchase,
} from "./creation-loadout";
import {
  ATTRIBUTE_LABELS,
  SKILL_DEFINITIONS,
  type AttributeKey,
  type SkillKey,
} from "../config";
import {
  STARTING_EQUIPMENT_PACKAGES,
  startingEquipmentPackage,
} from "./starting-equipment";

export const CHARACTER_CREATION_VERSION = 1;

export const CHARACTER_CREATION_STEPS = [
  { id: "frame", label: "Cadre" },
  { id: "identity", label: "Identité" },
  { id: "body", label: "Corps & Ascendance" },
  { id: "profile", label: "Profil & Origine" },
  { id: "path", label: "Voie & Spécialisations" },
  { id: "attributes", label: "Attributs" },
  { id: "skills", label: "Compétences" },
  { id: "talents", label: "Talents & Capacités" },
  { id: "resources", label: "Ressources initiales" },
  { id: "appearance", label: "Apparence & Présentation" },
  { id: "assignments", label: "Affectations" },
  { id: "review", label: "Révision" },
] as const;

export type CharacterCreationStepId =
  (typeof CHARACTER_CREATION_STEPS)[number]["id"];

export interface CatalogSelection {
  packId: string;
  uuid: string;
  relisId: string;
  name: string;
  type: string;
  img: string;
  catalog: Record<string, any>;
  level?: number | null;
  requirementRefs?: Array<Record<string, any>>;
  description?: string;
  referencePrice?: {
    amount: number | null;
    currencyRef?: Record<string, any>;
    unit?: string;
    quantityBasis?: number;
  };
}

export interface CharacterCreationDraft {
  id: string;
  version: number;
  revision: number;
  currentStep: CharacterCreationStepId;
  updatedAt: number;
  completedActorUuid: string;
  frame: {
    ownerId: string;
    level: number;
    creationType: "character";
    templateRef: string;
  };
  identity: {
    primaryName: string;
    publicName: string;
    pronouns: string;
    gender: string;
    callsign: string;
    earthBirthDate: string;
    chronologicalAge: number | null;
    biologicalAge: number | null;
    apparentAge: number | null;
    memorableMemory: string;
  };
  body: {
    nature: string;
    size: string;
    ancestry: CatalogSelection | null;
    ancestryAttributeChoices: AttributeKey[];
    ancestryProfileId: string;
  };
  profile: {
    profile: CatalogSelection | null;
    profileMode: "standard" | "marked";
    profileAttributeChoices: AttributeKey[];
    profilePenalty: AttributeKey | "";
    advantageAttributeChoices: Record<string, AttributeKey[]>;
    selectionChoices: Record<string, string[]>;
    selectionDetails: Record<string, string>;
    origin: CatalogSelection | null;
    advantages: CatalogSelection[];
    drawbacks: CatalogSelection[];
  };
  attributes: {
    pathAttribute: AttributeKey | "";
    freeIncreases: AttributeKey[];
  };
  skills: {
    profileChoices: SkillKey[];
    pathChoices: SkillKey[];
    freeChoices: SkillKey[];
    qualified: SkillKey[];
    favorites: SkillKey[];
  };
  path: {
    path: CatalogSelection | null;
    primarySpecialization: CatalogSelection | null;
    secondaryScheme: "duo" | "trio" | "quartet";
    secondarySpecializations: CatalogSelection[];
  };
  talents: {
    ancestrySkill?: SkillKey | "";
    institution?: string;
    ancestryTalent: CatalogSelection | null;
    profileTalent: CatalogSelection | null;
    primaryTalent: CatalogSelection | null;
    secondaryTalents: CatalogSelection[];
  };
  resources: {
    energyProfileId: string;
    creditsPending: boolean;
    equipmentPending: boolean;
    toolRequest?: string;
    grantChoices?: Record<string, string>;
    initialEquipment: CatalogSelection[];
    purchasedEquipment: CatalogSelection[];
    purchasedPackageIds: string[];
  };
  appearance: {
    actorImage: string;
    tokenImage: string;
    description: string;
  };
  assignments: {
    primaryPost: CatalogSelection | null;
    secondaryPosts: CatalogSelection[];
  };
}

export interface CreationDiagnostic {
  level: "error" | "warning" | "info";
  step: CharacterCreationStepId;
  message: string;
}

export interface CreationDerivedState {
  attributes: Record<AttributeKey, number>;
  hitPoints: number | null;
  hitPointSources: string[];
  energyPools: Array<{
    key: string;
    current: number;
    maximum: number;
    reserved: number;
    debt: number;
    unit: string;
  }>;
  qualifiedSkillCount: number;
  requiredQualifiedSkills: number | null;
  diagnostics: CreationDiagnostic[];
}

const ATTRIBUTE_BY_LABEL = new Map<string, AttributeKey>(
  Object.entries(ATTRIBUTE_LABELS).map(([key, label]) => [
    normalizeLabel(label),
    key as AttributeKey,
  ]),
);

const SKILL_BY_LABEL = new Map<string, SkillKey>(
  Object.entries(SKILL_DEFINITIONS).map(([key, [label]]) => [
    normalizeLabel(label),
    key as SkillKey,
  ]),
);

function normalizeLabel(value: unknown): string {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/gu, "")
    .trim()
    .toLocaleLowerCase("fr");
}

function distinct<T>(values: readonly T[]): T[] {
  return [...new Set(values)];
}

function catalogChoiceLabels(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map(String).filter(Boolean);
}

function attributeKey(value: unknown): AttributeKey | null {
  return ATTRIBUTE_BY_LABEL.get(normalizeLabel(value)) ?? null;
}

function skillKey(value: unknown): SkillKey | null {
  return SKILL_BY_LABEL.get(normalizeLabel(value)) ?? null;
}

function signedAttributes(value: unknown): Array<[AttributeKey, number]> {
  const result: Array<[AttributeKey, number]> = [];
  for (const fragment of String(value ?? "").split(",")) {
    const match = fragment.trim().match(/^([+-]\d+)\s+(.+)$/u);
    if (!match) continue;
    const key = attributeKey(match[2]);
    const amount = Number(match[1]);
    if (key && Number.isInteger(amount)) result.push([key, amount]);
  }
  return result;
}

function markedAttributes(value: unknown, sign: 1 | -1): AttributeKey[] {
  const [bonuses = "", penalties = ""] = String(value ?? "").split(";");
  const source = sign > 0 ? bonuses : penalties;
  return source
    .split(/,|\bou\b/iu)
    .map((fragment) => attributeKey(fragment.replace(/[+\-\d]/gu, "").trim()))
    .filter((key): key is AttributeKey => Boolean(key));
}

function freeAttributeCount(value: unknown): number {
  return String(value ?? "")
    .split(",")
    .filter((fragment) => /^\s*\+1\s+libre\s*$/iu.test(fragment)).length;
}

function selectionReference(
  selection: CatalogSelection | null,
): Record<string, any> {
  return {
    relisId: selection?.relisId ?? "",
    uuid: selection?.uuid ?? "",
    documentName: selection ? "Item" : "",
    type: selection?.type ?? "",
    state: selection ? "resolved" : "unresolved",
    labelSnapshot: selection?.name ?? "",
    missingPolicy: "diagnose",
  };
}

export function createCharacterDraft(
  id: string,
  ownerId = "",
  now = Date.now(),
): CharacterCreationDraft {
  return {
    id,
    version: CHARACTER_CREATION_VERSION,
    revision: 0,
    currentStep: "frame",
    updatedAt: now,
    completedActorUuid: "",
    frame: {
      ownerId,
      level: 1,
      creationType: "character",
      templateRef: "",
    },
    identity: {
      primaryName: "",
      publicName: "",
      pronouns: "",
      gender: "",
      callsign: "",
      earthBirthDate: "",
      chronologicalAge: null,
      biologicalAge: null,
      apparentAge: null,
      memorableMemory: "",
    },
    body: {
      nature: "biological",
      size: "medium",
      ancestry: null,
      ancestryAttributeChoices: [],
      ancestryProfileId: "",
    },
    profile: {
      profile: null,
      profileMode: "standard",
      profileAttributeChoices: [],
      profilePenalty: "",
      advantageAttributeChoices: {},
      selectionChoices: {},
      selectionDetails: {},
      origin: null,
      advantages: [],
      drawbacks: [],
    },
    attributes: { pathAttribute: "", freeIncreases: [] },
    skills: {
      profileChoices: [],
      pathChoices: [],
      freeChoices: [],
      qualified: [],
      favorites: [],
    },
    path: {
      path: null,
      primarySpecialization: null,
      secondaryScheme: "duo",
      secondarySpecializations: [],
    },
    talents: {
      ancestryTalent: null,
      profileTalent: null,
      primaryTalent: null,
      secondaryTalents: [],
    },
    resources: {
      energyProfileId: "",
      creditsPending: false,
      equipmentPending: true,
      grantChoices: {},
      initialEquipment: [],
      purchasedEquipment: [],
      purchasedPackageIds: [],
    },
    appearance: { actorImage: "", tokenImage: "", description: "" },
    assignments: { primaryPost: null, secondaryPosts: [] },
  };
}

export function normalizeCharacterDraft(
  value: Partial<CharacterCreationDraft> | null | undefined,
  id: string,
  ownerId = "",
): CharacterCreationDraft {
  const base = createCharacterDraft(id, ownerId);
  if (!value || value.version !== CHARACTER_CREATION_VERSION) return base;
  const draft = {
    ...base,
    ...value,
    id,
    frame: { ...base.frame, ...value.frame },
    identity: { ...base.identity, ...value.identity },
    body: { ...base.body, ...value.body },
    profile: { ...base.profile, ...value.profile },
    attributes: { ...base.attributes, ...value.attributes },
    skills: { ...base.skills, ...value.skills },
    path: { ...base.path, ...value.path },
    talents: { ...base.talents, ...value.talents },
    resources: { ...base.resources, ...value.resources },
    appearance: { ...base.appearance, ...value.appearance },
    assignments: { ...base.assignments, ...value.assignments },
  };
  draft.resources.creditsPending = false;
  draft.resources.purchasedEquipment = Array.from(
    draft.resources.purchasedEquipment ?? [],
  );
  draft.resources.purchasedPackageIds = Array.from(
    draft.resources.purchasedPackageIds ?? [],
  ).filter((id) => Boolean(startingEquipmentPackage(id)));
  migrateLegacySkillChoices(draft);
  draft.skills.qualified = qualifiedSkillKeys(draft);
  draft.skills.favorites = draft.skills.favorites.filter((key) =>
    draft.skills.qualified.includes(key),
  );
  if (draft.body.ancestry)
    draft.body.nature = String(
      draft.body.ancestry.catalog.bodyNature ?? draft.body.nature,
    );
  return draft;
}

export function pathSkillKeys(draft: CharacterCreationDraft): {
  required: SkillKey[];
  choices: SkillKey[];
  total: number;
} {
  const catalog = draft.path.path?.catalog ?? {};
  return {
    required: catalogChoiceLabels(catalog.requiredSkills)
      .map(skillKey)
      .filter((key): key is SkillKey => Boolean(key)),
    choices: catalogChoiceLabels(catalog.skillChoices)
      .map(skillKey)
      .filter((key): key is SkillKey => Boolean(key)),
    total: Math.max(0, Math.trunc(Number(catalog.qualifiedSkillTotal) || 0)),
  };
}

export function profileSkillKeys(draft: CharacterCreationDraft): SkillKey[] {
  return catalogChoiceLabels(draft.profile.profile?.catalog.skillChoices)
    .map(skillKey)
    .filter((key): key is SkillKey => Boolean(key));
}

function migrateLegacySkillChoices(draft: CharacterCreationDraft): void {
  if (
    draft.skills.profileChoices.length ||
    draft.skills.pathChoices.length ||
    draft.skills.freeChoices.length ||
    !draft.skills.qualified.length
  )
    return;
  const remaining = [...distinct(draft.skills.qualified)];
  const profileAllowed = new Set(profileSkillKeys(draft));
  draft.skills.profileChoices = remaining
    .filter((key) => profileAllowed.has(key))
    .slice(0, 2);
  const profileSelected = new Set(draft.skills.profileChoices);
  const path = pathSkillKeys(draft);
  const pathAllowed = new Set(path.choices);
  const newRequired = path.required.filter((key) => !profileSelected.has(key));
  const expectedPathChoices = Math.max(0, path.total - newRequired.length);
  draft.skills.pathChoices = remaining
    .filter(
      (key) =>
        pathAllowed.has(key) &&
        !profileSelected.has(key) &&
        !path.required.includes(key),
    )
    .slice(0, expectedPathChoices);
  const allocated = new Set([
    ...draft.skills.profileChoices,
    ...path.required,
    ...draft.skills.pathChoices,
  ]);
  draft.skills.freeChoices = remaining.filter((key) => !allocated.has(key));
}

const anySkill = Object.keys(SKILL_DEFINITIONS) as SkillKey[];
const researchSkills: SkillKey[] = [
  "channeling",
  "medicine",
  "science",
  "technomagic",
];
// Droits explicites de qualification de niveau 1 uniquement. Une aptitude temporaire
// ou un bonus de circonstance n'entre jamais dans cette liste.
const ancestryTraining: Record<string, SkillKey[]> = {
  "PRO-TAL-ANC-ELFE-062": anySkill,
  "PRO-TAL-ANC-HUMAIN-002": anySkill,
  "PRO-TAL-ANC-ELMAN-222": researchSkills,
  "PRO-TAL-ANC-ESMAN-270": researchSkills,
  "PRO-TAL-ANC-GNOME-164": [
    "culture",
    "computing",
    "engineering",
    "investigation",
    "science",
    "technomagic",
  ],
  "PRO-TAL-ANC-NAIN-114": ["engineering", "shipSystems", "technomagic"],
  "PRO-TAL-ANC-HUMAIN-015": [
    "command",
    "commerce",
    "culture",
    "diplomacy",
    "computing",
    "engineering",
    "investigation",
    "medicine",
    "science",
    "shipSystems",
    "technomagic",
  ],
};
export function trainingOptions(d: CharacterCreationDraft) {
  const t = d.talents.ancestryTalent;
  return t && eligibleInitialTalent(d, t, "ancestry")
    ? (ancestryTraining[t.relisId] ?? [])
    : [];
}
function trainingSkill(d: CharacterCreationDraft) {
  const k = d.talents.ancestrySkill;
  if (
    d.talents.ancestryTalent?.relisId === "PRO-TAL-ANC-HUMAIN-015" &&
    !d.talents.institution?.trim()
  )
    return null;
  return k && trainingOptions(d).includes(k) ? k : null;
}

export function qualifiedSkillKeys(draft: CharacterCreationDraft): SkillKey[] {
  const path = pathSkillKeys(draft);
  const extra = trainingSkill(draft);
  return distinct([
    ...(extra ? [extra] : []),
    ...draft.skills.profileChoices,
    ...path.required,
    ...draft.skills.pathChoices,
    ...draft.skills.freeChoices,
  ]);
}

export function ancestryTalentCatalogs(d: CharacterCreationDraft) {
  const id = d.body.ancestry?.relisId;
  const cats = id
    ? (ancestryAccess as Record<string, string[]>)[id]
    : undefined;
  return new Set(cats ? [...cats, "Universel"] : []);
}

export function eligibleInitialTalent(
  d: CharacterCreationDraft,
  t: CatalogSelection,
  source: "ancestry" | "profile" | "primary" | "secondary",
) {
  if (t.level !== 1 || t.type !== "talent") return false;
  const c = t.catalog;
  if (source === "profile") {
    const k = skillKey(c.skill);
    return (
      c.kind === "talent-competence" &&
      !!k &&
      profileSkillKeys(d).includes(k) &&
      qualifiedSkillKeys(d).includes(k)
    );
  }
  if (source === "ancestry") {
    if (
      c.kind !== "talent-ascendance" ||
      !ancestryTalentCatalogs(d).has(c.ancestry)
    )
      return false;
    // Au niveau 1, un seul emplacement. Un Talent préalable ou une architecture
    // non attestée ne peut être présumé acquis. La communication relève de l'usage.
    switch (c.prerequisites ?? "") {
      case "":
      case "pouvoir communiquer avec l'allié":
        return true;
      case "Précepte de l'Humanité":
        return d.profile.drawbacks.some(
          (x) => x.relisId === "CRE-HCP-001-PRECEPTE-DE-L-HUMANITE",
        );
      case "une Voie principale et une Spécialisation Principale choisies":
        return !!d.path.path && !!d.path.primarySpecialization;
      default:
        return false;
    }
  }
  const branch = c.specializationRef?.relisId;
  return (
    c.kind === "talent-specialization" &&
    !!branch &&
    (source === "primary"
      ? d.path.primarySpecialization?.relisId === branch
      : d.path.secondarySpecializations.some((x) => x.relisId === branch))
  );
}

// Travailler sur une copie. Les quotas excédentaires restent à départager par le joueur.
export function reconcileCreationChoices(d: CharacterCreationDraft) {
  const p = d.profile,
    s = d.skills,
    t = d.talents,
    path = d.path;
  const a = d.body.ancestry?.catalog;
  if (
    !a ||
    !(
      freeAttributeCount(a.attributeBonuses) +
      Number(a.inheritedAttributeChoiceCount ?? 0)
    )
  )
    d.body.ancestryAttributeChoices = [];
  const c = p.profile?.catalog;
  p.profileAttributeChoices = p.profileAttributeChoices.filter((k) =>
    catalogChoiceLabels(c?.standardAttributes).map(attributeKey).includes(k),
  );
  if (
    p.profilePenalty &&
    !markedAttributes(c?.markedProfile, -1).includes(p.profilePenalty)
  )
    p.profilePenalty = "";
  if (
    d.attributes.pathAttribute &&
    !catalogChoiceLabels(path.path?.catalog.keyAttributes)
      .map(attributeKey)
      .includes(d.attributes.pathAttribute)
  )
    d.attributes.pathAttribute = "";
  if (
    !path.path ||
    path.primarySpecialization?.catalog.pathName !== path.path.name
  )
    path.primarySpecialization = null;
  const allowed = profileSkillKeys(d),
    v = pathSkillKeys(d);
  s.profileChoices = s.profileChoices.filter((k) => allowed.includes(k));
  Object.assign(
    s,
    reconcileSkills(
      s.profileChoices,
      v.required,
      s.pathChoices.filter((k) => v.choices.includes(k)),
      s.freeChoices,
    ),
  );
  if (
    t.ancestryTalent &&
    !eligibleInitialTalent(d, t.ancestryTalent, "ancestry")
  )
    t.ancestryTalent = null;
  if (t.ancestrySkill && !trainingOptions(d).includes(t.ancestrySkill))
    t.ancestrySkill = "";
  if (t.ancestryTalent?.relisId !== "PRO-TAL-ANC-HUMAIN-015")
    t.institution = "";
  s.qualified = qualifiedSkillKeys(d);
  s.favorites = s.favorites.filter((k) => s.qualified.includes(k));
  if (t.profileTalent && !eligibleInitialTalent(d, t.profileTalent, "profile"))
    t.profileTalent = null;
  if (t.primaryTalent && !eligibleInitialTalent(d, t.primaryTalent, "primary"))
    t.primaryTalent = null;
  t.secondaryTalents = t.secondaryTalents.filter((x) =>
    eligibleInitialTalent(d, x, "secondary"),
  );
  const grants = activeGrants(d);
  for (const [id, value] of Object.entries(d.resources.grantChoices ?? {}))
    if (!grants.some((g) => g.id === id && g.options.includes(value)))
      delete d.resources.grantChoices![id];
  return d;
}

export function secondarySpecializationCount(
  scheme: CharacterCreationDraft["path"]["secondaryScheme"],
): number {
  return scheme === "duo" ? 2 : scheme === "trio" ? 3 : 4;
}

export function requiredQualifiedSkillCount(
  draft: CharacterCreationDraft,
  intelligence: number,
): number | null {
  const pathTotal = Number(draft.path.path?.catalog.qualifiedSkillTotal);
  const advantageSkills = draft.profile.advantages.reduce(
    (total, advantage) =>
      total +
      Math.max(
        0,
        Math.trunc(
          Number(advantage.catalog.creationEffects?.qualifiedSkills) || 0,
        ),
      ),
    0,
  );
  return Number.isFinite(pathTotal)
    ? Math.max(
        0,
        pathTotal +
          Number(trainingOptions(draft).length > 0) +
          2 +
          1 +
          Math.max(0, Math.trunc(intelligence)) +
          advantageSkills,
      )
    : null;
}

export function freeQualifiedSkillCount(
  draft: CharacterCreationDraft,
  intelligence: number,
): number {
  return Math.max(
    0,
    1 +
      Math.max(0, Math.trunc(intelligence)) +
      draft.profile.advantages.reduce(
        (total, advantage) =>
          total +
          Math.max(
            0,
            Math.trunc(
              Number(advantage.catalog.creationEffects?.qualifiedSkills) || 0,
            ),
          ),
        0,
      ),
  );
}

function advantageAttributeChanges(
  draft: CharacterCreationDraft,
  diagnostics: CreationDiagnostic[],
): Array<[AttributeKey, number]> {
  const result: Array<[AttributeKey, number]> = [];
  const allChoices: AttributeKey[] = [];
  for (const advantage of draft.profile.advantages) {
    const expected = Math.max(
      0,
      Math.trunc(
        Number(advantage.catalog.creationEffects?.freeAttributeIncreases) || 0,
      ),
    );
    if (expected === 0) continue;
    const choices = distinct(
      draft.profile.advantageAttributeChoices[advantage.relisId] ?? [],
    );
    if (choices.length !== expected)
      diagnostics.push({
        level: "error",
        step: "profile",
        message: `${advantage.name} exige ${expected} augmentation${expected > 1 ? "s" : ""} d’Attribut libre${expected > 1 ? "s" : ""}.`,
      });
    allChoices.push(...choices);
    result.push(...choices.map((key) => [key, 1] as [AttributeKey, number]));
  }
  if (distinct(allChoices).length !== allChoices.length)
    diagnostics.push({
      level: "error",
      step: "profile",
      message:
        "Deux Atouts d’Attribut ne peuvent pas augmenter le même Attribut à la création.",
    });
  return result;
}

function selectedCreationValue(selection: CatalogSelection): number | null {
  const values =
    String(selection.catalog.value ?? "")
      .match(/[+-]\d+/gu)
      ?.map(Number)
      .filter(Number.isFinite) ?? [];
  if (values.length === 0) return null;
  if (values.length === 1) return values[0] ?? null;
  const selected = Number(selection.catalog.selectedValue);
  return values.includes(selected) ? selected : null;
}

function ancestryAttributeChanges(
  draft: CharacterCreationDraft,
  diagnostics: CreationDiagnostic[],
): Array<[AttributeKey, number]> {
  const catalog = draft.body.ancestry?.catalog ?? {};
  const fixed = [
    ...signedAttributes(catalog.attributeBonuses),
    ...signedAttributes(catalog.attributePenalty),
  ];
  const freeCount = freeAttributeCount(catalog.attributeBonuses);
  const inheritedCount = Number(catalog.inheritedAttributeChoiceCount ?? 0);
  const expected = freeCount + inheritedCount;
  const selected = distinct(draft.body.ancestryAttributeChoices);
  if (draft.body.ancestry && selected.length !== expected)
    diagnostics.push({
      level: "error",
      step: "body",
      message: `${draft.body.ancestry.name} exige ${expected} choix d’Attribut distinct${expected > 1 ? "s" : ""}.`,
    });
  const inheritedAllowed = catalogChoiceLabels(
    catalog.inheritedAttributeChoices,
  )
    .map(attributeKey)
    .filter((key): key is AttributeKey => Boolean(key));
  if (
    inheritedCount > 0 &&
    selected.filter((key) => inheritedAllowed.includes(key)).length <
      inheritedCount
  )
    diagnostics.push({
      level: "error",
      step: "body",
      message: "Un choix d’Attribut hérité ne provient pas du parent déclaré.",
    });
  return [
    ...fixed,
    ...selected.map((key) => [key, 1] as [AttributeKey, number]),
  ];
}

function profileAttributeChanges(
  draft: CharacterCreationDraft,
  diagnostics: CreationDiagnostic[],
): Array<[AttributeKey, number]> {
  const profile = draft.profile.profile;
  if (!profile) return [];
  const catalog = profile.catalog;
  const selected = distinct(draft.profile.profileAttributeChoices);
  const allowed = catalogChoiceLabels(catalog.standardAttributes)
    .map(attributeKey)
    .filter((key): key is AttributeKey => Boolean(key));
  const markedBonuses = markedAttributes(catalog.markedProfile, 1);
  const result: Array<[AttributeKey, number]> = [];
  if (draft.profile.profileMode === "marked") {
    if (markedBonuses.length !== 2)
      diagnostics.push({
        level: "error",
        step: "profile",
        message: `Le Profil marqué ${profile.name} ne fournit pas deux bonus structurés.`,
      });
    result.push(
      ...markedBonuses.map((key) => [key, 1] as [AttributeKey, number]),
    );
  } else {
    if (selected.length !== 1 || selected.some((key) => !allowed.includes(key)))
      diagnostics.push({
        level: "error",
        step: "profile",
        message: `Le Profil ${profile.name} exige un bonus d’Attribut parmi sa liste.`,
      });
    result.push(...selected.map((key) => [key, 1] as [AttributeKey, number]));
  }
  if (draft.profile.profileMode === "marked") {
    const allowedPenalties = markedAttributes(catalog.markedProfile, -1);
    if (
      !draft.profile.profilePenalty ||
      !allowedPenalties.includes(draft.profile.profilePenalty)
    )
      diagnostics.push({
        level: "error",
        step: "profile",
        message:
          "Le Profil marqué exige une contrepartie prévue par sa source.",
      });
    else result.push([draft.profile.profilePenalty, -1]);
  }
  return result;
}

function selectedHitPoints(draft: CharacterCreationDraft): number | null {
  const profile = draft.body.ancestry?.catalog.hitPointProfile;
  if (!profile) return null;
  if (profile.mode === "fixed") {
    const value = Number(profile.value);
    return Number.isFinite(value) ? value : null;
  }
  const profiles = Array.isArray(profile.profiles) ? profile.profiles : [];
  const selected = profiles.find(
    (entry: any) =>
      String(entry.id) ===
      (draft.body.ancestryProfileId || draft.resources.energyProfileId),
  );
  const value = Number(selected?.value);
  return Number.isFinite(value) ? value : null;
}

function selectedEnergyProfile(draft: CharacterCreationDraft): any | null {
  const profiles = Array.isArray(draft.body.ancestry?.catalog.energyProfiles)
    ? draft.body.ancestry?.catalog.energyProfiles
    : [];
  if (!profiles.length) return null;
  return (
    profiles.find(
      (profile: any) => String(profile.id) === draft.resources.energyProfileId,
    ) ?? (profiles.length === 1 ? profiles[0] : null)
  );
}

export function deriveCharacterCreation(
  draft: CharacterCreationDraft,
): CreationDerivedState {
  const diagnostics: CreationDiagnostic[] = [];
  if (draft.frame.level !== 1)
    diagnostics.push({
      level: "error",
      step: "frame",
      message:
        "10-D3 crée un personnage de niveau 1. Les niveaux ultérieurs appartiennent à la progression 10-D4.",
    });
  const attributes = Object.fromEntries(
    Object.keys(ATTRIBUTE_LABELS).map((key) => [key, 0]),
  ) as Record<AttributeKey, number>;
  const changes: Array<[AttributeKey, number]> = [
    ...ancestryAttributeChanges(draft, diagnostics),
    ...profileAttributeChanges(draft, diagnostics),
    ...advantageAttributeChanges(draft, diagnostics),
  ];
  const pathAllowed = catalogChoiceLabels(
    draft.path.path?.catalog.keyAttributes,
  )
    .map(attributeKey)
    .filter((key): key is AttributeKey => Boolean(key));
  if (draft.path.path) {
    if (
      !draft.attributes.pathAttribute ||
      !pathAllowed.includes(draft.attributes.pathAttribute)
    )
      diagnostics.push({
        level: "error",
        step: "attributes",
        message: "Choisissez un Attribut clef proposé par la Voie.",
      });
    else changes.push([draft.attributes.pathAttribute, 1]);
  }
  const free = distinct(draft.attributes.freeIncreases);
  if (free.length !== 4)
    diagnostics.push({
      level: "error",
      step: "attributes",
      message:
        "Le palier de création exige quatre augmentations libres dans quatre Attributs distincts.",
    });
  changes.push(...free.map((key) => [key, 1] as [AttributeKey, number]));
  for (const [key, amount] of changes) attributes[key] += amount;

  const ancestryHp = selectedHitPoints(draft);
  if (draft.body.ancestry && ancestryHp === null)
    diagnostics.push({
      level: "error",
      step: "resources",
      message: "Le profil de PV d’Ascendance doit être choisi.",
    });
  const pathHp = Number(draft.path.path?.catalog.hitPointsPerLevel);
  const level = Math.max(1, Math.trunc(Number(draft.frame.level) || 1));
  const hitPoints =
    ancestryHp !== null && Number.isFinite(pathHp)
      ? ancestryHp + level * (pathHp + attributes.vigor)
      : null;

  const energy = selectedEnergyProfile(draft);
  if (draft.body.ancestry?.catalog.energySelectionRequired === true && !energy)
    diagnostics.push({
      level: "error",
      step: "resources",
      message:
        "Choisissez le profil énergétique ou la dominance de l’Ascendance.",
    });
  const energyPools = energy
    ? [
        ["mana", Number(energy.mana ?? 0)],
        ["prana", Number(energy.prana ?? 0)],
        ["flux", Number(energy.flux ?? 0)],
      ].map(([key, maximum]) => ({
        key: String(key),
        current: Number(maximum),
        maximum: Number(maximum),
        reserved: 0,
        debt: 0,
        unit: "points",
      }))
    : [];

  const profileOptions = profileSkillKeys(draft);
  const profileChoices = distinct(draft.skills.profileChoices);
  if (
    draft.profile.profile &&
    (profileChoices.length !== 2 ||
      profileChoices.some((key) => !profileOptions.includes(key)))
  )
    diagnostics.push({
      level: "error",
      step: "profile",
      message:
        "Le Profil exige exactement deux compétences choisies dans sa liste.",
    });

  const pathSkills = pathSkillKeys(draft);
  const profileSet = new Set(profileChoices);
  const newlyGrantedRequired = pathSkills.required.filter(
    (key) => !profileSet.has(key),
  );
  const expectedPathChoices = Math.max(
    0,
    pathSkills.total - newlyGrantedRequired.length,
  );
  const pathChoices = distinct(draft.skills.pathChoices);
  if (
    draft.path.path &&
    (pathChoices.length !== expectedPathChoices ||
      pathChoices.some(
        (key) =>
          !pathSkills.choices.includes(key) ||
          profileSet.has(key) ||
          pathSkills.required.includes(key),
      ))
  )
    diagnostics.push({
      level: "error",
      step: "path",
      message: `La Voie exige ${expectedPathChoices} compétence${expectedPathChoices > 1 ? "s" : ""} supplémentaire${expectedPathChoices > 1 ? "s" : ""} parmi sa liste, en plus de ses compétences obligatoires.`,
    });

  const grantedBeforeFree = new Set([
    ...profileChoices,
    ...pathSkills.required,
    ...pathChoices,
  ]);
  const freeExpected = freeQualifiedSkillCount(draft, attributes.intelligence);
  const freeChoices = distinct(draft.skills.freeChoices);
  if (
    freeChoices.length !== freeExpected ||
    freeChoices.some((key) => grantedBeforeFree.has(key))
  )
    diagnostics.push({
      level: "error",
      step: "skills",
      message: `Choisissez exactement ${freeExpected} compétence${freeExpected > 1 ? "s" : ""} Qualifiée${freeExpected > 1 ? "s" : ""} libre${freeExpected > 1 ? "s" : ""}, sans reprendre une compétence déjà accordée.`,
    });

  const bonus = trainingSkill(draft);
  if (
    trainingOptions(draft).length &&
    (!bonus || grantedBeforeFree.has(bonus) || freeChoices.includes(bonus))
  )
    diagnostics.push({
      level: "error",
      step: "talents",
      message:
        "Choisissez la qualification supplémentaire du Talent d’Ascendance parmi les compétences non acquises et précisez l’institution si nécessaire.",
    });
  const qualified = qualifiedSkillKeys(draft);
  const required = requiredQualifiedSkillCount(draft, attributes.intelligence);
  if (required !== null && qualified.length !== required)
    diagnostics.push({
      level: "error",
      step: "skills",
      message: `La création exige ${required} compétences Qualifiées ; ${qualified.length} sont sélectionnées.`,
    });

  const secondaryExpected = secondarySpecializationCount(
    draft.path.secondaryScheme,
  );
  if (draft.path.secondarySpecializations.length > secondaryExpected)
    diagnostics.push({
      level: "error",
      step: "path",
      message: `Le schéma choisi autorise ${secondaryExpected} Spécialisations secondaires.`,
    });
  if (
    draft.assignments.primaryPost &&
    draft.assignments.primaryPost.catalog.postTier !== "primary"
  )
    diagnostics.push({
      level: "error",
      step: "assignments",
      message:
        "Le Poste principal choisi n’appartient pas aux quatre Postes principaux.",
    });
  if (
    draft.assignments.secondaryPosts.length !== 1 ||
    draft.assignments.secondaryPosts.some(
      (post) => post.catalog.postTier !== "secondary",
    )
  )
    diagnostics.push({
      level: "error",
      step: "assignments",
      message:
        "La création exige exactement un Poste secondaire issu du catalogue secondaire.",
    });
  const secondarySpecializationIds = draft.path.secondarySpecializations.map(
    (entry) => entry.relisId,
  );
  if (
    distinct(secondarySpecializationIds).length !==
      secondarySpecializationIds.length ||
    secondarySpecializationIds.includes(
      draft.path.primarySpecialization?.relisId ?? "",
    )
  )
    diagnostics.push({
      level: "error",
      step: "path",
      message:
        "Une branche ne peut pas occuper deux emplacements de Spécialisation ni être à la fois principale et secondaire.",
    });
  if (draft.path.primarySpecialization && draft.path.path) {
    const pathName = String(draft.path.path.name);
    if (draft.path.primarySpecialization.catalog.pathName !== pathName)
      diagnostics.push({
        level: "error",
        step: "path",
        message:
          "La Spécialisation Principale doit appartenir à la Voie principale.",
      });
  }

  for (const [source, talent, message] of [
    [
      "ancestry",
      draft.talents.ancestryTalent,
      "Vérifiez le catalogue et les prérequis du Talent d’Ascendance.",
    ],
    [
      "profile",
      draft.talents.profileTalent,
      "Le Talent de Profil exige une compétence proposée par le Profil et effectivement Qualifiée.",
    ],
    [
      "primary",
      draft.talents.primaryTalent,
      "Le Talent principal exige sa Spécialisation Principale.",
    ],
  ] as const) {
    if (talent && !eligibleInitialTalent(draft, talent, source))
      diagnostics.push({ level: "error", step: "talents", message });
  }
  const secondaryTalentSources = draft.talents.secondaryTalents.map((talent) =>
    String(talent.catalog.specializationRef?.relisId ?? ""),
  );
  if (
    draft.talents.secondaryTalents.some(
      (talent) => !eligibleInitialTalent(draft, talent, "secondary"),
    ) ||
    distinct(secondaryTalentSources).length !== secondaryTalentSources.length
  )
    diagnostics.push({
      level: "error",
      step: "talents",
      message:
        "Chaque Talent secondaire doit être de niveau 1, provenir d’une Spécialisation secondaire choisie et rester unique dans sa branche.",
    });

  const unresolvedValues = [
    ...draft.profile.advantages,
    ...draft.profile.drawbacks,
  ].filter((entry) => selectedCreationValue(entry) === null);
  if (unresolvedValues.length)
    diagnostics.push({
      level: "error",
      step: "profile",
      message: `Choisissez la valeur de ${unresolvedValues.map((entry) => entry.name).join(", ")}.`,
    });
  const advantageValue = draft.profile.advantages.reduce(
    (sum, entry) => sum + Math.max(0, selectedCreationValue(entry) ?? 0),
    0,
  );
  const drawbackValue = draft.profile.drawbacks.reduce(
    (sum, entry) => sum + Math.min(0, selectedCreationValue(entry) ?? 0),
    0,
  );
  if (draft.profile.advantages.length > 3)
    diagnostics.push({
      level: "error",
      step: "profile",
      message: "La création autorise au maximum trois Atouts.",
    });
  if (advantageValue + drawbackValue !== 0)
    diagnostics.push({
      level: "error",
      step: "profile",
      message: `La balance Atouts / Handicaps doit être nulle (actuellement ${advantageValue + drawbackValue}).`,
    });
  const selectedIds = new Set(
    [...draft.profile.advantages, ...draft.profile.drawbacks].map(
      (entry) => entry.relisId,
    ),
  );
  for (const selection of [
    ...draft.profile.advantages,
    ...draft.profile.drawbacks,
  ]) {
    const constraints = selection.catalog.creationConstraints ?? {};
    for (const required of constraints.requires ?? [])
      if (!selectedIds.has(String(required.relisId ?? "")))
        diagnostics.push({
          level: "error",
          step: "profile",
          message: `${selection.name} requiert ${String(required.label ?? "un prérequis manquant")}.`,
        });
    for (const incompatible of constraints.incompatible ?? [])
      if (selectedIds.has(String(incompatible.relisId ?? "")))
        diagnostics.push({
          level: incompatible.sameSubjectOnly ? "warning" : "error",
          step: "profile",
          message: incompatible.sameSubjectOnly
            ? `${selection.name} ne peut viser le même sujet que ${String(incompatible.label ?? "un autre choix")} ; vérifiez que les éléments concernés sont distincts.`
            : `${selection.name} est incompatible avec ${String(incompatible.label ?? "un autre choix")}.`,
        });
    for (const choice of selection.catalog.creationChoices ?? []) {
      const key = `${selection.relisId}:${String(choice.id ?? "choice")}`;
      const selected = distinct(draft.profile.selectionChoices[key] ?? []);
      const options = new Set((choice.options ?? []).map(String));
      const minimum = Math.max(0, Math.trunc(Number(choice.minimum) || 0));
      const maximum = Math.max(
        minimum,
        Math.trunc(Number(choice.maximum) || minimum),
      );
      if (
        selected.length < minimum ||
        selected.length > maximum ||
        selected.some((value) => !options.has(value))
      )
        diagnostics.push({
          level: "error",
          step: "profile",
          message: `${selection.name} exige ${minimum === maximum ? `${minimum}` : `${minimum} à ${maximum}`} choix valide${maximum > 1 ? "s" : ""} pour « ${String(choice.label ?? "Précision")} ».`,
        });
    }
  }
  for (const automatic of draft.body.ancestry?.catalog.automaticDrawbacks ?? [])
    if (!selectedIds.has(String(automatic.relisId ?? "")))
      diagnostics.push({
        level: "error",
        step: "profile",
        message: `${draft.body.ancestry?.name} reçoit automatiquement ${String(automatic.label ?? "un Handicap automatique")}.`,
      });

  const validMedia = (path: string) =>
    !path || /\.(?:avif|bmp|gif|jpe?g|png|svg|webp)$/iu.test(path);
  if (!validMedia(draft.appearance.actorImage))
    diagnostics.push({
      level: "error",
      step: "appearance",
      message:
        "Le portrait doit être choisi avec le sélecteur Foundry et utiliser un format d’image reconnu.",
    });
  if (!validMedia(draft.appearance.tokenImage))
    diagnostics.push({
      level: "error",
      step: "appearance",
      message:
        "La texture du Token doit être choisie avec le sélecteur Foundry et utiliser un format d’image reconnu.",
    });

  for (const [step, missing, message] of [
    [
      "identity",
      !draft.identity.primaryName.trim(),
      "Le nom principal est obligatoire.",
    ],
    ["body", !draft.body.ancestry, "Une Ascendance doit être choisie."],
    ["profile", !draft.profile.profile, "Un Profil doit être choisi."],
    ["profile", !draft.profile.origin, "Une Origine doit être choisie."],
    ["path", !draft.path.path, "Une Voie principale doit être choisie."],
    [
      "path",
      !draft.path.primarySpecialization,
      "Une Spécialisation Principale doit être choisie.",
    ],
    [
      "assignments",
      !draft.assignments.primaryPost,
      "Un Poste principal doit être choisi.",
    ],
  ] as const)
    if (missing) diagnostics.push({ level: "error", step, message });

  if (!draft.talents.ancestryTalent)
    diagnostics.push({
      level: "warning",
      step: "talents",
      message: "Talent d’Ascendance laissé en attente.",
    });
  if (!draft.talents.profileTalent)
    diagnostics.push({
      level: "warning",
      step: "talents",
      message: "Talent de compétence du Profil laissé en attente.",
    });
  if (!draft.talents.primaryTalent)
    diagnostics.push({
      level: "warning",
      step: "talents",
      message: "Talent de Spécialisation Principale laissé en attente.",
    });
  const secondaryWithoutTalent = draft.path.secondarySpecializations.filter(
    (specialization) =>
      !draft.talents.secondaryTalents.some(
        (talent) =>
          talent.catalog.specializationRef?.relisId === specialization.relisId,
      ),
  );
  if (secondaryWithoutTalent.length)
    diagnostics.push({
      level: "warning",
      step: "talents",
      message: `${secondaryWithoutTalent.length} Talent${secondaryWithoutTalent.length > 1 ? "s" : ""} secondaire${secondaryWithoutTalent.length > 1 ? "s" : ""} de niveau 1 reste${secondaryWithoutTalent.length > 1 ? "nt" : ""} en attente.`,
    });
  if (startingPurchaseTotal(draft) > initialPhysicalCredits(draft))
    diagnostics.push({
      level: "error",
      step: "resources",
      message:
        "Les achats de départ dépassent les crédits personnels disponibles.",
    });
  for (const id of draft.resources.purchasedPackageIds) {
    const packageEntry = startingEquipmentPackage(id);
    if (!packageEntry?.levelOneAvailable)
      diagnostics.push({
        level: "error",
        step: "resources",
        message: `Le paquet ${packageEntry?.label ?? "non reconnu"} n’est pas compatible avec la limite d’équipement niveau 1.`,
      });
  }

  return {
    attributes,
    hitPoints,
    hitPointSources: [
      ancestryHp === null
        ? "Ascendance non résolue"
        : `Ascendance ${ancestryHp}`,
      Number.isFinite(pathHp) ? `Voie ${pathHp}/niveau` : "Voie non résolue",
      `Vigueur ${attributes.vigor}/niveau`,
    ],
    energyPools,
    qualifiedSkillCount: qualified.length,
    requiredQualifiedSkills: required,
    diagnostics,
  };
}

export function creationStepState(
  draft: CharacterCreationDraft,
  step: CharacterCreationStepId,
): "not-started" | "in-progress" | "complete" | "warning" | "blocked" {
  const diagnostics = deriveCharacterCreation(draft).diagnostics.filter(
    (entry) => entry.step === step,
  );
  if (diagnostics.some((entry) => entry.level === "error")) return "blocked";
  if (diagnostics.some((entry) => entry.level === "warning")) return "warning";
  const index = CHARACTER_CREATION_STEPS.findIndex(
    (entry) => entry.id === step,
  );
  const current = CHARACTER_CREATION_STEPS.findIndex(
    (entry) => entry.id === draft.currentStep,
  );
  if (index < current) return "complete";
  if (index === current) return "in-progress";
  return "not-started";
}

export function characterActorSource(
  draft: CharacterCreationDraft,
): Record<string, any> {
  const derived = deriveCharacterCreation(draft);
  const pendingMessages = derived.diagnostics
    .filter((entry) => entry.level === "warning")
    .map((entry, index) => ({
      id: `creation-${index + 1}`,
      sort: index,
      status: "active",
      value: entry.message,
      visibility: "owner",
    }));
  const attributes = Object.fromEntries(
    Object.entries(derived.attributes).map(([key, base]) => [
      key,
      { base, partial: false, modifiers: [] },
    ]),
  );
  const qualifiedKeys = qualifiedSkillKeys(draft);
  const qualified = new Set(qualifiedKeys);
  const favorites = new Set(draft.skills.favorites);
  const skills = Object.fromEntries(
    Object.entries(SKILL_DEFINITIONS).map(([key, [, defaultAttribute]]) => [
      key,
      {
        rank: qualified.has(key as SkillKey) ? "trained" : "untrained",
        defaultAttribute,
        favorite: favorites.has(key as SkillKey),
        modifiers: [],
      },
    ]),
  );
  const reference = selectionReference;
  return {
    name: draft.identity.primaryName.trim(),
    type: "character",
    img: draft.appearance.actorImage || "icons/svg/mystery-man.svg",
    ownership: draft.frame.ownerId
      ? { default: 0, [draft.frame.ownerId]: 3 }
      : { default: 0 },
    prototypeToken: draft.appearance.tokenImage
      ? { texture: { src: draft.appearance.tokenImage } }
      : undefined,
    flags: {
      relis: {
        characterCreation: {
          draftId: draft.id,
          version: draft.version,
          revision: draft.revision,
          completedAt: Date.now(),
          selections: {
            ancestryAttributeChoices: draft.body.ancestryAttributeChoices,
            ancestryProfileId: draft.body.ancestryProfileId,
            profileMode: draft.profile.profileMode,
            profileAttributeChoices: draft.profile.profileAttributeChoices,
            profilePenalty: draft.profile.profilePenalty,
            advantageAttributeChoices: draft.profile.advantageAttributeChoices,
            pathAttribute: draft.attributes.pathAttribute,
            freeIncreases: draft.attributes.freeIncreases,
            qualifiedSkills: qualifiedKeys,
            ancestryTalentSkill: trainingSkill(draft),
            institution: draft.talents.institution ?? "",
            profileSkillChoices: draft.skills.profileChoices,
            pathSkillChoices: draft.skills.pathChoices,
            freeSkillChoices: draft.skills.freeChoices,
            favoriteSkills: draft.skills.favorites,
            selectionChoices: draft.profile.selectionChoices,
            selectionDetails: draft.profile.selectionDetails,
            energyProfileId: draft.resources.energyProfileId,
            secondaryScheme: draft.path.secondaryScheme,
          },
        },
      },
    },
    system: {
      identity: {
        primaryName: draft.identity.primaryName,
        publicName: draft.identity.publicName,
        pronouns: draft.identity.pronouns,
        gender: draft.identity.gender,
        callsign: draft.identity.callsign,
        biography: draft.appearance.description,
        memory: draft.identity.memorableMemory,
      },
      age: {
        earthBirthDate: draft.identity.earthBirthDate,
        chronological: {
          value: draft.identity.chronologicalAge,
          unit: "years",
          precision: "exact",
        },
        biological: {
          value: draft.identity.biologicalAge,
          unit: "years",
          precision: "exact",
        },
        apparent: {
          value: draft.identity.apparentAge,
          unit: "years",
          precision: "exact",
        },
      },
      level: draft.frame.level,
      attributes,
      skills,
      bodies: [
        {
          id: "primary",
          name: "Corps principal",
          nature: draft.body.nature,
          size: draft.body.size,
        },
      ],
      activeBodyId: "primary",
      build: {
        ancestryRef: reference(draft.body.ancestry),
        profileRef: reference(draft.profile.profile),
        originRef: reference(draft.profile.origin),
        pathRef: reference(draft.path.path),
        primarySpecializationRef: reference(draft.path.primarySpecialization),
        secondarySpecializations: draft.path.secondarySpecializations.map(
          (selection) => ({
            ref: reference(selection),
            rank: "1",
            sourceRef: reference(draft.path.path),
          }),
        ),
        advantageRefs: draft.profile.advantages.map(reference),
        drawbackRefs: draft.profile.drawbacks.map(reference),
      },
      post: {
        primaryRef: reference(draft.assignments.primaryPost),
        secondaryRefs: draft.assignments.secondaryPosts.map(reference),
      },
      health: {
        hitPoints: {
          key: "hitPoints",
          current: Math.max(0, derived.hitPoints ?? 0),
          maximum: Math.max(0, derived.hitPoints ?? 0),
          reserved: 0,
          debt: 0,
          unit: "pv",
        },
      },
      energyPools: derived.energyPools,
      progression: {
        pendingChoices: pendingMessages,
        automaticGrants: [
          {
            id: "creation-attributes",
            sort: 0,
            status: "active",
            value:
              "Attributs de création calculés depuis l’Ascendance, le Profil, la Voie et le palier libre.",
            visibility: "owner",
          },
          {
            id: "creation-resources",
            sort: 1,
            status: "active",
            value:
              "PV et réserves naturelles calculés depuis les catalogues canoniques.",
            visibility: "owner",
          },
        ],
        historyRefs: [],
        mythicStars: 0,
      },
    },
  };
}

export function draftSelections(
  draft: CharacterCreationDraft,
): CatalogSelection[] {
  return [
    draft.body.ancestry,
    draft.profile.profile,
    draft.profile.origin,
    ...draft.profile.advantages,
    ...draft.profile.drawbacks,
    draft.path.path,
    draft.path.primarySpecialization,
    ...draft.path.secondarySpecializations,
    draft.talents.ancestryTalent,
    draft.talents.profileTalent,
    draft.talents.primaryTalent,
    ...draft.talents.secondaryTalents,
    draft.assignments.primaryPost,
    ...draft.assignments.secondaryPosts,
    ...draft.resources.initialEquipment,
    ...draft.resources.purchasedEquipment,
  ].filter((entry): entry is CatalogSelection => Boolean(entry));
}

export function initialPhysicalCredits(draft: CharacterCreationDraft): number {
  const ids = new Set(
    [...draft.profile.advantages, ...draft.profile.drawbacks].map(
      (entry) => entry.relisId,
    ),
  );
  if (ids.has("CRE-HCP-004-SANS-LE-SOU")) return 0;
  if (ids.has("CRE-AVT-016-TRES-RICHE")) return 150_000;
  if (ids.has("CRE-AVT-015-RICHE")) return 50_000;
  if (ids.has("CRE-HCP-003-TRES-PAUVRE")) return 1_250;
  if (ids.has("CRE-HCP-002-PAUVRE")) return 2_500;
  return 5_000;
}

export function purchaseQuantity(selection: CatalogSelection): number {
  return Math.max(
    1,
    Math.trunc(Number(selection.catalog.creationPurchaseQuantity) || 1),
  );
}

export function purchaseUnitPrice(selection: CatalogSelection): number {
  const row = materialById.get(selection.relisId);
  if (row && row.price !== null && permittedPurchase(selection.relisId))
    return row.price;
  return Math.max(
    0,
    Number(
      selection.catalog.creationPurchaseUnitPrice ??
        selection.referencePrice?.amount ??
        0,
    ) || 0,
  );
}

export function startingPurchaseTotal(draft: CharacterCreationDraft): number {
  const individual = draft.resources.purchasedEquipment.reduce(
    (total, selection) =>
      total + purchaseQuantity(selection) * purchaseUnitPrice(selection),
    0,
  );
  const packages = draft.resources.purchasedPackageIds.reduce(
    (total, id) => total + (startingEquipmentPackage(id)?.cost ?? 0),
    0,
  );
  return individual + packages;
}

export function remainingPhysicalCredits(
  draft: CharacterCreationDraft,
): number {
  return Math.max(
    0,
    initialPhysicalCredits(draft) - startingPurchaseTotal(draft),
  );
}

export function startingPackageRows(draft: CharacterCreationDraft) {
  const selected = new Set(draft.resources.purchasedPackageIds);
  const remaining = remainingPhysicalCredits(draft);
  return STARTING_EQUIPMENT_PACKAGES.map((entry) => ({
    ...entry,
    selected: selected.has(entry.id),
    after: remaining + (selected.has(entry.id) ? entry.cost : -entry.cost),
    affordable: selected.has(entry.id) || entry.cost <= remaining,
  }));
}
