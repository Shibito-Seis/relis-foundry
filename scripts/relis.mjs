// src/config.ts
var SYSTEM_ID = "relis";
var PACKAGE_VERSION = "0.9.8";
var RULES_VERSION = "1.0.0";
var CONTENT_VERSION = "1.4.4";
var ACTOR_TYPES = [
	"character",
	"npc",
	"creature",
	"cohort",
	"drone",
	"vehicle",
	"mecha",
	"ship",
	"ark",
	"organization",
	"settlement"
];
var ITEM_TYPES = [
	"ancestry",
	"profile",
	"origin",
	"advantage",
	"drawback",
	"path",
	"specialization",
	"post",
	"talent",
	"action",
	"power",
	"conditionTemplate",
	"weapon",
	"armor",
	"equipment",
	"consumable",
	"ammunition",
	"resource",
	"container",
	"hull",
	"module",
	"installation",
	"project",
	"research",
	"stratagem",
	"document"
];
var JOURNAL_PAGE_TYPES = [
	"starSystem",
	"celestialBody",
	"region",
	"site",
	"xenoSpecies",
	"analysis",
	"expedition",
	"report",
	"dossier",
	"market",
	"account",
	"transaction",
	"contract",
	"shipment",
	"legalRecord",
	"relation",
	"treaty",
	"colonyRecord",
	"consentRecord",
	"biologicalRecord",
	"register"
];
var ATTRIBUTE_LABELS = {
	force: "Force",
	dexterity: "Dextérité",
	vigor: "Vigueur",
	intelligence: "Intelligence",
	technology: "Technologie",
	presence: "Présence",
	willpower: "Volonté",
	magicMastery: "Maîtrise Magique"
};
var SKILL_DEFINITIONS = {
	acrobatics: ["Acrobaties", "dexterity"],
	heavyWeapons: ["Armes lourdes", "force"],
	athletics: ["Athlétisme", "force"],
	channeling: ["Canalisation", "magicMastery"],
	command: ["Commandement", "presence"],
	commerce: ["Commerce", "presence"],
	culture: ["Culture", "intelligence"],
	diplomacy: ["Diplomatie", "presence"],
	stealth: ["Discrétion", "dexterity"],
	endurance: ["Endurance", "vigor"],
	engineering: ["Ingénierie", "technology"],
	computing: ["Informatique", "technology"],
	intimidation: ["Intimidation", "presence"],
	investigation: ["Investigation", "intelligence"],
	medicine: ["Médecine", "intelligence"],
	melee: ["Mêlée", "force"],
	navigation: ["Navigation", "intelligence"],
	piloting: ["Pilotage", "dexterity"],
	composure: ["Sang-froid", "willpower"],
	science: ["Sciences", "intelligence"],
	survival: ["Survie", "vigor"],
	shipSystems: ["Systèmes de vaisseau", "technology"],
	technomagic: ["Techno-magie", "technology"],
	shooting: ["Tir", "dexterity"],
	deception: ["Tromperie", "presence"]
};
var MASTERY_BONUSES = {
	untrained: 0,
	trained: 2,
	expert: 4,
	master: 6,
	legendary: 8,
	mythic: 12
};
var MASTERY_LABELS = {
	untrained: "Inexpérimenté",
	trained: "Qualifié",
	expert: "Expert",
	master: "Maître",
	legendary: "Légendaire",
	mythic: "Mythique"
};
// src/rules/equipment-classification.ts
/** UI taxonomy, not new canonical Items or bonuses. Empty form preserves old data. */
var EQUIPMENT_CATEGORIES = {
	"": "À classer selon la source",
	underclothing: "Sous-couche vestimentaire",
	accessory: "Accessoire personnel",
	tool: "Outil ou trousse",
	medical: "Matériel médical",
	survival: "Survie et campement",
	communication: "Communication",
	sensor: "Capteur",
	terminal: "Terminal / Datapad",
	security: "Sécurité",
	generator: "Générateur de champ",
	power: "Alimentation électrique",
	focus: "Focalisateur",
	module: "Module à installer",
	storage: "Portage et rangement",
	document: "Document ou badge matériel"
};
var accessories = ["equipment", "container"];
var form = (label, slots = [], types = accessories, ornamental = false) => ({
	label,
	slots,
	types,
	ornamental
});
var WEAR_FORMS = {
	none: form("Sans port corporel", [], [
		"weapon",
		"armor",
		"equipment",
		"container",
		"consumable",
		"resource",
		"ammunition"
	]),
	shield: form("Bouclier", ["shield"], ["weapon"]),
	underlayer: form("Sous-couche défensive", ["underlayer"], ["armor"]),
	armor: form("Armure principale", ["armor"], ["armor"]),
	underhelmet: form("Sous-casque", ["underhelmet"], ["armor"]),
	helmet: form("Casque", ["helmet"], ["armor"]),
	arms: form("Protections de bras", ["arms"], ["armor"]),
	legs: form("Jambières", ["legs"], ["armor"]),
	coif: form("Coiffe / diadème", ["helmet"], accessories, true),
	eyes: form("Lunettes / dispositif oculaire"),
	face: form("Masque / appareil facial"),
	ears: form("Dispositif auriculaire"),
	eyesEars: form("Kit de protection yeux et oreilles"),
	necklace: form("Collier", ["necklace"], accessories, true),
	cape: form("Cape / manteau extérieur", ["cape"]),
	top: form("Vêtement du haut"),
	bottom: form("Vêtement du bas"),
	clothing: form("Tenue complète / combinaison civile", [], [...accessories, "consumable"]),
	gloves: form("Paire de gants", ["gloves"]),
	bracelet: form("Bracelet", ["bracelet"], accessories, true),
	ring: form("Anneau", ["ring"], accessories, true),
	belt: form("Ceinture", ["belt"]),
	harness: form("Harnais"),
	shoes: form("Paire de chaussures / bottes"),
	back: form("Appareil dorsal"),
	bag: form("Sac / sacoche"),
	badge: form("Badge / broche / insigne"),
	earringLeft: form("Boucle d’oreille gauche", ["earLeft"], accessories, true),
	earringRight: form("Boucle d’oreille droite", ["earRight"], accessories, true),
	piercing: form("Piercing à emplacement défini", [], accessories, true)
};
var PIERCING_LOCATIONS = {
	earLeft: "Oreille gauche",
	earRight: "Oreille droite",
	brow: "Arcade",
	nose: "Nez",
	lip: "Lèvre",
	tongue: "Langue",
	navel: "Nombril",
	other: "Autre emplacement anatomique"
};
function wearForms(type) {
	return Object.fromEntries(Object.entries(WEAR_FORMS).filter(([, value]) => value.types.includes(type)));
}
function effectiveBodySlots(profile) {
	if (profile.wearForm && profile.wearForm !== "composite") {
		const selected = WEAR_FORMS[profile.wearForm];
		if (!selected) return [];
		if (profile.ornamental && selected.ornamental) return [];
		if (profile.wearForm === "piercing") return profile.piercingLocation ? [`piercing_${profile.piercingLocation}`] : [];
		return [...selected.slots];
	}
	return Array.isArray(profile.bodySlots) ? [...new Set(profile.bodySlots)] : [];
}
function classificationErrors(profile, type) {
	const errors = [];
	const selected = profile.wearForm;
	if (profile.shieldHands != null && (!Number.isInteger(profile.shieldHands) || profile.shieldHands < 0 || profile.shieldHands > 2)) errors.push("Mains du bouclier : entier entre 0 et 2 requis.");
	if (selected && selected !== "composite" && (!WEAR_FORMS[selected] || type && !WEAR_FORMS[selected].types.includes(type))) errors.push("Forme de port incompatible avec le type d’objet.");
	if (selected === "piercing" && !Object.hasOwn(PIERCING_LOCATIONS, profile.piercingLocation ?? "")) errors.push("Choisir l’emplacement du piercing.");
	if (profile.ornamental && !WEAR_FORMS[selected]?.ornamental) errors.push("La dispense décorative concerne uniquement les ornements personnels.");
	if (profile.functionalCategory && !Object.hasOwn(EQUIPMENT_CATEGORIES, profile.functionalCategory)) errors.push("Famille fonctionnelle inconnue.");
	if (profile.functionalCategory === "underclothing" && type !== "equipment") errors.push("La sous-couche vestimentaire appartient aux Équipements.");
	if (!selected && ["equipment", "container"].includes(type ?? "") && effectiveBodySlots(profile).length > 1) errors.push("Ancien accessoire à plusieurs formes : choisir une forme unique ou faire définir un profil composé par le MJ.");
	return errors;
}
/** Owners can use GM-authored composites but cannot author or alter them. */
function assertProfilePermission(before, after, isGM) {
	if (isGM) return;
	if (after.wearForm !== "composite" && Array.isArray(after.bodySlots) && after.bodySlots.length > 1 && JSON.stringify(before.bodySlots) !== JSON.stringify(after.bodySlots)) throw new Error("Une occupation composée doit être définie par le MJ.");
	if (["ornamental", "shieldHands"].some((key) => JSON.stringify(before[key] ?? (key === "ornamental" ? false : null)) !== JSON.stringify(after[key] ?? (key === "ornamental" ? false : null))) || (before.wearForm === "composite" || after.wearForm === "composite") && JSON.stringify(before) !== JSON.stringify(after)) throw new Error("Seul le MJ peut modifier un profil composé ou sa dispense décorative et les mains d’un bouclier.");
}
// src/rules/equipment-slots.ts
/** Bible 41.137: occupancy is distinct from protective coverage. */
var BODY_SLOTS = {
	underlayer: "Sous-couche corporelle",
	armor: "Armure principale",
	underhelmet: "Sous-casque",
	helmet: "Casque principal",
	arms: "Protections de bras",
	legs: "Jambières",
	shield: "Bouclier porté",
	necklace: "Collier",
	bracelet: "Bracelet",
	ring: "Anneau",
	cape: "Cape",
	belt: "Ceinture",
	gloves: "Paire de gants",
	earLeft: "Boucle gauche",
	earRight: "Boucle droite",
	...Object.fromEntries(Object.entries(PIERCING_LOCATIONS).map(([key, label]) => [`piercing_${key}`, `Piercing · ${label}`]))
};
/** Category restricts available choices; selections belong only to the Item. */
function allowedBodySlots(type) {
	const keys = type === "armor" ? [
		"underlayer",
		"armor",
		"underhelmet",
		"helmet",
		"arms",
		"legs"
	] : type === "weapon" ? ["shield"] : ["equipment", "container"].includes(type) ? [
		"necklace",
		"bracelet",
		"ring",
		"cape",
		"belt",
		"gloves",
		"helmet",
		"earLeft",
		"earRight",
		...Object.keys(PIERCING_LOCATIONS).map((key) => `piercing_${key}`)
	] : [];
	return Object.fromEntries(keys.map((key) => [key, BODY_SLOTS[key]]));
}
var ACCESSORY_CAPACITIES = {
	necklace: 1,
	bracelet: 2,
	ring: 10,
	cape: 1,
	belt: 1,
	gloves: 1,
	earLeft: 1,
	earRight: 1,
	...Object.fromEntries(Object.keys(PIERCING_LOCATIONS).map((key) => [`piercing_${key}`, 0]))
};
function bodySlotCapacity(key, carrying = {}) {
	const value = carrying.accessorySlots?.[key] ?? ACCESSORY_CAPACITIES[key] ?? 1;
	return Number.isSafeInteger(value) && value >= 0 ? value : 0;
}
/** Equipped accessories and held shields reserve their slots; storage does not. */
function occupiesBodySlot(item, key) {
	const p = item.system.physical ?? {};
	return bodySlots(p.equipmentProfile ?? {}).includes(key) && (p.equipState === "equipped" || key === "shield" && p.equipState === "readied");
}
/** Bible 41.53: a host provides quantities, a module requires quantities. */
var TECHNICAL_SLOTS = {
	muzzle: "Bouche",
	barrel: "Canon",
	optic: "Optique",
	underbarrel: "Sous-canon",
	stock: "Crosse ou poignée",
	internal: "Interne",
	power: "Alimentation",
	utility: "Utilitaire",
	plates: "Plaques",
	mobility: "Mobilité",
	sensors: "Capteurs",
	environment: "Environnement",
	interface: "Interface",
	edge: "Bord",
	projector: "Projecteur"
};
function bodySlots(profile) {
	return effectiveBodySlots(profile);
}
function legacySlot(profile) {
	return !profile.slotsConfigured ? String(profile.slot ?? "").trim() : "";
}
function slotProfileErrors(profile, type) {
	const errors = classificationErrors(profile, type);
	if (profile.bodySlots != null && !Array.isArray(profile.bodySlots)) errors.push("Liste d’emplacements corporels invalide.");
	for (const key of bodySlots(profile)) if (!Object.hasOwn(BODY_SLOTS, key)) errors.push(`Emplacement corporel inconnu : ${key}.`);
	else if (type !== void 0 && !Object.hasOwn(allowedBodySlots(type), key)) errors.push(`${BODY_SLOTS[key]} : emplacement interdit pour ce type d’objet (${type}). Reconfigurer cette fiche Item.`);
	for (const [key, value] of Object.entries(profile.slotCosts ?? {})) if (!Object.hasOwn(BODY_SLOTS, key) || !Number.isSafeInteger(value) || Number(value) < 1) errors.push("Quantité d’occupation corporelle invalide.");
	for (const field of ["requiredSlots", "providedSlots"]) for (const [key, value] of Object.entries(profile[field] ?? {})) if (!Object.hasOwn(TECHNICAL_SLOTS, key) || !Number.isSafeInteger(value) || Number(value) < 0) errors.push(`Emplacement technique invalide : ${key} (entier positif ou nul requis).`);
	return errors;
}
function installedOn(item, host) {
	const ref = item.system.physical?.hostRef;
	return item.system.physical?.equipState === "installed" && Boolean(ref?.uuid && host.uuid && ref.uuid === host.uuid || ref?.relisId && host.system.meta?.relisId && ref.relisId === host.system.meta.relisId);
}
function technicalUsage(items, host, excludeId = "") {
	const used = {};
	for (const item of items) {
		if (item.id === excludeId || !installedOn(item, host)) continue;
		for (const [key, value] of Object.entries(item.system.physical?.equipmentProfile?.requiredSlots ?? {})) used[key] = (used[key] ?? 0) + Number(value);
	}
	return used;
}
function installationSlotErrors(items, item, host) {
	const p = item.system.physical?.equipmentProfile ?? {}, h = host.system.physical?.equipmentProfile ?? {};
	const errors = slotProfileErrors(h);
	if (legacySlot(p)) errors.push("Ancien emplacement d’installation à reconfigurer dans la fiche Item.");
	if (items.some((entry) => entry.id !== item.id && installedOn(entry, host) && legacySlot(entry.system.physical?.equipmentProfile ?? {}))) errors.push("Reconfigurer les anciens emplacements des modules déjà installés sur cet hôte.");
	const used = technicalUsage(items, host, item.id);
	for (const key of Object.keys(TECHNICAL_SLOTS)) {
		const required = Number(p.requiredSlots?.[key] ?? 0);
		const occupied = used[key] ?? 0, capacity = Number(h.providedSlots?.[key] ?? 0);
		if (key === "power" && required > 0 && host.system.catalog?.nativeCell && item.system.energyProfile?.kind !== "battery") errors.push("Le logement natif est réservé à la batterie.");
		if (!Number.isFinite(occupied) || occupied + required > capacity) errors.push(`${TECHNICAL_SLOTS[key]} sur ${host.name} : ${required} requis, ${occupied} occupé(s), ${capacity} disponible(s) au total.`);
	}
	return errors;
}
function slotSummary(profile) {
	if (legacySlot(profile)) return `Ancien emplacement à reconfigurer : ${legacySlot(profile)}`;
	return bodySlots(profile).map((key) => `${BODY_SLOTS[key] ?? `Inconnu : ${key}`}${slotCost(profile, key) > 1 ? ` × ${slotCost(profile, key)}` : ""}`).join(" + ") || "Aucun emplacement corporel déclaré";
}
function technicalSummary(profile, field) {
	return Object.entries(profile[field] ?? {}).filter(([, n]) => Number(n) > 0).map(([key, n]) => `${TECHNICAL_SLOTS[key] ?? key} × ${n}`).join(" ; ") || "Aucun";
}
function slotCost(profile, key) {
	return profile.wearForm === "composite" ? Number(profile.slotCosts?.[key] ?? 1) : 1;
}
// src/rules/check.ts
var DEGREE_ORDER = [
	"criticalFailure",
	"failure",
	"success",
	"criticalSuccess"
];
function masteryBonus(rank) {
	return MASTERY_BONUSES[rank] ?? 0;
}
function shiftDegree(degree, steps) {
	const current = DEGREE_ORDER.indexOf(degree);
	return DEGREE_ORDER[Math.max(0, Math.min(DEGREE_ORDER.length - 1, current + steps))] ?? degree;
}
function resolveCheck(input) {
	const { difficulty, natural, total } = input;
	let baseDegree;
	if (total >= difficulty + 10) baseDegree = "criticalSuccess";
	else if (total >= difficulty) baseDegree = "success";
	else if (total <= difficulty - 10) baseDegree = "criticalFailure";
	else baseDegree = "failure";
	const naturalShift = natural === 20 ? 1 : natural === 1 ? -1 : 0;
	return {
		...input,
		baseDegree,
		degree: shiftDegree(baseDegree, naturalShift)
	};
}
function degreeLabel(degree) {
	return {
		criticalFailure: "Échec critique",
		failure: "Échec",
		success: "Réussite",
		criticalSuccess: "Réussite critique"
	}[degree];
}
// src/rules/health.ts
var CURRENT_PATH = "system.health.hitPoints.current";
var MAXIMUM_PATH = "system.health.hitPoints.maximum";
var STRESS_CURRENT_PATH = "system.health.stress.current";
function finiteInteger(value, fallback) {
	const number = Number(value);
	return Number.isFinite(number) ? Math.trunc(number) : fallback;
}
function readPath(source, path) {
	if (Object.hasOwn(source, path)) return source[path];
	return path.split(".").reduce((value, key) => value?.[key], source);
}
function hasPath(source, path) {
	if (Object.hasOwn(source, path)) return true;
	const keys = path.split(".");
	let value = source;
	for (const key of keys) {
		if (value === null || typeof value !== "object" || !Object.hasOwn(value, key)) return false;
		value = value[key];
	}
	return true;
}
function writePath(source, path, value) {
	if (Object.keys(source).some((key) => key.includes("."))) {
		source[path] = value;
		return;
	}
	const keys = path.split(".");
	let target = source;
	for (const key of keys.slice(0, -1)) {
		const child = target[key];
		if (child === null || typeof child !== "object" || Array.isArray(child)) target[key] = {};
		target = target[key];
	}
	target[keys.at(-1) ?? path] = value;
}
function clampHitPoints(current, maximum) {
	const safeMaximum = Math.max(1, finiteInteger(maximum, 1));
	return {
		current: Math.max(0, Math.min(safeMaximum, finiteInteger(current, 0))),
		maximum: safeMaximum
	};
}
function constrainHitPointUpdate(existing, change) {
	const currentChanged = hasPath(change, CURRENT_PATH);
	const maximumChanged = hasPath(change, MAXIMUM_PATH);
	if (!currentChanged && !maximumChanged) return;
	const next = clampHitPoints(currentChanged ? readPath(change, CURRENT_PATH) : existing.current, maximumChanged ? readPath(change, MAXIMUM_PATH) : existing.maximum);
	if (maximumChanged) writePath(change, MAXIMUM_PATH, next.maximum);
	if (currentChanged || next.current !== existing.current) writePath(change, CURRENT_PATH, next.current);
}
function constrainStressUpdate(existingCurrent, maximum, change) {
	if (!hasPath(change, STRESS_CURRENT_PATH)) return;
	const safeMaximum = Math.max(0, finiteInteger(maximum, 0));
	writePath(change, STRESS_CURRENT_PATH, Math.max(0, Math.min(safeMaximum, finiteInteger(readPath(change, STRESS_CURRENT_PATH), existingCurrent))));
}
// src/data/person-defaults.ts
function initialReference$1() {
	return {
		relisId: "",
		uuid: "",
		documentName: "",
		type: "",
		state: "unresolved",
		labelSnapshot: "",
		missingPolicy: "diagnose"
	};
}
function initialBody() {
	return {
		id: "primary",
		name: "Corps principal",
		nature: "biological",
		architecture: "",
		size: "medium",
		criticalFunctions: [],
		locations: [{
			id: "core",
			sort: 0,
			status: "active",
			value: "Zone centrale",
			visibility: "document"
		}],
		needs: [],
		integratedItemRefs: []
	};
}
function initialPresentation() {
	return {
		id: "identity",
		name: "Portrait identitaire",
		category: "identity",
		portrait: {
			path: "",
			kind: "portrait",
			alt: "",
			caption: "",
			source: "",
			visibility: "document"
		},
		token: {
			path: "",
			kind: "token",
			alt: "",
			caption: "",
			source: "",
			visibility: "document"
		},
		bodyIds: ["primary"],
		availability: "available",
		sourceRef: initialReference$1(),
		associatedPresentationId: "",
		active: true,
		favorite: true,
		notes: ""
	};
}
function isRecord$1(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
function normalizeBody(value) {
	const fallback = initialBody();
	const body = isRecord$1(value) ? value : {};
	const locations = Array.isArray(body.locations) && body.locations.length > 0 ? body.locations : fallback.locations;
	return {
		...fallback,
		...body,
		criticalFunctions: Array.isArray(body.criticalFunctions) ? body.criticalFunctions : [],
		locations,
		needs: Array.isArray(body.needs) ? body.needs : [],
		integratedItemRefs: Array.isArray(body.integratedItemRefs) ? body.integratedItemRefs : []
	};
}
function normalizePresentation(value) {
	const fallback = initialPresentation();
	const presentation = isRecord$1(value) ? value : {};
	const fallbackPortrait = fallback.portrait;
	const fallbackToken = fallback.token;
	const fallbackSourceRef = fallback.sourceRef;
	return {
		...fallback,
		...presentation,
		portrait: {
			...fallbackPortrait,
			...isRecord$1(presentation.portrait) ? presentation.portrait : {}
		},
		token: {
			...fallbackToken,
			...isRecord$1(presentation.token) ? presentation.token : {}
		},
		bodyIds: Array.isArray(presentation.bodyIds) ? presentation.bodyIds : ["primary"],
		sourceRef: {
			...fallbackSourceRef,
			...isRecord$1(presentation.sourceRef) ? presentation.sourceRef : {}
		},
		associatedPresentationId: typeof presentation.associatedPresentationId === "string" ? presentation.associatedPresentationId : ""
	};
}
function normalizePersonSource(source) {
	source.bodies = Array.isArray(source.bodies) && source.bodies.length > 0 ? source.bodies.map(normalizeBody) : [initialBody()];
	source.activeBodyId = typeof source.activeBodyId === "string" && source.activeBodyId.length > 0 ? source.activeBodyId : String(source.bodies[0]?.id ?? "primary");
	source.presentations = Array.isArray(source.presentations) && source.presentations.length > 0 ? source.presentations.map(normalizePresentation) : [initialPresentation()];
	return source;
}
// src/utils/ulid.ts
var CROCKFORD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function encodeTime(time) {
	let value = Math.max(0, Math.floor(time));
	let output = "";
	for (let index = 0; index < 10; index += 1) {
		output = CROCKFORD[value % 32] + output;
		value = Math.floor(value / 32);
	}
	return output;
}
function encodeRandom() {
	const bytes = /* @__PURE__ */ new Uint8Array(16);
	globalThis.crypto.getRandomValues(bytes);
	return Array.from(bytes, (byte) => CROCKFORD[byte & 31]).join("");
}
function createRelisId(now = Date.now()) {
	return `${encodeTime(now)}${encodeRandom()}`;
}
// src/rules/physical-mass.ts
/** Explicit catalogue mass wins; unknown mass is never silently zero. */
function physicalUnitMass(p) {
	if (p.massEach !== null && p.massEach !== void 0 && p.massEach !== "") {
		const mass = Number(p.massEach);
		return Number.isFinite(mass) && mass >= 0 ? mass : null;
	}
	if (p.unit === "kg") return 1;
	if (p.unit === "g") return .001;
	if (p.equipmentProfile?.ordinaryLiquid === true) {
		if (p.unit === "l") return 1;
		if (p.unit === "ml") return .001;
	}
	return null;
}
// src/data/item-catalog.ts
/**
* Human-readable labels for the numeric values stored by the shared Item
* schema. Codes remain an implementation detail and are never used as UI
* labels.
*/
var QUALITY_GRADE_LABELS = [
	"Improvisée",
	"Rustique",
	"Standard",
	"Précision",
	"Supérieure",
	"Exceptionnelle"
];
var STRUCTURAL_RARITY_LABELS = [
	"Ubiquitaire",
	"Commune",
	"Spécialisée",
	"Peu commune",
	"Rare",
	"Exceptionnelle",
	"Singulière"
];
var NONE = {
	level: false,
	quality: false,
	rarity: false,
	legality: false,
	manufacturer: false,
	referencePrice: false
};
var LEVELLED = {
	...NONE,
	level: true
};
var PERSONAL_CATALOG = {
	level: true,
	quality: true,
	rarity: true,
	legality: true,
	manufacturer: true,
	referencePrice: true
};
var MATERIAL_CATALOG = {
	...PERSONAL_CATALOG,
	level: false
};
var PLATFORM_CATALOG = { ...PERSONAL_CATALOG };
/**
* Visibility contract for the shared Item sheet. This controls presentation,
* not storage: later specialised sheets may consume currently hidden fields.
*/
var ITEM_FIELD_APPLICABILITY = {
	ancestry: NONE,
	profile: NONE,
	origin: NONE,
	advantage: NONE,
	drawback: NONE,
	path: NONE,
	specialization: NONE,
	post: NONE,
	talent: LEVELLED,
	action: NONE,
	power: LEVELLED,
	conditionTemplate: NONE,
	weapon: PERSONAL_CATALOG,
	armor: PERSONAL_CATALOG,
	equipment: PERSONAL_CATALOG,
	consumable: PERSONAL_CATALOG,
	ammunition: PERSONAL_CATALOG,
	resource: MATERIAL_CATALOG,
	container: MATERIAL_CATALOG,
	hull: PLATFORM_CATALOG,
	module: PLATFORM_CATALOG,
	installation: PLATFORM_CATALOG,
	project: NONE,
	research: NONE,
	stratagem: NONE,
	document: NONE
};
function itemFieldApplicability(type) {
	return ITEM_FIELD_APPLICABILITY[type] ?? NONE;
}
function hasCatalogFields(value) {
	return Object.values(value).some(Boolean);
}
function traitId(label) {
	return label.normalize("NFKD").replace(/\p{M}/gu, "").toLocaleLowerCase("fr-FR").replace(/[’']/gu, "-").replace(/[^a-z0-9]+/gu, "-").replace(/^-+|-+$/gu, "");
}
var TRAIT_CATALOG = `
Acrobaties
Adaptation
Adoption
Affadissement
Affinité
Aide
Air
Altération
Analyse
Animal
Anomalie
Appendice
Apprentissage
Architecture
Archive
Arme
Arme naturelle
Armes lourdes
Armure
Artisanat
Ascendance
Ascendance universelle
Atelier
Athlétisme
Attaque
Audition
Augmentation
Aura
Automatisation
Avertissement
Beastkin
Besoin vital
Biologique
Biosphère
Calcul
Camouflage
Camp
Canalisation
Capteur
Catalyseur
Chance
Chien
Chimique
Châssis
Collective
Combat
Commandement
Commerce
Communauté
Communication
Compétence
Concentration
Connaissance
Conscience
Conseil
Construction
Continuité
Contrat
Contrôle
Convergence
Coopération
Coordination
Corne
Corruption
Cryostase
Culture
Curiosité
Demi-Beastkin
Demi-Elfe
Demi-Gnome
Demi-Nain
Dextérité
Diagnostic
Diaspora
Diplomatie
Discrétion
Duplicat
Découverte
Défense
Défense numérique
Démolition
Déplacement
Déplacement forcé
Détection
Effort
Elfe
Elman
Embuscade
Encombrement
Endurance
Environnement
Esman
Exode
Exploration
Expression parentale
Fabrication
Feu-follet
Filature
Flux
Force
Formation
Fortune
Fusion
Félin
Garde
Gnome
Gravité
Guérison
Général
Humain
Héritage
IAA
Identité
Illusion
Impact
Improvisation
Incarnée
Informatique
Ingénierie
Initiative
Innée
Instinct
Institution
Interaction
Interface
Intimidation
Inventaire
Invention
Investigation
Langage
Langue
Libération
Linguistique
Logistique
Loup
Lumière
Légendaire
Lézard
Magie
Maintenance
Mana
Manipulation
Manœuvre
Masse
Maîtrise
Mental
Minage
Mobilité
Module
Morphologie
Mouvement
Mutation
Mythique
Médecine
Mémoire
Métabolisme
Métamorphose
Méthode
Mêlée
Nage
Nain
Nature
Navigation
Noyau
Observation
Odorat
Orientation
Ours
Outil
Partenariat
Passion
Perception
Petit
Physiologie
Physiologie artificielle
Physique
Pilotage
Pistage
Poison
Positionnement
Possession
Poste
Posture
Posture corporelle
Poursuite
Prana
Protection
Prototype
Précepte
Précision
Prédation
Préparation
Présence
Queue
Rechargement
Recherche
Renard
Repos
Respiration
Ressource
Risque
Rituel
Ruse
Réaction
Récupération
Réflexes
Réparation
Répliquée
Réseau
Réserve
Résilience
Résistance
Saignement
Sang-froid
Sauvegarde
Sauvetage
Sciences
Serment
Social
Soin
Soins
Souris
Soutien
Spiritualité
Spécialisation
Spécialité
Stabilisation
Stabilité
Stress
Structure
Surcharge
Surmenage
Survie
Synchronisation
Synthèse
Systèmes de vaisseau
Sécurité
Tactique
Technique
Techno-magie
Techno-magique
Technologie
Temps
Territoire
Thermique
Tir
Traces
Tradition
Traitement
Transcendance
Transfert
Transformation
Traumatisme
Travail d'équipe
Tromperie
Téléportation
Utilitaire
UV
Vaisseau
Vampirique
Vibration
Vigilance
Vigueur
Visuel
Visée
Vitalité
Vivant
Voie
Volonté
Voyage
Vulpin
Xénologie
Zone
Âge
Écarlate
Échantillon
Élément
Émotion
Énergie
Équilibre
Équipage
Équipement
Évolution
`.trim().split("\n").map((label) => ({
	id: traitId(label),
	label
}));
var TRAIT_LABEL_BY_ID = new Map(TRAIT_CATALOG.map(({ id, label }) => [id, label]));
var TRAIT_ID_BY_LABEL = new Map(TRAIT_CATALOG.map(({ id, label }) => [label.toLocaleLowerCase("fr-FR"), id]));
function normalizeTraitIds(value) {
	if (!Array.isArray(value)) return [];
	const normalized = value.filter((entry) => typeof entry === "string").map((entry) => entry.trim()).filter(Boolean).map((entry) => {
		if (TRAIT_LABEL_BY_ID.has(entry)) return entry;
		return TRAIT_ID_BY_LABEL.get(entry.toLocaleLowerCase("fr-FR")) ?? entry;
	});
	return Array.from(new Set(normalized));
}
function traitLabel(value) {
	return TRAIT_LABEL_BY_ID.get(value) ?? value;
}
function traitChoices(selected) {
	const values = normalizeTraitIds(selected);
	const canonical = TRAIT_CATALOG.map(({ id, label }) => ({
		value: id,
		label,
		selected: values.includes(id),
		legacy: false
	}));
	const legacy = values.filter((value) => !TRAIT_LABEL_BY_ID.has(value)).map((value) => ({
		value,
		label: `${value} — ancien trait`,
		selected: true,
		legacy: true
	}));
	return [...canonical, ...legacy];
}
// src/data/item-defaults.ts
var PHYSICAL_ITEM_TYPES = [
	"weapon",
	"armor",
	"equipment",
	"consumable",
	"ammunition",
	"resource",
	"container"
];
var LEGALITY_STATES = [
	"free",
	"declared",
	"regulated",
	"reserved",
	"military",
	"sovereign",
	"prohibited",
	"unrecognized"
];
var EQUIP_STATES = [
	"stored",
	"carried",
	"readied",
	"equipped",
	"installed",
	"ground"
];
var OWNERSHIP_STATES = [
	"owned",
	"loaned",
	"issued",
	"held",
	"evidence"
];
var ACCESSIBILITY_STATES = [
	"ready",
	"accessible",
	"stored",
	"distant",
	"unavailable"
];
var CONTAINER_ACCESS_RULES = [
	"normal",
	"quick",
	"restricted",
	"sealed"
];
var ITEM_CONDITIONS = [
	"intact",
	"worn",
	"damaged",
	"broken",
	"destroyed"
];
var UPGRADE_STATES = [
	"current",
	"sourceMissing",
	"updateAvailable",
	"locallyModified",
	"conflict",
	"unknown"
];
var QUANTITY_UNITS = [
	"count",
	"kg",
	"g",
	"l",
	"ml",
	"m"
];
function isPhysicalItemType(type) {
	return PHYSICAL_ITEM_TYPES.includes(type);
}
function createWorldItemId(idFactory = createRelisId) {
	return `WLD-ITM-${idFactory()}`;
}
function initialReference(overrides = {}) {
	return {
		relisId: "",
		uuid: "",
		documentName: "",
		type: "",
		state: "unresolved",
		labelSnapshot: "",
		missingPolicy: "diagnose",
		...overrides
	};
}
function initialItemProvenance() {
	return {
		acquisitionKind: "unknown",
		acquiredFromRef: initialReference(),
		acquiredAt: null,
		lotId: "",
		localRevision: 0,
		manualOverrides: [],
		upgradeState: "unknown"
	};
}
function initialItemPermissions() {
	return { playerEditableDescription: false };
}
function initialPhysicalState() {
	return {
		quantity: 1,
		unit: "count",
		massEach: null,
		volumeEach: null,
		bulkEach: null,
		containerRef: initialReference(),
		locationKey: "",
		custodianRef: initialReference(),
		ownershipState: "owned",
		accessibility: "stored",
		maintenanceRefs: [],
		equipState: "stored",
		bodyId: "",
		hands: 0,
		hostRef: initialReference(),
		equipmentProfile: {},
		condition: "intact",
		wear: 0,
		charges: {
			current: null,
			maximum: null,
			unit: "charge"
		},
		expiresAt: {
			worldTime: null,
			calendarId: "",
			displayOverride: "",
			precision: "exact"
		},
		identified: true
	};
}
function record(value) {
	return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}
function text(value, fallback = "") {
	return typeof value === "string" ? value : fallback;
}
function finiteNumber(value, fallback, minimum, maximum) {
	if (value === null || value === void 0 || value === "") return fallback;
	const parsed = Number(value);
	if (!Number.isFinite(parsed)) return fallback;
	const lowerBounded = minimum === void 0 ? parsed : Math.max(minimum, parsed);
	return maximum === void 0 ? lowerBounded : Math.min(maximum, lowerBounded);
}
function integer(value, fallback, minimum = 0, maximum) {
	return Math.trunc(finiteNumber(value, fallback, minimum, maximum) ?? fallback);
}
function stringArray(value) {
	if (!Array.isArray(value)) return [];
	return Array.from(new Set(value.filter((entry) => typeof entry === "string")));
}
function referenceArray(value) {
	return Array.isArray(value) ? value.map((entry) => normalizeReference(entry)) : [];
}
function normalizeReference(value) {
	const source = record(value);
	return initialReference({
		...source,
		relisId: text(source.relisId),
		uuid: text(source.uuid),
		documentName: text(source.documentName),
		type: text(source.type),
		state: text(source.state, "unresolved") || "unresolved",
		labelSnapshot: text(source.labelSnapshot),
		missingPolicy: text(source.missingPolicy, "diagnose") || "diagnose"
	});
}
function normalizePhysicalState(value) {
	const source = record(value);
	const charges = record(source.charges);
	const expiresAt = record(source.expiresAt);
	const quantity = finiteNumber(source.quantity, 1, 0) ?? 1;
	const unit = QUANTITY_UNITS.includes(source.unit) ? source.unit : "count";
	return {
		...initialPhysicalState(),
		...source,
		quantity: unit === "count" ? Math.trunc(quantity) : quantity,
		unit,
		massEach: finiteNumber(source.massEach, null, 0),
		volumeEach: finiteNumber(source.volumeEach, null, 0),
		bulkEach: finiteNumber(source.bulkEach, null, 0),
		containerRef: normalizeReference(source.containerRef),
		locationKey: text(source.locationKey),
		custodianRef: normalizeReference(source.custodianRef),
		ownershipState: OWNERSHIP_STATES.includes(source.ownershipState) ? source.ownershipState : "owned",
		accessibility: ACCESSIBILITY_STATES.includes(source.accessibility) ? source.accessibility : "stored",
		maintenanceRefs: referenceArray(source.maintenanceRefs),
		equipState: EQUIP_STATES.includes(source.equipState) ? source.equipState : "stored",
		bodyId: text(source.bodyId),
		hands: integer(source.hands, 0, 0, 2),
		hostRef: normalizeReference(source.hostRef),
		equipmentProfile: record(source.equipmentProfile),
		condition: ITEM_CONDITIONS.includes(source.condition) ? source.condition : "intact",
		wear: integer(source.wear, 0, 0, 6),
		charges: {
			...charges,
			current: finiteNumber(charges.current, null, 0),
			maximum: finiteNumber(charges.maximum, null, 0),
			unit: text(charges.unit, "charge") || "charge"
		},
		expiresAt: {
			...expiresAt,
			worldTime: finiteNumber(expiresAt.worldTime, null),
			calendarId: text(expiresAt.calendarId),
			displayOverride: text(expiresAt.displayOverride),
			precision: text(expiresAt.precision, "exact") || "exact"
		},
		identified: source.identified !== false
	};
}
function normalizeContainerState(value) {
	const source = record(value);
	const capacity = record(source.capacity);
	const accessRule = text(source.accessRule, "normal");
	return {
		...source,
		capacity: {
			...capacity,
			mass: finiteNumber(capacity.mass, null, 0),
			volume: finiteNumber(capacity.volume, null, 0),
			bulk: finiteNumber(capacity.bulk, null, 0),
			units: finiteNumber(capacity.units, null, 0)
		},
		accessRule: CONTAINER_ACCESS_RULES.includes(accessRule) ? accessRule : "normal"
	};
}
function normalizeItemSystem(value, physical, idFactory = createRelisId) {
	const source = record(value);
	const meta = record(source.meta);
	const provenance = record(source.provenance);
	const referencePrice = record(source.referencePrice);
	const legality = text(source.legality);
	const normalized = {
		...source,
		meta: {
			...meta,
			schemaVersion: "7",
			rulesVersion: text(meta.rulesVersion, "1.0.0") || "1.0.0",
			contentVersion: text(meta.contentVersion, "1.4.4") || "1.4.4",
			relisId: text(meta.relisId) || createWorldItemId(idFactory),
			sourceRef: normalizeReference(meta.sourceRef),
			sourceVersion: text(meta.sourceVersion),
			revision: integer(meta.revision, 0),
			status: text(meta.status, "draft") || "draft",
			causeRefs: referenceArray(meta.causeRefs),
			tags: stringArray(meta.tags)
		},
		description: text(source.description),
		traits: normalizeTraitIds(source.traits),
		requirementRefs: referenceArray(source.requirementRefs),
		effectRefs: referenceArray(source.effectRefs),
		level: typeof source.level === "number" && Number.isInteger(source.level) && source.level >= 0 && source.level <= 30 ? source.level : null,
		quality: finiteNumber(source.quality, null, 0, 5),
		rarity: finiteNumber(source.rarity, null, 0, 6),
		legality: LEGALITY_STATES.includes(legality) ? legality : "",
		referencePrice: {
			...referencePrice,
			amount: finiteNumber(referencePrice.amount, null, 0),
			currencyRef: normalizeReference(referencePrice.currencyRef),
			unit: text(referencePrice.unit, "count") || "count",
			quantityBasis: finiteNumber(referencePrice.quantityBasis, 1, Number.EPSILON) ?? 1,
			sourceRefs: referenceArray(referencePrice.sourceRefs)
		},
		manufacturerRef: normalizeReference(source.manufacturerRef),
		permissions: {
			...initialItemPermissions(),
			...record(source.permissions),
			playerEditableDescription: record(source.permissions).playerEditableDescription === true
		},
		provenance: {
			...initialItemProvenance(),
			...provenance,
			acquisitionKind: text(provenance.acquisitionKind, "unknown") || "unknown",
			acquiredFromRef: normalizeReference(provenance.acquiredFromRef),
			acquiredAt: finiteNumber(provenance.acquiredAt, null, 0),
			lotId: text(provenance.lotId),
			localRevision: integer(provenance.localRevision, 0),
			manualOverrides: stringArray(provenance.manualOverrides),
			upgradeState: UPGRADE_STATES.includes(provenance.upgradeState) ? provenance.upgradeState : "unknown"
		}
	};
	if (physical) normalized.physical = normalizePhysicalState(source.physical);
	return normalized;
}
function normalizeItemSystemForType(value, type, idFactory = createRelisId) {
	const normalized = normalizeItemSystem(value, isPhysicalItemType(type), idFactory);
	if (type === "container") {
		const container = normalizeContainerState(value);
		normalized.capacity = container.capacity;
		normalized.accessRule = container.accessRule;
	}
	return normalized;
}
function physicalTotals(value) {
	const physical = normalizePhysicalState(value);
	const quantity = Number(physical.quantity);
	const total = (each) => each === null || !Number.isFinite(Number(each)) ? null : Number((quantity * Number(each)).toPrecision(12));
	return {
		mass: total(physicalUnitMass(physical)),
		volume: total(physical.volumeEach),
		bulk: total(physical.bulkEach)
	};
}
function buildOwnedItemSystem(value, sourceUuid, sourceName, sourceType, physical, idFactory = createRelisId) {
	const source = normalizeItemSystemForType(value, sourceType, idFactory);
	const sourceId = source.meta.relisId;
	return {
		...source,
		...physical ? { physical: {
			...source.physical,
			equipState: "stored",
			bodyId: "",
			hands: 0,
			containerRef: initialReference(),
			hostRef: initialReference(),
			locationKey: "actor-cargo"
		} } : {},
		meta: {
			...source.meta,
			relisId: createWorldItemId(idFactory),
			sourceRef: initialReference({
				relisId: sourceId,
				uuid: sourceUuid,
				documentName: "Item",
				type: sourceType,
				state: sourceUuid ? "resolved" : "unresolved",
				labelSnapshot: sourceName
			}),
			sourceVersion: source.meta.contentVersion,
			revision: 0
		},
		provenance: {
			...source.provenance,
			localRevision: 0,
			manualOverrides: [],
			upgradeState: "current"
		}
	};
}
// src/data/material-catalog.ts
/**
* Registres matériels canoniques employés par les fiches 10-E4-P.
*
* Les identifiants sont stables et indépendants des libellés français. Les
* anciens champs texte du schéma 5 restent lisibles pour la migration, mais
* aucune fiche 0.6.2 ne permet d'y saisir de nouvelles valeurs libres.
*/
var WEAPON_FAMILIES = {
	improvisedMelee: "Mêlée courante et improvisée",
	martialTechnoBlade: "Mêlée martiale et techno-lames",
	handgun: "Armes de poing",
	physicalLongGun: "Armes longues physiques",
	energyLongGun: "Armes longues énergétiques",
	bowCrossbowThrown: "Arcs, arbalètes et armes lancées",
	heavyLauncher: "Armes lourdes et lanceurs",
	naturalSpecial: "Armes naturelles et profils spéciaux"
};
var WEAPON_SUPPORTS = {
	personal: "Personnel",
	vehicle: "Véhicule",
	mecha: "Mecha",
	spatial: "Spatial",
	natural: "Naturel matériel"
};
var WEAPON_ACCESS = {
	common: "Courante",
	martial: "Martiale",
	specialized: "Spécialisée",
	heavy: "Lourde",
	natural: "Naturelle / innée",
	improvised: "Improvisée"
};
var WEAPON_HANDS = {
	one: "1 main",
	versatile: "1+ — une ou deux mains",
	two: "2 mains",
	natural: "0 — arme naturelle",
	mountedOrTwo: "Montée ou 2 mains"
};
var WEAPON_SKILLS = {
	melee: "Mêlée",
	shooting: "Tir",
	heavyWeapons: "Armes lourdes"
};
var WEAPON_ATTRIBUTES = {
	force: "Force",
	dexterity: "Dextérité",
	technology: "Technologie",
	magicMastery: "Maîtrise Magique"
};
var DEFENSE_TARGETS = {
	cap: "CAP",
	cae: "CAE",
	maneuver: "DD de manœuvre",
	profile: "Selon le mode ou le profil"
};
var ACCURACY_VALUES = [
	-4,
	-3,
	-2,
	-1,
	0,
	1,
	2,
	3,
	4
];
var DAMAGE_DICE = [
	"d4",
	"d6",
	"d8",
	"d10",
	"d12"
];
var DAMAGE_ATTRIBUTES = {
	none: "Aucun Attribut",
	force: "Force",
	halfForce: "Moitié de Force",
	dexterity: "Dextérité selon le profil",
	technology: "Technologie selon le profil",
	magicMastery: "Maîtrise Magique selon le profil"
};
var DAMAGE_TYPES = {
	blunt: "Contondant",
	slashing: "Tranchant",
	piercing: "Perforant",
	thermal: "Thermique",
	cryogenic: "Cryogénique",
	electric: "Électrique",
	photonic: "Photonique",
	plasma: "Plasma",
	sonic: "Sonique",
	chemical: "Chimique",
	psychic: "Psychique"
};
var DAMAGE_SOURCES = {
	ballistic: "Balistique",
	energy: "Énergétique",
	explosive: "Explosif",
	magical: "Magique",
	technomagical: "Techno-magique",
	prana: "Prana",
	emp: "EMP"
};
var FIRE_CADENCES = {
	single: "Coup par coup",
	sequential: "Semi-automatique",
	burst: "Rafale",
	automatic: "Automatique",
	continuous: "Continu",
	volley: "Salve"
};
var FIRE_MODES = {
	single: "Tir simple",
	volley: "Salve",
	burst: "Rafale",
	automatic: "Automatique",
	suppression: "Suppression",
	emptyMagazine: "Vider le chargeur"
};
var ACOUSTIC_SIGNATURES = {
	silent: "Silencieuse",
	discreet: "Discrète",
	loud: "Bruyante",
	detonating: "Détonante"
};
var SIGNATURE_TAGS = {
	flash: "Flash ou traînée visible",
	tracer: "Traceur",
	thermal: "Thermique",
	energy: "Énergétique",
	electromagnetic: "Électromagnétique",
	smoke: "Fumée",
	chemical: "Chimique"
};
var FEED_KINDS = {
	none: "Aucune alimentation",
	chamber: "Chargement unitaire / chambre seule",
	internal: "Magasin interne",
	detachable: "Chargeur détachable",
	energy: "Batterie ou cellule",
	hybrid: "Hybride physique et énergétique",
	pranaCrystal: "Cristal de Prana"
};
var PHYSICAL_FEED_KINDS = {
	chamber: FEED_KINDS.chamber,
	internal: FEED_KINDS.internal,
	detachable: FEED_KINDS.detachable
};
var TECHNO_BLADE_VARIANTS = {
	vibratoryMaterial: "Lame matérielle à champ vibratoire",
	retractableConductor: "Lame énergétique sur conducteur rétractable",
	pranaCrystal: "Lame de Prana à cristal"
};
var BATTERY_FORMATS = {
	micro: "Microcellule — 6 CE",
	light: "Cellule légère — 12 CE",
	standard: "Batterie standard — 24 CE",
	heavy: "Batterie lourde — 48 CE",
	industrial: "Bloc industriel — 96 CE",
	special: "Format spécial référencé"
};
var POWER_CLASSES = {
	micro: "Micro",
	light: "Légère",
	standard: "Standard",
	heavy: "Lourde",
	industrial: "Industrielle",
	special: "Spéciale référencée"
};
var TECHNOLOGIES = {
	mechanical: "Mécanique",
	ballistic: "Balistique",
	electric: "Électrique",
	electromagnetic: "Électromagnétique",
	laser: "Laser",
	plasma: "Plasma",
	plasmaCompact: "Plasma compact",
	chemicalAdvanced: "Chimique avancée",
	photovoltaic: "Photovoltaïque",
	hybrid: "Hybride",
	sonic: "Sonique",
	chemical: "Chimique",
	technomagical: "Techno-magique",
	pranaCrystal: "Cristal de Prana"
};
var TECHNICAL_SIZES = {
	micro: "Micro",
	compact: "Compact",
	personal: "Personnel",
	heavy: "Lourd",
	vehicle: "Véhicule",
	mecha: "Mecha",
	spatial: "Spatial"
};
var FEED_INTERFACES = {
	d3131: "Interface dédiée · Pistolet automatique compact",
	d3133: "Interface dédiée · Projecteur médical compact",
	d3166: "Interface dédiée · Fusil d’assaut",
	d3190: "Interface dédiée · Mitraillette",
	d3191: "Interface dédiée · Mitrailleuse",
	d3198: "Interface dédiée · Pistolet lourd",
	d3202: "Interface dédiée · Fusil de précision électromagnétique léger",
	boxMagazine: "Chargeur droit ou boîte",
	drum: "Chargeur tambour",
	tubularMagazine: "Magasin tubulaire",
	internalMagazine: "Magasin interne",
	cylinder: "Barillet",
	belt: "Bande",
	cassette: "Cassette",
	cell: "Cellule ou batterie",
	singleProjectile: "Projectile unitaire",
	reservoir: "Réservoir",
	rail: "Rail guidé",
	crystalSocket: "Logement de cristal de Prana"
};
var PRESSURE_CLASSES = {
	low: "Faible",
	lightStandard: "Standard légère",
	standard: "Standard",
	heavyStandard: "Standard lourde",
	highPressure: "Haute pression",
	highVelocity: "Haute vélocité",
	magnum: "Magnum",
	heavyMagnum: "Magnum lourde",
	magnumAutomatic: "Magnum automatique",
	rifleLight: "Fusil léger",
	rifleIntermediate: "Fusil intermédiaire",
	rifleSubsonic: "Fusil subsonique",
	riflePrecisionIntermediate: "Fusil de précision intermédiaire",
	rifleHeavy: "Fusil lourd",
	precisionHeavy: "Précision lourde",
	antiMateriel: "Anti-matériel",
	shellLight: "Cartouche légère",
	shellStandard: "Cartouche standard",
	shellHeavy: "Cartouche très lourde",
	specializedProjectile: "Projectile spécialisé",
	electromagnetic: "Électromagnétique",
	energyMicro: "Énergie micro",
	energyLight: "Énergie légère",
	energyStandard: "Énergie standard",
	energyHeavy: "Énergie lourde",
	prana: "Accord de Prana"
};
var CHAMBERINGS = {
	"FUEL-8": "Réservoir de combustible, 8 projections",
	"CAPSULE-D3": "Capsule personnelle",
	"BAL-22LR": ".22 LR",
	"BAL-635": "6,35 × 16 mm",
	"BAL-765": "7,65 × 17 mm",
	"BAL-9P": "9 × 19 mm",
	"BAL-57": "5,7 × 28 mm",
	"BAL-10A": "10 × 25 mm",
	"BAL-45": "11,43 × 23 mm",
	"BAL-357M": ".357 Magnum",
	"BAL-44M": ".44 Magnum",
	"BAL-50AE": "12,7 × 33 mm",
	"BAL-556": "5,56 × 45 mm",
	"BAL-762C": "7,62 × 39 mm",
	"BAL-300S": "7,62 × 35 mm subsonique",
	"BAL-65P": "6,5 × 48 mm précision",
	"BAL-762L": "7,62 × 51 mm",
	"BAL-86P": "8,6 × 70 mm",
	"BAL-127L": "12,7 × 99 mm",
	"CART-20": "Calibre 20, chambre 70 mm",
	"CART-12": "Calibre 12, chambre 70 mm",
	"CART-12M": "Calibre 12, chambre 76 mm",
	"CART-10M": "Calibre 10, chambre 89 mm",
	"DARD-9": "Dard médical 9 mm",
	"AIG-3": "Aiguille balistique 3 mm",
	"TRANQ-13": "Dard tranquillisant 13 mm",
	"HARP-20": "Harpon 20 mm",
	"EM-4": "Fléchette ferromagnétique 4 mm",
	"GAUSS-8": "Pénétrateur Gauss 8 mm",
	"GL-40B": "Grenade 40 × 46 mm",
	"ROQ-70": "Roquette 70 mm",
	"MIS-90": "Missile guidé 90 mm",
	"ARW-SHORT": "Flèche pour arc court",
	"ARW-LONG": "Flèche pour arc long",
	"ARW-COMPOSITE": "Flèche pour arc composite",
	"BOLT-LIGHT": "Carreau d’arbalète légère",
	"BOLT-HEAVY": "Carreau d’arbalète lourde",
	"BOLT-REPEATING": "Carreau d’arbalète à répétition"
};
var ARMOR_KINDS = {
	underlayer: "Sous-couche",
	light: "Armure légère",
	intermediate: "Armure intermédiaire",
	heavy: "Armure lourde",
	exo: "Exo-armure",
	underhelmet: "Sous-casque",
	helmet: "Casque ou coiffe mécanique",
	arms: "Protections de bras",
	legs: "Jambières",
	eva: "Combinaison EVA",
	barrier: "Champ ou barrière"
};
var COVERAGE_ZONES = {
	head: "Tête",
	face: "Visage",
	neck: "Cou",
	torso: "Torse",
	abdomen: "Abdomen",
	arms: "Bras",
	hands: "Mains",
	legs: "Jambes",
	feet: "Pieds",
	fullBody: "Corps complet"
};
var ENVIRONMENT_PROTECTIONS = {
	vacuum: "Vide",
	pressure: "Pression",
	thermal: "Températures extrêmes",
	radiation: "Rayonnements",
	chemical: "Agents chimiques",
	biological: "Agents biologiques",
	underwater: "Milieu subaquatique"
};
var BARRIER_KINDS = {
	personal: "Champ personnel",
	directional: "Champ directionnel",
	zone: "Champ de zone",
	structural: "Barrière structurelle"
};
var CURRENCIES = { credits: "Crédits" };
var AMMUNITION_FAMILIES = {
	ballistic: "Cartouche balistique",
	shotgun: "Cartouche de fusil",
	dart: "Dard ou aiguille",
	arrow: "Flèche ou carreau",
	projectile: "Projectile spécialisé",
	grenade: "Grenade ou roquette",
	battery: "Cellule ou batterie énergétique",
	technomagical: "Charge techno-magique",
	pranaCrystal: "Cristal de Prana",
	special: "Variante spéciale à appliquer à un profil compatible"
};
var AMMUNITION_VARIANTS = {
	standard: "Standard",
	subsonic: "Subsonique",
	tracer: "Traçante",
	penetrating: "Pénétrante",
	nonlethal: "Non létale",
	incendiary: "Incendiaire",
	cryogenic: "Cryogénique",
	electricEmp: "Électrique ou EMP",
	explosive: "Explosive",
	chemical: "Chimique ou toxique",
	technomagical: "Techno-magique",
	buckshot: "Chevrotine",
	slug: "Balle de cartouche",
	breaching: "Projectile de brèche"
};
var RECHARGE_METHODS = {
	none: "Non rechargeable",
	charger: "Chargeur compatible",
	generator: "Générateur compatible",
	station: "Station de recharge",
	external: "Alimentation externe",
	technomagical: "Procédure techno-magique référencée"
};
var DURATIONS = {
	instant: "Instantané",
	oneRound: "1 round",
	oneMinute: "1 minute",
	tenMinutes: "10 minutes",
	oneHour: "1 heure",
	eightHours: "8 heures",
	oneDay: "1 jour",
	persistent: "Persistant selon sa source"
};
var CONSUMABLE_DOSES = {
	unit: "Une unité",
	tablet: "Un comprimé",
	inhalation: "Une inhalation",
	injection: "Une injection",
	infusion: "Une perfusion",
	application: "Une application cutanée",
	sip: "Une gorgée"
};
var TREATMENT_FAMILIES = {
	analgesic: "Antalgique",
	antibiotic: "Antibiotique",
	antidote: "Antidote",
	stimulant: "Stimulant",
	sedative: "Sédatif",
	antiradiation: "Antiradiation",
	regeneration: "Régénération",
	detoxification: "Détoxification"
};
var ACTIVATION_METHODS = {
	immediate: "Immédiate",
	manual: "Manuelle",
	timer: "Minuteur",
	proximity: "Proximité",
	remote: "À distance",
	impact: "Impact",
	pressure: "Pression",
	command: "Commande autorisée"
};
var AREA_SHAPES = {
	none: "Aucune zone",
	explosion1: "Explosion 1",
	explosion2: "Explosion 2",
	explosion3: "Explosion 3",
	cone4: "Cône 4",
	cone8: "Cône 8",
	line3: "Ligne 3",
	cloud2: "Nuage rayon 2",
	cloud3: "Nuage rayon 3"
};
var SAFETY_STATES = {
	usable: "Utilisable",
	uncertain: "Incertain",
	contaminated: "Contaminé",
	expired: "Périmé"
};
function labelsWithBlank(values, blank = "Non renseigné") {
	return {
		"": blank,
		...values
	};
}
function allowedFeedKinds(family, technoBladeVariant = "") {
	if (family === "energyLongGun") return ["energy"];
	if (family === "martialTechnoBlade" && technoBladeVariant) return [requiredTechnoBladeFeed(technoBladeVariant) ?? "none"];
	if (family === "martialTechnoBlade") return [
		"none",
		"energy",
		"pranaCrystal"
	];
	if (family === "handgun") return [
		"none",
		"chamber",
		"internal",
		"detachable",
		"energy",
		"hybrid"
	];
	if ([
		"improvisedMelee",
		"bowCrossbowThrown",
		"naturalSpecial"
	].includes(family)) return [
		"none",
		"chamber",
		"internal",
		"energy",
		"pranaCrystal"
	];
	return [
		"none",
		"chamber",
		"internal",
		"detachable",
		"energy",
		"hybrid"
	];
}
/** Le côté physique d'une alimentation hybride reste explicite. */
function physicalFeedKind(feedKind, hybridPhysicalFeedKind = "") {
	return feedKind === "hybrid" ? hybridPhysicalFeedKind : feedKind;
}
function allowedAmmunitionFamilies(family, technoBladeVariant = "") {
	if (family === "energyLongGun") return ["battery", "technomagical"];
	if (family === "martialTechnoBlade" && technoBladeVariant === "pranaCrystal") return ["pranaCrystal"];
	if (family === "martialTechnoBlade" && ["vibratoryMaterial", "retractableConductor"].includes(technoBladeVariant)) return ["battery"];
	if (family === "martialTechnoBlade") return ["battery", "pranaCrystal"];
	if (family === "physicalLongGun") return [
		"ballistic",
		"shotgun",
		"dart",
		"projectile",
		"grenade"
	];
	if (family === "bowCrossbowThrown") return ["arrow", "projectile"];
	if (family === "heavyLauncher") return [
		"ballistic",
		"grenade",
		"projectile",
		"battery"
	];
	return Object.keys(AMMUNITION_FAMILIES);
}
function requiredTechnoBladeFeed(variant) {
	if (["vibratoryMaterial", "retractableConductor"].includes(variant)) return "energy";
	if (variant === "pranaCrystal") return "pranaCrystal";
	return null;
}
// src/data/item-models.ts
var fields$1 = foundry.data.fields;
function optionalStringField$1(initial = "") {
	return new fields$1.StringField({
		required: true,
		blank: true,
		initial
	});
}
function optionalNumberField(minimum = 0, maximum) {
	return new fields$1.NumberField({
		required: false,
		nullable: true,
		min: minimum,
		max: maximum,
		initial: null
	});
}
function stringChoiceField(choices, initial = "", blank = initial === "") {
	return new fields$1.StringField({
		required: true,
		blank,
		choices,
		initial
	});
}
function stringArrayField() {
	return new fields$1.ArrayField(new fields$1.StringField(), {
		required: true,
		initial: () => []
	});
}
var keys = (value) => Object.keys(value);
function durabilityField() {
	return new fields$1.SchemaField({
		solidity: optionalNumberField(),
		structureCurrent: optionalNumberField(),
		structureMaximum: optionalNumberField(),
		breakingThreshold: optionalNumberField(),
		reliability: optionalNumberField(0, 5),
		serviceLife: optionalStringField$1(),
		maintenanceInterval: optionalStringField$1(),
		signature: optionalStringField$1(),
		heatCurrent: optionalNumberField(),
		heatMaximum: optionalNumberField()
	});
}
function referenceField$1() {
	return new fields$1.SchemaField({
		relisId: optionalStringField$1(),
		uuid: optionalStringField$1(),
		documentName: optionalStringField$1(),
		type: optionalStringField$1(),
		state: new fields$1.StringField({
			required: true,
			blank: false,
			initial: "unresolved"
		}),
		labelSnapshot: optionalStringField$1(),
		missingPolicy: new fields$1.StringField({
			required: true,
			blank: false,
			initial: "diagnose"
		})
	});
}
function referenceArrayField$1() {
	return new fields$1.ArrayField(referenceField$1(), {
		required: true,
		initial: () => []
	});
}
function fictionStampField$1() {
	return new fields$1.SchemaField({
		worldTime: optionalNumberField(),
		calendarId: optionalStringField$1(),
		displayOverride: optionalStringField$1(),
		precision: new fields$1.StringField({
			required: true,
			blank: false,
			choices: [
				"exact",
				"approximate",
				"range",
				"unknown"
			],
			initial: "exact"
		})
	});
}
function itemMetaField() {
	return new fields$1.SchemaField({
		schemaVersion: new fields$1.StringField({
			required: true,
			blank: false,
			initial: "7"
		}),
		rulesVersion: new fields$1.StringField({
			required: true,
			blank: false,
			initial: RULES_VERSION
		}),
		contentVersion: new fields$1.StringField({
			required: true,
			blank: false,
			initial: CONTENT_VERSION
		}),
		relisId: optionalStringField$1(),
		sourceRef: referenceField$1(),
		sourceVersion: optionalStringField$1(),
		revision: new fields$1.NumberField({
			required: true,
			integer: true,
			min: 0,
			initial: 0
		}),
		status: new fields$1.StringField({
			required: true,
			blank: false,
			initial: "draft"
		}),
		causeRefs: referenceArrayField$1(),
		tags: new fields$1.ArrayField(new fields$1.StringField(), {
			required: true,
			initial: () => []
		})
	});
}
function provenanceField() {
	return new fields$1.SchemaField({
		acquisitionKind: new fields$1.StringField({
			required: true,
			blank: false,
			initial: "unknown"
		}),
		acquiredFromRef: referenceField$1(),
		acquiredAt: optionalNumberField(),
		lotId: optionalStringField$1(),
		localRevision: new fields$1.NumberField({
			required: true,
			integer: true,
			min: 0,
			initial: 0
		}),
		manualOverrides: new fields$1.ArrayField(new fields$1.StringField(), {
			required: true,
			initial: () => []
		}),
		upgradeState: new fields$1.StringField({
			required: true,
			blank: false,
			choices: UPGRADE_STATES,
			initial: "unknown"
		})
	});
}
function physicalField() {
	return new fields$1.SchemaField({
		quantity: new fields$1.NumberField({
			required: true,
			min: 0,
			initial: 1
		}),
		unit: new fields$1.StringField({
			required: true,
			blank: false,
			choices: QUANTITY_UNITS,
			initial: "count"
		}),
		massEach: optionalNumberField(),
		volumeEach: optionalNumberField(),
		bulkEach: optionalNumberField(),
		containerRef: referenceField$1(),
		locationKey: optionalStringField$1(),
		custodianRef: referenceField$1(),
		ownershipState: new fields$1.StringField({
			required: true,
			blank: false,
			choices: OWNERSHIP_STATES,
			initial: "owned"
		}),
		accessibility: new fields$1.StringField({
			required: true,
			blank: false,
			choices: ACCESSIBILITY_STATES,
			initial: "stored"
		}),
		maintenanceRefs: referenceArrayField$1(),
		equipState: new fields$1.StringField({
			required: true,
			blank: false,
			choices: EQUIP_STATES,
			initial: "stored"
		}),
		bodyId: optionalStringField$1(),
		hands: new fields$1.NumberField({
			required: true,
			integer: true,
			min: 0,
			max: 2,
			initial: 0
		}),
		hostRef: referenceField$1(),
		equipmentProfile: new fields$1.SchemaField({
			slotCosts: new fields$1.SchemaField(Object.fromEntries(Object.keys(BODY_SLOTS).map((key) => [key, new fields$1.NumberField({
				required: true,
				integer: true,
				min: 1,
				initial: 1
			})]))),
			wearForm: optionalStringField$1(),
			functionalCategory: optionalStringField$1(),
			piercingLocation: optionalStringField$1(),
			ornamental: new fields$1.BooleanField({
				required: true,
				initial: false
			}),
			shieldHands: new fields$1.NumberField({
				nullable: true,
				initial: null,
				integer: true,
				min: 0,
				max: 2
			}),
			family: new fields$1.StringField({
				required: true,
				blank: true,
				initial: "",
				choices: [
					"",
					"manipulable",
					"wearable",
					"resource"
				]
			}),
			slot: optionalStringField$1(),
			slotsConfigured: new fields$1.BooleanField({
				required: true,
				initial: false
			}),
			bodySlots: new fields$1.ArrayField(new fields$1.StringField(), {
				required: true,
				initial: () => []
			}),
			requiredSlots: new fields$1.SchemaField(Object.fromEntries(Object.keys(TECHNICAL_SLOTS).map((key) => [key, new fields$1.NumberField({
				required: true,
				integer: true,
				min: 0,
				initial: 0
			})]))),
			providedSlots: new fields$1.SchemaField(Object.fromEntries(Object.keys(TECHNICAL_SLOTS).map((key) => [key, new fields$1.NumberField({
				required: true,
				integer: true,
				min: 0,
				initial: 0
			})]))),
			duration: optionalStringField$1(),
			sizes: new fields$1.ArrayField(new fields$1.StringField(), {
				required: true,
				initial: () => []
			}),
			natures: new fields$1.ArrayField(new fields$1.StringField(), {
				required: true,
				initial: () => []
			}),
			hostTypes: new fields$1.ArrayField(new fields$1.StringField(), {
				required: true,
				initial: () => []
			}),
			technology: optionalStringField$1(),
			technicalSize: optionalStringField$1(),
			technologyId: stringChoiceField(["", ...keys(TECHNOLOGIES)], ""),
			technicalSizeId: stringChoiceField(["", ...keys(TECHNICAL_SIZES)], ""),
			installationKind: stringChoiceField([
				"",
				"accessory",
				"modification",
				"improvement"
			], ""),
			effectSummary: optionalStringField$1(),
			interfaceIds: stringArrayField(),
			compatibleFamilies: stringArrayField(),
			compatibleSizes: stringArrayField(),
			compatibleTechnologies: stringArrayField(),
			compatibleInterfaces: stringArrayField(),
			installable: new fields$1.BooleanField({
				required: true,
				initial: false
			}),
			ordinaryLiquid: new fields$1.BooleanField({
				required: true,
				initial: false
			})
		}),
		condition: new fields$1.StringField({
			required: true,
			blank: false,
			choices: ITEM_CONDITIONS,
			initial: "intact"
		}),
		durability: durabilityField(),
		wear: new fields$1.NumberField({
			required: true,
			integer: true,
			min: 0,
			max: 6,
			initial: 0
		}),
		charges: new fields$1.SchemaField({
			current: optionalNumberField(),
			maximum: optionalNumberField(),
			unit: new fields$1.StringField({
				required: true,
				blank: false,
				initial: "charge"
			})
		}),
		expiresAt: fictionStampField$1(),
		identified: new fields$1.BooleanField({
			required: true,
			initial: true
		})
	});
}
function loadSegmentField() {
	return new fields$1.SchemaField({
		ammunitionRef: referenceField$1(),
		quantity: new fields$1.NumberField({
			required: true,
			integer: true,
			min: 1,
			initial: 1
		}),
		massEach: optionalNumberField(),
		lotId: optionalStringField$1(),
		variantId: optionalStringField$1(),
		profile: new fields$1.SchemaField({
			family: optionalStringField$1(),
			chamberId: optionalStringField$1(),
			pressureClass: optionalStringField$1(),
			feedInterfaces: stringArrayField(),
			impactModifier: optionalStringField$1(),
			damageTypes: stringArrayField(),
			damageSources: stringArrayField(),
			penetrationModifier: optionalNumberField(),
			rangeModifier: optionalStringField$1(),
			signatureModifiers: stringArrayField(),
			effectSummary: optionalStringField$1(),
			specialTraits: stringArrayField(),
			recoverable: new fields$1.BooleanField({
				required: true,
				initial: false
			})
		})
	});
}
function energyProfileField() {
	return new fields$1.SchemaField({
		kind: stringChoiceField([
			"",
			"battery",
			"internal",
			"generator",
			"singleUse",
			"pranaCrystal"
		], ""),
		format: optionalStringField$1(),
		powerClass: optionalStringField$1(),
		technology: optionalStringField$1(),
		formatId: stringChoiceField(["", ...keys(BATTERY_FORMATS)], ""),
		powerClassId: stringChoiceField(["", ...keys(POWER_CLASSES)], ""),
		technologyId: stringChoiceField(["", ...keys(TECHNOLOGIES)], ""),
		interfaceId: stringChoiceField(["", ...keys(FEED_INTERFACES)], ""),
		current: optionalNumberField(),
		maximum: optionalNumberField(),
		output: optionalNumberField(),
		outputClass: optionalStringField$1(),
		cycle: stringChoiceField([
			"",
			"rechargeable",
			"consumable",
			"hybrid"
		], ""),
		rechargeMethod: optionalStringField$1(),
		rechargeDuration: optionalStringField$1(),
		signature: optionalStringField$1(),
		rechargeMethodId: stringChoiceField(["", ...keys(RECHARGE_METHODS)], ""),
		rechargeDurationId: stringChoiceField(["", ...keys(DURATIONS)], ""),
		signatureId: stringChoiceField(["", ...keys(ACOUSTIC_SIGNATURES)], ""),
		heatCurrent: optionalNumberField(),
		heatMaximum: optionalNumberField(),
		rechargeable: new fields$1.BooleanField({
			required: true,
			initial: false
		})
	});
}
function modeConsumptionField() {
	return new fields$1.SchemaField(Object.fromEntries(keys(FIRE_MODES).map((key) => [key, optionalNumberField(1)])));
}
function weaponProfileField() {
	return new fields$1.SchemaField({
		familyId: stringChoiceField(["", ...keys(WEAPON_FAMILIES)], ""),
		family: optionalStringField$1(),
		technoBladeVariant: stringChoiceField(["", ...keys(TECHNO_BLADE_VARIANTS)], ""),
		support: stringChoiceField(["", ...keys(WEAPON_SUPPORTS)], ""),
		access: stringChoiceField(["", ...keys(WEAPON_ACCESS)], ""),
		attackMode: stringChoiceField([
			"",
			"melee",
			"ranged",
			"thrown",
			"mounted",
			"natural"
		], ""),
		defenseTarget: stringChoiceField(["", ...keys(DEFENSE_TARGETS)], ""),
		handsMode: stringChoiceField(["", ...keys(WEAPON_HANDS)], ""),
		handsRequired: optionalNumberField(0, 2),
		handsFlexible: new fields$1.BooleanField({
			required: true,
			initial: false
		}),
		skillId: stringChoiceField(["", ...keys(WEAPON_SKILLS)], ""),
		attributeId: stringChoiceField(["", ...keys(WEAPON_ATTRIBUTES)], ""),
		skillKey: optionalStringField$1(),
		attributeKey: optionalStringField$1(),
		accuracy: optionalNumberField(-20, 20),
		damageDice: optionalNumberField(1, 5),
		damageDie: stringChoiceField(["", ...DAMAGE_DICE], ""),
		damageBonus: optionalNumberField(-20, 20),
		damageAttribute: stringChoiceField(["", ...keys(DAMAGE_ATTRIBUTES)], ""),
		damageFormula: optionalStringField$1(),
		damageTypes: stringArrayField(),
		penetration: optionalNumberField(),
		critical: optionalStringField$1(),
		prerequisiteSummary: optionalStringField$1(),
		damageSources: stringArrayField(),
		rangeKind: stringChoiceField([
			"",
			"contact",
			"thrown",
			"increments",
			"zone",
			"special"
		], ""),
		range: optionalStringField$1(),
		rangeOptimal: optionalNumberField(),
		rangeMaximum: optionalNumberField(),
		reach: optionalNumberField(),
		cadence: optionalStringField$1(),
		cadenceId: stringChoiceField(["", ...keys(FIRE_CADENCES)], ""),
		acousticSignature: stringChoiceField(["", ...keys(ACOUSTIC_SIGNATURES)], ""),
		modeIds: stringArrayField(),
		signatureIds: stringArrayField(),
		ammunitionFamilyIds: stringArrayField(),
		recoil: optionalNumberField(),
		feedKind: stringChoiceField(["", ...keys(FEED_KINDS)], ""),
		hybridPhysicalFeedKind: stringChoiceField(["", ...keys(PHYSICAL_FEED_KINDS)], ""),
		chamberingId: stringChoiceField(["", ...keys(CHAMBERINGS)], ""),
		pressureClassId: stringChoiceField(["", ...keys(PRESSURE_CLASSES)], ""),
		feedInterfaceId: stringChoiceField(["", ...keys(FEED_INTERFACES)], ""),
		chamberId: optionalStringField$1(),
		pressureClass: optionalStringField$1(),
		feedInterface: optionalStringField$1(),
		internalCapacity: optionalNumberField(1),
		batterySlotCount: optionalNumberField(1, 4),
		activationCostCe: optionalNumberField(1),
		ammunitionConsumption: modeConsumptionField(),
		energyConsumption: modeConsumptionField(),
		capacity: optionalNumberField(),
		consumption: optionalNumberField(),
		reloadActions: optionalNumberField(),
		reloadProcedure: optionalStringField$1(),
		chamberSeparate: new fields$1.BooleanField({
			required: true,
			initial: false
		}),
		modes: stringArrayField(),
		signatures: stringArrayField(),
		loadSequence: new fields$1.ArrayField(loadSegmentField(), {
			required: true,
			initial: () => []
		}),
		chamberLoad: new fields$1.ArrayField(loadSegmentField(), {
			required: true,
			initial: () => []
		})
	});
}
function supplyProfileField() {
	return new fields$1.SchemaField({
		feedKind: stringChoiceField([
			"",
			"none",
			"internal",
			"detachable",
			"hybrid"
		], ""),
		chamberId: optionalStringField$1(),
		pressureClass: optionalStringField$1(),
		feedInterface: optionalStringField$1(),
		capacity: optionalNumberField(),
		consumption: optionalNumberField(),
		reloadActions: optionalNumberField(),
		reloadProcedure: optionalStringField$1(),
		chamberSeparate: new fields$1.BooleanField({
			required: true,
			initial: false
		}),
		loadSequence: new fields$1.ArrayField(loadSegmentField(), {
			required: true,
			initial: () => []
		}),
		chamberLoad: new fields$1.ArrayField(loadSegmentField(), {
			required: true,
			initial: () => []
		})
	});
}
function protectionProfileField() {
	return new fields$1.SchemaField({
		kind: stringChoiceField([
			"",
			...keys(ARMOR_KINDS),
			"shield"
		], ""),
		access: stringChoiceField([
			"",
			"common",
			"martial",
			"specialized",
			"heavy"
		], ""),
		dexterityCap: optionalNumberField(),
		capBonus: optionalNumberField(0, 20),
		caeBonus: optionalNumberField(0, 20),
		solidityPhysical: optionalNumberField(),
		solidityEnergy: optionalNumberField(),
		coverage: stringArrayField(),
		layers: stringArrayField(),
		compatibilities: stringArrayField(),
		environmentCoverage: stringArrayField(),
		environmentProtections: stringArrayField(),
		strengthRequirement: optionalNumberField(),
		speedModifier: optionalNumberField(-20, 20),
		stealthModifier: optionalNumberField(-20, 20),
		sealing: stringChoiceField([
			"",
			"none",
			"partial",
			"sealed"
		], ""),
		equipTime: optionalStringField$1(),
		equipTimeId: stringChoiceField(["", ...keys(DURATIONS)], ""),
		barrierCurrent: optionalNumberField(),
		barrierMaximum: optionalNumberField(),
		barrierKind: optionalStringField$1(),
		barrierCompatibilities: stringArrayField(),
		absorptionFormula: optionalStringField$1(),
		activationCost: optionalNumberField(),
		upkeep: optionalStringField$1(),
		rechargeRatePerCe: optionalNumberField(),
		rechargeDuration: optionalStringField$1(),
		interception: optionalStringField$1(),
		collapseEffect: optionalStringField$1(),
		returnProcedure: optionalStringField$1(),
		constraintSummary: optionalStringField$1()
	});
}
function ammunitionProfileField() {
	return new fields$1.SchemaField({
		familyId: stringChoiceField(["", ...keys(AMMUNITION_FAMILIES)], ""),
		variantId: stringChoiceField(["", ...keys(AMMUNITION_VARIANTS)], ""),
		family: optionalStringField$1(),
		chamberingId: stringChoiceField(["", ...keys(CHAMBERINGS)], ""),
		pressureClassId: stringChoiceField(["", ...keys(PRESSURE_CLASSES)], ""),
		feedInterfaceIds: stringArrayField(),
		chamberId: optionalStringField$1(),
		pressureClass: optionalStringField$1(),
		feedInterfaces: stringArrayField(),
		impactModifier: optionalStringField$1(),
		damageTypes: stringArrayField(),
		damageSources: stringArrayField(),
		penetrationModifier: optionalNumberField(),
		rangeModifier: optionalStringField$1(),
		signatureModifiers: stringArrayField(),
		effectSummary: optionalStringField$1(),
		specialTraits: stringArrayField(),
		recoverable: new fields$1.BooleanField({
			required: true,
			initial: false
		}),
		loadOrder: new fields$1.NumberField({
			required: true,
			integer: true,
			min: 0,
			initial: 0
		})
	});
}
function consumableProfileField() {
	return new fields$1.SchemaField({
		kind: stringChoiceField([
			"",
			"medical",
			"drug",
			"toxin",
			"potion",
			"matrix",
			"grenade",
			"mine",
			"charge",
			"utility"
		], ""),
		dose: optionalStringField$1(),
		treatmentFamily: optionalStringField$1(),
		doseId: stringChoiceField(["", ...keys(CONSUMABLE_DOSES)], ""),
		treatmentFamilyId: stringChoiceField(["", ...keys(TREATMENT_FAMILIES)], ""),
		route: stringChoiceField([
			"",
			"oral",
			"inhaled",
			"cutaneous",
			"injected",
			"infused",
			"contact",
			"other"
		], ""),
		duration: optionalStringField$1(),
		durationId: stringChoiceField(["", ...keys(DURATIONS)], ""),
		toxicity: optionalNumberField(0, 5),
		dependency: optionalNumberField(0, 4),
		usesPerUnit: optionalNumberField(1),
		actionCost: optionalNumberField(),
		activation: optionalStringField$1(),
		rangeOrPlacement: optionalStringField$1(),
		area: optionalStringField$1(),
		activationId: stringChoiceField(["", ...keys(ACTIVATION_METHODS)], ""),
		areaId: stringChoiceField(["", ...keys(AREA_SHAPES)], ""),
		rangeOptimal: optionalNumberField(),
		rangeMaximum: optionalNumberField(),
		damageDice: optionalNumberField(1, 5),
		damageDie: stringChoiceField(["", ...DAMAGE_DICE], ""),
		damageFormula: optionalStringField$1(),
		damageTypes: stringArrayField(),
		trigger: optionalStringField$1(),
		guidance: optionalStringField$1(),
		energySource: stringChoiceField([
			"",
			"mana",
			"prana",
			"flux",
			"technomagic",
			"other"
		], ""),
		encodedFormula: optionalStringField$1(),
		formulaRank: optionalNumberField(),
		autonomous: new fields$1.BooleanField({
			required: true,
			initial: false
		}),
		bufferKind: optionalStringField$1(),
		bufferCurrent: optionalNumberField(),
		bufferMaximum: optionalNumberField(),
		residue: optionalStringField$1(),
		effectSummary: optionalStringField$1(),
		limitation: optionalStringField$1(),
		safetyState: stringChoiceField(["", ...keys(SAFETY_STATES)], ""),
		sterility: optionalStringField$1(),
		storageConditions: optionalStringField$1(),
		openedAt: optionalStringField$1()
	});
}
function currencyProfileField() {
	return new fields$1.SchemaField({
		physicalCash: new fields$1.BooleanField({
			required: true,
			initial: false
		}),
		currencyId: optionalStringField$1(),
		currencyLabel: optionalStringField$1(),
		denomination: new fields$1.NumberField({
			required: true,
			min: Number.EPSILON,
			initial: 1
		})
	});
}
function attunementField() {
	return new fields$1.SchemaField({
		state: stringChoiceField([
			"not-applicable",
			"unattuned",
			"attuned"
		], "not-applicable"),
		questionnaireVersion: optionalStringField$1(),
		answers: new fields$1.ObjectField({
			required: true,
			initial: () => ({})
		}),
		scores: new fields$1.ObjectField({
			required: true,
			initial: () => ({})
		}),
		colorId: optionalStringField$1(),
		axisIds: stringArrayField(),
		subjectUuid: optionalStringField$1(),
		subjectName: optionalStringField$1(),
		completedAt: optionalStringField$1(),
		history: new fields$1.ArrayField(new fields$1.ObjectField({
			required: true,
			initial: () => ({})
		}), {
			required: true,
			initial: () => []
		})
	});
}
var RelisItemData = class extends foundry.abstract.TypeDataModel {
	static isPhysical = false;
	static defineSchema() {
		return {
			meta: itemMetaField(),
			description: new fields$1.HTMLField({
				required: true,
				blank: true,
				initial: ""
			}),
			catalog: new fields$1.ObjectField({
				required: true,
				initial: () => ({})
			}),
			traits: new fields$1.ArrayField(new fields$1.StringField(), {
				required: true,
				initial: () => []
			}),
			requirementRefs: referenceArrayField$1(),
			effectRefs: referenceArrayField$1(),
			level: optionalNumberField(0, 30),
			quality: optionalNumberField(0, 5),
			rarity: optionalNumberField(0, 6),
			legality: new fields$1.StringField({
				required: true,
				blank: true,
				choices: ["", ...LEGALITY_STATES],
				initial: ""
			}),
			referencePrice: new fields$1.SchemaField({
				amount: optionalNumberField(),
				currencyRef: referenceField$1(),
				unit: new fields$1.StringField({
					required: true,
					blank: false,
					initial: "count"
				}),
				quantityBasis: new fields$1.NumberField({
					required: true,
					min: Number.EPSILON,
					initial: 1
				}),
				sourceRefs: referenceArrayField$1()
			}),
			manufacturerRef: referenceField$1(),
			permissions: new fields$1.SchemaField({ playerEditableDescription: new fields$1.BooleanField({
				required: true,
				initial: false
			}) }),
			provenance: provenanceField()
		};
	}
	prepareDerivedData() {
		super.prepareDerivedData();
		const physical = this.constructor.isPhysical;
		this.derived = { physical: physical ? physicalTotals(this.physical) : null };
	}
};
var PhysicalItemData = class extends RelisItemData {
	static isPhysical = true;
	static defineSchema() {
		return {
			...super.defineSchema(),
			physical: physicalField()
		};
	}
};
var ActionData = class extends RelisItemData {
	static defineSchema() {
		return {
			...super.defineSchema(),
			test: new fields$1.SchemaField({
				configured: new fields$1.BooleanField({
					required: true,
					initial: false
				}),
				attributeKey: optionalStringField$1(),
				skillKey: optionalStringField$1(),
				difficulty: optionalNumberField(),
				resourceKey: optionalStringField$1(),
				cost: new fields$1.NumberField({
					required: true,
					integer: true,
					min: 0,
					initial: 0
				})
			}),
			effect: new fields$1.SchemaField({
				conditionKey: optionalStringField$1(),
				intensity: new fields$1.NumberField({
					required: true,
					integer: true,
					min: 0,
					initial: 1
				}),
				durationRounds: new fields$1.NumberField({
					required: true,
					integer: true,
					min: 0,
					initial: 1
				})
			})
		};
	}
};
var WeaponData = class extends PhysicalItemData {
	static defineSchema() {
		return {
			...super.defineSchema(),
			weaponProfile: weaponProfileField(),
			protectionProfile: protectionProfileField(),
			energyProfile: energyProfileField()
		};
	}
};
var ArmorData = class extends PhysicalItemData {
	static defineSchema() {
		return {
			...super.defineSchema(),
			protectionProfile: protectionProfileField(),
			energyProfile: energyProfileField(),
			supplyProfile: supplyProfileField()
		};
	}
};
var EquipmentData = class extends PhysicalItemData {
	static defineSchema() {
		return {
			...super.defineSchema(),
			protectionProfile: protectionProfileField(),
			energyProfile: energyProfileField(),
			supplyProfile: supplyProfileField()
		};
	}
};
var ConsumableData = class extends PhysicalItemData {
	static defineSchema() {
		return {
			...super.defineSchema(),
			consumableProfile: consumableProfileField(),
			energyProfile: energyProfileField()
		};
	}
};
var AmmunitionData = class extends PhysicalItemData {
	static defineSchema() {
		return {
			...super.defineSchema(),
			ammunitionProfile: ammunitionProfileField()
		};
	}
};
var ResourceData = class extends PhysicalItemData {
	prepareDerivedData() {
		const { physical, currencyProfile } = this;
		if (currencyProfile?.physicalCash && currencyProfile.currencyId === "credit" && physical) physical.massEach ??= 0;
		super.prepareDerivedData();
	}
	static defineSchema() {
		return {
			...super.defineSchema(),
			energyProfile: energyProfileField(),
			currencyProfile: currencyProfileField(),
			attunement: attunementField()
		};
	}
};
var ContainerData = class extends PhysicalItemData {
	static defineSchema() {
		return {
			...super.defineSchema(),
			capacity: new fields$1.SchemaField({
				mass: optionalNumberField(),
				volume: optionalNumberField(),
				bulk: optionalNumberField(),
				units: optionalNumberField()
			}),
			accessRule: new fields$1.StringField({
				required: true,
				blank: false,
				choices: CONTAINER_ACCESS_RULES,
				initial: "normal"
			}),
			containerKind: stringChoiceField(["general", "magazine"], "general"),
			magazineProfile: new fields$1.SchemaField({
				chamberId: optionalStringField$1(),
				pressureClass: optionalStringField$1(),
				interfaceId: optionalStringField$1(),
				capacity: optionalNumberField(1)
			})
		};
	}
};
// src/data/models.ts
var fields = foundry.data.fields;
function metaField() {
	return new fields.SchemaField({
		schemaVersion: new fields.StringField({
			required: true,
			blank: false,
			initial: "7"
		}),
		rulesVersion: new fields.StringField({
			required: true,
			blank: false,
			initial: RULES_VERSION
		}),
		contentVersion: new fields.StringField({
			required: true,
			blank: false,
			initial: CONTENT_VERSION
		}),
		relisId: new fields.StringField({
			required: true,
			blank: true,
			initial: ""
		}),
		revision: new fields.NumberField({
			required: true,
			integer: true,
			min: 0,
			initial: 0
		}),
		status: new fields.StringField({
			required: true,
			blank: false,
			initial: "draft"
		})
	});
}
function attributeField() {
	return new fields.SchemaField({
		base: new fields.NumberField({
			required: true,
			integer: true,
			min: -5,
			max: 8,
			initial: 0
		}),
		partial: new fields.BooleanField({
			required: true,
			initial: false
		}),
		modifiers: new fields.ArrayField(modifierField(), {
			required: true,
			initial: () => []
		})
	});
}
function skillField(defaultAttribute) {
	return new fields.SchemaField({
		rank: new fields.StringField({
			required: true,
			blank: false,
			initial: "untrained"
		}),
		defaultAttribute: new fields.StringField({
			required: true,
			blank: false,
			initial: defaultAttribute
		}),
		favorite: new fields.BooleanField({
			required: true,
			initial: false
		}),
		modifiers: new fields.ArrayField(modifierField(), {
			required: true,
			initial: () => []
		})
	});
}
function optionalStringField(initial = "") {
	return new fields.StringField({
		required: true,
		blank: true,
		initial
	});
}
function modifierField() {
	return new fields.SchemaField({
		id: optionalStringField(),
		sourceRef: optionalStringField(),
		value: new fields.NumberField({
			required: true,
			initial: 0
		}),
		mode: new fields.StringField({
			required: true,
			blank: false,
			initial: "add"
		}),
		priority: new fields.NumberField({
			required: true,
			integer: true,
			initial: 0
		}),
		conditionKey: optionalStringField(),
		enabled: new fields.BooleanField({
			required: true,
			initial: true
		}),
		labelKey: optionalStringField()
	});
}
function stableTextEntryField() {
	return new fields.SchemaField({
		id: optionalStringField(),
		sort: new fields.NumberField({
			required: true,
			integer: true,
			initial: 0
		}),
		status: new fields.StringField({
			required: true,
			blank: false,
			initial: "active"
		}),
		value: optionalStringField(),
		visibility: new fields.StringField({
			required: true,
			blank: false,
			initial: "owner"
		})
	});
}
function referenceField() {
	return new fields.SchemaField({
		relisId: optionalStringField(),
		uuid: optionalStringField(),
		documentName: optionalStringField(),
		type: optionalStringField(),
		state: new fields.StringField({
			required: true,
			blank: false,
			initial: "unresolved"
		}),
		labelSnapshot: optionalStringField(),
		missingPolicy: new fields.StringField({
			required: true,
			blank: false,
			initial: "diagnose"
		})
	});
}
function referenceArrayField() {
	return new fields.ArrayField(referenceField(), {
		required: true,
		initial: () => []
	});
}
function measurementField(unit = "count") {
	return new fields.SchemaField({
		value: new fields.NumberField({
			required: false,
			nullable: true,
			initial: null
		}),
		unit: new fields.StringField({
			required: true,
			blank: false,
			initial: unit
		}),
		precision: new fields.StringField({
			required: true,
			blank: false,
			initial: "exact"
		}),
		minimum: new fields.NumberField({
			required: false,
			nullable: true,
			initial: null
		}),
		maximum: new fields.NumberField({
			required: false,
			nullable: true,
			initial: null
		})
	});
}
function fictionStampField() {
	return new fields.SchemaField({
		worldTime: new fields.NumberField({
			required: false,
			nullable: true,
			initial: null
		}),
		calendarId: optionalStringField(),
		displayOverride: optionalStringField(),
		precision: new fields.StringField({
			required: true,
			blank: false,
			initial: "exact"
		})
	});
}
function mediaRefField(kind = "image") {
	return new fields.SchemaField({
		path: optionalStringField(),
		kind: new fields.StringField({
			required: true,
			blank: false,
			initial: kind
		}),
		alt: optionalStringField(),
		caption: optionalStringField(),
		source: optionalStringField(),
		visibility: new fields.StringField({
			required: true,
			blank: false,
			initial: "document"
		})
	});
}
function resourcePoolField(key = "resource", current = 0, maximum = 0, unit = "count") {
	return new fields.SchemaField({
		key: new fields.StringField({
			required: true,
			blank: false,
			initial: key
		}),
		current: new fields.NumberField({
			required: true,
			min: 0,
			initial: current
		}),
		maximum: new fields.NumberField({
			required: true,
			min: 0,
			initial: maximum
		}),
		reserved: new fields.NumberField({
			required: true,
			min: 0,
			initial: 0
		}),
		debt: new fields.NumberField({
			required: true,
			min: 0,
			initial: 0
		}),
		unit: new fields.StringField({
			required: true,
			blank: false,
			initial: unit
		})
	});
}
function healthField() {
	return new fields.SchemaField({
		hitPoints: resourcePoolField("hitPoints", 10, 10, "pv"),
		stress: resourcePoolField("stress", 0, 10, "points"),
		fatigue: new fields.NumberField({
			required: true,
			integer: true,
			min: 0,
			max: 5,
			initial: 0
		}),
		agony: new fields.NumberField({
			required: true,
			integer: true,
			min: 0,
			initial: 0
		}),
		stability: new fields.StringField({
			required: true,
			blank: false,
			initial: "stable"
		}),
		overexertion: new fields.NumberField({
			required: true,
			integer: true,
			min: 0,
			initial: 0
		}),
		backlash: new fields.NumberField({
			required: true,
			integer: true,
			min: 0,
			initial: 0
		}),
		injuryRefs: referenceArrayField(),
		conditionRefs: referenceArrayField(),
		medicalRecordRefs: referenceArrayField()
	});
}
function identityField() {
	return new fields.SchemaField({
		primaryName: optionalStringField(),
		publicName: optionalStringField(),
		pronouns: optionalStringField(),
		gender: optionalStringField(),
		callsign: optionalStringField(),
		aliases: new fields.ArrayField(stableTextEntryField(), {
			required: true,
			initial: () => []
		}),
		languages: referenceArrayField(),
		cultureRefs: referenceArrayField(),
		affiliationRefs: referenceArrayField(),
		appearance: new fields.SchemaField({
			apparentAge: optionalStringField(),
			height: measurementField("m"),
			build: optionalStringField(),
			skin: optionalStringField(),
			hair: optionalStringField(),
			eyes: optionalStringField(),
			distinctiveMarks: optionalStringField(),
			voice: optionalStringField(),
			posture: optionalStringField(),
			description: optionalStringField()
		}),
		biography: new fields.HTMLField({
			required: true,
			blank: true,
			initial: ""
		}),
		memory: new fields.HTMLField({
			required: true,
			blank: true,
			initial: ""
		}),
		goals: new fields.ArrayField(stableTextEntryField(), {
			required: true,
			initial: () => []
		}),
		anchors: referenceArrayField()
	});
}
function buildField() {
	return new fields.SchemaField({
		ancestryRef: referenceField(),
		secondaryAncestryRef: referenceField(),
		profileRef: referenceField(),
		originRef: referenceField(),
		pathRef: referenceField(),
		primarySpecializationRef: referenceField(),
		secondarySpecializations: new fields.ArrayField(new fields.SchemaField({
			ref: referenceField(),
			rank: optionalStringField(),
			sourceRef: referenceField()
		}), {
			required: true,
			initial: () => []
		}),
		advantageRefs: referenceArrayField(),
		drawbackRefs: referenceArrayField()
	});
}
function ageField() {
	return new fields.SchemaField({
		earthBirthDate: optionalStringField(),
		universalEquivalent: fictionStampField(),
		chronological: measurementField("years"),
		biological: measurementField("years"),
		apparent: measurementField("years"),
		category: optionalStringField(),
		profileRef: referenceField(),
		updatedAt: fictionStampField()
	});
}
function bodyField() {
	return new fields.SchemaField({
		carrying: new fields.SchemaField({
			accessorySlots: new fields.SchemaField(Object.fromEntries(Object.entries(ACCESSORY_CAPACITIES).map(([key, initial]) => [key, new fields.NumberField({
				required: true,
				integer: true,
				min: 0,
				initial
			})]))),
			hands: new fields.NumberField({
				required: false,
				nullable: true,
				initial: null,
				min: 0,
				integer: true
			}),
			loaded: new fields.NumberField({
				required: false,
				nullable: true,
				initial: null,
				min: 0
			}),
			overloaded: new fields.NumberField({
				required: false,
				nullable: true,
				initial: null,
				min: 0
			}),
			source: optionalStringField()
		}),
		id: new fields.StringField({
			required: true,
			blank: false,
			initial: "primary"
		}),
		name: new fields.StringField({
			required: true,
			blank: false,
			initial: "Corps principal"
		}),
		nature: new fields.StringField({
			required: true,
			blank: false,
			initial: "biological"
		}),
		architecture: optionalStringField(),
		size: new fields.StringField({
			required: true,
			blank: false,
			initial: "medium"
		}),
		criticalFunctions: new fields.ArrayField(stableTextEntryField(), {
			required: true,
			initial: () => []
		}),
		locations: new fields.ArrayField(stableTextEntryField(), {
			required: true,
			initial: [{
				id: "core",
				sort: 0,
				status: "active",
				value: "Zone centrale",
				visibility: "document"
			}]
		}),
		needs: new fields.ArrayField(needField(), {
			required: true,
			initial: () => []
		}),
		integratedItemRefs: referenceArrayField()
	});
}
function presentationField() {
	return new fields.SchemaField({
		id: new fields.StringField({
			required: true,
			blank: false,
			initial: "identity"
		}),
		name: new fields.StringField({
			required: true,
			blank: false,
			initial: "Portrait identitaire"
		}),
		category: optionalStringField("identity"),
		portrait: mediaRefField("portrait"),
		token: mediaRefField("token"),
		bodyIds: new fields.ArrayField(new fields.StringField(), {
			required: true,
			initial: ["primary"]
		}),
		availability: new fields.StringField({
			required: true,
			blank: false,
			initial: "available"
		}),
		sourceRef: referenceField(),
		associatedPresentationId: optionalStringField(),
		active: new fields.BooleanField({
			required: true,
			initial: true
		}),
		favorite: new fields.BooleanField({
			required: true,
			initial: true
		}),
		notes: optionalStringField()
	});
}
function outfitField() {
	return new fields.SchemaField({
		equipmentEntries: new fields.ArrayField(new fields.SchemaField({
			itemId: optionalStringField(),
			state: optionalStringField(),
			hostId: optionalStringField()
		}), {
			required: true,
			initial: () => []
		}),
		id: optionalStringField(),
		sort: new fields.NumberField({
			required: true,
			integer: true,
			initial: 0
		}),
		status: new fields.StringField({
			required: true,
			blank: false,
			initial: "active"
		}),
		name: optionalStringField(),
		function: optionalStringField(),
		bodyIds: new fields.ArrayField(new fields.StringField(), {
			required: true,
			initial: () => []
		}),
		itemRefs: referenceArrayField(),
		containerRefs: referenceArrayField(),
		presentationId: optionalStringField(),
		storageRef: referenceField(),
		readiness: new fields.StringField({
			required: true,
			blank: false,
			initial: "incomplete"
		}),
		conflicts: new fields.ArrayField(new fields.StringField(), {
			required: true,
			initial: () => []
		})
	});
}
function movementField() {
	return new fields.SchemaField({
		id: optionalStringField(),
		kind: new fields.StringField({
			required: true,
			blank: false,
			initial: "ground"
		}),
		speed: new fields.NumberField({
			required: true,
			min: 0,
			initial: 0
		}),
		unit: new fields.StringField({
			required: true,
			blank: false,
			initial: "mPerRound"
		}),
		maneuverability: new fields.NumberField({
			required: false,
			nullable: true,
			integer: true,
			initial: null
		})
	});
}
function defensesField() {
	return new fields.SchemaField({
		cap: new fields.NumberField({
			required: false,
			nullable: true,
			integer: true,
			initial: null
		}),
		cae: new fields.NumberField({
			required: false,
			nullable: true,
			integer: true,
			initial: null
		}),
		resistances: new fields.ArrayField(stableTextEntryField(), {
			required: true,
			initial: () => []
		})
	});
}
function needField() {
	return new fields.SchemaField({
		key: new fields.StringField({
			required: true,
			blank: false
		}),
		current: new fields.NumberField({
			required: false,
			nullable: true,
			initial: null
		}),
		maximum: new fields.NumberField({
			required: false,
			nullable: true,
			initial: null
		}),
		unit: new fields.StringField({
			required: true,
			blank: false,
			initial: "count"
		}),
		lastSatisfiedAt: fictionStampField(),
		nextThresholdAt: fictionStampField(),
		state: new fields.StringField({
			required: true,
			blank: false,
			initial: "normal"
		})
	});
}
var ReservedData = class extends foundry.abstract.TypeDataModel {
	static defineSchema() {
		return {
			meta: metaField(),
			description: new fields.HTMLField({
				required: true,
				blank: true,
				initial: ""
			})
		};
	}
};
var PersonData = class extends ReservedData {
	static defineSchema() {
		const attributes = Object.fromEntries(Object.keys(ATTRIBUTE_LABELS).map((key) => [key, attributeField()]));
		const skills = Object.fromEntries(Object.entries(SKILL_DEFINITIONS).map(([key, definition]) => [key, skillField(definition[1])]));
		return {
			...super.defineSchema(),
			identity: identityField(),
			build: buildField(),
			age: ageField(),
			level: new fields.NumberField({
				required: true,
				integer: true,
				min: 1,
				max: 30,
				initial: 1
			}),
			attributes: new fields.SchemaField(attributes),
			skills: new fields.SchemaField(skills),
			bodies: new fields.ArrayField(bodyField(), {
				required: true,
				initial: [initialBody()]
			}),
			activeBodyId: new fields.StringField({
				required: true,
				blank: false,
				initial: "primary"
			}),
			presentations: new fields.ArrayField(presentationField(), {
				required: true,
				initial: [initialPresentation()]
			}),
			outfits: new fields.ArrayField(outfitField(), {
				required: true,
				initial: () => []
			}),
			defenses: defensesField(),
			movements: new fields.ArrayField(movementField(), {
				required: true,
				initial: () => []
			}),
			turn: new fields.SchemaField({
				actionsCurrent: new fields.NumberField({
					required: true,
					integer: true,
					min: 0,
					initial: 0
				}),
				reactionAvailable: new fields.BooleanField({
					required: true,
					initial: false
				})
			}),
			health: healthField(),
			needs: new fields.ArrayField(needField(), {
				required: true,
				initial: () => []
			}),
			energyPools: new fields.ArrayField(resourcePoolField(), {
				required: true,
				initial: () => []
			}),
			biometricSummary: new fields.SchemaField({
				state: optionalStringField(),
				alerts: new fields.ArrayField(new fields.StringField(), {
					required: true,
					initial: () => []
				}),
				limitations: new fields.ArrayField(new fields.StringField(), {
					required: true,
					initial: () => []
				}),
				updatedAt: fictionStampField()
			}),
			post: new fields.SchemaField({
				primaryRef: referenceField(),
				secondaryRefs: referenceArrayField()
			}),
			relationshipRefs: referenceArrayField(),
			organizationRefs: referenceArrayField(),
			accountRefs: referenceArrayField(),
			personalJournalRefs: referenceArrayField()
		};
	}
	static migrateData(source, options = {}) {
		if (options.partial) return source;
		normalizePersonSource(source);
		source.meta ??= {};
		source.meta.schemaVersion = "7";
		source.health ??= {};
		source.health.hitPoints ??= {
			current: 10,
			maximum: 10
		};
		source.health.hitPoints.key ??= "hitPoints";
		source.health.hitPoints.reserved ??= 0;
		source.health.hitPoints.debt ??= 0;
		source.health.hitPoints.unit ??= "pv";
		return source;
	}
	prepareDerivedData() {
		super.prepareDerivedData();
		const attributes = Object.fromEntries(Object.entries(this.attributes).map(([key, score]) => {
			const modifiers = Array.from(score.modifiers ?? []).reduce((sum, modifier) => modifier.enabled !== false && modifier.mode === "add" ? sum + Number(modifier.value ?? 0) : sum, 0);
			return [key, Number(score.base ?? 0) + modifiers];
		}));
		const skills = Object.fromEntries(Object.entries(this.skills).map(([key, score]) => {
			const attributeKey = String(score.defaultAttribute ?? "");
			const mastery = masteryBonus(String(score.rank));
			const modifiers = Array.from(score.modifiers ?? []).reduce((sum, modifier) => modifier.enabled !== false && modifier.mode === "add" ? sum + Number(modifier.value ?? 0) : sum, 0);
			return [key, {
				masteryBonus: mastery,
				total: Number(attributes[attributeKey] ?? 0) + mastery + modifiers
			}];
		}));
		const hitPoints = clampHitPoints(this.health.hitPoints.current, this.health.hitPoints.maximum);
		const stressMaximum = Math.max(0, 10 + Number(attributes.willpower ?? 0));
		const stressCurrent = Math.min(stressMaximum, Math.max(0, Number(this.health.stress?.current ?? 0)));
		const activeBody = Array.from(this.bodies ?? []).find((body) => body.id === this.activeBodyId);
		const primaryMovement = Array.from(this.movements ?? [])[0];
		this.derived = {
			attributes,
			skills,
			activeBody: activeBody ?? Array.from(this.bodies ?? [])[0] ?? null,
			primaryMovement: primaryMovement ?? null,
			trackables: {
				hitPoints: {
					value: hitPoints.current,
					max: hitPoints.maximum
				},
				stress: {
					value: stressCurrent,
					max: stressMaximum
				}
			}
		};
	}
};
var CharacterData = class extends PersonData {
	static defineSchema() {
		return {
			...super.defineSchema(),
			progression: new fields.SchemaField({
				pendingChoices: new fields.ArrayField(stableTextEntryField(), {
					required: true,
					initial: () => []
				}),
				automaticGrants: new fields.ArrayField(stableTextEntryField(), {
					required: true,
					initial: () => []
				}),
				historyRefs: referenceArrayField(),
				mythicStars: new fields.NumberField({
					required: true,
					integer: true,
					min: 0,
					initial: 0
				})
			})
		};
	}
};
var NpcData = class extends PersonData {
	static defineSchema() {
		return {
			...super.defineSchema(),
			detailLevel: new fields.StringField({
				required: true,
				blank: false,
				initial: "standard"
			}),
			role: optionalStringField(),
			publicIdentity: new fields.SchemaField({
				name: optionalStringField(),
				pronouns: optionalStringField(),
				presentationId: optionalStringField()
			}),
			attitudeVisible: optionalStringField(),
			behavior: new fields.SchemaField({
				tactics: new fields.ArrayField(new fields.StringField(), {
					required: true,
					initial: () => []
				}),
				retreatThreshold: new fields.NumberField({
					required: false,
					nullable: true,
					min: 0,
					initial: null
				}),
				surrender: optionalStringField(),
				priorities: new fields.ArrayField(new fields.StringField(), {
					required: true,
					initial: () => []
				}),
				limits: new fields.ArrayField(new fields.StringField(), {
					required: true,
					initial: () => []
				})
			}),
			promotion: new fields.SchemaField({ sourceCharacterRef: referenceField() })
		};
	}
};
var RelisEffectData = class extends foundry.abstract.TypeDataModel {
	static defineSchema() {
		return {
			changes: new fields.ArrayField(new fields.SchemaField({
				key: optionalStringField(),
				phase: optionalStringField(),
				priority: new fields.NumberField({
					required: false,
					nullable: true,
					integer: true,
					initial: null
				}),
				type: optionalStringField(),
				value: optionalStringField()
			}), {
				required: true,
				initial: () => []
			}),
			meta: metaField(),
			sourceRef: new fields.StringField({
				required: true,
				blank: true,
				initial: ""
			}),
			conditionKey: new fields.StringField({
				required: true,
				blank: true,
				initial: ""
			}),
			intensity: new fields.NumberField({
				required: true,
				integer: true,
				min: 0,
				initial: 1
			}),
			visibility: new fields.StringField({
				required: true,
				blank: false,
				initial: "document"
			})
		};
	}
};
var RelisCombatData = class extends foundry.abstract.TypeDataModel {
	static defineSchema() {
		return {
			meta: metaField(),
			encounterGroupId: new fields.StringField({
				required: true,
				blank: true,
				initial: ""
			}),
			state: new fields.StringField({
				required: true,
				blank: false,
				initial: "preparing"
			})
		};
	}
};
var RelisParticipantData = class extends foundry.abstract.TypeDataModel {
	static defineSchema() {
		return {
			meta: metaField(),
			presenceId: new fields.StringField({
				required: true,
				blank: true,
				initial: ""
			}),
			bodyId: new fields.StringField({
				required: true,
				blank: true,
				initial: ""
			}),
			actionsSpent: new fields.NumberField({
				required: true,
				integer: true,
				min: 0,
				initial: 0
			}),
			reactionState: new fields.StringField({
				required: true,
				blank: false,
				initial: "available"
			})
		};
	}
};
var RelisCardData = class extends foundry.abstract.TypeDataModel {
	static defineSchema() {
		return {
			meta: metaField(),
			cardId: new fields.StringField({
				required: true,
				blank: true,
				initial: ""
			}),
			family: new fields.StringField({
				required: true,
				blank: false,
				initial: "check"
			}),
			rulesVersion: new fields.StringField({
				required: true,
				blank: false,
				initial: RULES_VERSION
			}),
			degree: new fields.StringField({
				required: true,
				blank: true,
				initial: ""
			}),
			rollBreakdown: new fields.ArrayField(new fields.StringField(), {
				required: true,
				initial: () => []
			})
		};
	}
};
function registerDataModels() {
	for (const type of ACTOR_TYPES) CONFIG.Actor.dataModels[type] = type === "character" ? CharacterData : type === "npc" ? NpcData : ReservedData;
	for (const type of ITEM_TYPES) CONFIG.Item.dataModels[type] = type === "action" ? ActionData : type === "weapon" ? WeaponData : type === "armor" ? ArmorData : type === "consumable" ? ConsumableData : type === "ammunition" ? AmmunitionData : type === "resource" ? ResourceData : type === "container" ? ContainerData : type === "equipment" ? EquipmentData : isPhysicalItemType(type) ? PhysicalItemData : RelisItemData;
	for (const type of JOURNAL_PAGE_TYPES) CONFIG.JournalEntryPage.dataModels[type] = ReservedData;
	CONFIG.ActiveEffect.dataModels.relisEffect = RelisEffectData;
	CONFIG.ActiveEffect.expiryAction = "delete";
	for (const type of [
		"personal",
		"spatial",
		"crisis"
	]) CONFIG.Combat.dataModels[type] = RelisCombatData;
	CONFIG.Combatant.dataModels.participant = RelisParticipantData;
	CONFIG.ChatMessage.dataModels.relisCard = RelisCardData;
	CONFIG.Actor.trackableAttributes = Object.fromEntries(ACTOR_TYPES.map((type) => [type, type === "character" || type === "npc" ? {
		bar: ["derived.trackables.hitPoints"],
		value: ["level"]
	} : {
		bar: [],
		value: []
	}]));
}
// src/rules/effects.ts
function localizedOrFallback(i18n, key, fallback) {
	const localized = i18n.localize(key);
	return localized === key ? fallback : localized;
}
function presentCondition(conditionKey, i18n) {
	const root = `RELIS.Condition.${conditionKey}`;
	return {
		label: localizedOrFallback(i18n, `${root}.Name`, conditionKey),
		description: localizedOrFallback(i18n, `${root}.Description`, conditionKey)
	};
}
function formatRoundDuration(value, i18n) {
	const rounds = Math.max(0, Math.ceil(Number(value) || 0));
	const key = rounds === 1 ? "RELIS.Duration.OneRound" : "RELIS.Duration.ManyRounds";
	return i18n.format(key, { rounds });
}
// src/rules/resources.ts
function plainResourcePool(pool) {
	return {
		key: String(pool.key),
		current: Number(pool.current ?? 0),
		maximum: Number(pool.maximum ?? 0),
		reserved: Number(pool.reserved ?? 0),
		debt: Number(pool.debt ?? 0),
		unit: String(pool.unit ?? "count")
	};
}
function resourcePoolPresentation(key) {
	const normalized = key.trim().toLocaleLowerCase("fr");
	if (normalized === "ce") return {
		label: "CE — démo",
		isDemo: true
	};
	if (normalized === "mana") return {
		label: "Mana",
		isDemo: false
	};
	if (normalized === "prana") return {
		label: "Prana",
		isDemo: false
	};
	if (normalized === "flux") return {
		label: "Flux",
		isDemo: false
	};
	return {
		label: normalized.toLocaleUpperCase("fr"),
		isDemo: false
	};
}
function updateResourcePoolCurrent(pools, index, requested) {
	const updated = Array.from(pools, plainResourcePool);
	const pool = updated[index];
	if (!pool) return updated;
	const finite = Number.isFinite(requested) ? requested : 0;
	pool.current = Math.min(pool.maximum, Math.max(0, finite));
	return updated;
}
// src/documents/actor.ts
function succeeded(degree) {
	return degree === "success" || degree === "criticalSuccess";
}
var RelisActor = class extends Actor {
	async rollRelisCheck(options) {
		if (!["character", "npc"].includes(this.type)) throw new Error("Les jets personnels RE:LIS exigent un Personnage ou un PNJ.");
		const attribute = Number(this.system.derived?.attributes?.[options.attributeKey] ?? this.system.attributes?.[options.attributeKey]?.base ?? 0);
		const mastery = masteryBonus(String(this.system.skills?.[options.skillKey]?.rank ?? "untrained"));
		const difficulty = Math.max(0, Math.trunc(Number(options.difficulty) || 0));
		const cost = Math.max(0, Math.trunc(Number(options.cost) || 0));
		const resourceKey = String(options.resourceKey ?? "");
		const pools = Array.from(this.system.energyPools ?? [], plainResourcePool);
		const resourceIndex = resourceKey ? pools.findIndex((pool) => pool.key === resourceKey) : -1;
		if (cost > 0 && (resourceIndex < 0 || (pools[resourceIndex]?.current ?? 0) < cost)) {
			ui.notifications.warn(game.i18n.localize("RELIS.Error.InsufficientResource"));
			return;
		}
		const roll = await new Roll("1d20 + @attribute + @mastery", {
			attribute,
			mastery
		}).evaluate();
		const natural = Number(roll.dice[0]?.total ?? roll.total ?? 0);
		const total = Number(roll.total ?? 0);
		const resolution = resolveCheck({
			natural,
			total,
			difficulty
		});
		const priorPools = pools.map((pool) => ({ ...pool }));
		let effectMutation = null;
		try {
			if (cost > 0 && resourceIndex >= 0) {
				const pool = pools[resourceIndex];
				if (!pool) throw new Error("Réserve introuvable après validation.");
				pool.current -= cost;
				await this.update({ "system.energyPools": pools });
			}
			if (options.effect?.conditionKey && succeeded(resolution.degree)) effectMutation = await this.applyTemporaryEffect(options.effect, options.sourceItem?.uuid ?? this.uuid);
			const effectPresentation = options.effect?.conditionKey ? presentCondition(options.effect.conditionKey, game.i18n) : null;
			const effectDurationRounds = Math.max(0, Math.trunc(Number(options.effect?.durationRounds) || 0));
			const content = await foundry.applications.handlebars.renderTemplate("systems/relis/templates/chat/check-card.hbs", {
				actorName: this.name,
				label: options.label,
				attribute,
				mastery,
				natural,
				total,
				difficulty,
				degree: resolution.degree,
				degreeLabel: degreeLabel(resolution.degree),
				resourceKey,
				cost,
				hasCost: cost > 0,
				effectApplied: Boolean(effectMutation?.effectId),
				effectLabel: effectPresentation?.label ?? "",
				effectDescription: effectPresentation?.description ?? "",
				effectIntensity: Math.max(0, Math.trunc(Number(options.effect?.intensity) || 0)),
				effectDuration: formatRoundDuration(effectDurationRounds, game.i18n)
			});
			await ChatMessage.implementation.create({
				type: "relisCard",
				speaker: ChatMessage.getSpeaker({ actor: this }),
				content,
				rolls: [roll],
				system: {
					family: "check",
					rulesVersion: RULES_VERSION,
					degree: resolution.degree,
					rollBreakdown: [
						`1d20=${natural}`,
						`Attribut=${attribute}`,
						`Maîtrise=${mastery}`,
						`Total=${total}`
					]
				}
			});
		} catch (error) {
			if (effectMutation?.created) await this.deleteEmbeddedDocuments("ActiveEffect", [effectMutation.effectId]);
			else if (effectMutation?.document && effectMutation.rollback) await effectMutation.document.update(effectMutation.rollback);
			if (cost > 0) await this.update({ "system.energyPools": priorPools });
			throw error;
		}
	}
	async applyTemporaryEffect(effectOptions, sourceRef) {
		const conditionKey = String(effectOptions.conditionKey);
		const intensity = Math.max(0, Math.trunc(Number(effectOptions.intensity) || 0));
		const rounds = Math.max(0, Math.trunc(Number(effectOptions.durationRounds) || 0));
		const presentation = presentCondition(conditionKey, game.i18n);
		const duration = {
			rounds,
			startRound: Number(game.combat?.round ?? 0),
			startTurn: Number(game.combat?.turn ?? 0),
			startTime: Number(game.time?.worldTime ?? 0)
		};
		const effectData = {
			name: `RE:LIS — ${presentation.label}`,
			type: "relisEffect",
			img: "icons/svg/aura.svg",
			origin: sourceRef,
			duration,
			system: {
				changes: [],
				sourceRef,
				conditionKey,
				intensity,
				visibility: "document"
			}
		};
		const [existing, ...legacyDuplicates] = Array.from(this.effects ?? []).filter((effect) => effect.type === "relisEffect" && effect.origin === sourceRef && String(effect.system?.conditionKey) === conditionKey);
		if (legacyDuplicates.length > 0) await this.deleteEmbeddedDocuments("ActiveEffect", legacyDuplicates.map((effect) => effect.id));
		if (!existing) {
			const [created] = await this.createEmbeddedDocuments("ActiveEffect", [effectData]);
			return {
				effectId: String(created?.id ?? ""),
				created: true
			};
		}
		const rollback = {
			name: existing.name,
			img: existing.img,
			origin: existing.origin,
			duration: {
				rounds: existing.duration?.rounds ?? null,
				turns: existing.duration?.turns ?? null,
				seconds: existing.duration?.seconds ?? null,
				startRound: existing.duration?.startRound ?? null,
				startTurn: existing.duration?.startTurn ?? null,
				startTime: existing.duration?.startTime ?? null
			},
			"system.sourceRef": existing.system?.sourceRef ?? "",
			"system.conditionKey": existing.system?.conditionKey ?? "",
			"system.intensity": existing.system?.intensity ?? 0,
			"system.visibility": existing.system?.visibility ?? "document"
		};
		await existing.update(effectData);
		return {
			effectId: existing.id,
			created: false,
			document: existing,
			rollback
		};
	}
	async rollAction(action) {
		if (action.type !== "action") throw new Error("L’Item transmis n’est pas une Action RE:LIS.");
		await this.rollRelisCheck({
			attributeKey: String(action.system.test.attributeKey),
			skillKey: String(action.system.test.skillKey),
			difficulty: Number(action.system.test.difficulty),
			label: action.name,
			resourceKey: String(action.system.test.resourceKey),
			cost: Number(action.system.test.cost),
			effect: {
				conditionKey: String(action.system.effect.conditionKey),
				intensity: Number(action.system.effect.intensity),
				durationRounds: Number(action.system.effect.durationRounds)
			},
			sourceItem: action
		});
	}
};
// src/documents/item.ts
var RelisItem = class extends Item {};
// src/hooks/identity.ts
var DOCUMENT_NAMES = [
	"Actor",
	"Item",
	"JournalEntryPage",
	"ActiveEffect",
	"Combat",
	"Combatant",
	"ChatMessage"
];
function ensureRelisId(document) {
	const current = document.system?.meta?.relisId;
	if (typeof current === "string" && current.trim()) return;
	const isItem = document.documentName === "Item" || typeof Item !== "undefined" && document instanceof Item;
	document.updateSource({ "system.meta.relisId": isItem ? createWorldItemId() : createRelisId() });
}
function registerIdentityHooks() {
	for (const documentName of DOCUMENT_NAMES) Hooks.on(`preCreate${documentName}`, ensureRelisId);
}
// src/rules/inventory.ts
var LOAD_KEYS = [
	"mass",
	"volume",
	"bulk"
];
function finite$1(value) {
	if (value === null || value === void 0 || value === "") return null;
	const number = Number(value);
	return Number.isFinite(number) ? number : null;
}
function stableValue(value) {
	if (Array.isArray(value)) return value.map(stableValue);
	if (!value || typeof value !== "object") return value;
	return Object.fromEntries(Object.entries(value).sort(([first], [second]) => first.localeCompare(second)).map(([key, child]) => [key, stableValue(child)]));
}
function clone$1(value) {
	return JSON.parse(JSON.stringify(value));
}
function referenceIdentity(reference) {
	if (!reference || typeof reference !== "object") return "";
	const value = reference;
	const relisId = String(value.relisId ?? "").trim();
	if (relisId) return `relis:${relisId}`;
	const uuid = String(value.uuid ?? "").trim();
	if (uuid) return `uuid:${uuid}`;
	return "";
}
function itemIdentityKeys(item) {
	const relisId = String(item.system.meta?.relisId ?? "").trim();
	return [
		relisId ? `relis:${relisId}` : "",
		item.uuid ? `uuid:${item.uuid}` : "",
		`id:${item.id}`
	].filter(Boolean);
}
function itemIndex(items) {
	const index = /* @__PURE__ */ new Map();
	for (const item of items) for (const identity of itemIdentityKeys(item)) index.set(identity, item);
	return index;
}
function referencedItem(reference, index) {
	const identity = referenceIdentity(reference);
	if (!identity) return null;
	const exact = index.get(identity);
	if (exact) return exact;
	if (identity.startsWith("uuid:")) {
		const id = identity.slice(5).split(".").at(-1);
		return id ? index.get(`id:${id}`) ?? null : null;
	}
	return null;
}
function ownLoad(item) {
	const physical = item.system.physical ?? {};
	const quantity = Math.max(0, finite$1(physical.quantity) ?? 0);
	const total = (value) => {
		const each = finite$1(value);
		return each === null ? null : Number((Math.max(0, each) * quantity).toPrecision(12));
	};
	const ownMass = total(physicalUnitMass(physical));
	const ammunitionMass = internalAmmunitionMass(item);
	return {
		mass: ownMass === null || ammunitionMass === null ? null : Number((ownMass + ammunitionMass).toPrecision(12)),
		volume: total(physical.volumeEach),
		bulk: total(physical.bulkEach),
		units: String(physical.unit ?? "count") === "count" ? quantity : quantity > 0 ? 1 : 0
	};
}
/** Internal magazines and separate chambers are snapshots, not duplicate Items. */
function internalAmmunitionMass(item) {
	const profile = item.type === "weapon" ? item.system.weaponProfile : ["armor", "equipment"].includes(item.type) ? item.system.supplyProfile : null;
	if (!profile) return 0;
	const segments = [...Array.from(profile.loadSequence ?? []), ...Array.from(profile.chamberLoad ?? [])];
	let total = 0;
	for (const segment of segments) {
		const quantity = Number(segment.quantity);
		const massEach = finite$1(segment.massEach);
		if (!Number.isSafeInteger(quantity) || quantity <= 0 || massEach === null) return null;
		total += quantity * massEach;
	}
	return Number(total.toPrecision(12));
}
function addLoads(loads) {
	const sumKnown = (key) => {
		if (loads.some((load) => load[key] === null)) return null;
		return Number(loads.reduce((sum, load) => sum + Number(load[key]), 0).toPrecision(12));
	};
	return {
		mass: sumKnown("mass"),
		volume: sumKnown("volume"),
		bulk: sumKnown("bulk"),
		units: Number(loads.reduce((sum, load) => sum + load.units, 0).toPrecision(12))
	};
}
function parentMap(items) {
	const index = itemIndex(items);
	const parents = /* @__PURE__ */ new Map();
	const orphans = /* @__PURE__ */ new Set();
	const diagnostics = [];
	for (const item of items) {
		const reference = item.system.physical?.containerRef;
		if (!referenceIdentity(reference)) {
			parents.set(item.id, null);
			continue;
		}
		const parent = referencedItem(reference, index);
		if (!parent || parent.type !== "container") {
			parents.set(item.id, null);
			orphans.add(item.id);
			diagnostics.push({
				level: "error",
				itemId: item.id,
				message: `${item.name} référence un conteneur absent ou invalide.`
			});
			continue;
		}
		parents.set(item.id, parent.id);
	}
	return {
		parents,
		orphans,
		diagnostics
	};
}
function childrenMap(items, parents) {
	const children = /* @__PURE__ */ new Map();
	for (const item of items) {
		const parentId = parents.get(item.id) ?? null;
		const siblings = children.get(parentId) ?? [];
		siblings.push(item);
		children.set(parentId, siblings);
	}
	for (const siblings of children.values()) siblings.sort((first, second) => first.name.localeCompare(second.name, "fr", { sensitivity: "base" }));
	return children;
}
function cyclicIds(items, parents) {
	const result = /* @__PURE__ */ new Set();
	for (const item of items) {
		const path = [];
		const positions = /* @__PURE__ */ new Map();
		let current = item.id;
		while (current) {
			const prior = positions.get(current);
			if (prior !== void 0) {
				for (const member of path.slice(prior)) result.add(member);
				break;
			}
			positions.set(current, path.length);
			path.push(current);
			current = parents.get(current) ?? null;
		}
	}
	return result;
}
function subtreeLoadFor(itemId, byId, children, cache, path = /* @__PURE__ */ new Set()) {
	const cached = cache.get(itemId);
	if (cached) return cached;
	const item = byId.get(itemId);
	if (!item || path.has(itemId)) return {
		mass: null,
		volume: null,
		bulk: null,
		units: 0
	};
	const nextPath = new Set(path).add(itemId);
	const load = addLoads([ownLoad(item), ...(children.get(itemId) ?? []).map((child) => subtreeLoadFor(child.id, byId, children, cache, nextPath))]);
	cache.set(itemId, load);
	return load;
}
function containerUsageFor(itemId, byId, children, cache) {
	return addLoads((children.get(itemId) ?? []).map((child) => subtreeLoadFor(child.id, byId, children, cache)));
}
function capacityDiagnostics(items, children) {
	const byId = new Map(items.map((item) => [item.id, item]));
	const cache = /* @__PURE__ */ new Map();
	const diagnostics = [];
	for (const container of items.filter((item) => item.type === "container")) {
		const capacity = container.system.capacity ?? {};
		const usage = containerUsageFor(container.id, byId, children, cache);
		for (const key of [...LOAD_KEYS, "units"]) {
			const maximum = finite$1(capacity[key]);
			if (maximum === null) continue;
			const used = usage[key];
			if (used === null) diagnostics.push({
				level: "error",
				itemId: container.id,
				message: `${container.name} : capacité ${key} invérifiable, une valeur unitaire manque.`
			});
			else if (used > maximum) diagnostics.push({
				level: "error",
				itemId: container.id,
				message: `${container.name} dépasse sa capacité ${key} (${used}/${maximum}).`
			});
		}
	}
	return diagnostics;
}
function presentInventory(incoming) {
	const items = incoming.filter((item) => isPhysicalItemType(item.type));
	const { parents, orphans, diagnostics } = parentMap(items);
	const cycles = cyclicIds(items, parents);
	for (const itemId of cycles) {
		const item = items.find((candidate) => candidate.id === itemId);
		diagnostics.push({
			level: "error",
			itemId,
			message: `${item?.name ?? "Item"} appartient à une boucle de conteneurs.`
		});
	}
	for (const container of items.filter((item) => item.type === "container")) {
		if (Number(container.system.physical?.quantity ?? 1) === 1) continue;
		diagnostics.push({
			level: "error",
			itemId: container.id,
			message: `${container.name} est un conteneur unique : sa quantité doit être égale à 1.`
		});
	}
	const safeParents = new Map(parents);
	for (const itemId of cycles) safeParents.set(itemId, null);
	const children = childrenMap(items, safeParents);
	diagnostics.push(...capacityDiagnostics(items, children));
	const byId = new Map(items.map((item) => [item.id, item]));
	const loadCache = /* @__PURE__ */ new Map();
	const rows = [];
	const visited = /* @__PURE__ */ new Set();
	const append = (item, depth) => {
		if (visited.has(item.id)) return;
		visited.add(item.id);
		const ownChildren = children.get(item.id) ?? [];
		rows.push({
			item,
			depth,
			parentId: safeParents.get(item.id) ?? null,
			orphaned: orphans.has(item.id),
			cyclic: cycles.has(item.id),
			childCount: ownChildren.length,
			subtreeLoad: subtreeLoadFor(item.id, byId, children, loadCache),
			containerUsage: item.type === "container" ? containerUsageFor(item.id, byId, children, loadCache) : null
		});
		for (const child of ownChildren) append(child, depth + 1);
	};
	for (const root of children.get(null) ?? []) append(root, 0);
	for (const item of items) append(item, 0);
	return {
		rows,
		diagnostics,
		totalLoad: addLoads(items.map(ownLoad))
	};
}
function descendantIds(items, itemId) {
	const { parents } = parentMap(items);
	const children = childrenMap(items, parents);
	const result = [];
	const visited = /* @__PURE__ */ new Set([itemId]);
	const visit = (parentId) => {
		for (const child of children.get(parentId) ?? []) {
			if (visited.has(child.id)) continue;
			visited.add(child.id);
			result.push(child.id);
			visit(child.id);
		}
	};
	visit(itemId);
	return result;
}
function withMovedParent(items, itemId, targetContainerId) {
	const target = targetContainerId ? items.find((item) => item.id === targetContainerId) : null;
	return items.map((item) => {
		if (item.id !== itemId) return item;
		const copy = {
			...item,
			system: clone$1(item.system)
		};
		copy.system.physical.containerRef = target ? {
			relisId: String(target.system.meta?.relisId ?? ""),
			uuid: target.uuid ?? "",
			documentName: "Item",
			type: "container",
			state: "resolved",
			labelSnapshot: target.name,
			missingPolicy: "diagnose"
		} : {};
		return copy;
	});
}
function validateInventoryMove(incoming, itemId, targetContainerId) {
	const items = incoming.filter((item) => isPhysicalItemType(item.type));
	const item = items.find((candidate) => candidate.id === itemId);
	if (!item) return {
		valid: false,
		errors: ["Item physique introuvable."]
	};
	if (targetContainerId) {
		const target = items.find((candidate) => candidate.id === targetContainerId);
		if (!target || target.type !== "container") return {
			valid: false,
			errors: ["Conteneur de destination invalide."]
		};
		if (target.id === item.id) return {
			valid: false,
			errors: ["Un conteneur ne peut pas se contenir lui-même."]
		};
		if (descendantIds(items, item.id).includes(target.id)) return {
			valid: false,
			errors: ["Déplacement refusé : il créerait une boucle de conteneurs."]
		};
	}
	const moved = withMovedParent(items, itemId, targetContainerId);
	const existingErrors = new Set(presentInventory(items).diagnostics.filter((diagnostic) => diagnostic.level === "error").map((diagnostic) => diagnostic.message));
	const errors = presentInventory(moved).diagnostics.filter((diagnostic) => diagnostic.level === "error" && !existingErrors.has(diagnostic.message)).map((diagnostic) => diagnostic.message);
	return {
		valid: errors.length === 0,
		errors
	};
}
function stackPayload(item) {
	const system = clone$1(item.system ?? {});
	delete system.derived;
	if (system.meta) {
		delete system.meta.relisId;
		delete system.meta.revision;
	}
	if (system.provenance) {
		delete system.provenance.localRevision;
		delete system.provenance.manualOverrides;
		delete system.provenance.upgradeState;
	}
	if (system.physical) {
		delete system.physical.quantity;
		system.physical.containerRef = referenceIdentity(system.physical.containerRef);
		system.physical.custodianRef = referenceIdentity(system.physical.custodianRef);
	}
	return {
		name: item.name,
		type: item.type,
		system: stableValue(system)
	};
}
function canMergeStacks(first, second) {
	if (first.id === second.id) return false;
	if ([first, second].some((item) => [
		"readied",
		"equipped",
		"installed"
	].includes(item.system.physical?.equipState))) return false;
	if (!isPhysicalItemType(first.type) || !isPhysicalItemType(second.type)) return false;
	if (first.type === "container" || second.type === "container") return false;
	if (String(first.system.physical?.serialNumber ?? "").trim() || String(second.system.physical?.serialNumber ?? "").trim()) return false;
	return JSON.stringify(stackPayload(first)) === JSON.stringify(stackPayload(second));
}
function validateStackSplit(item, requested) {
	if (!isPhysicalItemType(item.type)) return ["L’Item n’est pas physique."];
	if ([
		"readied",
		"equipped",
		"installed"
	].includes(item.system.physical?.equipState)) return ["Ranger ou détacher l’objet avant de scinder."];
	if (item.type === "container") return ["Un conteneur et son contenu ne peuvent pas être fractionnés."];
	if (String(item.system.physical?.serialNumber ?? "").trim()) return ["Un objet sérialisé ne peut pas être fractionné."];
	const quantity = Number(item.system.physical?.quantity ?? 0);
	if (!Number.isFinite(requested) || requested <= 0) return ["La quantité à scinder doit être strictement positive."];
	if (requested >= quantity) return ["La quantité à scinder doit être inférieure à la pile source."];
	if (String(item.system.physical?.unit ?? "count") === "count" && !Number.isInteger(requested)) return ["Une pile comptée se scinde en unités entières."];
	return [];
}
function inventoryContainerTargets(items, itemId) {
	const forbidden = /* @__PURE__ */ new Set([itemId, ...descendantIds(items, itemId)]);
	return items.filter((item) => item.type === "container" && !forbidden.has(item.id));
}
// src/rules/personal-material.ts
var finite = (value) => {
	if (value === null || value === void 0 || value === "") return null;
	const number = Number(value);
	return Number.isFinite(number) ? number : null;
};
function referenceMatches$1(reference, item) {
	const identity = referenceIdentity(reference);
	if (!identity) return false;
	if (identity === `relis:${String(item.system.meta?.relisId ?? "")}`) return true;
	if (item.uuid && identity === `uuid:${item.uuid}`) return true;
	return identity.startsWith("uuid:") && identity.split(".").at(-1) === item.id;
}
function boundedPair(current, maximum, label) {
	const now = finite(current);
	const max = finite(maximum);
	if (now === null && max === null) return [];
	if (now === null || max === null) return [{
		level: "warning",
		message: `${label} incomplet : valeur actuelle et maximum sont requis ensemble.`
	}];
	return now > max ? [{
		level: "error",
		message: `${label} invalide : ${now} dépasse le maximum ${max}.`
	}] : [];
}
function materialDiagnostics(item) {
	const errors = [];
	const weapon = item.system.weaponProfile ?? {};
	const supply = item.system.supplyProfile ?? {};
	const protection = item.system.protectionProfile ?? {};
	const energy = item.system.energyProfile ?? {};
	const durability = item.system.physical?.durability ?? {};
	if (item.type === "weapon") {
		const family = String(weapon.familyId ?? "");
		if (!family || !Object.hasOwn(WEAPON_FAMILIES, family)) errors.push({
			level: "warning",
			message: "Famille d’arme canonique non renseignée."
		});
		const accuracy = finite(weapon.accuracy);
		if (accuracy !== null && !ACCURACY_VALUES.includes(accuracy)) errors.push({
			level: "error",
			message: "La Précision d’arme doit être comprise entre -4 et +4."
		});
		if (family && weapon.feedKind && !allowedFeedKinds(family, String(weapon.technoBladeVariant ?? "")).includes(String(weapon.feedKind))) errors.push({
			level: "error",
			message: "Le mode d’alimentation ne correspond pas à la famille ou à la variante de cette arme."
		});
		const allowedAmmunition = allowedAmmunitionFamilies(family, String(weapon.technoBladeVariant ?? ""));
		const invalidAmmunition = Array.from(weapon.ammunitionFamilyIds ?? [], String).filter((entry) => !allowedAmmunition.includes(entry));
		if (family && invalidAmmunition.length) errors.push({
			level: "error",
			message: `Familles de munitions incompatibles avec cette arme : ${invalidAmmunition.join(", ")}.`
		});
		if (family === "energyLongGun" && weapon.feedKind !== "energy") errors.push({
			level: "error",
			message: "Une arme longue énergétique exige une batterie ou cellule ; les cartouches physiques sont exclues."
		});
		if (family === "martialTechnoBlade") {
			const variant = String(weapon.technoBladeVariant ?? "");
			const expected = requiredTechnoBladeFeed(variant);
			if (!variant && (weapon.feedKind === "pranaCrystal" || weapon.activationCostCe != null)) errors.push({
				level: "warning",
				message: "Choisir l’une des trois variantes de techno-lame."
			});
			else if (expected && weapon.feedKind !== expected) errors.push({
				level: "error",
				message: expected === "pranaCrystal" ? "La techno-lame à cristal exige un cristal de Prana, jamais une batterie de CE." : "Cette variante de techno-lame exige une batterie ou cellule de CE."
			});
		}
		if (finite(weapon.handsRequired) !== null && (!Number.isSafeInteger(Number(weapon.handsRequired)) || Number(weapon.handsRequired) > 2)) errors.push({
			level: "error",
			message: "Le nombre de mains requis doit être un entier de 0 à 2."
		});
		const physicalFeed = physicalFeedKind(String(weapon.feedKind ?? ""), String(weapon.hybridPhysicalFeedKind ?? ""));
		if (weapon.feedKind === "hybrid" && !physicalFeed) errors.push({
			level: "error",
			message: "Choisir le côté physique de l’alimentation hybride."
		});
		if ([
			"chamber",
			"internal",
			"detachable"
		].includes(physicalFeed)) {
			if (!String(weapon.chamberId ?? "").trim()) errors.push({
				level: "error",
				message: "Identifiant de chambre requis pour cette alimentation."
			});
			if (!String(weapon.pressureClass ?? "").trim()) errors.push({
				level: "error",
				message: "Classe de pression ou d’énergie requise."
			});
		}
		if (physicalFeed === "internal" && !(finite(weapon.internalCapacity) ?? 0)) errors.push({
			level: "error",
			message: "Capacité positive requise pour le magasin interne."
		});
		if (physicalFeed === "detachable" && !String(weapon.feedInterface ?? "").trim()) errors.push({
			level: "error",
			message: "Interface de chargeur requise pour une alimentation détachable."
		});
		const loaded = Array.from(weapon.loadSequence ?? []).reduce((sum, segment) => sum + Math.max(0, Number(segment.quantity)), 0);
		if (finite(weapon.internalCapacity) !== null && loaded > Number(weapon.internalCapacity)) errors.push({
			level: "error",
			message: `Séquence interne surchargée : ${loaded}/${weapon.internalCapacity}.`
		});
		const chamber = Array.from(weapon.chamberLoad ?? []);
		if (physicalFeed !== "chamber" && !weapon.chamberSeparate && chamber.length || chamber.length > 1 || chamber.some((segment) => Number(segment.quantity) !== 1)) errors.push({
			level: "error",
			message: "Chambre séparée invalide : au plus une munition, uniquement si la source prévoit ce suivi."
		});
		if (["energy", "hybrid"].includes(weapon.feedKind)) {
			for (const [value, label] of [
				[energy.formatId ?? energy.format, "format de batterie"],
				[energy.powerClassId ?? energy.powerClass, "classe de puissance"],
				[energy.interfaceId, "interface de batterie"]
			]) if (!String(value ?? "").trim()) errors.push({
				level: "error",
				message: `Arme énergétique incomplète : ${label} requis.`
			});
			if (!(finite(weapon.batterySlotCount) ?? 0)) errors.push({
				level: "error",
				message: "Nombre de logements de batterie positif requis."
			});
		}
		const modes = [.../* @__PURE__ */ new Set([...item.system.catalog?.authorizedModes?.length ? [] : ["single"], ...Array.from(weapon.modeIds ?? [], String)])];
		const validateConsumption = (profile, label) => {
			for (const mode of modes) {
				const value = finite(profile?.[mode]);
				if (value === null) {
					if (item.system.catalog?.authorizedModes?.includes(mode)) errors.push({
						level: "error",
						message: "Consommation du mode autorisé manquante."
					});
					continue;
				}
				if (!Number.isSafeInteger(value) || value < 1) errors.push({
					level: "error",
					message: `${label} invalide pour le mode ${mode} : entier positif requis.`
				});
			}
			if (modes.includes("single") && finite(profile?.single) === null) errors.push({
				level: "warning",
				message: `${label} du tir simple non renseignée.`
			});
		};
		if ([
			"chamber",
			"internal",
			"detachable"
		].includes(physicalFeed)) validateConsumption(weapon.ammunitionConsumption ?? {}, "Consommation de munitions");
		const energyBlade = family === "martialTechnoBlade" && ["vibratoryMaterial", "retractableConductor"].includes(String(weapon.technoBladeVariant ?? ""));
		if (["energy", "hybrid"].includes(weapon.feedKind) && !energyBlade) validateConsumption(weapon.energyConsumption ?? {}, "Consommation de CE");
		if (energyBlade && !(finite(weapon.activationCostCe) ?? 0)) errors.push({
			level: "warning",
			message: "Coût d’activation de la techno-lame en CE non renseigné."
		});
	}
	if (["armor", "equipment"].includes(item.type) && supply.feedKind) {
		if ([
			"internal",
			"detachable",
			"hybrid"
		].includes(supply.feedKind)) {
			if (!String(supply.chamberId ?? "").trim()) errors.push({
				level: "error",
				message: "Identifiant de chambre requis pour cette alimentation."
			});
			if (!String(supply.pressureClass ?? "").trim()) errors.push({
				level: "error",
				message: "Classe de pression ou d’énergie requise."
			});
			if (!(finite(supply.capacity) ?? 0)) errors.push({
				level: "error",
				message: "Capacité positive requise pour cette alimentation."
			});
		}
		if (["detachable", "hybrid"].includes(supply.feedKind) && !String(supply.feedInterface ?? "").trim()) errors.push({
			level: "error",
			message: "Interface de chargeur requise pour une alimentation détachable."
		});
		const loaded = Array.from(supply.loadSequence ?? []).reduce((sum, segment) => sum + Math.max(0, Number(segment.quantity)), 0);
		if (finite(supply.capacity) !== null && loaded > Number(supply.capacity)) errors.push({
			level: "error",
			message: `Séquence interne surchargée : ${loaded}/${supply.capacity}.`
		});
		const chamber = Array.from(supply.chamberLoad ?? []);
		if (!supply.chamberSeparate && chamber.length || chamber.length > 1 || chamber.some((segment) => Number(segment.quantity) !== 1)) errors.push({
			level: "error",
			message: "Chambre séparée invalide : au plus une munition, uniquement si la source prévoit ce suivi."
		});
	}
	if (item.type === "ammunition" && item.system.catalog?.kind !== "ammunition-variant" && !item.system.catalog?.cartridge?.compatible) {
		const ammo = item.system.ammunitionProfile ?? {};
		if (!String(ammo.chamberId ?? "").trim()) errors.push({
			level: "warning",
			message: "Munition inutilisable tant que son identifiant de chambre manque."
		});
		if (!String(ammo.pressureClass ?? "").trim()) errors.push({
			level: "warning",
			message: "Classe de pression ou d’énergie non renseignée."
		});
	}
	if (item.type === "container" && item.system.containerKind === "magazine") {
		const magazine = item.system.magazineProfile ?? {};
		for (const [key, label] of [
			["chamberId", "chambre"],
			["pressureClass", "classe de pression ou d’énergie"],
			["interfaceId", "interface"]
		]) if (!String(magazine[key] ?? "").trim()) errors.push({
			level: "error",
			message: `Chargeur incomplet : ${label} requise.`
		});
		if (!(finite(magazine.capacity) ?? 0)) errors.push({
			level: "error",
			message: "Chargeur incomplet : capacité positive requise."
		});
	}
	errors.push(...boundedPair(durability.structureCurrent, durability.structureMaximum, "Structure"), ...boundedPair(protection.barrierCurrent, protection.barrierMaximum, "Réserve de Barrière"), ...item.type === "weapon" || energy.kind === "pranaCrystal" ? [] : boundedPair(energy.current, energy.maximum, "Charge énergétique"), ...boundedPair(energy.heatCurrent, energy.heatMaximum, "Chaleur énergétique"), ...boundedPair(durability.heatCurrent, durability.heatMaximum, "Chaleur matérielle"));
	if (finite(durability.breakingThreshold) !== null && finite(durability.structureMaximum) !== null && Number(durability.breakingThreshold) > Number(durability.structureMaximum)) errors.push({
		level: "error",
		message: "Le Seuil de brisure dépasse les PV structurels maximaux."
	});
	if (finite(durability.reliability) !== null && (!Number.isSafeInteger(Number(durability.reliability)) || Number(durability.reliability) > 5)) errors.push({
		level: "error",
		message: "La Fiabilité doit être un entier de 0 à 5."
	});
	if (energy.kind && energy.kind !== "pranaCrystal" && item.type !== "weapon" && !String(energy.format ?? "").trim() && energy.kind !== "generator") errors.push({
		level: "warning",
		message: "Format énergétique non renseigné : raccordement impossible."
	});
	if (item.type === "resource" && item.system.currencyProfile?.physicalCash) {
		const currency = item.system.currencyProfile;
		if (!String(currency.currencyId ?? "").trim()) errors.push({
			level: "error",
			message: "La monnaie physique exige un identifiant de devise."
		});
		if (!(finite(currency.denomination) ?? 0)) errors.push({
			level: "error",
			message: "La valeur faciale doit être strictement positive."
		});
	}
	if (item.type === "consumable") {
		const consumable = item.system.consumableProfile ?? {};
		if (finite(consumable.usesPerUnit) !== null && (!Number.isSafeInteger(Number(consumable.usesPerUnit)) || Number(consumable.usesPerUnit) < 1)) errors.push({
			level: "error",
			message: "Les usages par unité doivent être un entier positif."
		});
		errors.push(...boundedPair(consumable.bufferCurrent, consumable.bufferMaximum, "Tampon énergétique"));
		if ([
			"grenade",
			"mine",
			"charge"
		].includes(consumable.kind) && !String(consumable.activation ?? "").trim()) errors.push({
			level: "warning",
			message: "Le mode d’amorçage ou d’activation n’est pas renseigné."
		});
	}
	return errors;
}
function ammunitionCompatibility(ammunition, target) {
	if (ammunition.type !== "ammunition") return ["L’Item choisi n’est pas une munition."];
	const ammo = ammunition.system.ammunitionProfile ?? {};
	const targetProfile = target.type === "container" && target.system.containerKind === "magazine" ? target.system.magazineProfile ?? {} : target.system.weaponProfile ?? target.system.supplyProfile ?? {};
	const allowedFamilies = Array.from(targetProfile.ammunitionFamilyIds ?? [], String);
	const ammunitionFamily = String(ammo.familyId ?? ammo.family ?? "");
	if (allowedFamilies.length && (!ammunitionFamily || !allowedFamilies.includes(ammunitionFamily))) return [`Famille de munition incompatible : ${ammunitionFamily || "non renseignée"}.`];
	if (!targetProfile.chamberId) return ["La cible ne possède aucun identifiant de chambre exploitable."];
	const errors = [];
	if (!ammo.chamberId || ammo.chamberId !== targetProfile.chamberId) errors.push(`Chambre incompatible : ${ammo.chamberId || "non renseignée"} / ${targetProfile.chamberId}.`);
	if (!ammo.pressureClass || !targetProfile.pressureClass || ammo.pressureClass !== targetProfile.pressureClass) errors.push(`Classe de pression ou d’énergie incompatible : ${ammo.pressureClass || "non renseignée"} / ${targetProfile.pressureClass || "non renseignée"}.`);
	return errors;
}
function magazineCompatibility(magazine, weapon) {
	if (magazine.type !== "container" || magazine.system.containerKind !== "magazine") return ["L’Item choisi n’est pas un chargeur détachable."];
	if (![
		"weapon",
		"armor",
		"equipment"
	].includes(weapon.type)) return ["L’hôte choisi ne reçoit pas ce type de chargeur."];
	const magazineProfile = magazine.system.magazineProfile ?? {};
	const weaponProfile = weapon.system.weaponProfile ?? weapon.system.supplyProfile ?? {};
	const errors = [];
	if (physicalFeedKind(String(weaponProfile.feedKind ?? ""), String(weaponProfile.hybridPhysicalFeedKind ?? "")) !== "detachable") errors.push("L’hôte n’accepte aucun chargeur détachable.");
	for (const [magazineKey, weaponKey, label] of [
		[
			"chamberId",
			"chamberId",
			"chambre"
		],
		[
			"pressureClass",
			"pressureClass",
			"classe de pression ou d’énergie"
		],
		[
			"interfaceId",
			"feedInterface",
			"interface"
		]
	]) {
		const first = String(magazineProfile[magazineKey] ?? "");
		const second = String(weaponProfile[weaponKey] ?? "");
		if (!first || !second || first !== second) errors.push(`${label} incompatible : ${first || "non renseignée"} / ${second || "non renseignée"}.`);
	}
	return errors;
}
function energyCompatibility(source, target) {
	const from = source.system.energyProfile ?? {};
	const to = target.system.energyProfile ?? {};
	const errors = [];
	if (source.id === target.id) errors.push("Une réserve ne peut pas se recharger elle-même.");
	if (target.type === "weapon") errors.push("Une arme reçoit une batterie Item ; elle ne stocke aucun CE transféré.");
	if (to.kind === "pranaCrystal") errors.push("Un cristal de Prana n’est pas une réserve de CE.");
	if (![
		"battery",
		"generator",
		"internal"
	].includes(from.kind)) errors.push("La source ne possède aucune réserve énergétique transférable.");
	if (!to.kind) errors.push("La cible ne possède aucun profil énergétique.");
	if (!from.format || !to.format || from.format !== to.format) errors.push(`Format incompatible : ${from.format || "non renseigné"} / ${to.format || "non renseigné"}.`);
	if (to.powerClass && (!from.outputClass || from.outputClass !== to.powerClass)) errors.push(`Classe de puissance incompatible : ${from.outputClass || "sortie non renseignée"} / ${to.powerClass}.`);
	if (!(finite(from.current) ?? 0)) errors.push("La source est vide.");
	if (finite(to.maximum) === null || finite(to.current) === null) errors.push("La réserve cible est incomplète.");
	else if (Number(to.current) >= Number(to.maximum)) errors.push("La réserve cible est déjà pleine.");
	return errors;
}
/** Vérifie une source installée ; cette opération ne transfère aucun CE. */
function powerSourceCompatibility(source, weapon, items = []) {
	const native = weapon.system.catalog?.nativeCell;
	const device = !!native && ["equipment", "armor"].includes(weapon.type);
	if (weapon.type !== "weapon" && !device) return ["Aucun logement d’alimentation compatible."];
	const feed = String(weapon.system.weaponProfile?.feedKind ?? "");
	const sourceEnergy = source.system.energyProfile ?? {};
	if (sourceEnergy.kind === "pranaCrystal") {
		const errors = [];
		if (feed !== "pranaCrystal") errors.push("Cette arme ne reçoit aucun cristal de Prana.");
		if (String(weapon.system.weaponProfile?.technoBladeVariant ?? "") !== "pranaCrystal") errors.push("Seule une techno-lame à cristal reçoit cette source.");
		if (items.some((candidate) => candidate.id !== source.id && candidate.system.energyProfile?.kind === "pranaCrystal" && installedOn(candidate, weapon))) errors.push("Le logement de cristal est déjà occupé.");
		return errors;
	}
	const errors = [];
	if (sourceEnergy.kind !== "battery") errors.push("La source choisie n’est pas une batterie Item.");
	if (!device && !["energy", "hybrid"].includes(feed)) errors.push("Cette arme ne reçoit aucune batterie.");
	const targetEnergy = weapon.system.energyProfile ?? {};
	for (const [sourceValue, targetValue, label] of [[
		sourceEnergy.formatId ?? sourceEnergy.format,
		targetEnergy.formatId ?? targetEnergy.format,
		"format"
	], [
		sourceEnergy.interfaceId,
		targetEnergy.interfaceId,
		"interface"
	]]) if (!sourceValue || !targetValue || sourceValue !== targetValue) errors.push(`${label} incompatible avec le logement.`);
	const requiredClass = String(targetEnergy.powerClassId ?? targetEnergy.powerClass ?? "");
	const outputClass = String(sourceEnergy.outputClass ?? "");
	if (!requiredClass || !outputClass || requiredClass !== outputClass) errors.push(`Classe de puissance incompatible : ${outputClass || "sortie non renseignée"} / ${requiredClass || "besoin non renseigné"}.`);
	const targetTechnology = String(targetEnergy.technologyId ?? targetEnergy.technology ?? "");
	const sourceTechnology = String(sourceEnergy.technologyId ?? sourceEnergy.technology ?? "");
	if (targetTechnology && (!sourceTechnology || sourceTechnology !== targetTechnology)) errors.push(`Technologie incompatible : ${sourceTechnology || "non renseignée"} / ${targetTechnology}.`);
	const capacity = Number(device ? native.slots : weapon.system.weaponProfile?.batterySlotCount ?? 0);
	if (native?.capacity != null && sourceEnergy.maximum !== native.capacity) errors.push("Capacité nominale incompatible avec le logement.");
	const occupied = items.filter((candidate) => candidate.id !== source.id && candidate.system.energyProfile?.kind === "battery" && installedOn(candidate, weapon)).length;
	if (!Number.isSafeInteger(capacity) || capacity < 1) errors.push("Nombre de logements de batterie invalide.");
	else if (occupied >= capacity) errors.push("Tous les logements de batterie sont occupés.");
	return errors;
}
function isCarriedByBody(item, items, bodyId) {
	const visited = /* @__PURE__ */ new Set();
	let current = item;
	while (current) {
		if (visited.has(current.id)) return false;
		visited.add(current.id);
		const physical = current.system.physical ?? {};
		if (physical.equipState === "ground") return false;
		if (bodyId && physical.bodyId && physical.bodyId !== bodyId) return false;
		const reference = physical.equipState === "installed" && referenceIdentity(physical.hostRef) ? physical.hostRef : physical.containerRef;
		if (!referenceIdentity(reference)) return true;
		const parent = items.find((candidate) => referenceMatches$1(reference, candidate));
		if (!parent) return false;
		current = parent;
	}
	return true;
}
function cashSummary(items, bodyId = "") {
	const groups = /* @__PURE__ */ new Map();
	for (const item of items) {
		const currency = item.system.currencyProfile ?? {};
		if (item.type !== "resource" || currency.physicalCash !== true) continue;
		if (!isCarriedByBody(item, items, bodyId)) continue;
		if (["destroyed", "broken"].includes(item.system.physical?.condition)) continue;
		const id = String(currency.currencyId ?? "").trim();
		if (!id) continue;
		const amount = Math.max(0, Number(item.system.physical?.quantity ?? 0)) * Math.max(0, Number(currency.denomination ?? 0));
		const current = groups.get(id) ?? {
			id,
			label: String(currency.currencyLabel ?? id).trim() || id,
			amount: 0,
			itemIds: []
		};
		current.amount = Number((current.amount + amount).toPrecision(12));
		current.itemIds.push(item.id);
		groups.set(id, current);
	}
	return Array.from(groups.values()).sort((first, second) => first.label.localeCompare(second.label, "fr", { sensitivity: "base" }));
}
/** Reorders presentation rows only. Physical truth remains containerRef/hostRef. */
function nestInstalledRows(incoming, items) {
	const byId = new Map(items.map((item) => [item.id, item]));
	const inputRows = new Map(incoming.map((row) => [row.id, row]));
	const parent = /* @__PURE__ */ new Map();
	for (const row of incoming) {
		const item = byId.get(row.id);
		const host = item && item.system.physical?.equipState === "installed" ? items.find((candidate) => referenceMatches$1(item.system.physical?.hostRef, candidate)) : null;
		parent.set(row.id, host?.id ?? row.parentId ?? null);
	}
	const children = /* @__PURE__ */ new Map();
	for (const row of incoming) {
		const parentId = parent.get(row.id) ?? null;
		const list = children.get(parentId) ?? [];
		list.push(row.id);
		children.set(parentId, list);
	}
	for (const list of children.values()) list.sort((firstId, secondId) => {
		const first = byId.get(firstId);
		const second = byId.get(secondId);
		return Number(first.system.ammunitionProfile?.loadOrder ?? 0) - Number(second.system.ammunitionProfile?.loadOrder ?? 0) || first.name.localeCompare(second.name, "fr");
	});
	const output = [];
	const visited = /* @__PURE__ */ new Set();
	const append = (id, depth) => {
		if (visited.has(id)) return;
		visited.add(id);
		const row = inputRows.get(id);
		if (!row) return;
		output.push({
			...row,
			depth,
			parentId: parent.get(id) ?? null
		});
		for (const child of children.get(id) ?? []) append(child, depth + 1);
	};
	for (const id of children.get(null) ?? []) append(id, 0);
	for (const row of incoming) append(row.id, 0);
	return output;
}
function materialStatus(item, items) {
	const status = [];
	const durability = item.system.physical?.durability ?? {};
	const weapon = item.system.weaponProfile ?? {};
	const supply = item.system.supplyProfile ?? {};
	const feed = item.type === "weapon" ? weapon : supply;
	const physicalFeed = item.type === "weapon" ? physicalFeedKind(String(weapon.feedKind ?? ""), String(weapon.hybridPhysicalFeedKind ?? "")) : supply.feedKind === "hybrid" ? "internal" : String(supply.feedKind ?? "");
	if ([
		"weapon",
		"armor",
		"equipment"
	].includes(item.type) && physicalFeed === "internal") {
		const loaded = Array.from(feed.loadSequence ?? []).reduce((sum, segment) => sum + Number(segment.quantity ?? 0), 0);
		status.push(`Magasin interne : ${loaded}/${item.type === "weapon" ? weapon.internalCapacity ?? "?" : feed.capacity ?? "?"}`);
	}
	if ([
		"weapon",
		"armor",
		"equipment"
	].includes(item.type) && (physicalFeed === "chamber" || feed.chamberSeparate)) {
		const chamber = Array.from(feed.chamberLoad ?? []);
		status.push(chamber.length ? `Chambre : ${chamber[0]?.ammunitionRef?.labelSnapshot || "munition chargée"}` : "Chambre vide");
	}
	if ([
		"weapon",
		"armor",
		"equipment"
	].includes(item.type) && physicalFeed === "detachable") {
		const magazine = items.find((candidate) => candidate.type === "container" && candidate.system.containerKind === "magazine" && installedOn(candidate, item));
		status.push(magazine ? `Chargeur : ${magazine.name}` : "Chargeur vide");
	}
	const energy = item.system.energyProfile ?? {};
	if (item.type === "weapon" && ["energy", "hybrid"].includes(weapon.feedKind)) {
		const batteries = items.filter((candidate) => candidate.system.energyProfile?.kind === "battery" && installedOn(candidate, item));
		status.push(batteries.length ? `Batterie : ${batteries.map((battery) => `${battery.name} (${battery.system.energyProfile?.current ?? "?"}/${battery.system.energyProfile?.maximum ?? "?"} CE)`).join(", ")}` : "Aucune batterie installée");
	} else if (item.type === "weapon" && weapon.feedKind === "pranaCrystal") {
		const crystal = items.find((candidate) => candidate.system.energyProfile?.kind === "pranaCrystal" && installedOn(candidate, item));
		status.push(crystal ? `Cristal de Prana : ${crystal.name} · ${crystal.system.attunement?.state === "attuned" ? crystal.system.attunement?.colorId || "accordé" : "incolore, non accordé"}` : "Aucun cristal de Prana installé");
	} else if (energy.kind === "pranaCrystal") status.push(`Cristal de Prana : ${item.system.attunement?.state === "attuned" ? item.system.attunement?.colorId || "accordé" : "incolore, non accordé"}`);
	else if (energy.kind && item.type !== "weapon") status.push(`Énergie : ${energy.current ?? "?"}/${energy.maximum ?? "?"} CE`);
	const charges = item.system.physical?.charges ?? {};
	if (charges.current !== null && charges.current !== void 0) status.push(`Usages : ${charges.current}/${charges.maximum ?? "?"}`);
	if (finite(durability.structureCurrent) !== null || finite(durability.structureMaximum) !== null) status.push(`Structure : ${durability.structureCurrent ?? "?"}/${durability.structureMaximum ?? "?"} PV`);
	if (finite(durability.reliability) !== null) status.push(`Fiabilité : ${durability.reliability}/5`);
	if (item.type === "container" && item.system.containerKind === "magazine") {
		const loaded = items.filter((candidate) => candidate.type === "ammunition" && referenceMatches$1(candidate.system.physical?.containerRef, item)).reduce((sum, candidate) => sum + Number(candidate.system.physical?.quantity ?? 0), 0);
		status.push(`Munitions : ${loaded}/${item.system.magazineProfile?.capacity ?? "?"}`);
	}
	return status;
}
function hostPortSummary(items, host) {
	const profile = host.system.physical?.equipmentProfile ?? {};
	const usage = technicalUsage(items, host);
	return Object.entries(profile.providedSlots ?? {}).filter(([, value]) => Number(value) > 0).map(([key, value]) => {
		const installed = items.filter((item) => installedOn(item, host) && Number(item.system.physical?.equipmentProfile?.requiredSlots?.[key] ?? 0) > 0);
		return {
			key,
			label: TECHNICAL_SLOTS[key] ?? key,
			capacity: Number(value),
			used: Number(usage[key] ?? 0),
			free: Math.max(0, Number(value) - Number(usage[key] ?? 0)),
			installed
		};
	});
}
function loadSequenceQuantity(sequence) {
	return sequence.reduce((sum, segment) => sum + Math.max(0, Number(segment.quantity ?? 0)), 0);
}
function assertAmmunitionLoad(ammunition, target, requested, items, location = "magazine") {
	if (!Number.isSafeInteger(requested) || requested <= 0 || requested > Number(ammunition.system.physical?.quantity) || target.system.physical?.quantity !== 1) throw Error("Quantité de chargement invalide.");
	const errors = ammunitionCompatibility(ammunition, target);
	if (errors.length) throw Error(errors.join(" "));
	if ([
		"weapon",
		"armor",
		"equipment"
	].includes(target.type)) {
		const profileKey = target.type === "weapon" ? "weaponProfile" : "supplyProfile";
		const profile = target.system[profileKey] ?? {};
		const physicalFeed = target.type === "weapon" ? physicalFeedKind(String(profile.feedKind ?? ""), String(profile.hybridPhysicalFeedKind ?? "")) : profile.feedKind === "hybrid" ? "internal" : String(profile.feedKind ?? "");
		if (!["chamber", "internal"].includes(physicalFeed)) throw new Error("Cet objet ne possède ni chambre ni magasin interne.");
		const sequenceKey = location === "chamber" ? "chamberLoad" : "loadSequence";
		const sequence = JSON.parse(JSON.stringify(Array.from(profile[sequenceKey] ?? [])));
		if (location === "chamber") {
			if (physicalFeed !== "chamber" && !profile.chamberSeparate) throw new Error("Cet objet ne suit pas une chambre séparée.");
			if (requested !== 1 || sequence.length) throw new Error("La chambre accepte exactement une munition et doit être vide.");
		} else {
			if (physicalFeed !== "internal") throw new Error("Cette alimentation ne possède aucun magasin interne.");
			const capacity = Number(target.type === "weapon" ? profile.internalCapacity ?? 0 : profile.capacity ?? 0);
			if (!Number.isSafeInteger(capacity) || capacity <= 0) throw new Error("Capacité interne invalide.");
			if (loadSequenceQuantity(sequence) + requested > capacity) throw new Error(`Chargement refusé : ${loadSequenceQuantity(sequence)} déjà chargé(s), ${capacity} place(s).`);
		}
		return {
			sequence,
			profileKey,
			sequenceKey
		};
	}
	if (target.type !== "container" || target.system.containerKind !== "magazine") throw Error("Cible de chargement invalide.");
	if (ammunition.system.physical?.containerRef?.uuid || ammunition.system.physical?.containerRef?.relisId) throw new Error("Sortir d’abord la pile de munitions de son conteneur avant de charger ce chargeur.");
	const loaded = magazineContents(items, target).reduce((sum, item) => sum + Number(item.system.physical?.quantity ?? 0), 0);
	const capacity = Number(target.system.magazineProfile?.capacity ?? 0);
	if (!Number.isSafeInteger(capacity) || capacity <= 0) throw new Error("Capacité du chargeur invalide.");
	if (loaded + requested > capacity) throw new Error(`Chargeur plein : ${loaded} munition(s), ${capacity} place(s).`);
	return null;
}
function magazineContents(snapshots, target) {
	return snapshots.filter((item) => item.type === "ammunition" && (item.system.physical?.containerRef?.uuid && item.system.physical.containerRef.uuid === target.uuid || item.system.physical?.containerRef?.relisId && item.system.physical.containerRef.relisId === target.system.meta?.relisId));
}
// src/rules/equipment.ts
var EQUIPMENT_LABELS = {
	stored: "Rangé",
	carried: "Rangé",
	readied: "Préparé — mains à préciser",
	"held-one": "Tenu à une main",
	"held-two": "Tenu à deux mains",
	equipped: "Équipé",
	installed: "Installé",
	ground: "Au sol"
};
function equipmentLinked(items, itemId) {
	const item = items.find((entry) => entry.id === itemId);
	if (!item) return false;
	return Boolean(referenceIdentity(item.system.physical?.hostRef)) || items.some((entry) => entry.system.physical?.hostRef?.uuid === item.uuid && Boolean(item.uuid));
}
function unitMass(item) {
	return physicalUnitMass(item.system.physical ?? {});
}
function equipmentState(item) {
	const physical = item.system.physical ?? {};
	if (physical.equipState === "carried") return "stored";
	return physical.equipState === "readied" ? physical.hands === 2 ? "held-two" : physical.hands === 1 ? "held-one" : "readied" : physical.equipState ?? "stored";
}
function equipmentStates(item) {
	const profile = item.system.physical?.equipmentProfile ?? {};
	const family = profile.family || (item.type === "weapon" ? "manipulable" : profile.wearForm === "none" ? "manipulable" : profile.wearForm || [
		"armor",
		"equipment",
		"container"
	].includes(item.type) ? "wearable" : "resource");
	const states = family === "manipulable" ? [
		"stored",
		"held-one",
		"held-two",
		"ground"
	] : family === "wearable" ? [
		"stored",
		"equipped",
		"ground"
	] : ["stored", "ground"];
	if (item.type === "weapon" && bodySlots(profile).includes("shield") && !states.includes("equipped")) states.push("equipped");
	if (profile.installable === true || item.type === "container" && item.system.containerKind === "magazine" || ["battery", "pranaCrystal"].includes(item.system.energyProfile?.kind)) states.push("installed");
	if (!states.includes("stored")) states.unshift("stored");
	return states;
}
function ancestors(items, itemId) {
	const rows = presentInventory(items).rows;
	const result = [];
	const seen = /* @__PURE__ */ new Set([itemId]);
	let row = rows.find((entry) => entry.item.id === itemId);
	while (row?.parentId && !seen.has(row.parentId)) {
		seen.add(row.parentId);
		row = rows.find((entry) => entry.item.id === row.parentId);
		if (row) result.push(row.item);
	}
	return result;
}
function equipmentChain(items, itemId) {
	const rows = presentInventory(items).rows;
	const chain = [];
	const seen = /* @__PURE__ */ new Set();
	let invalid = false;
	let current = items.find((item) => item.id === itemId);
	while (current) {
		if (seen.has(current.id)) {
			invalid = true;
			break;
		}
		seen.add(current.id);
		chain.push(current);
		const row = rows.find((entry) => entry.item.id === current.id);
		if (row?.orphaned || row?.cyclic) invalid = true;
		const host = current.system.physical?.hostRef;
		if (referenceIdentity(host)) {
			if (row?.parentId) invalid = true;
			current = items.find((entry) => host.uuid && entry.uuid === host.uuid || host.relisId && entry.system.meta?.relisId === host.relisId);
			if (!current) invalid = true;
		} else current = row?.parentId ? items.find((entry) => entry.id === row.parentId) : void 0;
	}
	return {
		chain,
		invalid
	};
}
function equipmentBodyId(items, item) {
	const { chain, invalid } = equipmentChain(items, item.id);
	if (invalid) return "";
	return String(chain.find((entry) => entry.system.physical?.bodyId)?.system.physical.bodyId ?? "");
}
function equipmentPlan$1(items, body, request) {
	const errors = [];
	const warnings = [];
	const item = items.find((entry) => entry.id === request.itemId);
	if (!item) return {
		errors: ["Item absent."],
		warnings,
		patch: {},
		duration: "Non renseignée"
	};
	const physical = item.system.physical ?? {};
	const profile = physical.equipmentProfile ?? {};
	const state = request.state === "carried" ? "stored" : request.state;
	if (!body.id) errors.push("Corps actif introuvable.");
	const lineage = equipmentChain(items, item.id);
	const chain = lineage.chain;
	if (lineage.invalid) errors.push("Chaîne de conteneurs ou d’installation invalide.");
	const rows = presentInventory(items).rows;
	if (!equipmentStates(item).includes(state)) errors.push("État incompatible avec cet objet.");
	if (rows.some((row) => chain.some((entry) => entry.id === row.item.id) && (row.cyclic || row.orphaned))) errors.push("Localisation invalide : corriger les diagnostics.");
	if (chain.some((entry) => entry.system.physical?.accessibility === "unavailable" || ["restricted", "sealed"].includes(entry.system.accessRule) && entry.id !== item.id || (entry.flags?.relis?.inventoryTransfer?.state ?? "complete") !== "complete")) errors.push("Objet ou contenant indisponible.");
	if (chain.some((entry) => entry.system.physical?.bodyId && entry.system.physical.bodyId !== body.id)) errors.push("Objet associé à un autre corps : aucun déplacement automatique.");
	if (chain.slice(1).some((entry) => entry.system.physical?.equipState === "ground") && state !== "ground") errors.push("Reprendre d’abord le conteneur au sol ou l’hôte posé au sol.");
	if (!(Number(physical.quantity) > 0) || !Number.isFinite(Number(physical.quantity))) errors.push("Quantité invalide.");
	if (physical.unit === "count" && !Number.isInteger(Number(physical.quantity))) errors.push("Quantité comptée non entière.");
	const active = [
		"held-one",
		"held-two",
		"equipped",
		"installed"
	].includes(state);
	if (active && (Number(physical.quantity) !== 1 || physical.unit !== "count")) errors.push("Scinder une unité avant de la tenir, équiper ou installer.");
	if (active && ["broken", "destroyed"].includes(physical.condition)) errors.push("Objet brisé ou détruit.");
	if (active && profile.sizes?.length && !profile.sizes.includes(body.size)) errors.push("Taille incompatible avec le corps actif.");
	if (active && profile.natures?.length && !profile.natures.includes(body.nature)) errors.push("Nature corporelle incompatible.");
	const shield = bodySlots(profile).includes("shield");
	if (state === "equipped" && shield && profile.shieldHands == null) errors.push("Renseigner dans la fiche du bouclier les mains nécessaires selon sa source, ou choisir une prise en main explicite.");
	const hands = state === "held-two" ? 2 : state === "held-one" ? 1 : state === "equipped" && shield ? Number(profile.shieldHands ?? 0) : 0;
	const weaponProfile = item.system.weaponProfile ?? {};
	if (state === "installed" && item.system.catalog?.mountRule && !hostIsCompatible()) errors.push("Le pavois exige deux ancrages renforcés sur une exo-armure compatible.");
	function hostIsCompatible() {
		const support = items.find((t) => t.id === request.hostId);
		return support?.system.protectionProfile?.kind === "exo" && support.system.physical?.equipmentProfile?.interfaceIds?.includes("exoReinforced");
	}
	const handsMode = String(weaponProfile.handsMode ?? "");
	const weaponHands = handsMode === "natural" ? 0 : handsMode === "two" || handsMode === "mountedOrTwo" ? 2 : handsMode === "one" || handsMode === "versatile" ? 1 : Number(weaponProfile.handsRequired);
	const handsFlexible = handsMode === "versatile" || weaponProfile.handsFlexible === true;
	if (item.type === "weapon" && state.startsWith("held-") && (handsMode || weaponProfile.handsRequired != null) && (weaponHands === 2 && hands !== 2 || weaponHands === 1 && hands !== 1 && !handsFlexible)) errors.push(`Prise incompatible : ce profil exige ${weaponHands} main${weaponHands > 1 ? "s" : ""}${handsFlexible ? " au minimum" : ""}.`);
	const others = items.filter((entry) => entry.id !== item.id && (entry.system.physical?.bodyId || body.id) === body.id);
	if (state === "equipped") {
		const worn = others.filter((t) => equipmentState(t) === "equipped");
		if (item.system.catalog?.personalField && worn.some((t) => t.system.catalog?.personalField)) errors.push("Un seul champ personnel actif.");
		const plates = worn.filter((t) => occupiesBodySlot(t, "arms")), screens = worn.filter((t) => t.system.catalog?.forearm && occupiesBodySlot(t, "bracelet"));
		if (item.system.catalog?.forearm && bodySlots(profile).includes("bracelet") && plates.length || bodySlots(profile).includes("arms") && screens.length) errors.push("Avant-bras déjà protégé. Libérez le bras avant de fixer un écran ou une plaque.");
	}
	const usedHands = others.reduce((sum, entry) => sum + (equipmentState(entry) === "held-two" ? 2 : equipmentState(entry) === "held-one" ? 1 : equipmentState(entry) === "equipped" ? Number(entry.system.physical?.hands ?? 0) : 0), 0);
	if (hands && others.some((entry) => equipmentState(entry) === "readied")) errors.push("Préciser d’abord les mains des objets anciennement préparés.");
	if (hands && (body.carrying?.hands == null || !Number.isInteger(Number(body.carrying.hands)) || Number(body.carrying.hands) < 0)) errors.push("Nombre de mains utilisables non renseigné pour ce corps.");
	else if (hands && usedHands + hands > Number(body.carrying?.hands)) errors.push("Mains utilisables insuffisantes.");
	if (active) errors.push(...slotProfileErrors(profile, item.type));
	if (state === "equipped" || state.startsWith("held-") && bodySlots(profile).includes("shield")) {
		if (others.some((entry) => equipmentState(entry) === "equipped" && legacySlot(entry.system.physical?.equipmentProfile ?? {}))) errors.push("Reconfigurer les anciens emplacements des autres objets équipés avant d’équiper une nouvelle pièce.");
		if (legacySlot(profile)) errors.push("Ancien emplacement corporel à reconfigurer dans la fiche Item.");
		for (const key of bodySlots(profile)) {
			const conflicts = others.filter((entry) => occupiesBodySlot(entry, key));
			const capacity = bodySlotCapacity(key, body.carrying);
			const used = conflicts.reduce((sum, entry) => sum + slotCost(entry.system.physical?.equipmentProfile ?? {}, key), 0);
			if (used + slotCost(profile, key) > capacity) errors.push(`${BODY_SLOTS[key] ?? key} : emplacement occupé, ${used}/${capacity} place(s), par ${conflicts.map((entry) => entry.name).join(", ") || "aucun objet (capacité nulle)"}.`);
		}
		if (legacySlot(profile) && others.some((entry) => equipmentState(entry) === "equipped" && legacySlot(entry.system.physical?.equipmentProfile ?? {}) === legacySlot(profile))) errors.push("Ancien emplacement d’équipement déjà occupé.");
	}
	const host = items.find((entry) => entry.id === request.hostId);
	if (state === "installed") {
		if (!host || host.id === item.id) errors.push("Hôte d’installation invalide.");
		else {
			if (Number(host.system.physical?.quantity) !== 1 || host.system.physical?.unit !== "count") errors.push("L’hôte doit être un exemplaire unique compté.");
			const hostLineage = equipmentChain(items, host.id);
			if (hostLineage.invalid || hostLineage.chain.some((entry) => entry.id === item.id)) errors.push("Cycle ou chaîne d’installation invalide.");
			const hostChain = hostLineage.chain;
			if (hostChain.some((entry) => ancestors(items, entry.id).length > 0)) errors.push("Sortir l’hôte de son conteneur avant l’installation.");
			if (hostChain.some((entry) => entry.system.physical?.equipState === "ground" || entry.system.physical?.bodyId && entry.system.physical.bodyId !== body.id || entry.system.physical?.accessibility === "unavailable" || entry.id !== host.id && ["restricted", "sealed"].includes(entry.system.accessRule))) errors.push("Hôte hors de portée du corps actif.");
			if (host.system.physical?.accessibility === "unavailable" || (host.flags?.relis?.inventoryTransfer?.state ?? "complete") !== "complete") errors.push("Hôte indisponible.");
			if (host.system.physical?.bodyId && host.system.physical.bodyId !== body.id) errors.push("Hôte sur un autre corps.");
			if (profile.hostTypes?.length && !profile.hostTypes.includes(host.type)) errors.push("Type d’hôte incompatible.");
			const hostProfile = host.system.physical?.equipmentProfile ?? {};
			for (const [requirements, hostValue, label] of [
				[
					profile.compatibleFamilies,
					host.system.weaponProfile?.family || host.system.protectionProfile?.kind || hostProfile.functionalCategory,
					"famille fonctionnelle"
				],
				[
					profile.compatibleSizes,
					hostProfile.technicalSize,
					"gabarit"
				],
				[
					profile.compatibleTechnologies,
					hostProfile.technology,
					"technologie"
				]
			]) if (Array.isArray(requirements) && requirements.length > 0 && (!hostValue || !requirements.includes(hostValue))) errors.push(`Compatibilité de ${label} absente : ${hostValue || "profil d’hôte non renseigné"}.`);
			if (Array.isArray(profile.compatibleInterfaces) && profile.compatibleInterfaces.length) {
				const hostInterfaces = Array.from(hostProfile.interfaceIds ?? [], String);
				if (!profile.compatibleInterfaces.some((value) => hostInterfaces.includes(value))) errors.push("Aucune interface technique compatible avec cet hôte.");
			}
			if (item.type === "container" && item.system.containerKind === "magazine") {
				errors.push(...magazineCompatibility(item, host));
				if (items.some((other) => other.id !== item.id && other.type === "container" && other.system.containerKind === "magazine" && installedOn(other, host))) errors.push("Un chargeur est déjà installé. Retirez-le avant de le remplacer.");
			}
			if (["battery", "pranaCrystal"].includes(item.system.energyProfile?.kind)) errors.push(...powerSourceCompatibility(item, host, items));
			errors.push(...installationSlotErrors(items, item, host));
		}
	}
	if (active && !profile.sizes?.length && !profile.natures?.length) warnings.push("Aucune restriction corporelle déclarée : compatibilité à vérifier selon la source.");
	if (equipmentState(item) === "installed" && state === "stored") warnings.push("L’objet sera détaché de son hôte et rangé dans l’inventaire principal.");
	if (active && !profile.duration) warnings.push("Temps et aide nécessaires à arbitrer selon la règle ou le MJ.");
	const patch = {
		"system.physical.equipState": state.startsWith("held-") ? "readied" : state,
		"system.physical.hands": hands,
		"system.physical.bodyId": state === "ground" || state === "installed" ? "" : body.id,
		"system.physical.hostRef": state === "installed" && host ? {
			...initialReference(),
			uuid: host.uuid,
			relisId: host.system.meta?.relisId ?? "",
			type: host.type,
			documentName: "Item",
			state: "resolved",
			labelSnapshot: host.name
		} : initialReference()
	};
	if (state !== "stored") {
		patch["system.physical.containerRef"] = initialReference();
		patch["system.physical.locationKey"] = state === "ground" ? "ground" : "body";
	}
	if (state === "stored" && !referenceIdentity(physical.containerRef)) patch["system.physical.locationKey"] = "actor-cargo";
	if (state !== "stored" && ancestors(items, item.id).length) warnings.push("L’objet sera sorti de son conteneur ; aucun autre objet ne sera déplacé.");
	return {
		errors,
		warnings,
		patch,
		duration: String(profile.duration || "Non renseignée")
	};
}
function carriedMass(items, body) {
	let mass = 0;
	let missing = 0;
	for (const item of items) {
		const { chain, invalid } = equipmentChain(items, item.id);
		if (chain.some((entry) => entry.system.physical?.equipState === "ground" || entry.system.physical?.bodyId && entry.system.physical.bodyId !== body.id)) continue;
		if (invalid) {
			missing++;
			continue;
		}
		const p = item.system.physical ?? {};
		const quantity = Number(p.quantity);
		const each = unitMass(item);
		const ammunitionMass = internalAmmunitionMass(item);
		if (each == null || ammunitionMass == null || !Number.isFinite(Number(each)) || Number(each) < 0 || !Number.isFinite(quantity) || quantity < 0) missing++;
		else mass += Number(each) * quantity + ammunitionMass;
	}
	mass = Math.round(mass * 1e6) / 1e6;
	const loaded = Number(body.carrying?.loaded);
	const overloaded = Number(body.carrying?.overloaded);
	const defined = Number.isFinite(loaded) && loaded > 0 && Number.isFinite(overloaded) && overloaded > loaded;
	return {
		mass,
		missing,
		defined,
		loaded,
		overloaded,
		status: !defined ? "Seuils non renseignés" : mass >= overloaded ? "Surchargé" : mass >= loaded ? "Chargé" : missing ? "Charge incomplète" : "Charge normale",
		meterValue: defined ? Math.min(mass, overloaded) : 0,
		percent: defined ? Math.min(100, mass / overloaded * 100) : 0,
		marker: defined ? loaded / overloaded * 100 : 0
	};
}
function projectEquipment(items, body, requests, assisted = false) {
	const projected = JSON.parse(JSON.stringify(items));
	const rows = [];
	const duplicate = /* @__PURE__ */ new Set();
	const ordered = [...requests].sort((a, b) => Number([
		"equipped",
		"held-one",
		"held-two",
		"installed"
	].includes(a.state)) - Number([
		"equipped",
		"held-one",
		"held-two",
		"installed"
	].includes(b.state)));
	for (const request of ordered) {
		const plan = equipmentPlan$1(projected, body, request);
		if (duplicate.has(request.itemId)) plan.errors.push("Item répété dans l’ensemble.");
		duplicate.add(request.itemId);
		rows.push({
			request,
			name: items.find((item) => item.id === request.itemId)?.name ?? "Item absent",
			...plan
		});
		if (!plan.errors.length) {
			const item = projected.find((entry) => entry.id === request.itemId);
			for (const [path, value] of Object.entries(plan.patch)) item.system.physical[path.slice(16)] = value;
		}
	}
	const failed = rows.some((row) => row.errors.length);
	return {
		rows,
		updates: failed && !assisted ? [] : rows.filter((row) => !row.errors.length).map((row) => ({
			_id: row.request.itemId,
			...row.patch
		})),
		mass: carriedMass(failed && !assisted ? items : projected, body),
		failed
	};
}
function equipmentFailureMessage(preview) {
	const reasons = preview.rows.filter((row) => row.errors.length).map((row) => `${row.name} : ${row.errors.join(" ")}`);
	return reasons.length ? `Équipement refusé — ${reasons.join(" · ")}` : "Aucun changement d’équipement applicable.";
}
var illustrations_default = {
	hashes: {
		"ancestries/ancestry-beastkin-bear.webp": "bcc28720b08cdfd8d9673dd996ba2cca3826340fe88d2a8dc14c19b7180401e0",
		"ancestries/ancestry-beastkin-cat.webp": "270263931613645680df4c54ec2619e521d4925d617abeefc364b9b42387bb89",
		"ancestries/ancestry-beastkin-dog.webp": "83a6bcd9534be96993a4f314ae11ae12876bfd02cf9aace0824e6c4f3a202626",
		"ancestries/ancestry-beastkin-feline.webp": "0540b6c5a0e5755b97d4fa8d3693fa183835c0ebc2be49a3c4350ab2ac21281a",
		"ancestries/ancestry-beastkin-fox.webp": "ccbf271438785b62987b632140d53f2f20e592d9b729819b88247b0e7e145b81",
		"ancestries/ancestry-beastkin-lizard.webp": "2cfba753cf495c3154a9af7ced6449eec83c33d5dcb1e5d39f4cdf719e1fad79",
		"ancestries/ancestry-beastkin-mouse.webp": "7f108fb824393749169d4f114c21d4ed4c64a629641a0313dd1541c26262c0f1",
		"ancestries/ancestry-beastkin-wolf.webp": "b4b74a1f6ddf5fe5fa043efaae6ab11d1fd53e747bdbd9b762d4f63f6a022610",
		"ancestries/ancestry-dwarf.webp": "1beefce302c571fc30a52496c1680dae2fcc324d643f2bcc77c8873958cb3907",
		"ancestries/ancestry-elf.webp": "7a42ea5f5e2d34410c04dd7d3737c2e352be04ec0e9b302b15628731869e5e69",
		"ancestries/ancestry-elman.webp": "e9ff8dc4686bdf03edea1784598165e86a1853fd9866437765a650489e90feef",
		"ancestries/ancestry-esman.webp": "81125a3675312ece0e28635af93c1635bc3f09f462e7a6c7147622bb9f474851",
		"ancestries/ancestry-gnome.webp": "fb9f9f4fedf8f815bcf2c80ce7d839726db4edb1137cfc0241a42253f72bdeb7",
		"ancestries/ancestry-half-beastkin-cat.webp": "2d07571c7a6f561d50f956a50928388ba5d6256051ed6ec83139660a4824cbd4",
		"ancestries/ancestry-half-beastkin-dog.webp": "66cedab130bdb2c3b8583f76303c6fe9b8019fe0a9f973640820131114ae4cd2",
		"ancestries/ancestry-half-beastkin-feline.webp": "612961b2308bea9602c7a056e8f058ed9b17ea4de0886ad7aa8297774ba6e622",
		"ancestries/ancestry-half-beastkin-fox.webp": "5403cc7a7f425e421084b95e8c53a8d1ade93a6d72bc8be2b12d7dbbb427abc9",
		"ancestries/ancestry-human.webp": "a81cba9b89a3e40a253cdcf880bf462bdab8a36eeb839b47247ea87e3552a1b1",
		"defaults/relis-action.svg": "945b24b35ae66bb1a5ec1d3b2705b2fc85eafb372e0e4c812d5dd8a0ddf79a2c",
		"defaults/relis-advantage.svg": "4992a91d5748d912b293c2aa513298e5a55431057fd1756b4a1479b86b254506",
		"defaults/relis-ammunition.svg": "f2fff633dd8666d237e7da607847bbbe4074cf541ce030a2173e250032cf40c2",
		"defaults/relis-ancestry.svg": "497359da9aff1d10146f21a9a9ca40b51db6315b54ef545df08d33acda0e504e",
		"defaults/relis-armor.svg": "a12b21f1b59dbb71a2db88191e54f77ca05f7c52b36d70bc0e594bf9e07201ed",
		"defaults/relis-consumable.svg": "0f56f016bcdd9345ba38dbfaa867a71006aa2507ff5eb66dedea41c0366ea8d9",
		"defaults/relis-container.svg": "007888e60767168fd3e8356d8f64acf0e27372ce74e3d2209a1745a99b151c97",
		"defaults/relis-drawback.svg": "7e32986c0b9ea3bcea86ca44b892b5e7ca93ba1a64f946bcfb5a5819458c5672",
		"defaults/relis-equipment.svg": "e18ff385626e22c9511cfe16c299679c342436c9b370952fa21ad7ef0408d28f",
		"defaults/relis-origin.svg": "63e7d3e9fe8bb65dc3e98cbbaddb45ce1f34d6f4a4c8d5360561e373812e580e",
		"defaults/relis-path.svg": "e721e4de84aeda803d1065622182bdda2d8f0f370a87262a13948d2ea7d63d6c",
		"defaults/relis-post.svg": "cd76e3e6d3a078b40a0bd6fd681598642ad6c7ef2bdaff645a35a34afc24171f",
		"defaults/relis-power.svg": "5ec3f8fdd43eb5359706d17bdd9f2e931e993829c1a09e421d4946a66636b0b1",
		"defaults/relis-profile.svg": "1fa57c9a7d7e0060556b13f9d0f5f0d04476034d07457895e517428238cd2b60",
		"defaults/relis-resource.svg": "641326c6e178bb22ae377c977435efcae750891441a13e43fc730f2fd95c18cd",
		"defaults/relis-specialization.svg": "b30eae73304b2a6dd73b7086c2df0cf2e23f20c491c6f4a5f05ad0edec987397",
		"defaults/relis-talent.svg": "2e1c113cb05c9e09d30af0d470809633ddd886500a3700ddc6eef65dffb47f31",
		"defaults/relis-weapon.svg": "e4b9f4ead83d837eefae40f9b1fbd1e3295f805852e467d788b9242ab8d1c464",
		"items/weapons/weapon-revolver.webp": "772cc65f5184de12546c25ef5d3d1f12f18feb670ec838c11337b9488736ea4a",
		"spells/flux/spell-flux-cisaillement-de-flux.webp": "3149179d5a4b155c11c360d6a199757e25885d2608b86220bdd36fe13db5c2bc",
		"spells/mana/spell-mana-trait-de-mana.webp": "f3fe6bb33b298985d6f276733c83ec9e24ad7edb31d2c6cabe0ad3432f5688a3",
		"spells/prana/spell-prana-impact-pranique.webp": "da0b9a2b30e254120ae09660cdc672df0a44125bbe6f8ce317fadadef7803f37",
		"talents/talent-shooting.webp": "f81f3b339ed68d55ac9d7219da3249fa9c86cd96d39ddf427bdab46bff12fbde"
	},
	images: {
		"CRE-ANC-001-HUMAIN": "ancestries/ancestry-human.webp",
		"CRE-ANC-002-ELMAN": "ancestries/ancestry-elman.webp",
		"CRE-ANC-003-BEASTKIN-RENARD": "ancestries/ancestry-beastkin-fox.webp",
		"CRE-ANC-004-BEASTKIN-CHAT": "ancestries/ancestry-beastkin-cat.webp",
		"CRE-ANC-005-BEASTKIN-FELIN": "ancestries/ancestry-beastkin-feline.webp",
		"CRE-ANC-006-BEASTKIN-CHIEN": "ancestries/ancestry-beastkin-dog.webp",
		"CRE-ANC-007-BEASTKIN-LOUP": "ancestries/ancestry-beastkin-wolf.webp",
		"CRE-ANC-008-BEASTKIN-LEZARD": "ancestries/ancestry-beastkin-lizard.webp",
		"CRE-ANC-009-BEASTKIN-OURS": "ancestries/ancestry-beastkin-bear.webp",
		"CRE-ANC-010-BEASTKIN-SOURIS": "ancestries/ancestry-beastkin-mouse.webp",
		"CRE-ANC-012-ELFE": "ancestries/ancestry-elf.webp",
		"CRE-ANC-014-NAIN": "ancestries/ancestry-dwarf.webp",
		"CRE-ANC-016-GNOME": "ancestries/ancestry-gnome.webp",
		"CRE-ANC-019-ESMAN": "ancestries/ancestry-esman.webp",
		"CRE-ANC-020-DEMI-BEASTKIN-RENARD": "ancestries/ancestry-half-beastkin-fox.webp",
		"CRE-ANC-021-DEMI-BEASTKIN-CHAT": "ancestries/ancestry-half-beastkin-cat.webp",
		"CRE-ANC-022-DEMI-BEASTKIN-FELIN": "ancestries/ancestry-half-beastkin-feline.webp",
		"CRE-ANC-023-DEMI-BEASTKIN-CHIEN": "ancestries/ancestry-half-beastkin-dog.webp",
		"FLX-0-01": "spells/flux/spell-flux-cisaillement-de-flux.webp",
		"MAN-0-01": "spells/mana/spell-mana-trait-de-mana.webp",
		"MAT-WPN-034-REVOLVER-DE-CAMPAGNE": "items/weapons/weapon-revolver.webp",
		"PRA-0-01": "spells/prana/spell-prana-impact-pranique.webp",
		"PRO-TAL-CMP-TIR-071": "talents/talent-shooting.webp",
		"PRO-TAL-CMP-TIR-072": "talents/talent-shooting.webp",
		"PRO-TAL-CMP-TIR-073": "talents/talent-shooting.webp",
		"PRO-TAL-CMP-TIR-074": "talents/talent-shooting.webp",
		"PRO-TAL-CMP-TIR-075": "talents/talent-shooting.webp",
		"PRO-TAL-CMP-TIR-076": "talents/talent-shooting.webp",
		"PRO-TAL-CMP-TIR-077": "talents/talent-shooting.webp",
		"PRO-TAL-CMP-TIR-078": "talents/talent-shooting.webp",
		"PRO-TAL-CMP-TIR-079": "talents/talent-shooting.webp",
		"PRO-TAL-CMP-TIR-080": "talents/talent-shooting.webp"
	},
	defaults: {
		"action": "defaults/relis-action.svg",
		"advantage": "defaults/relis-advantage.svg",
		"ammunition": "defaults/relis-ammunition.svg",
		"ancestry": "defaults/relis-ancestry.svg",
		"armor": "defaults/relis-armor.svg",
		"consumable": "defaults/relis-consumable.svg",
		"container": "defaults/relis-container.svg",
		"drawback": "defaults/relis-drawback.svg",
		"equipment": "defaults/relis-equipment.svg",
		"origin": "defaults/relis-origin.svg",
		"path": "defaults/relis-path.svg",
		"post": "defaults/relis-post.svg",
		"power": "defaults/relis-power.svg",
		"profile": "defaults/relis-profile.svg",
		"resource": "defaults/relis-resource.svg",
		"specialization": "defaults/relis-specialization.svg",
		"talent": "defaults/relis-talent.svg",
		"weapon": "defaults/relis-weapon.svg"
	}
};
// src/rules/illustration.ts
var images = illustrations_default.images, defaults = illustrations_default.defaults;
var placeholders = new Set(Object.values(defaults).map((f) => "systems/relis/assets/icons/" + f));
/** Lecture seulement. Ne pas réécrire les images d'un monde existant. */
function illustration(document) {
	const current = document?.img;
	if (current && current !== "icons/svg/item-bag.svg" && !placeholders.has(current)) return current;
	const file = images[document?.flags?.relis?.canonicalId || document?.system?.meta?.sourceRef?.relisId || document?.relisId || document?.system?.meta?.relisId] ?? defaults[document?.type];
	return file ? "systems/relis/assets/icons/" + file : current || "icons/svg/item-bag.svg";
}
// src/rules/ancestry-catalogs.json
var ancestry_catalogs_default = {
	"CRE-ANC-001-HUMAIN": ["Humain"],
	"CRE-ANC-002-ELMAN": ["Elman"],
	"CRE-ANC-003-BEASTKIN-RENARD": ["Beastkin universel", "Beastkin Renard"],
	"CRE-ANC-004-BEASTKIN-CHAT": ["Beastkin universel", "Beastkin Chat"],
	"CRE-ANC-005-BEASTKIN-FELIN": ["Beastkin universel", "Beastkin Félin"],
	"CRE-ANC-006-BEASTKIN-CHIEN": ["Beastkin universel", "Beastkin Chien"],
	"CRE-ANC-007-BEASTKIN-LOUP": ["Beastkin universel", "Beastkin Loup"],
	"CRE-ANC-008-BEASTKIN-LEZARD": ["Beastkin universel", "Beastkin Lézard"],
	"CRE-ANC-009-BEASTKIN-OURS": ["Beastkin universel", "Beastkin Ours"],
	"CRE-ANC-010-BEASTKIN-SOURIS": ["Beastkin universel", "Beastkin Souris"],
	"CRE-ANC-012-ELFE": ["Elfe"],
	"CRE-ANC-013-DEMI-ELFE": [
		"Humain",
		"Elfe",
		"Demi-Elfe"
	],
	"CRE-ANC-014-NAIN": ["Nain"],
	"CRE-ANC-015-DEMI-NAIN": [
		"Humain",
		"Nain",
		"Demi-Nain"
	],
	"CRE-ANC-016-GNOME": ["Gnome"],
	"CRE-ANC-017-DEMI-GNOME": [
		"Humain",
		"Gnome",
		"Demi-Gnome"
	],
	"CRE-ANC-018-IAA": ["IAA"],
	"CRE-ANC-019-ESMAN": ["Esman"],
	"CRE-ANC-020-DEMI-BEASTKIN-RENARD": [
		"Humain",
		"Beastkin universel",
		"Demi-Beastkin",
		"Beastkin Renard"
	],
	"CRE-ANC-021-DEMI-BEASTKIN-CHAT": [
		"Humain",
		"Beastkin universel",
		"Demi-Beastkin",
		"Beastkin Chat"
	],
	"CRE-ANC-022-DEMI-BEASTKIN-FELIN": [
		"Humain",
		"Beastkin universel",
		"Demi-Beastkin",
		"Beastkin Félin"
	],
	"CRE-ANC-023-DEMI-BEASTKIN-CHIEN": [
		"Humain",
		"Beastkin universel",
		"Demi-Beastkin",
		"Beastkin Chien"
	],
	"CRE-ANC-024-DEMI-BEASTKIN-LOUP": [
		"Humain",
		"Beastkin universel",
		"Demi-Beastkin",
		"Beastkin Loup"
	],
	"CRE-ANC-025-DEMI-BEASTKIN-LEZARD": [
		"Humain",
		"Beastkin universel",
		"Demi-Beastkin",
		"Beastkin Lézard"
	],
	"CRE-ANC-026-DEMI-BEASTKIN-OURS": [
		"Humain",
		"Beastkin universel",
		"Demi-Beastkin",
		"Beastkin Ours"
	],
	"CRE-ANC-027-DEMI-BEASTKIN-SOURIS": [
		"Humain",
		"Beastkin universel",
		"Demi-Beastkin",
		"Beastkin Souris"
	]
};
var material_index_default = {
	"1": {
		"relisId": "MAT-D3-001",
		"name": "Connectique IAA",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 180,
		"g": 90,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"3": {
		"relisId": "MAT-D3-003",
		"name": "Focalisateur de soin",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 320,
		"g": 120,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"4": {
		"relisId": "MAT-D3-004",
		"name": "Gants isolants",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 85,
		"g": 180,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"5": {
		"relisId": "MAT-D3-005",
		"name": "Sachet de semences",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 15,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"6": {
		"relisId": "MAT-D3-006",
		"name": "Adaptateur de module",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 200,
		"g": 180,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"7": {
		"relisId": "MAT-D3-007",
		"name": "Gabarit de calibration",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 140,
		"g": 230,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"8": {
		"relisId": "MAT-D3-008",
		"name": "Étui de chirurgie",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 480,
		"g": 850,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"9": {
		"relisId": "MAT-D3-009",
		"name": "Lecteur de terrain",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 350,
		"g": 410,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"10": {
		"relisId": "MAT-D3-010",
		"name": "Sonde hybride",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 380,
		"g": 200,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"13": {
		"relisId": "MAT-D3-013",
		"name": "Alerteur de trajectoire",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 320,
		"g": 190,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"14": {
		"relisId": "MAT-D3-014",
		"name": "Réactifs sol et eau",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 35,
		"g": 80,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"15": {
		"relisId": "MAT-D3-015",
		"name": "Lecteur biologique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 420,
		"g": 370,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"17": {
		"relisId": "MAT-D3-017",
		"name": "Spectromètre de signal",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 390,
		"g": 340,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"18": {
		"relisId": "MAT-D3-018",
		"name": "Lecteur de traces",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 280,
		"g": 260,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"19": {
		"relisId": "MAT-D3-019",
		"name": "Lot d’ancrages",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 65,
		"g": 320,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"20": {
		"relisId": "MAT-D3-020",
		"name": "Anneau dissipateur",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 360,
		"g": 25,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"21": {
		"relisId": "MAT-D3-021",
		"name": "Antidote ciblé",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 60,
		"g": 30,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"22": {
		"relisId": "MAT-D3-022",
		"name": "Balise d’impact",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 75,
		"g": 90,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"23": {
		"relisId": "MAT-D3-023",
		"name": "Balise de mesure",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 95,
		"g": 110,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"24": {
		"relisId": "MAT-D3-024",
		"name": "Balise passive",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 85,
		"g": 75,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"25": {
		"relisId": "MAT-D3-025",
		"name": "Bandage conducteur",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 35,
		"g": 40,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"26": {
		"relisId": "MAT-D3-026",
		"name": "Bandes de transfert",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 180,
		"g": 100,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"27": {
		"relisId": "MAT-D3-027",
		"name": "Bracelets de canalisation",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 240,
		"g": 130,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"28": {
		"relisId": "MAT-D3-028",
		"name": "Brouilleur de proximité",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 480,
		"g": 420,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"29": {
		"relisId": "MAT-D3-029",
		"name": "Câble de puissance",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 110,
		"g": 900,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"31": {
		"relisId": "MAT-D3-031",
		"name": "Voile de camouflage",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 210,
		"g": 650,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"32": {
		"relisId": "MAT-D3-032",
		"name": "Capteur de collision",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 290,
		"g": 220,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"33": {
		"relisId": "MAT-D3-033",
		"name": "Capteur passif",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 260,
		"g": 230,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"34": {
		"relisId": "MAT-D3-034",
		"name": "Casque à réticule",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 540,
		"g": 820,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"35": {
		"relisId": "MAT-D3-035",
		"name": "Catalyseur d’essai",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 450,
		"g": 320,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"36": {
		"relisId": "MAT-D3-036",
		"name": "Catalyseur mixte",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 520,
		"g": 390,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"37": {
		"relisId": "MAT-D3-037",
		"name": "Catalyseur modulaire",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 480,
		"g": 410,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"38": {
		"relisId": "MAT-D3-038",
		"name": "Catalyseur organique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 300,
		"g": 160,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"39": {
		"relisId": "MAT-D3-039",
		"name": "Conducteur de Prana",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 300,
		"g": 120,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"40": {
		"relisId": "MAT-D3-040",
		"name": "Catalyseur gainé",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 460,
		"g": 450,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"41": {
		"relisId": "MAT-D3-041",
		"name": "Catalyseur verrouillable",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 410,
		"g": 320,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"42": {
		"relisId": "MAT-D3-042",
		"name": "Catalyseur vital",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 380,
		"g": 170,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"43": {
		"relisId": "MAT-D3-043",
		"name": "Charges contrôlées",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 160,
		"g": 400,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	"44": {
		"relisId": "MAT-D3-044",
		"name": "Châssis de drone",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 650,
		"g": 1300,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"45": {
		"relisId": "MAT-D3-045",
		"name": "Clé de diagnostic",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 120,
		"g": 45,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"46": {
		"relisId": "MAT-D3-046",
		"name": "Clés de forçage",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 240,
		"g": 250,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"47": {
		"relisId": "MAT-D3-047",
		"name": "Boîtier de confinement",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 320,
		"g": 660,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"48": {
		"relisId": "MAT-D3-048",
		"name": "Convertisseur de banc",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 360,
		"g": 480,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"49": {
		"relisId": "MAT-D3-049",
		"name": "Transcodeur de Flux",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 420,
		"g": 240,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"50": {
		"relisId": "MAT-D3-050",
		"name": "Deck d’interface",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 650,
		"g": 820,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"51": {
		"relisId": "MAT-D3-051",
		"name": "Détecteur d’anomalie",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 390,
		"g": 310,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"53": {
		"relisId": "MAT-D3-053",
		"name": "Nécessaire de discrétion",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 110,
		"g": 260,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"54": {
		"relisId": "MAT-D3-054",
		"name": "Dissipateur passif",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 180,
		"g": 250,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"55": {
		"relisId": "MAT-D3-055",
		"name": "Drone de relevé",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 950,
		"g": 1100,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"56": {
		"relisId": "MAT-D3-056",
		"name": "Focus de garde",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 340,
		"g": 170,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"58": {
		"relisId": "MAT-D3-058",
		"name": "Harnais anti-G",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 450,
		"g": 1450,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"59": {
		"relisId": "MAT-D3-059",
		"name": "Harnais de conduite",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 220,
		"g": 980,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"60": {
		"relisId": "MAT-D3-060",
		"name": "Harnais de sécurité",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 300,
		"g": 1200,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"61": {
		"relisId": "MAT-D3-061",
		"name": "Harnais de recharge",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 250,
		"g": 680,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"62": {
		"relisId": "MAT-D3-062",
		"name": "Étui de ceinture",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 55,
		"g": 130,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"63": {
		"relisId": "MAT-D3-063",
		"name": "Nécessaire d’identification",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 220,
		"g": 350,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"64": {
		"relisId": "MAT-D3-064",
		"name": "Injecteur protégé",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 180,
		"g": 135,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"65": {
		"relisId": "MAT-D3-065",
		"name": "Injecteur simple",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 70,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"66": {
		"relisId": "MAT-D3-066",
		"name": "Interface de visée",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 280,
		"g": 210,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"67": {
		"relisId": "MAT-D3-067",
		"name": "Console de commandement",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 450,
		"g": 520,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"68": {
		"relisId": "MAT-D3-068",
		"name": "Liaison corporelle IAA",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 380,
		"g": 190,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"69": {
		"relisId": "MAT-D3-069",
		"name": "Liaison cryogénique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 350,
		"g": 220,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"70": {
		"relisId": "MAT-D3-070",
		"name": "Adaptateur navette",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 230,
		"g": 160,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"71": {
		"relisId": "MAT-D3-071",
		"name": "Navigateur personnel",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 320,
		"g": 260,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"72": {
		"relisId": "MAT-D3-072",
		"name": "Relais réflexe",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 410,
		"g": 130,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"73": {
		"relisId": "MAT-D3-073",
		"name": "Adaptateur rover",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 190,
		"g": 130,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"75": {
		"relisId": "MAT-D3-075",
		"name": "Jauge de Flux",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 220,
		"g": 110,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"76": {
		"relisId": "MAT-D3-076",
		"name": "Jauge d’instabilité",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 260,
		"g": 120,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"78": {
		"relisId": "MAT-D3-078",
		"name": "Kit de modification",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 380,
		"g": 850,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"79": {
		"relisId": "MAT-D3-079",
		"name": "Trousse de modules",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 340,
		"g": 760,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"80": {
		"relisId": "MAT-D3-080",
		"name": "Kit de neutralisation",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 300,
		"g": 600,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"81": {
		"relisId": "MAT-D3-081",
		"name": "Limiteur",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 240,
		"g": 140,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"83": {
		"relisId": "MAT-D3-083",
		"name": "Matrice d’invocation",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 420,
		"g": 180,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"84": {
		"relisId": "MAT-D3-084",
		"name": "Garde de maintien",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 90,
		"g": 80,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"86": {
		"relisId": "MAT-D3-086",
		"name": "Compartiment stérile",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 170,
		"g": 350,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"87": {
		"relisId": "MAT-D3-087",
		"name": "Trousse d’armurier",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 390,
		"g": 980,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"88": {
		"relisId": "MAT-D3-088",
		"name": "Trousse cryogénique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 410,
		"g": 820,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"89": {
		"relisId": "MAT-D3-089",
		"name": "Trousse hybride",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 440,
		"g": 730,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"90": {
		"relisId": "MAT-D3-090",
		"name": "Trousse prothétique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 410,
		"g": 720,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"91": {
		"relisId": "MAT-D3-091",
		"name": "Trousse robotique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 420,
		"g": 940,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"94": {
		"relisId": "MAT-D3-094",
		"name": "Pièces d’entretien",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 45,
		"g": 160,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"96": {
		"relisId": "MAT-D3-096",
		"name": "Filet de capture",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 120,
		"g": 560,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"97": {
		"relisId": "MAT-D3-097",
		"name": "Nécessaire de pistage",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 160,
		"g": 340,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"100": {
		"relisId": "MAT-D3-100",
		"name": "Régulateur d’instabilité",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 350,
		"g": 230,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"101": {
		"relisId": "MAT-D3-101",
		"name": "Régulateur de surcharge",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 380,
		"g": 270,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"102": {
		"relisId": "MAT-D3-102",
		"name": "Relique d’ancrage",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 360,
		"g": 130,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"105": {
		"relisId": "MAT-D3-105",
		"name": "Rupture de Flux",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 310,
		"g": 180,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"106": {
		"relisId": "MAT-D3-106",
		"name": "Scanner de détail",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 440,
		"g": 330,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"107": {
		"relisId": "MAT-D3-107",
		"name": "Scanner de triage",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 390,
		"g": 340,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"109": {
		"relisId": "MAT-D3-109",
		"name": "Scellé biologique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 20,
		"g": 15,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"112": {
		"relisId": "MAT-D3-112",
		"name": "Servomoteur léger",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 180,
		"g": 460,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"114": {
		"relisId": "MAT-D3-114",
		"name": "Sonde neurotechnique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 470,
		"g": 190,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"115": {
		"relisId": "MAT-D3-115",
		"name": "Soudeur portatif",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 180,
		"g": 520,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"battery": "BAT3"
	},
	"116": {
		"relisId": "MAT-D3-116",
		"name": "Stabilisateur de CAE",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 370,
		"g": 240,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"117": {
		"relisId": "MAT-D3-117",
		"name": "Stabilisateur de stase",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 450,
		"g": 470,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"119": {
		"relisId": "MAT-D3-119",
		"name": "Lien de synchronie",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 280,
		"g": 150,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"120": {
		"relisId": "MAT-D3-120",
		"name": "Talisman de barrière",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 350,
		"g": 110,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"121": {
		"relisId": "MAT-D3-121",
		"name": "Tenue de vol",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 320,
		"g": 950,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"123": {
		"relisId": "MAT-D3-123",
		"name": "Terminal sécurisé",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 480,
		"g": 550,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"125": {
		"relisId": "MAT-D3-125",
		"name": "Viseur de poste",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 330,
		"g": 270,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"126": {
		"relisId": "MAT-D3-126",
		"name": "Modulateur vocal",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 220,
		"g": 95,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"127": {
		"relisId": "MAT-D3-127",
		"name": "Lame vibrante basique",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 650,
		"g": 540,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"battery": "BAT1"
	},
	"128": {
		"relisId": "MAT-D3-128",
		"name": "Veste de reconnaissance",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 900,
		"g": 1800,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"129": {
		"relisId": "MAT-D3-129",
		"name": "Combinaison de vol renforcée",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 1200,
		"g": 2100,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"130": {
		"relisId": "MAT-D3-130",
		"name": "Combinaison de survie standard",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 280,
		"g": 1100,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"131": {
		"relisId": "MAT-D3-131",
		"name": "Pistolet automatique compact",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1200,
		"g": 850,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"M131",
			"BAL-9P",
			12
		]
	},
	"132": {
		"relisId": "MAT-D3-132",
		"name": "Pistolet laser civil",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1400,
		"g": 650,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"battery": "BAT2"
	},
	"133": {
		"relisId": "MAT-D3-133",
		"name": "Projecteur médical compact",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 900,
		"g": 500,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"M133",
			"DARD-9",
			3
		]
	},
	"134": {
		"relisId": "MAT-D3-134",
		"name": "Écran énergétique de poignet",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 950,
		"g": 1250,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"battery": "BAT2"
	},
	"135": {
		"relisId": "MAT-D3-135",
		"name": "Tenue médicale renforcée",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 750,
		"g": 1450,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"136": {
		"relisId": "MAT-D3-136",
		"name": "Tenue de cryostase",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 80,
		"g": 320,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"137": {
		"relisId": "MAT-D3-137",
		"name": "Amplificateur de lame",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 280,
		"g": 190,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"138": {
		"relisId": "MAT-D3-138",
		"name": "Ancrage de parade",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 160,
		"g": 280,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"139": {
		"relisId": "MAT-D3-139",
		"name": "Arme anti-blindage",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1900,
		"g": 4400,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"",
			"BAL-762L",
			5
		]
	},
	"142": {
		"relisId": "MAT-D3-142",
		"name": "Lame conductrice de Prana",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 650,
		"g": 760,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"145": {
		"relisId": "MAT-D3-145",
		"name": "Veste de manutention",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 480,
		"g": 2200,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"146": {
		"relisId": "MAT-D3-146",
		"name": "Bandelettes conductrices",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 120,
		"g": 80,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"147": {
		"relisId": "MAT-D3-147",
		"name": "Bottes d’adhérence",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 220,
		"g": 720,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"148": {
		"relisId": "MAT-D3-148",
		"name": "Attache réactive de parade",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 150,
		"g": 90,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"150": {
		"relisId": "MAT-D3-150",
		"name": "Bracelet de Flux",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 240,
		"g": 80,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"151": {
		"relisId": "MAT-D3-151",
		"name": "Canon court",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1900,
		"g": 4400,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"",
			"BAL-762L",
			5
		]
	},
	"152": {
		"relisId": "MAT-D3-152",
		"name": "Carabine compacte",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1100,
		"g": 2300,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"CHG8",
			"BAL556",
			10
		]
	},
	"153": {
		"relisId": "MAT-D3-153",
		"name": "Catalyseur élémentaire",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 320,
		"g": 190,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"155": {
		"relisId": "MAT-D3-155",
		"name": "Catalyseur de tir",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 350,
		"g": 210,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"158": {
		"relisId": "MAT-D3-158",
		"name": "Cristal de canalisation",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 240,
		"g": 60,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"160": {
		"relisId": "MAT-D3-160",
		"name": "Insert de garde",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 220,
		"g": 110,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"161": {
		"relisId": "MAT-D3-161",
		"name": "Double lame",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 620,
		"g": 1400,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"162": {
		"relisId": "MAT-D3-162",
		"name": "Exosangle",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 290,
		"g": 500,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"163": {
		"relisId": "MAT-D3-163",
		"name": "Focus",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 240,
		"g": 130,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"164": {
		"relisId": "MAT-D3-164",
		"name": "Focus corporel",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 260,
		"g": 120,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"165": {
		"relisId": "MAT-D3-165",
		"name": "Foreuse de terrain",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 480,
		"g": 2100,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"166": {
		"relisId": "MAT-D3-166",
		"name": "Fusil d’assaut",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1750,
		"g": 3100,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"M166",
			"BAL556",
			15
		]
	},
	"167": {
		"relisId": "MAT-D3-167",
		"name": "Gantelet de parade",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 230,
		"g": 420,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"168": {
		"relisId": "MAT-D3-168",
		"name": "Gants de force",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 350,
		"g": 550,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"battery": "BAT1"
	},
	"169": {
		"relisId": "MAT-D3-169",
		"name": "Gants de manutention",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 65,
		"g": 230,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"170": {
		"relisId": "MAT-D3-170",
		"name": "Gants de saisie",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 95,
		"g": 220,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"171": {
		"relisId": "MAT-D3-171",
		"name": "Générateur de ceinture",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 850,
		"g": 650,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"battery": "BAT2"
	},
	"172": {
		"relisId": "MAT-D3-172",
		"name": "Grappin",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 140,
		"g": 480,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"174": {
		"relisId": "MAT-D3-174",
		"name": "Hache lourde",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 720,
		"g": 2800,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"175": {
		"relisId": "MAT-D3-175",
		"name": "Harnais d’armure",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 180,
		"g": 600,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"176": {
		"relisId": "MAT-D3-176",
		"name": "Harnais de lutte",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 170,
		"g": 480,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"177": {
		"relisId": "MAT-D3-177",
		"name": "Harnais de manutention",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 160,
		"g": 780,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"178": {
		"relisId": "MAT-D3-178",
		"name": "Harnais de mobilité",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 190,
		"g": 580,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"179": {
		"relisId": "MAT-D3-179",
		"name": "Imprimante de terrain",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 650,
		"g": 2350,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"180": {
		"relisId": "MAT-D3-180",
		"name": "Bride d’interception",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 200,
		"g": 150,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"181": {
		"relisId": "MAT-D3-181",
		"name": "Jumelles compactes",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 150,
		"g": 310,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"184": {
		"relisId": "MAT-D3-184",
		"name": "Lame énergétique",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1250,
		"g": 680,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"battery": "BAT2"
	},
	"185": {
		"relisId": "MAT-D3-185",
		"name": "Lame renforcée",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 450,
		"g": 930,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"186": {
		"relisId": "MAT-D3-186",
		"name": "Lanceur de capsules de brouillard",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1350,
		"g": 2400,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"",
			"225",
			1
		]
	},
	"188": {
		"relisId": "MAT-D3-188",
		"name": "Matrice d’arsenal",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 420,
		"g": 180,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"189": {
		"relisId": "MAT-D3-189",
		"name": "Mini-drone",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 690,
		"g": 460,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"190": {
		"relisId": "MAT-D3-190",
		"name": "Mitraillette",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1450,
		"g": 2e3,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"M190",
			"BAL-9P",
			18
		]
	},
	"191": {
		"relisId": "MAT-D3-191",
		"name": "Mitrailleuse",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 2600,
		"g": 5400,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"M191",
			"BAL556",
			30
		]
	},
	"192": {
		"relisId": "MAT-D3-192",
		"name": "Modulateur",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 290,
		"g": 140,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"193": {
		"relisId": "MAT-D3-193",
		"name": "Module furtif",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 100,
		"g": 80,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"194": {
		"relisId": "MAT-D3-194",
		"name": "Levier de bris",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 150,
		"g": 1200,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"195": {
		"relisId": "MAT-D3-195",
		"name": "Outils lourds",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 520,
		"g": 3400,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"196": {
		"relisId": "MAT-D3-196",
		"name": "Patch technique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 35,
		"g": 35,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"197": {
		"relisId": "MAT-D3-197",
		"name": "Pièces mécaniques",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 50,
		"g": 240,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"198": {
		"relisId": "MAT-D3-198",
		"name": "Pistolet lourd",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 950,
		"g": 980,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"M198",
			"BAL-10A",
			6
		]
	},
	"199": {
		"relisId": "MAT-D3-199",
		"name": "Plaque de bras anti-énergie",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 420,
		"g": 480,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"200": {
		"relisId": "MAT-D3-200",
		"name": "Panneaux de construction (paire)",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 160,
		"g": 1600,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"201": {
		"relisId": "MAT-D3-201",
		"name": "Fusil de précision conventionnel",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1800,
		"g": 3800,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"",
			"BAL-762L",
			5
		]
	},
	"202": {
		"relisId": "MAT-D3-202",
		"name": "Fusil de précision électromagnétique léger",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 2800,
		"g": 4200,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"M202",
			"EM-4",
			6
		],
		"battery": "BAT2"
	},
	"203": {
		"relisId": "MAT-D3-203",
		"name": "Fusil de précision laser léger",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 2400,
		"g": 3200,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"battery": "BAT2"
	},
	"205": {
		"relisId": "MAT-D3-205",
		"name": "Sabre",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 300,
		"g": 910,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"206": {
		"relisId": "MAT-D3-206",
		"name": "Scanner discret",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 370,
		"g": 180,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"207": {
		"relisId": "MAT-D3-207",
		"name": "Stabilisateur de Flux",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 290,
		"g": 190,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"208": {
		"relisId": "MAT-D3-208",
		"name": "Terminal renforcé",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 460,
		"g": 680,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"211": {
		"relisId": "MAT-D3-211",
		"name": "Câble d’accès",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 25,
		"g": 90,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"212": {
		"relisId": "MAT-D3-212",
		"name": "Focus mineur",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 95,
		"g": 45,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"213": {
		"relisId": "MAT-D3-213",
		"name": "Bandelette d’appoint",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 55,
		"g": 25,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"214": {
		"relisId": "MAT-D3-214",
		"name": "Sonde d’appoint",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 80,
		"g": 70,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"215": {
		"relisId": "MAT-D3-215",
		"name": "Stabilisateur simple",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 110,
		"g": 95,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"217": {
		"relisId": "MAT-D3-217",
		"name": "Sangle de portage",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 35,
		"g": 130,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"218": {
		"relisId": "MAT-D3-218",
		"name": "Étui discret",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 75,
		"g": 120,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"220": {
		"relisId": "MAT-D3-220",
		"name": "Marqueur de piste",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 45,
		"g": 65,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"221": {
		"relisId": "MAT-D3-221",
		"name": "Stabilisateur de lame",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 120,
		"g": 90,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"222": {
		"relisId": "MAT-D3-222",
		"name": "Lame vibrante de précision",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 950,
		"g": 710,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"battery": "BAT1"
	},
	"223": {
		"relisId": "MAT-D3-223",
		"name": "Casque de vol",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 450,
		"g": 850,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"battery": "BAT2"
	},
	"224": {
		"relisId": "MAT-D3-224",
		"name": "Nécessaire de continuité électrique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 220,
		"g": 385,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"225": {
		"relisId": "MAT-D3-225",
		"name": "Capsule de brouillard",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 95,
		"g": 240,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"226": {
		"relisId": "MAT-D3-226",
		"name": "Capsule de choc",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 150,
		"g": 250,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"227": {
		"relisId": "MAT-D3-227",
		"name": "Relais somatique Nacre",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 35,
		"g": 18,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"228": {
		"relisId": "MAT-D3-228",
		"name": "Tampon de stase Azur",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 45,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"229": {
		"relisId": "MAT-D3-229",
		"name": "Souvenir personnel",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": null,
		"g": 60,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	"230": {
		"relisId": "MAT-D3-230",
		"name": "Lanceur léger de choc",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1350,
		"g": 2400,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"",
			"226",
			1
		]
	},
	M131: {
		"relisId": "MAT-D3-M131",
		"name": "Chargeur — Pistolet automatique compact",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 120,
		"g": 140,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	M133: {
		"relisId": "MAT-D3-M133",
		"name": "Cassette — Projecteur médical compact",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 180,
		"g": 180,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	M166: {
		"relisId": "MAT-D3-M166",
		"name": "Chargeur — Fusil d’assaut",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 175,
		"g": 180,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	M190: {
		"relisId": "MAT-D3-M190",
		"name": "Chargeur — Mitraillette",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 145,
		"g": 160,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	M191: {
		"relisId": "MAT-D3-M191",
		"name": "Chargeur — Mitrailleuse",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 260,
		"g": 300,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	M198: {
		"relisId": "MAT-D3-M198",
		"name": "Chargeur — Pistolet lourd",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 95,
		"g": 140,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	M202: {
		"relisId": "MAT-D3-M202",
		"name": "Cassette — Fusil de précision électromagnétique léger",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 560,
		"g": 220,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"AIG-3": {
		"relisId": "AIG-3",
		"name": "Aiguille balistique 3 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 8,
		"g": 10,
		"level": 1,
		"sale": true,
		"packSize": 20
	},
	ALM1: {
		"relisId": "ALM-001",
		"name": "Ration complète standard",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 12,
		"g": 960,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM2: {
		"relisId": "ALM-002",
		"name": "Demi-ration de service",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 7,
		"g": 490,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM3: {
		"relisId": "ALM-003",
		"name": "Ration d’urgence dense",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 6,
		"g": 120,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM4: {
		"relisId": "ALM-004",
		"name": "Ration EVA scellée",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 40,
		"g": 640,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ALM5: {
		"relisId": "ALM-005",
		"name": "Ration de cryoréveil",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 15,
		"g": 460,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM6: {
		"relisId": "ALM-006",
		"name": "Ration militaire autochauffante",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 20,
		"g": 1080,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM7: {
		"relisId": "ALM-007",
		"name": "Ration végétale complète",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 14,
		"g": 940,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM8: {
		"relisId": "ALM-008",
		"name": "Ration hyperprotéinée",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 18,
		"g": 1020,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM9: {
		"relisId": "ALM-009",
		"name": "Plat lyophilisé",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 10,
		"g": 175,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM10: {
		"relisId": "ALM-010",
		"name": "Conserve de ragoût",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 15,
		"g": 830,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM11: {
		"relisId": "ALM-011",
		"name": "Mélange de céréales sec",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 12,
		"g": 500,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM12: {
		"relisId": "ALM-012",
		"name": "Barre protéino-céréalière",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 4,
		"g": 68,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM13: {
		"relisId": "ALM-013",
		"name": "Pomme",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 170,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM14: {
		"relisId": "ALM-014",
		"name": "Poire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 180,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM15: {
		"relisId": "ALM-015",
		"name": "Orange",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 190,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM16: {
		"relisId": "ALM-016",
		"name": "Citron",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 2,
		"g": 110,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM17: {
		"relisId": "ALM-017",
		"name": "Fraise",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 4,
		"g": 150,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM18: {
		"relisId": "ALM-018",
		"name": "Framboise",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 5,
		"g": 150,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM19: {
		"relisId": "ALM-019",
		"name": "Myrtille",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 5,
		"g": 125,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM20: {
		"relisId": "ALM-020",
		"name": "Raisin",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 4,
		"g": 180,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM21: {
		"relisId": "ALM-021",
		"name": "Melon",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 4,
		"g": 250,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM22: {
		"relisId": "ALM-022",
		"name": "Pastèque",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 4,
		"g": 300,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM23: {
		"relisId": "ALM-023",
		"name": "Banane",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 120,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM24: {
		"relisId": "ALM-024",
		"name": "Pêche",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 4,
		"g": 150,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM25: {
		"relisId": "ALM-025",
		"name": "Prune",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 140,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM26: {
		"relisId": "ALM-026",
		"name": "Kiwi",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 4,
		"g": 150,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM27: {
		"relisId": "ALM-027",
		"name": "Ananas nain",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 6,
		"g": 200,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM28: {
		"relisId": "ALM-028",
		"name": "Tomate de table",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 200,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM29: {
		"relisId": "ALM-029",
		"name": "Pomme de terre",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 2,
		"g": 250,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM30: {
		"relisId": "ALM-030",
		"name": "Patate douce",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 250,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM31: {
		"relisId": "ALM-031",
		"name": "Carotte",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 2,
		"g": 200,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM32: {
		"relisId": "ALM-032",
		"name": "Oignon",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 2,
		"g": 150,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM33: {
		"relisId": "ALM-033",
		"name": "Ail",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 2,
		"g": 30,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM34: {
		"relisId": "ALM-034",
		"name": "Laitue",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 2,
		"g": 200,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM35: {
		"relisId": "ALM-035",
		"name": "Épinard",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 150,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM36: {
		"relisId": "ALM-036",
		"name": "Chou compact",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 250,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM37: {
		"relisId": "ALM-037",
		"name": "Haricot nain",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 200,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM38: {
		"relisId": "ALM-038",
		"name": "Pois",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 180,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM39: {
		"relisId": "ALM-039",
		"name": "Concombre",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 250,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM40: {
		"relisId": "ALM-040",
		"name": "Courgette",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 250,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM41: {
		"relisId": "ALM-041",
		"name": "Poivron",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 4,
		"g": 180,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM42: {
		"relisId": "ALM-042",
		"name": "Champignon de couche",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 5,
		"g": 150,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM43: {
		"relisId": "ALM-043",
		"name": "Basilic",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 2,
		"g": 20,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM44: {
		"relisId": "ALM-044",
		"name": "Menthe",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 2,
		"g": 20,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM45: {
		"relisId": "ALM-045",
		"name": "Poche d’eau potable",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1,
		"g": 1018,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM46: {
		"relisId": "ALM-046",
		"name": "Solution de réhydratation",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 8,
		"g": 500,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM47: {
		"relisId": "ALM-047",
		"name": "Café terrien",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 4,
		"g": 250,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM48: {
		"relisId": "ALM-048",
		"name": "Thé terrien",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 300,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM49: {
		"relisId": "ALM-049",
		"name": "Infusion de menthe",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 2,
		"g": 300,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM50: {
		"relisId": "ALM-050",
		"name": "Jus de fruits pasteurisé",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 4,
		"g": 250,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM51: {
		"relisId": "ALM-051",
		"name": "Boisson végétale enrichie",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 5,
		"g": 250,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM52: {
		"relisId": "ALM-052",
		"name": "Soda caféiné",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3,
		"g": 330,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM53: {
		"relisId": "ALM-053",
		"name": "Bière de bord",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 5,
		"g": 330,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM54: {
		"relisId": "ALM-054",
		"name": "Spiritueux terrien",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 8,
		"g": 50,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM55: {
		"relisId": "ALM-055",
		"name": "Repas frais équilibré",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 25,
		"g": 650,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM56: {
		"relisId": "ALM-056",
		"name": "Assiette hydroponique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 18,
		"g": 440,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM57: {
		"relisId": "ALM-057",
		"name": "Soupe complète de bord",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 15,
		"g": 530,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM58: {
		"relisId": "ALM-058",
		"name": "Ragoût de quart",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 20,
		"g": 580,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM59: {
		"relisId": "ALM-059",
		"name": "Petit-déjeuner de relève",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 15,
		"g": 380,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM60: {
		"relisId": "ALM-060",
		"name": "Salade de jardin",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 12,
		"g": 280,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM61: {
		"relisId": "ALM-061",
		"name": "Plat protéiné d’effort",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 25,
		"g": 510,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM62: {
		"relisId": "ALM-062",
		"name": "Purée médicale complète",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 25,
		"g": 420,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM63: {
		"relisId": "ALM-063",
		"name": "Dessert de confort",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 8,
		"g": 145,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	ALM64: {
		"relisId": "ALM-064",
		"name": "Banquet de cohorte",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 220,
		"g": 6200,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	"ARW-COMPOSITE": {
		"relisId": "ARW-COMPOSITE",
		"name": "Flèche — arc composite",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 5,
		"g": 40,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"ARW-LONG": {
		"relisId": "ARW-LONG",
		"name": "Flèche — arc long",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 5,
		"g": 40,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"ARW-SHORT": {
		"relisId": "ARW-SHORT",
		"name": "Flèche — arc court",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 5,
		"g": 40,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"BAL-10A": {
		"relisId": "BAL-10A",
		"name": "10 × 25 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 2,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 40
	},
	"BAL-127L": {
		"relisId": "BAL-127L",
		"name": "12,7 × 99 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 20,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 10
	},
	"BAL-22LR": {
		"relisId": "BAL-22LR",
		"name": ".22 LR",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 1,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 50
	},
	"BAL-300S": {
		"relisId": "BAL-300S",
		"name": "7,62 × 35 mm subsonique",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 3,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 20
	},
	"BAL-357M": {
		"relisId": "BAL-357M",
		"name": ".357 Magnum",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 3,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 30
	},
	"BAL-44M": {
		"relisId": "BAL-44M",
		"name": ".44 Magnum",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 4,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 20
	},
	"BAL-45": {
		"relisId": "BAL-45",
		"name": "11,43 × 23 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 2,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 40
	},
	"BAL-50AE": {
		"relisId": "BAL-50AE",
		"name": "12,7 × 33 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 6,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 20
	},
	BAL556: {
		"relisId": "BAL-556",
		"name": "5,56 × 45 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 2,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 30
	},
	"BAL-57": {
		"relisId": "BAL-57",
		"name": "5,7 × 28 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 2,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 50
	},
	BAL635: {
		"relisId": "BAL-635",
		"name": "6,35 × 16 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 1,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 50
	},
	"BAL-65P": {
		"relisId": "BAL-65P",
		"name": "6,5 × 48 mm précision",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 4,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 20
	},
	"BAL-762C": {
		"relisId": "BAL-762C",
		"name": "7,62 × 39 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 2,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 30
	},
	"BAL-762L": {
		"relisId": "BAL-762L",
		"name": "7,62 × 51 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 4,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 20
	},
	BAL765: {
		"relisId": "BAL-765",
		"name": "7,65 × 17 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 1,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 50
	},
	"BAL-86P": {
		"relisId": "BAL-86P",
		"name": "8,6 × 70 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 8,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 10
	},
	"BAL-9P": {
		"relisId": "BAL-9P",
		"name": "9 × 19 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 1,
		"g": 20,
		"level": 1,
		"sale": true,
		"packSize": 50
	},
	"BOLT-HEAVY": {
		"relisId": "BOLT-HEAVY",
		"name": "Carreau — arbalète lourde",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 5,
		"g": 40,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"BOLT-LIGHT": {
		"relisId": "BOLT-LIGHT",
		"name": "Carreau — arbalète légère",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 5,
		"g": 40,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"BOLT-REPEATING": {
		"relisId": "BOLT-REPEATING",
		"name": "Carreau — arbalète à répétition",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 5,
		"g": 40,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	"CART-10M": {
		"relisId": "CART-10M",
		"name": "Calibre 10, chambre 89 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 10,
		"g": 40,
		"level": 1,
		"sale": true,
		"packSize": 10
	},
	"CART-12": {
		"relisId": "CART-12",
		"name": "Calibre 12, chambre 70 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 4,
		"g": 40,
		"level": 1,
		"sale": true,
		"packSize": 20
	},
	"CART-12M": {
		"relisId": "CART-12M",
		"name": "Calibre 12, chambre 76 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 6,
		"g": 40,
		"level": 1,
		"sale": true,
		"packSize": 10
	},
	"CART-20": {
		"relisId": "CART-20",
		"name": "Calibre 20, chambre 70 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 3,
		"g": 40,
		"level": 1,
		"sale": true,
		"packSize": 20
	},
	CLN1: {
		"relisId": "CLN-001",
		"name": "Oxymètre-capnographe portatif",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 600,
		"g": 180,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN2: {
		"relisId": "CLN-002",
		"name": "Patch biométrique continu",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 60,
		"g": 15,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN3: {
		"relisId": "CLN-003",
		"name": "Trousse de groupage ABO/RhD",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 100,
		"g": 170,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN4: {
		"relisId": "CLN-004",
		"name": "Trousse de compatibilité croisée",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 180,
		"g": 190,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN5: {
		"relisId": "CLN-005",
		"name": "Analyseur de volume circulant",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 800,
		"g": 830,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN6: {
		"relisId": "CLN-006",
		"name": "Test hormonal et de cycle",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 90,
		"g": 45,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN7: {
		"relisId": "CLN-007",
		"name": "Test de grossesse multispecies",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 100,
		"g": 38,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN8: {
		"relisId": "CLN-008",
		"name": "Échographe-obstétrique portatif",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 2500,
		"g": 1650,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	CLN9: {
		"relisId": "CLN-009",
		"name": "Nécessaire de prélèvement stérile",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 25,
		"g": 110,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN10: {
		"relisId": "CLN-010",
		"name": "Poche sanguine traçable de 500 mL",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 20,
		"g": 35,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN11: {
		"relisId": "CLN-011",
		"name": "Unité de sang total",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 250,
		"g": 535,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN12: {
		"relisId": "CLN-012",
		"name": "Concentré globulaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 300,
		"g": 375,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN13: {
		"relisId": "CLN-013",
		"name": "Unité de plasma",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 200,
		"g": 315,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN14: {
		"relisId": "CLN-014",
		"name": "Concentré plaquettaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 350,
		"g": 290,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN15: {
		"relisId": "CLN-015",
		"name": "Transporteur synthétique d’oxygène",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 5e3,
		"g": 540,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	CLN16: {
		"relisId": "CLN-016",
		"name": "Soluté cristalloïde de réanimation",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 40,
		"g": 535,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN17: {
		"relisId": "CLN-017",
		"name": "Accès vasculaire d’urgence",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 25,
		"g": 75,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN18: {
		"relisId": "CLN-018",
		"name": "Pompe de perfusion portative",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 600,
		"g": 750,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN19: {
		"relisId": "CLN-019",
		"name": "Réchauffeur rapide de produits sanguins",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 800,
		"g": 850,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN20: {
		"relisId": "CLN-020",
		"name": "Trousse de réaction transfusionnelle",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 500,
		"g": 660,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	CLN21: {
		"relisId": "CLN-021",
		"name": "Protection barrière individuelle",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 5,
		"g": 12,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	CLN22: {
		"relisId": "CLN-022",
		"name": "Traitement contraceptif cyclique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 30,
		"g": 45,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN23: {
		"relisId": "CLN-023",
		"name": "Implant contraceptif réversible",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 800,
		"g": 16,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN24: {
		"relisId": "CLN-024",
		"name": "Injection contraceptive longue",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 120,
		"g": 32,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN25: {
		"relisId": "CLN-025",
		"name": "Contraception d’urgence",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 60,
		"g": 10,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN26: {
		"relisId": "CLN-026",
		"name": "Trousse d’évaluation de fertilité",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 250,
		"g": 110,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN27: {
		"relisId": "CLN-027",
		"name": "Kit de collecte et cryoconservation de gamètes",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 500,
		"g": 590,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN28: {
		"relisId": "CLN-028",
		"name": "Kit d’insémination assistée",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 180,
		"g": 160,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN29: {
		"relisId": "CLN-029",
		"name": "Milieu de fécondation in vitro",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1800,
		"g": 65,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	CLN30: {
		"relisId": "CLN-030",
		"name": "Kit de transfert embryonnaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1600,
		"g": 190,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	CLN31: {
		"relisId": "CLN-031",
		"name": "Cure de compléments prénataux",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 80,
		"g": 95,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN32: {
		"relisId": "CLN-032",
		"name": "Traitement antiémétique gestationnel",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 70,
		"g": 34,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN33: {
		"relisId": "CLN-033",
		"name": "Patch de surveillance gestationnelle",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 150,
		"g": 22,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN34: {
		"relisId": "CLN-034",
		"name": "Trousse obstétrique de terrain",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 300,
		"g": 2750,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN35: {
		"relisId": "CLN-035",
		"name": "Moniteur de travail portatif",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 500,
		"g": 1100,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN36: {
		"relisId": "CLN-036",
		"name": "Trousse de réanimation néonatale",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1200,
		"g": 1980,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	CLN37: {
		"relisId": "CLN-037",
		"name": "Incubateur néonatal portatif",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 8e3,
		"g": 13500,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	CLN38: {
		"relisId": "CLN-038",
		"name": "Unité de gestation artificielle",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 5e5,
		"g": 32e4,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	CLN39: {
		"relisId": "CLN-039",
		"name": "Respirateur assisté polyvalent",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 300,
		"g": 720,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN40: {
		"relisId": "CLN-040",
		"name": "Concentrateur d’oxygène portatif",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 800,
		"g": 2800,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN41: {
		"relisId": "CLN-041",
		"name": "Recycleur semi-fermé individuel",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 2500,
		"g": 4150,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	CLN42: {
		"relisId": "CLN-042",
		"name": "Cartouche absorbante de CO₂",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 60,
		"g": 540,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN43: {
		"relisId": "CLN-043",
		"name": "Régulateur universel de réserve",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 120,
		"g": 310,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN44: {
		"relisId": "CLN-044",
		"name": "Micro-réserve respiratoire d’évacuation",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 250,
		"g": 1250,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN45: {
		"relisId": "CLN-045",
		"name": "Ligne ombilicale vitale",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 1e3,
		"g": 3e3,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN46: {
		"relisId": "CLN-046",
		"name": "Trousse de colmatage EVA",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 80,
		"g": 520,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CLN47: {
		"relisId": "CLN-047",
		"name": "Gilet thermorégulé actif",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 750,
		"g": 1320,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CLN48: {
		"relisId": "CLN-048",
		"name": "Couverture thermique d’urgence",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 40,
		"g": 95,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	"DARD-9": {
		"relisId": "DARD-9",
		"name": "Dard médical 9 mm vide",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 10,
		"g": 10,
		"level": 1,
		"sale": true,
		"packSize": 10
	},
	"EM-4": {
		"relisId": "EM-4",
		"name": "Fléchette ferromagnétique 4 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 12,
		"g": 12.5,
		"level": 1,
		"sale": true,
		"packSize": 12
	},
	"GAUSS-8": {
		"relisId": "GAUSS-8",
		"name": "Pénétrateur Gauss 8 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 30,
		"g": 150,
		"level": 2,
		"sale": false,
		"packSize": 8
	},
	"GL-40B": {
		"relisId": "GL-40B",
		"name": "Grenade basse vélocité 40 × 46 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 5,
		"g": 300,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	"HARP-20": {
		"relisId": "HARP-20",
		"name": "Harpon 20 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 50,
		"g": 150,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	SPC1: {
		"relisId": "MAT-AMM-SPC-001-STANDARD",
		"name": "Standard",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": null,
		"g": null,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	SPC2: {
		"relisId": "MAT-AMM-SPC-002-SUBSONIQUE",
		"name": "Subsonique",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": null,
		"g": null,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	SPC3: {
		"relisId": "MAT-AMM-SPC-003-TRACANTE",
		"name": "Traçante",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": null,
		"g": null,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	SPC4: {
		"relisId": "MAT-AMM-SPC-004-PENETRANTE",
		"name": "Pénétrante",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": null,
		"g": null,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	SPC5: {
		"relisId": "MAT-AMM-SPC-005-NON-LETALE",
		"name": "Non létale",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": null,
		"g": null,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	SPC6: {
		"relisId": "MAT-AMM-SPC-006-INCENDIAIRE",
		"name": "Incendiaire",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": null,
		"g": null,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	SPC7: {
		"relisId": "MAT-AMM-SPC-007-CRYOGENIQUE",
		"name": "Cryogénique",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": null,
		"g": null,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	SPC8: {
		"relisId": "MAT-AMM-SPC-008-ELECTRIQUE-OU-EMP",
		"name": "Électrique ou EMP",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": null,
		"g": null,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	SPC9: {
		"relisId": "MAT-AMM-SPC-009-EXPLOSIVE",
		"name": "Explosive",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": null,
		"g": null,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	SPC10: {
		"relisId": "MAT-AMM-SPC-010-CHIMIQUE-OU-TOXIQUE",
		"name": "Chimique ou toxique",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": null,
		"g": null,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	SPC11: {
		"relisId": "MAT-AMM-SPC-011-TECHNO-MAGIQUE",
		"name": "Techno-magique",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": null,
		"g": null,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	SPC12: {
		"relisId": "MAT-AMM-SPC-012-CHEVROTINE",
		"name": "Chevrotine",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": null,
		"g": null,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	SPC13: {
		"relisId": "MAT-AMM-SPC-013-BALLE-DE-CARTOUCHE",
		"name": "Balle de cartouche",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": null,
		"g": null,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	SPC14: {
		"relisId": "MAT-AMM-SPC-014-PROJECTILE-DE-BRECHE",
		"name": "Projectile de brèche",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": null,
		"g": null,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM1: {
		"relisId": "MAT-ARM-001-TENUE-REMBOURREE",
		"name": "Tenue rembourrée",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 200,
		"g": 1150,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM2: {
		"relisId": "MAT-ARM-002-TRAME-ANTI-PROJECTILES",
		"name": "Trame anti-projectiles",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 350,
		"g": 1450,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM3: {
		"relisId": "MAT-ARM-003-TISSU-ANTI-LASER",
		"name": "Tissu anti-laser",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 400,
		"g": 1250,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM4: {
		"relisId": "MAT-ARM-004-MAILLE-CONDUCTRICE",
		"name": "Maille conductrice",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 600,
		"g": 1650,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM5: {
		"relisId": "MAT-ARM-005-COMBINAISON-THERMO-ISOLANTE",
		"name": "Combinaison thermo-isolante",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 500,
		"g": 1350,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM6: {
		"relisId": "MAT-ARM-006-COMBINAISON-FILTRANTE",
		"name": "Combinaison filtrante",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 550,
		"g": 1200,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM7: {
		"relisId": "MAT-ARM-007-SOUS-COMBINAISON-PRESSURISEE",
		"name": "Sous-combinaison pressurisée",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 900,
		"g": 2100,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM8: {
		"relisId": "MAT-ARM-008-PEAU-MEDICALE-BIOSYNTHETIQUE",
		"name": "Peau médicale biosynthétique",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 1100,
		"g": 900,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM9: {
		"relisId": "MAT-ARM-009-TRAME-HEXATECH",
		"name": "Trame hexatech",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 1600,
		"g": 1150,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	ARM10: {
		"relisId": "MAT-ARM-010-COMBINAISON-D-INFILTRATION",
		"name": "Combinaison d'infiltration",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 2e3,
		"g": 840,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	ARM11: {
		"relisId": "MAT-ARM-011-GILET-DE-PROTECTION-CIVIL",
		"name": "Gilet de protection civil",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 500,
		"g": 2100,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM12: {
		"relisId": "MAT-ARM-012-GILET-BALISTIQUE",
		"name": "Gilet balistique",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 800,
		"g": 3250,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM13: {
		"relisId": "MAT-ARM-013-VESTE-TACTIQUE-RENFORCEE",
		"name": "Veste tactique renforcée",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 1e3,
		"g": 3050,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM14: {
		"relisId": "MAT-ARM-014-ARMURE-D-ECLAIREUR",
		"name": "Armure d'éclaireur",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 1800,
		"g": 2400,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM15: {
		"relisId": "MAT-ARM-015-HARNAIS-ANTI-ENERGIE",
		"name": "Harnais anti-énergie",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 2e3,
		"g": 2200,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM16: {
		"relisId": "MAT-ARM-016-COMBINAISON-BLINDEE-DE-PILOTE",
		"name": "Combinaison blindée de pilote",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 2100,
		"g": 3500,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM17: {
		"relisId": "MAT-ARM-017-COMBINAISON-ENVIRONNEMENTALE-D-ECLAIREUR",
		"name": "Combinaison environnementale d'éclaireur",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 2400,
		"g": 4500,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM18: {
		"relisId": "MAT-ARM-018-ARMURE-MEDICALE-D-INTERVENTION",
		"name": "Armure médicale d'intervention",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 2300,
		"g": 3200,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM19: {
		"relisId": "MAT-ARM-019-ARMURE-FURTIVE-LEGERE",
		"name": "Armure furtive légère",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 3800,
		"g": 1900,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	ARM20: {
		"relisId": "MAT-ARM-020-HEXAPLAQUE-ADAPTATIVE-LEGERE",
		"name": "Hexaplaque adaptative légère",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 5500,
		"g": 2800,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	ARM21: {
		"relisId": "MAT-ARM-021-CUIRASSE-COMPOSITE",
		"name": "Cuirasse composite",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 2800,
		"g": 6500,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM22: {
		"relisId": "MAT-ARM-022-ARMURE-TACTIQUE-INTEGRALE",
		"name": "Armure tactique intégrale",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 3800,
		"g": 7350,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	ARM23: {
		"relisId": "MAT-ARM-023-CARAPACE-BALISTIQUE",
		"name": "Carapace balistique",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 4200,
		"g": 7900,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	ARM24: {
		"relisId": "MAT-ARM-024-CARAPACE-ANTI-ENERGIE",
		"name": "Carapace anti-énergie",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 4500,
		"g": 6e3,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	ARM25: {
		"relisId": "MAT-ARM-025-ARMURE-ANTI-EXPLOSIVE",
		"name": "Armure anti-explosive",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 5500,
		"g": 8600,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	ARM26: {
		"relisId": "MAT-ARM-026-ARMURE-D-ABORDAGE-COMPACTE",
		"name": "Armure d'abordage compacte",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 5200,
		"g": 8200,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	ARM27: {
		"relisId": "MAT-ARM-027-ARMURE-NRBC-RENFORCEE",
		"name": "Armure NRBC renforcée",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 4800,
		"g": 9100,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	ARM28: {
		"relisId": "MAT-ARM-028-ARMURE-DE-TRAQUE-INTERMEDIAIRE",
		"name": "Armure de traque intermédiaire",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 5800,
		"g": 6700,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	ARM29: {
		"relisId": "MAT-ARM-029-ARMURE-D-INGENIEUR-DE-TERRAIN",
		"name": "Armure d'ingénieur de terrain",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 4600,
		"g": 7200,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	ARM30: {
		"relisId": "MAT-ARM-030-HEXAPLAQUE-ADAPTATIVE-INTERMEDIAIRE",
		"name": "Hexaplaque adaptative intermédiaire",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 8e3,
		"g": 6400,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	ARM31: {
		"relisId": "MAT-ARM-031-ARMURE-BALISTIQUE-LOURDE",
		"name": "Armure balistique lourde",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 8e3,
		"g": 12500,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	ARM32: {
		"relisId": "MAT-ARM-032-ARMURE-D-ASSAUT-LOURDE",
		"name": "Armure d'assaut lourde",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 1e4,
		"g": 13800,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	ARM33: {
		"relisId": "MAT-ARM-033-ARMURE-DE-BRECHE",
		"name": "Armure de brèche",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 13e3,
		"g": 15e3,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	ARM34: {
		"relisId": "MAT-ARM-034-ARMURE-LOURDE-ANTI-ENERGIE",
		"name": "Armure lourde anti-énergie",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 11e3,
		"g": 12200,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	ARM35: {
		"relisId": "MAT-ARM-035-ARMURE-LOURDE-ANTI-EXPLOSIVE",
		"name": "Armure lourde anti-explosive",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 14e3,
		"g": 15400,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	ARM36: {
		"relisId": "MAT-ARM-036-ARMURE-INDUSTRIELLE-LOURDE",
		"name": "Armure industrielle lourde",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 9e3,
		"g": 16100,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	ARM37: {
		"relisId": "MAT-ARM-037-ARMURE-LOURDE-D-ABORDAGE",
		"name": "Armure lourde d'abordage",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 14e3,
		"g": 14600,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	ARM38: {
		"relisId": "MAT-ARM-038-ARMURE-DE-SERVANT-LOURD",
		"name": "Armure de servant lourd",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 11e3,
		"g": 13e3,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	ARM39: {
		"relisId": "MAT-ARM-039-ARMURE-LOURDE-DE-COMMANDEMENT",
		"name": "Armure lourde de commandement",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 15e3,
		"g": 14200,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	ARM40: {
		"relisId": "MAT-ARM-040-HEXAPLAQUE-LOURDE-RESONANTE",
		"name": "Hexaplaque lourde résonante",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 2e4,
		"g": 11200,
		"level": 7,
		"sale": false,
		"packSize": 1
	},
	ARM41: {
		"relisId": "MAT-ARM-041-EXOSQUELETTE-DE-MANUTENTION",
		"name": "Exosquelette de manutention",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 12e3,
		"g": 22e3,
		"level": 3,
		"sale": false,
		"packSize": 1,
		"battery": "BAT3"
	},
	ARM42: {
		"relisId": "MAT-ARM-042-EXO-ARMURE-D-INFANTERIE",
		"name": "Exo-armure d'infanterie",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 22e3,
		"g": 34e3,
		"level": 6,
		"sale": false,
		"packSize": 1,
		"battery": "BAT4"
	},
	ARM43: {
		"relisId": "MAT-ARM-043-EXO-ARMURE-D-ASSAUT",
		"name": "Exo-armure d'assaut",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 35e3,
		"g": 45e3,
		"level": 8,
		"sale": false,
		"packSize": 1,
		"battery": "BAT4"
	},
	ARM44: {
		"relisId": "MAT-ARM-044-EXO-ARMURE-ANTI-ENERGIE",
		"name": "Exo-armure anti-énergie",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 36e3,
		"g": 36500,
		"level": 8,
		"sale": false,
		"packSize": 1,
		"battery": "BAT4"
	},
	ARM45: {
		"relisId": "MAT-ARM-045-EXO-ARMURE-DE-RECONNAISSANCE",
		"name": "Exo-armure de reconnaissance",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 32e3,
		"g": 25e3,
		"level": 7,
		"sale": false,
		"packSize": 1,
		"battery": "BAT4"
	},
	ARM46: {
		"relisId": "MAT-ARM-046-EXO-ARMURE-DE-BRECHE",
		"name": "Exo-armure de brèche",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 42e3,
		"g": 48e3,
		"level": 9,
		"sale": false,
		"packSize": 1,
		"battery": "BAT4"
	},
	ARM47: {
		"relisId": "MAT-ARM-047-EXO-ARMURE-DE-SECOURS",
		"name": "Exo-armure de secours",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 28e3,
		"g": 31500,
		"level": 6,
		"sale": false,
		"packSize": 1,
		"battery": "BAT4"
	},
	ARM48: {
		"relisId": "MAT-ARM-048-EXO-ARMURE-HEXATECH",
		"name": "Exo-armure hexatech",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 55e3,
		"g": 39e3,
		"level": 10,
		"sale": false,
		"packSize": 1,
		"battery": "BAT5"
	},
	ARM49: {
		"relisId": "MAT-ARM-049-CAGOULE-REMBOURREE",
		"name": "Cagoule rembourrée",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 80,
		"g": 170,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM50: {
		"relisId": "MAT-ARM-050-COIFFE-ANTI-ECLATS",
		"name": "Coiffe anti-éclats",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 180,
		"g": 220,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM51: {
		"relisId": "MAT-ARM-051-SOUS-CASQUE-THERMIQUE",
		"name": "Sous-casque thermique",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 250,
		"g": 260,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM52: {
		"relisId": "MAT-ARM-052-COIFFE-CONDUCTRICE",
		"name": "Coiffe conductrice",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 400,
		"g": 290,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM53: {
		"relisId": "MAT-ARM-053-INTERFACE-NEURALE-DE-PILOTE",
		"name": "Interface neurale de pilote",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 900,
		"g": 410,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM54: {
		"relisId": "MAT-ARM-054-SOUS-CASQUE-MEDICAL-BIOSYNTHETIQUE",
		"name": "Sous-casque médical biosynthétique",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 1e3,
		"g": 270,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM55: {
		"relisId": "MAT-ARM-055-CASQUE-CIVIL-ANTICHOC",
		"name": "Casque civil antichoc",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 200,
		"g": 650,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM56: {
		"relisId": "MAT-ARM-056-CASQUE-BALISTIQUE",
		"name": "Casque balistique",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 500,
		"g": 1280,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM57: {
		"relisId": "MAT-ARM-057-CASQUE-TACTIQUE-A-VISIERE",
		"name": "Casque tactique à visière",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 1200,
		"g": 1560,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM58: {
		"relisId": "MAT-ARM-058-CASQUE-ANTI-ENERGIE",
		"name": "Casque anti-énergie",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 1400,
		"g": 1100,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM59: {
		"relisId": "MAT-ARM-059-CASQUE-ENVIRONNEMENTAL-SCELLE",
		"name": "Casque environnemental scellé",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 1800,
		"g": 1900,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM60: {
		"relisId": "MAT-ARM-060-CASQUE-DE-PILOTE",
		"name": "Casque de pilote",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 2e3,
		"g": 1150,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM61: {
		"relisId": "MAT-ARM-061-CASQUE-MEDICAL-D-INTERVENTION",
		"name": "Casque médical d'intervention",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 2400,
		"g": 1450,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM62: {
		"relisId": "MAT-ARM-062-CASQUE-FURTIF-MULTISPECTRAL",
		"name": "Casque furtif multispectral",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 3800,
		"g": 890,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	ARM63: {
		"relisId": "MAT-ARM-063-CASQUE-D-ASSAUT-LOURD",
		"name": "Casque d'assaut lourd",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 4500,
		"g": 1950,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	ARM64: {
		"relisId": "MAT-ARM-064-HEAUME-HEXATECH-RESONANT",
		"name": "Heaume hexatech résonant",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 7e3,
		"g": 1340,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	ARM65: {
		"relisId": "MAT-ARM-065-BRASSARDS-SOUPLES",
		"name": "Brassards souples",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 150,
		"g": 390,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM66: {
		"relisId": "MAT-ARM-066-AVANT-BRAS-BALISTIQUES",
		"name": "Avant-bras balistiques",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 450,
		"g": 1200,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM67: {
		"relisId": "MAT-ARM-067-GANTELETS-RENFORCES",
		"name": "Gantelets renforcés",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 800,
		"g": 980,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM68: {
		"relisId": "MAT-ARM-068-PROTECTIONS-DE-BRAS-ANTI-ENERGIE",
		"name": "Protections de bras anti-énergie",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 1200,
		"g": 1100,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM69: {
		"relisId": "MAT-ARM-069-JAMBIERES-BALISTIQUES",
		"name": "Jambières balistiques",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 500,
		"g": 1550,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM70: {
		"relisId": "MAT-ARM-070-JAMBIERES-ANTI-ENERGIE",
		"name": "Jambières anti-énergie",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 1200,
		"g": 1400,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM71: {
		"relisId": "MAT-ARM-071-JAMBIERES-MOTORISEES",
		"name": "Jambières motorisées",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 3200,
		"g": 3300,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	ARM72: {
		"relisId": "MAT-ARM-072-ENSEMBLE-MODULAIRE-INTEGRAL-DE-MEMBRES",
		"name": "Ensemble modulaire intégral de membres",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 5500,
		"g": 5700,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	ARM73: {
		"relisId": "MAT-ARM-073-COMBINAISON-ORBITALE-D-URGENCE",
		"name": "Combinaison orbitale d'urgence",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 1200,
		"g": 4200,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	ARM74: {
		"relisId": "MAT-ARM-074-COMBINAISON-EVA-DE-MAINTENANCE",
		"name": "Combinaison EVA de maintenance",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 3500,
		"g": 7800,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	ARM75: {
		"relisId": "MAT-ARM-075-COMBINAISON-EVA-INDUSTRIELLE",
		"name": "Combinaison EVA industrielle",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 6e3,
		"g": 10600,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	ARM76: {
		"relisId": "MAT-ARM-076-COMBINAISON-EVA-D-EXPLORATION",
		"name": "Combinaison EVA d'exploration",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 6500,
		"g": 6200,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	ARM77: {
		"relisId": "MAT-ARM-077-COMBINAISON-EVA-LONGUE-DUREE",
		"name": "Combinaison EVA longue durée",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 9e3,
		"g": 12300,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	ARM78: {
		"relisId": "MAT-ARM-078-COMBINAISON-EVA-BLINDEE",
		"name": "Combinaison EVA blindée",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 13e3,
		"g": 14500,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	ARM79: {
		"relisId": "MAT-ARM-079-COMBINAISON-EVA-D-ABORDAGE",
		"name": "Combinaison EVA d'abordage",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 17e3,
		"g": 16400,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	ARM80: {
		"relisId": "MAT-ARM-080-COMBINAISON-EVA-D-ENVIRONNEMENT-EXTREME",
		"name": "Combinaison EVA d'environnement extrême",
		"type": "armor",
		"packId": "relis.material-armor",
		"price": 18e3,
		"g": 15100,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	EXP1: {
		"relisId": "MAT-CON-EXP-001-GRENADE-A-FRAGMENTATION",
		"name": "Grenade à fragmentation",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 150,
		"g": 310,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	EXP2: {
		"relisId": "MAT-CON-EXP-002-GRENADE-A-CONCUSSION",
		"name": "Grenade à concussion",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 180,
		"g": 290,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	EXP3: {
		"relisId": "MAT-CON-EXP-003-GRENADE-FUMIGENE",
		"name": "Grenade fumigène",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 100,
		"g": 280,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	EXP4: {
		"relisId": "MAT-CON-EXP-004-GRENADE-FLASH",
		"name": "Grenade flash",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 200,
		"g": 410,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	EXP5: {
		"relisId": "MAT-CON-EXP-005-GRENADE-INCENDIAIRE",
		"name": "Grenade incendiaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 300,
		"g": 330,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	EXP6: {
		"relisId": "MAT-CON-EXP-006-GRENADE-CRYOGENIQUE",
		"name": "Grenade cryogénique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 350,
		"g": 280,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	EXP7: {
		"relisId": "MAT-CON-EXP-007-GRENADE-EMP",
		"name": "Grenade EMP",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 400,
		"g": 370,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	EXP8: {
		"relisId": "MAT-CON-EXP-008-GRENADE-CHIMIQUE",
		"name": "Grenade chimique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 150,
		"g": 310,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	EXP9: {
		"relisId": "MAT-CON-EXP-009-MINE-DIRECTIONNELLE",
		"name": "Mine directionnelle",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 350,
		"g": 780,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	EXP10: {
		"relisId": "MAT-CON-EXP-010-MINE-EMP",
		"name": "Mine EMP",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 500,
		"g": 930,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	EXP11: {
		"relisId": "MAT-CON-EXP-011-CHARGE-DE-DEMOLITION",
		"name": "Charge de démolition",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 600,
		"g": 620,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	EXP12: {
		"relisId": "MAT-CON-EXP-012-CHARGE-DE-BRECHE-LINEAIRE",
		"name": "Charge de brèche linéaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 700,
		"g": 890,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	CHG1: {
		"relisId": "MAT-CTR-CHG-001-PISTOLET-DE-POCHE",
		"name": "chargeur propriétaire — Pistolet de poche",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 30,
		"g": 140,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CHG2: {
		"relisId": "MAT-CTR-CHG-002-PISTOLET-DE-SERVICE",
		"name": "chargeur de service — Pistolet de service",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 80,
		"g": 140,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CHG3: {
		"relisId": "MAT-CTR-CHG-003-PISTOLET-LOURD",
		"name": "chargeur lourd — Pistolet lourd",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 120,
		"g": 140,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CHG4: {
		"relisId": "MAT-CTR-CHG-004-PISTOLET-AUTOMATIQUE",
		"name": "chargeur automatique renforcé — Pistolet automatique",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 160,
		"g": 140,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	CHG5: {
		"relisId": "MAT-CTR-CHG-005-PISTOLET-A-MODERATEUR-INTEGRE",
		"name": "chargeur compact — Pistolet à modérateur intégré",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 180,
		"g": 140,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	CHG6: {
		"relisId": "MAT-CTR-CHG-006-PROJECTEUR-DE-DARDS",
		"name": "cassette — Projecteur de dards",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 280,
		"g": 300,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CHG7: {
		"relisId": "MAT-CTR-CHG-007-PISTOLET-A-AIGUILLES",
		"name": "cassette — Pistolet à aiguilles",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 500,
		"g": 300,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	CHG8: {
		"relisId": "MAT-CTR-CHG-008-CARABINE-CIVILE",
		"name": "chargeur civil — Carabine civile",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 120,
		"g": 140,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CHG9: {
		"relisId": "MAT-CTR-CHG-009-CARABINE-DE-SECURITE",
		"name": "chargeur renforcé — Carabine de sécurité",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 160,
		"g": 140,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	CHG10: {
		"relisId": "MAT-CTR-CHG-010-FUSIL-D-ASSAUT",
		"name": "chargeur militaire — Fusil d’assaut",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 240,
		"g": 140,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CHG11: {
		"relisId": "MAT-CTR-CHG-011-FUSIL-DE-BATAILLE",
		"name": "chargeur lourd — Fusil de bataille",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 320,
		"g": 140,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	CHG12: {
		"relisId": "MAT-CTR-CHG-012-FUSIL-SEMI-AUTOMATIQUE-DE-PRECISION",
		"name": "chargeur précision — Fusil semi-automatique de précision",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 350,
		"g": 140,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	CHG13: {
		"relisId": "MAT-CTR-CHG-013-FUSIL-DE-PRECISION",
		"name": "magasin interne ou chargeur précision — Fusil de précision",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 600,
		"g": 140,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	CHG14: {
		"relisId": "MAT-CTR-CHG-014-FUSIL-ANTI-MATERIEL",
		"name": "chargeur lourd — Fusil anti-matériel",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 900,
		"g": 140,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	CHG15: {
		"relisId": "MAT-CTR-CHG-015-FUSIL-AUTOMATIQUE-A-CARTOUCHES",
		"name": "chargeur tambour — Fusil automatique à cartouches",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 300,
		"g": 140,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	CHG16: {
		"relisId": "MAT-CTR-CHG-016-MITRAILLETTE",
		"name": "chargeur de mitraillette — Mitraillette",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 180,
		"g": 140,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	CHG17: {
		"relisId": "MAT-CTR-CHG-017-ARME-DE-DEFENSE-PERSONNELLE",
		"name": "chargeur PDW — Arme de défense personnelle",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 260,
		"g": 140,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	CHG18: {
		"relisId": "MAT-CTR-CHG-018-CARABINE-SUBSONIQUE-INTEGREE",
		"name": "chargeur subsonique — Carabine subsonique intégrée",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 300,
		"g": 140,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	CHG19: {
		"relisId": "MAT-CTR-CHG-019-FUSIL-A-AIGUILLES",
		"name": "cassette — Fusil à aiguilles",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 760,
		"g": 300,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	CHG20: {
		"relisId": "MAT-CTR-CHG-020-CARABINE-ELECTROMAGNETIQUE",
		"name": "cassette de 12 + cellule 12 CE — Carabine électromagnétique",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 1e3,
		"g": 300,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	CHG21: {
		"relisId": "MAT-CTR-CHG-021-FUSIL-GAUSS",
		"name": "cassette de 8 + batterie 24 CE — Fusil Gauss",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 1500,
		"g": 300,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	CHG22: {
		"relisId": "MAT-CTR-CHG-022-MITRAILLEUSE-LEGERE",
		"name": "bande ou boîte de 100 — Mitrailleuse légère",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 1200,
		"g": 300,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	CHG23: {
		"relisId": "MAT-CTR-CHG-023-MITRAILLEUSE-LOURDE",
		"name": "bande de 150 — Mitrailleuse lourde",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 2e3,
		"g": 300,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	CHG24: {
		"relisId": "MAT-CTR-CHG-024-CANON-ROTATIF",
		"name": "bande ou trémie de 200 — Canon rotatif",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 3e3,
		"g": 300,
		"level": 8,
		"sale": false,
		"packSize": 1
	},
	BAR1: {
		"relisId": "MAT-EQP-BAR-001-DEFLECTEUR-PERSONNEL-LEGER",
		"name": "Déflecteur personnel léger",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 2500,
		"g": 650,
		"level": 2,
		"sale": false,
		"packSize": 1,
		"battery": "BAT2"
	},
	BAR2: {
		"relisId": "MAT-EQP-BAR-002-CHAMP-DE-DISPERSION-BALISTIQUE",
		"name": "Champ de dispersion balistique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 3500,
		"g": 820,
		"level": 3,
		"sale": false,
		"packSize": 1,
		"battery": "BAT3"
	},
	BAR3: {
		"relisId": "MAT-EQP-BAR-003-VOILE-ANTI-ENERGIE",
		"name": "Voile anti-énergie",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 3800,
		"g": 740,
		"level": 3,
		"sale": false,
		"packSize": 1,
		"battery": "BAT3"
	},
	BAR4: {
		"relisId": "MAT-EQP-BAR-004-CHAMP-TACTIQUE-PERSONNEL",
		"name": "Champ tactique personnel",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 5500,
		"g": 1050,
		"level": 4,
		"sale": false,
		"packSize": 1,
		"battery": "BAT3"
	},
	BAR5: {
		"relisId": "MAT-EQP-BAR-005-GENERATEUR-DE-BULLE",
		"name": "Générateur de bulle",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 8e3,
		"g": 4500,
		"level": 5,
		"sale": false,
		"packSize": 1,
		"battery": "BAT4"
	},
	BAR6: {
		"relisId": "MAT-EQP-BAR-006-PROJECTEUR-DE-MUR",
		"name": "Projecteur de mur",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 8500,
		"g": 6200,
		"level": 5,
		"sale": false,
		"packSize": 1,
		"battery": "BAT4"
	},
	BAR7: {
		"relisId": "MAT-EQP-BAR-007-BARRIERE-DIRECTIONNELLE",
		"name": "Barrière directionnelle",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 7500,
		"g": 2300,
		"level": 5,
		"sale": false,
		"packSize": 1,
		"battery": "BAT4"
	},
	BAR8: {
		"relisId": "MAT-EQP-BAR-008-CHAMP-ANTI-DEFLAGRATION",
		"name": "Champ anti-déflagration",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 7e3,
		"g": 3900,
		"level": 5,
		"sale": false,
		"packSize": 1,
		"battery": "BAT3"
	},
	BAR9: {
		"relisId": "MAT-EQP-BAR-009-VOILE-DE-DISTORSION",
		"name": "Voile de distorsion",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 8e3,
		"g": 1350,
		"level": 5,
		"sale": false,
		"packSize": 1,
		"battery": "BAT3"
	},
	BAR10: {
		"relisId": "MAT-EQP-BAR-010-BULLE-DE-QUARANTAINE",
		"name": "Bulle de quarantaine",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 6500,
		"g": 5500,
		"level": 4,
		"sale": false,
		"packSize": 1,
		"battery": "BAT3"
	},
	BAR11: {
		"relisId": "MAT-EQP-BAR-011-CAGE-DE-FARADAY-MOBILE",
		"name": "Cage de Faraday mobile",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 6e3,
		"g": 2500,
		"level": 4,
		"sale": false,
		"packSize": 1,
		"battery": "BAT3"
	},
	BAR12: {
		"relisId": "MAT-EQP-BAR-012-CHAMP-DE-PHASE",
		"name": "Champ de phase",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 12e3,
		"g": 1680,
		"level": 7,
		"sale": false,
		"packSize": 1,
		"battery": "BAT4"
	},
	BAR13: {
		"relisId": "MAT-EQP-BAR-013-BARRIERE-HEXATECH",
		"name": "Barrière hexatech",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 16e3,
		"g": 1150,
		"level": 8,
		"sale": false,
		"packSize": 1,
		"battery": "BAT4"
	},
	BAR14: {
		"relisId": "MAT-EQP-BAR-014-CHAMP-MILITAIRE-LOURD",
		"name": "Champ militaire lourd",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 22e3,
		"g": 7900,
		"level": 9,
		"sale": false,
		"packSize": 1,
		"battery": "BAT5"
	},
	MOD1: {
		"relisId": "MAT-EQP-MOD-001-VISEUR-REFLEXE",
		"name": "Viseur réflexe",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 250,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD2: {
		"relisId": "MAT-EQP-MOD-002-LUNETTE-GROSSISSANTE",
		"name": "Lunette grossissante",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 400,
		"g": 240,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD3: {
		"relisId": "MAT-EQP-MOD-003-OPTIQUE-THERMIQUE",
		"name": "Optique thermique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 800,
		"g": 320,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MOD4: {
		"relisId": "MAT-EQP-MOD-004-VISEUR-INTELLIGENT",
		"name": "Viseur intelligent",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 1500,
		"g": 290,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MOD5: {
		"relisId": "MAT-EQP-MOD-005-POINTEUR-LASER",
		"name": "Pointeur laser",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 150,
		"g": 65,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD6: {
		"relisId": "MAT-EQP-MOD-006-COMPENSATEUR-DE-RECUL",
		"name": "Compensateur de Recul",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 600,
		"g": 105,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MOD7: {
		"relisId": "MAT-EQP-MOD-007-MODERATEUR-ACOUSTIQUE",
		"name": "Modérateur acoustique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 800,
		"g": 250,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MOD8: {
		"relisId": "MAT-EQP-MOD-008-CANON-DE-PRECISION",
		"name": "Canon de précision",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 1200,
		"g": 470,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MOD9: {
		"relisId": "MAT-EQP-MOD-009-CANON-COMPACT",
		"name": "Canon compact",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 700,
		"g": 370,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MOD10: {
		"relisId": "MAT-EQP-MOD-010-POIGNEE-AVANT",
		"name": "Poignée avant",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 250,
		"g": 150,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD11: {
		"relisId": "MAT-EQP-MOD-011-BIPIED",
		"name": "Bipied",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 300,
		"g": 340,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD12: {
		"relisId": "MAT-EQP-MOD-012-LAMPE-TACTIQUE",
		"name": "Lampe tactique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 100,
		"g": 80,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD13: {
		"relisId": "MAT-EQP-MOD-013-LANCE-GRENADES-SOUS-CANON",
		"name": "Lance-grenades sous-canon",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 2500,
		"g": 850,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	MOD14: {
		"relisId": "MAT-EQP-MOD-014-CHARGEUR-ETENDU",
		"name": "Chargeur étendu",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 500,
		"g": 185,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MOD15: {
		"relisId": "MAT-EQP-MOD-015-ADAPTATEUR-DE-BATTERIE-RAPIDE",
		"name": "Adaptateur de batterie rapide",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 500,
		"g": 70,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MOD16: {
		"relisId": "MAT-EQP-MOD-016-BAIONNETTE-MODULAIRE",
		"name": "Baïonnette modulaire",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 200,
		"g": 245,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD17: {
		"relisId": "MAT-EQP-MOD-017-PLAQUE-TRAUMATIQUE",
		"name": "Plaque traumatique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 400,
		"g": 900,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD18: {
		"relisId": "MAT-EQP-MOD-018-PLAQUE-ANTI-ENERGIE",
		"name": "Plaque anti-énergie",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 700,
		"g": 710,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MOD19: {
		"relisId": "MAT-EQP-MOD-019-JOINTS-SCELLES",
		"name": "Joints scellés",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 300,
		"g": 340,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD20: {
		"relisId": "MAT-EQP-MOD-020-FILTRE-RESPIRATOIRE",
		"name": "Filtre respiratoire",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 250,
		"g": 220,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD21: {
		"relisId": "MAT-EQP-MOD-021-RESERVE-D-OXYGENE",
		"name": "Réserve d'oxygène",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 500,
		"g": 950,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD22: {
		"relisId": "MAT-EQP-MOD-022-COMMUNICATEUR-TACTIQUE",
		"name": "Communicateur tactique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 300,
		"g": 130,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD23: {
		"relisId": "MAT-EQP-MOD-023-VISION-NOCTURNE",
		"name": "Vision nocturne",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 400,
		"g": 155,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD24: {
		"relisId": "MAT-EQP-MOD-024-VISION-THERMIQUE",
		"name": "Vision thermique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 800,
		"g": 245,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MOD25: {
		"relisId": "MAT-EQP-MOD-025-SCANNER-ENVIRONNEMENTAL",
		"name": "Scanner environnemental",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 900,
		"g": 265,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MOD26: {
		"relisId": "MAT-EQP-MOD-026-INJECTEUR-MEDICAL",
		"name": "Injecteur médical",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 500,
		"g": 180,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MOD27: {
		"relisId": "MAT-EQP-MOD-027-BOTTES-MAGNETIQUES",
		"name": "Bottes magnétiques",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 800,
		"g": 1100,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MOD28: {
		"relisId": "MAT-EQP-MOD-028-SERVOMOTEURS-DE-MOBILITE",
		"name": "Servomoteurs de mobilité",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 1800,
		"g": 1900,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MOD29: {
		"relisId": "MAT-EQP-MOD-029-REVETEMENT-FURTIF",
		"name": "Revêtement furtif",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 2e3,
		"g": 810,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MOD30: {
		"relisId": "MAT-EQP-MOD-030-COMPARTIMENT-RENFORCE",
		"name": "Compartiment renforcé",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 350,
		"g": 260,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD31: {
		"relisId": "MAT-EQP-MOD-031-MAILLAGE-DE-FARADAY",
		"name": "Maillage de Faraday",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 900,
		"g": 590,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MOD32: {
		"relisId": "MAT-EQP-MOD-032-SUPPORT-VITAL-COMPACT",
		"name": "Support vital compact",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 2500,
		"g": 1840,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MOD33: {
		"relisId": "MAT-EQP-MOD-033-BORD-RENFORCE",
		"name": "Bord renforcé",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 400,
		"g": 620,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD34: {
		"relisId": "MAT-EQP-MOD-034-REVETEMENT-ANTI-ENERGIE",
		"name": "Revêtement anti-énergie",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 700,
		"g": 510,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MOD35: {
		"relisId": "MAT-EQP-MOD-035-FIXATION-A-DEGAGEMENT-RAPIDE",
		"name": "Fixation à dégagement rapide",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 250,
		"g": 110,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD36: {
		"relisId": "MAT-EQP-MOD-036-PROJECTEUR-LUMINEUX",
		"name": "Projecteur lumineux",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 150,
		"g": 130,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MOD37: {
		"relisId": "MAT-EQP-MOD-037-CONDENSATEUR-DE-RESERVE",
		"name": "Condensateur de réserve",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 1500,
		"g": 340,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MOD38: {
		"relisId": "MAT-EQP-MOD-038-RADIATEUR-DE-CHAMP",
		"name": "Radiateur de champ",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 1200,
		"g": 360,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MOD39: {
		"relisId": "MAT-EQP-MOD-039-LENTILLE-DIRECTIONNELLE",
		"name": "Lentille directionnelle",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 2e3,
		"g": 260,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	MOD40: {
		"relisId": "MAT-EQP-MOD-040-EMETTEUR-DEPORTE",
		"name": "Émetteur déporté",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 2500,
		"g": 490,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	BAT1: {
		"relisId": "MAT-RES-BAT-001-MICROCELLULE-STANDARD",
		"name": "Microcellule standard",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": 60,
		"g": 45,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	BAT2: {
		"relisId": "MAT-RES-BAT-002-CELLULE-LEGERE-STANDARD",
		"name": "Cellule légère standard",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": 120,
		"g": 135,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	BAT3: {
		"relisId": "MAT-RES-BAT-003-BATTERIE-STANDARD",
		"name": "Batterie standard",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": 300,
		"g": 350,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	BAT4: {
		"relisId": "MAT-RES-BAT-004-BATTERIE-LOURDE",
		"name": "Batterie lourde",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": 900,
		"g": 820,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	BAT5: {
		"relisId": "MAT-RES-BAT-005-BLOC-INDUSTRIEL",
		"name": "Bloc industriel",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": 2500,
		"g": 2900,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	BAT6: {
		"relisId": "MAT-RES-BAT-006-MICROCELLULE-HAUTE-DECHARGE",
		"name": "Microcellule haute décharge",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": 180,
		"g": 80,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	BAT7: {
		"relisId": "MAT-RES-BAT-007-BATTERIE-LONGUE-DUREE",
		"name": "Batterie longue durée",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": 650,
		"g": 560,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	BAT8: {
		"relisId": "MAT-RES-BAT-008-CELLULE-PLASMA-TACTIQUE",
		"name": "Cellule plasma tactique",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": 800,
		"g": 390,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	BAT9: {
		"relisId": "MAT-RES-BAT-009-ACCUMULATEUR-CRISTALLIN",
		"name": "Accumulateur cristallin",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": 1e3,
		"g": 420,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	BAT10: {
		"relisId": "MAT-RES-BAT-010-MODULE-SOLAIRE-DE-SURVIE",
		"name": "Module solaire de survie",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": 500,
		"g": 690,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	BAT11: {
		"relisId": "MAT-RES-BAT-011-BLOC-EXTERNE-UNIVERSEL",
		"name": "Bloc externe universel",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": 1500,
		"g": 1850,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	"MAT-RES-COEUR-ECARLITHE": {
		"relisId": "MAT-RES-COEUR-ECARLITHE",
		"name": "Cœur d’Écarlithe incolore",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": 15e3,
		"g": 85,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	"MAT-RES-CREDIT": {
		"relisId": "MAT-RES-CREDIT",
		"name": "Crédit physique",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": 0,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	"MAT-RES-ECARLITHE-BRUTE": {
		"relisId": "MAT-RES-ECARLITHE-BRUTE",
		"name": "Écarlithe noire brute",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": 6e3,
		"g": 180,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	WPN1: {
		"relisId": "MAT-WPN-001-OBJET-IMPROVISE-LEGER",
		"name": "Objet improvisé léger",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": null,
		"g": 350,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	WPN2: {
		"relisId": "MAT-WPN-002-OBJET-IMPROVISE-STANDARD",
		"name": "Objet improvisé standard",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": null,
		"g": 1200,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	WPN3: {
		"relisId": "MAT-WPN-003-OBJET-IMPROVISE-LOURD",
		"name": "Objet improvisé lourd",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": null,
		"g": 3400,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	WPN4: {
		"relisId": "MAT-WPN-004-COUTEAU-UTILITAIRE",
		"name": "Couteau utilitaire",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 80,
		"g": 180,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN5: {
		"relisId": "MAT-WPN-005-MATRAQUE",
		"name": "Matraque",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 70,
		"g": 480,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN6: {
		"relisId": "MAT-WPN-006-GOURDIN",
		"name": "Gourdin",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 30,
		"g": 780,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN7: {
		"relisId": "MAT-WPN-007-BATON",
		"name": "Bâton",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 40,
		"g": 1050,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN8: {
		"relisId": "MAT-WPN-008-MACHETTE",
		"name": "Machette",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 120,
		"g": 610,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN9: {
		"relisId": "MAT-WPN-009-HACHETTE",
		"name": "Hachette",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 110,
		"g": 720,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN10: {
		"relisId": "MAT-WPN-010-MARTEAU-UTILITAIRE",
		"name": "Marteau utilitaire",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 90,
		"g": 870,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN11: {
		"relisId": "MAT-WPN-011-LANCE-COURTE",
		"name": "Lance courte",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 100,
		"g": 990,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN12: {
		"relisId": "MAT-WPN-012-PIED-DE-BICHE",
		"name": "Pied-de-biche",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 50,
		"g": 1450,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN13: {
		"relisId": "MAT-WPN-013-EPEE-COURTE",
		"name": "Épée courte",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 300,
		"g": 910,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN14: {
		"relisId": "MAT-WPN-014-EPEE-LONGUE",
		"name": "Épée longue",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 500,
		"g": 1300,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN15: {
		"relisId": "MAT-WPN-015-SABRE-COURBE",
		"name": "Sabre courbe",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 650,
		"g": 1150,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN16: {
		"relisId": "MAT-WPN-016-RAPIERE",
		"name": "Rapière",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 750,
		"g": 870,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN17: {
		"relisId": "MAT-WPN-017-HACHE-DE-GUERRE",
		"name": "Hache de guerre",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 550,
		"g": 1560,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN18: {
		"relisId": "MAT-WPN-018-MARTEAU-DE-GUERRE",
		"name": "Marteau de guerre",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 650,
		"g": 1810,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN19: {
		"relisId": "MAT-WPN-019-MASSE-D-ARMES",
		"name": "Masse d'armes",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 450,
		"g": 1430,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN20: {
		"relisId": "MAT-WPN-020-FLEAU",
		"name": "Fléau",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 700,
		"g": 1740,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN21: {
		"relisId": "MAT-WPN-021-LANCE-LONGUE",
		"name": "Lance longue",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 400,
		"g": 1920,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN22: {
		"relisId": "MAT-WPN-022-HALLEBARDE",
		"name": "Hallebarde",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 900,
		"g": 2650,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN23: {
		"relisId": "MAT-WPN-023-GLAIVE",
		"name": "Glaive",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 800,
		"g": 2350,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN24: {
		"relisId": "MAT-WPN-024-ESPADON",
		"name": "Espadon",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1100,
		"g": 2980,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN25: {
		"relisId": "MAT-WPN-025-GRANDE-HACHE",
		"name": "Grande hache",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1200,
		"g": 3470,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN26: {
		"relisId": "MAT-WPN-026-MASSE-LOURDE",
		"name": "Masse lourde",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1300,
		"g": 4100,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN27: {
		"relisId": "MAT-WPN-027-FOUET-MONOFILAMENT",
		"name": "Fouet monofilament",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 3500,
		"g": 740,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	WPN28: {
		"relisId": "MAT-WPN-028-VIBRALAME",
		"name": "Vibralame",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 2500,
		"g": 1030,
		"level": 3,
		"sale": false,
		"packSize": 1,
		"battery": "BAT2"
	},
	WPN29: {
		"relisId": "MAT-WPN-029-LAME-PHOTONIQUE",
		"name": "Lame photonique",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 5500,
		"g": 960,
		"level": 5,
		"sale": false,
		"packSize": 1,
		"battery": "BAT2"
	},
	WPN30: {
		"relisId": "MAT-WPN-030-LANCE-DE-PHASE",
		"name": "Lance de phase",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 7800,
		"g": 1490,
		"level": 6,
		"sale": false,
		"packSize": 1,
		"battery": "BAT3"
	},
	WPN31: {
		"relisId": "MAT-WPN-031-PISTOLET-DE-POCHE",
		"name": "Pistolet de poche",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 300,
		"g": 440,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"CHG1",
			"BAL-22LR",
			4
		]
	},
	WPN32: {
		"relisId": "MAT-WPN-032-PISTOLET-DE-SERVICE",
		"name": "Pistolet de service",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 800,
		"g": 760,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"CHG2",
			"BAL-9P",
			12
		]
	},
	WPN33: {
		"relisId": "MAT-WPN-033-PISTOLET-LOURD",
		"name": "Pistolet lourd",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1200,
		"g": 1200,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN34: {
		"relisId": "MAT-WPN-034-REVOLVER-DE-CAMPAGNE",
		"name": "Revolver de campagne",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1100,
		"g": 970,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN35: {
		"relisId": "MAT-WPN-035-PISTOLET-AUTOMATIQUE",
		"name": "Pistolet automatique",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1600,
		"g": 920,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN36: {
		"relisId": "MAT-WPN-036-PISTOLET-A-MODERATEUR-INTEGRE",
		"name": "Pistolet à modérateur intégré",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1800,
		"g": 820,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN37: {
		"relisId": "MAT-WPN-037-PROJECTEUR-DE-DARDS",
		"name": "Projecteur de dards",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1400,
		"g": 600,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN38: {
		"relisId": "MAT-WPN-038-PISTOLET-LASER",
		"name": "Pistolet laser",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 2200,
		"g": 720,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN39: {
		"relisId": "MAT-WPN-039-PISTOLET-LASER-DE-PRECISION",
		"name": "Pistolet laser de précision",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 3800,
		"g": 880,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN40: {
		"relisId": "MAT-WPN-040-PISTOLET-PLASMA",
		"name": "Pistolet plasma",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 4500,
		"g": 1050,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	WPN41: {
		"relisId": "MAT-WPN-041-PISTOLET-A-ARC",
		"name": "Pistolet à arc",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 2600,
		"g": 950,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN42: {
		"relisId": "MAT-WPN-042-PISTOLET-SONIQUE",
		"name": "Pistolet sonique",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 3e3,
		"g": 810,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN43: {
		"relisId": "MAT-WPN-043-PISTOLET-A-AIGUILLES",
		"name": "Pistolet à aiguilles",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 2500,
		"g": 770,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN44: {
		"relisId": "MAT-WPN-044-PISTOLET-HEXATECH",
		"name": "Pistolet hexatech",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 5e3,
		"g": 850,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	WPN45: {
		"relisId": "MAT-WPN-045-CARABINE-CIVILE",
		"name": "Carabine civile",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1200,
		"g": 2800,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"CHG8",
			"BAL556",
			10
		]
	},
	WPN46: {
		"relisId": "MAT-WPN-046-CARABINE-DE-SECURITE",
		"name": "Carabine de sécurité",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1600,
		"g": 3100,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"CHG9",
			"BAL-762C",
			20
		]
	},
	WPN47: {
		"relisId": "MAT-WPN-047-FUSIL-D-ASSAUT",
		"name": "Fusil d'assaut",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 2400,
		"g": 3600,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN48: {
		"relisId": "MAT-WPN-048-FUSIL-DE-BATAILLE",
		"name": "Fusil de bataille",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 3200,
		"g": 4300,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN49: {
		"relisId": "MAT-WPN-049-FUSIL-SEMI-AUTOMATIQUE-DE-PRECISION",
		"name": "Fusil semi-automatique de précision",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 3500,
		"g": 4100,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN50: {
		"relisId": "MAT-WPN-050-FUSIL-A-VERROU",
		"name": "Fusil à verrou",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 2800,
		"g": 3900,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN51: {
		"relisId": "MAT-WPN-051-FUSIL-DE-PRECISION",
		"name": "Fusil de précision",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 6e3,
		"g": 5200,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	WPN52: {
		"relisId": "MAT-WPN-052-FUSIL-ANTI-MATERIEL",
		"name": "Fusil anti-matériel",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 9e3,
		"g": 9800,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	WPN53: {
		"relisId": "MAT-WPN-053-FUSIL-A-POMPE",
		"name": "Fusil à pompe",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1600,
		"g": 3300,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"",
			"CART-12",
			6
		]
	},
	WPN54: {
		"relisId": "MAT-WPN-054-FUSIL-AUTOMATIQUE-A-CARTOUCHES",
		"name": "Fusil automatique à cartouches",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 3e3,
		"g": 4150,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN55: {
		"relisId": "MAT-WPN-055-MITRAILLETTE",
		"name": "Mitraillette",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1800,
		"g": 2400,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN56: {
		"relisId": "MAT-WPN-056-ARME-DE-DEFENSE-PERSONNELLE",
		"name": "Arme de défense personnelle",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 2600,
		"g": 2100,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN57: {
		"relisId": "MAT-WPN-057-CARABINE-SUBSONIQUE-INTEGREE",
		"name": "Carabine subsonique intégrée",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 3e3,
		"g": 2850,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN58: {
		"relisId": "MAT-WPN-058-FUSIL-A-AIGUILLES",
		"name": "Fusil à aiguilles",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 3800,
		"g": 3e3,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN59: {
		"relisId": "MAT-WPN-059-FUSIL-TRANQUILLISANT",
		"name": "Fusil tranquillisant",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 2200,
		"g": 3250,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN60: {
		"relisId": "MAT-WPN-060-LANCE-HARPON",
		"name": "Lance-harpon",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1800,
		"g": 5100,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN61: {
		"relisId": "MAT-WPN-061-CARABINE-ELECTROMAGNETIQUE",
		"name": "Carabine électromagnétique",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 5e3,
		"g": 3450,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	WPN62: {
		"relisId": "MAT-WPN-062-FUSIL-GAUSS",
		"name": "Fusil Gauss",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 7500,
		"g": 5400,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	WPN63: {
		"relisId": "MAT-WPN-063-CARABINE-LASER",
		"name": "Carabine laser",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 2800,
		"g": 2550,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN64: {
		"relisId": "MAT-WPN-064-FUSIL-LASER",
		"name": "Fusil laser",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 3800,
		"g": 3350,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN65: {
		"relisId": "MAT-WPN-065-FUSIL-LASER-DE-PRECISION",
		"name": "Fusil laser de précision",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 6500,
		"g": 4320,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	WPN66: {
		"relisId": "MAT-WPN-066-FUSIL-LASER-A-IMPULSIONS",
		"name": "Fusil laser à impulsions",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 5e3,
		"g": 3700,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN67: {
		"relisId": "MAT-WPN-067-CARABINE-PLASMA",
		"name": "Carabine plasma",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 4500,
		"g": 3150,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN68: {
		"relisId": "MAT-WPN-068-FUSIL-PLASMA",
		"name": "Fusil plasma",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 7e3,
		"g": 4080,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	WPN69: {
		"relisId": "MAT-WPN-069-PROJECTEUR-PLASMA",
		"name": "Projecteur plasma",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 8500,
		"g": 5950,
		"level": 7,
		"sale": false,
		"packSize": 1
	},
	WPN70: {
		"relisId": "MAT-WPN-070-FUSIL-A-ARC",
		"name": "Fusil à arc",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 4e3,
		"g": 3750,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN71: {
		"relisId": "MAT-WPN-071-DISRUPTEUR-EMP",
		"name": "Disrupteur EMP",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 5500,
		"g": 3100,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	WPN72: {
		"relisId": "MAT-WPN-072-FUSIL-SONIQUE",
		"name": "Fusil sonique",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 4800,
		"g": 3900,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	WPN73: {
		"relisId": "MAT-WPN-073-PROJECTEUR-THERMIQUE",
		"name": "Projecteur thermique",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 5e3,
		"g": 4450,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	WPN74: {
		"relisId": "MAT-WPN-074-FUSIL-CRYOGENIQUE",
		"name": "Fusil cryogénique",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 5200,
		"g": 4e3,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	WPN75: {
		"relisId": "MAT-WPN-075-FUSIL-HEXATECH",
		"name": "Fusil hexatech",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 7500,
		"g": 3300,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	WPN76: {
		"relisId": "MAT-WPN-076-FUSIL-DE-PHASE",
		"name": "Fusil de phase",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 11e3,
		"g": 3550,
		"level": 8,
		"sale": false,
		"packSize": 1
	},
	WPN77: {
		"relisId": "MAT-WPN-077-ARC-COURT",
		"name": "Arc court",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 300,
		"g": 900,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"",
			"ARW-SHORT",
			1
		]
	},
	WPN78: {
		"relisId": "MAT-WPN-078-ARC-LONG",
		"name": "Arc long",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 600,
		"g": 1270,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN79: {
		"relisId": "MAT-WPN-079-ARC-COMPOSITE",
		"name": "Arc composite",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 900,
		"g": 1090,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN80: {
		"relisId": "MAT-WPN-080-ARBALETE-LEGERE",
		"name": "Arbalète légère",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 500,
		"g": 1800,
		"level": 1,
		"sale": true,
		"packSize": 1,
		"feed": [
			"",
			"BOLT-LIGHT",
			1
		]
	},
	WPN81: {
		"relisId": "MAT-WPN-081-ARBALETE-LOURDE",
		"name": "Arbalète lourde",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1e3,
		"g": 3400,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN82: {
		"relisId": "MAT-WPN-082-ARBALETE-A-REPETITION",
		"name": "Arbalète à répétition",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1400,
		"g": 2800,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN83: {
		"relisId": "MAT-WPN-083-JAVELOT",
		"name": "Javelot",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 50,
		"g": 740,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN84: {
		"relisId": "MAT-WPN-084-DISQUE-DE-LANCER",
		"name": "Disque de lancer",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 120,
		"g": 360,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN85: {
		"relisId": "MAT-WPN-085-MITRAILLEUSE-LEGERE",
		"name": "Mitrailleuse légère",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 6e3,
		"g": 7800,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN86: {
		"relisId": "MAT-WPN-086-MITRAILLEUSE-LOURDE",
		"name": "Mitrailleuse lourde",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1e4,
		"g": 11900,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	WPN87: {
		"relisId": "MAT-WPN-087-CANON-ROTATIF",
		"name": "Canon rotatif",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 15e3,
		"g": 16800,
		"level": 8,
		"sale": false,
		"packSize": 1
	},
	WPN88: {
		"relisId": "MAT-WPN-088-REPETEUR-LASER-LOURD",
		"name": "Répéteur laser lourd",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 12e3,
		"g": 9200,
		"level": 7,
		"sale": false,
		"packSize": 1
	},
	WPN89: {
		"relisId": "MAT-WPN-089-LANCE-GRENADES-ROTATIF",
		"name": "Lance-grenades rotatif",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 4500,
		"g": 6200,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN90: {
		"relisId": "MAT-WPN-090-LANCE-ROQUETTES",
		"name": "Lance-roquettes",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 7e3,
		"g": 7500,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	WPN91: {
		"relisId": "MAT-WPN-091-LANCE-MISSILES-GUIDES",
		"name": "Lance-missiles guidés",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 12e3,
		"g": 10400,
		"level": 7,
		"sale": false,
		"packSize": 1
	},
	WPN92: {
		"relisId": "MAT-WPN-092-LANCE-FLAMMES",
		"name": "Lance-flammes",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 5e3,
		"g": 6600,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN93: {
		"relisId": "MAT-WPN-093-GRIFFES-OU-TALONS",
		"name": "Griffes ou talons",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": null,
		"g": null,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	WPN94: {
		"relisId": "MAT-WPN-094-CROCS-OU-MANDIBULES",
		"name": "Crocs ou mandibules",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": null,
		"g": null,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	WPN95: {
		"relisId": "MAT-WPN-095-CORNES-BOIS-OU-SABOTS",
		"name": "Cornes, bois ou sabots",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": null,
		"g": null,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	WPN96: {
		"relisId": "MAT-WPN-096-APPENDICE-SPECIALISE",
		"name": "Appendice spécialisé",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": null,
		"g": null,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	WPN97: {
		"relisId": "MAT-WPN-097-RONDACHE-COMPOSITE",
		"name": "Rondache composite",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 300,
		"g": 1450,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN98: {
		"relisId": "MAT-WPN-098-BOUCLIER-ANTI-EMEUTE",
		"name": "Bouclier anti-émeute",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 800,
		"g": 3350,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	WPN99: {
		"relisId": "MAT-WPN-099-BOUCLIER-TACTIQUE",
		"name": "Bouclier tactique",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1500,
		"g": 4200,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	WPN100: {
		"relisId": "MAT-WPN-100-PAVOIS-BALISTIQUE",
		"name": "Pavois balistique",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 2500,
		"g": 6700,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN101: {
		"relisId": "MAT-WPN-101-BOUCLIER-D-ASSAUT-BALISTIQUE",
		"name": "Bouclier d'assaut balistique",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 3500,
		"g": 8900,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN102: {
		"relisId": "MAT-WPN-102-BOUCLIER-ANTI-ENERGIE",
		"name": "Bouclier anti-énergie",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 3800,
		"g": 3850,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN103: {
		"relisId": "MAT-WPN-103-ECU-ELECTRO-REACTIF",
		"name": "Écu électro-réactif",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 5e3,
		"g": 4450,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN104: {
		"relisId": "MAT-WPN-104-BOUCLIER-DE-LUMIERE-SOLIDE",
		"name": "Bouclier de lumière solide",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 6500,
		"g": 1800,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	WPN105: {
		"relisId": "MAT-WPN-105-BOUCLIER-TACTIQUE-DEPLOYABLE",
		"name": "Bouclier tactique déployable",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 3e3,
		"g": 3750,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	WPN106: {
		"relisId": "MAT-WPN-106-BOUCLIER-DE-BRECHE",
		"name": "Bouclier de brèche",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 5500,
		"g": 5900,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	WPN107: {
		"relisId": "MAT-WPN-107-BOUCLIER-MEDICAL-D-EXTRACTION",
		"name": "Bouclier médical d'extraction",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 5e3,
		"g": 5200,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	WPN108: {
		"relisId": "MAT-WPN-108-ECU-HEXATECH-RESONANT",
		"name": "Écu hexatech résonant",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 8e3,
		"g": 3800,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	WPN109: {
		"relisId": "MAT-WPN-109-PAVOIS-D-EXO-ARMURE",
		"name": "Pavois d'exo-armure",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 1e4,
		"g": 9900,
		"level": 7,
		"sale": false,
		"packSize": 1
	},
	WPN110: {
		"relisId": "MAT-WPN-110-EGIDE-ENERGETIQUE-DE-DUEL",
		"name": "Égide énergétique de duel",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 7e3,
		"g": 1550,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	"MAT-WPN-PRANA-TECHNOLAME": {
		"relisId": "MAT-WPN-PRANA-TECHNOLAME",
		"name": "Techno-lame de Prana",
		"type": "weapon",
		"packId": "relis.material-weapons",
		"price": 24e3,
		"g": 940,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	"MIS-90": {
		"relisId": "MIS-90",
		"name": "Missile guidé 90 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 500,
		"g": 300,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MYS1: {
		"relisId": "MYS-001",
		"name": "Baume liquide d’accord",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 150,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS2: {
		"relisId": "MYS-002",
		"name": "Égide prismatique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 150,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS3: {
		"relisId": "MYS-003",
		"name": "Armure scintillante en suspension",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 150,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS4: {
		"relisId": "MYS-004",
		"name": "Fiole de pas lumineux",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 150,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS5: {
		"relisId": "MYS-005",
		"name": "Solvant de dissipation mineure",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 150,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS6: {
		"relisId": "MYS-006",
		"name": "Philtre d’analyse arcanique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 500,
		"g": 85,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MYS7: {
		"relisId": "MYS-007",
		"name": "Élixir d’invisibilité brève",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 500,
		"g": 85,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MYS8: {
		"relisId": "MYS-008",
		"name": "Potion de résistance accordée",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 500,
		"g": 85,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MYS9: {
		"relisId": "MYS-009",
		"name": "Tonique de transfert vital",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 190,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS10: {
		"relisId": "MYS-010",
		"name": "Élixir purgatif pranique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 190,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS11: {
		"relisId": "MYS-011",
		"name": "Regain somatique en ampoule",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 190,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS12: {
		"relisId": "MYS-012",
		"name": "Souffle prolongé distillé",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 190,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS13: {
		"relisId": "MYS-013",
		"name": "Poussée musculaire bioactive",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 190,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS14: {
		"relisId": "MYS-014",
		"name": "Régénérant vital",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1880,
		"g": 85,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	MYS15: {
		"relisId": "MYS-015",
		"name": "Purificateur profond",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1880,
		"g": 85,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	MYS16: {
		"relisId": "MYS-016",
		"name": "Élixir de sommeil réparateur",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1880,
		"g": 85,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	MYS17: {
		"relisId": "MYS-017",
		"name": "Réversion superficielle en fiole",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS18: {
		"relisId": "MYS-018",
		"name": "Voile probabiliste liquide",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS19: {
		"relisId": "MYS-019",
		"name": "Ancre de phase ingérable",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS20: {
		"relisId": "MYS-020",
		"name": "Fiole de faille brève",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS21: {
		"relisId": "MYS-021",
		"name": "Suspension gravifique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS22: {
		"relisId": "MYS-022",
		"name": "Lecture causale distillée",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS23: {
		"relisId": "MYS-023",
		"name": "Distorsion de portée en gouttes",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS24: {
		"relisId": "MYS-024",
		"name": "Élixir de coïncidence",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 2250,
		"g": 85,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	MYS25: {
		"relisId": "MYS-025",
		"name": "Matrice de Trait de Mana",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 200,
		"g": 55,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS26: {
		"relisId": "MYS-026",
		"name": "Matrice de Main d’accord",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 300,
		"g": 75,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS27: {
		"relisId": "MYS-027",
		"name": "Matrice de Lueur spectrale",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 350,
		"g": 85,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS28: {
		"relisId": "MYS-028",
		"name": "Matrice de Détection d’accord",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 250,
		"g": 65,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS29: {
		"relisId": "MYS-029",
		"name": "Matrice de Sceau mineur",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 150,
		"g": 45,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS30: {
		"relisId": "MYS-030",
		"name": "Matrice de Lance hexarcane",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 450,
		"g": 45,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS31: {
		"relisId": "MYS-031",
		"name": "Matrice de Baume d’accord",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 450,
		"g": 45,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS32: {
		"relisId": "MYS-032",
		"name": "Matrice de Dissipation mineure",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 355,
		"g": 40,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS33: {
		"relisId": "MYS-033",
		"name": "Matrice d’Invocation d’outil",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 600,
		"g": 55,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS34: {
		"relisId": "MYS-034",
		"name": "Matrice de Barrière prismatique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1180,
		"g": 40,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MYS35: {
		"relisId": "MYS-035",
		"name": "Matrice d’Analyse arcanique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1500,
		"g": 45,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MYS36: {
		"relisId": "MYS-036",
		"name": "Matrice de Cercle de baume",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 850,
		"g": 35,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MYS37: {
		"relisId": "MYS-037",
		"name": "Matrice de Cisaillement",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 300,
		"g": 55,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS38: {
		"relisId": "MYS-038",
		"name": "Matrice de Lecture de résonance",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 450,
		"g": 75,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS39: {
		"relisId": "MYS-039",
		"name": "Matrice de Fil vectoriel",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 450,
		"g": 75,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS40: {
		"relisId": "MYS-040",
		"name": "Matrice d’Ancre locale",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 375,
		"g": 65,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS41: {
		"relisId": "MYS-041",
		"name": "Matrice de Courbe de projectile",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 300,
		"g": 55,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS42: {
		"relisId": "MYS-042",
		"name": "Matrice de Nœud vectoriel",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 675,
		"g": 45,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS43: {
		"relisId": "MYS-043",
		"name": "Matrice de Faille brève",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 675,
		"g": 45,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MYS44: {
		"relisId": "MYS-044",
		"name": "Matrice de Suspension locale",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 530,
		"g": 40,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MYS45: {
		"relisId": "MYS-045",
		"name": "Matrice de Lecture causale",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 675,
		"g": 45,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MYS46: {
		"relisId": "MYS-046",
		"name": "Matrice de Saut spatial",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3830,
		"g": 35,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	MYS47: {
		"relisId": "MYS-047",
		"name": "Matrice de Champ de stase",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3830,
		"g": 35,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	MYS48: {
		"relisId": "MYS-048",
		"name": "Matrice de Tissage de coïncidence",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 3830,
		"g": 35,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	MYS49: {
		"relisId": "MYS-049",
		"name": "Baguette de projection thermique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 1500,
		"g": 355,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS50: {
		"relisId": "MYS-050",
		"name": "Baguette de foudre conduite",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 5e3,
		"g": 390,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MYS51: {
		"relisId": "MYS-051",
		"name": "Focalisateur de baume",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 15e3,
		"g": 490,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	MYS52: {
		"relisId": "MYS-052",
		"name": "Égide prismatique portative",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 15e3,
		"g": 540,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	MYS53: {
		"relisId": "MYS-053",
		"name": "Projecteur d’illusions",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 15e3,
		"g": 470,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	MYS54: {
		"relisId": "MYS-054",
		"name": "Dissipateur d’accord",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 5e4,
		"g": 515,
		"level": 7,
		"sale": false,
		"packSize": 1
	},
	MYS55: {
		"relisId": "MYS-055",
		"name": "Baguette de manifestation",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 5e4,
		"g": 600,
		"level": 7,
		"sale": false,
		"packSize": 1
	},
	MYS56: {
		"relisId": "MYS-056",
		"name": "Focalisateur de translocation",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 5e4,
		"g": 490,
		"level": 7,
		"sale": false,
		"packSize": 1
	},
	MYS57: {
		"relisId": "MYS-057",
		"name": "Tige vectorielle",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 7500,
		"g": 420,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MYS58: {
		"relisId": "MYS-058",
		"name": "Focalisateur de phase",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 22500,
		"g": 460,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	MYS59: {
		"relisId": "MYS-059",
		"name": "Projecteur de probabilité",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 22500,
		"g": 380,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	MYS60: {
		"relisId": "MYS-060",
		"name": "Lecteur de résonance",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 75e3,
		"g": 580,
		"level": 7,
		"sale": false,
		"packSize": 1
	},
	MYS61: {
		"relisId": "MYS-061",
		"name": "Tisseur gravitationnel",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 75e3,
		"g": 600,
		"level": 7,
		"sale": false,
		"packSize": 1
	},
	MYS62: {
		"relisId": "MYS-062",
		"name": "Porte-balise de Flux",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 225e3,
		"g": 650,
		"level": 9,
		"sale": false,
		"packSize": 1
	},
	MYS63: {
		"relisId": "MYS-063",
		"name": "Dissociateur de Flux",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 225e3,
		"g": 560,
		"level": 9,
		"sale": false,
		"packSize": 1
	},
	MYS64: {
		"relisId": "MYS-064",
		"name": "Oracle portatif du courant",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 225e3,
		"g": 780,
		"level": 9,
		"sale": false,
		"packSize": 1
	},
	MYS65: {
		"relisId": "MYS-065",
		"name": "Craie d’accord hexarcane",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 50,
		"g": 85,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	MYS66: {
		"relisId": "MYS-066",
		"name": "Encens de stabilisation",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 55,
		"g": 40,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	MYS67: {
		"relisId": "MYS-067",
		"name": "Cristal d’accord vierge",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 350,
		"g": 95,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS68: {
		"relisId": "MYS-068",
		"name": "Poudre prismatique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 180,
		"g": 60,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS69: {
		"relisId": "MYS-069",
		"name": "Fil d’argent conducteur",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 120,
		"g": 130,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS70: {
		"relisId": "MYS-070",
		"name": "Eau de dissolution arcanique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 125,
		"g": 110,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS71: {
		"relisId": "MYS-071",
		"name": "Sable de résonance",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 210,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS72: {
		"relisId": "MYS-072",
		"name": "Ancre vectorielle miniature",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 250,
		"g": 280,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS73: {
		"relisId": "MYS-073",
		"name": "Ruban de phase",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 175,
		"g": 90,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS74: {
		"relisId": "MYS-074",
		"name": "Pendule causal calibré",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 1800,
		"g": 160,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MYS75: {
		"relisId": "MYS-075",
		"name": "Sérum d’engagement volontaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 65,
		"g": 40,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	MYS76: {
		"relisId": "MYS-076",
		"name": "Fibre vivante conductrice",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 125,
		"g": 75,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS77: {
		"relisId": "MYS-077",
		"name": "Baume de méridiens",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 120,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS78: {
		"relisId": "MYS-078",
		"name": "Témoin biologique scellé",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 80,
		"g": 50,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS79: {
		"relisId": "MYS-079",
		"name": "Nécessaire de cercle universel",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 900,
		"g": 1750,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS80: {
		"relisId": "MYS-080",
		"name": "Coffret de rupture rituelle",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1650,
		"g": 1100,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MYS81: {
		"relisId": "MYS-081",
		"name": "Trait thermique",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 350,
		"g": 200,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS82: {
		"relisId": "MYS-082",
		"name": "Givre liant",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 300,
		"g": 180,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS83: {
		"relisId": "MYS-083",
		"name": "Sceau d’alarme",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 200,
		"g": 140,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS84: {
		"relisId": "MYS-084",
		"name": "Baume médical",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 600,
		"g": 140,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS85: {
		"relisId": "MYS-085",
		"name": "Égide réactive",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 600,
		"g": 140,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS86: {
		"relisId": "MYS-086",
		"name": "Entrave cristalline",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 1500,
		"g": 120,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MYS87: {
		"relisId": "MYS-087",
		"name": "Invisibilité brève",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 1500,
		"g": 120,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	MYS88: {
		"relisId": "MYS-088",
		"name": "Dissipation large",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 2550,
		"g": 100,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	MYS89: {
		"relisId": "MYS-089",
		"name": "Fil vectoriel",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 525,
		"g": 200,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS90: {
		"relisId": "MYS-090",
		"name": "Courbe de projectile",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 375,
		"g": 160,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS91: {
		"relisId": "MYS-091",
		"name": "Faille brève",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 900,
		"g": 140,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MYS92: {
		"relisId": "MYS-092",
		"name": "Ancre de phase",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 900,
		"g": 140,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS93: {
		"relisId": "MYS-093",
		"name": "Suspension locale",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 675,
		"g": 120,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	MYS94: {
		"relisId": "MYS-094",
		"name": "Réversion superficielle",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 675,
		"g": 120,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	MYS95: {
		"relisId": "MYS-095",
		"name": "Saut spatial",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 3830,
		"g": 100,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	MYS96: {
		"relisId": "MYS-096",
		"name": "Champ de stase",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 3830,
		"g": 100,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA1: {
		"relisId": "PHA-001",
		"name": "Antiseptique cutané",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 10,
		"g": 75,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	PHA2: {
		"relisId": "PHA-002",
		"name": "Pansement stérile actif",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 10,
		"g": 24,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	PHA3: {
		"relisId": "PHA-003",
		"name": "Gaze hémostatique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 28,
		"g": 35,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	PHA4: {
		"relisId": "PHA-004",
		"name": "Injecteur coagulant",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 75,
		"g": 42,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA5: {
		"relisId": "PHA-005",
		"name": "Antalgique léger",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 28,
		"g": 12,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	PHA6: {
		"relisId": "PHA-006",
		"name": "Antalgique militaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 190,
		"g": 35,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA7: {
		"relisId": "PHA-007",
		"name": "Hydrogel pour brûlure",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 25,
		"g": 55,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	PHA8: {
		"relisId": "PHA-008",
		"name": "Perfusion antichoc",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 66,
		"g": 350,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA9: {
		"relisId": "PHA-009",
		"name": "Mousse d’immobilisation",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 25,
		"g": 150,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	PHA10: {
		"relisId": "PHA-010",
		"name": "Adhésif chirurgical",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 60,
		"g": 22,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA11: {
		"relisId": "PHA-011",
		"name": "Stim de traumatologie",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 44,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA12: {
		"relisId": "PHA-012",
		"name": "Mousse d’occlusion thoracique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 150,
		"g": 110,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA13: {
		"relisId": "PHA-013",
		"name": "Chélateur radiologique d’urgence",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 190,
		"g": 35,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA14: {
		"relisId": "PHA-014",
		"name": "Antiémétique d’urgence",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 28,
		"g": 18,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	PHA15: {
		"relisId": "PHA-015",
		"name": "Antibiotique de terrain",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 75,
		"g": 24,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA16: {
		"relisId": "PHA-016",
		"name": "Dose de réanimation",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 700,
		"g": 48,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA17: {
		"relisId": "PHA-017",
		"name": "Antibiotique ciblé",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 66,
		"g": 30,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA18: {
		"relisId": "PHA-018",
		"name": "Antiviral à large spectre",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 190,
		"g": 25,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA19: {
		"relisId": "PHA-019",
		"name": "Antifongique systémique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 75,
		"g": 18,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA20: {
		"relisId": "PHA-020",
		"name": "Antiparasitaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 75,
		"g": 22,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA21: {
		"relisId": "PHA-021",
		"name": "Anti-inflammatoire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 28,
		"g": 12,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	PHA22: {
		"relisId": "PHA-022",
		"name": "Antipyrétique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 28,
		"g": 12,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	PHA23: {
		"relisId": "PHA-023",
		"name": "Antihistaminique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 28,
		"g": 14,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	PHA24: {
		"relisId": "PHA-024",
		"name": "Bronchodilatateur",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 31,
		"g": 65,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	PHA25: {
		"relisId": "PHA-025",
		"name": "Protecteur radiologique préventif",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 190,
		"g": 18,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA26: {
		"relisId": "PHA-026",
		"name": "Chélateur de métaux lourds",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 75,
		"g": 32,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA27: {
		"relisId": "PHA-027",
		"name": "Antitoxine polyvalente",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 190,
		"g": 42,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA28: {
		"relisId": "PHA-028",
		"name": "Antidote neurotoxique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 525,
		"g": 44,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA29: {
		"relisId": "PHA-029",
		"name": "Réactivateur métabolique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 38,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA30: {
		"relisId": "PHA-030",
		"name": "Sérum antivenin terrestre",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 75,
		"g": 55,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA31: {
		"relisId": "PHA-031",
		"name": "Immunoglobulines d’urgence",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 440,
		"g": 72,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA32: {
		"relisId": "PHA-032",
		"name": "Vaccin adaptatif terrien",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1e3,
		"g": 56,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA33: {
		"relisId": "PHA-033",
		"name": "Comprimé caféiné",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 11,
		"g": 6,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	PHA34: {
		"relisId": "PHA-034",
		"name": "Stim d’éveil clinique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 75,
		"g": 24,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA35: {
		"relisId": "PHA-035",
		"name": "Stim de veille militaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 525,
		"g": 28,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA36: {
		"relisId": "PHA-036",
		"name": "Agent de concentration",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 75,
		"g": 12,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA37: {
		"relisId": "PHA-037",
		"name": "Stim de combat",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 700,
		"g": 35,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA38: {
		"relisId": "PHA-038",
		"name": "Décharge adrénale",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 42,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA39: {
		"relisId": "PHA-039",
		"name": "Régulateur de tremblement",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 66,
		"g": 20,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA40: {
		"relisId": "PHA-040",
		"name": "Stabilisant anti-panique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 75,
		"g": 24,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA41: {
		"relisId": "PHA-041",
		"name": "Somnifère léger",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 28,
		"g": 10,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	PHA42: {
		"relisId": "PHA-042",
		"name": "Inducteur de sommeil",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 16,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA43: {
		"relisId": "PHA-043",
		"name": "Anxiolytique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 75,
		"g": 12,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA44: {
		"relisId": "PHA-044",
		"name": "Sédatif de contention",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 33,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA45: {
		"relisId": "PHA-045",
		"name": "Anesthésique local",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 75,
		"g": 26,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA46: {
		"relisId": "PHA-046",
		"name": "Anesthésique général",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 700,
		"g": 75,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA47: {
		"relisId": "PHA-047",
		"name": "Relaxant musculaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 24,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA48: {
		"relisId": "PHA-048",
		"name": "Réveil anesthésique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 32,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA49: {
		"relisId": "PHA-049",
		"name": "Nicotine pharmaceutique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 11,
		"g": 20,
		"level": 0,
		"sale": false,
		"packSize": 1
	},
	PHA50: {
		"relisId": "PHA-050",
		"name": "Brume euphorique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 75,
		"g": 42,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA51: {
		"relisId": "PHA-051",
		"name": "Poussière onirique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 15,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA52: {
		"relisId": "PHA-052",
		"name": "Focaline noire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 525,
		"g": 12,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA53: {
		"relisId": "PHA-053",
		"name": "Rage synthétique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 700,
		"g": 35,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA54: {
		"relisId": "PHA-054",
		"name": "Oubli bref",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1600,
		"g": 24,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA55: {
		"relisId": "PHA-055",
		"name": "Empathogène social",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 190,
		"g": 30,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA56: {
		"relisId": "PHA-056",
		"name": "Dissociatif médical détourné",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 40,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA57: {
		"relisId": "PHA-057",
		"name": "Hallucinogène prismatique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 14,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA58: {
		"relisId": "PHA-058",
		"name": "Nanodose hédonique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1200,
		"g": 28,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA59: {
		"relisId": "PHA-059",
		"name": "Narcotique de siège",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1600,
		"g": 36,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA60: {
		"relisId": "PHA-060",
		"name": "Assurance liquide",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 75,
		"g": 30,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA61: {
		"relisId": "PHA-061",
		"name": "Sérum de docilité",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1600,
		"g": 20,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA62: {
		"relisId": "PHA-062",
		"name": "Brouilleur mnésique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 4500,
		"g": 16,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	PHA63: {
		"relisId": "PHA-063",
		"name": "Catalyseur de transe",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 525,
		"g": 22,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA64: {
		"relisId": "PHA-064",
		"name": "Faux cryocalmant",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 300,
		"g": 26,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA65: {
		"relisId": "PHA-065",
		"name": "Irritant lacrymal",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 28,
		"g": 35,
		"level": 1,
		"sale": false,
		"packSize": 1
	},
	PHA66: {
		"relisId": "PHA-066",
		"name": "Aérosol émétique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 75,
		"g": 58,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	PHA67: {
		"relisId": "PHA-067",
		"name": "Somnifère de contact",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 16,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA68: {
		"relisId": "PHA-068",
		"name": "Paralysant neuromusculaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1600,
		"g": 14,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA69: {
		"relisId": "PHA-069",
		"name": "Anticoagulant clandestin",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 525,
		"g": 18,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA70: {
		"relisId": "PHA-070",
		"name": "Neurotoxine convulsive",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 4500,
		"g": 12,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	PHA71: {
		"relisId": "PHA-071",
		"name": "Cardiotoxine",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 4500,
		"g": 12,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	PHA72: {
		"relisId": "PHA-072",
		"name": "Asphyxiant cellulaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 2e3,
		"g": 16,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA73: {
		"relisId": "PHA-073",
		"name": "Poison métabolique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 700,
		"g": 18,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA74: {
		"relisId": "PHA-074",
		"name": "Toxine dermique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 700,
		"g": 24,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA75: {
		"relisId": "PHA-075",
		"name": "Poudre fibrosante pulmonaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1600,
		"g": 42,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA76: {
		"relisId": "PHA-076",
		"name": "Marqueur radioactif clandestin",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 225,
		"g": 25,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	PHA77: {
		"relisId": "PHA-077",
		"name": "Biofilm contaminant",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 525,
		"g": 28,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA78: {
		"relisId": "PHA-078",
		"name": "Incapacitant aérosol",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 700,
		"g": 35,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA79: {
		"relisId": "PHA-079",
		"name": "Toxine hallucinatoire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 525,
		"g": 32,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA80: {
		"relisId": "PHA-080",
		"name": "Agent létal de laboratoire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 22500,
		"g": 16,
		"level": 8,
		"sale": false,
		"packSize": 1
	},
	PHA81: {
		"relisId": "PHA-081",
		"name": "Nanogel réparateur",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1e3,
		"g": 65,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA82: {
		"relisId": "PHA-082",
		"name": "Matrice de soudure osseuse",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1e3,
		"g": 110,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA83: {
		"relisId": "PHA-083",
		"name": "Pont neuronal temporaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 6e3,
		"g": 75,
		"level": 7,
		"sale": false,
		"packSize": 1
	},
	PHA84: {
		"relisId": "PHA-084",
		"name": "Conservateur d’organe",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 440,
		"g": 510,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA85: {
		"relisId": "PHA-085",
		"name": "Ampoule de cellules souches",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 2250,
		"g": 68,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	PHA86: {
		"relisId": "PHA-086",
		"name": "Immunomodulateur de greffe",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1200,
		"g": 64,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA87: {
		"relisId": "PHA-087",
		"name": "Plateforme vaccinale programmable",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 5e3,
		"g": 145,
		"level": 7,
		"sale": false,
		"packSize": 1
	},
	PHA88: {
		"relisId": "PHA-088",
		"name": "Correcteur épigénétique limité",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 4e4,
		"g": 230,
		"level": 9,
		"sale": false,
		"packSize": 1
	},
	PHA89: {
		"relisId": "PHA-089",
		"name": "Cryoprotecteur cellulaire",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1200,
		"g": 420,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA90: {
		"relisId": "PHA-090",
		"name": "Cocktail de réveil cryogénique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1200,
		"g": 85,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA91: {
		"relisId": "PHA-091",
		"name": "Cure de détoxification",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 440,
		"g": 60,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA92: {
		"relisId": "PHA-092",
		"name": "Traitement de sevrage",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 440,
		"g": 90,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	PHA93: {
		"relisId": "PHA-093",
		"name": "Nanodialyse portable",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 2250,
		"g": 340,
		"level": 6,
		"sale": false,
		"packSize": 1
	},
	PHA94: {
		"relisId": "PHA-094",
		"name": "Régénérateur dermique",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 1e3,
		"g": 95,
		"level": 5,
		"sale": false,
		"packSize": 1
	},
	PHA95: {
		"relisId": "PHA-095",
		"name": "Thérapie antitumorale ciblée",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 18e3,
		"g": 85,
		"level": 8,
		"sale": false,
		"packSize": 1
	},
	PHA96: {
		"relisId": "PHA-096",
		"name": "Stabilisateur biomodificatif",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 9e4,
		"g": 125,
		"level": 10,
		"sale": false,
		"packSize": 1
	},
	"ROQ-70": {
		"relisId": "ROQ-70",
		"name": "Roquette 70 mm",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 250,
		"g": 300,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	STK1: {
		"relisId": "STK-001",
		"name": "Masse de réaction",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK2: {
		"relisId": "STK-002",
		"name": "Isotopes de fusion",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK3: {
		"relisId": "STK-003",
		"name": "Combustible aneutronique",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK4: {
		"relisId": "STK-004",
		"name": "Ergols chimiques",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK5: {
		"relisId": "STK-005",
		"name": "Carburant d'appareils",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK6: {
		"relisId": "STK-006",
		"name": "Cellules et batteries chargées",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK7: {
		"relisId": "STK-007",
		"name": "Fluide de refroidissement",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK8: {
		"relisId": "STK-008",
		"name": "Réactifs NAV et exotiques",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK9: {
		"relisId": "STK-009",
		"name": "Munitions cinétiques légères",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK10: {
		"relisId": "STK-010",
		"name": "Munitions cinétiques moyennes",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK11: {
		"relisId": "STK-011",
		"name": "Munitions lourdes et capitales",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK12: {
		"relisId": "STK-012",
		"name": "Missiles et torpilles",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK13: {
		"relisId": "STK-013",
		"name": "Charges axiales et de siège",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK14: {
		"relisId": "STK-014",
		"name": "Charges énergétiques d'armement",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK15: {
		"relisId": "STK-015",
		"name": "Leurres et contre-mesures",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK16: {
		"relisId": "STK-016",
		"name": "Mines, explosifs et démolition",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK17: {
		"relisId": "STK-017",
		"name": "Pièces communes",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK18: {
		"relisId": "STK-018",
		"name": "Pièces mécaniques",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK19: {
		"relisId": "STK-019",
		"name": "Pièces électroniques",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK20: {
		"relisId": "STK-020",
		"name": "Pièces énergétiques",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK21: {
		"relisId": "STK-021",
		"name": "Pièces thermiques et fluidiques",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK22: {
		"relisId": "STK-022",
		"name": "Pièces de support vital",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK23: {
		"relisId": "STK-023",
		"name": "Pièces d'armement et de hangar",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK24: {
		"relisId": "STK-024",
		"name": "Pièces exotiques et techno-magiques",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK25: {
		"relisId": "STK-025",
		"name": "Alliages structurels",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK26: {
		"relisId": "STK-026",
		"name": "Métaux conducteurs",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK27: {
		"relisId": "STK-027",
		"name": "Composites et céramiques",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK28: {
		"relisId": "STK-028",
		"name": "Polymères, textiles et joints",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK29: {
		"relisId": "STK-029",
		"name": "Réactifs chimiques",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK30: {
		"relisId": "STK-030",
		"name": "Substrats électroniques",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK31: {
		"relisId": "STK-031",
		"name": "Biomasse et cultures techniques",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK32: {
		"relisId": "STK-032",
		"name": "Matières exotiques",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK33: {
		"relisId": "STK-033",
		"name": "Vivres",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK34: {
		"relisId": "STK-034",
		"name": "Eau potable",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK35: {
		"relisId": "STK-035",
		"name": "Gaz atmosphériques",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK36: {
		"relisId": "STK-036",
		"name": "Nutriments agricoles",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK37: {
		"relisId": "STK-037",
		"name": "Fournitures médicales",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK38: {
		"relisId": "STK-038",
		"name": "Biosécurité et quarantaine",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK39: {
		"relisId": "STK-039",
		"name": "Échantillonnage scientifique",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK40: {
		"relisId": "STK-040",
		"name": "Hygiène et assainissement",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK41: {
		"relisId": "STK-041",
		"name": "Pièces de drones",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK42: {
		"relisId": "STK-042",
		"name": "Pièces de véhicules",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK43: {
		"relisId": "STK-043",
		"name": "Pièces de mechas",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK44: {
		"relisId": "STK-044",
		"name": "Pièces d'appareils spatiaux",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK45: {
		"relisId": "STK-045",
		"name": "Consommables cryogéniques",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK46: {
		"relisId": "STK-046",
		"name": "Consommables EVA et secours",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK47: {
		"relisId": "STK-047",
		"name": "Éléments préfabriqués",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	STK48: {
		"relisId": "STK-048",
		"name": "Semences et patrimoine biologique",
		"type": "resource",
		"packId": "relis.material-resources",
		"price": null,
		"g": null,
		"level": null,
		"sale": false,
		"packSize": 1
	},
	"TRANQ-13": {
		"relisId": "TRANQ-13",
		"name": "Dard tranquillisant 13 mm vide",
		"type": "ammunition",
		"packId": "relis.material-ammunition",
		"price": 15,
		"g": 10,
		"level": 1,
		"sale": true,
		"packSize": 8
	},
	UTL1: {
		"relisId": "UTL-001",
		"name": "Trousse technique universelle",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 150,
		"g": 2300,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL2: {
		"relisId": "UTL-002",
		"name": "Outils de mécanique de précision",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 525,
		"g": 840,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	UTL3: {
		"relisId": "UTL-003",
		"name": "Trousse électronique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 525,
		"g": 1100,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	UTL4: {
		"relisId": "UTL-004",
		"name": "Analyseur de réseaux",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 350,
		"g": 420,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	UTL5: {
		"relisId": "UTL-005",
		"name": "Coffret de criminalistique numérique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 1800,
		"g": 1500,
		"level": 3,
		"sale": false,
		"packSize": 1
	},
	UTL6: {
		"relisId": "UTL-006",
		"name": "Poste de soudure portatif",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 875,
		"g": 4200,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	UTL7: {
		"relisId": "UTL-007",
		"name": "Trousse de réparation EVA",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 525,
		"g": 2700,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	UTL8: {
		"relisId": "UTL-008",
		"name": "Coffret de construction légère",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 400,
		"g": 3150,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL9: {
		"relisId": "UTL-009",
		"name": "Trousse d’échantillonnage scientifique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 150,
		"g": 1350,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL10: {
		"relisId": "UTL-010",
		"name": "Trousse biologique stérile",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 525,
		"g": 1900,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	UTL11: {
		"relisId": "UTL-011",
		"name": "Trousse médicale de terrain",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 150,
		"g": 1480,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL12: {
		"relisId": "UTL-012",
		"name": "Kit chirurgical portatif",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 16e3,
		"g": 2600,
		"level": 4,
		"sale": false,
		"packSize": 1
	},
	UTL13: {
		"relisId": "UTL-013",
		"name": "Batterie de cuisine de terrain",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 38,
		"g": 1700,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL14: {
		"relisId": "UTL-014",
		"name": "Trousse horticole hydroponique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 250,
		"g": 1250,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL15: {
		"relisId": "UTL-015",
		"name": "Nécessaire de cartographie",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 100,
		"g": 680,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL16: {
		"relisId": "UTL-016",
		"name": "Coffret d’enquête matérielle",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 525,
		"g": 1950,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	UTL17: {
		"relisId": "UTL-017",
		"name": "Tente pressurisée légère",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 2100,
		"g": 8500,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	UTL18: {
		"relisId": "UTL-018",
		"name": "Tente de camp quatre places",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 300,
		"g": 4800,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL19: {
		"relisId": "UTL-019",
		"name": "Sac de couchage thermique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 38,
		"g": 1250,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL20: {
		"relisId": "UTL-020",
		"name": "Bivouac thermorégulé",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 2100,
		"g": 5800,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	UTL21: {
		"relisId": "UTL-021",
		"name": "Réchaud multicombustible",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 100,
		"g": 610,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL22: {
		"relisId": "UTL-022",
		"name": "Purificateur d’eau portatif",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 500,
		"g": 920,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL23: {
		"relisId": "UTL-023",
		"name": "Gourde filtrante",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 25,
		"g": 180,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL24: {
		"relisId": "UTL-024",
		"name": "Lampe de camp",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 13,
		"g": 230,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL25: {
		"relisId": "UTL-025",
		"name": "Chargeur solaire pliant",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 600,
		"g": 600,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL26: {
		"relisId": "UTL-026",
		"name": "Trousse d’escalade",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 250,
		"g": 2450,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL27: {
		"relisId": "UTL-027",
		"name": "Corde synthétique 30 m",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 75,
		"g": 1680,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL28: {
		"relisId": "UTL-028",
		"name": "Gilet de flottabilité",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 25,
		"g": 460,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL29: {
		"relisId": "UTL-029",
		"name": "Mousse d’abri expansible",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 150,
		"g": 430,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL30: {
		"relisId": "UTL-030",
		"name": "Allumeur de survie",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 13,
		"g": 55,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL31: {
		"relisId": "UTL-031",
		"name": "Douche de terrain fermée",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 250,
		"g": 3100,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL32: {
		"relisId": "UTL-032",
		"name": "Sanitaire portatif scellé",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 250,
		"g": 3600,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL33: {
		"relisId": "UTL-033",
		"name": "Tenue civile standard",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 100,
		"g": 730,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL34: {
		"relisId": "UTL-034",
		"name": "Combinaison de travail",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 25,
		"g": 1050,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL35: {
		"relisId": "UTL-035",
		"name": "Tenue grand froid",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 150,
		"g": 1650,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL36: {
		"relisId": "UTL-036",
		"name": "Tenue de chaleur",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 100,
		"g": 640,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL37: {
		"relisId": "UTL-037",
		"name": "Cape imperméable",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 25,
		"g": 350,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL38: {
		"relisId": "UTL-038",
		"name": "Uniforme de cérémonie",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 25,
		"g": 1150,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL39: {
		"relisId": "UTL-039",
		"name": "Tenue médicale stérile",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 50,
		"g": 280,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL40: {
		"relisId": "UTL-040",
		"name": "Ceinture utilitaire",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 25,
		"g": 290,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL41: {
		"relisId": "UTL-041",
		"name": "Sac à dos d’expédition",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 38,
		"g": 1450,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL42: {
		"relisId": "UTL-042",
		"name": "Caisse rigide scellée",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 250,
		"g": 2200,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL43: {
		"relisId": "UTL-043",
		"name": "Nécessaire d’hygiène personnel",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 50,
		"g": 720,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL44: {
		"relisId": "UTL-044",
		"name": "Nécessaire menstruel réutilisable",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 40,
		"g": 240,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL45: {
		"relisId": "UTL-045",
		"name": "Nécessaire de coiffure et rasage",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 13,
		"g": 370,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL46: {
		"relisId": "UTL-046",
		"name": "Trousse de lessive",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 25,
		"g": 320,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL47: {
		"relisId": "UTL-047",
		"name": "Protection yeux et oreilles",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 13,
		"g": 125,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL48: {
		"relisId": "UTL-048",
		"name": "Nécessaire de soins nourrisson",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 120,
		"g": 1650,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL49: {
		"relisId": "UTL-049",
		"name": "Communicateur civil",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 100,
		"g": 130,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL50: {
		"relisId": "UTL-050",
		"name": "Communicateur chiffré",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 175,
		"g": 190,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	UTL51: {
		"relisId": "UTL-051",
		"name": "Traducteur portatif",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 175,
		"g": 135,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	UTL52: {
		"relisId": "UTL-052",
		"name": "Enregistreur multispectral",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 50,
		"g": 220,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL53: {
		"relisId": "UTL-053",
		"name": "Caméra autonome",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 50,
		"g": 140,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL54: {
		"relisId": "UTL-054",
		"name": "Balise de route",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 13,
		"g": 95,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL55: {
		"relisId": "UTL-055",
		"name": "Tablette de données personnelle",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 250,
		"g": 420,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL56: {
		"relisId": "UTL-056",
		"name": "Bibliothèque de terrain",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 100,
		"g": 650,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL57: {
		"relisId": "UTL-057",
		"name": "Badge d’identité sécurisé",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 50,
		"g": 22,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL58: {
		"relisId": "UTL-058",
		"name": "Scellé biométrique",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 175,
		"g": 38,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	UTL59: {
		"relisId": "UTL-059",
		"name": "Trousse de preuve",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 100,
		"g": 430,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL60: {
		"relisId": "UTL-060",
		"name": "Menottes adaptatives",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 50,
		"g": 210,
		"level": 1,
		"sale": true,
		"packSize": 1
	},
	UTL61: {
		"relisId": "UTL-061",
		"name": "Coffre personnel portatif",
		"type": "container",
		"packId": "relis.material-containers",
		"price": 875,
		"g": 2600,
		"level": 2,
		"sale": false,
		"packSize": 1
	},
	UTL62: {
		"relisId": "UTL-062",
		"name": "Coin d’alarme de porte",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 13,
		"g": 135,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL63: {
		"relisId": "UTL-063",
		"name": "Fusée de signalisation",
		"type": "consumable",
		"packId": "relis.material-consumables",
		"price": 13,
		"g": 110,
		"level": 0,
		"sale": true,
		"packSize": 1
	},
	UTL64: {
		"relisId": "UTL-064",
		"name": "Transpondeur d’urgence",
		"type": "equipment",
		"packId": "relis.material-equipment",
		"price": 175,
		"g": 390,
		"level": 2,
		"sale": false,
		"packSize": 1
	}
};
// src/rules/creation-grants.json
var creation_grants_default = /*#__PURE__*/ JSON.parse("[{\"id\":\"base\",\"role\":\"Commun\",\"label\":\"Réveil\",\"guidance\":\"Matériel personnel et deux rations. Le badge ne crée aucun droit.\",\"options\":[\"130 UTL55 ALM3*2 UTL57 229\"]},{\"id\":\"tenue\",\"role\":\"Commun\",\"label\":\"Tenue\",\"guidance\":\"Une tenue distincte de la combinaison de survie.\",\"options\":[\"UTL33\",\"136\"]},{\"id\":\"choix\",\"role\":\"Commun\",\"label\":\"Arme légère\",\"guidance\":\"Arme légère ou levier de bris comme outil dangereux improvisé avec accord explicite du MJ.\",\"options\":[\"WPN31\",\"WPN4\",\"127\",\"WPN5\",\"WPN83*3\",\"194\"]},{\"id\":\"CRE-PRO-001-CIVIL-ORDINAIRE::profil\",\"label\":\"Civil ordinaire\",\"role\":\"profil\",\"guidance\":\"Objet personnel, contact civil, souvenir utile\",\"options\":[\"@objet_personnel\",\"@contact_civil\",\"@souvenir_utile\"]},{\"id\":\"CRE-PRO-002-ELEVE-PRIMAIRE::profil\",\"label\":\"Élève primaire\",\"role\":\"profil\",\"guidance\":\"Mascotte sociale, petit objet caché\",\"options\":[\"@mascotte_sociale\",\"@petit_objet_caché\"]},{\"id\":\"CRE-PRO-003-COLLEGIEN::profil\",\"label\":\"Collégien\",\"role\":\"profil\",\"guidance\":\"Tablette scolaire, accès éducatif\",\"options\":[\"UTL55\",\"@accès_éducatif\"]},{\"id\":\"CRE-PRO-004-LYCEEN::profil\",\"label\":\"Lycéen\",\"role\":\"profil\",\"guidance\":\"Dossier scolaire, groupe d’amis\",\"options\":[\"@dossier_scolaire\",\"@groupe_amis\"]},{\"id\":\"CRE-PRO-005-ETUDIANT-SUPERIEUR::profil\",\"label\":\"Étudiant supérieur\",\"role\":\"profil\",\"guidance\":\"Spécialité universitaire, mentor\",\"options\":[\"@spécialité_universitaire\",\"@mentor\"]},{\"id\":\"CRE-PRO-006-JEUNE-PRODIGE::profil\",\"label\":\"Jeune prodige\",\"role\":\"profil\",\"guidance\":\"Réputation de génie, prototype\",\"options\":[\"@réputation\",\"@prototype\"]},{\"id\":\"CRE-PRO-007-PROFESSEUR-ENSEIGNANT::profil\",\"label\":\"Professeur / enseignant\",\"role\":\"profil\",\"guidance\":\"Réseau d’élèves ou de collègues\",\"options\":[\"@réseau_élèves\",\"@réseau_collègues\"]},{\"id\":\"CRE-PRO-008-APPRENTI-STAGIAIRE::profil\",\"label\":\"Apprenti / stagiaire\",\"role\":\"profil\",\"guidance\":\"Maître d’apprentissage, accès atelier\",\"options\":[\"@maître_apprentissage\",\"@accès_atelier\"]},{\"id\":\"CRE-PRO-009-ORPHELIN-D-EVACUATION::profil\",\"label\":\"Orphelin d’évacuation\",\"role\":\"profil\",\"guidance\":\"Sympathie de l’équipage, objet familial\",\"options\":[\"@sympathie_équipage\",\"@objet_familial\"]},{\"id\":\"CRE-PRO-010-PILOTE::profil\",\"label\":\"Pilote\",\"role\":\"profil\",\"guidance\":\"Licence, combinaison de vol\",\"options\":[\"@licence\",\"121\"]},{\"id\":\"CRE-PRO-011-NAVIGATEUR-SPATIAL::profil\",\"label\":\"Navigateur spatial\",\"role\":\"profil\",\"guidance\":\"Cartes stellaires\",\"options\":[\"@cartes_stellaires\"]},{\"id\":\"CRE-PRO-012-ASTRO-NAVIGATEUR::profil\",\"label\":\"Astro-navigateur\",\"role\":\"profil\",\"guidance\":\"Cartes anormales, intuition des flux\",\"options\":[\"@cartes_anormales\",\"@intuition_flux\"]},{\"id\":\"CRE-PRO-013-TECHNICIEN-DE-CRYOSTASE::profil\",\"label\":\"Technicien de cryostase\",\"role\":\"profil\",\"guidance\":\"Accès capsules, outils cryo\",\"options\":[\"@accès_capsules\",\"88\"]},{\"id\":\"CRE-PRO-014-OPERATEUR-SYSTEMES::profil\",\"label\":\"Opérateur systèmes\",\"role\":\"profil\",\"guidance\":\"Terminal personnel, codes mineurs\",\"options\":[\"UTL55\",\"@codes_mineurs\"]},{\"id\":\"CRE-PRO-015-RESPONSABLE-LOGISTIQUE::profil\",\"label\":\"Responsable logistique\",\"role\":\"profil\",\"guidance\":\"Accès soute, inventaire caché\",\"options\":[\"@accès_soute\",\"@inventaire_caché\"]},{\"id\":\"CRE-PRO-016-TRANSPORTEUR-CONVOYEUR::profil\",\"label\":\"Transporteur / convoyeur\",\"role\":\"profil\",\"guidance\":\"Ancienne cargaison, contacts de fret\",\"options\":[\"@ancienne_cargaison\",\"@contacts_fret\"]},{\"id\":\"CRE-PRO-017-MEDECIN::profil\",\"label\":\"Médecin\",\"role\":\"profil\",\"guidance\":\"Trousse avancée, accès dossiers médicaux\",\"options\":[\"UTL11 107 CLN9\",\"@accès_dossiers_médicaux\"]},{\"id\":\"CRE-PRO-018-CHIRURGIEN::profil\",\"label\":\"Chirurgien\",\"role\":\"profil\",\"guidance\":\"Outils chirurgicaux\",\"options\":[\"8\"]},{\"id\":\"CRE-PRO-019-INFIRMIER-SECOURISTE::profil\",\"label\":\"Infirmier / secouriste\",\"role\":\"profil\",\"guidance\":\"Kit de terrain\",\"options\":[\"UTL11\"]},{\"id\":\"CRE-PRO-020-BIOLOGISTE::profil\",\"label\":\"Biologiste\",\"role\":\"profil\",\"guidance\":\"Échantillonneur, notes de recherche\",\"options\":[\"UTL9\",\"@notes_recherche\"]},{\"id\":\"CRE-PRO-021-XENOBIOLOGISTE::profil\",\"label\":\"Xénobiologiste\",\"role\":\"profil\",\"guidance\":\"Base de données alien\",\"options\":[\"@base_alien\"]},{\"id\":\"CRE-PRO-022-BOTANISTE-AGRONOME::profil\",\"label\":\"Botaniste / agronome\",\"role\":\"profil\",\"guidance\":\"Graines, protocole agricole\",\"options\":[\"5\",\"@protocole_agricole\"]},{\"id\":\"CRE-PRO-023-COLONISATEUR::profil\",\"label\":\"Colonisateur\",\"role\":\"profil\",\"guidance\":\"Plan de colonie\",\"options\":[\"@plan_colonie\"]},{\"id\":\"CRE-PRO-024-PSYCHOLOGUE-PSYCHIATRE::profil\",\"label\":\"Psychologue / psychiatre\",\"role\":\"profil\",\"guidance\":\"Dossiers comportementaux, protocole de crise\",\"options\":[\"@dossiers_comportementaux\",\"@protocole_crise\"]},{\"id\":\"CRE-PRO-025-PATIENT-EXPERIMENTAL-COBAYE::profil\",\"label\":\"Patient expérimental / cobaye\",\"role\":\"profil\",\"guidance\":\"Dossier secret, anomalie corporelle mineure\",\"options\":[\"@dossier_secret\",\"@anomalie_mineure\"]},{\"id\":\"CRE-PRO-026-INGENIEUR::profil\",\"label\":\"Ingénieur\",\"role\":\"profil\",\"guidance\":\"Outils d’ingénieur\",\"options\":[\"UTL1\"]},{\"id\":\"CRE-PRO-027-MECANICIEN::profil\",\"label\":\"Mécanicien\",\"role\":\"profil\",\"guidance\":\"Caisse à outils, pièces\",\"options\":[\"UTL1\",\"197\"]},{\"id\":\"CRE-PRO-028-INFORMATICIEN-CYBERSECURITE::profil\",\"label\":\"Informaticien / cybersécurité\",\"role\":\"profil\",\"guidance\":\"Deck, accès réseau\",\"options\":[\"50\",\"@accès_réseau\"]},{\"id\":\"CRE-PRO-029-INTERFACEUR-IAA::profil\",\"label\":\"Interfaceur IAA\",\"role\":\"profil\",\"guidance\":\"Protocole de dialogue IAA\",\"options\":[\"@protocole_IAA\"]},{\"id\":\"CRE-PRO-030-ROBOTICIEN::profil\",\"label\":\"Roboticien\",\"role\":\"profil\",\"guidance\":\"Drone incomplet\",\"options\":[\"44\"]},{\"id\":\"CRE-PRO-031-CHERCHEUR-TECHNO-MAGIQUE::profil\",\"label\":\"Chercheur techno-magique\",\"role\":\"profil\",\"guidance\":\"Catalyseur expérimental\",\"options\":[\"35\"]},{\"id\":\"CRE-PRO-032-OUVRIER-INDUSTRIEL::profil\",\"label\":\"Ouvrier industriel\",\"role\":\"profil\",\"guidance\":\"Outils lourds, accès atelier\",\"options\":[\"195\",\"@accès_atelier\"]},{\"id\":\"CRE-PRO-033-MINEUR-FOREUR::profil\",\"label\":\"Mineur / foreur\",\"role\":\"profil\",\"guidance\":\"Foreuse, connaissance géologique\",\"options\":[\"165\",\"@connaissance_géologique\"]},{\"id\":\"CRE-PRO-034-SOLDAT::profil\",\"label\":\"Soldat\",\"role\":\"profil\",\"guidance\":\"Arme de service, contact militaire\",\"options\":[\"WPN32\",\"@contact_militaire\"]},{\"id\":\"CRE-PRO-035-AGENT-DE-SECURITE::profil\",\"label\":\"Agent de sécurité\",\"role\":\"profil\",\"guidance\":\"Badge, accès sécurité\",\"options\":[\"UTL57\",\"@accès_sécurité\"]},{\"id\":\"CRE-PRO-036-MERCENAIRE::profil\",\"label\":\"Mercenaire\",\"role\":\"profil\",\"guidance\":\"Ancien contrat, arme personnelle\",\"options\":[\"@ancien_contrat\",\"WPN31\",\"WPN32\",\"WPN4\",\"WPN5\",\"WPN13\"]},{\"id\":\"CRE-PRO-037-TUEUR-A-GAGES::profil\",\"label\":\"Tueur à gages\",\"role\":\"profil\",\"guidance\":\"Fausse identité, arme dissimulée\",\"options\":[\"@fausse_identité\",\"WPN31\"]},{\"id\":\"CRE-PRO-038-ANCIEN-CRIMINEL::profil\",\"label\":\"Ancien criminel\",\"role\":\"profil\",\"guidance\":\"Contact louche, cache personnelle\",\"options\":[\"@contact_louche\",\"@cache_personnelle\"]},{\"id\":\"CRE-PRO-039-SURVIVALISTE-CHASSEUR::profil\",\"label\":\"Survivaliste / chasseur\",\"role\":\"profil\",\"guidance\":\"Matériel de survie\",\"options\":[\"UTL23 UTL30\",\"UTL19\"]},{\"id\":\"CRE-PRO-040-POMPIER-SAUVETEUR::profil\",\"label\":\"Pompier / sauveteur\",\"role\":\"profil\",\"guidance\":\"Équipement de secours\",\"options\":[\"CLN48 UTL11\",\"UTL26\"]},{\"id\":\"CRE-PRO-041-ARTIFICIER-DEMOLISSEUR::profil\",\"label\":\"Artificier / démolisseur\",\"role\":\"profil\",\"guidance\":\"Charges contrôlées, kit de neutralisation\",\"options\":[\"43\",\"80\"]},{\"id\":\"CRE-PRO-042-SPORTIF-DE-HAUT-NIVEAU::profil\",\"label\":\"Sportif de haut niveau\",\"role\":\"profil\",\"guidance\":\"Réputation sportive, équipement adapté\",\"options\":[\"@réputation_sportive\",\"UTL26\"]},{\"id\":\"CRE-PRO-043-DIPLOMATE::profil\",\"label\":\"Diplomate\",\"role\":\"profil\",\"guidance\":\"Contact politique\",\"options\":[\"@contact_politique\"]},{\"id\":\"CRE-PRO-044-LINGUISTE::profil\",\"label\":\"Linguiste\",\"role\":\"profil\",\"guidance\":\"Traducteur avancé\",\"options\":[\"@Lexique_expert\"]},{\"id\":\"CRE-PRO-045-ARCHIVISTE-HISTORIEN::profil\",\"label\":\"Archiviste / historien\",\"role\":\"profil\",\"guidance\":\"Archives personnelles\",\"options\":[\"@archives_personnelles\"]},{\"id\":\"CRE-PRO-046-MARCHAND-ENTREPRENEUR::profil\",\"label\":\"Marchand / entrepreneur\",\"role\":\"profil\",\"guidance\":\"Contrat, stock privé, crédits modestes\",\"options\":[\"@contrat\",\"@stock_privé\",\"@crédits_modestes\"]},{\"id\":\"CRE-PRO-047-JOURNALISTE-ENQUETEUR::profil\",\"label\":\"Journaliste / enquêteur\",\"role\":\"profil\",\"guidance\":\"Source confidentielle\",\"options\":[\"@source_confidentielle\"]},{\"id\":\"CRE-PRO-048-ARTISTE-CELEBRITE::profil\",\"label\":\"Artiste / célébrité\",\"role\":\"profil\",\"guidance\":\"Réputation, fan survivant\",\"options\":[\"@réputation\",\"@fan_survivant\"]},{\"id\":\"CRE-PRO-049-CADRE-ADMINISTRATEUR::profil\",\"label\":\"Cadre / administrateur\",\"role\":\"profil\",\"guidance\":\"Autorité civile, accès administratif\",\"options\":[\"@autorité_civile\",\"@accès_administratif\"]},{\"id\":\"CRE-PRO-050-JURISTE-MAGISTRAT::profil\",\"label\":\"Juriste / magistrat\",\"role\":\"profil\",\"guidance\":\"Code légal, contact institutionnel\",\"options\":[\"@code_légal\",\"@contact_institutionnel\"]},{\"id\":\"CRE-PRO-051-PRETRE-GUIDE-SPIRITUEL::profil\",\"label\":\"Prêtre / guide spirituel\",\"role\":\"profil\",\"guidance\":\"Communauté de fidèles, symbole rituel\",\"options\":[\"@communauté\",\"@symbole_rituel\"]},{\"id\":\"CRE-PRO-052-HERITIER-PRIVILEGIE::profil\",\"label\":\"Héritier / privilégié\",\"role\":\"profil\",\"guidance\":\"Nom influent, accès ou biens personnels\",\"options\":[\"@nom_influent\",\"@accès\",\"@biens_personnels\"]},{\"id\":\"PRO-VOI-001-BRETTEUR::voie\",\"label\":\"Bretteur\",\"role\":\"voie\",\"guidance\":\"Arme de mêlée standard au choix, protection légère, kit d'entretien d'arme.\",\"options\":[\"WPN4 ARM11 UTL1\",\"WPN4 ARM1 UTL1\",\"WPN5 ARM11 UTL1\",\"WPN5 ARM1 UTL1\",\"WPN6 ARM11 UTL1\",\"WPN6 ARM1 UTL1\",\"WPN7 ARM11 UTL1\",\"WPN7 ARM1 UTL1\",\"WPN8 ARM11 UTL1\",\"WPN8 ARM1 UTL1\",\"WPN9 ARM11 UTL1\",\"WPN9 ARM1 UTL1\",\"WPN10 ARM11 UTL1\",\"WPN10 ARM1 UTL1\",\"WPN11 ARM11 UTL1\",\"WPN11 ARM1 UTL1\",\"WPN12 ARM11 UTL1\",\"WPN12 ARM1 UTL1\",\"WPN13 ARM11 UTL1\",\"WPN13 ARM1 UTL1\",\"WPN14 ARM11 UTL1\",\"WPN14 ARM1 UTL1\",\"WPN17 ARM11 UTL1\",\"WPN17 ARM1 UTL1\",\"WPN19 ARM11 UTL1\",\"WPN19 ARM1 UTL1\",\"WPN21 ARM11 UTL1\",\"WPN21 ARM1 UTL1\"]},{\"id\":\"PRO-VOI-002-BRISEUR::voie\",\"label\":\"Briseur\",\"role\":\"voie\",\"guidance\":\"Arme de mêlée lourde simple ou outil de bris, protection renforcée légère, gants ou harnais de manutention.\",\"options\":[\"WPN12 ARM13 169\",\"WPN12 ARM13 177\",\"WPN19 ARM13 169\",\"WPN19 ARM13 177\"]},{\"id\":\"PRO-VOI-003-TIREUR::voie\",\"label\":\"Tireur\",\"role\":\"voie\",\"guidance\":\"Arme à distance standard, 2 recharges, kit d'entretien ou accessoire de visée basique.\",\"options\":[\"WPN31 MOD1\",\"WPN31 MOD2\",\"WPN31 UTL1\",\"WPN32 MOD1\",\"WPN32 MOD2\",\"WPN32 UTL1\",\"WPN45 MOD1\",\"WPN45 MOD2\",\"WPN45 UTL1\",\"WPN46 MOD1\",\"WPN46 MOD2\",\"WPN46 UTL1\",\"WPN53 MOD1\",\"WPN53 MOD2\",\"WPN53 UTL1\",\"WPN77 UTL1\",\"WPN80 UTL1\",\"WPN83*3 UTL1\"]},{\"id\":\"PRO-VOI-004-SOLDAT::voie\",\"label\":\"Soldat\",\"role\":\"voie\",\"guidance\":\"Arme polyvalente, protection tactique légère, kit de combat simple.\",\"options\":[\"WPN46 ARM13 UTL47 UTL24\",\"WPN45 ARM13 UTL47 UTL24\",\"WPN32 ARM13 UTL47 UTL24\"]},{\"id\":\"PRO-VOI-005-MEDECIN::voie\",\"label\":\"Médecin\",\"role\":\"voie\",\"guidance\":\"Trousse médicale de terrain, scanner médical léger, consommables de soin de base.\",\"options\":[\"UTL11 107 PHA1 PHA2\"]},{\"id\":\"PRO-VOI-006-CHANNELER::voie\",\"label\":\"Channeler\",\"role\":\"voie\",\"guidance\":\"Focus ou catalyseur organique, bracelet ou stabilisateur de flux, objet rituel personnel.\",\"options\":[\"163 150 @objet_rituel\",\"163 207 @objet_rituel\",\"38 150 @objet_rituel\",\"38 207 @objet_rituel\"]},{\"id\":\"PRO-VOI-007-TECHNO-MAGE::voie\",\"label\":\"Techno-mage\",\"role\":\"voie\",\"guidance\":\"Catalyseur techno-magique basique, outil de calibration, composants mineurs.\",\"options\":[\"36 7 MYS65\"]},{\"id\":\"PRO-VOI-008-INGENIEUR::voie\",\"label\":\"Ingénieur\",\"role\":\"voie\",\"guidance\":\"Trousse d'ingénierie, outils de réparation, pièces ou patchs techniques.\",\"options\":[\"UTL1 197\",\"UTL1 196\"]},{\"id\":\"PRO-VOI-009-PILOTE::voie\",\"label\":\"Pilote\",\"role\":\"voie\",\"guidance\":\"Combinaison de vol légère, interface de navigation personnelle, licence ou accès de pilotage.\",\"options\":[\"121 71 @licence\",\"121 71 @accès_pilotage\"]},{\"id\":\"PRO-VOI-010-INTERFACEUR::voie\",\"label\":\"Interfaceur\",\"role\":\"voie\",\"guidance\":\"Terminal renforcé ou deck d'interface, clé de diagnostic, outils logiciels de base.\",\"options\":[\"208 45 @Suite_de_base\",\"50 45 @Suite_de_base\"]},{\"id\":\"PRO-VOI-011-EXPLORATEUR::voie\",\"label\":\"Explorateur\",\"role\":\"voie\",\"guidance\":\"Kit d'exploration, scanner portable, corde/harnais ou kit de prélèvement léger.\",\"options\":[\"UTL15 UTL23 UTL24 9 UTL27\",\"UTL15 UTL23 UTL24 9 UTL26\",\"UTL15 UTL23 UTL24 9 UTL9\"]},{\"id\":\"PRO-VOI-012-EMISSAIRE::voie\",\"label\":\"Émissaire\",\"role\":\"voie\",\"guidance\":\"Module de communication ou traducteur, tenue/accréditation protocolaire, dossier diplomatique basique.\",\"options\":[\"UTL49 UTL38 @dossier_diplomatique\",\"UTL49 @accréditation @dossier_diplomatique\",\"@Traducteur UTL38 @dossier_diplomatique\",\"@Traducteur @accréditation @dossier_diplomatique\"]},{\"id\":\"PRO-SPE-01-01-FORME-EQUILIBREE::principale\",\"label\":\"Bretteur — Forme équilibrée\",\"role\":\"principale\",\"guidance\":\"Lame polyvalente, sabre ou épée courte équilibrée ; protection légère adaptée au duel.\",\"options\":[\"WPN14 ARM11\",\"205 ARM11\",\"WPN13 ARM11\"]},{\"id\":\"PRO-SPE-01-01-FORME-EQUILIBREE::secondaire\",\"label\":\"Bretteur — Forme équilibrée\",\"role\":\"secondaire\",\"guidance\":\"Lame polyvalente, sabre ou épée courte équilibrée ; protection légère adaptée au duel.\",\"options\":[\"ARM65\"]},{\"id\":\"PRO-SPE-01-02-FORME-DEFENSIVE::principale\",\"label\":\"Bretteur — Forme défensive\",\"role\":\"principale\",\"guidance\":\"Lame de garde, bouclier léger ou gantelet de parade.\",\"options\":[\"WPN14\",\"WPN97\",\"167\"]},{\"id\":\"PRO-SPE-01-02-FORME-DEFENSIVE::secondaire\",\"label\":\"Bretteur — Forme défensive\",\"role\":\"secondaire\",\"guidance\":\"Lame de garde, bouclier léger ou gantelet de parade.\",\"options\":[\"ARM65\"]},{\"id\":\"PRO-SPE-01-03-FORME-AGRESSIVE::principale\",\"label\":\"Bretteur — Forme agressive\",\"role\":\"principale\",\"guidance\":\"Grande lame légère, hache courte, double lame ou arme à haut impact.\",\"options\":[\"WPN14\",\"WPN9\",\"161\",\"WPN19\"]},{\"id\":\"PRO-SPE-01-03-FORME-AGRESSIVE::secondaire\",\"label\":\"Bretteur — Forme agressive\",\"role\":\"secondaire\",\"guidance\":\"Grande lame légère, hache courte, double lame ou arme à haut impact.\",\"options\":[\"WPN4\"]},{\"id\":\"PRO-SPE-01-04-FORME-MOBILE::principale\",\"label\":\"Bretteur — Forme mobile\",\"role\":\"principale\",\"guidance\":\"Arme légère/agile, harnais de mobilité ou bottes d'adhérence.\",\"options\":[\"WPN4 178\",\"WPN4 147\"]},{\"id\":\"PRO-SPE-01-04-FORME-MOBILE::secondaire\",\"label\":\"Bretteur — Forme mobile\",\"role\":\"secondaire\",\"guidance\":\"Arme légère/agile, harnais de mobilité ou bottes d'adhérence.\",\"options\":[\"WPN4\"]},{\"id\":\"PRO-SPE-01-05-FORME-ANTI-TIR::principale\",\"label\":\"Bretteur — Forme anti-tir\",\"role\":\"principale\",\"guidance\":\"Lame renforcée, bouclier réactif léger ou module de déviation basique.\",\"options\":[\"185\",\"WPN97 148\",\"WPN14 160\"]},{\"id\":\"PRO-SPE-01-05-FORME-ANTI-TIR::secondaire\",\"label\":\"Bretteur — Forme anti-tir\",\"role\":\"secondaire\",\"guidance\":\"Lame renforcée, bouclier réactif léger ou module de déviation basique.\",\"options\":[\"ARM50\"]},{\"id\":\"PRO-SPE-01-06-FORME-TECHNO-LAME::principale\",\"label\":\"Bretteur — Forme techno-lame\",\"role\":\"principale\",\"guidance\":\"Lame énergétique simple ou arme vibrante avancée.\",\"options\":[\"184\",\"222\"]},{\"id\":\"PRO-SPE-01-06-FORME-TECHNO-LAME::secondaire\",\"label\":\"Bretteur — Forme techno-lame\",\"role\":\"secondaire\",\"guidance\":\"Lame énergétique simple ou arme vibrante avancée.\",\"options\":[\"221\"]},{\"id\":\"PRO-SPE-01-07-FORME-PRANA::principale\",\"label\":\"Bretteur — Forme Prana\",\"role\":\"principale\",\"guidance\":\"Focus corporel, bandelettes conductrices, catalyseur interne ou arme compatible Prana.\",\"options\":[\"164\",\"146\",\"@Catalyseur_interne\",\"142\"]},{\"id\":\"PRO-SPE-01-07-FORME-PRANA::secondaire\",\"label\":\"Bretteur — Forme Prana\",\"role\":\"secondaire\",\"guidance\":\"Focus corporel, bandelettes conductrices, catalyseur interne ou arme compatible Prana.\",\"options\":[\"213\"]},{\"id\":\"PRO-SPE-02-01-ARMES-LOURDES-DE-MELEE::principale\",\"label\":\"Briseur — Armes lourdes de mêlée\",\"role\":\"principale\",\"guidance\":\"Marteau, hache lourde, masse, grande lame ou arme de bris.\",\"options\":[\"WPN10\",\"174\",\"WPN19\",\"WPN14\",\"WPN12\"]},{\"id\":\"PRO-SPE-02-01-ARMES-LOURDES-DE-MELEE::secondaire\",\"label\":\"Briseur — Armes lourdes de mêlée\",\"role\":\"secondaire\",\"guidance\":\"Marteau, hache lourde, masse, grande lame ou arme de bris.\",\"options\":[\"ARM65\"]},{\"id\":\"PRO-SPE-02-02-REMPART-VIVANT::principale\",\"label\":\"Briseur — Rempart vivant\",\"role\":\"principale\",\"guidance\":\"Armure renforcée légère, grand bouclier ou module d'ancrage.\",\"options\":[\"ARM13\",\"WPN98\",\"138\"]},{\"id\":\"PRO-SPE-02-02-REMPART-VIVANT::secondaire\",\"label\":\"Briseur — Rempart vivant\",\"role\":\"secondaire\",\"guidance\":\"Armure renforcée légère, grand bouclier ou module d'ancrage.\",\"options\":[\"ARM50\"]},{\"id\":\"PRO-SPE-02-03-LUTTEUR::principale\",\"label\":\"Briseur — Lutteur\",\"role\":\"principale\",\"guidance\":\"Gants de saisie, harnais de lutte, entraves ou exosangle courte.\",\"options\":[\"170\",\"176\",\"UTL60\",\"162\"]},{\"id\":\"PRO-SPE-02-03-LUTTEUR::secondaire\",\"label\":\"Briseur — Lutteur\",\"role\":\"secondaire\",\"guidance\":\"Gants de saisie, harnais de lutte, entraves ou exosangle courte.\",\"options\":[\"ARM65\"]},{\"id\":\"PRO-SPE-02-04-BERSERKER-CONTROLE::principale\",\"label\":\"Briseur — Berserker contrôlé\",\"role\":\"principale\",\"guidance\":\"Injecteur de combat léger, capteurs de rythme corporel, arme brutale.\",\"options\":[\"64 CLN2 WPN19\"]},{\"id\":\"PRO-SPE-02-04-BERSERKER-CONTROLE::secondaire\",\"label\":\"Briseur — Berserker contrôlé\",\"role\":\"secondaire\",\"guidance\":\"Injecteur de combat léger, capteurs de rythme corporel, arme brutale.\",\"options\":[\"CLN2\"]},{\"id\":\"PRO-SPE-02-05-BRISEUR-D-ARMURE::principale\",\"label\":\"Briseur — Briseur d'armure\",\"role\":\"principale\",\"guidance\":\"Arme perforante, masse à impact ou outil anti-blindage.\",\"options\":[\"WPN11\",\"WPN19\",\"194\"]},{\"id\":\"PRO-SPE-02-05-BRISEUR-D-ARMURE::secondaire\",\"label\":\"Briseur — Briseur d'armure\",\"role\":\"secondaire\",\"guidance\":\"Arme perforante, masse à impact ou outil anti-blindage.\",\"options\":[\"WPN12\"]},{\"id\":\"PRO-SPE-02-06-COLOSSE::principale\",\"label\":\"Briseur — Colosse\",\"role\":\"principale\",\"guidance\":\"Harnais de portage, gants de force ou armure de manutention légère.\",\"options\":[\"177\",\"168\",\"145\"]},{\"id\":\"PRO-SPE-02-06-COLOSSE::secondaire\",\"label\":\"Briseur — Colosse\",\"role\":\"secondaire\",\"guidance\":\"Harnais de portage, gants de force ou armure de manutention légère.\",\"options\":[\"217\"]},{\"id\":\"PRO-SPE-02-07-ANTI-MONSTRE::principale\",\"label\":\"Briseur — Anti-monstre\",\"role\":\"principale\",\"guidance\":\"Arme lourde à allonge, grappin, charges d'arrêt ou kit de chasse lourde.\",\"options\":[\"WPN21\",\"172 UTL27\",\"EXP2*2\",\"WPN21 172 UTL27 97\"]},{\"id\":\"PRO-SPE-02-07-ANTI-MONSTRE::secondaire\",\"label\":\"Briseur — Anti-monstre\",\"role\":\"secondaire\",\"guidance\":\"Arme lourde à allonge, grappin, charges d'arrêt ou kit de chasse lourde.\",\"options\":[\"220\"]},{\"id\":\"PRO-SPE-03-01-SNIPER::principale\",\"label\":\"Tireur — Sniper\",\"role\":\"principale\",\"guidance\":\"Fusil de précision balistique, fusil de précision laser/énergétique ou fusil de précision électromagnétique.\",\"options\":[\"201\",\"203\",\"202\"]},{\"id\":\"PRO-SPE-03-01-SNIPER::secondaire\",\"label\":\"Tireur — Sniper\",\"role\":\"secondaire\",\"guidance\":\"Fusil de précision balistique, fusil de précision laser/énergétique ou fusil de précision électromagnétique.\",\"options\":[\"181\"]},{\"id\":\"PRO-SPE-03-02-PISTOLERO::principale\",\"label\":\"Tireur — Pistolero\",\"role\":\"principale\",\"guidance\":\"Paire de pistolets légers ou pistolet lourd avec holster tactique.\",\"options\":[\"WPN31*2\",\"198 62\"]},{\"id\":\"PRO-SPE-03-02-PISTOLERO::secondaire\",\"label\":\"Tireur — Pistolero\",\"role\":\"secondaire\",\"guidance\":\"Paire de pistolets légers ou pistolet lourd avec holster tactique.\",\"options\":[\"62\"]},{\"id\":\"PRO-SPE-03-03-TIREUR-DISCRET::principale\",\"label\":\"Tireur — Tireur discret\",\"role\":\"principale\",\"guidance\":\"Arme silencieuse, carabine compacte ou pistolet discret avec module furtif.\",\"options\":[\"132\",\"152\",\"WPN31 193\"]},{\"id\":\"PRO-SPE-03-03-TIREUR-DISCRET::secondaire\",\"label\":\"Tireur — Tireur discret\",\"role\":\"secondaire\",\"guidance\":\"Arme silencieuse, carabine compacte ou pistolet discret avec module furtif.\",\"options\":[\"218\"]},{\"id\":\"PRO-SPE-03-04-AKIMBO::principale\",\"label\":\"Tireur — Akimbo\",\"role\":\"principale\",\"guidance\":\"Deux armes de poing synchronisées, harnais de rechargement rapide.\",\"options\":[\"WPN31*2 119 61\"]},{\"id\":\"PRO-SPE-03-04-AKIMBO::secondaire\",\"label\":\"Tireur — Akimbo\",\"role\":\"secondaire\",\"guidance\":\"Deux armes de poing synchronisées, harnais de rechargement rapide.\",\"options\":[\"62\"]},{\"id\":\"PRO-SPE-03-05-AUTOMATIQUE::principale\",\"label\":\"Tireur — Automatique\",\"role\":\"principale\",\"guidance\":\"Fusil d'assaut, pistolet-mitrailleur ou arme à rafales.\",\"options\":[\"166\",\"190\",\"131\"]},{\"id\":\"PRO-SPE-03-05-AUTOMATIQUE::secondaire\",\"label\":\"Tireur — Automatique\",\"role\":\"secondaire\",\"guidance\":\"Fusil d'assaut, pistolet-mitrailleur ou arme à rafales.\",\"options\":[\"131\"]},{\"id\":\"PRO-SPE-03-06-ARMES-LOURDES::principale\",\"label\":\"Tireur — Armes lourdes\",\"role\":\"principale\",\"guidance\":\"Lanceur léger, mitrailleuse portable, canon court ou arme anti-blindage simple.\",\"options\":[\"230\",\"191\",\"151\",\"139\"]},{\"id\":\"PRO-SPE-03-06-ARMES-LOURDES::secondaire\",\"label\":\"Tireur — Armes lourdes\",\"role\":\"secondaire\",\"guidance\":\"Lanceur léger, mitrailleuse portable, canon court ou arme anti-blindage simple.\",\"options\":[\"217\"]},{\"id\":\"PRO-SPE-03-07-TIR-TECHNO-MAGIQUE::principale\",\"label\":\"Tireur — Tir techno-magique\",\"role\":\"principale\",\"guidance\":\"Arme à munitions chargées, catalyseur de tir ou modulateur énergétique.\",\"options\":[\"WPN32 192\",\"WPN31 155\"]},{\"id\":\"PRO-SPE-03-07-TIR-TECHNO-MAGIQUE::secondaire\",\"label\":\"Tireur — Tir techno-magique\",\"role\":\"secondaire\",\"guidance\":\"Arme à munitions chargées, catalyseur de tir ou modulateur énergétique.\",\"options\":[\"212\"]},{\"id\":\"PRO-SPE-04-01-FANTASSIN-TACTIQUE::principale\",\"label\":\"Soldat — Fantassin tactique\",\"role\":\"principale\",\"guidance\":\"Fusil polyvalent, grenades utilitaires, kit de couverture.\",\"options\":[\"166 EXP3*2 UTL29\"]},{\"id\":\"PRO-SPE-04-01-FANTASSIN-TACTIQUE::secondaire\",\"label\":\"Soldat — Fantassin tactique\",\"role\":\"secondaire\",\"guidance\":\"Fusil polyvalent, grenades utilitaires, kit de couverture.\",\"options\":[\"EXP3\"]},{\"id\":\"PRO-SPE-04-02-COMMANDO::principale\",\"label\":\"Soldat — Commando\",\"role\":\"principale\",\"guidance\":\"Arme compacte, lame de combat, kit infiltration/assaut.\",\"options\":[\"WPN31 WPN13 31 24\",\"WPN31 WPN13 UTL47 62\"]},{\"id\":\"PRO-SPE-04-02-COMMANDO::secondaire\",\"label\":\"Soldat — Commando\",\"role\":\"secondaire\",\"guidance\":\"Arme compacte, lame de combat, kit infiltration/assaut.\",\"options\":[\"WPN4\"]},{\"id\":\"PRO-SPE-04-03-GRENADIER::principale\",\"label\":\"Soldat — Grenadier\",\"role\":\"principale\",\"guidance\":\"Lance-grenades léger, grenades d'entraînement ou charges contrôlées.\",\"options\":[\"186\",\"43 186\"]},{\"id\":\"PRO-SPE-04-03-GRENADIER::secondaire\",\"label\":\"Soldat — Grenadier\",\"role\":\"secondaire\",\"guidance\":\"Lance-grenades léger, grenades d'entraînement ou charges contrôlées.\",\"options\":[\"ARM50\"]},{\"id\":\"PRO-SPE-04-04-DEFENSEUR::principale\",\"label\":\"Soldat — Défenseur\",\"role\":\"principale\",\"guidance\":\"Bouclier tactique, armure légère renforcée ou module d'interception.\",\"options\":[\"WPN98\",\"ARM13\",\"WPN98 180\"]},{\"id\":\"PRO-SPE-04-04-DEFENSEUR::secondaire\",\"label\":\"Soldat — Défenseur\",\"role\":\"secondaire\",\"guidance\":\"Bouclier tactique, armure légère renforcée ou module d'interception.\",\"options\":[\"ARM65\"]},{\"id\":\"PRO-SPE-04-05-CHEF-D-ESCOUADE::principale\",\"label\":\"Soldat — Chef d'escouade\",\"role\":\"principale\",\"guidance\":\"Commlink tactique, balises d'ordre, interface de coordination.\",\"options\":[\"UTL49 UTL54*2 67\"]},{\"id\":\"PRO-SPE-04-05-CHEF-D-ESCOUADE::secondaire\",\"label\":\"Soldat — Chef d'escouade\",\"role\":\"secondaire\",\"guidance\":\"Commlink tactique, balises d'ordre, interface de coordination.\",\"options\":[\"UTL54\"]},{\"id\":\"PRO-SPE-04-06-COMBAT-MIXTE::principale\",\"label\":\"Soldat — Combat mixte\",\"role\":\"principale\",\"guidance\":\"Arme à distance et arme de mêlée secondaire améliorée.\",\"options\":[\"WPN31 WPN13 84\",\"WPN32 WPN13 84\",\"WPN45 WPN13 84\",\"WPN46 WPN13 84\"]},{\"id\":\"PRO-SPE-04-06-COMBAT-MIXTE::secondaire\",\"label\":\"Soldat — Combat mixte\",\"role\":\"secondaire\",\"guidance\":\"Arme à distance et arme de mêlée secondaire améliorée.\",\"options\":[\"WPN4\"]},{\"id\":\"PRO-SPE-04-07-ARMURE-LOURDE::principale\",\"label\":\"Soldat — Armure lourde\",\"role\":\"principale\",\"guidance\":\"Protection tactique renforcée, harnais d'armure ou plaques modulaires.\",\"options\":[\"ARM13\",\"175\",\"ARM11 MOD17\"]},{\"id\":\"PRO-SPE-04-07-ARMURE-LOURDE::secondaire\",\"label\":\"Soldat — Armure lourde\",\"role\":\"secondaire\",\"guidance\":\"Protection tactique renforcée, harnais d'armure ou plaques modulaires.\",\"options\":[\"ARM65\"]},{\"id\":\"PRO-SPE-05-01-MEDECINE-DE-TERRAIN::principale\",\"label\":\"Médecin — Médecine de terrain\",\"role\":\"principale\",\"guidance\":\"Kit de stabilisation rapide, injecteurs, pansements intelligents.\",\"options\":[\"UTL11 65 PHA2 PHA14 227\"]},{\"id\":\"PRO-SPE-05-01-MEDECINE-DE-TERRAIN::secondaire\",\"label\":\"Médecin — Médecine de terrain\",\"role\":\"secondaire\",\"guidance\":\"Kit de stabilisation rapide, injecteurs, pansements intelligents.\",\"options\":[\"PHA3\"]},{\"id\":\"PRO-SPE-05-02-CHIRURGIEN::principale\",\"label\":\"Médecin — Chirurgien\",\"role\":\"principale\",\"guidance\":\"Outils chirurgicaux portables, scanner fin, module stérile.\",\"options\":[\"8 106 86\"]},{\"id\":\"PRO-SPE-05-02-CHIRURGIEN::secondaire\",\"label\":\"Médecin — Chirurgien\",\"role\":\"secondaire\",\"guidance\":\"Outils chirurgicaux portables, scanner fin, module stérile.\",\"options\":[\"UTL39\"]},{\"id\":\"PRO-SPE-05-03-XENOBIOLOGISTE::principale\",\"label\":\"Médecin — Xénobiologiste\",\"role\":\"principale\",\"guidance\":\"Échantillonneur, contenants scellés, analyseur biologique.\",\"options\":[\"UTL9 UTL42 15\"]},{\"id\":\"PRO-SPE-05-03-XENOBIOLOGISTE::secondaire\",\"label\":\"Médecin — Xénobiologiste\",\"role\":\"secondaire\",\"guidance\":\"Échantillonneur, contenants scellés, analyseur biologique.\",\"options\":[\"CLN9\"]},{\"id\":\"PRO-SPE-05-04-CRYOTECHNICIEN-MEDICAL::principale\",\"label\":\"Médecin — Cryotechnicien médical\",\"role\":\"principale\",\"guidance\":\"Interface cryo, outils de réveil, stabilisateur post-stase.\",\"options\":[\"69 88 117\"]},{\"id\":\"PRO-SPE-05-04-CRYOTECHNICIEN-MEDICAL::secondaire\",\"label\":\"Médecin — Cryotechnicien médical\",\"role\":\"secondaire\",\"guidance\":\"Interface cryo, outils de réveil, stabilisateur post-stase.\",\"options\":[\"CLN48\"]},{\"id\":\"PRO-SPE-05-05-ANTI-CONTAMINATION::principale\",\"label\":\"Médecin — Anti-contamination\",\"role\":\"principale\",\"guidance\":\"Kit de quarantaine, filtres, antidotes de base, scellés biologiques.\",\"options\":[\"CLN21 109 ARM6 21 109\"]},{\"id\":\"PRO-SPE-05-05-ANTI-CONTAMINATION::secondaire\",\"label\":\"Médecin — Anti-contamination\",\"role\":\"secondaire\",\"guidance\":\"Kit de quarantaine, filtres, antidotes de base, scellés biologiques.\",\"options\":[\"UTL39\"]},{\"id\":\"PRO-SPE-05-06-CYBERMEDECIN::principale\",\"label\":\"Médecin — Cybermédecin\",\"role\":\"principale\",\"guidance\":\"Outils prothétiques, connecteurs IAA/implants, sondes neuro-techniques.\",\"options\":[\"90 1 114\"]},{\"id\":\"PRO-SPE-05-06-CYBERMEDECIN::secondaire\",\"label\":\"Médecin — Cybermédecin\",\"role\":\"secondaire\",\"guidance\":\"Outils prothétiques, connecteurs IAA/implants, sondes neuro-techniques.\",\"options\":[\"1\"]},{\"id\":\"PRO-SPE-05-07-VITALISTE::principale\",\"label\":\"Médecin — Vitaliste\",\"role\":\"principale\",\"guidance\":\"Focus de soin énergétique, catalyseur vital, bandages conducteurs.\",\"options\":[\"3 42 25 MYS77\"]},{\"id\":\"PRO-SPE-05-07-VITALISTE::secondaire\",\"label\":\"Médecin — Vitaliste\",\"role\":\"secondaire\",\"guidance\":\"Focus de soin énergétique, catalyseur vital, bandages conducteurs.\",\"options\":[\"213\"]},{\"id\":\"PRO-SPE-06-01-EVOCATEUR::principale\",\"label\":\"Channeler — Évocateur\",\"role\":\"principale\",\"guidance\":\"Focus offensif, cristal de canalisation, catalyseur élémentaire ou matrice d’arsenal.\",\"options\":[\"MYS49 MYS67\",\"158\",\"153\",\"188\"]},{\"id\":\"PRO-SPE-06-01-EVOCATEUR::secondaire\",\"label\":\"Channeler — Évocateur\",\"role\":\"secondaire\",\"guidance\":\"Focus offensif, cristal de canalisation, catalyseur élémentaire ou matrice d’arsenal.\",\"options\":[\"212\"]},{\"id\":\"PRO-SPE-06-02-PRANISTE::principale\",\"label\":\"Channeler — Praniste\",\"role\":\"principale\",\"guidance\":\"Bracelets corporels, sceaux internes, catalyseur Prana.\",\"options\":[\"27 @Sceaux_internes 39\"]},{\"id\":\"PRO-SPE-06-02-PRANISTE::secondaire\",\"label\":\"Channeler — Praniste\",\"role\":\"secondaire\",\"guidance\":\"Bracelets corporels, sceaux internes, catalyseur Prana.\",\"options\":[\"213\"]},{\"id\":\"PRO-SPE-06-03-GARDIEN-DE-FLUX::principale\",\"label\":\"Channeler — Gardien de flux\",\"role\":\"principale\",\"guidance\":\"Focus défensif, talisman de barrière, stabilisateur de CAE.\",\"options\":[\"56 120 116\"]},{\"id\":\"PRO-SPE-06-03-GARDIEN-DE-FLUX::secondaire\",\"label\":\"Channeler — Gardien de flux\",\"role\":\"secondaire\",\"guidance\":\"Focus défensif, talisman de barrière, stabilisateur de CAE.\",\"options\":[\"212\"]},{\"id\":\"PRO-SPE-06-04-VITALISTE::principale\",\"label\":\"Channeler — Vitaliste\",\"role\":\"principale\",\"guidance\":\"Focus de soin, catalyseur organique, bandes de transfert énergétique.\",\"options\":[\"3 38 26\"]},{\"id\":\"PRO-SPE-06-04-VITALISTE::secondaire\",\"label\":\"Channeler — Vitaliste\",\"role\":\"secondaire\",\"guidance\":\"Focus de soin, catalyseur organique, bandes de transfert énergétique.\",\"options\":[\"MYS77\"]},{\"id\":\"PRO-SPE-06-05-DISSIPATEUR::principale\",\"label\":\"Channeler — Dissipateur\",\"role\":\"principale\",\"guidance\":\"Outil de rupture de flux, anneau de dissipation, jauge d'instabilité.\",\"options\":[\"105 20 76\"]},{\"id\":\"PRO-SPE-06-05-DISSIPATEUR::secondaire\",\"label\":\"Channeler — Dissipateur\",\"role\":\"secondaire\",\"guidance\":\"Outil de rupture de flux, anneau de dissipation, jauge d'instabilité.\",\"options\":[\"MYS70\"]},{\"id\":\"PRO-SPE-06-06-SURCHARGE::principale\",\"label\":\"Channeler — Surchargé\",\"role\":\"principale\",\"guidance\":\"Régulateur instable, limiteur d'urgence, catalyseur renforcé.\",\"options\":[\"100 81 40\"]},{\"id\":\"PRO-SPE-06-06-SURCHARGE::secondaire\",\"label\":\"Channeler — Surchargé\",\"role\":\"secondaire\",\"guidance\":\"Régulateur instable, limiteur d'urgence, catalyseur renforcé.\",\"options\":[\"215\"]},{\"id\":\"PRO-SPE-06-07-INVOCATEUR::principale\",\"label\":\"Channeler — Invocateur\",\"role\":\"principale\",\"guidance\":\"Relique d'ancrage, pacte scellé, matrice d'invocation mineure.\",\"options\":[\"102 @pacte_scellé 83\"]},{\"id\":\"PRO-SPE-06-07-INVOCATEUR::secondaire\",\"label\":\"Channeler — Invocateur\",\"role\":\"secondaire\",\"guidance\":\"Relique d'ancrage, pacte scellé, matrice d'invocation mineure.\",\"options\":[\"212\"]},{\"id\":\"PRO-SPE-07-01-CATALYSEURS::principale\",\"label\":\"Techno-mage — Catalyseurs\",\"role\":\"principale\",\"guidance\":\"Catalyseur modulable, batteries de charge, outils de conversion.\",\"options\":[\"37 BAT3 48 BAT3\"]},{\"id\":\"PRO-SPE-07-01-CATALYSEURS::secondaire\",\"label\":\"Techno-mage — Catalyseurs\",\"role\":\"secondaire\",\"guidance\":\"Catalyseur modulable, batteries de charge, outils de conversion.\",\"options\":[\"BAT1\"]},{\"id\":\"PRO-SPE-07-02-ARMEMENT-TECHNO-MAGIQUE::principale\",\"label\":\"Techno-mage — Armement techno-magique\",\"role\":\"principale\",\"guidance\":\"Arme hybride légère, modulateur de munitions ou amplificateur de lame.\",\"options\":[\"WPN13 137\",\"WPN32 192\",\"WPN14 137\"]},{\"id\":\"PRO-SPE-07-02-ARMEMENT-TECHNO-MAGIQUE::secondaire\",\"label\":\"Techno-mage — Armement techno-magique\",\"role\":\"secondaire\",\"guidance\":\"Arme hybride légère, modulateur de munitions ou amplificateur de lame.\",\"options\":[\"7\"]},{\"id\":\"PRO-SPE-07-03-CHAMPS-ET-BOUCLIERS::principale\",\"label\":\"Techno-mage — Champs et boucliers\",\"role\":\"principale\",\"guidance\":\"Projecteur de champ léger, générateur CAE ou plaques énergétiques.\",\"options\":[\"134\",\"171\",\"199\"]},{\"id\":\"PRO-SPE-07-03-CHAMPS-ET-BOUCLIERS::secondaire\",\"label\":\"Techno-mage — Champs et boucliers\",\"role\":\"secondaire\",\"guidance\":\"Projecteur de champ léger, générateur CAE ou plaques énergétiques.\",\"options\":[\"215\"]},{\"id\":\"PRO-SPE-07-04-ARTEFACTS::principale\",\"label\":\"Techno-mage — Artefacts\",\"role\":\"principale\",\"guidance\":\"Kit d'identification, gants isolants, boîtier de confinement.\",\"options\":[\"63 4 47\"]},{\"id\":\"PRO-SPE-07-04-ARTEFACTS::secondaire\",\"label\":\"Techno-mage — Artefacts\",\"role\":\"secondaire\",\"guidance\":\"Kit d'identification, gants isolants, boîtier de confinement.\",\"options\":[\"4\"]},{\"id\":\"PRO-SPE-07-05-MODULES-DE-VAISSEAU::principale\",\"label\":\"Techno-mage — Modules de vaisseau\",\"role\":\"principale\",\"guidance\":\"Interface module, outils d'énergie hybride, schémas de câblage.\",\"options\":[\"6 89 @schémas 211\"]},{\"id\":\"PRO-SPE-07-05-MODULES-DE-VAISSEAU::secondaire\",\"label\":\"Techno-mage — Modules de vaisseau\",\"role\":\"secondaire\",\"guidance\":\"Interface module, outils d'énergie hybride, schémas de câblage.\",\"options\":[\"211\"]},{\"id\":\"PRO-SPE-07-06-RITUELS-TECHNIQUES::principale\",\"label\":\"Techno-mage — Rituels techniques\",\"role\":\"principale\",\"guidance\":\"Craies conductrices, balises de cercle, stabilisateurs de procédure.\",\"options\":[\"MYS65 MYS79 MYS66\"]},{\"id\":\"PRO-SPE-07-06-RITUELS-TECHNIQUES::secondaire\",\"label\":\"Techno-mage — Rituels techniques\",\"role\":\"secondaire\",\"guidance\":\"Craies conductrices, balises de cercle, stabilisateurs de procédure.\",\"options\":[\"MYS65\"]},{\"id\":\"PRO-SPE-07-07-SURCHARGE-CONTROLEE::principale\",\"label\":\"Techno-mage — Surcharge contrôlée\",\"role\":\"principale\",\"guidance\":\"Régulateur de surcharge, dissipateur d'urgence, catalyseur à verrou.\",\"options\":[\"101 54 41\"]},{\"id\":\"PRO-SPE-07-07-SURCHARGE-CONTROLEE::secondaire\",\"label\":\"Techno-mage — Surcharge contrôlée\",\"role\":\"secondaire\",\"guidance\":\"Régulateur de surcharge, dissipateur d'urgence, catalyseur à verrou.\",\"options\":[\"215\"]},{\"id\":\"PRO-SPE-08-01-REPARATEUR-DE-CRISE::principale\",\"label\":\"Ingénieur — Réparateur de crise\",\"role\":\"principale\",\"guidance\":\"Outils rapides, mousse de colmatage, soudeur portable.\",\"options\":[\"UTL1 CLN46 115\"]},{\"id\":\"PRO-SPE-08-01-REPARATEUR-DE-CRISE::secondaire\",\"label\":\"Ingénieur — Réparateur de crise\",\"role\":\"secondaire\",\"guidance\":\"Outils rapides, mousse de colmatage, soudeur portable.\",\"options\":[\"CLN46\"]},{\"id\":\"PRO-SPE-08-02-MODULES-DE-VAISSEAU::principale\",\"label\":\"Ingénieur — Modules de vaisseau\",\"role\":\"principale\",\"guidance\":\"Kit module, câbles lourds, interface maintenance vaisseau.\",\"options\":[\"79 29 6 UTL1\"]},{\"id\":\"PRO-SPE-08-02-MODULES-DE-VAISSEAU::secondaire\",\"label\":\"Ingénieur — Modules de vaisseau\",\"role\":\"secondaire\",\"guidance\":\"Kit module, câbles lourds, interface maintenance vaisseau.\",\"options\":[\"211\"]},{\"id\":\"PRO-SPE-08-03-DRONES::principale\",\"label\":\"Ingénieur — Drones\",\"role\":\"principale\",\"guidance\":\"Mini-drone utilitaire ou châssis de drone incomplet.\",\"options\":[\"189\",\"44\"]},{\"id\":\"PRO-SPE-08-03-DRONES::secondaire\",\"label\":\"Ingénieur — Drones\",\"role\":\"secondaire\",\"guidance\":\"Mini-drone utilitaire ou châssis de drone incomplet.\",\"options\":[\"214\"]},{\"id\":\"PRO-SPE-08-04-ROBOTIQUE::principale\",\"label\":\"Ingénieur — Robotique\",\"role\":\"principale\",\"guidance\":\"Outils robotiques, pièces de servomoteur, interface corps IAA.\",\"options\":[\"91 112 68\"]},{\"id\":\"PRO-SPE-08-04-ROBOTIQUE::secondaire\",\"label\":\"Ingénieur — Robotique\",\"role\":\"secondaire\",\"guidance\":\"Outils robotiques, pièces de servomoteur, interface corps IAA.\",\"options\":[\"211\"]},{\"id\":\"PRO-SPE-08-05-SABOTEUR::principale\",\"label\":\"Ingénieur — Saboteur\",\"role\":\"principale\",\"guidance\":\"Charges contrôlées, outils de neutralisation, pièges mécaniques simples.\",\"options\":[\"43 80 UTL62\"]},{\"id\":\"PRO-SPE-08-05-SABOTEUR::secondaire\",\"label\":\"Ingénieur — Saboteur\",\"role\":\"secondaire\",\"guidance\":\"Charges contrôlées, outils de neutralisation, pièges mécaniques simples.\",\"options\":[\"214\"]},{\"id\":\"PRO-SPE-08-06-CONSTRUCTEUR-DE-TERRAIN::principale\",\"label\":\"Ingénieur — Constructeur de terrain\",\"role\":\"principale\",\"guidance\":\"Kit d'abri, ancrages, imprimante de terrain limitée ou plaques légères.\",\"options\":[\"UTL8 19 179\",\"UTL8 19 200\"]},{\"id\":\"PRO-SPE-08-06-CONSTRUCTEUR-DE-TERRAIN::secondaire\",\"label\":\"Ingénieur — Constructeur de terrain\",\"role\":\"secondaire\",\"guidance\":\"Kit d'abri, ancrages, imprimante de terrain limitée ou plaques légères.\",\"options\":[\"UTL29\"]},{\"id\":\"PRO-SPE-08-07-ARMURIER::principale\",\"label\":\"Ingénieur — Armurier\",\"role\":\"principale\",\"guidance\":\"Outils d'armurier, pièces d'armes, kit de modification simple.\",\"options\":[\"87 94 78\"]},{\"id\":\"PRO-SPE-08-07-ARMURIER::secondaire\",\"label\":\"Ingénieur — Armurier\",\"role\":\"secondaire\",\"guidance\":\"Outils d'armurier, pièces d'armes, kit de modification simple.\",\"options\":[\"UTL1\"]},{\"id\":\"PRO-SPE-09-01-PILOTE-DE-NAVETTE::principale\",\"label\":\"Pilote — Pilote de navette\",\"role\":\"principale\",\"guidance\":\"Interface navette, carte de procédures, combinaison de vol renforcée.\",\"options\":[\"70 @procédures_navette 129\"]},{\"id\":\"PRO-SPE-09-01-PILOTE-DE-NAVETTE::secondaire\",\"label\":\"Pilote — Pilote de navette\",\"role\":\"secondaire\",\"guidance\":\"Interface navette, carte de procédures, combinaison de vol renforcée.\",\"options\":[\"@procédures_navette\"]},{\"id\":\"PRO-SPE-09-02-PILOTE-DE-CHASSE::principale\",\"label\":\"Pilote — Pilote de chasse\",\"role\":\"principale\",\"guidance\":\"Interface réflexe, casque de visée, harnais anti-G.\",\"options\":[\"72 34 58\"]},{\"id\":\"PRO-SPE-09-02-PILOTE-DE-CHASSE::secondaire\",\"label\":\"Pilote — Pilote de chasse\",\"role\":\"secondaire\",\"guidance\":\"Interface réflexe, casque de visée, harnais anti-G.\",\"options\":[\"@procédures_chasse\"]},{\"id\":\"PRO-SPE-09-03-MAN-UVRES-D-EVASION::principale\",\"label\":\"Pilote — Manœuvres d'évasion\",\"role\":\"principale\",\"guidance\":\"Module d'alerte trajectoire, simulateur personnel, capteurs de collision.\",\"options\":[\"13 @Simulateur_de_trajectoire 32\"]},{\"id\":\"PRO-SPE-09-03-MAN-UVRES-D-EVASION::secondaire\",\"label\":\"Pilote — Manœuvres d'évasion\",\"role\":\"secondaire\",\"guidance\":\"Module d'alerte trajectoire, simulateur personnel, capteurs de collision.\",\"options\":[\"@procédures_évasion\"]},{\"id\":\"PRO-SPE-09-04-AS-DU-CRASH-CONTROLE::principale\",\"label\":\"Pilote — As du crash contrôlé\",\"role\":\"principale\",\"guidance\":\"Kit d'urgence cockpit, balises d'impact, harnais de survie crash.\",\"options\":[\"UTL11 UTL54 22 60\"]},{\"id\":\"PRO-SPE-09-04-AS-DU-CRASH-CONTROLE::secondaire\",\"label\":\"Pilote — As du crash contrôlé\",\"role\":\"secondaire\",\"guidance\":\"Kit d'urgence cockpit, balises d'impact, harnais de survie crash.\",\"options\":[\"@procédures_crash\"]},{\"id\":\"PRO-SPE-09-05-COMBAT-EMBARQUE::principale\",\"label\":\"Pilote — Combat embarqué\",\"role\":\"principale\",\"guidance\":\"Interface armement secondaire, viseur embarqué, protocole tourelles.\",\"options\":[\"66 125 @protocole_tourelles\"]},{\"id\":\"PRO-SPE-09-05-COMBAT-EMBARQUE::secondaire\",\"label\":\"Pilote — Combat embarqué\",\"role\":\"secondaire\",\"guidance\":\"Interface armement secondaire, viseur embarqué, protocole tourelles.\",\"options\":[\"@protocole_tourelles\"]},{\"id\":\"PRO-SPE-09-06-PILOTAGE-ASSISTE-PAR-XIREA::principale\",\"label\":\"Pilote — Pilotage assisté par Xirea\",\"role\":\"principale\",\"guidance\":\"Clé d'accès IA, module de dialogue cockpit, protocole assisté.\",\"options\":[\"@clé_IA @Dialogue_cockpit @protocole_assisté\"]},{\"id\":\"PRO-SPE-09-06-PILOTAGE-ASSISTE-PAR-XIREA::secondaire\",\"label\":\"Pilote — Pilotage assisté par Xirea\",\"role\":\"secondaire\",\"guidance\":\"Clé d'accès IA, module de dialogue cockpit, protocole assisté.\",\"options\":[\"@protocole_assisté\"]},{\"id\":\"PRO-SPE-09-07-VEHICULES-TERRESTRES::principale\",\"label\":\"Pilote — Véhicules terrestres\",\"role\":\"principale\",\"guidance\":\"Interface rover/moto, outils de terrain, harnais de conduite hostile.\",\"options\":[\"73 UTL1 59\"]},{\"id\":\"PRO-SPE-09-07-VEHICULES-TERRESTRES::secondaire\",\"label\":\"Pilote — Véhicules terrestres\",\"role\":\"secondaire\",\"guidance\":\"Interface rover/moto, outils de terrain, harnais de conduite hostile.\",\"options\":[\"@procédures_rover\"]},{\"id\":\"PRO-SPE-10-01-PIRATAGE-OFFENSIF::principale\",\"label\":\"Interfaceur — Piratage offensif\",\"role\":\"principale\",\"guidance\":\"Deck d'intrusion, scripts d'attaque, clés de forçage.\",\"options\":[\"50 @Scripts 46\"]},{\"id\":\"PRO-SPE-10-01-PIRATAGE-OFFENSIF::secondaire\",\"label\":\"Interfaceur — Piratage offensif\",\"role\":\"secondaire\",\"guidance\":\"Deck d'intrusion, scripts d'attaque, clés de forçage.\",\"options\":[\"211\"]},{\"id\":\"PRO-SPE-10-02-DEFENSE-NUMERIQUE::principale\",\"label\":\"Interfaceur — Défense numérique\",\"role\":\"principale\",\"guidance\":\"Pare-feu portable, routines de défense, analyseur d'intrusion.\",\"options\":[\"@Pare-feu_personnel @Routine_de_défense @Moniteur_d’intégrité\"]},{\"id\":\"PRO-SPE-10-02-DEFENSE-NUMERIQUE::secondaire\",\"label\":\"Interfaceur — Défense numérique\",\"role\":\"secondaire\",\"guidance\":\"Pare-feu portable, routines de défense, analyseur d'intrusion.\",\"options\":[\"@Routine_simple\"]},{\"id\":\"PRO-SPE-10-03-DIALOGUE-IAA::principale\",\"label\":\"Interfaceur — Dialogue IAA\",\"role\":\"principale\",\"guidance\":\"Interface sociale IAA, protocole de traduction émotionnelle, logs relationnels.\",\"options\":[\"@Module_social_IAA @traduction_émotionnelle @logs UTL55\"]},{\"id\":\"PRO-SPE-10-03-DIALOGUE-IAA::secondaire\",\"label\":\"Interfaceur — Dialogue IAA\",\"role\":\"secondaire\",\"guidance\":\"Interface sociale IAA, protocole de traduction émotionnelle, logs relationnels.\",\"options\":[\"@logs\"]},{\"id\":\"PRO-SPE-10-04-XIREA-PROFOND::principale\",\"label\":\"Interfaceur — Xirea profond\",\"role\":\"principale\",\"guidance\":\"Clé d'accès limitée, terminal sécurisé, protocole de dialogue Xirea.\",\"options\":[\"@clé_limitée 123 @protocole_Xirea\"]},{\"id\":\"PRO-SPE-10-04-XIREA-PROFOND::secondaire\",\"label\":\"Interfaceur — Xirea profond\",\"role\":\"secondaire\",\"guidance\":\"Clé d'accès limitée, terminal sécurisé, protocole de dialogue Xirea.\",\"options\":[\"@protocole_Xirea\"]},{\"id\":\"PRO-SPE-10-05-DRONES-LOGICIELS::principale\",\"label\":\"Interfaceur — Drones logiciels\",\"role\":\"principale\",\"guidance\":\"Agents logiciels, routines autonomes, espace de calcul personnel.\",\"options\":[\"@Agents_logiciels @Routine_autonome @Quota_de_calcul\"]},{\"id\":\"PRO-SPE-10-05-DRONES-LOGICIELS::secondaire\",\"label\":\"Interfaceur — Drones logiciels\",\"role\":\"secondaire\",\"guidance\":\"Agents logiciels, routines autonomes, espace de calcul personnel.\",\"options\":[\"@Routine_simple\"]},{\"id\":\"PRO-SPE-10-06-GUERRE-ELECTRONIQUE::principale\",\"label\":\"Interfaceur — Guerre électronique\",\"role\":\"principale\",\"guidance\":\"Brouilleur léger, capteurs passifs, analyseur de signal.\",\"options\":[\"28 33 17\"]},{\"id\":\"PRO-SPE-10-06-GUERRE-ELECTRONIQUE::secondaire\",\"label\":\"Interfaceur — Guerre électronique\",\"role\":\"secondaire\",\"guidance\":\"Brouilleur léger, capteurs passifs, analyseur de signal.\",\"options\":[\"214\"]},{\"id\":\"PRO-SPE-10-07-INTERFACE-TECHNO-MAGIQUE::principale\",\"label\":\"Interfaceur — Interface techno-magique\",\"role\":\"principale\",\"guidance\":\"Convertisseur signal/flux, sonde hybride, pare-feu techno-magique.\",\"options\":[\"49 10 @Pare-feu_hybride\"]},{\"id\":\"PRO-SPE-10-07-INTERFACE-TECHNO-MAGIQUE::secondaire\",\"label\":\"Interfaceur — Interface techno-magique\",\"role\":\"secondaire\",\"guidance\":\"Convertisseur signal/flux, sonde hybride, pare-feu techno-magique.\",\"options\":[\"10\"]},{\"id\":\"PRO-SPE-11-01-SURVIVALISTE-PLANETAIRE::principale\",\"label\":\"Explorateur — Survivaliste planétaire\",\"role\":\"principale\",\"guidance\":\"Kit de survie avancé, filtre, allume-feu, couverture thermique.\",\"options\":[\"UTL19 UTL23 UTL30 UTL23 UTL30 CLN48\"]},{\"id\":\"PRO-SPE-11-01-SURVIVALISTE-PLANETAIRE::secondaire\",\"label\":\"Explorateur — Survivaliste planétaire\",\"role\":\"secondaire\",\"guidance\":\"Kit de survie avancé, filtre, allume-feu, couverture thermique.\",\"options\":[\"UTL23\"]},{\"id\":\"PRO-SPE-11-02-RECONNAISSANCE::principale\",\"label\":\"Explorateur — Reconnaissance\",\"role\":\"principale\",\"guidance\":\"Camouflage léger, jumelles/scanner discret, balises silencieuses.\",\"options\":[\"31 181 24\",\"31 206 24\"]},{\"id\":\"PRO-SPE-11-02-RECONNAISSANCE::secondaire\",\"label\":\"Explorateur — Reconnaissance\",\"role\":\"secondaire\",\"guidance\":\"Camouflage léger, jumelles/scanner discret, balises silencieuses.\",\"options\":[\"UTL54\"]},{\"id\":\"PRO-SPE-11-03-CARTOGRAPHE::principale\",\"label\":\"Explorateur — Cartographe\",\"role\":\"principale\",\"guidance\":\"Drone cartographique simple, balises de route, module de carte.\",\"options\":[\"55 UTL54 UTL15\"]},{\"id\":\"PRO-SPE-11-03-CARTOGRAPHE::secondaire\",\"label\":\"Explorateur — Cartographe\",\"role\":\"secondaire\",\"guidance\":\"Drone cartographique simple, balises de route, module de carte.\",\"options\":[\"UTL54\"]},{\"id\":\"PRO-SPE-11-04-XENOPISTE::principale\",\"label\":\"Explorateur — Xénopiste\",\"role\":\"principale\",\"guidance\":\"Kit de pistage, pièges non létaux, analyseur de traces.\",\"options\":[\"97 96 18\"]},{\"id\":\"PRO-SPE-11-04-XENOPISTE::secondaire\",\"label\":\"Explorateur — Xénopiste\",\"role\":\"secondaire\",\"guidance\":\"Kit de pistage, pièges non létaux, analyseur de traces.\",\"options\":[\"220\"]},{\"id\":\"PRO-SPE-11-05-PRELEVEUR-SCIENTIFIQUE::principale\",\"label\":\"Explorateur — Préleveur scientifique\",\"role\":\"principale\",\"guidance\":\"Kit d'échantillons, contenants stériles, scanner de terrain.\",\"options\":[\"UTL9 CLN9 9\"]},{\"id\":\"PRO-SPE-11-05-PRELEVEUR-SCIENTIFIQUE::secondaire\",\"label\":\"Explorateur — Préleveur scientifique\",\"role\":\"secondaire\",\"guidance\":\"Kit d'échantillons, contenants stériles, scanner de terrain.\",\"options\":[\"CLN9\"]},{\"id\":\"PRO-SPE-11-06-SCANNEUR-D-ANOMALIES::principale\",\"label\":\"Explorateur — Scanneur d'anomalies\",\"role\":\"principale\",\"guidance\":\"Détecteur d'anomalie, jauge de flux, balises de mesure.\",\"options\":[\"51 75 23\"]},{\"id\":\"PRO-SPE-11-06-SCANNEUR-D-ANOMALIES::secondaire\",\"label\":\"Explorateur — Scanneur d'anomalies\",\"role\":\"secondaire\",\"guidance\":\"Détecteur d'anomalie, jauge de flux, balises de mesure.\",\"options\":[\"MYS71\"]},{\"id\":\"PRO-SPE-11-07-COLONISATION-AVANCEE::principale\",\"label\":\"Explorateur — Colonisation avancée\",\"role\":\"principale\",\"guidance\":\"Kit d'analyse sol/eau, graines tests, module d'habitabilité.\",\"options\":[\"14 5 @Contrôle_d’habitabilité UTL9\"]},{\"id\":\"PRO-SPE-11-07-COLONISATION-AVANCEE::secondaire\",\"label\":\"Explorateur — Colonisation avancée\",\"role\":\"secondaire\",\"guidance\":\"Kit d'analyse sol/eau, graines tests, module d'habitabilité.\",\"options\":[\"5\"]},{\"id\":\"PRO-SPE-12-01-COMMANDANT::principale\",\"label\":\"Émissaire — Commandant\",\"role\":\"principale\",\"guidance\":\"Interface de commandement, codes d'ordre, insigne ou accréditation d'autorité.\",\"options\":[\"67 @codes_ordre @insigne\",\"67 @codes_ordre @accréditation\"]},{\"id\":\"PRO-SPE-12-01-COMMANDANT::secondaire\",\"label\":\"Émissaire — Commandant\",\"role\":\"secondaire\",\"guidance\":\"Interface de commandement, codes d'ordre, insigne ou accréditation d'autorité.\",\"options\":[\"@accréditation_mineure\"]},{\"id\":\"PRO-SPE-12-02-NEGOCIATEUR::principale\",\"label\":\"Émissaire — Négociateur\",\"role\":\"principale\",\"guidance\":\"Traducteur avancé, dossier diplomatique, tenue protocolaire.\",\"options\":[\"@Lexique_expert @dossier_diplomatique UTL38\"]},{\"id\":\"PRO-SPE-12-02-NEGOCIATEUR::secondaire\",\"label\":\"Émissaire — Négociateur\",\"role\":\"secondaire\",\"guidance\":\"Traducteur avancé, dossier diplomatique, tenue protocolaire.\",\"options\":[\"@dossier_diplomatique\"]},{\"id\":\"PRO-SPE-12-03-MARCHAND::principale\",\"label\":\"Émissaire — Marchand\",\"role\":\"principale\",\"guidance\":\"Terminal commercial, contrats vierges, base de prix et troc.\",\"options\":[\"UTL55 @contrats @base_prix\"]},{\"id\":\"PRO-SPE-12-03-MARCHAND::secondaire\",\"label\":\"Émissaire — Marchand\",\"role\":\"secondaire\",\"guidance\":\"Terminal commercial, contrats vierges, base de prix et troc.\",\"options\":[\"@base_prix\"]},{\"id\":\"PRO-SPE-12-04-MANIPULATEUR::principale\",\"label\":\"Émissaire — Manipulateur\",\"role\":\"principale\",\"guidance\":\"Faux dossiers, module de voix, outils de discrétion sociale.\",\"options\":[\"@faux_dossiers 126 53\"]},{\"id\":\"PRO-SPE-12-04-MANIPULATEUR::secondaire\",\"label\":\"Émissaire — Manipulateur\",\"role\":\"secondaire\",\"guidance\":\"Faux dossiers, module de voix, outils de discrétion sociale.\",\"options\":[\"@dossier_couverture\"]},{\"id\":\"PRO-SPE-12-05-MENEUR-INSPIRANT::principale\",\"label\":\"Émissaire — Meneur inspirant\",\"role\":\"principale\",\"guidance\":\"Commlink de groupe, symbole fédérateur, module de moral.\",\"options\":[\"UTL49 @symbole @Coordination_morale\"]},{\"id\":\"PRO-SPE-12-05-MENEUR-INSPIRANT::secondaire\",\"label\":\"Émissaire — Meneur inspirant\",\"role\":\"secondaire\",\"guidance\":\"Commlink de groupe, symbole fédérateur, module de moral.\",\"options\":[\"@symbole\"]},{\"id\":\"PRO-SPE-12-06-PREMIER-CONTACT::principale\",\"label\":\"Émissaire — Premier contact\",\"role\":\"principale\",\"guidance\":\"Traducteur culturel, protocole non-humain, kit d'offrandes ou d'échantillons.\",\"options\":[\"@Guide_culturel @protocole_non_humain @offrandes\",\"@Guide_culturel @protocole_non_humain UTL9\"]},{\"id\":\"PRO-SPE-12-06-PREMIER-CONTACT::secondaire\",\"label\":\"Émissaire — Premier contact\",\"role\":\"secondaire\",\"guidance\":\"Traducteur culturel, protocole non-humain, kit d'offrandes ou d'échantillons.\",\"options\":[\"@protocole_non_humain\"]},{\"id\":\"PRO-SPE-12-07-AGENT-POLITIQUE::principale\",\"label\":\"Émissaire — Agent politique\",\"role\":\"principale\",\"guidance\":\"Dossiers de faction, sceaux administratifs, outils de propagande.\",\"options\":[\"@dossiers_faction @sceaux @Dossier_de_campagne\"]},{\"id\":\"PRO-SPE-12-07-AGENT-POLITIQUE::secondaire\",\"label\":\"Émissaire — Agent politique\",\"role\":\"secondaire\",\"guidance\":\"Dossiers de faction, sceaux administratifs, outils de propagande.\",\"options\":[\"@dossier_faction\"]}]");
// src/rules/creation-loadout.ts
var medicalAgents = [
	"PHA14",
	"227",
	"228"
];
var stock = material_index_default;
var materialById = new Map(Object.entries(stock).map(([key, row]) => [row.relisId, {
	...row,
	key
}]));
var initialLevel = (value) => value === 0 || value === 1;
function bundle(spec, origin, sets = 2) {
	const lines = [], rights = [];
	let grams = 0, price = 0, missing = 0;
	function add(key, quantity = 1, parent, relation) {
		const row = stock[key];
		if (!row || !initialLevel(row.level) || !Number.isSafeInteger(quantity) || quantity < 1) throw Error("Matériel inadmissible · " + (row?.name ?? "référence inconnue"));
		if (row.g === null) missing++;
		else grams += quantity * row.g;
		if (row.price == null && key !== "229") throw Error("Tarif non défini · " + row.name);
		if (row.price !== null) price += quantity * row.price;
		const line = {
			key,
			relisId: row.relisId,
			quantity,
			origin,
			occurrence: origin + "#" + lines.length,
			...parent && relation ? {
				link: parent.occurrence,
				relation
			} : {}
		};
		lines.push(line);
		return line;
	}
	let prior;
	for (const token of spec.split(" ").filter(Boolean)) {
		if (token.startsWith("@")) {
			rights.push(token.slice(1).replaceAll("_", " "));
			continue;
		}
		const [key = "", q = "1"] = token.split("*"), row = stock[key];
		if (!row) throw Error("Référence absente du catalogue.");
		const count = Number(q);
		if (!Number.isSafeInteger(count) || count < 1 || count > 999) throw Error("Quantité incorrecte.");
		const stacked = [
			"ammunition",
			"consumable",
			"resource"
		].includes(row.type) && !key.startsWith("BAT");
		const module = prior && [
			"84",
			"137",
			"148",
			"160",
			"180",
			"192",
			"193",
			"MOD1",
			"MOD2",
			"MOD17"
		].includes(key);
		for (let i = 0; i < (stacked ? 1 : count); i++) {
			const item = add(key, stacked ? count : 1, module ? prior : void 0, "hostRef");
			if (!module) prior = item;
			if (sets === "article") continue;
			const total = key === "133" || key === "132" ? 2 : row.type === "weapon" ? sets : 1;
			if (row.feed) {
				const [mag, ammo, n] = row.feed;
				for (let j = 0; j < total; j++) {
					const parent = mag ? add(String(mag), 1, j ? void 0 : item, "hostRef") : item;
					const shot = add(String(ammo), Number(n), mag || !j && key !== "WPN77" ? parent : void 0, mag ? "containerRef" : "internal");
					if (key === "133") for (const agent of medicalAgents) add(agent, 1, shot, "agent");
				}
			}
			if (row.battery) for (let j = 0; j < total; j++) add(row.battery, 1, j ? void 0 : item, "hostRef");
		}
	}
	const names = /* @__PURE__ */ new Map();
	for (const line of lines) names.set(stock[line.key].name, (names.get(stock[line.key].name) || 0) + line.quantity);
	return {
		lines,
		rights,
		price,
		grams,
		missing,
		summary: [...Array.from(names, ([name, q]) => q + " × " + name), ...rights].join(" · ")
	};
}
var grants = creation_grants_default;
function activeGrants(d) {
	const ids = /* @__PURE__ */ new Set([
		"base",
		"tenue",
		"choix",
		d.profile.profile?.relisId + "::profil",
		d.path.path?.relisId + "::voie",
		d.path.primarySpecialization?.relisId + "::principale",
		...d.path.secondarySpecializations.map((s) => s.relisId + "::secondaire")
	]);
	return creation_grants_default.filter((x) => ids.has(x.id)).map((x) => {
		const current = d.resources.grantChoices?.[x.id];
		const selected = x.options.length === 1 ? x.options[0] : x.options.find((t) => t === current);
		const opts = x.options.map((spec) => ({
			...bundle(spec, x.id, ["voie", "principale"].includes(x.role) ? 3 : 2),
			spec,
			grantId: x.id,
			selected: spec === selected
		}));
		return {
			...x,
			label: x.role + " · " + x.label,
			opts,
			automatic: opts.length === 1,
			chosen: opts.find((v) => v.selected)
		};
	});
}
function chooseGrant(d, id, spec) {
	if (!activeGrants(d).find((x) => x.id === id)?.options.includes(spec)) throw Error("Choix étranger à cette dotation.");
	(d.resources.grantChoices ??= {})[id] = spec;
}
function permittedPurchase(id) {
	const row = materialById.get(id);
	return !!row?.sale && initialLevel(row.level) && row.price != null && row.price > 0;
}
function matchFacets(facets, criteria) {
	return Object.entries(criteria).every(([k, values]) => !values.length || values.some((v) => facets[k]?.includes(v)));
}
// src/rules/catalog-navigation.ts
var levels = [
	"Catégorie",
	"Famille",
	"Sous-famille"
];
function visibleFacets(rows, criteria) {
	let subset = rows;
	const visible = {};
	function collect(key, values) {
		const set = visible[key] ??= /* @__PURE__ */ new Set();
		for (const v of values) set.add(v);
	}
	for (const level of levels) {
		for (const f of subset) collect(level, f[level] ?? []);
		const selected = criteria[level]?.filter((v) => visible[level]?.has(v));
		if (selected?.length) subset = subset.filter((f) => selected.some((v) => f[level]?.includes(v)));
	}
	for (const f of subset) for (const [k, v] of Object.entries(f)) if (!levels.includes(k)) collect(k, v);
	return visible;
}
var groups = {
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
	Cadence: "Rate"
};
function facetLabel(group, value) {
	const key = "RELIS.Catalog." + groups[group] + "." + value;
	if (groups[group] && /^[a-z][a-zA-Z]*$/.test(value) && game.i18n?.has?.(key)) return game.i18n.localize(key);
	return value.charAt(0).toLocaleUpperCase("fr") + value.slice(1);
}
function searchTerms(facets) {
	return Object.entries(facets).flatMap(([group, values]) => values.map((v) => facetLabel(group, v))).join(" ");
}
// src/rules/picker-state.ts
var normalizeCatalogSearch = (v) => String(v ?? "").normalize("NFD").replace(/[\u0300-\u036f]/gu, "").trim().toLocaleLowerCase("fr");
function orders(rows) {
	const options = { name: "Nom" };
	for (const [key, label] of [
		["level", "Niveau"],
		["price", "Prix"],
		["mass", "Masse"]
	]) if (new Set(rows.map((r) => r[key]).filter(Number.isFinite)).size > 1) options[key] = label;
	return options;
}
function catalogView(rows, query, requested, order, selection) {
	const allowed = visibleFacets(rows.map((r) => r.facets), requested);
	const criteria = Object.fromEntries(Object.entries(requested).map(([k, v]) => [k, v.filter((x) => allowed[k]?.has(x))]));
	const needle = normalizeCatalogSearch(query);
	const visible = rows.map((r) => r.search.includes(needle) && matchFacets(r.facets, criteria));
	const value = (r) => {
		const n = order === "level" ? r.level : order === "price" ? r.price : order === "mass" ? r.mass : 0;
		return Number.isFinite(n) ? Number(n) : 1e400;
	};
	return {
		allowed,
		visible,
		indices: rows.map((_, i) => i).sort((a, b) => value(rows[a]) - value(rows[b]) || rows[a].name.localeCompare(rows[b].name, "fr")),
		selected: selectedIndex(rows, selection),
		count: visible.filter(Boolean).length
	};
}
function purchaseAllowed(quantity, total, budget, owned = 0) {
	return Number.isSafeInteger(quantity) && quantity > 0 && quantity + owned <= 999 && Number.isFinite(total) && total >= 0 && total <= budget;
}
function preventSearchSubmit(event) {
	if (event.key === "Enter" && !event.isComposing) {
		event.preventDefault();
		event.stopPropagation();
	}
}
function reconcileSkills(profile, required, path, free) {
	const taken = /* @__PURE__ */ new Set([...profile, ...required]);
	const choices = path.filter((k) => !taken.has(k));
	for (const k of choices) taken.add(k);
	return {
		pathChoices: choices,
		freeChoices: free.filter((k) => !taken.has(k))
	};
}
function selectedIndex(rows, raw) {
	if (typeof raw !== "string" && typeof raw !== "number") return null;
	if (!/^(0|[1-9]\d*)$/u.test(String(raw))) return null;
	const i = Number(raw);
	return rows[i] && !rows[i].disabled ? i : null;
}
function paintSelection(rows, selected) {
	rows.forEach((row, i) => {
		const active = selected === i;
		row.classList.toggle("is-selected", active);
		const radio = row.querySelector("input[name=\"selection\"]");
		if (radio && radio.checked !== active) radio.checked = active;
		row.querySelector("[data-catalog-select-index]")?.setAttribute("aria-pressed", String(active));
	});
}
var STARTING_EQUIPMENT_PACKAGES = [
	[
		"civil-prudent",
		"Civil prudent",
		"ARM11 WPN32 UTL11 UTL49 UTL43 ALM1"
	],
	[
		"securite",
		"Sécurité",
		"ARM12 131 ARM56 UTL57 UTL60"
	],
	[
		"eclaireur",
		"Éclaireur",
		"128 WPN45 UTL52 UTL41 UTL15 UTL24 ALM3"
	],
	[
		"technicien",
		"Technicien",
		"ARM1 WPN31 UTL1 115 UTL40 45 211 197 224"
	],
	[
		"medecin-terrain",
		"Médecin de terrain",
		"135 133 UTL11 PHA1 PHA3"
	],
	[
		"pilote",
		"Pilote",
		"129 223 WPN31 UTL47 ALM4"
	],
	[
		"operateur-energetique",
		"Opérateur énergétique",
		"ARM3 132 134"
	],
	[
		"survie-eva",
		"Survie EVA",
		"ARM73 UTL1 WPN31 UTL54 CLN46 ALM4"
	]
].map(([id, label, spec], index) => {
	const kit = bundle(spec, id, index < 3 ? 3 : 2);
	const raw = kit.price * .93, step = raw < 100 ? 1 : raw < 1e3 ? 5 : 10, cost = Math.round(raw / step) * step;
	const saving = kit.price - cost, discount = 100 * saving / kit.price;
	if (cost > 5e3 || discount < 5 || discount > 10 || kit.missing) throw Error("Paquet invalide · " + label);
	return {
		id,
		label,
		cost,
		contents: kit.lines,
		levelOneAvailable: true,
		unavailableReason: "",
		detail: kit.price,
		grams: kit.grams,
		saving,
		discount,
		summary: kit.summary + " · " + kit.grams + " g · Détail " + kit.price + " cr · Économie " + saving + " cr (" + discount.toFixed(2) + " %)"
	};
});
function startingEquipmentPackage(id) {
	return STARTING_EQUIPMENT_PACKAGES.find((row) => row.id === id);
}
var CHARACTER_CREATION_STEPS = [
	{
		id: "frame",
		label: "Cadre"
	},
	{
		id: "identity",
		label: "Identité"
	},
	{
		id: "body",
		label: "Corps & Ascendance"
	},
	{
		id: "profile",
		label: "Profil & Origine"
	},
	{
		id: "path",
		label: "Voie & Spécialisations"
	},
	{
		id: "attributes",
		label: "Attributs"
	},
	{
		id: "skills",
		label: "Compétences"
	},
	{
		id: "talents",
		label: "Talents & Capacités"
	},
	{
		id: "resources",
		label: "Ressources initiales"
	},
	{
		id: "appearance",
		label: "Apparence & Présentation"
	},
	{
		id: "assignments",
		label: "Affectations"
	},
	{
		id: "review",
		label: "Révision"
	}
];
var ATTRIBUTE_BY_LABEL = new Map(Object.entries(ATTRIBUTE_LABELS).map(([key, label]) => [normalizeLabel(label), key]));
var SKILL_BY_LABEL = new Map(Object.entries(SKILL_DEFINITIONS).map(([key, [label]]) => [normalizeLabel(label), key]));
function normalizeLabel(value) {
	return String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/gu, "").trim().toLocaleLowerCase("fr");
}
function distinct(values) {
	return [...new Set(values)];
}
function catalogChoiceLabels(value) {
	if (!Array.isArray(value)) return [];
	return value.map(String).filter(Boolean);
}
function attributeKey(value) {
	return ATTRIBUTE_BY_LABEL.get(normalizeLabel(value)) ?? null;
}
function skillKey(value) {
	return SKILL_BY_LABEL.get(normalizeLabel(value)) ?? null;
}
function signedAttributes(value) {
	const result = [];
	for (const fragment of String(value ?? "").split(",")) {
		const match = fragment.trim().match(/^([+-]\d+)\s+(.+)$/u);
		if (!match) continue;
		const key = attributeKey(match[2]);
		const amount = Number(match[1]);
		if (key && Number.isInteger(amount)) result.push([key, amount]);
	}
	return result;
}
function markedAttributes(value, sign) {
	const [bonuses = "", penalties = ""] = String(value ?? "").split(";");
	return (sign > 0 ? bonuses : penalties).split(/,|\bou\b/iu).map((fragment) => attributeKey(fragment.replace(/[+\-\d]/gu, "").trim())).filter((key) => Boolean(key));
}
function freeAttributeCount(value) {
	return String(value ?? "").split(",").filter((fragment) => /^\s*\+1\s+libre\s*$/iu.test(fragment)).length;
}
function selectionReference(selection) {
	return {
		relisId: selection?.relisId ?? "",
		uuid: selection?.uuid ?? "",
		documentName: selection ? "Item" : "",
		type: selection?.type ?? "",
		state: selection ? "resolved" : "unresolved",
		labelSnapshot: selection?.name ?? "",
		missingPolicy: "diagnose"
	};
}
function createCharacterDraft(id, ownerId = "", now = Date.now()) {
	return {
		id,
		version: 1,
		revision: 0,
		currentStep: "frame",
		updatedAt: now,
		completedActorUuid: "",
		frame: {
			ownerId,
			level: 1,
			creationType: "character",
			templateRef: ""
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
			memorableMemory: ""
		},
		body: {
			nature: "biological",
			size: "medium",
			ancestry: null,
			ancestryAttributeChoices: [],
			ancestryProfileId: ""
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
			drawbacks: []
		},
		attributes: {
			pathAttribute: "",
			freeIncreases: []
		},
		skills: {
			profileChoices: [],
			pathChoices: [],
			freeChoices: [],
			qualified: [],
			favorites: []
		},
		path: {
			path: null,
			primarySpecialization: null,
			secondaryScheme: "duo",
			secondarySpecializations: []
		},
		talents: {
			ancestryTalent: null,
			profileTalent: null,
			primaryTalent: null,
			secondaryTalents: []
		},
		resources: {
			energyProfileId: "",
			creditsPending: false,
			equipmentPending: true,
			grantChoices: {},
			initialEquipment: [],
			purchasedEquipment: [],
			purchasedPackageIds: []
		},
		appearance: {
			actorImage: "",
			tokenImage: "",
			description: ""
		},
		assignments: {
			primaryPost: null,
			secondaryPosts: []
		}
	};
}
function normalizeCharacterDraft(value, id, ownerId = "") {
	const base = createCharacterDraft(id, ownerId);
	if (!value || value.version !== 1) return base;
	const draft = {
		...base,
		...value,
		id,
		frame: {
			...base.frame,
			...value.frame
		},
		identity: {
			...base.identity,
			...value.identity
		},
		body: {
			...base.body,
			...value.body
		},
		profile: {
			...base.profile,
			...value.profile
		},
		attributes: {
			...base.attributes,
			...value.attributes
		},
		skills: {
			...base.skills,
			...value.skills
		},
		path: {
			...base.path,
			...value.path
		},
		talents: {
			...base.talents,
			...value.talents
		},
		resources: {
			...base.resources,
			...value.resources
		},
		appearance: {
			...base.appearance,
			...value.appearance
		},
		assignments: {
			...base.assignments,
			...value.assignments
		}
	};
	draft.resources.creditsPending = false;
	draft.resources.purchasedEquipment = Array.from(draft.resources.purchasedEquipment ?? []);
	draft.resources.purchasedPackageIds = Array.from(draft.resources.purchasedPackageIds ?? []).filter((id) => Boolean(startingEquipmentPackage(id)));
	migrateLegacySkillChoices(draft);
	draft.skills.qualified = qualifiedSkillKeys(draft);
	draft.skills.favorites = draft.skills.favorites.filter((key) => draft.skills.qualified.includes(key));
	if (draft.body.ancestry) draft.body.nature = String(draft.body.ancestry.catalog.bodyNature ?? draft.body.nature);
	return draft;
}
function pathSkillKeys(draft) {
	const catalog = draft.path.path?.catalog ?? {};
	return {
		required: catalogChoiceLabels(catalog.requiredSkills).map(skillKey).filter((key) => Boolean(key)),
		choices: catalogChoiceLabels(catalog.skillChoices).map(skillKey).filter((key) => Boolean(key)),
		total: Math.max(0, Math.trunc(Number(catalog.qualifiedSkillTotal) || 0))
	};
}
function profileSkillKeys(draft) {
	return catalogChoiceLabels(draft.profile.profile?.catalog.skillChoices).map(skillKey).filter((key) => Boolean(key));
}
function migrateLegacySkillChoices(draft) {
	if (draft.skills.profileChoices.length || draft.skills.pathChoices.length || draft.skills.freeChoices.length || !draft.skills.qualified.length) return;
	const remaining = [...distinct(draft.skills.qualified)];
	const profileAllowed = new Set(profileSkillKeys(draft));
	draft.skills.profileChoices = remaining.filter((key) => profileAllowed.has(key)).slice(0, 2);
	const profileSelected = new Set(draft.skills.profileChoices);
	const path = pathSkillKeys(draft);
	const pathAllowed = new Set(path.choices);
	const newRequired = path.required.filter((key) => !profileSelected.has(key));
	const expectedPathChoices = Math.max(0, path.total - newRequired.length);
	draft.skills.pathChoices = remaining.filter((key) => pathAllowed.has(key) && !profileSelected.has(key) && !path.required.includes(key)).slice(0, expectedPathChoices);
	const allocated = /* @__PURE__ */ new Set([
		...draft.skills.profileChoices,
		...path.required,
		...draft.skills.pathChoices
	]);
	draft.skills.freeChoices = remaining.filter((key) => !allocated.has(key));
}
var anySkill = Object.keys(SKILL_DEFINITIONS);
var researchSkills = [
	"channeling",
	"medicine",
	"science",
	"technomagic"
];
var ancestryTraining = {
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
		"technomagic"
	],
	"PRO-TAL-ANC-NAIN-114": [
		"engineering",
		"shipSystems",
		"technomagic"
	],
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
		"technomagic"
	]
};
function trainingOptions(d) {
	const t = d.talents.ancestryTalent;
	return t && eligibleInitialTalent(d, t, "ancestry") ? ancestryTraining[t.relisId] ?? [] : [];
}
function trainingSkill(d) {
	const k = d.talents.ancestrySkill;
	if (d.talents.ancestryTalent?.relisId === "PRO-TAL-ANC-HUMAIN-015" && !d.talents.institution?.trim()) return null;
	return k && trainingOptions(d).includes(k) ? k : null;
}
function qualifiedSkillKeys(draft) {
	const path = pathSkillKeys(draft);
	const extra = trainingSkill(draft);
	return distinct([
		...extra ? [extra] : [],
		...draft.skills.profileChoices,
		...path.required,
		...draft.skills.pathChoices,
		...draft.skills.freeChoices
	]);
}
function ancestryTalentCatalogs(d) {
	const id = d.body.ancestry?.relisId;
	const cats = id ? ancestry_catalogs_default[id] : void 0;
	return new Set(cats ? [...cats, "Universel"] : []);
}
function eligibleInitialTalent(d, t, source) {
	if (t.level !== 1 || t.type !== "talent") return false;
	const c = t.catalog;
	if (source === "profile") {
		const k = skillKey(c.skill);
		return c.kind === "talent-competence" && !!k && profileSkillKeys(d).includes(k) && qualifiedSkillKeys(d).includes(k);
	}
	if (source === "ancestry") {
		if (c.kind !== "talent-ascendance" || !ancestryTalentCatalogs(d).has(c.ancestry)) return false;
		switch (c.prerequisites ?? "") {
			case "":
			case "pouvoir communiquer avec l'allié": return true;
			case "Précepte de l'Humanité": return d.profile.drawbacks.some((x) => x.relisId === "CRE-HCP-001-PRECEPTE-DE-L-HUMANITE");
			case "une Voie principale et une Spécialisation Principale choisies": return !!d.path.path && !!d.path.primarySpecialization;
			default: return false;
		}
	}
	const branch = c.specializationRef?.relisId;
	return c.kind === "talent-specialization" && !!branch && (source === "primary" ? d.path.primarySpecialization?.relisId === branch : d.path.secondarySpecializations.some((x) => x.relisId === branch));
}
function reconcileCreationChoices(d) {
	const p = d.profile, s = d.skills, t = d.talents, path = d.path;
	const a = d.body.ancestry?.catalog;
	if (!a || !(freeAttributeCount(a.attributeBonuses) + Number(a.inheritedAttributeChoiceCount ?? 0))) d.body.ancestryAttributeChoices = [];
	const c = p.profile?.catalog;
	p.profileAttributeChoices = p.profileAttributeChoices.filter((k) => catalogChoiceLabels(c?.standardAttributes).map(attributeKey).includes(k));
	if (p.profilePenalty && !markedAttributes(c?.markedProfile, -1).includes(p.profilePenalty)) p.profilePenalty = "";
	if (d.attributes.pathAttribute && !catalogChoiceLabels(path.path?.catalog.keyAttributes).map(attributeKey).includes(d.attributes.pathAttribute)) d.attributes.pathAttribute = "";
	if (!path.path || path.primarySpecialization?.catalog.pathName !== path.path.name) path.primarySpecialization = null;
	const allowed = profileSkillKeys(d), v = pathSkillKeys(d);
	s.profileChoices = s.profileChoices.filter((k) => allowed.includes(k));
	Object.assign(s, reconcileSkills(s.profileChoices, v.required, s.pathChoices.filter((k) => v.choices.includes(k)), s.freeChoices));
	if (t.ancestryTalent && !eligibleInitialTalent(d, t.ancestryTalent, "ancestry")) t.ancestryTalent = null;
	if (t.ancestrySkill && !trainingOptions(d).includes(t.ancestrySkill)) t.ancestrySkill = "";
	if (t.ancestryTalent?.relisId !== "PRO-TAL-ANC-HUMAIN-015") t.institution = "";
	s.qualified = qualifiedSkillKeys(d);
	s.favorites = s.favorites.filter((k) => s.qualified.includes(k));
	if (t.profileTalent && !eligibleInitialTalent(d, t.profileTalent, "profile")) t.profileTalent = null;
	if (t.primaryTalent && !eligibleInitialTalent(d, t.primaryTalent, "primary")) t.primaryTalent = null;
	t.secondaryTalents = t.secondaryTalents.filter((x) => eligibleInitialTalent(d, x, "secondary"));
	const grants = activeGrants(d);
	for (const [id, value] of Object.entries(d.resources.grantChoices ?? {})) if (!grants.some((g) => g.id === id && g.options.includes(value))) delete d.resources.grantChoices[id];
	return d;
}
function secondarySpecializationCount(scheme) {
	return scheme === "duo" ? 2 : scheme === "trio" ? 3 : 4;
}
function requiredQualifiedSkillCount(draft, intelligence) {
	const pathTotal = Number(draft.path.path?.catalog.qualifiedSkillTotal);
	const advantageSkills = draft.profile.advantages.reduce((total, advantage) => total + Math.max(0, Math.trunc(Number(advantage.catalog.creationEffects?.qualifiedSkills) || 0)), 0);
	return Number.isFinite(pathTotal) ? Math.max(0, pathTotal + Number(trainingOptions(draft).length > 0) + 2 + 1 + Math.max(0, Math.trunc(intelligence)) + advantageSkills) : null;
}
function freeQualifiedSkillCount(draft, intelligence) {
	return Math.max(0, 1 + Math.max(0, Math.trunc(intelligence)) + draft.profile.advantages.reduce((total, advantage) => total + Math.max(0, Math.trunc(Number(advantage.catalog.creationEffects?.qualifiedSkills) || 0)), 0));
}
function advantageAttributeChanges(draft, diagnostics) {
	const result = [];
	const allChoices = [];
	for (const advantage of draft.profile.advantages) {
		const expected = Math.max(0, Math.trunc(Number(advantage.catalog.creationEffects?.freeAttributeIncreases) || 0));
		if (expected === 0) continue;
		const choices = distinct(draft.profile.advantageAttributeChoices[advantage.relisId] ?? []);
		if (choices.length !== expected) diagnostics.push({
			level: "error",
			step: "profile",
			message: `${advantage.name} exige ${expected} augmentation${expected > 1 ? "s" : ""} d’Attribut libre${expected > 1 ? "s" : ""}.`
		});
		allChoices.push(...choices);
		result.push(...choices.map((key) => [key, 1]));
	}
	if (distinct(allChoices).length !== allChoices.length) diagnostics.push({
		level: "error",
		step: "profile",
		message: "Deux Atouts d’Attribut ne peuvent pas augmenter le même Attribut à la création."
	});
	return result;
}
function selectedCreationValue(selection) {
	const values = String(selection.catalog.value ?? "").match(/[+-]\d+/gu)?.map(Number).filter(Number.isFinite) ?? [];
	if (values.length === 0) return null;
	if (values.length === 1) return values[0] ?? null;
	const selected = Number(selection.catalog.selectedValue);
	return values.includes(selected) ? selected : null;
}
function ancestryAttributeChanges(draft, diagnostics) {
	const catalog = draft.body.ancestry?.catalog ?? {};
	const fixed = [...signedAttributes(catalog.attributeBonuses), ...signedAttributes(catalog.attributePenalty)];
	const freeCount = freeAttributeCount(catalog.attributeBonuses);
	const inheritedCount = Number(catalog.inheritedAttributeChoiceCount ?? 0);
	const expected = freeCount + inheritedCount;
	const selected = distinct(draft.body.ancestryAttributeChoices);
	if (draft.body.ancestry && selected.length !== expected) diagnostics.push({
		level: "error",
		step: "body",
		message: `${draft.body.ancestry.name} exige ${expected} choix d’Attribut distinct${expected > 1 ? "s" : ""}.`
	});
	const inheritedAllowed = catalogChoiceLabels(catalog.inheritedAttributeChoices).map(attributeKey).filter((key) => Boolean(key));
	if (inheritedCount > 0 && selected.filter((key) => inheritedAllowed.includes(key)).length < inheritedCount) diagnostics.push({
		level: "error",
		step: "body",
		message: "Un choix d’Attribut hérité ne provient pas du parent déclaré."
	});
	return [...fixed, ...selected.map((key) => [key, 1])];
}
function profileAttributeChanges(draft, diagnostics) {
	const profile = draft.profile.profile;
	if (!profile) return [];
	const catalog = profile.catalog;
	const selected = distinct(draft.profile.profileAttributeChoices);
	const allowed = catalogChoiceLabels(catalog.standardAttributes).map(attributeKey).filter((key) => Boolean(key));
	const markedBonuses = markedAttributes(catalog.markedProfile, 1);
	const result = [];
	if (draft.profile.profileMode === "marked") {
		if (markedBonuses.length !== 2) diagnostics.push({
			level: "error",
			step: "profile",
			message: `Le Profil marqué ${profile.name} ne fournit pas deux bonus structurés.`
		});
		result.push(...markedBonuses.map((key) => [key, 1]));
	} else {
		if (selected.length !== 1 || selected.some((key) => !allowed.includes(key))) diagnostics.push({
			level: "error",
			step: "profile",
			message: `Le Profil ${profile.name} exige un bonus d’Attribut parmi sa liste.`
		});
		result.push(...selected.map((key) => [key, 1]));
	}
	if (draft.profile.profileMode === "marked") {
		const allowedPenalties = markedAttributes(catalog.markedProfile, -1);
		if (!draft.profile.profilePenalty || !allowedPenalties.includes(draft.profile.profilePenalty)) diagnostics.push({
			level: "error",
			step: "profile",
			message: "Le Profil marqué exige une contrepartie prévue par sa source."
		});
		else result.push([draft.profile.profilePenalty, -1]);
	}
	return result;
}
function selectedHitPoints(draft) {
	const profile = draft.body.ancestry?.catalog.hitPointProfile;
	if (!profile) return null;
	if (profile.mode === "fixed") {
		const value = Number(profile.value);
		return Number.isFinite(value) ? value : null;
	}
	const selected = (Array.isArray(profile.profiles) ? profile.profiles : []).find((entry) => String(entry.id) === (draft.body.ancestryProfileId || draft.resources.energyProfileId));
	const value = Number(selected?.value);
	return Number.isFinite(value) ? value : null;
}
function selectedEnergyProfile(draft) {
	const profiles = Array.isArray(draft.body.ancestry?.catalog.energyProfiles) ? draft.body.ancestry?.catalog.energyProfiles : [];
	if (!profiles.length) return null;
	return profiles.find((profile) => String(profile.id) === draft.resources.energyProfileId) ?? (profiles.length === 1 ? profiles[0] : null);
}
function deriveCharacterCreation(draft) {
	const diagnostics = [];
	if (draft.frame.level !== 1) diagnostics.push({
		level: "error",
		step: "frame",
		message: "10-D3 crée un personnage de niveau 1. Les niveaux ultérieurs appartiennent à la progression 10-D4."
	});
	const attributes = Object.fromEntries(Object.keys(ATTRIBUTE_LABELS).map((key) => [key, 0]));
	const changes = [
		...ancestryAttributeChanges(draft, diagnostics),
		...profileAttributeChanges(draft, diagnostics),
		...advantageAttributeChanges(draft, diagnostics)
	];
	const pathAllowed = catalogChoiceLabels(draft.path.path?.catalog.keyAttributes).map(attributeKey).filter((key) => Boolean(key));
	if (draft.path.path) {
		if (!draft.attributes.pathAttribute || !pathAllowed.includes(draft.attributes.pathAttribute)) diagnostics.push({
			level: "error",
			step: "attributes",
			message: "Choisissez un Attribut clef proposé par la Voie."
		});
		else changes.push([draft.attributes.pathAttribute, 1]);
	}
	const free = distinct(draft.attributes.freeIncreases);
	if (free.length !== 4) diagnostics.push({
		level: "error",
		step: "attributes",
		message: "Le palier de création exige quatre augmentations libres dans quatre Attributs distincts."
	});
	changes.push(...free.map((key) => [key, 1]));
	for (const [key, amount] of changes) attributes[key] += amount;
	const ancestryHp = selectedHitPoints(draft);
	if (draft.body.ancestry && ancestryHp === null) diagnostics.push({
		level: "error",
		step: "resources",
		message: "Le profil de PV d’Ascendance doit être choisi."
	});
	const pathHp = Number(draft.path.path?.catalog.hitPointsPerLevel);
	const level = Math.max(1, Math.trunc(Number(draft.frame.level) || 1));
	const hitPoints = ancestryHp !== null && Number.isFinite(pathHp) ? ancestryHp + level * (pathHp + attributes.vigor) : null;
	const energy = selectedEnergyProfile(draft);
	if (draft.body.ancestry?.catalog.energySelectionRequired === true && !energy) diagnostics.push({
		level: "error",
		step: "resources",
		message: "Choisissez le profil énergétique ou la dominance de l’Ascendance."
	});
	const energyPools = energy ? [
		["mana", Number(energy.mana ?? 0)],
		["prana", Number(energy.prana ?? 0)],
		["flux", Number(energy.flux ?? 0)]
	].map(([key, maximum]) => ({
		key: String(key),
		current: Number(maximum),
		maximum: Number(maximum),
		reserved: 0,
		debt: 0,
		unit: "points"
	})) : [];
	const profileOptions = profileSkillKeys(draft);
	const profileChoices = distinct(draft.skills.profileChoices);
	if (draft.profile.profile && (profileChoices.length !== 2 || profileChoices.some((key) => !profileOptions.includes(key)))) diagnostics.push({
		level: "error",
		step: "profile",
		message: "Le Profil exige exactement deux compétences choisies dans sa liste."
	});
	const pathSkills = pathSkillKeys(draft);
	const profileSet = new Set(profileChoices);
	const newlyGrantedRequired = pathSkills.required.filter((key) => !profileSet.has(key));
	const expectedPathChoices = Math.max(0, pathSkills.total - newlyGrantedRequired.length);
	const pathChoices = distinct(draft.skills.pathChoices);
	if (draft.path.path && (pathChoices.length !== expectedPathChoices || pathChoices.some((key) => !pathSkills.choices.includes(key) || profileSet.has(key) || pathSkills.required.includes(key)))) diagnostics.push({
		level: "error",
		step: "path",
		message: `La Voie exige ${expectedPathChoices} compétence${expectedPathChoices > 1 ? "s" : ""} supplémentaire${expectedPathChoices > 1 ? "s" : ""} parmi sa liste, en plus de ses compétences obligatoires.`
	});
	const grantedBeforeFree = /* @__PURE__ */ new Set([
		...profileChoices,
		...pathSkills.required,
		...pathChoices
	]);
	const freeExpected = freeQualifiedSkillCount(draft, attributes.intelligence);
	const freeChoices = distinct(draft.skills.freeChoices);
	if (freeChoices.length !== freeExpected || freeChoices.some((key) => grantedBeforeFree.has(key))) diagnostics.push({
		level: "error",
		step: "skills",
		message: `Choisissez exactement ${freeExpected} compétence${freeExpected > 1 ? "s" : ""} Qualifiée${freeExpected > 1 ? "s" : ""} libre${freeExpected > 1 ? "s" : ""}, sans reprendre une compétence déjà accordée.`
	});
	const bonus = trainingSkill(draft);
	if (trainingOptions(draft).length && (!bonus || grantedBeforeFree.has(bonus) || freeChoices.includes(bonus))) diagnostics.push({
		level: "error",
		step: "talents",
		message: "Choisissez la qualification supplémentaire du Talent d’Ascendance parmi les compétences non acquises et précisez l’institution si nécessaire."
	});
	const qualified = qualifiedSkillKeys(draft);
	const required = requiredQualifiedSkillCount(draft, attributes.intelligence);
	if (required !== null && qualified.length !== required) diagnostics.push({
		level: "error",
		step: "skills",
		message: `La création exige ${required} compétences Qualifiées ; ${qualified.length} sont sélectionnées.`
	});
	const secondaryExpected = secondarySpecializationCount(draft.path.secondaryScheme);
	if (draft.path.secondarySpecializations.length > secondaryExpected) diagnostics.push({
		level: "error",
		step: "path",
		message: `Le schéma choisi autorise ${secondaryExpected} Spécialisations secondaires.`
	});
	if (draft.assignments.primaryPost && draft.assignments.primaryPost.catalog.postTier !== "primary") diagnostics.push({
		level: "error",
		step: "assignments",
		message: "Le Poste principal choisi n’appartient pas aux quatre Postes principaux."
	});
	if (draft.assignments.secondaryPosts.length !== 1 || draft.assignments.secondaryPosts.some((post) => post.catalog.postTier !== "secondary")) diagnostics.push({
		level: "error",
		step: "assignments",
		message: "La création exige exactement un Poste secondaire issu du catalogue secondaire."
	});
	const secondarySpecializationIds = draft.path.secondarySpecializations.map((entry) => entry.relisId);
	if (distinct(secondarySpecializationIds).length !== secondarySpecializationIds.length || secondarySpecializationIds.includes(draft.path.primarySpecialization?.relisId ?? "")) diagnostics.push({
		level: "error",
		step: "path",
		message: "Une branche ne peut pas occuper deux emplacements de Spécialisation ni être à la fois principale et secondaire."
	});
	if (draft.path.primarySpecialization && draft.path.path) {
		const pathName = String(draft.path.path.name);
		if (draft.path.primarySpecialization.catalog.pathName !== pathName) diagnostics.push({
			level: "error",
			step: "path",
			message: "La Spécialisation Principale doit appartenir à la Voie principale."
		});
	}
	for (const [source, talent, message] of [
		[
			"ancestry",
			draft.talents.ancestryTalent,
			"Vérifiez le catalogue et les prérequis du Talent d’Ascendance."
		],
		[
			"profile",
			draft.talents.profileTalent,
			"Le Talent de Profil exige une compétence proposée par le Profil et effectivement Qualifiée."
		],
		[
			"primary",
			draft.talents.primaryTalent,
			"Le Talent principal exige sa Spécialisation Principale."
		]
	]) if (talent && !eligibleInitialTalent(draft, talent, source)) diagnostics.push({
		level: "error",
		step: "talents",
		message
	});
	const secondaryTalentSources = draft.talents.secondaryTalents.map((talent) => String(talent.catalog.specializationRef?.relisId ?? ""));
	if (draft.talents.secondaryTalents.some((talent) => !eligibleInitialTalent(draft, talent, "secondary")) || distinct(secondaryTalentSources).length !== secondaryTalentSources.length) diagnostics.push({
		level: "error",
		step: "talents",
		message: "Chaque Talent secondaire doit être de niveau 1, provenir d’une Spécialisation secondaire choisie et rester unique dans sa branche."
	});
	const unresolvedValues = [...draft.profile.advantages, ...draft.profile.drawbacks].filter((entry) => selectedCreationValue(entry) === null);
	if (unresolvedValues.length) diagnostics.push({
		level: "error",
		step: "profile",
		message: `Choisissez la valeur de ${unresolvedValues.map((entry) => entry.name).join(", ")}.`
	});
	const advantageValue = draft.profile.advantages.reduce((sum, entry) => sum + Math.max(0, selectedCreationValue(entry) ?? 0), 0);
	const drawbackValue = draft.profile.drawbacks.reduce((sum, entry) => sum + Math.min(0, selectedCreationValue(entry) ?? 0), 0);
	if (draft.profile.advantages.length > 3) diagnostics.push({
		level: "error",
		step: "profile",
		message: "La création autorise au maximum trois Atouts."
	});
	if (advantageValue + drawbackValue !== 0) diagnostics.push({
		level: "error",
		step: "profile",
		message: `La balance Atouts / Handicaps doit être nulle (actuellement ${advantageValue + drawbackValue}).`
	});
	const selectedIds = new Set([...draft.profile.advantages, ...draft.profile.drawbacks].map((entry) => entry.relisId));
	for (const selection of [...draft.profile.advantages, ...draft.profile.drawbacks]) {
		const constraints = selection.catalog.creationConstraints ?? {};
		for (const required of constraints.requires ?? []) if (!selectedIds.has(String(required.relisId ?? ""))) diagnostics.push({
			level: "error",
			step: "profile",
			message: `${selection.name} requiert ${String(required.label ?? "un prérequis manquant")}.`
		});
		for (const incompatible of constraints.incompatible ?? []) if (selectedIds.has(String(incompatible.relisId ?? ""))) diagnostics.push({
			level: incompatible.sameSubjectOnly ? "warning" : "error",
			step: "profile",
			message: incompatible.sameSubjectOnly ? `${selection.name} ne peut viser le même sujet que ${String(incompatible.label ?? "un autre choix")} ; vérifiez que les éléments concernés sont distincts.` : `${selection.name} est incompatible avec ${String(incompatible.label ?? "un autre choix")}.`
		});
		for (const choice of selection.catalog.creationChoices ?? []) {
			const key = `${selection.relisId}:${String(choice.id ?? "choice")}`;
			const selected = distinct(draft.profile.selectionChoices[key] ?? []);
			const options = new Set((choice.options ?? []).map(String));
			const minimum = Math.max(0, Math.trunc(Number(choice.minimum) || 0));
			const maximum = Math.max(minimum, Math.trunc(Number(choice.maximum) || minimum));
			if (selected.length < minimum || selected.length > maximum || selected.some((value) => !options.has(value))) diagnostics.push({
				level: "error",
				step: "profile",
				message: `${selection.name} exige ${minimum === maximum ? `${minimum}` : `${minimum} à ${maximum}`} choix valide${maximum > 1 ? "s" : ""} pour « ${String(choice.label ?? "Précision")} ».`
			});
		}
	}
	for (const automatic of draft.body.ancestry?.catalog.automaticDrawbacks ?? []) if (!selectedIds.has(String(automatic.relisId ?? ""))) diagnostics.push({
		level: "error",
		step: "profile",
		message: `${draft.body.ancestry?.name} reçoit automatiquement ${String(automatic.label ?? "un Handicap automatique")}.`
	});
	const validMedia = (path) => !path || /\.(?:avif|bmp|gif|jpe?g|png|svg|webp)$/iu.test(path);
	if (!validMedia(draft.appearance.actorImage)) diagnostics.push({
		level: "error",
		step: "appearance",
		message: "Le portrait doit être choisi avec le sélecteur Foundry et utiliser un format d’image reconnu."
	});
	if (!validMedia(draft.appearance.tokenImage)) diagnostics.push({
		level: "error",
		step: "appearance",
		message: "La texture du Token doit être choisie avec le sélecteur Foundry et utiliser un format d’image reconnu."
	});
	for (const [step, missing, message] of [
		[
			"identity",
			!draft.identity.primaryName.trim(),
			"Le nom principal est obligatoire."
		],
		[
			"body",
			!draft.body.ancestry,
			"Une Ascendance doit être choisie."
		],
		[
			"profile",
			!draft.profile.profile,
			"Un Profil doit être choisi."
		],
		[
			"profile",
			!draft.profile.origin,
			"Une Origine doit être choisie."
		],
		[
			"path",
			!draft.path.path,
			"Une Voie principale doit être choisie."
		],
		[
			"path",
			!draft.path.primarySpecialization,
			"Une Spécialisation Principale doit être choisie."
		],
		[
			"assignments",
			!draft.assignments.primaryPost,
			"Un Poste principal doit être choisi."
		]
	]) if (missing) diagnostics.push({
		level: "error",
		step,
		message
	});
	if (!draft.talents.ancestryTalent) diagnostics.push({
		level: "warning",
		step: "talents",
		message: "Talent d’Ascendance laissé en attente."
	});
	if (!draft.talents.profileTalent) diagnostics.push({
		level: "warning",
		step: "talents",
		message: "Talent de compétence du Profil laissé en attente."
	});
	if (!draft.talents.primaryTalent) diagnostics.push({
		level: "warning",
		step: "talents",
		message: "Talent de Spécialisation Principale laissé en attente."
	});
	const secondaryWithoutTalent = draft.path.secondarySpecializations.filter((specialization) => !draft.talents.secondaryTalents.some((talent) => talent.catalog.specializationRef?.relisId === specialization.relisId));
	if (secondaryWithoutTalent.length) diagnostics.push({
		level: "warning",
		step: "talents",
		message: `${secondaryWithoutTalent.length} Talent${secondaryWithoutTalent.length > 1 ? "s" : ""} secondaire${secondaryWithoutTalent.length > 1 ? "s" : ""} de niveau 1 reste${secondaryWithoutTalent.length > 1 ? "nt" : ""} en attente.`
	});
	if (startingPurchaseTotal(draft) > initialPhysicalCredits(draft)) diagnostics.push({
		level: "error",
		step: "resources",
		message: "Les achats de départ dépassent les crédits personnels disponibles."
	});
	for (const id of draft.resources.purchasedPackageIds) {
		const packageEntry = startingEquipmentPackage(id);
		if (!packageEntry?.levelOneAvailable) diagnostics.push({
			level: "error",
			step: "resources",
			message: `Le paquet ${packageEntry?.label ?? "non reconnu"} n’est pas compatible avec la limite d’équipement niveau 1.`
		});
	}
	return {
		attributes,
		hitPoints,
		hitPointSources: [
			ancestryHp === null ? "Ascendance non résolue" : `Ascendance ${ancestryHp}`,
			Number.isFinite(pathHp) ? `Voie ${pathHp}/niveau` : "Voie non résolue",
			`Vigueur ${attributes.vigor}/niveau`
		],
		energyPools,
		qualifiedSkillCount: qualified.length,
		requiredQualifiedSkills: required,
		diagnostics
	};
}
function creationStepState(draft, step) {
	const diagnostics = deriveCharacterCreation(draft).diagnostics.filter((entry) => entry.step === step);
	if (diagnostics.some((entry) => entry.level === "error")) return "blocked";
	if (diagnostics.some((entry) => entry.level === "warning")) return "warning";
	const index = CHARACTER_CREATION_STEPS.findIndex((entry) => entry.id === step);
	const current = CHARACTER_CREATION_STEPS.findIndex((entry) => entry.id === draft.currentStep);
	if (index < current) return "complete";
	if (index === current) return "in-progress";
	return "not-started";
}
function characterActorSource(draft) {
	const derived = deriveCharacterCreation(draft);
	const pendingMessages = derived.diagnostics.filter((entry) => entry.level === "warning").map((entry, index) => ({
		id: `creation-${index + 1}`,
		sort: index,
		status: "active",
		value: entry.message,
		visibility: "owner"
	}));
	const attributes = Object.fromEntries(Object.entries(derived.attributes).map(([key, base]) => [key, {
		base,
		partial: false,
		modifiers: []
	}]));
	const qualifiedKeys = qualifiedSkillKeys(draft);
	const qualified = new Set(qualifiedKeys);
	const favorites = new Set(draft.skills.favorites);
	const skills = Object.fromEntries(Object.entries(SKILL_DEFINITIONS).map(([key, [, defaultAttribute]]) => [key, {
		rank: qualified.has(key) ? "trained" : "untrained",
		defaultAttribute,
		favorite: favorites.has(key),
		modifiers: []
	}]));
	const reference = selectionReference;
	return {
		name: draft.identity.primaryName.trim(),
		type: "character",
		img: draft.appearance.actorImage || "icons/svg/mystery-man.svg",
		ownership: draft.frame.ownerId ? {
			default: 0,
			[draft.frame.ownerId]: 3
		} : { default: 0 },
		prototypeToken: draft.appearance.tokenImage ? { texture: { src: draft.appearance.tokenImage } } : void 0,
		flags: { relis: { characterCreation: {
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
				secondaryScheme: draft.path.secondaryScheme
			}
		} } },
		system: {
			identity: {
				primaryName: draft.identity.primaryName,
				publicName: draft.identity.publicName,
				pronouns: draft.identity.pronouns,
				gender: draft.identity.gender,
				callsign: draft.identity.callsign,
				biography: draft.appearance.description,
				memory: draft.identity.memorableMemory
			},
			age: {
				earthBirthDate: draft.identity.earthBirthDate,
				chronological: {
					value: draft.identity.chronologicalAge,
					unit: "years",
					precision: "exact"
				},
				biological: {
					value: draft.identity.biologicalAge,
					unit: "years",
					precision: "exact"
				},
				apparent: {
					value: draft.identity.apparentAge,
					unit: "years",
					precision: "exact"
				}
			},
			level: draft.frame.level,
			attributes,
			skills,
			bodies: [{
				id: "primary",
				name: "Corps principal",
				nature: draft.body.nature,
				size: draft.body.size
			}],
			activeBodyId: "primary",
			build: {
				ancestryRef: reference(draft.body.ancestry),
				profileRef: reference(draft.profile.profile),
				originRef: reference(draft.profile.origin),
				pathRef: reference(draft.path.path),
				primarySpecializationRef: reference(draft.path.primarySpecialization),
				secondarySpecializations: draft.path.secondarySpecializations.map((selection) => ({
					ref: reference(selection),
					rank: "1",
					sourceRef: reference(draft.path.path)
				})),
				advantageRefs: draft.profile.advantages.map(reference),
				drawbackRefs: draft.profile.drawbacks.map(reference)
			},
			post: {
				primaryRef: reference(draft.assignments.primaryPost),
				secondaryRefs: draft.assignments.secondaryPosts.map(reference)
			},
			health: { hitPoints: {
				key: "hitPoints",
				current: Math.max(0, derived.hitPoints ?? 0),
				maximum: Math.max(0, derived.hitPoints ?? 0),
				reserved: 0,
				debt: 0,
				unit: "pv"
			} },
			energyPools: derived.energyPools,
			progression: {
				pendingChoices: pendingMessages,
				automaticGrants: [{
					id: "creation-attributes",
					sort: 0,
					status: "active",
					value: "Attributs de création calculés depuis l’Ascendance, le Profil, la Voie et le palier libre.",
					visibility: "owner"
				}, {
					id: "creation-resources",
					sort: 1,
					status: "active",
					value: "PV et réserves naturelles calculés depuis les catalogues canoniques.",
					visibility: "owner"
				}],
				historyRefs: [],
				mythicStars: 0
			}
		}
	};
}
function draftSelections(draft) {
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
		...draft.resources.purchasedEquipment
	].filter((entry) => Boolean(entry));
}
function initialPhysicalCredits(draft) {
	const ids = new Set([...draft.profile.advantages, ...draft.profile.drawbacks].map((entry) => entry.relisId));
	if (ids.has("CRE-HCP-004-SANS-LE-SOU")) return 0;
	if (ids.has("CRE-AVT-016-TRES-RICHE")) return 15e4;
	if (ids.has("CRE-AVT-015-RICHE")) return 5e4;
	if (ids.has("CRE-HCP-003-TRES-PAUVRE")) return 1250;
	if (ids.has("CRE-HCP-002-PAUVRE")) return 2500;
	return 5e3;
}
function purchaseQuantity(selection) {
	return Math.max(1, Math.trunc(Number(selection.catalog.creationPurchaseQuantity) || 1));
}
function purchaseUnitPrice(selection) {
	const row = materialById.get(selection.relisId);
	if (row && row.price !== null && permittedPurchase(selection.relisId)) return row.price;
	return Math.max(0, Number(selection.catalog.creationPurchaseUnitPrice ?? selection.referencePrice?.amount ?? 0) || 0);
}
function startingPurchaseTotal(draft) {
	return draft.resources.purchasedEquipment.reduce((total, selection) => total + purchaseQuantity(selection) * purchaseUnitPrice(selection), 0) + draft.resources.purchasedPackageIds.reduce((total, id) => total + (startingEquipmentPackage(id)?.cost ?? 0), 0);
}
function remainingPhysicalCredits(draft) {
	return Math.max(0, initialPhysicalCredits(draft) - startingPurchaseTotal(draft));
}
function startingPackageRows(draft) {
	const selected = new Set(draft.resources.purchasedPackageIds);
	const remaining = remainingPhysicalCredits(draft);
	return STARTING_EQUIPMENT_PACKAGES.map((entry) => ({
		...entry,
		selected: selected.has(entry.id),
		after: remaining + (selected.has(entry.id) ? entry.cost : -entry.cost),
		affordable: selected.has(entry.id) || entry.cost <= remaining
	}));
}
// src/services/creation-approval.ts
var requested = "improvisedRequest", granted = "improvisedGrants";
var users = () => Array.from(game.users ?? []);
function needsImprovised(d) {
	return d.resources.grantChoices?.choix === "194";
}
function matches(r, d) {
	return r?.tool === "MAT-D3-194" && r.player === game.user?.id && r.draft === d.id && r.owner === d.frame.ownerId && r.id === d.resources.toolRequest && !!r.id;
}
function toolAuthorized(d) {
	if (!needsImprovised(d)) return true;
	return [...users(), game.user].some((u) => u?.isGM && u.getFlag?.("relis", granted)?.some((r) => matches(r, d)));
}
function pendingTools() {
	if (!game.user?.isGM) return [];
	return users().flatMap((u) => {
		const r = u.getFlag?.(SYSTEM_ID, requested);
		if (!r?.id || r.player !== u.id || r.tool !== "MAT-D3-194" || users().some((g) => g.isGM && g.getFlag?.("relis", granted)?.some((v) => v.id === r.id && v.player === r.player))) return [];
		return [{
			id: r.id,
			player: u.id,
			name: u.name,
			draft: r.draft
		}];
	});
}
async function authorize(r) {
	if (!game.user?.isGM) throw Error("Seul le MJ peut valider cet outil.");
	const prior = game.user.getFlag("relis", granted) ?? [];
	await game.user.setFlag(SYSTEM_ID, granted, [...prior.filter((v) => v.player !== r.player || v.draft !== r.draft), {
		id: r.id,
		player: r.player,
		draft: r.draft,
		owner: r.owner,
		tool: "MAT-D3-194"
	}]);
}
async function approveTool(player, id) {
	const r = users().find((u) => u.id === player)?.getFlag?.(SYSTEM_ID, requested);
	if (!r || !pendingTools().some((v) => v.player === player && v.id === id)) throw Error("Demande périmée.");
	await authorize(r);
}
async function requestTool(d) {
	if (!needsImprovised(d)) throw Error("Choisissez le levier de bris dans le socle commun.");
	const r = {
		id: crypto.randomUUID(),
		player: game.user.id,
		draft: d.id,
		owner: d.frame.ownerId,
		tool: "MAT-D3-194"
	};
	d.resources.toolRequest = r.id;
	if (game.user.isGM) await authorize(r);
	else await game.user.setFlag(SYSTEM_ID, requested, r);
}
async function withdrawTool(d) {
	if (!d.resources.toolRequest) return;
	if (game.user?.getFlag?.("relis", requested)?.id === d.resources.toolRequest) await game.user.unsetFlag(SYSTEM_ID, requested);
	delete d.resources.toolRequest;
}
// src/rules/creation-plan.ts
function purchaseBundle(id, n) {
	const row = materialById.get(id);
	if (!row || !permittedPurchase(id)) throw Error("Objet non commercialisable à la création.");
	return bundle(row.key + "*" + n, "achat-" + row.key, "article");
}
function equipmentPlan(d, body = { id: "primary" }) {
	const grants = activeGrants(d), errors = [], warnings = [], rights = [];
	const free = [], paid = [];
	if (d.resources.initialEquipment.length) errors.push("Réviser les anciennes dotations libres avant de créer.");
	for (const g of grants) {
		if (!g.chosen) {
			errors.push("Choisir la dotation · " + g.label);
			continue;
		}
		free.push(...g.chosen.lines);
		for (const label of g.chosen.rights) rights.push({
			source: g.id,
			label
		});
	}
	for (const [v, role] of [
		[d.profile.profile, "profil"],
		[d.path.path, "voie"],
		[d.path.primarySpecialization, "principale"],
		...d.path.secondarySpecializations.map((x) => [x, "secondaire"])
	]) if (v && !grants.some((x) => x.id === v.relisId + "::" + role)) errors.push("Source sans correspondance · " + v.name);
	const bought = /* @__PURE__ */ new Set();
	let price = 0;
	for (const item of d.resources.purchasedEquipment) {
		if (bought.has(item.relisId) || !permittedPurchase(item.relisId) || !Number.isSafeInteger(item.catalog.creationPurchaseQuantity ?? 1) || (item.catalog.creationPurchaseQuantity ?? 1) < 1 || (item.catalog.creationPurchaseQuantity ?? 1) > 999) {
			errors.push("Achat à retirer ou à corriger · " + item.name);
			continue;
		}
		bought.add(item.relisId);
		const purchase = purchaseBundle(item.relisId, item.catalog.creationPurchaseQuantity ?? 1);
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
	const all = [...free, ...paid], seen = /* @__PURE__ */ new Map();
	for (const line of all) {
		const before = seen.get(line.key), item = stock[line.key];
		if (before && before.origin !== line.origin && !line.link && ![
			"consumable",
			"ammunition",
			"resource"
		].includes(item.type)) {
			const source = grants.find((g) => g.id === line.origin);
			const alternative = source?.opts.find((x) => !x.lines.some((y) => y.key === line.key));
			const msg = item.name + " · " + (source?.label || "achat personnel") + " déjà présent. " + (alternative ? "Autre choix de la même source disponible · " + alternative.summary : "Occurrences distinctes conservées.");
			if (line.key === "229") errors.push(msg);
			else warnings.push(msg);
		}
		seen.set(line.key, line);
	}
	function project(lines) {
		return carriedMass(lines.map((x) => {
			const row = stock[x.key];
			return {
				id: x.occurrence,
				name: row.name,
				type: row.type,
				system: { physical: {
					massEach: row.g === null ? null : row.g / 1e3,
					quantity: x.quantity,
					unit: "count"
				} }
			};
		}), body);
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
		overloaded: project(all).status === "Surchargé"
	};
}
// src/rules/optional-purchases.ts
function atCreation(entry) {
	const ref = materialById.get(entry.relisId);
	return !!ref && permittedPurchase(entry.relisId) && entry.type === ref.type && entry.packId === ref.packId && entry.catalog.selectable !== false && entry.catalog.saleAtCreation === true && (entry.level === 0 || entry.level === 1) && entry.referencePrice?.amount === ref.price;
}
function compatibleAccessories(host, offers) {
	const result = [], targets = [host];
	const add = (id, group) => {
		if (id !== host.id && !result.some((r) => r.id === id)) result.push({
			id,
			group
		});
	};
	for (const part of offers) {
		if (part.id === host.id || !equipmentStates(part).includes("installed")) continue;
		const profile = part.system.physical?.equipmentProfile;
		if (profile?.installable && !part.system.energyProfile?.kind && !part.system.magazineProfile && ![
			profile.hostTypes,
			profile.compatibleInterfaces,
			profile.compatibleSizes,
			profile.compatibleFamilies
		].some((x) => x?.length) && !Object.keys(profile.requiredSlots ?? {}).length) continue;
		if (equipmentPlan$1([host, part], {
			id: "primary",
			carrying: { hands: 2 }
		}, {
			state: "installed",
			hostId: host.id,
			itemId: part.id
		}).errors.length) continue;
		if (part.type === "container" && part.system.containerKind === "magazine") {
			add(part.id, "Chargeurs et cassettes");
			targets.push(part);
		} else if (["battery", "pranaCrystal"].includes(part.system.energyProfile?.kind)) add(part.id, "Alimentations");
		else add(part.id, "Modules et accessoires");
	}
	for (const part of offers) {
		if (part.type !== "ammunition" || part.id === host.id) continue;
		if (targets.some((t) => !ammunitionCompatibility(part, t).length)) add(part.id, "Munitions et projectiles");
	}
	const dart = stock["DARD-9"].relisId;
	if (host.id === dart || result.some((r) => r.id === dart)) for (const key of medicalAgents) {
		const id = stock[key].relisId;
		if (offers.some((p) => p.id === id)) add(id, "Agents pour les dards médicaux");
	}
	return result;
}
function quoteOrder(main, n, extras, compatible, catalog, previous, budget) {
	const rows = [];
	let price = 0, grams = 0;
	function add(s, q) {
		if (!atCreation(s) || catalog.get(s.relisId)?.uuid !== s.uuid) throw Error("Article indisponible à la création.");
		if (!purchaseAllowed(q, 0, 0, previous.get(s.relisId) ?? 0)) throw Error("Quantité invalide · " + s.name + " (limite cumulée de 999 unités).");
		const part = purchaseBundle(s.relisId, q);
		price += part.price;
		grams += part.grams;
		rows.push({
			selection: s,
			quantity: q
		});
	}
	add(main, n);
	for (const [id, q] of extras) {
		if (q === 0) continue;
		const entry = catalog.get(id);
		if (id === main.relisId || !entry || !compatible.some((x) => x.id === id)) throw Error("Accessoire incompatible ou indisponible.");
		add(entry, q);
	}
	const balance = budget - price;
	if (!Number.isFinite(balance)) throw Error("Budget indisponible.");
	const required = materialById.get(main.relisId);
	const warnings = [];
	const includes = (group) => compatible.some((c) => c.group === group && (extras.get(c.id) ?? 0) > 0);
	if (required.feed?.[0] && !includes("Chargeurs et cassettes")) warnings.push("chargeur ou cassette");
	if ((required.feed || compatible.some((c) => c.group === "Munitions et projectiles")) && !includes("Munitions et projectiles")) warnings.push("munitions");
	if ((required.battery || compatible.some((c) => c.group === "Alimentations")) && !includes("Alimentations")) warnings.push("alimentation");
	if (compatible.some((c) => c.group === "Agents pour les dards médicaux") && !includes("Agents pour les dards médicaux")) warnings.push("agent médical");
	return {
		rows,
		price,
		grams,
		balance,
		warnings
	};
}
function mergeOrder(current, rows, budget) {
	const next = current.slice();
	let total = 0;
	for (const { selection, quantity } of rows) {
		const id = selection.relisId;
		if (!atCreation(selection)) throw Error("Article devenu indisponible.");
		const i = next.findIndex((x) => x.relisId === id);
		const count = quantity + (i < 0 ? 0 : next[i].catalog.creationPurchaseQuantity ?? 1);
		if (!purchaseAllowed(quantity, 0, 0, count - quantity)) throw Error("Quantité cumulée invalide.");
		total += purchaseBundle(id, quantity).price;
		const item = {
			...selection,
			catalog: {
				...selection.catalog,
				creationPurchaseQuantity: count,
				creationPurchaseUnitPrice: materialById.get(id).price
			}
		};
		if (i < 0) next.push(item);
		else next[i] = item;
	}
	if (!Number.isFinite(budget) || total > budget) throw Error("Solde insuffisant.");
	return next;
}
function repriceCart(items) {
	const changed = [];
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
// src/ui/compatible-purchases.ts
function renderCompatible(panel, parts, catalog, counts, owned, refresh, read) {
	panel.replaceChildren();
	panel.open = false;
	panel.hidden = !parts.length;
	if (!parts.length) return;
	const title = document.createElement("summary");
	title.textContent = "Accessoires et consommables compatibles";
	const hint = document.createElement("p");
	hint.textContent = "Facultatifs, achetés séparément et livrés non installés. Pour le projecteur, la cassette reçoit les dards et chaque dard reçoit un agent.";
	if (!parts.some((p) => p.group.startsWith("Agents"))) hint.textContent = "Facultatifs, achetés séparément et livrés non installés.";
	panel.append(title, hint);
	for (const group of new Set(parts.map((p) => p.group))) {
		const heading = document.createElement("h4");
		heading.textContent = group;
		panel.append(heading);
		for (const { id } of parts.filter((p) => p.group === group)) {
			const item = catalog.get(id), ref = materialById.get(id);
			const row = document.createElement("div");
			row.className = "relis-extra-row";
			const img = document.createElement("img");
			img.loading = "lazy";
			img.src = item.img;
			img.alt = "";
			img.className = "relis-choice-img";
			const label = document.createElement("span");
			label.textContent = item.name + " · " + ref.price + " cr · " + (ref.g === null ? "Masse à préciser" : ref.g + " g") + " · " + (ref.packSize > 1 ? "Lot de " + ref.packSize : "Unité") + (owned.has(id) ? " · Déjà acquis × " + owned.get(id) : "");
			const quantity = document.createElement("input");
			quantity.type = "number";
			quantity.min = "0";
			quantity.max = "999";
			quantity.step = "1";
			quantity.value = "0";
			quantity.setAttribute("aria-label", "Quantité supplémentaire · " + item.name);
			const update = () => {
				counts.set(id, quantity.valueAsNumber);
				refresh();
			};
			quantity.addEventListener("input", update);
			const button = (text, click) => {
				const b = document.createElement("button");
				b.type = "button";
				b.textContent = text;
				b.addEventListener("click", click);
				return b;
			};
			row.append(img, label, quantity, button("Lire", () => read(item)));
			if (ref.packSize > 1) row.append(button("+ 1 lot", () => {
				quantity.value = String((quantity.valueAsNumber || 0) + ref.packSize);
				update();
			}));
			panel.append(row);
		}
	}
	panel.scrollTop = 0;
}
// src/services/character-build.ts
var MATERIAL_PACK_IDS = [
	"relis.material-weapons",
	"relis.material-armor",
	"relis.material-equipment",
	"relis.material-consumables",
	"relis.material-ammunition",
	"relis.material-resources",
	"relis.material-containers"
];
var MATERIAL_ITEM_TYPES = /* @__PURE__ */ new Set([
	"weapon",
	"armor",
	"equipment",
	"consumable",
	"ammunition",
	"resource",
	"container"
]);
var BUILD_ITEM_TYPES = /* @__PURE__ */ new Set([
	"ancestry",
	"profile",
	"origin",
	"advantage",
	"drawback",
	"path",
	"specialization",
	"post"
]);
var BUILD_SLOT_DEFINITIONS = {
	ancestry: {
		label: "Ascendance",
		packId: "relis.creation-ancestries",
		itemType: "ancestry",
		path: "system.build.ancestryRef",
		multiple: false
	},
	profile: {
		label: "Profil",
		packId: "relis.creation-profiles",
		itemType: "profile",
		path: "system.build.profileRef",
		multiple: false
	},
	origin: {
		label: "Origine",
		packId: "relis.creation-origins",
		itemType: "origin",
		path: "system.build.originRef",
		multiple: false
	},
	advantages: {
		label: "Atouts",
		packId: "relis.creation-advantages",
		itemType: "advantage",
		path: "system.build.advantageRefs",
		multiple: true
	},
	drawbacks: {
		label: "Handicaps",
		packId: "relis.creation-drawbacks",
		itemType: "drawback",
		path: "system.build.drawbackRefs",
		multiple: true
	},
	path: {
		label: "Voie principale",
		packId: "relis.progression-paths",
		itemType: "path",
		path: "system.build.pathRef",
		multiple: false
	},
	primarySpecialization: {
		label: "Spécialisation Principale",
		packId: "relis.progression-specializations",
		itemType: "specialization",
		path: "system.build.primarySpecializationRef",
		multiple: false
	},
	secondarySpecializations: {
		label: "Spécialisations secondaires",
		packId: "relis.progression-specializations",
		itemType: "specialization",
		path: "system.build.secondarySpecializations",
		multiple: true
	},
	primaryPost: {
		label: "Poste principal",
		packId: "relis.creation-posts",
		itemType: "post",
		path: "system.post.primaryRef",
		multiple: false
	},
	secondaryPosts: {
		label: "Postes secondaires",
		packId: "relis.creation-posts",
		itemType: "post",
		path: "system.post.secondaryRefs",
		multiple: true
	}
};
function referenceFromSelection(selection, embedded) {
	return {
		relisId: selection.relisId,
		uuid: embedded.uuid,
		documentName: "Item",
		type: selection.type,
		state: "resolved",
		labelSnapshot: selection.name,
		missingPolicy: "diagnose"
	};
}
function sourceRelisId(item) {
	return String(item.system?.meta?.sourceRef?.relisId || item.flags?.relis?.canonicalId || item.system?.meta?.relisId || "");
}
function referenceMatches(item, reference) {
	return Boolean(reference?.uuid ? reference.uuid === item.uuid : reference?.relisId && reference.relisId === sourceRelisId(item));
}
function getPath(source, path) {
	return path.split(".").reduce((value, key) => value?.[key], source);
}
function buildSlotRows(actor) {
	const items = Array.from(actor.items ?? []);
	return Object.entries(BUILD_SLOT_DEFINITIONS).map(([key, definition]) => {
		const candidates = items.filter((item) => item.type === definition.itemType);
		const raw = getPath(actor, definition.path);
		const references = definition.multiple ? Array.from(raw ?? []).map((entry) => entry?.ref ?? entry) : raw ? [raw] : [];
		const rows = candidates.map((item) => {
			const selected = references.some((reference) => referenceMatches(item, reference));
			return {
				id: item.id,
				name: item.name,
				img: illustration(item),
				relisId: sourceRelisId(item),
				selected,
				legacy: !selected,
				cssClass: selected ? "relis-build-item" : "relis-build-item relis-build-item--legacy",
				slotKey: key
			};
		});
		let diagnostic = "";
		if (!definition.multiple && candidates.length > 1) diagnostic = `${candidates.length} Items ${definition.label} sont embarqués. Aucun n’est supprimé automatiquement.`;
		else if (!definition.multiple && candidates.length === 1 && !rows[0]?.selected) diagnostic = "Item historique non rattaché à la référence active.";
		else if (definition.multiple && rows.some((row) => row.legacy)) {
			const legacyCount = rows.filter((row) => row.legacy).length;
			diagnostic = `${legacyCount} Item${legacyCount > 1 ? "s" : ""} ${definition.label} historique${legacyCount > 1 ? "s" : ""} non rattaché${legacyCount > 1 ? "s" : ""}. Aucun n’est supprimé automatiquement.`;
		} else if (references.some((reference) => !candidates.some((item) => referenceMatches(item, reference)))) diagnostic = "Une référence active ne correspond plus à aucun Item embarqué.";
		return {
			key,
			label: definition.label,
			packId: definition.packId,
			multiple: definition.multiple,
			items: rows,
			empty: rows.length === 0,
			diagnostic
		};
	});
}
async function loadCatalogSelections(packId, predicate, profiles) {
	const pack = game.packs?.get(packId);
	if (!pack) throw new Error("Le compendium demandé est introuvable.");
	if (pack.visible === false) throw Error("Catalogue non accessible.");
	const index = await pack.getIndex({ fields: [
		"flags.relis.canonicalId",
		"system.meta.relisId",
		"system.catalog",
		...!packId.startsWith("relis.material-") ? ["system.description"] : [],
		"system.level",
		"system.requirementRefs",
		"system.referencePrice",
		...!profiles ? ["system.physical.massEach"] : [],
		...profiles ? [
			"system.physical",
			"system.weaponProfile",
			"system.ammunitionProfile",
			"system.energyProfile",
			"system.containerKind",
			"system.magazineProfile",
			"system.supplyProfile",
			"system.protectionProfile"
		] : []
	] });
	const documents = Array.from(index.values());
	if (profiles) for (const doc of documents) {
		const id = sourceRelisId(doc);
		profiles.set(id, {
			id,
			name: doc.name,
			type: doc.type,
			system: doc.system
		});
	}
	return documents.map((document) => ({
		packId,
		uuid: document.uuid || "Compendium." + packId + ".Item." + document._id,
		relisId: sourceRelisId(document),
		name: document.name,
		type: document.type,
		img: illustration(document),
		catalog: JSON.parse(JSON.stringify(document.system?.catalog ?? {})),
		level: document.system?.level === null || document.system?.level === void 0 ? null : Number.isFinite(Number(document.system.level)) ? Number(document.system.level) : null,
		requirementRefs: JSON.parse(JSON.stringify(document.system?.requirementRefs ?? [])),
		description: String(document.system?.description ?? ""),
		referencePrice: JSON.parse(JSON.stringify(document.system?.referencePrice ?? {}))
	})).filter((selection) => selection.catalog.selectable !== false && (!predicate || predicate(selection))).sort((left, right) => left.name.localeCompare(right.name, "fr"));
}
async function loadCatalogSelectionsFromPacks(packIds, predicate, profiles) {
	return (await Promise.all(packIds.map((packId) => loadCatalogSelections(packId, predicate, profiles)))).flat().sort((left, right) => left.name.localeCompare(right.name, "fr"));
}
async function renderCatalogDocumentSheet(document) {
	const sheet = document?.sheet;
	if (!sheet) return;
	await sheet.render(true);
	if (typeof sheet.bringToFront === "function") sheet.bringToFront();
	else if (typeof sheet.bringToTop === "function") sheet.bringToTop();
}
async function openCatalogSelectionDocument(selection) {
	if (selection.type === "ancestry") {
		const pack = game.packs?.get("relis.creation-ancestry-journals");
		if (pack) {
			const journal = Array.from((await pack.getIndex({ fields: ["flags.relis.ancestryRelisId"] })).values()).find((entry) => entry.flags?.relis?.ancestryRelisId === selection.relisId);
			if (journal) {
				await renderCatalogDocumentSheet(await pack.getDocument(journal._id));
				return;
			}
		}
	}
	const document = await fromUuid(selection.uuid);
	if (!document) throw new Error(`Source de catalogue introuvable : ${selection.name}.`);
	await renderCatalogDocumentSheet(document);
}
function plainText$1(value) {
	const container = document.createElement("div");
	container.innerHTML = String(value ?? "");
	return (container.textContent ?? "").trim();
}
function catalogMetadata(selection) {
	const value = String(selection.catalog.value ?? "").trim();
	const level = selection.level === null || selection.level === void 0 ? "" : `Niveau ${selection.level}`;
	const row = materialById.get(selection.relisId);
	const price = selection.referencePrice?.amount;
	return [
		value ? `Valeur ${value}` : "",
		selection.catalog.pathName,
		selection.catalog.branchName,
		row ? (selection.catalog.facets?.["Sous-famille"] ?? []).map((v) => facetLabel("Sous-famille", v)).join(", ") : selection.catalog.family,
		selection.catalog.postTier === "primary" ? "Poste principal" : selection.catalog.postTier === "secondary" ? "Poste secondaire" : "",
		level,
		row ? row.g === null ? "Masse à préciser" : row.g + " g" : "",
		row?.packSize && row.packSize > 1 ? "Lot de " + row.packSize : "",
		typeof price === "number" && Number.isFinite(price) && price >= 0 ? `${price.toLocaleString("fr-FR")} crédits` : ""
	].filter(Boolean).join(" · ");
}
async function openCatalogPicker(options) {
	const packIds = options.packIds ?? (options.packId ? [options.packId] : []);
	if (!packIds.length) throw new Error("Aucun catalogue n’a été fourni.");
	const profiles = /* @__PURE__ */ new Map();
	const entries = await loadCatalogSelectionsFromPacks(packIds, options.predicate, options.budget === void 0 ? void 0 : profiles);
	const catalog = new Map(entries.map((e) => [e.relisId, e]));
	const offers = entries.map((e) => profiles.get(e.relisId));
	const extras = /* @__PURE__ */ new Map();
	const cache = /* @__PURE__ */ new Map();
	let active;
	let parts = [];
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
	const models = [];
	for (const [index, entry] of entries.entries()) {
		const row = document.createElement("article");
		row.className = "relis-catalog-browser__entry";
		if (MATERIAL_ITEM_TYPES.has(entry.type) && entry.catalog.facets && initialLevel(entry.level)) entry.catalog.facets.Niveau = [String(entry.level)];
		row.dataset.search = normalizeCatalogSearch(`${entry.name} ${catalogMetadata(entry)} ${plainText$1(entry.description ?? "")} ${searchTerms(entry.catalog.facets ?? {})}`);
		const input = document.createElement("input");
		input.type = "radio";
		input.name = "selection";
		input.value = String(index);
		input.disabled = selectedIds.has(entry.relisId);
		const material = materialById.get(entry.relisId);
		models.push({
			name: entry.name,
			search: row.dataset.search,
			disabled: input.disabled,
			facets: material ? entry.catalog.facets ?? {} : {},
			level: entry.level ?? null,
			price: material?.price ?? null,
			mass: material?.g ?? null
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
		small.textContent = [catalogMetadata(entry), selectedIds.has(entry.relisId) ? "Déjà sélectionné" : ""].filter(Boolean).join(" · ");
		text.append(strong, small);
		const actions = document.createElement("span");
		actions.className = "relis-catalog-browser__actions";
		const selectButton = document.createElement("button");
		selectButton.type = "button";
		selectButton.disabled = input.disabled;
		selectButton.dataset.catalogSelectIndex = String(index);
		selectButton.innerHTML = "<i class=\"fa-solid fa-check\" aria-hidden=\"true\"></i> Sélectionner";
		const readButton = document.createElement("button");
		readButton.type = "button";
		readButton.dataset.catalogReadIndex = String(index);
		readButton.innerHTML = "<i class=\"fa-solid fa-book-open\" aria-hidden=\"true\"></i> Lire";
		actions.append(selectButton, readButton);
		row.append(input, image, text, actions);
		list.append(row);
	}
	const shopping = options.budget !== void 0;
	const facets = {};
	for (const { facets: f } of models) for (const [key, values] of Object.entries(f)) for (const val of values) (facets[key] ??= /* @__PURE__ */ new Set()).add(val);
	const toolbar = document.createElement("div");
	toolbar.className = "relis-browser-tools";
	const reset = document.createElement("button");
	reset.type = "button";
	reset.textContent = "Réinitialiser";
	const order = document.createElement("select");
	order.setAttribute("aria-label", "Trier par");
	for (const [key, label] of Object.entries(orders(models))) order.add(new Option(label, key));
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
	for (const [name, vals] of Object.entries(facets).sort(([a], [b]) => (levels.includes(a) ? levels.indexOf(a) : 3) - (levels.includes(b) ? levels.indexOf(b) : 3))) {
		const details = document.createElement("details"), head = document.createElement("summary");
		head.textContent = name;
		details.append(head);
		details.open = name === "Catégorie";
		details.dataset.group = name;
		for (const val of Array.from(vals).sort((a, b) => facetLabel(name, a).localeCompare(facetLabel(name, b), "fr"))) {
			const label = document.createElement("label"), box = document.createElement("input");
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
	const attachBrowserListeners = (_event, dialog) => {
		const element = dialog.element;
		const renderedBrowser = element.querySelector(".relis-catalog-browser");
		const renderedSearch = renderedBrowser?.querySelector("input[type=\"search\"]");
		const renderedStatus = renderedBrowser?.querySelector(".relis-catalog-browser__status");
		const renderedList = renderedBrowser?.querySelector(".relis-catalog-browser__list");
		if (!renderedBrowser || !renderedSearch || !renderedStatus || !renderedList) return;
		if (renderedBrowser.dataset.bound) return;
		renderedBrowser.dataset.bound = "true";
		const box = renderedBrowser.querySelector("aside");
		const quantity = renderedBrowser.querySelector("[name=\"quantity\"]");
		const sorter = renderedBrowser.querySelector("select");
		const preview = renderedBrowser.querySelector(".relis-browser-preview");
		const rows = Array.from(renderedList.querySelectorAll("article"));
		const confirmButton = element.querySelector(".form-footer button[data-action=\"ok\"],button[data-action=\"ok\"],.form-footer button[type=\"submit\"]");
		const clearSelection = renderedBrowser.querySelector("[data-clear-selection]");
		const panel = renderedBrowser.querySelector(".relis-compatible");
		function refresh() {
			const radio = renderedList?.querySelector("input[name=\"selection\"]:checked:not(:disabled)");
			const selected = selectedIndex(models, radio?.value);
			paintSelection(rows, selected);
			const e = selected === null ? null : entries[selected];
			clearSelection.disabled = !e;
			if (panel && active !== e?.relisId) {
				active = e?.relisId;
				extras.clear();
				if (active && !cache.has(active)) cache.set(active, compatibleAccessories(profiles.get(active), offers));
				parts = active ? cache.get(active) : [];
				renderCompatible(panel, parts, catalog, extras, options.owned ?? /* @__PURE__ */ new Map(), refresh, (entry) => {
					openCatalogSelectionDocument(entry).catch(() => ui.notifications.error("Fiche indisponible."));
				});
			}
			let valid = !!e;
			preview.textContent = "";
			if (e) {
				const prefix = radio?.closest("article")?.hidden ? "Sélection hors filtre · " : "";
				if (shopping) {
					const n = Number(quantity?.value);
					try {
						if (!Number.isSafeInteger(n) || n < 1 || n > 999) throw Error();
						const quote = quoteOrder(e, n, extras, parts, catalog, options.quantities ?? /* @__PURE__ */ new Map(), options.budget);
						valid = quote.balance >= 0;
						preview.textContent = prefix + n + " × " + e.name + (quote.rows.length > 1 ? " · " + (quote.rows.length - 1) + " complément(s)" : "") + " · +" + quote.grams + " g · " + quote.price + " cr · solde " + quote.balance + " cr" + (options.loadPreview ? " · " + options.loadPreview(quote.grams) : "") + (options.owned?.has(e.relisId) ? " · Déjà acquis × " + options.owned.get(e.relisId) : "") + (!valid ? " · Solde insuffisant." : "") + (quote.warnings.length ? " · Vérifiez vos réserves. Non inclus dans cet achat : " + quote.warnings.join(", ") : "");
					} catch (error) {
						preview.textContent = error instanceof Error ? error.message : "Quantité invalide.";
						valid = false;
					}
				} else preview.textContent = prefix + e.name;
			}
			if (confirmButton) confirmButton.disabled = !valid;
			return valid;
		}
		clearSelection.onclick = () => {
			for (const input of renderedList.querySelectorAll("input[name=\"selection\"]")) input.checked = false;
			refresh();
		};
		renderedSearch.addEventListener("keydown", preventSearchSubmit, true);
		panel?.addEventListener("keydown", (e) => {
			if (e.target instanceof HTMLInputElement) preventSearchSubmit(e);
		}, true);
		renderedBrowser.closest("form")?.addEventListener("submit", (event) => {
			if (event.submitter?.dataset.action === "cancel") return;
			if (!refresh()) {
				event.preventDefault();
				event.stopImmediatePropagation();
			}
		}, true);
		const filter = (sort = false) => {
			const query = renderedSearch.value;
			const criteria = {};
			for (const option of renderedBrowser.querySelectorAll("[data-facet]:checked")) (criteria[option.dataset.facet] ??= []).push(option.value);
			const checked = renderedList.querySelector("input[name=\"selection\"]:checked");
			const view = catalogView(models, query, criteria, sorter?.value ?? "name", checked ? Number(checked.value) : null);
			const { allowed } = view;
			if (sort) {
				for (const i of view.indices) renderedList.append(rows[i]);
				paintSelection(rows, view.selected);
			}
			for (const details of renderedBrowser.querySelectorAll("details[data-group]")) {
				const group = details.dataset.group;
				details.hidden = !allowed[group]?.size;
				for (const el of details.querySelectorAll("input[data-facet]")) {
					const hide = !allowed[group]?.has(el.value);
					el.closest("label").hidden = hide;
					if (hide) el.checked = false;
				}
			}
			rows.forEach((row, i) => {
				row.hidden = !view.visible[i];
			});
			renderedList.scrollTop = 0;
			renderedStatus.textContent = view.count ? view.count + " / " + rows.length + " résultats" : "Aucun résultat pour cette recherche ou ces filtres.";
			refresh();
		};
		if (sorter) sorter.onchange = () => filter(true);
		renderedBrowser.querySelector("[data-reset]").onclick = () => {
			renderedSearch.value = "";
			for (const el of renderedBrowser.querySelectorAll("[data-facet]")) el.checked = false;
			if (sorter) sorter.selectedIndex = 0;
			filter(true);
		};
		box?.addEventListener("change", (event) => {
			const group = event.target.dataset.facet;
			const depth = levels.indexOf(group ?? "");
			if (depth >= 0 && depth < 2) {
				const next = box.querySelector("details[data-group=\"" + levels[depth + 1] + "\"]");
				if (next) next.open = true;
			}
			filter();
		});
		renderedBrowser.querySelector("[data-fold]")?.addEventListener("click", () => {
			if (box) box.hidden = !box.hidden;
		});
		quantity?.addEventListener("input", refresh);
		renderedList.addEventListener("change", refresh);
		renderedBrowser.querySelector("[data-pack]")?.addEventListener("click", () => {
			const i = renderedList.querySelector("input:checked")?.value;
			if (i !== void 0 && quantity) {
				quantity.value = String(materialById.get(entries[Number(i)].relisId)?.packSize ?? 1);
				refresh();
			}
		});
		renderedSearch.addEventListener("input", () => filter());
		for (const button of renderedList.querySelectorAll("[data-catalog-select-index]")) button.addEventListener("click", () => {
			const index = Number(button.dataset.catalogSelectIndex);
			const radio = renderedList.querySelector(`input[name="selection"][value="${index}"]`);
			if (!radio || radio.disabled) return;
			radio.checked = true;
			refresh();
		});
		for (const button of renderedList.querySelectorAll("[data-catalog-read-index]")) button.addEventListener("click", () => {
			const entry = entries[Number(button.dataset.catalogReadIndex)];
			if (!entry) return;
			openCatalogSelectionDocument(entry).catch((error) => {
				ui.notifications.error(error instanceof Error ? error.message : "Lecture impossible.");
			});
		});
		filter();
	};
	const result = await foundry.applications.api.DialogV2.input({
		window: {
			title: options.title,
			resizable: true
		},
		position: {
			width: 760,
			height: 640
		},
		content: root,
		ok: { label: "Valider la sélection" },
		modal: false,
		rejectClose: false,
		render: attachBrowserListeners
	});
	if (!result) return null;
	const index = selectedIndex(models, result.selection);
	if (index === null) return null;
	const selection = entries[index] ?? null;
	if (selection && options.predicate && !options.predicate(selection)) throw Error("Sélection non autorisée.");
	if (selection && shopping) {
		if (active !== selection.relisId) throw Error("La sélection a changé. Rouvrez les achats.");
		const latest = /* @__PURE__ */ new Map();
		const allowed = await loadCatalogSelectionsFromPacks(packIds, options.predicate, latest);
		const fresh = new Map(allowed.map((e) => [e.relisId, e]));
		const main = fresh.get(selection.relisId);
		if (!main || main.uuid !== selection.uuid) throw Error("Article devenu indisponible.");
		const validParts = compatibleAccessories(latest.get(main.relisId), allowed.map((e) => latest.get(e.relisId)));
		const quote = quoteOrder(main, Number(result.quantity), extras, validParts, fresh, options.quantities ?? /* @__PURE__ */ new Map(), options.budget);
		if (quote.rows.some((x) => x.selection.uuid !== catalog.get(x.selection.relisId)?.uuid)) throw Error("Le catalogue a changé. Rouvrez les achats.");
		if (quote.balance < 0) throw Error("Solde insuffisant.");
		options.onOrder?.(quote.rows);
		selection.catalog.creationPurchaseQuantity = Number(result.quantity);
	}
	if (!selection || !["advantage", "drawback"].includes(selection.type)) return selection;
	const values = [...new Set((String(selection.catalog.value ?? "").match(/[+-]\d+/gu) ?? []).map(Number).filter(Number.isFinite))];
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
	const valueResult = await foundry.applications.api.DialogV2.input({
		window: { title: `Préciser ${selection.name}` },
		content: valueRoot,
		ok: { label: "Valider la valeur" },
		modal: true,
		rejectClose: false
	});
	if (!valueResult) return null;
	const selectedValue = Number(valueResult.selectedValue);
	if (!values.includes(selectedValue)) return null;
	selection.catalog.selectedValue = selectedValue;
	return selection;
}
async function embeddedSource(selection) {
	const source = await fromUuid(selection.uuid);
	if (!source || source.documentName !== "Item") throw new Error(`Source de catalogue introuvable : ${selection.name}.`);
	if (sourceRelisId(source) !== selection.relisId || source.type !== selection.type || source.visible === false || source.system.catalog?.selectable === false) throw Error("Source non autorisée · " + selection.name);
	const data = source.toObject(true);
	data.flags ??= {};
	data.flags.core = {
		...data.flags.core,
		sourceId: selection.uuid
	};
	data.flags.relis = {
		...data.flags.relis,
		canonicalId: selection.relisId
	};
	data._stats = {
		...data._stats,
		compendiumSource: selection.uuid
	};
	delete data._id;
	data.system ??= {};
	data.system.catalog ??= {};
	for (const key of [
		"selectedValue",
		"creationAutomatic",
		"selectedChoices",
		"selectionDetails"
	]) if (selection.catalog[key] !== void 0) data.system.catalog[key] = selection.catalog[key];
	return data;
}
async function assignBuildSelection(actor, slotKey, selection) {
	if (!actor.isOwner && !game.user?.isGM) throw new Error("Vous ne pouvez pas modifier cette construction.");
	const definition = BUILD_SLOT_DEFINITIONS[slotKey];
	if (selection.type !== definition.itemType) throw new Error(`Le catalogue ne fournit pas un Item ${definition.itemType}.`);
	const current = getPath(actor, definition.path);
	const currentReferences = definition.multiple ? Array.from(current ?? []).map((entry) => entry?.ref ?? entry) : current ? [current] : [];
	if (definition.multiple && currentReferences.some((reference) => reference.relisId === selection.relisId)) throw new Error(`${selection.name} est déjà sélectionné.`);
	if (slotKey === "primarySpecialization" && Array.from(actor.system.build?.secondarySpecializations ?? []).some((entry) => (entry?.ref ?? entry)?.relisId === selection.relisId)) throw new Error("Une Spécialisation secondaire ne peut pas devenir simultanément la Spécialisation Principale.");
	if (slotKey === "secondarySpecializations" && actor.system.build?.primarySpecializationRef?.relisId === selection.relisId) throw new Error("La Spécialisation Principale ne peut pas occuper aussi un emplacement secondaire.");
	const reusable = Array.from(actor.items ?? []).find((item) => !["advantage", "drawback"].includes(selection.type) && item.type === definition.itemType && sourceRelisId(item) === selection.relisId && !currentReferences.some((reference) => referenceMatches(item, reference)));
	const createdNew = !reusable;
	const [created] = reusable ? [reusable] : await actor.createEmbeddedDocuments("Item", [await embeddedSource(selection)], { sourceUuid: selection.uuid });
	if (!created) throw new Error("Foundry n’a pas créé l’Item sélectionné.");
	const reference = referenceFromSelection(selection, created);
	if (definition.multiple) {
		const value = slotKey === "secondarySpecializations" ? [...Array.from(current ?? []), {
			ref: reference,
			rank: "1",
			sourceRef: JSON.parse(JSON.stringify(actor.system.build?.pathRef ?? {}))
		}] : [...Array.from(current ?? []), reference];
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
async function removeBuildItem(actor, slotKey, itemId) {
	if (!actor.isOwner && !game.user?.isGM) throw new Error("Vous ne pouvez pas modifier cette construction.");
	const definition = BUILD_SLOT_DEFINITIONS[slotKey];
	const item = actor.items.get(itemId);
	if (!item || item.type !== definition.itemType) throw new Error("Item de construction introuvable.");
	const current = getPath(actor, definition.path);
	let update;
	if (definition.multiple) update = Array.from(current ?? []).filter((entry) => {
		const reference = entry?.ref ?? entry;
		return !referenceMatches(item, reference);
	});
	else update = referenceMatches(item, current) ? {
		relisId: "",
		uuid: "",
		documentName: "",
		type: "",
		state: "unresolved",
		labelSnapshot: "",
		missingPolicy: "diagnose"
	} : current;
	await actor.update({ [definition.path]: update });
	await actor.deleteEmbeddedDocuments("Item", [item.id]);
}
async function selectedItemSources(draft, plan) {
	const result = [];
	const common = draftSelections(draft).filter((x) => !MATERIAL_ITEM_TYPES.has(x.type));
	const seen = /* @__PURE__ */ new Set();
	for (const [index, selection] of common.entries()) {
		if (seen.has(selection.relisId)) continue;
		seen.add(selection.relisId);
		const enriched = structuredClone(selection);
		const choices = draft.profile.selectionChoices[selection.relisId], detail = draft.profile.selectionDetails[selection.relisId];
		if (choices?.length) enriched.catalog.selectedChoices = choices;
		if (detail?.trim()) enriched.catalog.selectionDetails = detail.trim();
		const source = await embeddedSource(enriched);
		source.flags.relis.occurrence = "build-" + index;
		result.push(source);
	}
	const credits = remainingPhysicalCredits(draft);
	const lines = [...plan.all];
	if (credits > 0) lines.push({
		relisId: "MAT-RES-CREDIT",
		key: "MAT-RES-CREDIT",
		quantity: credits,
		origin: "starting-credits",
		occurrence: "credits"
	});
	const needed = new Set(lines.map((x) => x.relisId));
	const catalog = new Map((await loadCatalogSelectionsFromPacks(MATERIAL_PACK_IDS, (e) => needed.has(e.relisId))).map((x) => [x.relisId, x]));
	const cache = /* @__PURE__ */ new Map();
	const piles = /* @__PURE__ */ new Map();
	for (const line of lines) {
		const selection = catalog.get(line.relisId);
		if (!selection) throw Error("Source de matériel manquante · " + (materialById.get(line.relisId)?.name ?? "objet inconnu"));
		if (!cache.has(line.relisId)) cache.set(line.relisId, await embeddedSource(selection));
		const data = structuredClone(cache.get(line.relisId));
		const system = data.system, row = stock[line.key];
		if (line.occurrence !== "credits" && (!initialLevel(system.level) || system.level !== row.level || system.referencePrice?.amount !== row.price || system.physical.massEach !== (row.g === null ? null : row.g / 1e3))) throw Error("Niveau, masse ou prix modifié · " + selection.name + " — actualisez le catalogue.");
		const kind = plan.paid.includes(line) ? "creationPurchase" : "creationGrant";
		const stackKey = kind + "-" + line.relisId;
		const stackable = !line.link && [
			"consumable",
			"ammunition",
			"resource"
		].includes(data.type) && !line.key.startsWith("BAT");
		const prior = stackable ? piles.get(stackKey) : void 0;
		if (prior) {
			prior.system.physical.quantity += line.quantity;
			prior.flags.relis.origins.push(line);
			continue;
		}
		system.physical.quantity = line.quantity;
		system.provenance = {
			...system.provenance,
			acquisitionKind: kind,
			lotId: line.origin
		};
		Object.assign(data.flags.relis, {
			occurrence: line.occurrence,
			origins: [line]
		});
		if (stackable) piles.set(stackKey, data);
		result.push(data);
	}
	const items = new Map(result.map((data) => [data.flags.relis.occurrence, data]));
	for (const data of result) {
		const line = data.flags.relis.origins?.[0];
		if (!line?.link) continue;
		const host = items.get(line.link);
		if (!host) throw Error("Hôte manquant · " + data.name);
		if (line.relation === "internal") {
			const chamber = host.system.weaponProfile?.feedKind === "chamber";
			const load = assertAmmunitionLoad(data, host, line.quantity, [], chamber ? "chamber" : "magazine");
			if (!load || load.sequence.length) throw Error("Magasin interne déjà chargé.");
			const ammo = data.system.ammunitionProfile;
			host.system.weaponProfile[load.sequenceKey] = [{
				ammunitionRef: {
					relisId: line.relisId,
					uuid: data.flags.core.sourceId,
					type: "ammunition",
					documentName: "Item",
					labelSnapshot: data.name,
					state: "resolved"
				},
				quantity: line.quantity,
				massEach: data.system.physical.massEach,
				lotId: line.origin,
				variantId: line.relisId,
				profile: {
					...ammo,
					family: ammo.familyId
				}
			}];
			host.flags.relis.origins.push(line);
			items.delete(line.occurrence);
		}
	}
	return [...items.values()];
}
function verifyOccurrences(sources, items) {
	if (items.length !== sources.length) throw Error("Création partielle des Items.");
	const map = new Map(items.map((item) => [item.flags?.relis?.occurrence, item]));
	if (map.size !== items.length || new Set(items.map((x) => x.uuid)).size !== items.length) throw Error("Occurrence dupliquée.");
	for (const data of sources) {
		const item = map.get(data.flags.relis.occurrence);
		if (!item?.id || !item.uuid || sourceRelisId(item) !== data.system.meta.relisId || item.type !== data.type || !item.system.meta?.relisId || item.system.meta.relisId === data.system.meta.relisId || item.system.meta.sourceRef?.uuid !== data.flags.core.sourceId || item.system.meta.sourceRef?.relisId !== data.system.meta.relisId || item.flags?.relis?.canonicalId !== data.system.meta.relisId) throw Error("Copie ou provenance invalide · " + data.name);
		if (data.system.physical && item.system.physical?.quantity !== data.system.physical.quantity) throw Error("Quantité incorrecte · " + data.name);
		if (data.flags.relis.origins) {
			const actual = item.flags?.relis?.origins;
			if (!Array.isArray(actual) || actual.length !== data.flags.relis.origins.length || data.flags.relis.origins.some((line, i) => Object.entries(line).some(([k, v]) => actual[i]?.[k] !== v))) throw Error("Provenance du lot incomplète · " + data.name);
			if (item.system.physical.massEach !== data.system.physical.massEach) throw Error("Masse incohérente · " + data.name);
		}
		for (const location of ["chamberLoad", "loadSequence"]) for (const [index, segment] of (data.system.weaponProfile?.[location] ?? []).entries()) {
			const observed = item.system.weaponProfile?.[location]?.[index];
			if (observed?.quantity !== segment.quantity || observed.massEach !== segment.massEach || observed.ammunitionRef?.relisId !== segment.ammunitionRef.relisId) throw Error("Charge interne incorrecte · " + data.name);
		}
	}
	return map;
}
async function linkInventory(actor, sources, items) {
	const byOccurrence = verifyOccurrences(sources, items);
	const snapshots = items.map((x) => ({
		id: x.id,
		uuid: x.uuid,
		name: x.name,
		type: x.type,
		system: JSON.parse(JSON.stringify(x.system)),
		flags: x.flags
	}));
	const byId = new Map(snapshots.map((x) => [x.id, x]));
	const updates = [];
	for (const item of items) {
		const line = item.flags?.relis?.origins?.[0];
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
			missingPolicy: "diagnose"
		};
		if (line.relation === "agent") {
			updates.push({
				_id: item.id,
				"flags.relis.darts": ref
			});
			continue;
		}
		const current = byId.get(item.id), host = byId.get(target.id);
		if (line.relation === "containerRef") {
			assertAmmunitionLoad(current, host, line.quantity, snapshots);
			current.system.physical.containerRef = ref;
			updates.push({
				_id: item.id,
				"system.physical.containerRef": ref,
				"system.physical.locationKey": "container",
				"system.ammunitionProfile.loadOrder": 1
			});
			continue;
		}
		if (line.relation !== "hostRef") throw Error("Relation de matériel inconnue.");
		const result = equipmentPlan$1(snapshots, {
			id: "primary",
			...actor.system?.bodies?.[0]
		}, {
			itemId: current.id,
			hostId: host.id,
			state: "installed"
		});
		if (result.errors.length) throw Error(item.name + " → " + target.name + " · " + result.errors.join(" "));
		for (const [path, value] of Object.entries(result.patch)) current.system.physical[path.split(".").pop()] = value;
		updates.push({
			_id: item.id,
			...result.patch
		});
	}
	if (updates.length) {
		if ((await actor.updateEmbeddedDocuments("Item", updates, {
			relisInventoryOperation: true,
			relisProvenance: true
		})).length !== updates.length) throw Error("Raccordement incomplet des équipements.");
	}
	return updates;
}
async function synchronizeEmbeddedBuildReferences(actor, draft, createdItems) {
	const byRelisId = new Map(createdItems.map((item) => [sourceRelisId(item), item]).filter(([relisId]) => Boolean(relisId)));
	const ref = (selection) => {
		const embedded = byRelisId.get(selection.relisId);
		if (!embedded) throw new Error(`L’Item embarqué ${selection.name} est introuvable.`);
		return referenceFromSelection(selection, embedded);
	};
	const emptyReference = {
		relisId: "",
		uuid: "",
		documentName: "",
		type: "",
		state: "unresolved",
		labelSnapshot: "",
		missingPolicy: "diagnose"
	};
	const optionalRef = (selection) => selection ? ref(selection) : emptyReference;
	const pathReference = optionalRef(draft.path.path);
	const refs = {
		"system.build.ancestryRef": optionalRef(draft.body.ancestry),
		"system.build.profileRef": optionalRef(draft.profile.profile),
		"system.build.originRef": optionalRef(draft.profile.origin),
		"system.build.pathRef": pathReference,
		"system.build.primarySpecializationRef": optionalRef(draft.path.primarySpecialization),
		"system.build.secondarySpecializations": draft.path.secondarySpecializations.map((selection) => ({
			ref: ref(selection),
			rank: "1",
			sourceRef: pathReference
		})),
		"system.build.advantageRefs": draft.profile.advantages.map(ref),
		"system.build.drawbackRefs": draft.profile.drawbacks.map(ref),
		"system.post.primaryRef": optionalRef(draft.assignments.primaryPost),
		"system.post.secondaryRefs": draft.assignments.secondaryPosts.map(ref)
	};
	await actor.update(refs);
	return refs;
}
var characterFinalizations = /* @__PURE__ */ new Map();
async function performCharacterFinalization(draft) {
	const existing = Array.from(game.actors ?? []).find((actor) => actor.flags?.relis?.characterCreation?.draftId === draft.id);
	if (existing) {
		const state = existing.flags.relis.characterCreation;
		if (state.status !== "complete" || !state.completedAt || existing.items.size !== state.itemCount) throw Error("Création incomplète ou déjà en cours. Inspectez la tentative " + existing.uuid);
		return existing;
	}
	if (!game.user?.isGM && !game.user?.can?.("ACTOR_CREATE")) throw Error("Création d’Actor non autorisée.");
	if (!toolAuthorized(draft)) throw Error("Accord du MJ requis pour le levier de bris. Brouillon conservé.");
	const plan = equipmentPlan(draft);
	if (plan.errors.length) throw Error(plan.errors.join(" "));
	if (draft.resources.grantChoices && Object.entries(draft.resources.grantChoices).some(([id, spec]) => !plan.grants.some((g) => g.id === id && g.options.includes(spec)))) throw Error("Choix de dotation périmé. Réviser les ressources.");
	if (plan.price !== startingPurchaseTotal(draft)) throw Error("Le montant a changé. Vérifiez le panier.");
	const pending = draftSelections(draft).filter((s) => !MATERIAL_ITEM_TYPES.has(s.type));
	for (const s of pending) {
		const doc = await fromUuid(s.uuid);
		if (!doc || sourceRelisId(doc) !== s.relisId || doc.type !== s.type || !doc.pack || doc.pack !== s.packId) throw Error("Sélection non canonique · " + s.name);
		const custom = Object.fromEntries([
			"selectedValue",
			"selectedChoices",
			"selectionDetails",
			"creationAutomatic"
		].filter((k) => s.catalog[k] != null).map((k) => [k, s.catalog[k]]));
		s.catalog = {
			...JSON.parse(JSON.stringify(doc.system.catalog)),
			...custom
		};
		s.level = doc.system.level;
		s.requirementRefs = JSON.parse(JSON.stringify(doc.system.requirementRefs ?? []));
	}
	const errors = deriveCharacterCreation(draft).diagnostics.filter((e) => e.level === "error");
	if (errors.length) throw Error("Création bloquée · " + errors.map((e) => e.message).join(" "));
	const sources = await selectedItemSources(draft, plan);
	const attempt = crypto.randomUUID(), data = characterActorSource(draft);
	const creation = data.flags.relis.characterCreation;
	Object.assign(creation, {
		attempt,
		status: "building",
		completedAt: null,
		itemCount: sources.length,
		rights: plan.rights,
		choices: draft.resources.grantChoices,
		...needsImprovised(draft) ? { improvisedTool: {
			approval: draft.resources.toolRequest,
			tool: "MAT-D3-194",
			player: game.user.id
		} } : {}
	});
	data.system.progression.automaticGrants.push(...plan.rights.map((r, i) => ({
		id: "creation-right-" + i,
		sort: 2 + i,
		status: "active",
		value: r.label + " · " + r.source,
		visibility: "owner"
	})));
	const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("relis-character-" + draft.id));
	data._id = Array.from(new Uint8Array(digest).slice(0, 8), (n) => n.toString(16).padStart(2, "0")).join("");
	let actor = null;
	try {
		actor = await Actor.implementation.create(data, { keepId: true });
		if (!actor || actor.flags.relis.characterCreation?.attempt !== attempt) throw Error("Création d’Actor annulée ou concurrente.");
		const items = await actor.createEmbeddedDocuments("Item", sources);
		const updates = await linkInventory(actor, sources, items);
		const references = await synchronizeEmbeddedBuildReferences(actor, draft, items);
		const saved = await fromUuid(actor.uuid);
		if (!saved || saved.flags.relis.characterCreation.attempt !== attempt || saved.flags.relis.characterCreation.status !== "building") throw Error("Tentative non retrouvée.");
		verifyOccurrences(sources, Array.from(saved.items));
		for (const u of updates) for (const [path, value] of Object.entries(u)) {
			if (path === "_id") continue;
			const observed = getPath(saved.items.get(u._id), path);
			if (typeof value !== "object" || value === null ? observed !== value : observed?.uuid !== value.uuid || observed?.relisId !== value.relisId) throw Error("Le raccordement des objets du personnage a échoué.");
		}
		for (const [path, expected] of Object.entries(references)) {
			const read = getPath(saved, path);
			const ids = (v) => JSON.stringify([v].flat().map((x) => [
				(x?.ref ?? x)?.uuid,
				(x?.ref ?? x)?.relisId,
				x?.sourceRef?.uuid
			]));
			if (ids(read) !== ids(expected)) throw Error("Une référence du personnage n’a pas été enregistrée.");
		}
		await saved.update({
			"flags.relis.characterCreation.status": "complete",
			"flags.relis.characterCreation.completedAt": Date.now()
		});
		if ((await fromUuid(saved.uuid))?.flags?.relis?.characterCreation?.status !== "complete") throw Error("Confirmation non persistée.");
		return saved;
	} catch (error) {
		if (actor && actor.flags?.relis?.characterCreation?.attempt === attempt && actor.flags.relis.characterCreation.status === "building") try {
			const uuid = actor.uuid;
			if (actor) await actor.delete();
			if (await fromUuid(uuid)) throw Error("Actor toujours présent.", { cause: error });
		} catch (cleanup) {
			throw Error("Échec initial · " + String(error) + " — nettoyage impossible " + actor.uuid + " · " + String(cleanup), { cause: cleanup });
		}
		throw error;
	}
}
async function finalizeCharacterDraft(draft) {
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
// src/ui/character-creation-assistant.ts
var ApplicationV2 = foundry.applications.api.ApplicationV2;
var HandlebarsApplicationMixin$2 = foundry.applications.api.HandlebarsApplicationMixin;
var DRAFT_FLAG = "characterCreationDrafts";
function draftId() {
	return globalThis.crypto?.randomUUID?.() ?? `draft-${Date.now()}`;
}
function clone(value) {
	return JSON.parse(JSON.stringify(value));
}
function setDraftValue(draft, path, value) {
	const parts = path.split(".");
	let current = draft;
	for (const key of parts.slice(0, -1)) current = current[key];
	current[parts.at(-1)] = value;
	draft.revision += 1;
	draft.updatedAt = Date.now();
}
function plainText(html) {
	const container = document.createElement("div");
	container.innerHTML = html;
	return (container.textContent ?? "").trim();
}
function selectedSummary(selection) {
	return selection?.name ?? "Non sélectionné";
}
var BODY_NATURE_LABELS$1 = {
	biological: "Biologique",
	synthetic: "Synthétique",
	hybrid: "Hybride",
	energetic: "Énergétique",
	atypical: "Atypique"
};
function selectionView(draft, selection) {
	return {
		...selection,
		img: illustration(selection),
		description: selection.description ?? "",
		excerpt: plainText(selection.description ?? "").slice(0, 420),
		detailPath: `profile.selectionDetails.${selection.relisId}`,
		details: draft.profile.selectionDetails[selection.relisId] ?? "",
		creationChoices: Array.from(selection.catalog.creationChoices ?? []).map((choice) => {
			const id = String(choice.id ?? "choice");
			const dataPath = `profile.selectionChoices.${selection.relisId}:${id}`;
			const selected = draft.profile.selectionChoices[`${selection.relisId}:${id}`] ?? [];
			const maximum = Math.max(Math.trunc(Number(choice.minimum) || 0), Math.trunc(Number(choice.maximum) || 0));
			return {
				id,
				label: String(choice.label ?? "Précision"),
				dataPath,
				minimum: Math.max(0, Math.trunc(Number(choice.minimum) || 0)),
				maximum,
				options: Array.from(choice.options ?? []).map((value) => ({
					value: String(value),
					dataPath,
					maximum,
					selected: selected.includes(String(value)),
					disabled: !selected.includes(String(value)) && selected.length >= maximum
				}))
			};
		})
	};
}
function allowedAttributeChoices(draft, source) {
	const labels = [];
	if (source === "ancestry") {
		const catalog = draft.body.ancestry?.catalog ?? {};
		labels.push(...catalog.inheritedAttributeChoices ?? []);
		if (String(catalog.attributeBonuses ?? "").split(",").filter((part) => /\+1\s+libre/iu.test(part)).length > 0) labels.push(...Object.values(ATTRIBUTE_LABELS));
	}
	if (source === "profile") labels.push(...draft.profile.profile?.catalog.standardAttributes ?? []);
	if (source === "path") labels.push(...draft.path.path?.catalog.keyAttributes ?? []);
	const normalized = new Map(Object.entries(ATTRIBUTE_LABELS).map(([key, label]) => [label.normalize("NFD").replace(/[\u0300-\u036f]/gu, "").toLocaleLowerCase("fr"), key]));
	return [...new Set(labels.map((label) => normalized.get(String(label).replace(/^[+-]\d*\s*/u, "").normalize("NFD").replace(/[\u0300-\u036f]/gu, "").toLocaleLowerCase("fr"))).filter((key) => Boolean(key)))];
}
function markedPenaltyChoices(draft) {
	const penaltyPart = String(draft.profile.profile?.catalog.markedProfile ?? "").split(";")[1] ?? "";
	const lookup = new Map(Object.entries(ATTRIBUTE_LABELS).map(([key, label]) => [label.normalize("NFD").replace(/[\u0300-\u036f]/gu, "").toLocaleLowerCase("fr"), key]));
	return penaltyPart.split(/,|\bou\b/iu).map((value) => lookup.get(value.replace(/[-+\d]/gu, "").trim().normalize("NFD").replace(/[\u0300-\u036f]/gu, "").toLocaleLowerCase("fr"))).filter((key) => Boolean(key));
}
function energyProfiles(draft) {
	return Array.isArray(draft.body.ancestry?.catalog.energyProfiles) ? draft.body.ancestry?.catalog.energyProfiles : [];
}
function stepIndex(step) {
	return CHARACTER_CREATION_STEPS.findIndex((entry) => entry.id === step);
}
async function readDrafts() {
	return clone(game.user?.getFlag("relis", DRAFT_FLAG) ?? {});
}
async function writeDrafts(drafts) {
	if (!game.settings.get("relis", "assistants.persistDrafts")) return;
	await game.user?.setFlag(SYSTEM_ID, DRAFT_FLAG, drafts);
}
var RelisCharacterCreationAssistant = class extends HandlebarsApplicationMixin$2(ApplicationV2) {
	static DEFAULT_OPTIONS = {
		id: "relis-character-creation",
		classes: ["relis", "relis-character-creation"],
		position: {
			width: 1080,
			height: 760
		},
		window: {
			title: "RE:LIS — Assistant de création",
			resizable: true
		}
	};
	static PARTS = { main: { template: "systems/relis/templates/apps/character-creation.hbs" } };
	draft;
	constructor(draft, options = {}) {
		super(options);
		this.draft = draft;
	}
	async _prepareContext(options) {
		const context = await super._prepareContext(options);
		const derived = deriveCharacterCreation(this.draft);
		const current = this.draft.currentStep;
		const index = stepIndex(current);
		const profileAttributes = allowedAttributeChoices(this.draft, "profile");
		const ancestryAttributes = allowedAttributeChoices(this.draft, "ancestry");
		const pathAttributes = allowedAttributeChoices(this.draft, "path");
		const ancestryChoiceExpected = Math.max(0, Math.trunc(Number(this.draft.body.ancestry?.catalog.inheritedAttributeChoiceCount) || 0)) + (String(this.draft.body.ancestry?.catalog.attributeBonuses ?? "").match(/\+1\s+libre/giu)?.length ?? 0);
		const pathSkills = pathSkillKeys(this.draft);
		const profileSkills = profileSkillKeys(this.draft);
		const profileSelected = new Set(this.draft.skills.profileChoices);
		const pathSelected = new Set(this.draft.skills.pathChoices);
		const freeSelected = new Set(this.draft.skills.freeChoices);
		const qualifiedSkills = qualifiedSkillKeys(this.draft);
		const favoriteSkills = new Set(this.draft.skills.favorites);
		const skillLabel = (key) => SKILL_DEFINITIONS[key]?.[0] ?? "Compétence non reconnue";
		const profileSkillRows = profileSkills.map((key) => ({
			key,
			label: skillLabel(key),
			selected: profileSelected.has(key),
			disabled: !profileSelected.has(key) && profileSelected.size >= 2
		}));
		const newlyGrantedRequired = pathSkills.required.filter((key) => !profileSelected.has(key));
		const expectedPathChoices = Math.max(0, pathSkills.total - newlyGrantedRequired.length);
		const pathSkillRows = pathSkills.choices.filter((key) => !profileSelected.has(key) && !pathSkills.required.includes(key)).map((key) => ({
			key,
			label: skillLabel(key),
			selected: pathSelected.has(key),
			disabled: !pathSelected.has(key) && pathSelected.size >= expectedPathChoices,
			maximum: expectedPathChoices
		}));
		const freeExpected = freeQualifiedSkillCount(this.draft, derived.attributes.intelligence);
		const grantedBeforeFree = /* @__PURE__ */ new Set([
			...profileSelected,
			...pathSkills.required,
			...pathSelected
		]);
		const freeSkillRows = Object.entries(SKILL_DEFINITIONS).filter(([key]) => !grantedBeforeFree.has(key)).map(([key, [label]]) => ({
			key,
			label,
			selected: freeSelected.has(key),
			disabled: !freeSelected.has(key) && freeSelected.size >= freeExpected,
			maximum: freeExpected
		}));
		const sourceBySkill = /* @__PURE__ */ new Map();
		for (const key of this.draft.skills.profileChoices) sourceBySkill.set(key, "Profil");
		for (const key of pathSkills.required) sourceBySkill.set(key, sourceBySkill.has(key) ? "Profil + Voie obligatoire" : "Voie obligatoire");
		for (const key of this.draft.skills.pathChoices) sourceBySkill.set(key, "Choix de Voie");
		for (const key of this.draft.skills.freeChoices) sourceBySkill.set(key, "Choix libre");
		const training = trainingOptions(this.draft);
		const extra = this.draft.talents.ancestrySkill;
		if (extra && training.includes(extra) && qualifiedSkills.includes(extra) && !sourceBySkill.has(extra)) sourceBySkill.set(extra, "Talent d’Ascendance");
		const qualifiedSkillRows = qualifiedSkills.map((key) => ({
			key,
			label: skillLabel(key),
			source: sourceBySkill.get(key) ?? "Création",
			favorite: favoriteSkills.has(key)
		}));
		const currentDiagnostics = derived.diagnostics.filter((entry) => entry.step === current);
		const projection = equipmentPlan(this.draft, {
			id: "primary",
			carrying: this.draft.body.ancestry?.catalog.carrying
		});
		const toolApproved = toolAuthorized(this.draft);
		if (!toolApproved) projection.errors.push("Accord explicite du MJ requis pour cet outil improvisé.");
		const equipmentGrantSources = projection.grants.map((g) => ({
			...g,
			hiddenChoice: this.narrowed[g.id] && g.chosen && !g.chosen.lines.some((l) => l.relisId === this.narrowed[g.id]) ? g.chosen.summary : "",
			hasItems: g.opts.some((x) => x.lines.length),
			opts: g.opts.filter((x) => !this.narrowed[g.id] || x.lines.some((l) => l.relisId === this.narrowed[g.id]))
		}));
		const remainingCredits = remainingPhysicalCredits(this.draft);
		return {
			...context,
			draft: this.draft,
			currentStep: current,
			currentStepLabel: CHARACTER_CREATION_STEPS.find((step) => step.id === current)?.label ?? current,
			[`step_${current}`]: true,
			steps: CHARACTER_CREATION_STEPS.map((step, stepNumber) => ({
				...step,
				number: stepNumber + 1,
				active: step.id === current,
				ariaCurrent: step.id === current ? "step" : "false",
				state: creationStepState(this.draft, step.id),
				stateLabel: {
					"not-started": "Non commencée",
					"in-progress": "En cours",
					complete: "Complète",
					warning: "Avec avertissement",
					blocked: "Bloquée"
				}[creationStepState(this.draft, step.id)],
				stateIcon: {
					"not-started": "fa-regular fa-circle",
					"in-progress": "fa-solid fa-wrench",
					complete: "fa-solid fa-circle-check",
					warning: "fa-solid fa-triangle-exclamation",
					blocked: "fa-solid fa-ban"
				}[creationStepState(this.draft, step.id)]
			})),
			owners: Array.from(game.users ?? []).filter((user) => (game.user?.isGM || user.id === game.user?.id) && (user.active || user.id === this.draft.frame.ownerId)).map((user) => ({
				id: user.id,
				name: user.name
			})),
			bodyNatureLabel: BODY_NATURE_LABELS$1[this.draft.body.nature] ?? "Nature à préciser",
			sizeOptions: [
				{
					key: "small",
					label: "Petit"
				},
				{
					key: "medium",
					label: "Moyen"
				},
				{
					key: "large",
					label: "Grand"
				}
			],
			secondarySchemeOptions: [
				{
					key: "duo",
					label: "Duo spécialisé · 2"
				},
				{
					key: "trio",
					label: "Trio équilibré · 3"
				},
				{
					key: "quartet",
					label: "Quatuor polyvalent · 4"
				}
			],
			profileModeStandard: this.draft.profile.profileMode === "standard",
			profileModeMarked: this.draft.profile.profileMode === "marked",
			previousDisabled: index <= 0,
			nextDisabled: index >= CHARACTER_CREATION_STEPS.length - 1,
			isReview: current === "review",
			currentDiagnostics,
			diagnostics: derived.diagnostics,
			blockingDiagnostics: derived.diagnostics.filter((entry) => entry.level === "error"),
			projection,
			canFinalize: !projection.errors.length && !derived.diagnostics.some((entry) => entry.level === "error"),
			attributes: Object.entries(ATTRIBUTE_LABELS).map(([key, label]) => ({
				key,
				label,
				value: derived.attributes[key],
				ancestryAllowed: ancestryAttributes.includes(key),
				ancestrySelected: this.draft.body.ancestryAttributeChoices.includes(key),
				ancestryDisabled: !this.draft.body.ancestryAttributeChoices.includes(key) && this.draft.body.ancestryAttributeChoices.length >= ancestryChoiceExpected,
				ancestryMaximum: ancestryChoiceExpected,
				profileAllowed: profileAttributes.includes(key),
				profileSelected: this.draft.profile.profileAttributeChoices.includes(key),
				pathAllowed: pathAttributes.includes(key),
				pathSelected: this.draft.attributes.pathAttribute === key,
				freeSelected: this.draft.attributes.freeIncreases.includes(key),
				freeDisabled: !this.draft.attributes.freeIncreases.includes(key) && this.draft.attributes.freeIncreases.length >= 4
			})),
			advantageAttributeRows: this.draft.profile.advantages.map((advantage) => ({
				relisId: advantage.relisId,
				name: advantage.name,
				expected: Math.max(0, Math.trunc(Number(advantage.catalog.creationEffects?.freeAttributeIncreases) || 0)),
				choices: Object.entries(ATTRIBUTE_LABELS).map(([key, label]) => ({
					key,
					label,
					dataPath: `profile.advantageAttributeChoices.${advantage.relisId}`,
					maxSelections: Math.max(0, Math.trunc(Number(advantage.catalog.creationEffects?.freeAttributeIncreases) || 0)),
					inputType: Math.max(0, Math.trunc(Number(advantage.catalog.creationEffects?.freeAttributeIncreases) || 0)) === 1 ? "radio" : "checkbox",
					radioName: `advantage-attribute-${advantage.relisId}`,
					selected: (this.draft.profile.advantageAttributeChoices[advantage.relisId] ?? []).includes(key)
				}))
			})).filter((entry) => entry.expected > 0),
			markedPenalties: markedPenaltyChoices(this.draft).map((key) => ({
				key,
				label: ATTRIBUTE_LABELS[key]
			})),
			markedBonuses: String(this.draft.profile.profile?.catalog.markedProfile ?? "").split(";")[0],
			profileSkillRows,
			pathRequiredSkillRows: pathSkills.required.map((key) => ({
				key,
				label: skillLabel(key),
				alreadyGranted: profileSelected.has(key)
			})),
			pathSkillRows,
			expectedPathChoices,
			freeSkillRows,
			freeExpected,
			qualifiedSkillRows,
			energyProfiles: energyProfiles(this.draft).map((profile) => ({
				...profile,
				summary: `Mana ${profile.mana ?? 0} · Prana ${profile.prana ?? 0} · Flux ${profile.flux ?? 0}`,
				ancestrySelected: this.draft.body.ancestryProfileId === String(profile.id),
				energySelected: this.draft.resources.energyProfileId === String(profile.id)
			})),
			secondaryExpected: secondarySpecializationCount(this.draft.path.secondaryScheme),
			secondarySpecializationLimitReached: this.draft.path.secondarySpecializations.length >= secondarySpecializationCount(this.draft.path.secondaryScheme),
			secondaryPostLimitReached: this.draft.assignments.secondaryPosts.length >= 1,
			advantageLimitReached: this.draft.profile.advantages.length >= 3,
			ancestryChoiceExpected,
			attributeLimitReached: this.draft.attributes.freeIncreases.length >= 4,
			hitPoints: derived.hitPoints ?? "—",
			initialCredits: initialPhysicalCredits(this.draft).toLocaleString("fr-FR"),
			initialCreditsRaw: initialPhysicalCredits(this.draft),
			spentCredits: startingPurchaseTotal(this.draft).toLocaleString("fr-FR"),
			spentCreditsRaw: startingPurchaseTotal(this.draft),
			remainingCredits: remainingCredits.toLocaleString("fr-FR"),
			hitPointSources: derived.hitPointSources,
			requiredQualifiedSkills: derived.requiredQualifiedSkills ?? "—",
			trainingChoices: training.map((key) => ({
				key,
				label: skillLabel(key) + (grantedBeforeFree.has(key) || freeSelected.has(key) ? " · déjà acquise" : "")
			})),
			institutionNeeded: this.draft.talents.ancestryTalent?.relisId === "PRO-TAL-ANC-HUMAIN-015",
			selectedQualifiedSkills: derived.qualifiedSkillCount,
			art: {
				ancestry: illustration(this.draft.body.ancestry),
				ancestryTalent: illustration(this.draft.talents.ancestryTalent),
				profileTalent: illustration(this.draft.talents.profileTalent),
				primaryTalent: illustration(this.draft.talents.primaryTalent)
			},
			selectionSummary: {
				ancestry: selectedSummary(this.draft.body.ancestry),
				profile: selectedSummary(this.draft.profile.profile),
				origin: selectedSummary(this.draft.profile.origin),
				path: selectedSummary(this.draft.path.path),
				primarySpecialization: selectedSummary(this.draft.path.primarySpecialization),
				post: selectedSummary(this.draft.assignments.primaryPost)
			},
			profileSelection: this.draft.profile.profile ? selectionView(this.draft, this.draft.profile.profile) : null,
			originSelection: this.draft.profile.origin ? selectionView(this.draft, this.draft.profile.origin) : null,
			advantageRows: this.draft.profile.advantages.map((entry) => selectionView(this.draft, entry)),
			drawbackRows: this.draft.profile.drawbacks.map((entry) => selectionView(this.draft, entry)),
			pathSelection: this.draft.path.path ? selectionView(this.draft, this.draft.path.path) : null,
			primarySpecializationSelection: this.draft.path.primarySpecialization ? selectionView(this.draft, this.draft.path.primarySpecialization) : null,
			secondarySpecializationRows: this.draft.path.secondarySpecializations.map((entry) => selectionView(this.draft, entry)),
			talentRows: [
				this.draft.talents.ancestryTalent,
				this.draft.talents.profileTalent,
				this.draft.talents.primaryTalent,
				...this.draft.talents.secondaryTalents
			].filter((entry) => Boolean(entry)).map((entry) => selectionView(this.draft, entry)),
			equipmentGrantSources,
			pendingTools: pendingTools(),
			toolApproved,
			showTool: needsImprovised(this.draft),
			isGM: game.user?.isGM,
			initialEquipmentRows: this.draft.resources.initialEquipment.map((entry) => ({
				...selectionView(this.draft, entry),
				sourceLabel: String(entry.catalog.creationGrantSourceLabel ?? "Dotation de création")
			})),
			purchasedEquipmentRows: this.draft.resources.purchasedEquipment.map((entry) => {
				const quantity = purchaseQuantity(entry);
				const unitPrice = purchaseUnitPrice(entry);
				return {
					...selectionView(this.draft, entry),
					quantity,
					unitPrice: unitPrice.toLocaleString("fr-FR"),
					subtotal: (quantity * unitPrice).toLocaleString("fr-FR"),
					decreaseDisabled: quantity <= 1,
					increaseDisabled: quantity >= 999 || unitPrice > remainingCredits
				};
			}),
			startingPackageRows: startingPackageRows(this.draft).map((entry) => ({
				...entry,
				cssClass: entry.levelOneAvailable ? "relis-creation-package" : "relis-creation-package relis-creation-package--locked",
				costLabel: entry.cost.toLocaleString("fr-FR"),
				disabled: !entry.selected && (!entry.levelOneAvailable || !entry.affordable)
			}))
		};
	}
	async _onRender(context, options) {
		await super._onRender(context, options);
		const root = this.element;
		for (const control of root.querySelectorAll("[data-selection-disabled=\"true\"]")) control.disabled = true;
		for (const button of root.querySelectorAll("[data-step-id]")) button.addEventListener("click", () => {
			this.draft.currentStep = button.dataset.stepId;
			this.saveAndRender();
		});
		for (const field of root.querySelectorAll("[data-draft-path]")) field.addEventListener("change", () => {
			const path = field.dataset.draftPath;
			if (!path) return;
			const value = field instanceof HTMLInputElement && field.type === "checkbox" ? field.checked : field instanceof HTMLInputElement && field.type === "number" ? Number(field.value) : field.value;
			if (path === "path.secondaryScheme" && this.draft.path.secondarySpecializations.length > secondarySpecializationCount(value)) {
				field.value = this.draft.path.secondaryScheme;
				ui.notifications.warn("Retirez les Spécialisations secondaires en trop avant de changer de schéma.");
				return;
			}
			if (path.startsWith("talents.") || path.startsWith("attributes.") || path.startsWith("profile.") || path === "path.secondaryScheme") {
				const proposed = clone(this.draft);
				setDraftValue(proposed, path, value);
				this.applyChange(proposed).catch((error) => ui.notifications.error(error.message));
				return;
			}
			setDraftValue(this.draft, path, value);
			if (path === "body.ancestryProfileId") setDraftValue(this.draft, "resources.energyProfileId", value);
			if (path === "resources.energyProfileId") setDraftValue(this.draft, "body.ancestryProfileId", value);
			this.saveAndRender();
		});
		for (const input of root.querySelectorAll("[data-draft-array]")) input.addEventListener("change", () => {
			const path = input.dataset.draftArray;
			if (!path) return;
			let checked = Array.from(root.querySelectorAll(`[data-draft-array="${path}"]:checked`));
			const maximum = Number(input.dataset.maxSelections);
			if (input.checked && Number.isFinite(maximum) && maximum >= 0 && checked.length > maximum) {
				input.checked = false;
				checked = checked.filter((entry) => entry !== input);
				ui.notifications.warn(`Ce choix est limité à ${maximum} sélection${maximum > 1 ? "s" : ""}.`);
			}
			const values = checked.map((entry) => entry.value);
			if (Number.isFinite(maximum) && maximum >= 0) {
				for (const peer of root.querySelectorAll("[data-draft-array]")) if (peer.dataset.draftArray === path && !peer.checked && values.length >= maximum) peer.disabled = true;
			}
			const proposed = clone(this.draft);
			setDraftValue(proposed, path, values);
			this.applyChange(proposed).catch((error) => ui.notifications.error(error.message));
		});
		for (const textarea of root.querySelectorAll("textarea[data-auto-grow]")) {
			const resize = () => {
				textarea.style.height = "auto";
				textarea.style.height = `${Math.max(textarea.scrollHeight, 56)}px`;
			};
			resize();
			textarea.addEventListener("input", resize);
		}
		for (const button of root.querySelectorAll("[data-assistant-action]")) button.addEventListener("click", () => {
			this.handleAction(button.dataset.assistantAction ?? "", button);
		});
	}
	async handleAction(action, button) {
		try {
			if (action === "previous" || action === "next") {
				const current = stepIndex(this.draft.currentStep);
				const step = CHARACTER_CREATION_STEPS[action === "previous" ? current - 1 : current + 1];
				if (step) this.draft.currentStep = step.id;
				await this.saveAndRender();
				return;
			}
			if (action === "save-close") {
				await this.save();
				await this.close();
				return;
			}
			if (action === "approve-tool") {
				await approveTool(button.dataset.player, button.dataset.request);
				await this.render(true);
				return;
			}
			if (action === "request-tool") {
				await requestTool(this.draft);
				await this.saveAndRender();
				return;
			}
			if (action === "refresh-tools") {
				await this.render(true);
				return;
			}
			if (action === "choose-grant") {
				const id = button.dataset.grantSourceId;
				chooseGrant(this.draft, id, button.dataset.spec);
				delete this.narrowed[id];
				await this.saveAndRender();
				return;
			}
			if (action === "reset-grant") {
				delete this.narrowed[button.dataset.grantSourceId];
				await this.render(true);
				return;
			}
			if (action === "finalize") {
				await this.save();
				button.disabled = true;
				const actor = await finalizeCharacterDraft(this.draft);
				this.draft.completedActorUuid = actor.uuid;
				await this.save();
				ui.notifications.info(`Personnage créé : ${actor.name}.`);
				await actor.sheet?.render(true);
				await this.close();
				return;
			}
			if (action === "open-ancestry-journal") {
				const relisId = this.draft.body.ancestry?.relisId;
				const pack = game.packs?.get("relis.creation-ancestry-journals");
				if (!relisId || !pack) throw new Error("Journal encyclopédique d’Ascendance introuvable.");
				const journal = (await pack.getDocuments()).find((entry) => entry.flags?.relis?.ancestryRelisId === relisId);
				if (!journal) throw new Error("Entrée encyclopédique d’Ascendance introuvable.");
				await journal.sheet?.render(true);
				if (typeof journal.sheet?.bringToFront === "function") journal.sheet.bringToFront();
				else journal.sheet?.bringToTop?.();
				return;
			}
			if (action === "open-selection") {
				const uuid = button.dataset.selectionUuid;
				const selection = draftSelections(this.draft).find((entry) => entry.uuid === uuid);
				if (!selection) throw new Error("Sélection de catalogue introuvable.");
				await openCatalogSelectionDocument(selection);
				return;
			}
			if (action === "pick-image") {
				this.openImagePicker(button.dataset.draftPath ?? "");
				return;
			}
			if (action === "clear-image") {
				const path = button.dataset.draftPath;
				if (path) setDraftValue(this.draft, path, "");
				await this.saveAndRender();
				return;
			}
			const proposed = clone(this.draft);
			if (action === "clear-selection") {
				const path = button.dataset.selectionPath;
				if (path) {
					setDraftValue(proposed, path, button.dataset.multiple === "true" ? [] : null);
					if (path === "body.ancestry") {
						proposed.body.nature = "biological";
						proposed.body.ancestryAttributeChoices = [];
						proposed.body.ancestryProfileId = "";
						proposed.resources.energyProfileId = "";
						proposed.talents.ancestryTalent = null;
						proposed.profile.drawbacks = proposed.profile.drawbacks.filter((entry) => entry.catalog.creationAutomatic !== true);
					}
				}
				await this.applyChange(proposed);
				return;
			}
			if (action === "remove-selection") {
				const path = button.dataset.selectionPath;
				const relisId = button.dataset.relisId;
				if (path && relisId) {
					const values = path.split(".").reduce((value, key) => value[key], proposed);
					setDraftValue(proposed, path, Array.from(values ?? []).filter((entry) => entry.relisId !== relisId));
					if (path === "profile.advantages") delete proposed.profile.advantageAttributeChoices[relisId];
					if (path === "profile.advantages" || path === "profile.drawbacks") {
						delete proposed.profile.selectionDetails[relisId];
						for (const key of Object.keys(proposed.profile.selectionChoices)) if (key.startsWith(`${relisId}:`)) delete proposed.profile.selectionChoices[key];
					}
					if (path === "path.secondarySpecializations") proposed.talents.secondaryTalents = proposed.talents.secondaryTalents.filter((talent) => talent.catalog.specializationRef?.relisId !== relisId);
					if (path === "resources.initialEquipment" && proposed.resources.initialEquipment.length === 0) proposed.resources.equipmentPending = true;
				}
				await this.applyChange(proposed);
				return;
			}
			if (action === "adjust-purchase") {
				const relisId = button.dataset.relisId;
				const delta = Math.trunc(Number(button.dataset.delta) || 0);
				const selection = this.draft.resources.purchasedEquipment.find((entry) => entry.relisId === relisId);
				if (!selection || !delta) return;
				const quantity = purchaseQuantity(selection);
				if (quantity + delta > 999) throw Error("Limite de 999 unités par achat.");
				if (delta > 0 && purchaseUnitPrice(selection) > remainingPhysicalCredits(this.draft)) throw new Error("Les crédits personnels restants sont insuffisants.");
				selection.catalog.creationPurchaseQuantity = Math.max(1, quantity + delta);
				await this.saveAndRender();
				return;
			}
			if (action === "toggle-starting-package") {
				const packageId = button.dataset.packageId;
				if (!packageId) return;
				const packages = new Set(this.draft.resources.purchasedPackageIds);
				if (packages.has(packageId)) packages.delete(packageId);
				else {
					const entry = startingPackageRows(this.draft).find((candidate) => candidate.id === packageId);
					if (!entry?.levelOneAvailable) throw new Error(entry?.unavailableReason || "Ce paquet n’est pas disponible à la création niveau 1.");
					if (!entry.affordable) throw new Error("Les crédits personnels restants sont insuffisants.");
					packages.add(packageId);
				}
				this.draft.resources.purchasedPackageIds = [...packages];
				await this.saveAndRender();
				return;
			}
			if (action === "pick") await this.pick(button.dataset.picker ?? "", button);
		} catch (error) {
			console.error("RE:LIS | Assistant de création", error);
			ui.notifications.error(error instanceof Error ? error.message : "Opération de création refusée.");
			button.disabled = false;
		}
	}
	openImagePicker(path) {
		if (!path) return;
		const current = path.split(".").reduce((value, key) => value?.[key], this.draft);
		new foundry.applications.apps.FilePicker.implementation({
			type: "image",
			current: String(current ?? ""),
			callback: async (selectedPath) => {
				if (!selectedPath) return;
				setDraftValue(this.draft, path, selectedPath);
				await this.saveAndRender();
			}
		}).render({ force: true });
	}
	narrowed = {};
	async pick(kind, button) {
		const context = () => JSON.stringify([
			this.draft.body.ancestry?.relisId,
			this.draft.profile.profile?.relisId,
			this.draft.profile.origin?.relisId,
			this.draft.resources.purchasedPackageIds,
			this.draft.resources.grantChoices,
			this.draft.path,
			this.draft.talents,
			this.draft.skills,
			this.draft.profile.advantages,
			this.draft.profile.drawbacks,
			this.draft.assignments,
			this.draft.resources.purchasedEquipment,
			this.draft.completedActorUuid
		]);
		const opened = context();
		const ensureCurrent = () => {
			if (!this.element?.isConnected || opened !== context()) throw Error("Le brouillon a changé. Rouvrez ce choix pour consulter les possibilités actuelles.");
		};
		if (kind === "grantedEquipment") {
			const id = button?.dataset.grantSourceId ?? "", g = activeGrants(this.draft).find((x) => x.id === id);
			if (!g) return;
			const allowed = new Set(g.opts.flatMap((x) => x.lines.map((l) => l.relisId)));
			const entry = await openCatalogPicker({
				title: g.label,
				packIds: MATERIAL_PACK_IDS,
				predicate: (e) => allowed.has(e.relisId)
			});
			if (entry) {
				ensureCurrent();
				this.narrowed[id] = entry.relisId;
				await this.render(true);
			}
			return;
		}
		const path = this.draft.path.path;
		const primary = this.draft.path.primarySpecialization;
		const configuration = {
			ancestry: {
				title: "Choisir une Ascendance",
				packId: "relis.creation-ancestries",
				path: "body.ancestry"
			},
			profile: {
				title: "Choisir un Profil",
				packId: "relis.creation-profiles",
				path: "profile.profile"
			},
			origin: {
				title: "Choisir une Origine",
				packId: "relis.creation-origins",
				path: "profile.origin"
			},
			advantage: {
				title: "Ajouter un Atout",
				packId: "relis.creation-advantages",
				path: "profile.advantages",
				multiple: true,
				maximum: 3
			},
			drawback: {
				title: "Ajouter un Handicap",
				packId: "relis.creation-drawbacks",
				path: "profile.drawbacks",
				multiple: true,
				predicate: (entry) => entry.catalog.automaticOnly !== true
			},
			path: {
				title: "Choisir une Voie",
				packId: "relis.progression-paths",
				path: "path.path"
			},
			primarySpecialization: {
				title: "Choisir la Spécialisation Principale",
				packId: "relis.progression-specializations",
				path: "path.primarySpecialization",
				predicate: (entry) => Boolean(path && entry.catalog.pathName === path.name) && !this.draft.path.secondarySpecializations.some((s) => s.relisId === entry.relisId)
			},
			secondarySpecialization: {
				title: "Ajouter une Spécialisation secondaire",
				packId: "relis.progression-specializations",
				path: "path.secondarySpecializations",
				multiple: true,
				maximum: secondarySpecializationCount(this.draft.path.secondaryScheme),
				predicate: (entry) => entry.relisId !== primary?.relisId
			},
			ancestryTalent: {
				title: "Choisir le Talent d’Ascendance de niveau 1",
				packId: "relis.progression-ancestry-talents",
				path: "talents.ancestryTalent",
				predicate: (entry) => eligibleInitialTalent(this.draft, entry, "ancestry")
			},
			profileTalent: {
				title: "Choisir le Talent de compétence du Profil",
				packId: "relis.progression-skill-talents",
				path: "talents.profileTalent",
				predicate: (entry) => eligibleInitialTalent(this.draft, entry, "profile")
			},
			primaryTalent: {
				title: "Choisir le Talent de Spécialisation Principale",
				packId: "relis.progression-specialization-talents",
				path: "talents.primaryTalent",
				predicate: (entry) => eligibleInitialTalent(this.draft, entry, "primary")
			},
			secondaryTalent: {
				title: "Ajouter un Talent de Spécialisation secondaire",
				packId: "relis.progression-specialization-talents",
				path: "talents.secondaryTalents",
				multiple: true,
				predicate: (entry) => {
					const specializationId = String(entry.catalog.specializationRef?.relisId ?? "");
					const allowed = eligibleInitialTalent(this.draft, entry, "secondary");
					const alreadyFilled = this.draft.talents.secondaryTalents.some((talent) => talent.catalog.specializationRef?.relisId === specializationId);
					return entry.level === 1 && allowed && !alreadyFilled;
				}
			},
			post: {
				title: "Choisir le Poste principal",
				packId: "relis.creation-posts",
				path: "assignments.primaryPost",
				predicate: (entry) => entry.catalog.postTier === "primary"
			},
			secondaryPost: {
				title: "Ajouter un Poste secondaire",
				packId: "relis.creation-posts",
				path: "assignments.secondaryPosts",
				multiple: true,
				maximum: 1,
				predicate: (entry) => entry.catalog.postTier === "secondary"
			},
			purchasedEquipment: {
				title: "Acheter un objet de niveau 1 ou inférieur",
				packIds: MATERIAL_PACK_IDS,
				path: "resources.purchasedEquipment",
				multiple: true,
				predicate: atCreation
			}
		}[kind];
		if (!configuration) return;
		const current = configuration.path.split(".").reduce((value, key) => value[key], this.draft);
		if (configuration.multiple && configuration.maximum !== void 0 && Array.from(current ?? []).length >= configuration.maximum) throw new Error(`Ce choix est limité à ${configuration.maximum} sélection${configuration.maximum > 1 ? "s" : ""}.`);
		const selected = configuration.multiple ? Array.from(current ?? []).map((entry) => entry.relisId) : current?.relisId ? [current.relisId] : [];
		let pending = [];
		const pickerOptions = {
			title: configuration.title,
			selectedRelisIds: selected,
			...configuration.predicate ? { predicate: configuration.predicate } : {}
		};
		if (kind === "purchasedEquipment") {
			pickerOptions.budget = remainingPhysicalCredits(this.draft);
			const plan = equipmentPlan(this.draft);
			pickerOptions.owned = /* @__PURE__ */ new Map();
			for (const l of plan.all) pickerOptions.owned.set(l.relisId, (pickerOptions.owned.get(l.relisId) ?? 0) + l.quantity);
			pickerOptions.loadPreview = (grams) => {
				const preview = carriedMass([{
					id: "preview",
					name: "Panier",
					type: "equipment",
					system: { physical: {
						unit: "count",
						quantity: 1,
						massEach: plan.total.mass + grams / 1e3
					} }
				}], {
					id: "primary",
					carrying: this.draft.body.ancestry?.catalog.carrying
				});
				return "Charge prévue " + preview.mass.toLocaleString("fr-FR", { maximumFractionDigits: 6 }) + " kg · " + (plan.total.missing ? "Charge incomplète" : preview.status);
			};
			pickerOptions.onOrder = (rows) => {
				pending = rows;
			};
			pickerOptions.selectedRelisIds = [];
			pickerOptions.quantities = new Map(this.draft.resources.purchasedEquipment.map((x) => [x.relisId, purchaseQuantity(x)]));
		}
		if (configuration.packIds) pickerOptions.packIds = configuration.packIds;
		else if (configuration.packId) pickerOptions.packId = configuration.packId;
		else throw new Error("Aucun catalogue n’est configuré pour ce choix.");
		const choice = await openCatalogPicker(pickerOptions);
		if (!choice) return;
		ensureCurrent();
		if (kind === "purchasedEquipment") {
			if (!pending.length || pending[0]?.selection.relisId !== choice.relisId) throw Error("Sélection d’achat incomplète.");
			const previous = this.draft.resources.purchasedEquipment;
			const next = mergeOrder(previous, pending, remainingPhysicalCredits(this.draft));
			setDraftValue(this.draft, configuration.path, next);
			try {
				await this.save();
			} catch (error) {
				this.draft.resources.purchasedEquipment = previous;
				throw error;
			}
			await this.render({ force: true });
			return;
		}
		if (configuration.predicate && !configuration.predicate(choice)) throw Error("Ce choix n’est plus admissible.");
		const automaticDrawbacks = [];
		if (kind === "ancestry") {
			for (const automatic of choice.catalog.automaticDrawbacks ?? []) {
				const [drawback] = await loadCatalogSelections("relis.creation-drawbacks", (entry) => entry.relisId === automatic.relisId);
				if (!drawback) throw new Error(`Le Handicap automatique ${String(automatic.label ?? "de cette Ascendance")} est introuvable.`);
				drawback.catalog.selectedValue = Number(automatic.selectedValue);
				drawback.catalog.creationAutomatic = true;
				automaticDrawbacks.push(drawback);
			}
			ensureCurrent();
		}
		const proposed = clone(this.draft);
		setDraftValue(proposed, configuration.path, configuration.multiple ? [...Array.from(current ?? []), choice] : choice);
		if (kind === "ancestry") {
			proposed.body.nature = String(choice.catalog.bodyNature ?? "biological");
			proposed.body.ancestryProfileId = "";
			proposed.resources.energyProfileId = "";
			proposed.profile.drawbacks = proposed.profile.drawbacks.filter((entry) => entry.catalog.creationAutomatic !== true);
			proposed.profile.drawbacks.push(...automaticDrawbacks);
		}
		await this.applyChange(proposed);
	}
	async applyChange(next) {
		const previous = this.draft, revision = previous.revision;
		reconcileCreationChoices(next);
		const after = new Set(draftSelections(next).map((x) => x.relisId));
		const lost = draftSelections(previous).filter((x) => !after.has(x.relisId)).map((x) => x.name);
		if (previous.talents.ancestrySkill && previous.talents.ancestrySkill !== next.talents.ancestrySkill) lost.push("Qualification d’Ascendance — " + SKILL_DEFINITIONS[previous.talents.ancestrySkill][0]);
		const sources = activeGrants(next);
		for (const g of activeGrants(previous)) if (g.chosen && !sources.some((x) => x.id === g.id)) lost.push(g.label + " — " + g.chosen.summary);
		for (const field of [
			"profileChoices",
			"pathChoices",
			"freeChoices",
			"favorites"
		]) for (const key of previous.skills[field]) if (!next.skills[field].includes(key)) lost.push((field === "favorites" ? "Favori" : "Choix de compétence") + " — " + SKILL_DEFINITIONS[key][0]);
		for (const k of [
			...previous.body.ancestryAttributeChoices.filter((x) => !next.body.ancestryAttributeChoices.includes(x)),
			...previous.profile.profileAttributeChoices.filter((x) => !next.profile.profileAttributeChoices.includes(x)),
			previous.attributes.pathAttribute && !next.attributes.pathAttribute ? previous.attributes.pathAttribute : "",
			previous.profile.profilePenalty && !next.profile.profilePenalty ? previous.profile.profilePenalty : ""
		]) if (k) lost.push("Attribut — " + ATTRIBUTE_LABELS[k]);
		const oldBalance = remainingPhysicalCredits(previous), newBalance = remainingPhysicalCredits(next);
		if (lost.length || oldBalance !== newBalance) {
			const summary = document.createElement("div");
			for (const label of lost) {
				const line = document.createElement("p");
				line.textContent = "Retrait · " + label;
				summary.append(line);
			}
			const totals = document.createElement("p");
			totals.textContent = "Solde " + oldBalance + " → " + newBalance + " crédits. Masse " + equipmentPlan(previous).total.mass + " → " + equipmentPlan(next).total.mass + " kg. Les achats indépendants sont conservés. En cas de dépassement, choisissez les retraits avant finalisation.";
			summary.append(totals);
			if (!await foundry.applications.api.DialogV2.confirm({
				window: { title: "Confirmer les conséquences du changement" },
				content: summary.outerHTML,
				yes: { label: "Confirmer" },
				no: { label: "Annuler" },
				modal: true,
				rejectClose: false
			})) {
				await this.render({ force: true });
				return;
			}
		}
		if (this.draft !== previous || previous.revision !== revision || !this.element?.isConnected) throw Error("Le brouillon a changé. Vérifiez à nouveau vos choix.");
		this.draft = next;
		try {
			await this.save();
		} catch (error) {
			if (this.draft === next) this.draft = previous;
			await this.render({ force: true });
			throw error;
		}
		await this.render({ force: true });
	}
	pendingSave = Promise.resolve();
	save() {
		const next = this.pendingSave.then(() => this.persist());
		this.pendingSave = next.catch(() => {});
		return next;
	}
	async persist() {
		if (!needsImprovised(this.draft)) await withdrawTool(this.draft);
		const knownSkills = new Set(qualifiedSkillKeys(this.draft));
		this.draft.skills.favorites = this.draft.skills.favorites.filter((key) => knownSkills.has(key));
		const active = activeGrants(this.draft);
		for (const id of Object.keys(this.narrowed)) if (!active.some((g) => g.id === id)) delete this.narrowed[id];
		this.draft.resources.equipmentPending = active.some((g) => !g.chosen);
		for (const [id, value] of Object.entries(this.draft.resources.grantChoices ?? {})) if (!active.some((g) => g.id === id && g.options.includes(value))) {
			delete this.draft.resources.grantChoices[id];
			ui.notifications.warn("Dotation à revoir après changement de source · " + (grants.find((g) => g.id === id)?.label ?? "ancienne sélection"));
		}
		const drafts = await readDrafts();
		drafts[this.draft.id] = clone(this.draft);
		await writeDrafts(drafts);
	}
	async saveAndRender() {
		await this.save();
		await this.render({ force: true });
	}
};
async function openCharacterCreationAssistant() {
	const drafts = await readDrafts();
	const latest = Object.values(drafts).filter((entry) => !entry.completedActorUuid).sort((left, right) => right.updatedAt - left.updatedAt)[0];
	const id = latest?.id ?? draftId();
	const draft = normalizeCharacterDraft(latest ?? createCharacterDraft(id), id, game.user?.id ?? "");
	const recalculated = repriceCart(draft.resources.purchasedEquipment);
	if (recalculated.length) ui.notifications.warn("Panier recalculé aux prix unitaires, sans accessoires implicites. Vérifiez vos achats avant validation · " + recalculated.join(", ") + " · solde " + remainingPhysicalCredits(draft) + " cr");
	drafts[id] = draft;
	await writeDrafts(drafts);
	new RelisCharacterCreationAssistant(draft).render(true);
}
// src/hooks/character-creation.ts
function registerCharacterCreationHooks() {
	Hooks.on("renderActorDirectory", (_application, element) => {
		const root = element instanceof HTMLElement ? element : element?.[0];
		if (!root || root.querySelector("[data-relis-create-character]")) return;
		if (!game.user?.isGM && !game.user?.can?.("ACTOR_CREATE")) return;
		const button = document.createElement("button");
		button.type = "button";
		button.dataset.relisCreateCharacter = "true";
		button.className = "relis-directory-create";
		button.innerHTML = "<i class=\"fa-solid fa-wand-magic-sparkles\" aria-hidden=\"true\"></i> Créer un personnage RE:LIS";
		button.addEventListener("click", () => {
			openCharacterCreationAssistant();
		});
		(root.querySelector(".directory-header .header-actions") ?? root.querySelector(".directory-header") ?? root).append(button);
	});
}
// src/hooks/integrity.ts
function registerIntegrityHooks() {
	Hooks.on("preUpdateActor", (actor, change) => {
		if (!["character", "npc"].includes(actor.type)) return;
		constrainHitPointUpdate({
			current: Number(actor.system.health?.hitPoints?.current ?? 0),
			maximum: Number(actor.system.health?.hitPoints?.maximum ?? 1)
		}, change);
		constrainStressUpdate(Number(actor.system.health?.stress?.current ?? 0), 10 + Number(actor.system.derived?.attributes?.willpower ?? 0), change);
	});
}
// src/data/material-migration.ts
function normalized(value) {
	return String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase().replace(/[^a-z0-9+]+/g, " ").trim();
}
function idFor(value, registry, aliases = {}) {
	const raw = String(value ?? "").trim();
	if (!raw) return "";
	if (Object.hasOwn(registry, raw)) return raw;
	const key = normalized(raw);
	if (aliases[key] && Object.hasOwn(registry, aliases[key])) return aliases[key];
	return Object.entries(registry).find(([, label]) => normalized(label) === key)?.[0] ?? "";
}
function idsFor(values, registry, aliases = {}) {
	if (!Array.isArray(values)) return [];
	return [...new Set(values.map((value) => idFor(value, registry, aliases) || String(value).trim()).filter(Boolean))];
}
var FAMILY_ALIASES = {
	"melee courante": "improvisedMelee",
	"melee improvisee": "improvisedMelee",
	"arme improvisee": "improvisedMelee",
	"melee martiale": "martialTechnoBlade",
	"techno lame": "martialTechnoBlade",
	"techno lames": "martialTechnoBlade",
	"arme de poing": "handgun",
	"armes de poing": "handgun",
	pistolet: "handgun",
	"arme longue": "physicalLongGun",
	"armes longues physiques": "physicalLongGun",
	"arme longue energetique": "energyLongGun",
	"armes longues energetiques": "energyLongGun",
	arc: "bowCrossbowThrown",
	arbalete: "bowCrossbowThrown",
	"arme lancee": "bowCrossbowThrown",
	"arme lourde": "heavyLauncher",
	lanceur: "heavyLauncher",
	"arme naturelle": "naturalSpecial"
};
var SKILL_ALIASES = {
	melee: "melee",
	tir: "shooting",
	shooting: "shooting",
	"armes lourdes": "heavyWeapons",
	heavyweapons: "heavyWeapons"
};
var ATTRIBUTE_ALIASES = {
	force: "force",
	dexterite: "dexterity",
	dexterity: "dexterity",
	technologie: "technology",
	technology: "technology",
	"maitrise magique": "magicMastery",
	magicmastery: "magicMastery"
};
var CADENCE_ALIASES = {
	"coup par coup": "single",
	simple: "single",
	"semi automatique": "sequential",
	rafale: "burst",
	automatique: "automatic",
	continu: "continuous",
	salve: "volley"
};
var MODE_ALIASES = {
	"tir simple": "single",
	salve: "volley",
	rafale: "burst",
	automatique: "automatic",
	suppression: "suppression",
	"vider le chargeur": "emptyMagazine"
};
function migrateWeapon(system) {
	const profile = system.weaponProfile ??= {};
	profile.familyId ||= idFor(profile.family, WEAPON_FAMILIES, FAMILY_ALIASES);
	profile.skillId ||= idFor(profile.skillKey, WEAPON_SKILLS, SKILL_ALIASES);
	profile.attributeId ||= idFor(profile.attributeKey, WEAPON_ATTRIBUTES, ATTRIBUTE_ALIASES);
	profile.cadenceId ||= idFor(profile.cadence, FIRE_CADENCES, CADENCE_ALIASES);
	profile.chamberingId ||= idFor(profile.chamberId, CHAMBERINGS);
	profile.pressureClassId ||= idFor(profile.pressureClass, PRESSURE_CLASSES);
	profile.feedInterfaceId ||= idFor(profile.feedInterface, FEED_INTERFACES);
	if (profile.familyId) profile.family = profile.familyId;
	if (profile.skillId) profile.skillKey = profile.skillId;
	if (profile.attributeId) profile.attributeKey = profile.attributeId;
	if (profile.cadenceId) profile.cadence = profile.cadenceId;
	if (profile.chamberingId) profile.chamberId = profile.chamberingId;
	if (profile.pressureClassId) profile.pressureClass = profile.pressureClassId;
	if (profile.feedInterfaceId) profile.feedInterface = profile.feedInterfaceId;
	profile.modeIds = profile.modeIds?.length ? profile.modeIds : idsFor(profile.modes, FIRE_MODES, MODE_ALIASES);
	profile.signatureIds = profile.signatureIds?.length ? profile.signatureIds : idsFor(profile.signatures, SIGNATURE_TAGS);
	if (!profile.ammunitionFamilyIds?.length && (profile.familyId === "energyLongGun" || profile.familyId === "martialTechnoBlade" && profile.technoBladeVariant)) profile.ammunitionFamilyIds = [...allowedAmmunitionFamilies(profile.familyId, String(profile.technoBladeVariant ?? ""))];
	profile.damageTypes = idsFor(profile.damageTypes, DAMAGE_TYPES);
	profile.damageSources = idsFor(profile.damageSources, DAMAGE_SOURCES);
	if (!profile.handsMode && profile.handsRequired != null) {
		const hands = Number(profile.handsRequired);
		profile.handsMode = hands === 0 ? "natural" : hands === 2 ? "two" : profile.handsFlexible ? "versatile" : hands === 1 ? "one" : "";
	}
	const legacyConsumption = Number(profile.consumption);
	const hasLegacyConsumption = Number.isFinite(legacyConsumption) && legacyConsumption > 0;
	if (hasLegacyConsumption && [
		"chamber",
		"internal",
		"detachable"
	].includes(profile.feedKind) && profile.ammunitionConsumption?.single == null) (profile.ammunitionConsumption ??= {}).single = legacyConsumption;
	if (hasLegacyConsumption && profile.feedKind === "energy" && profile.energyConsumption?.single == null) (profile.energyConsumption ??= {}).single = legacyConsumption;
	if (profile.feedKind === "internal" && profile.internalCapacity == null && Number(profile.capacity) > 0) profile.internalCapacity = Number(profile.capacity);
}
function migrateEnergy(system) {
	const profile = system.energyProfile;
	if (!profile) return;
	profile.formatId ||= idFor(profile.format, BATTERY_FORMATS);
	profile.powerClassId ||= idFor(profile.powerClass, POWER_CLASSES);
	profile.technologyId ||= idFor(profile.technology, TECHNOLOGIES);
	profile.signatureId ||= idFor(profile.signature, ACOUSTIC_SIGNATURES);
	if (profile.formatId) profile.format = profile.formatId;
	if (profile.powerClassId) profile.powerClass = profile.powerClassId;
	if (profile.technologyId) profile.technology = profile.technologyId;
	if (profile.signatureId) profile.signature = profile.signatureId;
	if (profile.kind === "pranaCrystal") {
		profile.interfaceId ||= "crystalSocket";
		profile.technologyId ||= "pranaCrystal";
		profile.technology = profile.technologyId;
	}
}
function migrateEquipment(system) {
	const profile = system.physical?.equipmentProfile;
	if (!profile) return;
	profile.technologyId ||= idFor(profile.technology, TECHNOLOGIES);
	profile.technicalSizeId ||= idFor(profile.technicalSize, TECHNICAL_SIZES);
	profile.interfaceIds = idsFor(profile.interfaceIds, FEED_INTERFACES);
	profile.compatibleInterfaces = idsFor(profile.compatibleInterfaces, FEED_INTERFACES);
	profile.compatibleSizes = idsFor(profile.compatibleSizes, TECHNICAL_SIZES);
	profile.compatibleTechnologies = idsFor(profile.compatibleTechnologies, TECHNOLOGIES);
	if (profile.technologyId) profile.technology = profile.technologyId;
	if (profile.technicalSizeId) profile.technicalSize = profile.technicalSizeId;
}
function migrateAmmunition(system) {
	const profile = system.ammunitionProfile;
	if (!profile) return;
	profile.familyId ||= idFor(profile.family, AMMUNITION_FAMILIES);
	profile.chamberingId ||= idFor(profile.chamberId, CHAMBERINGS);
	profile.pressureClassId ||= idFor(profile.pressureClass, PRESSURE_CLASSES);
	profile.feedInterfaceIds = profile.feedInterfaceIds?.length ? profile.feedInterfaceIds : idsFor(profile.feedInterfaces, FEED_INTERFACES);
	profile.damageTypes = idsFor(profile.damageTypes, DAMAGE_TYPES);
	profile.damageSources = idsFor(profile.damageSources, DAMAGE_SOURCES);
	profile.signatureModifiers = idsFor(profile.signatureModifiers, SIGNATURE_TAGS);
	if (profile.familyId) profile.family = profile.familyId;
	if (profile.chamberingId) profile.chamberId = profile.chamberingId;
	if (profile.pressureClassId) profile.pressureClass = profile.pressureClassId;
	if (profile.feedInterfaceIds?.length) profile.feedInterfaces = [...profile.feedInterfaceIds];
}
/** Convertit uniquement les anciennes valeurs reconnues sans rien inventer. */
function migrateMaterialSystem(system, itemType) {
	if (itemType === "weapon") migrateWeapon(system);
	if (itemType === "ammunition") migrateAmmunition(system);
	migrateEnergy(system);
	migrateEquipment(system);
	return system;
}
// src/hooks/items.ts
function sourceUuid(data, options) {
	const candidates = [
		options.sourceUuid,
		options.sourceId,
		data._stats?.compendiumSource,
		data.flags?.core?.sourceId
	];
	return String(candidates.find((candidate) => typeof candidate === "string") ?? "");
}
function prepareItemCreation(item, data, options = {}) {
	const physical = isPhysicalItemType(item.type);
	const incomingSystem = data.system ?? {};
	const incomingId = String(incomingSystem.meta?.relisId ?? "");
	const inferredSourceUuid = sourceUuid(data, options);
	const isOwnedCopy = Boolean(item.parent && incomingId);
	const isImportedCopy = Boolean(inferredSourceUuid && incomingId);
	if (options.relisInventoryOperation) {
		item.updateSource({ system: migrateMaterialSystem(normalizeItemSystemForType(item.system ?? incomingSystem, item.type), item.type) });
		return;
	}
	if (isOwnedCopy || isImportedCopy) {
		item.updateSource({ system: migrateMaterialSystem(buildOwnedItemSystem(incomingSystem, inferredSourceUuid, String(data.name ?? item.name), String(data.type ?? item.type), physical), item.type) });
		return;
	}
	item.updateSource({ system: migrateMaterialSystem(normalizeItemSystemForType(item.system ?? incomingSystem, item.type), item.type) });
}
/** Embedded equipment state changes must use the same previewed service. */
function protectEquipmentUpdate(item, change, options = {}) {
	if (isPhysicalItemType(item.type) && !options.relisMigration) {
		const prefix = "system.physical.equipmentProfile";
		const paths = changedPaths(change);
		if (paths.some((path) => path === prefix || path.startsWith(prefix + "."))) {
			const before = item.system.physical?.equipmentProfile ?? {};
			const after = JSON.parse(JSON.stringify(requestedValue(change, prefix, before)));
			for (const key of [
				"slotCosts",
				"wearForm",
				"bodySlots",
				"functionalCategory",
				"piercingLocation",
				"ornamental",
				"shieldHands",
				"family",
				"sizes",
				"natures",
				"hostTypes",
				"requiredSlots",
				"providedSlots",
				"installable",
				"ordinaryLiquid",
				"duration",
				"slot",
				"slotsConfigured"
			]) after[key] = requestedValue(change, `${prefix}.${key}`, after[key]);
			for (const path of paths.filter((path) => path.startsWith(prefix + "."))) {
				const keys = path.slice(33).split(".");
				if (keys.some((key) => [
					"__proto__",
					"prototype",
					"constructor"
				].includes(key))) return false;
				const value = requestedValue(change, path, void 0);
				if (value === void 0) continue;
				let current = after;
				for (const key of keys.slice(0, -1)) current = current[key] ??= {};
				current[keys.at(-1)] = JSON.parse(JSON.stringify(value));
			}
			try {
				assertProfilePermission(before, after, Boolean(game.user?.isGM));
				const errors = slotProfileErrors(after, item.type);
				if (errors.length) throw new Error(errors.join(" "));
			} catch (error) {
				ui.notifications.warn(error instanceof Error ? error.message : "Profil refusé.");
				return false;
			}
		}
	}
	if (!item.parent || !isPhysicalItemType(item.type) || options.relisInventoryOperation || options.relisMigration) return;
	if (item.parent.flags?.relis?.equipmentRecovery) {
		ui.notifications.warn("Restaurer d’abord l’opération matérielle ou d’équipement interrompue.");
		return false;
	}
	const paths = changedPaths(change);
	const protectedPaths = [
		"equipState",
		"bodyId",
		"hands",
		"hostRef"
	].map((key) => "system.physical." + key);
	if (paths.some((path) => protectedPaths.some((key) => path === key || path.startsWith(key + ".")))) {
		ui.notifications.warn("Changer l’état d’équipement depuis l’inventaire de l’Actor.");
		return false;
	}
	if ([
		"readied",
		"equipped",
		"installed"
	].includes(item.system.physical?.equipState)) {
		if (paths.some((path) => path === "system.physical.locationKey" || path.startsWith("system.physical.containerRef"))) {
			ui.notifications.warn("Ranger ou détacher l’objet avant de modifier directement son emplacement.");
			return false;
		}
		const quantity = requestedValue(change, "system.physical.quantity", item.system.physical.quantity);
		const unit = requestedValue(change, "system.physical.unit", item.system.physical.unit);
		if (Number(quantity) !== 1 || unit !== "count") {
			ui.notifications.warn("Ranger ou détacher l’objet avant de modifier sa quantité ou son unité.");
			return false;
		}
	}
}
function changedPaths(value, prefix = "", output = []) {
	if (!value || typeof value !== "object" || Array.isArray(value)) {
		if (prefix) output.push(prefix);
		return output;
	}
	for (const [key, child] of Object.entries(value)) {
		if (key.includes(".")) {
			output.push(prefix ? `${prefix}.${key}` : key);
			continue;
		}
		changedPaths(child, prefix ? `${prefix}.${key}` : key, output);
	}
	return output;
}
function requestedValue(change, path, fallback) {
	if (Object.hasOwn(change, path)) return change[path];
	let current = change;
	for (const part of path.split(".")) {
		if (!current || typeof current !== "object" || !Object.hasOwn(current, part)) return fallback;
		current = current[part];
	}
	return current;
}
function setRequestedValue(change, path, value) {
	if (Object.hasOwn(change, path)) {
		change[path] = value;
		return;
	}
	const parts = path.split(".");
	let current = change;
	for (const part of parts.slice(0, -1)) {
		if (!current || typeof current !== "object" || !Object.hasOwn(current, part)) {
			change[path] = value;
			return;
		}
		current = current[part];
	}
	current[parts.at(-1)] = value;
}
function constrainPhysicalItemUpdate(item, change) {
	if (!isPhysicalItemType(item.type)) return;
	const currentUnit = String(item.system.physical?.unit ?? "count");
	const unit = String(requestedValue(change, "system.physical.unit", currentUnit));
	const currentQuantity = Number(item.system.physical?.quantity ?? 1);
	const quantity = Number(requestedValue(change, "system.physical.quantity", currentQuantity));
	if (unit === "count" && Number.isFinite(quantity) && !Number.isInteger(quantity)) setRequestedValue(change, "system.physical.quantity", Math.max(0, Math.trunc(quantity)));
	const currentContainer = String(item.system.physical?.containerRef?.relisId ?? item.system.physical?.containerRef?.uuid ?? "");
	const requestedLocation = requestedValue(change, "system.physical.locationKey", item.system.physical?.locationKey ?? "");
	if ((Object.hasOwn(change, "system.physical.locationKey") || Boolean(change.system?.physical && "locationKey" in change.system.physical)) && String(requestedLocation ?? "").trim() && currentContainer) setRequestedValue(change, "system.physical.containerRef", initialReference());
}
function preventUnsafeContainerDeletion(item, options = {}) {
	if (item.parent && !options.relisInventoryOperation) {
		if (Array.from(item.parent.items ?? []).filter((entry) => entry.system.physical?.hostRef?.uuid === item.uuid && Boolean(item.uuid)).length || item.system.physical?.hostRef?.uuid) {
			ui.notifications.warn("Détacher les installations avant de supprimer cet objet.");
			return false;
		}
	}
	if (item.type !== "container" || !item.parent || options.relisInventoryOperation) return;
	const relisId = String(item.system.meta?.relisId ?? "");
	const uuid = String(item.uuid ?? "");
	const contents = Array.from(item.parent.items ?? []).filter((candidate) => {
		const reference = candidate.system.physical?.containerRef;
		return candidate.id !== item.id && (relisId && String(reference?.relisId ?? "") === relisId || uuid && String(reference?.uuid ?? "") === uuid);
	});
	if (contents.length === 0) return;
	ui.notifications.warn(`Suppression refusée : ${item.name} contient encore ${contents.length} ligne(s). Déplacez ou transférez son contenu.`);
	return false;
}
function trackLocalItemUpdate(item, change, options = {}) {
	if (!item.parent || options.relisMigration || options.relisProvenance) return;
	const paths = changedPaths(change).filter((path) => (path === "name" || path === "img" || path.startsWith("system.")) && !path.startsWith("system.meta.") && !path.startsWith("system.provenance.") && !path.startsWith("system.derived."));
	if (paths.length === 0) return;
	const existing = Array.from(item.system.provenance?.manualOverrides ?? [], String);
	change["system.provenance.localRevision"] = Math.max(0, Math.trunc(Number(item.system.provenance?.localRevision ?? 0))) + 1;
	change["system.provenance.manualOverrides"] = Array.from(/* @__PURE__ */ new Set([...existing, ...paths])).sort();
	if (item.system.meta?.sourceRef?.relisId) change["system.provenance.upgradeState"] = "locallyModified";
}
function worldItems() {
	const result = /* @__PURE__ */ new Set();
	for (const item of Array.from(game.items?.contents ?? game.items ?? [])) result.add(item);
	for (const actor of Array.from(game.actors?.contents ?? game.actors ?? [])) for (const item of Array.from(actor.items ?? [])) result.add(item);
	return Array.from(result);
}
async function migrateItemCore() {
	if (!game.user?.isGM) return 0;
	const migrationId = `10-E4-P-schema-7`;
	if ((game.settings.get("relis", "migrations.state") ?? {}).lastMigrationId === migrationId) return 0;
	const items = worldItems();
	for (const item of items) {
		const source = item.toObject(true).system ?? item.system ?? {};
		await item.update({ system: migrateMaterialSystem(normalizeItemSystemForType(source, item.type), item.type) }, { relisMigration: true });
	}
	await game.settings.set(SYSTEM_ID, "migrations.state", {
		packageVersion: PACKAGE_VERSION,
		state: "completed",
		lastMigrationId: migrationId,
		errors: []
	});
	console.log(`RE:LIS | Migration 10-E4-P : ${items.length} Item(s) contrôlé(s).`);
	return items.length;
}
function registerItemHooks() {
	Hooks.on("preCreateItem", prepareItemCreation);
	Hooks.on("preDeleteItem", preventUnsafeContainerDeletion);
	Hooks.on("preUpdateItem", (item, change, options) => {
		if (protectEquipmentUpdate(item, change, options) === false) return false;
		constrainPhysicalItemUpdate(item, change);
		trackLocalItemUpdate(item, change, options);
	});
}
// src/settings.ts
var WORLD_SETTINGS = [
	{
		key: "automation.level",
		scope: "world",
		config: true,
		type: String,
		default: "assisted",
		choices: {
			advisory: "Conseil",
			assisted: "Assisté",
			boundedAutomatic: "Automatique borné"
		}
	},
	{
		key: "operations.confirmSensitive",
		scope: "world",
		config: false,
		type: Boolean,
		default: true
	},
	{
		key: "operations.allowPlayerRequests",
		scope: "world",
		config: false,
		type: Boolean,
		default: true
	},
	{
		key: "assistants.persistDrafts",
		scope: "world",
		config: false,
		type: Boolean,
		default: true
	},
	{
		key: "assistants.retentionDays",
		scope: "world",
		config: false,
		type: Number,
		default: 30
	},
	{
		key: "generators.implicitLocks",
		scope: "world",
		config: false,
		type: Boolean,
		default: true
	},
	{
		key: "macros.allowScriptMacros",
		scope: "world",
		config: false,
		type: Boolean,
		default: false
	},
	{
		key: "imports.allowPlayerBundles",
		scope: "world",
		config: false,
		type: Boolean,
		default: false
	},
	{
		key: "notifications.persistWarnings",
		scope: "world",
		config: false,
		type: Boolean,
		default: true
	},
	{
		key: "adapters.policy",
		scope: "world",
		config: false,
		type: String,
		default: "disabled"
	},
	{
		key: "diagnostics.enabled",
		scope: "world",
		config: false,
		type: Boolean,
		default: false
	},
	{
		key: "diagnostics.logLevel",
		scope: "world",
		config: false,
		type: String,
		default: "warning"
	}
];
var USER_SETTINGS = [
	{
		key: "xirea.adviceLevel",
		scope: "user",
		config: true,
		type: String,
		default: "contextual",
		choices: {
			silent: "Silencieux",
			contextual: "Contextuel",
			detailed: "Détaillé"
		}
	},
	{
		key: "ui.defaultDashboard",
		scope: "user",
		config: false,
		type: String,
		default: "personal"
	},
	{
		key: "notifications.verbosity",
		scope: "user",
		config: false,
		type: String,
		default: "normal"
	},
	{
		key: "operations.confirmRoutine",
		scope: "user",
		config: false,
		type: Boolean,
		default: true
	},
	{
		key: "browsers.viewMode",
		scope: "user",
		config: false,
		type: String,
		default: "list"
	},
	{
		key: "browsers.rememberFilters",
		scope: "user",
		config: false,
		type: Boolean,
		default: true
	},
	{
		key: "search.includeCompendiums",
		scope: "user",
		config: false,
		type: Boolean,
		default: true
	},
	{
		key: "chat.expandRollDetails",
		scope: "user",
		config: false,
		type: Boolean,
		default: false
	}
];
var CLIENT_SETTINGS = [
	{
		key: "ui.density",
		scope: "client",
		config: true,
		type: String,
		default: "comfortable",
		choices: {
			comfortable: "Confortable",
			compact: "Compacte"
		}
	},
	{
		key: "ui.textScale",
		scope: "client",
		config: true,
		type: Number,
		default: 1
	},
	{
		key: "ui.highContrast",
		scope: "client",
		config: true,
		type: Boolean,
		default: false
	},
	{
		key: "ui.reduceMotion",
		scope: "client",
		config: true,
		type: Boolean,
		default: globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
	},
	{
		key: "ui.soundCues",
		scope: "client",
		config: false,
		type: Boolean,
		default: true
	},
	{
		key: "ui.restoreWindows",
		scope: "client",
		config: false,
		type: Boolean,
		default: true
	},
	{
		key: "performance.listVirtualization",
		scope: "client",
		config: false,
		type: String,
		default: "auto"
	},
	{
		key: "media.autoplayAudio",
		scope: "client",
		config: false,
		type: Boolean,
		default: false
	}
];
var HIDDEN_SETTINGS = [
	{
		key: "versions.schema",
		scope: "world",
		config: false,
		type: String,
		default: "7"
	},
	{
		key: "versions.rules",
		scope: "world",
		config: false,
		type: String,
		default: RULES_VERSION
	},
	{
		key: "versions.content",
		scope: "world",
		config: false,
		type: String,
		default: CONTENT_VERSION
	},
	{
		key: "migrations.state",
		scope: "world",
		config: false,
		type: Object,
		default: {
			packageVersion: PACKAGE_VERSION,
			state: "idle",
			lastMigrationId: null,
			errors: []
		}
	}
];
var SETTING_DEFINITIONS = [
	...WORLD_SETTINGS,
	...USER_SETTINGS,
	...CLIENT_SETTINGS,
	...HIDDEN_SETTINGS
];
function registerSettings() {
	for (const definition of SETTING_DEFINITIONS) game.settings.register(SYSTEM_ID, definition.key, {
		name: `RE:LIS — ${definition.key}`,
		hint: `Paramètre initial gelé par 10-B11 : ${definition.key}`,
		scope: definition.scope,
		config: definition.config,
		type: definition.type,
		default: definition.default,
		...definition.choices ? { choices: definition.choices } : {}
	});
}
// src/services/inventory.ts
var activeLocks = /* @__PURE__ */ new Set();
function ownedItems(actor) {
	const collection = actor.items?.contents ?? actor.items;
	if (typeof collection?.values === "function") return Array.from(collection.values());
	return Array.from(collection ?? []);
}
function itemSnapshot$1(item) {
	const source = item.toObject?.(true) ?? {};
	return {
		id: item.id,
		name: item.name,
		type: item.type,
		uuid: item.uuid,
		system: source.system ?? item.system ?? {},
		flags: source.flags ?? item.flags ?? {}
	};
}
function actorSnapshots(actor) {
	return ownedItems(actor).filter((item) => isPhysicalItemType(item.type)).map(itemSnapshot$1);
}
function operationId() {
	return `OP-INV-${createRelisId()}`;
}
function actorLockKey(actor) {
	return actor.uuid || String(actor.id ?? actor.name);
}
async function withActorLocks(actors, callback) {
	const keys = Array.from(new Set(actors.map(actorLockKey))).sort();
	if (keys.some((key) => activeLocks.has(key))) throw new Error("Une autre opération d’inventaire est déjà en cours.");
	for (const key of keys) activeLocks.add(key);
	try {
		return await callback();
	} finally {
		for (const key of keys) activeLocks.delete(key);
	}
}
function assertActorPermission(actor) {
	if (!game.user?.isGM && !actor.isOwner) throw new Error(`Vous ne pouvez pas modifier l’inventaire de ${actor.name}.`);
	if (actor.flags?.relis?.equipmentRecovery) throw new Error("Une opération matérielle ou d’équipement doit être récupérée par le MJ avant de poursuivre.");
}
function assertDetachedTree(actor, itemId) {
	const items = actorSnapshots(actor);
	if ([itemId, ...descendantIds(items, itemId)].some((id) => equipmentLinked(items, id))) throw new Error("Détachez les installations avant de déplacer ou échanger cet ensemble.");
}
function previewEquipment(actor, requests, assisted = false) {
	const body = Array.from(actor.system.bodies ?? []).find((entry) => entry.id === actor.system.activeBodyId);
	if (!body) throw new Error("Corps actif introuvable.");
	const snapshots = actorSnapshots(actor);
	return {
		...projectEquipment(snapshots, body, requests, assisted),
		fingerprint: JSON.stringify({
			snapshots,
			body
		}),
		body
	};
}
async function applyEquipment(actor, requests, fingerprint, assisted = false) {
	assertActorPermission(actor);
	await withActorLocks([actor], async () => {
		assertActorPermission(actor);
		const preview = previewEquipment(actor, requests, assisted);
		if (preview.fingerprint !== fingerprint) throw new Error("L’inventaire ou le corps a changé. Refaire l’aperçu.");
		if (!preview.updates.length) throw new Error(equipmentFailureMessage(preview));
		const before = preview.updates.map((update) => {
			const physical = itemById(actor, update._id).system.physical;
			const restored = { _id: update._id };
			for (const path of Object.keys(update).filter((key) => key !== "_id")) restored[path] = JSON.parse(JSON.stringify(physical[path.slice(16)] ?? (path.endsWith("Ref") ? initialReference() : path.endsWith("hands") ? 0 : "")));
			return restored;
		});
		await actor.update({ "flags.relis.equipmentRecovery": {
			before,
			at: Date.now()
		} });
		try {
			await actor.updateEmbeddedDocuments("Item", preview.updates, inventoryCreateOptions());
			await actor.update({ "flags.relis.equipmentRecovery": new foundry.data.operators.ForcedDeletion() });
		} catch (error) {
			try {
				await actor.updateEmbeddedDocuments("Item", before, inventoryCreateOptions());
				await actor.update({ "flags.relis.equipmentRecovery": new foundry.data.operators.ForcedDeletion() });
			} catch {
				throw new Error("Écriture interrompue : restauration MJ requise, sauvegarde conservée sur l’Actor.");
			}
			throw error;
		}
		await appendJournal(actor, journalEntry("equip", operationId(), preview.updates.map((entry) => entry._id), null));
	});
}
async function recoverEquipment(actor) {
	if (!game.user?.isGM) throw new Error("Récupération réservée au MJ.");
	await withActorLocks([actor], async () => {
		const before = actor.flags?.relis?.equipmentRecovery?.before;
		if (!Array.isArray(before)) throw new Error("Aucune sauvegarde à restaurer.");
		await actor.updateEmbeddedDocuments("Item", before, inventoryCreateOptions());
		await actor.update({ "flags.relis.equipmentRecovery": new foundry.data.operators.ForcedDeletion() });
	});
}
async function saveEquipmentOutfit(actor, slot, name) {
	assertActorPermission(actor);
	if (!Number.isInteger(slot) || slot < 0 || slot > 4 || !name.trim()) throw new Error("Ensemble invalide.");
	await withActorLocks([actor], async () => {
		const items = actorSnapshots(actor);
		const bodyId = String(actor.system.activeBodyId);
		const entries = items.filter((item) => equipmentBodyId(items, item) === bodyId).filter((item) => !["stored", "ground"].includes(equipmentState(item))).map((item) => ({
			itemId: item.id,
			state: equipmentState(item),
			hostId: items.find((host) => installedOn(item, host))?.id ?? ""
		}));
		const outfits = JSON.parse(JSON.stringify(Array.from(actor.system.outfits ?? [])));
		const id = `equipment-${slot + 1}`;
		const index = outfits.findIndex((outfit) => outfit.id === id);
		const value = {
			...index < 0 ? {} : outfits[index],
			id,
			sort: slot,
			name: name.trim(),
			bodyIds: [bodyId],
			equipmentEntries: entries,
			itemRefs: entries.map((entry) => {
				const item = items.find((candidate) => candidate.id === entry.itemId);
				return {
					...initialReference(),
					uuid: item.uuid,
					labelSnapshot: item.name,
					documentName: "Item",
					state: "resolved"
				};
			}),
			readiness: "incomplete"
		};
		if (index < 0) outfits.push(value);
		else outfits[index] = value;
		await actor.update({ "system.outfits": outfits });
	});
}
function itemById(actor, itemId) {
	const item = actor.items?.get?.(itemId);
	if (!item || !isPhysicalItemType(item.type)) throw new Error("Item physique introuvable dans cet inventaire.");
	return item;
}
function containerReference(item) {
	return initialReference({
		relisId: String(item.system.meta?.relisId ?? ""),
		uuid: item.uuid,
		documentName: "Item",
		type: "container",
		state: "resolved",
		labelSnapshot: item.name
	});
}
function itemReference(item) {
	return initialReference({
		relisId: String(item.system.meta?.relisId ?? ""),
		uuid: item.uuid,
		documentName: "Item",
		type: item.type,
		state: "resolved",
		labelSnapshot: item.name
	});
}
function referencedOwnedItem(actor, reference) {
	const relisId = String(reference?.relisId ?? "");
	const uuid = String(reference?.uuid ?? "");
	return ownedItems(actor).find((item) => relisId && String(item.system.meta?.relisId ?? "") === relisId || uuid && item.uuid === uuid) ?? null;
}
function transferFlag(item) {
	const value = item.flags?.relis?.inventoryTransfer;
	return value && typeof value === "object" ? value : null;
}
function assertAvailable(item) {
	if (transferFlag(item) && transferFlag(item)?.state !== "complete") throw new Error("Cet Item appartient à un échange en attente de récupération MJ.");
}
async function appendJournal(actor, entry) {
	const current = Array.from(actor.flags?.relis?.inventoryJournal ?? []);
	try {
		await actor.update({ "flags.relis.inventoryJournal": [...current.slice(-99), entry] });
	} catch (error) {
		console.warn("RE:LIS | Journal d’inventaire non écrit", error);
	}
}
function journalEntry(action, operation, itemIds, quantity, extra = {}) {
	return {
		operationId: operation,
		action,
		at: Date.now(),
		userId: String(game.user?.id ?? ""),
		itemIds,
		quantity,
		...extra
	};
}
function cloneItemData(item) {
	const data = item.toObject(true);
	delete data._id;
	data.system = JSON.parse(JSON.stringify(data.system ?? item.system ?? {}));
	data.flags = JSON.parse(JSON.stringify(data.flags ?? {}));
	return data;
}
function inventoryCreateOptions() {
	return {
		relisInventoryOperation: true,
		relisProvenance: true
	};
}
async function createInventoryItem(actor, name, type) {
	assertActorPermission(actor);
	if (!isPhysicalItemType(type)) throw new Error("Le type demandé n’appartient pas à l’inventaire physique.");
	const trimmedName = name.trim();
	if (!trimmedName) throw new Error("Le nom de l’Item est obligatoire.");
	return withActorLocks([actor], async () => {
		const operation = operationId();
		const [created] = await actor.createEmbeddedDocuments("Item", [{
			name: trimmedName,
			type
		}], inventoryCreateOptions());
		if (!created) throw new Error("Foundry n’a pas créé l’Item demandé.");
		await appendJournal(actor, journalEntry("create", operation, [String(created.id)], 1));
		return created;
	});
}
async function splitInventoryStack(actor, itemId, requested) {
	assertActorPermission(actor);
	return withActorLocks([actor], async () => {
		const source = itemById(actor, itemId);
		assertDetachedTree(actor, itemId);
		assertAvailable(source);
		const errors = validateStackSplit(itemSnapshot$1(source), requested);
		if (errors.length) throw new Error(errors.join(" "));
		const before = Number(source.system.physical.quantity);
		const after = before - requested;
		const operation = operationId();
		const data = cloneItemData(source);
		data.system.meta.relisId = createWorldItemId();
		data.system.meta.revision = 0;
		data.system.physical.quantity = requested;
		data.flags.relis ??= {};
		data.flags.relis.inventoryOperation = {
			operationId: operation,
			action: "split",
			state: "complete"
		};
		await source.update({ "system.physical.quantity": after }, inventoryCreateOptions());
		try {
			const [created] = await actor.createEmbeddedDocuments("Item", [data], inventoryCreateOptions());
			if (!created) throw new Error("La nouvelle pile n’a pas été créée.");
			await appendJournal(actor, journalEntry("split", operation, [source.id, String(created.id)], requested));
			return created;
		} catch (error) {
			await source.update({ "system.physical.quantity": before }, inventoryCreateOptions());
			throw error;
		}
	});
}
async function mergeInventoryStacks(actor, targetId, sourceId) {
	assertActorPermission(actor);
	await withActorLocks([actor], async () => {
		const target = itemById(actor, targetId);
		const source = itemById(actor, sourceId);
		assertDetachedTree(actor, targetId);
		assertDetachedTree(actor, sourceId);
		assertAvailable(target);
		assertAvailable(source);
		if (!canMergeStacks(itemSnapshot$1(target), itemSnapshot$1(source))) throw new Error("Ces piles diffèrent par leur source, leur lot, leur état, leurs charges ou leur emplacement.");
		const targetBefore = Number(target.system.physical.quantity);
		const sourceQuantity = Number(source.system.physical.quantity);
		const operation = operationId();
		await target.update({ "system.physical.quantity": targetBefore + sourceQuantity }, inventoryCreateOptions());
		try {
			await actor.deleteEmbeddedDocuments("Item", [source.id], inventoryCreateOptions());
		} catch (error) {
			await target.update({ "system.physical.quantity": targetBefore }, inventoryCreateOptions());
			throw error;
		}
		await appendJournal(actor, journalEntry("merge", operation, [target.id, source.id], sourceQuantity));
	});
}
function loadedPayloadQuantity(item) {
	return [item.system.weaponProfile, item.system.supplyProfile].reduce((total, profile) => total + [...Array.from(profile?.loadSequence ?? []), ...Array.from(profile?.chamberLoad ?? [])].reduce((sum, segment) => sum + Math.max(0, Number(segment?.quantity ?? 0)), 0), 0);
}
/** Permanently removes one detached physical Item without orphaning its contents. */
async function deleteInventoryItem(actor, itemId) {
	assertActorPermission(actor);
	await withActorLocks([actor], async () => {
		assertActorPermission(actor);
		const item = itemById(actor, itemId);
		assertAvailable(item);
		const snapshots = actorSnapshots(actor);
		if (descendantIds(snapshots, itemId).length) throw new Error("Videz d’abord ce conteneur ou ce chargeur avant de le supprimer.");
		if (equipmentLinked(snapshots, itemId)) throw new Error("Détachez d’abord cet Item de son hôte, ainsi que les modules ou sources qui y sont installés.");
		if (loadedPayloadQuantity(item) > 0) throw new Error("Déchargez d’abord les munitions contenues dans cet Item avant de le supprimer.");
		const quantity = Number(item.system.physical?.quantity ?? 0);
		const operation = operationId();
		if (!(await actor.deleteEmbeddedDocuments("Item", [item.id], inventoryCreateOptions())).length) throw new Error("Foundry n’a pas supprimé l’Item demandé.");
		await appendJournal(actor, journalEntry("delete", operation, [item.id], Number.isFinite(quantity) ? quantity : null));
	});
}
async function moveInventoryItem(actor, itemId, targetContainerId) {
	assertActorPermission(actor);
	await withActorLocks([actor], async () => {
		const item = itemById(actor, itemId);
		assertDetachedTree(actor, itemId);
		assertAvailable(item);
		const target = targetContainerId ? itemById(actor, targetContainerId) : null;
		const validation = validateInventoryMove(actorSnapshots(actor), item.id, target?.id ?? null);
		if (!validation.valid) throw new Error(validation.errors.join(" "));
		const accessRule = String(target?.system.accessRule ?? "normal");
		const accessibility = target ? accessRule === "quick" ? "accessible" : ["restricted", "sealed"].includes(accessRule) ? "unavailable" : "stored" : "stored";
		const operation = operationId();
		await item.update({
			"system.physical.containerRef": target ? containerReference(target) : initialReference(),
			"system.physical.locationKey": target ? "" : "actor-cargo",
			"system.physical.accessibility": accessibility,
			"system.physical.equipState": "stored",
			"system.physical.hands": 0,
			"system.physical.bodyId": target ? "" : String(actor.system.activeBodyId ?? "")
		}, inventoryCreateOptions());
		await appendJournal(actor, journalEntry("move", operation, [item.id], null, { targetContainerId: target?.id ?? null }));
	});
}
function transferTree(actor, root) {
	const snapshots = actorSnapshots(actor);
	const ids = /* @__PURE__ */ new Set([root.id, ...descendantIds(snapshots, root.id)]);
	return ownedItems(actor).filter((item) => ids.has(item.id));
}
function remappedReference(oldParent, newRelisId) {
	return initialReference({
		relisId: newRelisId,
		uuid: "",
		documentName: "Item",
		type: "container",
		state: "resolved",
		labelSnapshot: oldParent.name
	});
}
async function activateTransfer(actor, items) {
	await actor.updateEmbeddedDocuments("Item", items.map((item) => {
		const pending = transferFlag(item);
		return {
			_id: item.id,
			"system.physical.accessibility": pending?.finalAccessibility ?? "stored",
			"flags.relis.inventoryTransfer.state": "complete"
		};
	}), inventoryCreateOptions());
}
async function transferInventoryItem(sourceActor, destinationActor, itemId, requested) {
	assertActorPermission(sourceActor);
	assertActorPermission(destinationActor);
	if (sourceActor.uuid === destinationActor.uuid) throw new Error("Choisissez un autre Actor pour un échange.");
	return withActorLocks([sourceActor, destinationActor], async () => {
		const root = itemById(sourceActor, itemId);
		assertDetachedTree(sourceActor, itemId);
		assertAvailable(root);
		const before = Number(root.system.physical.quantity ?? 0);
		if (root.type === "container" && before !== 1) throw new Error("Ce conteneur porte une quantité incohérente. Ramenez-la à 1 avant l’échange.");
		const quantity = requested === void 0 ? before : Number(requested);
		const partial = quantity < before;
		if (partial) {
			const errors = validateStackSplit(itemSnapshot$1(root), quantity);
			if (errors.length) throw new Error(errors.join(" "));
		} else if (!Number.isFinite(quantity) || quantity <= 0 || quantity > before) throw new Error("La quantité échangée est invalide.");
		if (root.type === "container" && quantity !== before) throw new Error("Un conteneur se transfère avec toute son arborescence.");
		const tree = partial ? [root] : transferTree(sourceActor, root);
		const operation = operationId();
		const newRelisIds = new Map(tree.map((item) => [item.id, createWorldItemId()]));
		const byRelisId = new Map(tree.map((item) => [String(item.system.meta?.relisId ?? ""), item]));
		const sourceItemIds = tree.map((item) => item.id);
		const after = partial ? before - quantity : 0;
		const transferData = tree.map((item) => {
			const data = cloneItemData(item);
			data.system.physical.equipState = "stored";
			data.system.physical.hands = 0;
			data.system.physical.bodyId = "";
			data.system.physical.hostRef = initialReference();
			const originalAccessibility = String(item.system.physical?.accessibility ?? "stored");
			data.system.meta.relisId = newRelisIds.get(item.id);
			data.system.meta.revision = 0;
			if (item.id === root.id) {
				data.system.physical.quantity = quantity;
				data.system.physical.containerRef = initialReference();
				data.system.physical.locationKey = "actor-cargo";
			} else {
				const oldParentRelisId = String(item.system.physical?.containerRef?.relisId ?? "");
				const oldParent = byRelisId.get(oldParentRelisId);
				if (!oldParent) throw new Error(`Le parent de ${item.name} ne peut pas être remappé pendant l’échange.`);
				data.system.physical.containerRef = remappedReference(oldParent, String(newRelisIds.get(oldParent.id)));
			}
			data.system.physical.accessibility = "unavailable";
			data.flags.relis ??= {};
			data.flags.relis.inventoryTransfer = {
				operationId: operation,
				state: "pending",
				mode: partial ? "partial" : "full",
				sourceActorUuid: sourceActor.uuid,
				sourceRootId: root.id,
				sourceItemIds,
				sourceQuantityBefore: before,
				sourceQuantityAfter: after,
				finalAccessibility: originalAccessibility
			};
			return data;
		});
		const created = await destinationActor.createEmbeddedDocuments("Item", transferData, inventoryCreateOptions());
		if (created.length !== transferData.length) {
			if (created.length) await destinationActor.deleteEmbeddedDocuments("Item", created.map((item) => item.id), inventoryCreateOptions());
			throw new Error("L’échange n’a pas créé toute l’arborescence attendue.");
		}
		try {
			if (partial) await root.update({ "system.physical.quantity": after }, inventoryCreateOptions());
			else await sourceActor.deleteEmbeddedDocuments("Item", sourceItemIds, inventoryCreateOptions());
		} catch (error) {
			await destinationActor.deleteEmbeddedDocuments("Item", created.map((item) => item.id), inventoryCreateOptions());
			throw error;
		}
		try {
			await activateTransfer(destinationActor, created);
		} catch (error) {
			console.error(`RE:LIS | Échange ${operation} placé en attente de récupération`, error);
			throw new Error("L’échange est conservé mais reste indisponible. Un MJ le finalisera au prochain chargement.", { cause: error });
		}
		await Promise.all([appendJournal(sourceActor, journalEntry("transfer-out", operation, sourceItemIds, quantity, { counterpartActorUuid: destinationActor.uuid })), appendJournal(destinationActor, journalEntry("transfer-in", operation, created.map((item) => item.id), quantity, { counterpartActorUuid: sourceActor.uuid }))]);
		return created;
	});
}
function assertMaterialItem(item) {
	assertAvailable(item);
	const physical = item.system.physical ?? {};
	if (physical.accessibility === "unavailable") throw new Error(`${item.name} est indisponible.`);
	if (["broken", "destroyed"].includes(physical.condition)) throw new Error(`${item.name} est brisé ou détruit.`);
}
function assertUniqueMaterialItem(item) {
	if (Number(item.system.physical?.quantity) !== 1 || String(item.system.physical?.unit ?? "count") !== "count") throw new Error(`${item.name} doit être un exemplaire unique : scinder la pile avant cette opération.`);
}
function ammunitionQuantity(item) {
	const quantity = Number(item.system.physical?.quantity ?? 0);
	if (!Number.isSafeInteger(quantity) || quantity < 0) throw new Error(`${item.name} possède une quantité de munitions invalide.`);
	return quantity;
}
function itemPathValue(item, path) {
	const parts = path.split(".");
	let current = item;
	for (const part of parts) current = current?.[part];
	return current;
}
async function applyRecoverableMaterialUpdates(actor, updates) {
	const before = updates.map((update) => {
		const restored = { _id: update._id };
		const item = itemById(actor, String(update._id));
		for (const path of Object.keys(update).filter((key) => key !== "_id")) restored[path] = JSON.parse(JSON.stringify(itemPathValue(item, path) ?? null));
		return restored;
	});
	await actor.update({ "flags.relis.equipmentRecovery": {
		before,
		at: Date.now(),
		kind: "material"
	} });
	try {
		await actor.updateEmbeddedDocuments("Item", updates, inventoryCreateOptions());
		await actor.update({ "flags.relis.equipmentRecovery": new foundry.data.operators.ForcedDeletion() });
	} catch (error) {
		try {
			await actor.updateEmbeddedDocuments("Item", before, inventoryCreateOptions());
			await actor.update({ "flags.relis.equipmentRecovery": new foundry.data.operators.ForcedDeletion() });
		} catch {
			throw new Error("Écriture matérielle interrompue : restauration MJ requise, sauvegarde conservée sur l’Actor.");
		}
		throw error;
	}
}
async function loadAmmunition(actor, targetId, ammunitionId, requested, location = "magazine") {
	assertActorPermission(actor);
	await withActorLocks([actor], async () => {
		assertActorPermission(actor);
		const target = itemById(actor, targetId);
		const ammunition = itemById(actor, ammunitionId);
		assertMaterialItem(target);
		assertMaterialItem(ammunition);
		assertUniqueMaterialItem(target);
		if (ammunition.type !== "ammunition") throw new Error("L’Item choisi n’est pas une munition.");
		const quantity = ammunitionQuantity(ammunition);
		if (!Number.isSafeInteger(requested) || requested <= 0 || requested > quantity) throw new Error("Quantité de chargement invalide.");
		const internalLoad = assertAmmunitionLoad(itemSnapshot$1(ammunition), itemSnapshot$1(target), requested, actorSnapshots(actor), location);
		const operation = operationId();
		if (internalLoad) {
			const { profileKey, sequenceKey, sequence } = internalLoad;
			const ammoProfile = ammunition.system.ammunitionProfile ?? {};
			const lotId = String(ammunition.system.provenance?.lotId ?? "");
			const last = sequence.at(-1);
			if (last && String(last.ammunitionRef?.relisId ?? "") === String(ammunition.system.meta?.relisId ?? "") && String(last.lotId ?? "") === lotId) {
				last.quantity += requested;
				if (last.massEach == null) last.massEach = physicalUnitMass(ammunition.system.physical ?? {});
			} else sequence.push({
				ammunitionRef: itemReference(ammunition),
				quantity: requested,
				massEach: physicalUnitMass(ammunition.system.physical ?? {}),
				lotId,
				variantId: String(ammunition.system.meta?.sourceRef?.relisId ?? ""),
				profile: {
					family: String(ammoProfile.family ?? ""),
					chamberId: String(ammoProfile.chamberId ?? ""),
					pressureClass: String(ammoProfile.pressureClass ?? ""),
					feedInterfaces: Array.from(ammoProfile.feedInterfaces ?? []),
					impactModifier: String(ammoProfile.impactModifier ?? ""),
					damageTypes: Array.from(ammoProfile.damageTypes ?? []),
					damageSources: Array.from(ammoProfile.damageSources ?? []),
					penetrationModifier: ammoProfile.penetrationModifier ?? null,
					rangeModifier: String(ammoProfile.rangeModifier ?? ""),
					signatureModifiers: Array.from(ammoProfile.signatureModifiers ?? []),
					effectSummary: String(ammoProfile.effectSummary ?? ""),
					specialTraits: Array.from(ammoProfile.specialTraits ?? []),
					recoverable: ammoProfile.recoverable === true
				}
			});
			await applyRecoverableMaterialUpdates(actor, [{
				_id: ammunition.id,
				"system.physical.quantity": quantity - requested
			}, {
				_id: target.id,
				[`system.${profileKey}.${sequenceKey}`]: sequence
			}]);
		} else if (target.type === "container" && target.system.containerKind === "magazine") {
			const data = cloneItemData(ammunition);
			data.system.meta.relisId = createWorldItemId();
			data.system.meta.revision = 0;
			data.system.physical.quantity = requested;
			data.system.physical.containerRef = containerReference(target);
			data.system.physical.hostRef = initialReference();
			data.system.physical.equipState = "stored";
			data.system.physical.locationKey = "container";
			data.system.ammunitionProfile.loadOrder = Math.max(0, ...magazineContents(actorSnapshots(actor), itemSnapshot$1(target)).map((item) => Number(item.system.ammunitionProfile?.loadOrder ?? 0))) + 1;
			const [created] = await actor.createEmbeddedDocuments("Item", [data], inventoryCreateOptions());
			if (!created) throw new Error("La séquence de chargeur n’a pas été créée.");
			try {
				await ammunition.update({ "system.physical.quantity": quantity - requested }, inventoryCreateOptions());
			} catch (error) {
				await actor.deleteEmbeddedDocuments("Item", [created.id], inventoryCreateOptions());
				throw error;
			}
		} else throw new Error("La cible ne peut pas recevoir de munitions.");
		await appendJournal(actor, journalEntry("load", operation, [target.id, ammunition.id], requested));
	});
}
async function unloadAmmunition(actor, targetId) {
	assertActorPermission(actor);
	await withActorLocks([actor], async () => {
		assertActorPermission(actor);
		const target = itemById(actor, targetId);
		assertMaterialItem(target);
		assertUniqueMaterialItem(target);
		const operation = operationId();
		let unloaded = 0;
		if ([
			"weapon",
			"armor",
			"equipment"
		].includes(target.type)) {
			const profileKey = target.type === "weapon" ? "weaponProfile" : "supplyProfile";
			const sequence = [...Array.from(target.system[profileKey]?.chamberLoad ?? []), ...Array.from(target.system[profileKey]?.loadSequence ?? [])];
			if (!sequence.length) throw new Error("Le magasin interne est vide.");
			const updates = /* @__PURE__ */ new Map();
			const creations = [];
			for (const segment of sequence) {
				const quantity = Number(segment.quantity ?? 0);
				if (!Number.isSafeInteger(quantity) || quantity <= 0) throw new Error("Séquence interne invalide : quantité non positive.");
				unloaded += quantity;
				const source = referencedOwnedItem(actor, segment.ammunitionRef);
				if (source && source.type === "ammunition") {
					const current = updates.get(source.id)?.quantity ?? ammunitionQuantity(source);
					updates.set(source.id, {
						item: source,
						quantity: current + quantity
					});
				} else creations.push({
					name: String(segment.ammunitionRef?.labelSnapshot || "Munitions déchargées"),
					type: "ammunition",
					system: {
						physical: {
							quantity,
							unit: "count",
							massEach: segment.massEach ?? null,
							locationKey: "actor-cargo"
						},
						provenance: { lotId: String(segment.lotId ?? "") },
						ammunitionProfile: {
							...segment.profile ?? {},
							loadOrder: 0
						}
					}
				});
			}
			const created = creations.length ? await actor.createEmbeddedDocuments("Item", creations, inventoryCreateOptions()) : [];
			try {
				await applyRecoverableMaterialUpdates(actor, [...Array.from(updates.values()).map(({ item, quantity }) => ({
					_id: item.id,
					"system.physical.quantity": quantity
				})), {
					_id: target.id,
					[`system.${profileKey}.loadSequence`]: [],
					[`system.${profileKey}.chamberLoad`]: []
				}]);
			} catch (error) {
				if (created.length) await actor.deleteEmbeddedDocuments("Item", created.map((item) => item.id), inventoryCreateOptions());
				throw error;
			}
		} else if (target.type === "container" && target.system.containerKind === "magazine") {
			const children = ownedItems(actor).filter((item) => item.type === "ammunition" && (item.system.physical?.containerRef?.uuid && item.system.physical.containerRef.uuid === target.uuid || item.system.physical?.containerRef?.relisId && item.system.physical.containerRef.relisId === target.system.meta?.relisId));
			if (!children.length) throw new Error("Le chargeur est vide.");
			unloaded = children.reduce((sum, item) => sum + ammunitionQuantity(item), 0);
			await applyRecoverableMaterialUpdates(actor, children.map((item) => ({
				_id: item.id,
				"system.physical.containerRef": initialReference(),
				"system.physical.locationKey": "actor-cargo",
				"system.ammunitionProfile.loadOrder": 0
			})));
		} else throw new Error("La cible ne possède aucune munition à décharger.");
		await appendJournal(actor, journalEntry("unload", operation, [target.id], unloaded));
	});
}
async function transferItemEnergy(actor, sourceId, targetId, requested) {
	assertActorPermission(actor);
	await withActorLocks([actor], async () => {
		assertActorPermission(actor);
		const source = itemById(actor, sourceId);
		const target = itemById(actor, targetId);
		if (source.id === target.id) throw new Error("Une réserve ne peut pas se recharger elle-même.");
		assertMaterialItem(source);
		assertMaterialItem(target);
		assertUniqueMaterialItem(source);
		assertUniqueMaterialItem(target);
		if (target.type === "weapon") throw new Error("Une arme ne reçoit pas de CE par transfert : insérer une batterie Item.");
		if (target.system.energyProfile?.kind === "pranaCrystal") throw new Error("Un cristal de Prana n’est pas une réserve de CE.");
		const errors = energyCompatibility(itemSnapshot$1(source), itemSnapshot$1(target));
		if (errors.length) throw new Error(errors.join(" "));
		const available = Number(source.system.energyProfile.current);
		const current = Number(target.system.energyProfile.current);
		const maximum = Number(target.system.energyProfile.maximum);
		const output = Number(source.system.energyProfile.output ?? requested);
		if (!Number.isFinite(requested) || requested <= 0 || requested > available || requested > maximum - current || Number.isFinite(output) && requested > output) throw new Error("Quantité de CE incompatible avec les réserves ou la sortie.");
		await applyRecoverableMaterialUpdates(actor, [{
			_id: source.id,
			"system.energyProfile.current": available - requested
		}, {
			_id: target.id,
			"system.energyProfile.current": current + requested
		}]);
		await appendJournal(actor, journalEntry("energy", operationId(), [source.id, target.id], requested));
	});
}
async function consumeInventoryItem(actor, itemId) {
	assertActorPermission(actor);
	await withActorLocks([actor], async () => {
		assertActorPermission(actor);
		const item = itemById(actor, itemId);
		assertMaterialItem(item);
		if (item.type !== "consumable") throw new Error("L’Item choisi n’est pas un consommable.");
		const charges = item.system.physical?.charges ?? {};
		const current = Number(charges.current);
		const updates = { _id: item.id };
		if (charges.current !== null && charges.current !== void 0) {
			assertUniqueMaterialItem(item);
			if (!Number.isFinite(current) || current <= 0) throw new Error("Ce consommable ne possède plus de charge.");
			updates["system.physical.charges.current"] = current - 1;
		} else {
			const quantity = Number(item.system.physical?.quantity ?? 0);
			if (!Number.isSafeInteger(quantity) || quantity <= 0) throw new Error("Ce consommable ne possède plus d’unité.");
			const usesPerUnit = Number(item.system.consumableProfile?.usesPerUnit ?? 1);
			if (Number.isSafeInteger(usesPerUnit) && usesPerUnit > 1) {
				assertUniqueMaterialItem(item);
				updates["system.physical.charges.current"] = usesPerUnit - 1;
				updates["system.physical.charges.maximum"] = usesPerUnit;
			} else updates["system.physical.quantity"] = quantity - 1;
		}
		await actor.updateEmbeddedDocuments("Item", [updates], inventoryCreateOptions());
		await appendJournal(actor, journalEntry("consume", operationId(), [item.id], 1));
	});
}
async function sourceActorForPending(pending) {
	try {
		return await foundry.utils.fromUuid(pending.sourceActorUuid);
	} catch {
		return null;
	}
}
async function recoverPendingInventoryTransfers() {
	if (!game.user?.isGM) return 0;
	let recovered = 0;
	for (const actor of Array.from(game.actors?.contents ?? game.actors ?? [])) {
		const groups = /* @__PURE__ */ new Map();
		for (const item of ownedItems(actor)) {
			const pending = transferFlag(item);
			if (!pending || pending.state !== "pending") continue;
			const entries = groups.get(pending.operationId) ?? [];
			entries.push(item);
			groups.set(pending.operationId, entries);
		}
		for (const items of groups.values()) {
			const pending = transferFlag(items[0]);
			if (!pending) continue;
			const sourceActor = await sourceActorForPending(pending);
			const sourceRoot = sourceActor?.items?.get?.(pending.sourceRootId);
			const shouldActivate = pending.mode === "full" ? Boolean(sourceActor && pending.sourceItemIds.every((id) => !sourceActor.items?.get?.(id))) : Number(sourceRoot?.system.physical?.quantity) === pending.sourceQuantityAfter;
			const shouldRemove = pending.mode === "full" ? Boolean(sourceActor && pending.sourceItemIds.every((id) => sourceActor.items?.get?.(id))) : Number(sourceRoot?.system.physical?.quantity) === pending.sourceQuantityBefore;
			if (shouldActivate) {
				await activateTransfer(actor, items);
				recovered += items.length;
			} else if (shouldRemove) {
				await actor.deleteEmbeddedDocuments("Item", items.map((item) => item.id), inventoryCreateOptions());
				recovered += items.length;
			} else {
				await actor.updateEmbeddedDocuments("Item", items.map((item) => ({
					_id: item.id,
					"flags.relis.inventoryTransfer.state": "quarantined"
				})), inventoryCreateOptions());
				console.error(`RE:LIS | Échange ${pending.operationId} mis en quarantaine : état source ambigu.`);
			}
		}
	}
	return recovered;
}
/** Profile edits share the inventory lock and cannot silently invalidate equipment. */
async function saveEquipmentProfile(item, patch) {
	if (!item.isOwner) throw new Error("Vous ne pouvez pas modifier cet objet.");
	const updatedProfile = (source, type) => {
		const profile = JSON.parse(JSON.stringify(source ?? {}));
		for (const [path, value] of Object.entries(patch)) {
			if (!path.startsWith("system.physical.equipmentProfile.")) throw new Error("Champ hors du profil d’équipement.");
			const keys = path.slice(33).split(".");
			if (keys.some((key) => [
				"__proto__",
				"constructor",
				"prototype"
			].includes(key))) throw new Error("Champ invalide.");
			let current = profile;
			for (const key of keys.slice(0, -1)) current = current[key] ??= {};
			current[keys.at(-1)] = JSON.parse(JSON.stringify(value));
		}
		assertProfilePermission(source ?? {}, profile, Boolean(game.user?.isGM));
		const errors = slotProfileErrors(profile, type);
		if (errors.length) throw new Error(errors.join(" "));
		return profile;
	};
	const actor = item.parent;
	if (!actor) {
		updatedProfile(item.system?.physical?.equipmentProfile ?? {}, item.type);
		await item.update(patch);
		return;
	}
	await withActorLocks([actor], async () => {
		assertActorPermission(actor);
		if (!item.isOwner) throw new Error("Vous ne pouvez pas modifier cet objet.");
		const before = actorSnapshots(actor);
		const after = JSON.parse(JSON.stringify(before));
		const target = after.find((entry) => entry.id === item.id);
		if (!target) throw new Error("Objet absent de l’inventaire.");
		target.system.physical.equipmentProfile = updatedProfile(target.system.physical.equipmentProfile, target.type);
		const bodies = Array.from(actor.system.bodies ?? []);
		const inspect = (items) => items.flatMap((entry) => {
			const p = entry.system.physical ?? {};
			if (![
				"readied",
				"equipped",
				"installed"
			].includes(p.equipState)) return [];
			const body = bodies.find((candidate) => candidate.id === (equipmentBodyId(items, entry) || actor.system.activeBodyId));
			if (!body) return [`${entry.id} : corps absent.`];
			const host = items.find((candidate) => p.hostRef?.uuid && p.hostRef.uuid === candidate.uuid || p.hostRef?.relisId && p.hostRef.relisId === candidate.system.meta?.relisId);
			return equipmentPlan$1(items, body, {
				itemId: entry.id,
				state: equipmentState(entry),
				hostId: host?.id ?? ""
			}).errors.map((message) => `${entry.name} : ${message}`);
		});
		const oldErrors = new Set(inspect(before));
		const introduced = inspect(after).filter((message) => !oldErrors.has(message));
		if (introduced.length) throw new Error(`Profil refusé — ${introduced.join(" · ")} Ranger ou détacher les objets concernés avant de reconfigurer.`);
		await item.update(patch);
	});
}
// src/ui/equipment-presentation.ts
var EQUIPMENT_ICONS = {
	stored: "fa-box",
	"held-one": "fa-hand",
	"held-two": "fa-hands",
	equipped: "fa-user-shield",
	installed: "fa-screwdriver-wrench",
	ground: "fa-arrow-down",
	readied: "fa-hand",
	carried: "fa-box"
};
function installationTargets(items, body, item) {
	return items.filter((host) => host.id !== item.id).map((host) => {
		const plan = equipmentPlan$1(items, body, {
			itemId: item.id,
			state: "installed",
			hostId: host.id
		});
		const usage = technicalUsage(items, host, item.id);
		const capacity = Object.entries(item.system.physical?.equipmentProfile?.requiredSlots ?? {}).filter(([, n]) => Number(n) > 0).map(([key, n]) => {
			const total = Number(host.system.physical?.equipmentProfile?.providedSlots?.[key] ?? 0);
			return `${TECHNICAL_SLOTS[key] ?? key} : ${Math.max(0, total - (usage[key] ?? 0))} libre(s) / ${total} ; ${n} nécessaire(s)`;
		}).join(" · ");
		return {
			id: host.id,
			name: host.name,
			errors: plan.errors,
			capacity: capacity || "Aucun besoin de place déclaré : vérifier la source."
		};
	});
}
function equipmentActions(items, body, item) {
	return equipmentStates(item).map((state) => {
		const errors = state === "installed" ? installationTargets(items, body, item).some((host) => !host.errors.length) ? [] : ["Aucun support compatible et disponible. Vérifier les besoins de cet objet et les capacités de son support dans leurs fiches."] : equipmentPlan$1(items, body, {
			itemId: item.id,
			state
		}).errors;
		return {
			state,
			itemId: item.id,
			label: state === "installed" ? "Installer sur…" : EQUIPMENT_LABELS[state],
			icon: EQUIPMENT_ICONS[state],
			reason: errors.join(" "),
			unavailable: errors.length > 0,
			current: equipmentState(item) === state
		};
	});
}
function equipmentOverview(items, body) {
	const local = items.filter((item) => (equipmentBodyId(items, item) || body.id) === body.id);
	const handsItems = local.filter((item) => equipmentState(item).startsWith("held-") || equipmentState(item) === "equipped" && Number(item.system.physical?.hands) > 0);
	const hands = handsItems.reduce((sum, item) => sum + Number(item.system.physical?.hands ?? 0), 0);
	const entries = [{
		key: "hands",
		label: "Mains",
		count: hands,
		capacity: body.carrying?.hands ?? "?",
		items: handsItems,
		over: body.carrying?.hands != null && hands > body.carrying.hands
	}];
	for (const [key, label] of Object.entries(BODY_SLOTS)) {
		const equipped = local.filter((item) => occupiesBodySlot(item, key));
		if (!equipped.length && ![
			"necklace",
			"bracelet",
			"ring"
		].includes(key)) continue;
		const capacity = bodySlotCapacity(key, body.carrying);
		const count = equipped.reduce((sum, item) => sum + slotCost(item.system.physical?.equipmentProfile ?? {}, key), 0);
		entries.push({
			key,
			label,
			count,
			capacity,
			items: equipped,
			over: count > capacity
		});
	}
	const uncounted = local.filter((item) => equipmentState(item) === "equipped" && !bodySlots(item.system.physical?.equipmentProfile ?? {}).length);
	return {
		entries: entries.map((entry) => ({
			...entry,
			warningClass: entry.over ? "relis-inventory-warning" : ""
		})),
		uncounted
	};
}
/** Native disclosures retain keyboard activation; only one state menu stays open. */
function bindEquipmentMenus(root) {
	const menus = Array.from(root.querySelectorAll("[data-equipment-menu]"));
	for (const menu of menus) menu.addEventListener("toggle", () => {
		if (menu.open) {
			for (const other of menus) if (other !== menu) other.open = false;
		}
	});
	root.addEventListener("keydown", (event) => {
		if (event.key === "Escape") {
			for (const menu of menus) if (menu.open) {
				menu.open = false;
				menu.querySelector("summary")?.focus();
			}
		}
	});
	root.addEventListener("click", (event) => {
		for (const menu of menus) if (event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
	});
}
// src/ui/inventory-view.ts
/** Presentation only: never writes Actor or Item data. */
var INVENTORY_CATEGORIES = [
	["weapon", "Armes"],
	["armor", "Armures & protections"],
	["equipment", "Équipement"],
	["consumable", "Consommables"],
	["ammunition", "Munitions"],
	["resource", "Ressources"],
	["container", "Conteneurs"]
];
function groupInventory(rows) {
	const groups = INVENTORY_CATEGORIES.map(([id, label]) => ({
		id,
		label,
		inventoryRows: []
	}));
	const stack = [];
	let group = groups[0];
	for (const row of rows) {
		while (stack.length && stack[stack.length - 1].depth >= row.depth) stack.pop();
		if (!stack.length) group = groups.find((entry) => entry.id === row.type) ?? groups[2];
		group.inventoryRows.push({
			...row,
			ancestors: JSON.stringify(stack.map((entry) => entry.id)),
			path: stack.map((entry) => entry.name).join(" › ")
		});
		stack.push(row);
	}
	return groups;
}
function normalizeInventorySearch(value) {
	return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr").trim();
}
function inventoryMatches(rows, query) {
	const needle = normalizeInventorySearch(query);
	const visible = /* @__PURE__ */ new Set();
	for (const row of rows) if (normalizeInventorySearch(row.name).includes(needle)) {
		visible.add(row.id);
		for (const ancestor of row.ancestors) visible.add(ancestor);
	}
	return visible;
}
function bindInventoryView(root, identity, queryState) {
	const panel = root.querySelector("[data-inventory-view]");
	if (!panel) return;
	const key = `relis.inventory-view.v1.${identity}`;
	let folded = /* @__PURE__ */ new Set();
	let showEmpty = false;
	try {
		const saved = JSON.parse(localStorage.getItem(key) ?? "null");
		if (Array.isArray(saved?.folded)) folded = new Set(saved.folded.filter((value) => typeof value === "string"));
		showEmpty = saved?.showEmpty === true;
	} catch {}
	const save = () => {
		try {
			localStorage.setItem(key, JSON.stringify({
				folded: [...folded],
				showEmpty
			}));
		} catch {}
	};
	const rows = Array.from(panel.querySelectorAll("[data-inventory-row]"));
	const descriptors = rows.map((row) => ({
		id: row.dataset.itemId,
		name: row.dataset.itemName,
		ancestors: JSON.parse(row.dataset.ancestors ?? "[]")
	}));
	const categories = Array.from(panel.querySelectorAll("[data-inventory-category]"));
	const search = panel.querySelector("[data-inventory-search]");
	const emptyToggle = panel.querySelector("[data-inventory-empty]");
	search.value = queryState.value;
	emptyToggle.checked = showEmpty;
	const update = () => {
		const searching = Boolean(normalizeInventorySearch(search.value));
		const matches = inventoryMatches(descriptors, search.value);
		rows.forEach((row, index) => {
			const descriptor = descriptors[index];
			row.hidden = searching ? !matches.has(descriptor.id) : descriptor.ancestors.some((id) => folded.has(`item:${id}`));
		});
		for (const category of categories) {
			const children = Array.from(category.querySelectorAll("[data-inventory-row]"));
			category.hidden = searching ? !children.some((row) => matches.has(row.dataset.itemId)) : !showEmpty && children.length === 0;
			category.querySelector("[data-category-content]").hidden = !searching && folded.has(`category:${category.dataset.inventoryCategory}`);
		}
		for (const button of panel.querySelectorAll("[data-inventory-fold]")) {
			button.setAttribute("aria-expanded", String(searching || !folded.has(button.dataset.inventoryFold)));
			button.disabled = searching;
		}
		const count = descriptors.filter((row) => normalizeInventorySearch(row.name).includes(normalizeInventorySearch(search.value))).length;
		panel.querySelector("[data-inventory-result]").textContent = searching ? `${count} résultat(s) — chemin des conteneurs inclus` : "";
	};
	search.addEventListener("input", () => {
		queryState.value = search.value;
		update();
	});
	panel.querySelector("[data-inventory-clear]").addEventListener("click", () => {
		search.value = "";
		queryState.value = "";
		update();
		search.focus();
	});
	emptyToggle.addEventListener("change", () => {
		showEmpty = emptyToggle.checked;
		save();
		update();
	});
	for (const button of panel.querySelectorAll("[data-inventory-fold]")) button.addEventListener("click", () => {
		const id = button.dataset.inventoryFold;
		if (folded.has(id)) folded.delete(id);
		else folded.add(id);
		save();
		update();
	});
	update();
}
// src/ui/actor-portrait.ts
/** Editing the Actor image is distinct from opening its artwork. */
function openActorPortraitPicker(actor) {
	if (!actor.isOwner) return;
	new foundry.applications.apps.FilePicker.implementation({
		type: "image",
		current: actor.img ?? "",
		callback: async (path) => {
			if (!actor.isOwner || !path) return;
			try {
				await actor.update({ img: path });
			} catch (error) {
				ui.notifications.error(error instanceof Error ? error.message : "Le portrait n’a pas pu être enregistré.");
			}
		}
	}).render({ force: true });
}
// src/ui/actor-tabs.ts
var CHARACTER_TABS = [
	{
		id: "summary",
		label: "Synthèse"
	},
	{
		id: "identity",
		label: "Identité & Corps"
	},
	{
		id: "attributes",
		label: "Attributs & Compétences"
	},
	{
		id: "progression",
		label: "Progression"
	},
	{
		id: "capabilities",
		label: "Capacités & Énergies"
	},
	{
		id: "inventory",
		label: "Inventaire & Garde-Robe"
	},
	{
		id: "health",
		label: "Santé & Survie"
	},
	{
		id: "relations",
		label: "Relations & Journal"
	}
];
var NPC_TABS = [
	{
		id: "summary",
		label: "Synthèse"
	},
	{
		id: "identity",
		label: "Identité"
	},
	{
		id: "mechanics",
		label: "Mécanique"
	},
	{
		id: "capabilities",
		label: "Capacités & Équipement"
	},
	{
		id: "health",
		label: "Santé"
	},
	{
		id: "relations",
		label: "Relations & Notes"
	}
];
var NPC_CONDENSED_TABS = NPC_TABS.filter((tab) => [
	"summary",
	"identity",
	"capabilities"
].includes(tab.id));
var NPC_STANDARD_TABS = NPC_TABS.filter((tab) => tab.id !== "relations");
function actorTabsForType(actorType, detailLevel = "complete") {
	if (actorType !== "npc") return CHARACTER_TABS;
	if (detailLevel === "condensed") return NPC_CONDENSED_TABS;
	if (detailLevel === "standard") return NPC_STANDARD_TABS;
	return NPC_TABS;
}
function normalizeActorTab(actorType, requested, detailLevel = "complete") {
	const tabs = actorTabsForType(actorType, detailLevel);
	return tabs.some((tab) => tab.id === requested) ? String(requested) : tabs[0]?.id ?? "summary";
}
// src/rules/talent-projection.ts
var TALENT_ACTIVATION_KINDS = [
	"passive",
	"freeAction",
	"reaction",
	"oneAction",
	"twoActions",
	"threeActions",
	"activity"
];
function isRecord(value) {
	return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
function recordArray(value) {
	return Array.isArray(value) && value.every(isRecord) ? value : [];
}
/**
* Projects a Talent owned by an Actor into its usable Action or passive rule.
* The Talent remains the only stored Item: projection never creates a second
* embedded Action Item and therefore cannot duplicate provenance or effects.
*/
function projectOwnedSpecializationTalent(item) {
	const catalog = item?.system?.catalog;
	if (item?.type !== "talent" || catalog?.kind !== "talent-specialization") return null;
	const projection = catalog.projection;
	const activation = catalog.activation;
	const specializationId = String(catalog.specializationRef?.relisId ?? "");
	const sourceId = String(item.id ?? item._id ?? item.system?.meta?.relisId ?? item.relisId ?? "");
	if (!isRecord(projection) || projection.automaticWhenOwned !== true || projection.duplicateItem !== false || projection.source !== "ownedTalent" || !isRecord(activation) || !TALENT_ACTIVATION_KINDS.includes(activation.kind)) return null;
	const ruleElements = recordArray(catalog.ruleElements);
	const sourceName = String(item.name ?? "Talent sans nom");
	if (projection.target === "actions" && activation.kind !== "passive") return {
		action: {
			sourceId,
			sourceName,
			specializationId,
			activation,
			ruleElements
		},
		passive: null
	};
	if (projection.target === "passiveRules" && activation.kind === "passive") return {
		action: null,
		passive: {
			sourceId,
			sourceName,
			specializationId,
			ruleElements
		}
	};
	return null;
}
function collectOwnedTalentProjections(items) {
	const actions = [];
	const passives = [];
	for (const item of items) {
		const projection = projectOwnedSpecializationTalent(item);
		if (projection?.action) actions.push(projection.action);
		if (projection?.passive) passives.push(projection.passive);
	}
	return {
		actions,
		passives
	};
}
// src/sheets/actor-sheet.ts
var ActorSheetV2 = foundry.applications.sheets.ActorSheetV2;
var HandlebarsApplicationMixin$1 = foundry.applications.api.HandlebarsApplicationMixin;
function fieldValue$1(target) {
	if (target instanceof HTMLInputElement && target.type === "checkbox") return target.checked;
	if (target.dataset.valueType === "number") return target.value.trim() === "" ? null : Number(target.value);
	return target.value;
}
var BODY_NATURE_LABELS = {
	biological: "Biologique",
	synthetic: "Synthétique",
	hybrid: "Hybride",
	energetic: "Énergétique",
	atypical: "Atypique"
};
var NEED_LABELS = {
	oxygen: "Oxygène",
	food: "Alimentation",
	water: "Hydratation",
	sleep: "Sommeil",
	energy: "Énergie",
	cooling: "Refroidissement",
	maintenance: "Maintenance",
	rest: "Repos",
	feeding: "Alimentation spéciale",
	uvExposure: "Exposition UV",
	environmentalSafety: "Sécurité environnementale"
};
var NPC_DETAIL_OPTIONS = [
	{
		key: "condensed",
		label: "Figurant — condensé"
	},
	{
		key: "standard",
		label: "Secondaire — standard"
	},
	{
		key: "complete",
		label: "Majeur — complet"
	}
];
var STABILITY_OPTIONS = [
	{
		key: "stable",
		label: "Stable"
	},
	{
		key: "unstable",
		label: "Instable"
	},
	{
		key: "stabilized",
		label: "Stabilisé"
	},
	{
		key: "incapacitated",
		label: "Hors de combat"
	}
];
var INVENTORY_CONDITION_LABELS = {
	intact: "Intact",
	worn: "Usé",
	damaged: "Endommagé",
	broken: "Brisé",
	destroyed: "Détruit"
};
var INVENTORY_ACCESS_LABELS = {
	ready: "Prêt",
	accessible: "Accessible",
	stored: "Rangé",
	distant: "Distant",
	unavailable: "Indisponible"
};
var QUANTITY_UNIT_LABELS = {
	count: "unité(s)",
	kg: "kg",
	g: "g",
	l: "L",
	ml: "mL",
	m: "m"
};
var TALENT_ACTIVATION_LABELS = {
	freeAction: "Action gratuite",
	reaction: "Réaction",
	oneAction: "1 Action",
	twoActions: "2 Actions",
	threeActions: "3 Actions",
	activity: "Activité"
};
function talentRuleSummary(ruleElements) {
	const rule = ruleElements[0] ?? {};
	const skillKey = String(rule.selector ?? "").replace(/^skill\./u, "");
	const skillLabel = SKILL_DEFINITIONS[skillKey]?.[0] ?? skillKey;
	const value = Number(rule.value);
	if (!skillLabel || !Number.isFinite(value)) return "Règle structurée";
	return rule.key === "penaltyReduction" ? `${skillLabel} · réduit jusqu’à ${value} point${value > 1 ? "s" : ""} de malus` : `${skillLabel} · bonus +${value}`;
}
function itemSnapshot(item) {
	const source = item.toObject?.(true) ?? {};
	return {
		id: item.id,
		name: item.name,
		type: item.type,
		uuid: item.uuid,
		system: source.system ?? item.system ?? {},
		flags: source.flags ?? item.flags ?? {}
	};
}
function displayMeasure(value, suffix) {
	return value === null ? "Inconnue" : `${value} ${suffix}`;
}
function dialogContent() {
	return document.createElement("div");
}
function dialogNumber(content, label, name, value, maximum, integerValue) {
	const field = document.createElement("label");
	field.className = "relis-inventory-dialog-field";
	field.textContent = label;
	const input = document.createElement("input");
	input.type = "number";
	input.name = name;
	input.min = integerValue ? "1" : "0.000001";
	input.max = String(maximum);
	input.step = integerValue ? "1" : "any";
	input.value = String(value);
	input.autofocus = true;
	field.append(input);
	content.append(field);
}
function dialogText(content, label, name, value = "") {
	const field = document.createElement("label");
	field.className = "relis-inventory-dialog-field";
	field.textContent = label;
	const input = document.createElement("input");
	input.type = "text";
	input.name = name;
	input.value = value;
	input.required = true;
	input.autofocus = true;
	field.append(input);
	content.append(field);
}
function dialogOptional(content, label, name, value = "", numeric = false) {
	dialogText(content, label, name, value == null ? "" : String(value));
	const input = content.querySelector(`[name="${name}"]`);
	input.required = false;
	if (numeric) {
		input.type = "number";
		input.min = "0";
		input.step = "any";
	}
}
function dialogNote(content, text) {
	const paragraph = document.createElement("p");
	paragraph.textContent = text;
	content.append(paragraph);
}
function dialogSelect(content, label, name, choices) {
	const field = document.createElement("label");
	field.className = "relis-inventory-dialog-field";
	field.textContent = label;
	const select = document.createElement("select");
	select.name = name;
	for (const choice of choices) {
		const option = document.createElement("option");
		option.value = choice.value;
		option.textContent = choice.label;
		select.append(option);
	}
	field.append(select);
	content.append(field);
}
async function askInventoryForm(title, content, label) {
	return await foundry.applications.api.DialogV2.input({
		window: { title },
		content,
		ok: { label },
		modal: true,
		rejectClose: false
	});
}
function referencePresentation(reference) {
	return {
		label: String(reference?.labelSnapshot ?? "").trim() || String(reference?.relisId ?? "").trim() || "Référence sans libellé",
		state: String(reference?.state ?? "unresolved"),
		uuid: String(reference?.uuid ?? "")
	};
}
var RelisActorSheet = class extends HandlebarsApplicationMixin$1(ActorSheetV2) {
	static DEFAULT_OPTIONS = {
		classes: [
			"relis",
			"actor-sheet",
			"relis-actor-sheet"
		],
		position: {
			width: 920,
			height: 720
		},
		window: { resizable: true }
	};
	static PARTS = { main: { template: "systems/relis/templates/actors/character.hbs" } };
	activeTab = "summary";
	inventoryQuery = { value: "" };
	async _prepareContext(options) {
		const context = await super._prepareContext(options);
		const isCharacter = this.actor.type === "character";
		const isNpc = this.actor.type === "npc";
		const isPerson = isCharacter || isNpc;
		const npcDetailLevel = isNpc ? String(this.actor.system.detailLevel ?? "standard") : "complete";
		const attributes = isPerson ? Object.entries(ATTRIBUTE_LABELS).map(([key, label]) => ({
			key,
			label,
			base: this.actor.system.attributes[key].base,
			partial: this.actor.system.attributes[key].partial,
			effective: this.actor.system.derived?.attributes?.[key] ?? 0
		})) : [];
		const allSkills = isPerson ? Object.entries(SKILL_DEFINITIONS).map(([key, definition]) => ({
			key,
			label: definition[0],
			defaultAttribute: definition[1],
			rank: this.actor.system.skills[key].rank,
			masteryBonus: this.actor.system.derived?.skills?.[key]?.masteryBonus ?? 0,
			total: this.actor.system.derived?.skills?.[key]?.total ?? 0,
			favorite: Boolean(this.actor.system.skills[key].favorite),
			masteryRanks: Object.entries(MASTERY_LABELS).map(([rankKey, label]) => ({
				key: rankKey,
				label
			}))
		})) : [];
		const skills = isNpc ? allSkills.filter((skill) => {
			if (npcDetailLevel === "complete") return true;
			if (npcDetailLevel === "standard") return skill.favorite || skill.rank !== "untrained";
			return skill.favorite || skill.rank !== "untrained";
		}) : allSkills;
		const energyPools = isPerson ? Array.from(this.actor.system.energyPools ?? []).map((pool, index) => {
			const plain = plainResourcePool(pool);
			const presentation = resourcePoolPresentation(plain.key);
			return {
				...plain,
				...presentation,
				index,
				resourceClass: presentation.isDemo ? "relis-resource--demo" : "relis-resource--energy",
				cardClass: presentation.isDemo ? "relis-energy-card--demo" : "relis-energy-card--canonical"
			};
		}) : [];
		const effects = Array.from(this.actor.effects ?? []).map((effect) => {
			const presentation = presentCondition(String(effect.system?.conditionKey ?? effect.name), game.i18n);
			return {
				id: effect.id,
				name: effect.name || presentation.label,
				description: presentation.description,
				icon: effect.img || "icons/svg/aura.svg",
				intensity: Math.max(0, Math.trunc(Number(effect.system?.intensity) || 0)),
				duration: formatRoundDuration(effect.duration?.remaining ?? effect.duration?.rounds, game.i18n)
			};
		});
		const normalizedTab = normalizeActorTab(this.actor.type, this.activeTab, npcDetailLevel);
		const tabs = actorTabsForType(this.actor.type, npcDetailLevel).map((tab) => ({
			...tab,
			active: tab.id === normalizedTab,
			tabIndex: tab.id === normalizedTab ? 0 : -1
		}));
		const favoriteSkills = skills.filter((skill) => skill.favorite);
		const featuredSkills = favoriteSkills.length > 0 ? favoriteSkills : skills.slice(0, 4);
		const publicName = isPerson ? String(this.actor.system.identity.publicName ?? "").trim() : "";
		const activeBody = this.actor.system.derived?.activeBody ?? null;
		const bodies = isPerson ? Array.from(this.actor.system.bodies ?? []).map((body) => ({
			id: String(body.id),
			name: String(body.name),
			nature: String(body.nature),
			natureLabel: BODY_NATURE_LABELS[String(body.nature)] ?? String(body.nature),
			size: String(body.size),
			selected: String(body.id) === String(this.actor.system.activeBodyId)
		})) : [];
		const needs = isPerson ? Array.from(this.actor.system.needs ?? []).map((need) => ({
			key: String(need.key),
			label: NEED_LABELS[String(need.key)] ?? String(need.key),
			current: need.current,
			maximum: need.maximum,
			unit: String(need.unit ?? ""),
			state: String(need.state ?? "normal")
		})) : [];
		const stress = isPerson ? this.actor.system.derived?.trackables?.stress : null;
		const primaryMovement = this.actor.system.derived?.primaryMovement ?? null;
		const referenceGroups = isPerson ? [
			{
				label: "Relations",
				entries: Array.from(this.actor.system.relationshipRefs ?? []).map(referencePresentation)
			},
			{
				label: "Organisations",
				entries: Array.from(this.actor.system.organizationRefs ?? []).map(referencePresentation)
			},
			{
				label: "Comptes",
				entries: Array.from(this.actor.system.accountRefs ?? []).map(referencePresentation)
			},
			{
				label: "Journaux personnels",
				entries: Array.from(this.actor.system.personalJournalRefs ?? []).map(referencePresentation)
			}
		] : [];
		const actorItems = Array.from(this.actor.items ?? []);
		const physicalItems = actorItems.filter((item) => isPhysicalItemType(item.type));
		const physicalSnapshots = physicalItems.map(itemSnapshot);
		const inventory = presentInventory(physicalSnapshots);
		if (activeBody) for (const item of physicalSnapshots) {
			const p = item.system.physical ?? {};
			if (![
				"readied",
				"equipped",
				"installed"
			].includes(p.equipState) || equipmentBodyId(physicalSnapshots, item) && equipmentBodyId(physicalSnapshots, item) !== activeBody.id) continue;
			const host = physicalSnapshots.find((entry) => p.hostRef?.uuid && entry.uuid === p.hostRef.uuid || p.hostRef?.relisId && entry.system.meta?.relisId === p.hostRef.relisId);
			const plan = equipmentPlan$1(physicalSnapshots, activeBody, {
				itemId: item.id,
				state: equipmentState(item),
				hostId: host?.id ?? ""
			});
			for (const message of plan.errors) inventory.diagnostics.push({
				itemId: item.id,
				level: "warning",
				message: `${item.name} : ${message}`
			});
		}
		for (const item of physicalSnapshots) for (const diagnostic of materialDiagnostics(item)) inventory.diagnostics.push({
			itemId: item.id,
			level: diagnostic.level,
			message: `${item.name} : ${diagnostic.message}`
		});
		const visualRows = nestInstalledRows(inventory.rows.map((row) => ({
			id: row.item.id,
			name: row.item.name,
			type: row.item.type,
			depth: row.depth,
			parentId: row.parentId,
			value: row
		})), physicalSnapshots);
		const visualChildren = /* @__PURE__ */ new Map();
		for (const visual of visualRows) if (visual.parentId) visualChildren.set(visual.parentId, (visualChildren.get(visual.parentId) ?? 0) + 1);
		const inventoryRows = visualRows.map((visual) => {
			const row = visual.value;
			const item = physicalItems.find((candidate) => candidate.id === row.item.id);
			const physical = row.item.system.physical ?? {};
			const pendingState = String(row.item.flags?.relis?.inventoryTransfer?.state ?? "complete");
			const mergeCandidates = physicalSnapshots.filter((candidate) => String(candidate.flags?.relis?.inventoryTransfer?.state ?? "complete") === "complete" && canMergeStacks(row.item, candidate));
			const capacity = row.item.system.capacity ?? {};
			const quantity = Number(physical.quantity ?? 0);
			const counted = String(physical.unit ?? "count") === "count";
			const transferableIds = /* @__PURE__ */ new Set([row.item.id, ...descendantIds(physicalSnapshots, row.item.id)]);
			const canTransfer = inventory.rows.filter((candidate) => transferableIds.has(candidate.item.id)).every((candidate) => {
				const state = candidate.item.system.physical ?? {};
				const amount = Number(state.quantity ?? 0);
				return !candidate.orphaned && !candidate.cyclic && Number.isFinite(amount) && amount > 0 && (state.unit !== "count" || Number.isInteger(amount)) && (candidate.item.type !== "container" || amount === 1) && state.accessibility !== "unavailable" && (candidate.item.flags?.relis?.inventoryTransfer?.state ?? "complete") === "complete";
			});
			const massEach = unitMass(row.item);
			const linked = equipmentLinked(physicalSnapshots, row.item.id);
			const supplyProfile = row.item.type === "weapon" ? row.item.system.weaponProfile : ["armor", "equipment"].includes(row.item.type) ? row.item.system.supplyProfile : null;
			const rowPhysicalFeed = supplyProfile ? row.item.type === "weapon" ? physicalFeedKind(String(supplyProfile.feedKind ?? ""), String(supplyProfile.hybridPhysicalFeedKind ?? "")) : supplyProfile.feedKind === "hybrid" ? "internal" : String(supplyProfile.feedKind ?? "") : "";
			const compatibleAmmunitionAvailable = physicalSnapshots.some((candidate) => candidate.type === "ammunition" && Number(candidate.system.physical?.quantity ?? 0) > 0 && candidate.system.physical?.accessibility !== "unavailable" && !["broken", "destroyed"].includes(candidate.system.physical?.condition) && ammunitionCompatibility(candidate, row.item).length === 0);
			const internalLoaded = Array.from(supplyProfile?.loadSequence ?? []).reduce((sum, segment) => sum + Math.max(0, Number(segment.quantity ?? 0)), 0);
			const internalFree = supplyProfile ? Math.max(0, Number(row.item.type === "weapon" ? supplyProfile.internalCapacity ?? 0 : supplyProfile.capacity ?? 0) - internalLoaded) : 0;
			const chamberFree = (rowPhysicalFeed === "chamber" || supplyProfile?.chamberSeparate) && Array.from(supplyProfile.chamberLoad ?? []).length === 0;
			const magazineLoaded = row.item.type === "container" && row.item.system.containerKind === "magazine" ? physicalSnapshots.filter((candidate) => candidate.type === "ammunition" && (candidate.system.physical?.containerRef?.uuid === row.item.uuid || candidate.system.physical?.containerRef?.relisId === row.item.system.meta?.relisId)).reduce((sum, candidate) => sum + Number(candidate.system.physical?.quantity ?? 0), 0) : 0;
			const magazineFree = Math.max(0, Number(row.item.system.magazineProfile?.capacity ?? 0) - magazineLoaded);
			const rowClasses = [
				"relis-inventory-row",
				row.item.type === "container" ? "relis-inventory-row--container" : "",
				row.orphaned || row.cyclic ? "relis-inventory-row--error" : ""
			].filter(Boolean).join(" ");
			return {
				id: row.item.id,
				name: row.item.name,
				equipmentDuration: physical.equipmentProfile?.duration || "à arbitrer avec le MJ",
				equipmentIcon: EQUIPMENT_ICONS[equipmentState(row.item)] ?? "fa-box",
				equipmentActions: equipmentActions(physicalSnapshots, activeBody ?? { id: "" }, row.item),
				classificationLabel: [EQUIPMENT_CATEGORIES[physical.equipmentProfile?.functionalCategory], WEAR_FORMS[physical.equipmentProfile?.wearForm]?.label].filter(Boolean).join(" · "),
				equipmentLabel: EQUIPMENT_LABELS[equipmentState(row.item)] ?? "État ancien à vérifier",
				equipmentBody: physical.bodyId ? bodies.find((body) => body.id === physical.bodyId)?.name ?? "Corps absent" : "",
				equipmentHost: physical.hostRef?.labelSnapshot ?? "",
				equipmentSlots: slotSummary(physical.equipmentProfile ?? {}),
				technicalNeeds: technicalSummary(physical.equipmentProfile ?? {}, "requiredSlots"),
				technicalCapacity: Object.entries(physical.equipmentProfile?.providedSlots ?? {}).filter(([, n]) => Number(n) > 0).map(([key, n]) => `${TECHNICAL_SLOTS[key] ?? key} : ${technicalUsage(physicalSnapshots, row.item)[key] ?? 0} / ${n}`).join(" ; "),
				equipmentTime: physical.equipmentProfile?.duration || "À arbitrer",
				type: row.item.type,
				typeLabel: game.i18n.localize(`TYPES.Item.${row.item.type}`),
				rowClasses,
				img: illustration(item ?? row.item),
				depth: visual.depth,
				level: visual.depth + 1,
				indent: visual.depth * 18,
				quantity,
				quantityUnit: QUANTITY_UNIT_LABELS[String(physical.unit ?? "count")] ?? String(physical.unit ?? ""),
				lot: String(row.item.system.provenance?.lotId ?? physical.batchId ?? "").trim(),
				condition: INVENTORY_CONDITION_LABELS[String(physical.condition ?? "intact")] ?? String(physical.condition ?? ""),
				warning: physical.condition !== "intact" || physical.accessibility === "unavailable" || Number(physical.wear ?? 0) > 0 || row.orphaned || row.cyclic,
				wear: physical.wear ?? 0,
				provenanceSource: row.item.system.provenance?.acquiredFromRef?.labelSnapshot || "Non renseignée",
				massEach: displayMeasure(massEach, "kg"),
				volumeEach: displayMeasure(physical.volumeEach ?? null, "L"),
				bulkEach: displayMeasure(physical.bulkEach ?? null, ""),
				accessibility: INVENTORY_ACCESS_LABELS[String(physical.accessibility ?? "stored")] ?? String(physical.accessibility ?? ""),
				location: row.parentId ? physicalItems.find((candidate) => candidate.id === row.parentId)?.name ?? "Conteneur manquant" : physical.equipState === "ground" ? "Au sol" : physical.hostRef?.labelSnapshot ? `Sur ${physical.hostRef.labelSnapshot}` : equipmentState(row.item) === "equipped" ? slotSummary(physical.equipmentProfile ?? {}) : "Inventaire principal",
				isContainer: row.item.type === "container",
				childCount: visualChildren.get(row.item.id) ?? 0,
				materialStatus: materialStatus(row.item, physicalSnapshots),
				loadedContentLines: supplyProfile ? [...Array.from(supplyProfile.chamberLoad ?? []).map((segment) => `Chambre · ${segment.ammunitionRef?.labelSnapshot || "munition"}`), ...Array.from(supplyProfile.loadSequence ?? []).map((segment) => `${segment.quantity} × ${segment.ammunitionRef?.labelSnapshot || "munition"}${segment.lotId ? ` · lot ${segment.lotId}` : ""}`)] : [],
				modulePorts: hostPortSummary(physicalSnapshots, row.item).map((port) => ({
					...port,
					hostId: row.item.id,
					installedNames: port.installed.map((entry) => entry.name).join(", ")
				})),
				hasModulePorts: hostPortSummary(physicalSnapshots, row.item).length > 0,
				isConsumable: row.item.type === "consumable",
				canConsume: row.item.type === "consumable" && physical.accessibility !== "unavailable" && !["broken", "destroyed"].includes(physical.condition) && (physical.charges?.current !== null && physical.charges?.current !== void 0 ? Number(physical.charges.current) > 0 : quantity > 0),
				canLoadAmmunition: supplyProfile && ["chamber", "internal"].includes(rowPhysicalFeed) && (internalFree > 0 || chamberFree) && compatibleAmmunitionAvailable || row.item.type === "container" && row.item.system.containerKind === "magazine" && magazineFree > 0 && physicalSnapshots.some((candidate) => candidate.type === "ammunition" && !candidate.system.physical?.containerRef?.uuid && !candidate.system.physical?.containerRef?.relisId && candidate.system.physical?.quantity > 0 && ammunitionCompatibility(candidate, row.item).length === 0),
				canUnloadAmmunition: supplyProfile && (Array.from(supplyProfile.loadSequence ?? []).length > 0 || Array.from(supplyProfile.chamberLoad ?? []).length > 0) || row.item.type === "container" && row.item.system.containerKind === "magazine" && physicalSnapshots.some((candidate) => candidate.type === "ammunition" && (candidate.system.physical?.containerRef?.uuid === row.item.uuid || candidate.system.physical?.containerRef?.relisId === row.item.system.meta?.relisId)),
				canReceiveEnergy: row.item.type !== "weapon" && Boolean(row.item.system.energyProfile?.kind) && row.item.system.energyProfile?.kind !== "pranaCrystal" && physicalSnapshots.some((candidate) => candidate.id !== row.item.id && energyCompatibility(candidate, row.item).length === 0),
				canManagePowerSource: row.item.type === "weapon" && [
					"energy",
					"hybrid",
					"pranaCrystal"
				].includes(String(row.item.system.weaponProfile?.feedKind ?? "")),
				pending: pendingState === "pending",
				quarantined: pendingState === "quarantined",
				hasError: row.orphaned || row.cyclic,
				canSplit: !linked && Number.isFinite(quantity) && validateStackSplit(row.item, counted ? 1 : quantity / 2).length === 0,
				canMerge: !linked && mergeCandidates.length > 0,
				canMove: !linked && (inventoryContainerTargets(physicalSnapshots, row.item.id).some((target) => target.id !== row.parentId && validateInventoryMove(physicalSnapshots, row.item.id, target.id).valid) || Boolean(row.parentId) && validateInventoryMove(physicalSnapshots, row.item.id, null).valid),
				canTransfer: canTransfer && !linked,
				ownMass: displayMeasure(massEach !== null && Number.isFinite(massEach) ? massEach * quantity : null, "kg"),
				subtreeMass: displayMeasure(row.subtreeLoad.mass, "kg"),
				capacityMass: capacity.mass === null || capacity.mass === void 0 ? "Sans limite définie" : `${row.containerUsage?.mass ?? "?"} / ${capacity.mass} kg`,
				capacityVolume: capacity.volume === null || capacity.volume === void 0 ? "Sans limite définie" : `${row.containerUsage?.volume ?? "?"} / ${capacity.volume} L`,
				capacityBulk: capacity.bulk === null || capacity.bulk === void 0 ? "Sans limite définie" : `${row.containerUsage?.bulk ?? "?"} / ${capacity.bulk}`,
				capacityUnits: capacity.units === null || capacity.units === void 0 ? "Sans limite définie" : `${row.containerUsage?.units ?? 0} / ${capacity.units}`
			};
		});
		const itemRows = actorItems.map((item) => ({
			id: item.id,
			name: item.name,
			type: item.type,
			typeLabel: game.i18n.localize(`TYPES.Item.${item.type}`),
			canRoll: item.type === "action",
			isProjectedTalent: item.type === "talent" && item.system?.catalog?.kind === "talent-specialization" && item.system?.catalog?.projection?.automaticWhenOwned === true
		}));
		const relatedItems = itemRows.filter((item) => !isPhysicalItemType(item.type) && !item.isProjectedTalent && !BUILD_ITEM_TYPES.has(item.type));
		const buildSlots = isPerson ? buildSlotRows(this.actor) : [];
		const buildSummary = Object.fromEntries(buildSlots.map((slot) => {
			const active = slot.items.filter((item) => item.selected);
			const label = active.length > 0 ? active.map((item) => item.name).join(", ") : slot.items.length > 0 ? `À rattacher (${slot.items.length})` : "Non défini";
			return [slot.key, label];
		}));
		const talentProjections = collectOwnedTalentProjections(actorItems.map((item) => ({
			...item.toObject?.(true) ?? {},
			id: item.id,
			name: item.name,
			type: item.type,
			system: item.system
		})));
		const projectedTalentActions = talentProjections.actions.map((action) => ({
			...action,
			activationLabel: TALENT_ACTIVATION_LABELS[String(action.activation.kind)] ?? String(action.activation.kind),
			ruleSummary: talentRuleSummary(action.ruleElements)
		}));
		const projectedTalentPassives = talentProjections.passives.map((passive) => ({
			...passive,
			ruleSummary: talentRuleSummary(passive.ruleElements)
		}));
		return {
			...context,
			actor: this.actor,
			system: this.actor.system,
			editable: this.actor.isOwner,
			packageVersion: PACKAGE_VERSION,
			inventoryTab: isCharacter ? "inventory" : "capabilities",
			isCharacter,
			isNpc,
			isPerson,
			npcDetailLevel,
			npcCondensed: npcDetailLevel === "condensed",
			npcStandard: npcDetailLevel === "standard",
			npcComplete: npcDetailLevel === "complete",
			npcDetailOptions: NPC_DETAIL_OPTIONS,
			stabilityOptions: STABILITY_OPTIONS,
			actorTypeLabel: game.i18n.localize(`TYPES.Actor.${this.actor.type}`),
			displayName: publicName || this.actor.name,
			tabs,
			attributes,
			skills,
			featuredSkills,
			energyPools,
			bodies,
			activeBody,
			activeBodyNatureLabel: BODY_NATURE_LABELS[String(activeBody?.nature)] ?? String(activeBody?.nature ?? "Non défini"),
			needs,
			stress,
			primaryMovement,
			referenceGroups,
			hasReferences: referenceGroups.some((group) => group.entries.length > 0),
			progression: isCharacter ? this.actor.system.progression : null,
			projectedTalentActions,
			projectedTalentPassives,
			hasDemoEnergy: energyPools.some((pool) => pool.isDemo),
			items: itemRows,
			relatedItems,
			buildSummary,
			identityBuildSlots: buildSlots.filter((slot) => [
				"ancestry",
				"profile",
				"origin",
				"advantages",
				"drawbacks"
			].includes(slot.key)),
			progressionBuildSlots: buildSlots.filter((slot) => [
				"path",
				"primarySpecialization",
				"secondarySpecializations",
				"primaryPost",
				"secondaryPosts"
			].includes(slot.key)),
			hasBuildDiagnostics: buildSlots.some((slot) => slot.diagnostic),
			inventoryRows,
			inventoryGroups: groupInventory(inventoryRows),
			equipmentOverview: equipmentOverview(physicalSnapshots, activeBody ?? { id: "" }),
			carrying: carriedMass(physicalSnapshots, activeBody ?? { id: "" }),
			canConfigureBody: Boolean(game.user?.isGM),
			equipmentRecovery: Boolean(this.actor.flags?.relis?.equipmentRecovery),
			equipmentOutfits: Array.from(this.actor.system.outfits ?? []).filter((outfit) => outfit.equipmentEntries?.length || String(outfit.id).startsWith("equipment-")),
			hasInventory: inventoryRows.length > 0,
			inventoryDiagnostics: inventory.diagnostics,
			hasInventoryDiagnostics: inventory.diagnostics.length > 0,
			inventoryTotals: {
				itemCount: physicalItems.length,
				mass: displayMeasure(inventory.totalLoad.mass, "kg"),
				volume: displayMeasure(inventory.totalLoad.volume, "L"),
				bulk: displayMeasure(inventory.totalLoad.bulk, "ENC")
			},
			physicalCash: cashSummary(physicalSnapshots, String(activeBody?.id ?? "")).map((entry) => ({
				...entry,
				amountLabel: new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 6 }).format(entry.amount)
			})),
			effects,
			effectCount: effects.length,
			itemCount: actorItems.length
		};
	}
	async _onRender(context, options) {
		await super._onRender(context, options);
		const root = this.element;
		this.activateTab(root, this.activeTab);
		bindEquipmentMenus(root);
		root.querySelector("[data-edit-actor-portrait]")?.addEventListener("click", () => {
			openActorPortraitPicker(this.actor);
		});
		for (const button of root.querySelectorAll("[data-equipment-command]")) button.addEventListener("click", () => {
			this.inventoryTask(async () => {
				if (!this.actor.isOwner && !game.user?.isGM) return;
				switch (button.dataset.equipmentCommand) {
					case "state": return this.changeEquipment(button.dataset.itemId ?? "", button.dataset.equipmentState ?? "");
					case "body":
						await this.configureCarrying();
						break;
					case "save":
						await this.saveOutfit();
						break;
					case "apply": return this.applyOutfit(button.dataset.outfitId ?? "");
					case "recover": await recoverEquipment(this.actor);
				}
			}, "Commande d’équipement terminée.");
		});
		for (const button of root.querySelectorAll("[data-material-command]")) button.addEventListener("click", () => {
			this.inventoryTask(async () => {
				if (!this.actor.isOwner && !game.user?.isGM) return false;
				const itemId = button.dataset.itemId ?? "";
				switch (button.dataset.materialCommand) {
					case "load": return this.loadMaterialAmmunition(itemId);
					case "unload":
						await unloadAmmunition(this.actor, itemId);
						break;
					case "energy": return this.transferMaterialEnergy(itemId);
					case "power-source": return this.manageWeaponPowerSource(itemId);
					case "consume": return this.consumeMaterial(itemId);
					case "port": return this.manageMaterialPort(itemId, button.dataset.slotKey ?? "");
				}
			}, "Opération matérielle terminée.");
		});
		bindInventoryView(root, `${game.world?.id}.${game.user?.id}.${this.actor.uuid}`, this.inventoryQuery);
		if (!this.actor.isOwner) for (const control of root.querySelectorAll("[data-document-field], [data-owner-control]")) control.disabled = true;
		for (const button of root.querySelectorAll("[data-action='switch-tab']")) {
			button.addEventListener("click", () => {
				this.activateTab(root, button.dataset.tabId, true);
			});
			button.addEventListener("keydown", (event) => {
				this.onTabKeydown(root, event);
			});
		}
		for (const element of root.querySelectorAll("[data-document-field]")) element.addEventListener("change", () => {
			if (!this.actor.isOwner) return;
			const path = element.dataset.documentField;
			if (!path) return;
			this.actor.update({ [path]: fieldValue$1(element) });
		});
		for (const element of root.querySelectorAll("[data-energy-index]")) element.addEventListener("change", () => {
			if (!this.actor.isOwner) return;
			const index = Number(element.dataset.energyIndex);
			if (!Number.isInteger(index)) return;
			const pools = updateResourcePoolCurrent(this.actor.system.energyPools ?? [], index, Number(element.value));
			this.actor.update({ "system.energyPools": pools });
		});
		for (const button of root.querySelectorAll("[data-action='roll-skill']")) button.addEventListener("click", () => {
			if (!this.actor.isOwner) return;
			const skillKey = button.dataset.skillKey ?? "shooting";
			const definition = SKILL_DEFINITIONS[skillKey];
			const difficultyInput = root.querySelector("[data-test-difficulty]");
			this.actor.rollRelisCheck({
				attributeKey: definition?.[1] ?? "dexterity",
				skillKey,
				difficulty: Number(difficultyInput?.value ?? 15),
				label: definition?.[0] ?? skillKey
			});
		});
		for (const button of root.querySelectorAll("[data-action='open-item']")) button.addEventListener("click", () => {
			this.actor.items.get(button.dataset.itemId ?? "")?.sheet.render(true);
		});
		for (const button of root.querySelectorAll("[data-action='roll-action']")) button.addEventListener("click", () => {
			if (!this.actor.isOwner) return;
			const item = this.actor.items.get(button.dataset.itemId ?? "");
			if (item) this.actor.rollAction(item);
		});
		root.querySelector("[data-action='create-inventory-item']")?.addEventListener("click", () => {
			this.createPhysicalItem();
		});
		for (const button of root.querySelectorAll("[data-action='split-inventory-stack']")) button.addEventListener("click", () => {
			this.splitPhysicalStack(button.dataset.itemId ?? "");
		});
		for (const button of root.querySelectorAll("[data-action='merge-inventory-stack']")) button.addEventListener("click", () => {
			this.mergePhysicalStack(button.dataset.itemId ?? "");
		});
		for (const button of root.querySelectorAll("[data-action='move-inventory-item']")) button.addEventListener("click", () => {
			this.movePhysicalItem(button.dataset.itemId ?? "");
		});
		for (const button of root.querySelectorAll("[data-action='transfer-inventory-item']")) button.addEventListener("click", () => {
			this.transferPhysicalItem(button.dataset.itemId ?? "");
		});
		for (const button of root.querySelectorAll("[data-action='delete-inventory-item']")) button.addEventListener("click", () => {
			this.deletePhysicalItem(button.dataset.itemId ?? "");
		});
		root.querySelector("[data-action='create-demo']")?.addEventListener("click", () => {
			this.createDemo();
		});
		root.querySelector("[data-action='open-creation-assistant']")?.addEventListener("click", () => {
			openCharacterCreationAssistant();
		});
		for (const button of root.querySelectorAll("[data-action='pick-build-item']")) button.addEventListener("click", () => {
			this.pickBuildItem(button.dataset.buildSlot);
		});
		for (const button of root.querySelectorAll("[data-action='remove-build-item']")) button.addEventListener("click", () => {
			this.removeBuildItem(button.dataset.buildSlot, button.dataset.itemId ?? "");
		});
	}
	async pickBuildItem(slotKey) {
		const definition = BUILD_SLOT_DEFINITIONS[slotKey];
		if (!definition || !this.actor.isOwner && !game.user?.isGM) return;
		const selectedRelisIds = buildSlotRows(this.actor).find((slot) => slot.key === slotKey)?.items.filter((item) => item.selected).map((item) => item.relisId) ?? [];
		const pathName = String(this.actor.system.build?.pathRef?.labelSnapshot ?? "");
		if (slotKey === "primarySpecialization" && !pathName) {
			ui.notifications.warn("Rattachez d’abord la Voie principale afin de filtrer ses Spécialisations.");
			return;
		}
		const choice = await openCatalogPicker({
			title: `Choisir : ${definition.label}`,
			packId: definition.packId,
			selectedRelisIds,
			...slotKey === "primarySpecialization" && pathName ? { predicate: (entry) => entry.catalog.pathName === pathName } : {}
		});
		if (!choice) return;
		try {
			const selectedNow = buildSlotRows(this.actor).find((slot) => slot.key === slotKey)?.items.filter((item) => item.selected).map((item) => item.relisId) ?? [];
			if (!this.actor.isOwner && !game.user?.isGM || JSON.stringify(selectedNow) !== JSON.stringify(selectedRelisIds) || slotKey === "primarySpecialization" && String(this.actor.system.build?.pathRef?.labelSnapshot ?? "") !== pathName) throw Error("La fiche a changé. Rouvrez le sélecteur pour actualiser les choix.");
			await assignBuildSelection(this.actor, slotKey, choice);
			ui.notifications.info(`${choice.name} est rattaché à la fiche.`);
			await this.render({ force: true });
		} catch (error) {
			console.error("RE:LIS | Sélection de construction refusée", error);
			ui.notifications.error(error instanceof Error ? error.message : "Sélection refusée.");
		}
	}
	async removeBuildItem(slotKey, itemId) {
		if (!slotKey || !itemId || !this.actor.isOwner && !game.user?.isGM) return;
		const item = this.actor.items.get(itemId);
		if (!item) return;
		if (!await foundry.applications.api.DialogV2.confirm({
			window: { title: `Retirer ${item.name}` },
			content: `<p>Retirer définitivement <strong>${item.name}</strong> de la construction de cet Actor ?</p>`,
			yes: { label: "Retirer" },
			no: { label: "Annuler" },
			modal: true,
			rejectClose: false
		})) return;
		try {
			await removeBuildItem(this.actor, slotKey, itemId);
			ui.notifications.info(`${item.name} a été retiré.`);
			await this.render({ force: true });
		} catch (error) {
			console.error("RE:LIS | Retrait de construction refusé", error);
			ui.notifications.error(error instanceof Error ? error.message : "Retrait refusé.");
		}
	}
	async inventoryTask(task, success) {
		try {
			if (await task() === false) return;
			ui.notifications.info(success);
			await this.render({ force: true });
		} catch (error) {
			console.error("RE:LIS | Opération d’inventaire refusée", error);
			ui.notifications.error(error instanceof Error ? error.message : "Opération d’inventaire refusée.");
		}
	}
	async createPhysicalItem() {
		if (!this.actor.isOwner) return;
		const content = dialogContent();
		dialogText(content, "Nom", "name", "Nouvel objet");
		dialogSelect(content, "Type matériel", "type", PHYSICAL_ITEM_TYPES.map((value) => ({
			value,
			label: game.i18n.localize(`TYPES.Item.${value}`)
		})));
		const result = await askInventoryForm("Créer un Item d’inventaire", content, "Créer");
		if (!result) return;
		await this.inventoryTask(async () => {
			await createInventoryItem(this.actor, String(result.name ?? ""), String(result.type ?? "equipment"));
		}, "Item ajouté à l’inventaire.");
	}
	async splitPhysicalStack(itemId) {
		if (!this.actor.isOwner) return;
		const item = this.actor.items.get(itemId);
		if (!item) return;
		const quantity = Number(item.system.physical?.quantity ?? 0);
		const counted = String(item.system.physical?.unit ?? "count") === "count";
		const content = dialogContent();
		dialogNumber(content, `Quantité à détacher de « ${item.name} »`, "quantity", counted ? 1 : Math.min(quantity / 2, 1), counted ? quantity - 1 : quantity - Number.EPSILON, counted);
		const result = await askInventoryForm("Scinder la pile", content, "Scinder");
		if (!result) return;
		await this.inventoryTask(async () => {
			await splitInventoryStack(this.actor, itemId, Number(result.quantity));
		}, "Pile scindée sans modifier la quantité totale.");
	}
	async mergePhysicalStack(itemId) {
		if (!this.actor.isOwner) return;
		const item = this.actor.items.get(itemId);
		if (!item) return;
		const snapshot = itemSnapshot(item);
		const candidates = Array.from(this.actor.items ?? []).filter((candidate) => canMergeStacks(snapshot, itemSnapshot(candidate)));
		if (!candidates.length) {
			ui.notifications.warn("Aucune pile strictement compatible à fusionner.");
			return;
		}
		const content = dialogContent();
		dialogSelect(content, "Pile absorbée", "sourceId", candidates.map((candidate) => ({
			value: candidate.id,
			label: `${candidate.name} — ${candidate.system.physical.quantity} ${QUANTITY_UNIT_LABELS[String(candidate.system.physical.unit)] ?? candidate.system.physical.unit}`
		})));
		const result = await askInventoryForm(`Fusionner dans « ${item.name} »`, content, "Fusionner");
		if (!result) return;
		await this.inventoryTask(async () => {
			await mergeInventoryStacks(this.actor, itemId, String(result.sourceId ?? ""));
		}, "Piles fusionnées ; le total est conservé.");
	}
	async confirmEquipment(requests, assisted = false) {
		const preview = previewEquipment(this.actor, requests, assisted);
		if (!preview.updates.length) throw new Error(equipmentFailureMessage(preview));
		const content = dialogContent();
		dialogNote(content, `Corps : ${preview.body.name}. Masse finale connue : ${preview.mass.mass} kg ; ${preview.mass.missing} masse(s) manquante(s).`);
		for (const row of preview.rows) dialogNote(content, `${row.name} → ${EQUIPMENT_LABELS[row.request.state] ?? row.request.state}. Temps déclaré : ${row.duration}. ${row.errors.join(" ")} ${row.warnings.join(" ")}`);
		dialogNote(content, "Appliquer confirme que le temps, l’aide et les conditions de la scène ont été respectés. Aucun temps de combat n’est débité automatiquement.");
		if (!await askInventoryForm(assisted ? "Aperçu assisté — seuls les changements valides seront appliqués" : "Aperçu strict de l’équipement", content, "Appliquer")) return false;
		await applyEquipment(this.actor, requests, preview.fingerprint, assisted);
		return true;
	}
	async changeEquipment(itemId, state) {
		const item = this.actor.items.get(itemId);
		if (!item) return false;
		let hostId = "";
		if (state === "installed") {
			const targets = installationTargets(Array.from(this.actor.items ?? []).filter((entry) => isPhysicalItemType(entry.type)).map(itemSnapshot), Array.from(this.actor.system.bodies ?? []).find((entry) => entry.id === this.actor.system.activeBodyId) ?? { id: "" }, itemSnapshot(item));
			const compatible = targets.filter((target) => !target.errors.length);
			if (!compatible.length) throw new Error("Aucun support compatible et disponible.");
			const content = dialogContent();
			dialogNote(content, "Choisir le support. Les places sont vérifiées de nouveau au moment de l’installation.");
			for (const target of compatible) {
				const label = document.createElement("label");
				label.className = "relis-install-target";
				const input = document.createElement("input");
				input.type = "radio";
				input.name = "hostId";
				input.value = target.id;
				input.required = true;
				label.append(input, document.createTextNode(`${target.name} — ${target.capacity}`));
				content.append(label);
			}
			const details = document.createElement("details");
			const summary = document.createElement("summary");
			summary.textContent = "Pourquoi les autres supports sont indisponibles ?";
			details.append(summary);
			for (const target of targets.filter((entry) => entry.errors.length)) {
				const p = document.createElement("p");
				p.textContent = `${target.name} : ${target.errors.join(" ")}`;
				details.append(p);
			}
			content.append(details);
			const result = await askInventoryForm(`Installer ${item.name} sur…`, content, "Installer");
			if (!result) return false;
			hostId = String(result.hostId ?? "");
		}
		const requests = [{
			itemId,
			state,
			hostId
		}];
		const preview = previewEquipment(this.actor, requests);
		if (!preview.updates.length) throw new Error(equipmentFailureMessage(preview));
		await applyEquipment(this.actor, requests, preview.fingerprint);
		return true;
	}
	physicalSnapshots() {
		return Array.from(this.actor.items ?? []).filter((item) => isPhysicalItemType(item.type)).map(itemSnapshot);
	}
	async loadMaterialAmmunition(targetId) {
		const target = this.actor.items.get(targetId);
		if (!target) return false;
		const targetSnapshot = itemSnapshot(target);
		const targetIsMagazine = target.type === "container" && target.system.containerKind === "magazine";
		const candidates = Array.from(this.actor.items ?? []).filter((item) => item.type === "ammunition" && Number(item.system.physical?.quantity ?? 0) > 0 && (!targetIsMagazine || !item.system.physical?.containerRef?.uuid && !item.system.physical?.containerRef?.relisId) && ammunitionCompatibility(itemSnapshot(item), targetSnapshot).length === 0);
		if (!candidates.length) throw new Error("Aucune munition exactement compatible et disponible dans cet inventaire.");
		const content = dialogContent();
		dialogSelect(content, "Munition", "ammunitionId", candidates.map((item) => ({
			value: item.id,
			label: `${item.name} — ${item.system.physical.quantity} disponible(s)`
		})));
		const supplyProfile = target.type === "weapon" ? target.system.weaponProfile : ["armor", "equipment"].includes(target.type) ? target.system.supplyProfile : null;
		const internalLoaded = Array.from(supplyProfile?.loadSequence ?? []).reduce((sum, segment) => sum + Math.max(0, Number(segment.quantity ?? 0)), 0);
		const targetPhysicalFeed = supplyProfile ? target.type === "weapon" ? physicalFeedKind(String(supplyProfile.feedKind ?? ""), String(supplyProfile.hybridPhysicalFeedKind ?? "")) : supplyProfile.feedKind === "hybrid" ? "internal" : String(supplyProfile.feedKind ?? "") : "";
		const internalFree = supplyProfile ? targetPhysicalFeed === "internal" ? Math.max(0, Number(target.type === "weapon" ? supplyProfile.internalCapacity ?? 0 : supplyProfile.capacity ?? 0) - internalLoaded) : 0 : 0;
		const chamberFree = Boolean((targetPhysicalFeed === "chamber" || supplyProfile?.chamberSeparate) && Array.from(supplyProfile.chamberLoad ?? []).length === 0);
		const magazineLoaded = targetIsMagazine ? Array.from(this.actor.items ?? []).filter((item) => item.type === "ammunition" && (item.system.physical?.containerRef?.uuid === target.uuid || item.system.physical?.containerRef?.relisId === target.system.meta?.relisId)).reduce((sum, item) => sum + Number(item.system.physical?.quantity ?? 0), 0) : 0;
		const magazineFree = targetIsMagazine ? Math.max(0, Number(target.system.magazineProfile?.capacity ?? 0) - magazineLoaded) : 0;
		const locations = [...targetIsMagazine || internalFree > 0 ? [{
			value: "magazine",
			label: targetIsMagazine ? "Chargeur" : "Magasin interne"
		}] : [], ...chamberFree ? [{
			value: "chamber",
			label: targetPhysicalFeed === "chamber" ? "Chambre" : "Chambre séparée"
		}] : []];
		if (!locations.length) throw new Error("Aucune place de chargement n’est disponible.");
		if (locations.length > 1) dialogSelect(content, "Destination", "location", [...locations]);
		dialogNumber(content, "Quantité", "quantity", 1, Math.min(Math.max(...candidates.map((item) => Number(item.system.physical.quantity ?? 0))), Math.max(internalFree, chamberFree ? 1 : 0, magazineFree)), true);
		const result = await askInventoryForm(`Charger « ${target.name} »`, content, "Charger");
		if (!result) return false;
		await loadAmmunition(this.actor, targetId, String(result.ammunitionId ?? ""), Number(result.quantity), String(result.location ?? locations[0]?.value ?? "magazine") === "chamber" ? "chamber" : "magazine");
		return true;
	}
	async transferMaterialEnergy(targetId) {
		const target = this.actor.items.get(targetId);
		if (!target) return false;
		const targetSnapshot = itemSnapshot(target);
		const candidates = Array.from(this.actor.items ?? []).filter((item) => item.id !== target.id && energyCompatibility(itemSnapshot(item), targetSnapshot).length === 0);
		if (!candidates.length) throw new Error("Aucune source énergétique compatible et chargée.");
		const content = dialogContent();
		dialogSelect(content, "Source", "sourceId", candidates.map((item) => ({
			value: item.id,
			label: `${item.name} — ${item.system.energyProfile.current}/${item.system.energyProfile.maximum} CE`
		})));
		dialogNumber(content, "CE transférés", "quantity", 1, Number(target.system.energyProfile.maximum ?? 0) - Number(target.system.energyProfile.current ?? 0), false);
		const result = await askInventoryForm(`Recharger « ${target.name} »`, content, "Transférer");
		if (!result) return false;
		await transferItemEnergy(this.actor, String(result.sourceId ?? ""), targetId, Number(result.quantity));
		return true;
	}
	async manageWeaponPowerSource(weaponId) {
		const items = this.physicalSnapshots();
		const weapon = items.find((candidate) => candidate.id === weaponId && candidate.type === "weapon");
		if (!weapon) return false;
		const sourceKind = weapon.system.weaponProfile?.feedKind === "pranaCrystal" ? "pranaCrystal" : "battery";
		const installed = items.filter((candidate) => candidate.system.energyProfile?.kind === sourceKind && installedOn(candidate, weapon));
		const withoutInstalled = items.filter((candidate) => !installed.some((entry) => entry.id === candidate.id));
		const body = Array.from(this.actor.system.bodies ?? []).find((entry) => entry.id === this.actor.system.activeBodyId);
		const candidates = items.filter((candidate) => candidate.id !== weapon.id && candidate.system.energyProfile?.kind === sourceKind && !installed.some((entry) => entry.id === candidate.id) && candidate.system.physical?.equipState !== "installed" && powerSourceCompatibility(candidate, weapon, withoutInstalled).length === 0 && equipmentPlan$1(withoutInstalled, body ?? { id: "" }, {
			itemId: candidate.id,
			state: "installed",
			hostId: weapon.id
		}).errors.length === 0);
		const content = dialogContent();
		dialogNote(content, sourceKind === "pranaCrystal" ? "Choisir le cristal de Prana Item installé dans cette lame. En 0.6.2, il reste incolore et non accordé." : "Choisir la batterie Item insérée. Ses CE restent portés par la batterie et ne sont jamais transférés dans l’arme.");
		dialogSelect(content, "Source", "choice", [
			{
				value: "none",
				label: "Ne rien installer — éjecter la source"
			},
			...installed.map((source) => ({
				value: `keep:${source.id}`,
				label: `Conserver ${source.name}`
			})),
			...candidates.map((source) => ({
				value: `install:${source.id}`,
				label: sourceKind === "battery" ? `Installer ${source.name} — ${source.system.energyProfile?.current ?? "?"}/${source.system.energyProfile?.maximum ?? "?"} CE` : `Installer ${source.name} — incolore, non accordé`
			}))
		]);
		if (!installed.length && !candidates.length) throw new Error(sourceKind === "battery" ? "Aucune batterie exactement compatible n’est disponible." : "Aucun cristal de Prana disponible n’est compatible avec cette lame.");
		const result = await askInventoryForm(sourceKind === "battery" ? `Alimentation de « ${weapon.name} »` : `Cristal de « ${weapon.name} »`, content, "Appliquer");
		if (!result) return false;
		const choice = String(result.choice ?? "");
		if (choice.startsWith("keep:")) return false;
		const requests = installed.map((source) => ({
			itemId: source.id,
			state: "stored"
		}));
		if (choice.startsWith("install:")) requests.push({
			itemId: choice.slice(8),
			state: "installed",
			hostId: weapon.id
		});
		if (!requests.length) return false;
		return this.confirmEquipment(requests);
	}
	async consumeMaterial(itemId) {
		const item = this.actor.items.get(itemId);
		if (!item) return false;
		const content = dialogContent();
		dialogNote(content, `${item.name} : une charge est dépensée si elle est suivie ; sinon une unité est consommée. L’effet et la cible restent résolus selon la règle ou le MJ jusqu’à 10-F.`);
		if (!await askInventoryForm(`Employer « ${item.name} »`, content, "Consommer")) return false;
		await consumeInventoryItem(this.actor, itemId);
		return true;
	}
	async manageMaterialPort(hostId, slotKey) {
		const items = this.physicalSnapshots();
		const host = items.find((item) => item.id === hostId);
		const body = Array.from(this.actor.system.bodies ?? []).find((entry) => entry.id === this.actor.system.activeBodyId);
		if (!host || !body) return false;
		const installed = items.filter((item) => item.system.physical?.equipState === "installed" && Number(item.system.physical?.equipmentProfile?.requiredSlots?.[slotKey] ?? 0) > 0 && (item.system.physical?.hostRef?.uuid && item.system.physical.hostRef.uuid === host.uuid || item.system.physical?.hostRef?.relisId && item.system.physical.hostRef.relisId === host.system.meta?.relisId));
		const candidates = items.filter((item) => {
			if (item.id === host.id || item.system.physical?.equipState === "installed" || Number(item.system.physical?.equipmentProfile?.requiredSlots?.[slotKey] ?? 0) <= 0) return false;
			return installationTargets(items, body, item).some((target) => target.id === host.id && !target.errors.length);
		});
		const content = dialogContent();
		dialogNote(content, `${TECHNICAL_SLOTS[slotKey] ?? slotKey} sur ${host.name}. Les choix sont recalculés au moment de l’écriture.`);
		dialogSelect(content, "Choix", "choice", [
			{
				value: "none",
				label: "Ne rien mettre — retirer ce port"
			},
			...installed.map((item) => ({
				value: `keep:${item.id}`,
				label: `Conserver ${item.name}`
			})),
			...candidates.map((item) => ({
				value: `install:${item.id}`,
				label: `Installer ${item.name}`
			}))
		]);
		if (!installed.length && !candidates.length) throw new Error("Aucun module compatible : vérifier les profils, les places et les exigences.");
		const result = await askInventoryForm(`Gérer le port « ${TECHNICAL_SLOTS[slotKey] ?? slotKey} »`, content, "Appliquer");
		if (!result) return false;
		const choice = String(result.choice ?? "");
		if (choice.startsWith("keep:")) return false;
		if (choice.startsWith("install:")) return this.confirmEquipment([{
			itemId: choice.slice(8),
			state: "installed",
			hostId
		}]);
		if (choice === "none") {
			if (!installed.length) return false;
			return this.confirmEquipment(installed.map((item) => ({
				itemId: item.id,
				state: "stored"
			})));
		}
		return false;
	}
	async configureCarrying() {
		if (!game.user?.isGM) return;
		const bodies = JSON.parse(JSON.stringify(Array.from(this.actor.system.bodies ?? [])));
		const body = bodies.find((entry) => entry.id === this.actor.system.activeBodyId);
		if (!body) throw new Error("Corps actif absent.");
		const before = JSON.stringify(bodies);
		const profile = body.carrying ?? {};
		const content = dialogContent();
		dialogNote(content, "Renseigner les valeurs de la règle applicable ou une décision MJ. Laisser vide lorsqu’elles sont inconnues ; aucune formule automatique n’est supposée.");
		dialogOptional(content, "Nombre de mains utilisables", "hands", profile.hands, true);
		content.querySelector("[name=\"hands\"]").step = "1";
		const advanced = document.createElement("details");
		const advancedSummary = document.createElement("summary");
		advancedSummary.textContent = "Capacités d’accessoires — règles du corps (réservé au MJ)";
		advanced.append(advancedSummary);
		content.append(advanced);
		for (const [key, fallback] of Object.entries(ACCESSORY_CAPACITIES)) {
			dialogOptional(content, BODY_SLOTS[key] ?? key, key, profile.accessorySlots?.[key] ?? fallback, true);
			advanced.append(content.lastElementChild);
			advanced.querySelector(`[name="${key}"]`).step = "1";
		}
		dialogOptional(content, "Chargé à partir de (kg)", "loaded", profile.loaded, true);
		dialogOptional(content, "Surchargé à partir de (kg)", "overloaded", profile.overloaded, true);
		dialogText(content, "Source de la règle ou décision MJ", "source", profile.source || "Décision MJ");
		const result = await askInventoryForm(`Portage — ${body.name}`, content, "Enregistrer");
		if (!result) return;
		const nullable = (value) => value === "" || value == null ? null : Number(value);
		const hands = nullable(result.hands), loaded = nullable(result.loaded), overloaded = nullable(result.overloaded);
		if (hands !== null && (!Number.isInteger(hands) || hands < 0)) throw new Error("Le nombre de mains doit être un entier positif ou nul.");
		if (loaded === null !== (overloaded === null) || loaded !== null && (!Number.isFinite(loaded) || loaded <= 0 || !Number.isFinite(overloaded) || overloaded <= loaded)) throw new Error("Renseigner les deux seuils positifs, avec Surchargé supérieur à Chargé.");
		if (JSON.stringify(Array.from(this.actor.system.bodies ?? [])) !== before) throw new Error("Le corps a changé : rouvrir la configuration.");
		const accessorySlots = Object.fromEntries(Object.keys(ACCESSORY_CAPACITIES).map((key) => [key, Number(result[key])]));
		if (Object.values(accessorySlots).some((value) => !Number.isSafeInteger(value) || value < 0)) throw new Error("Les places d’accessoires doivent être des entiers positifs ou nuls.");
		body.carrying = {
			...profile,
			accessorySlots,
			hands,
			loaded,
			overloaded,
			source: String(result.source).trim()
		};
		await this.actor.update({ "system.bodies": bodies });
	}
	async saveOutfit() {
		const content = dialogContent();
		dialogSelect(content, "Emplacement à enregistrer ou remplacer", "slot", Array.from({ length: 5 }, (_, index) => ({
			value: String(index),
			label: `Ensemble ${index + 1}`
		})));
		dialogText(content, "Nom de l’ensemble", "name");
		dialogNote(content, "Mémorise les références et états actuels du corps actif. Aucun objet n’est copié. Un emplacement déjà utilisé sera remplacé.");
		const result = await askInventoryForm("Mémoriser l’équipement actuel", content, "Enregistrer");
		if (result) await saveEquipmentOutfit(this.actor, Number(result.slot), String(result.name));
	}
	async applyOutfit(outfitId) {
		const outfit = Array.from(this.actor.system.outfits ?? []).find((entry) => entry.id === outfitId);
		if (!outfit) return false;
		if (!outfit.bodyIds?.includes(this.actor.system.activeBodyId)) throw new Error("Cet ensemble appartient à un autre corps.");
		const content = dialogContent();
		dialogSelect(content, "Application", "mode", [{
			value: "strict",
			label: "Stricte — refuser si une pièce est impossible"
		}, {
			value: "assisted",
			label: "Assistée — appliquer les changements possibles"
		}]);
		dialogNote(content, "Les objets actuellement actifs mais absents de cet ensemble seront rangés sur le même corps. L’aperçu détaille tous les changements.");
		const result = await askInventoryForm(outfit.name, content, "Voir l’aperçu");
		if (!result) return false;
		const entries = Array.from(outfit.equipmentEntries ?? []);
		const releases = Array.from(this.actor.items ?? []).filter((item) => isPhysicalItemType(item.type)).map(itemSnapshot).filter((item) => item.system.physical?.bodyId === this.actor.system.activeBodyId && [
			"held-one",
			"held-two",
			"equipped"
		].includes(equipmentState(item)) && !entries.some((entry) => entry.itemId === item.id)).map((item) => ({
			itemId: item.id,
			state: "stored"
		}));
		return this.confirmEquipment([...releases, ...entries], result.mode === "assisted");
	}
	async movePhysicalItem(itemId) {
		if (!this.actor.isOwner) return;
		const item = this.actor.items.get(itemId);
		if (!item) return;
		const targets = inventoryContainerTargets(Array.from(this.actor.items ?? []).filter((candidate) => isPhysicalItemType(candidate.type)).map(itemSnapshot), itemId);
		const content = dialogContent();
		dialogSelect(content, "Destination", "containerId", [{
			value: "",
			label: "Inventaire principal"
		}, ...targets.map((target) => ({
			value: target.id,
			label: target.name
		}))]);
		const result = await askInventoryForm(`Déplacer « ${item.name} »`, content, "Déplacer");
		if (!result) return;
		await this.inventoryTask(async () => {
			await moveInventoryItem(this.actor, itemId, String(result.containerId ?? "") || null);
		}, "Emplacement mis à jour après contrôle des capacités.");
	}
	async transferPhysicalItem(itemId) {
		if (!this.actor.isOwner) return;
		const item = this.actor.items.get(itemId);
		if (!item) return;
		const actors = Array.from(game.actors?.contents ?? game.actors ?? []).filter((actor) => actor.uuid !== this.actor.uuid && ["character", "npc"].includes(actor.type) && (game.user?.isGM || actor.isOwner));
		if (!actors.length) {
			ui.notifications.warn("Aucun autre Personnage ou PNJ modifiable ne peut participer à cet échange.");
			return;
		}
		const content = dialogContent();
		dialogSelect(content, "Actor destinataire", "actorUuid", actors.map((actor) => ({
			value: actor.uuid,
			label: actor.name
		})));
		const maximum = Number(item.system.physical?.quantity ?? 0);
		if (item.type !== "container") dialogNumber(content, "Quantité échangée", "quantity", maximum, maximum, String(item.system.physical?.unit ?? "count") === "count");
		const result = await askInventoryForm(`Échanger « ${item.name} »`, content, "Échanger");
		if (!result) return;
		const destination = actors.find((actor) => actor.uuid === String(result.actorUuid ?? ""));
		if (!destination) return;
		await this.inventoryTask(async () => {
			await transferInventoryItem(this.actor, destination, itemId, item.type === "container" ? maximum : Number(result.quantity));
		}, `Échange avec ${destination.name} terminé sans duplication jouable.`);
	}
	async deletePhysicalItem(itemId) {
		if (!this.actor.isOwner) return;
		const item = this.actor.items.get(itemId);
		if (!item) return;
		const content = dialogContent();
		dialogNote(content, `« ${item.name} » sera définitivement retiré de l’inventaire. Cette opération ne peut pas être annulée.`);
		dialogNote(content, "Par sécurité, RE:LIS refusera la suppression si l’Item contient encore des objets ou des munitions, ou s’il est lié à une installation.");
		if (!await askInventoryForm(`Supprimer « ${item.name} »`, content, "Supprimer")) return;
		await this.inventoryTask(async () => {
			await deleteInventoryItem(this.actor, itemId);
		}, `« ${item.name} » a été supprimé de l’inventaire.`);
	}
	activateTab(root, requested, focus = false) {
		const detailLevel = this.actor.type === "npc" ? String(this.actor.system.detailLevel ?? "standard") : "complete";
		const active = normalizeActorTab(this.actor.type, requested, detailLevel);
		this.activeTab = active;
		for (const button of root.querySelectorAll("[data-action='switch-tab']")) {
			const selected = button.dataset.tabId === active;
			button.setAttribute("aria-selected", String(selected));
			button.tabIndex = selected ? 0 : -1;
			if (selected && focus) button.focus();
		}
		for (const panel of root.querySelectorAll("[data-tab-panel]")) panel.hidden = panel.dataset.tabPanel !== active;
	}
	onTabKeydown(root, event) {
		if (![
			"ArrowLeft",
			"ArrowRight",
			"Home",
			"End"
		].includes(event.key)) return;
		const buttons = Array.from(root.querySelectorAll("[data-action='switch-tab']"));
		const current = buttons.findIndex((button) => button.dataset.tabId === this.activeTab);
		if (current < 0 || buttons.length === 0) return;
		event.preventDefault();
		const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : (current + (event.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length;
		this.activateTab(root, buttons[next]?.dataset.tabId, true);
	}
	async createDemo() {
		if (!this.actor.isOwner) return;
		const pools = Array.from(this.actor.system.energyPools ?? [], plainResourcePool);
		if (!pools.some((pool) => pool.key === "ce")) {
			pools.push({
				key: "ce",
				current: 3,
				maximum: 3,
				reserved: 0,
				debt: 0,
				unit: "test"
			});
			await this.actor.update({ "system.energyPools": pools });
		}
		const toCreate = [];
		if (!this.actor.items.some((item) => item.type === "equipment" && item.name === "Module d’essai — 10-C")) toCreate.push({
			name: "Module d’essai — 10-C",
			type: "equipment",
			system: { physical: {
				quantity: 1,
				massEach: 1,
				bulkEach: 1,
				equipState: "stored",
				condition: "intact"
			} }
		});
		if (!this.actor.items.some((item) => item.type === "action" && item.name === "Tir calibré — Démonstration 10-C")) toCreate.push({
			name: "Tir calibré — Démonstration 10-C",
			type: "action",
			system: {
				test: {
					attributeKey: "dexterity",
					skillKey: "shooting",
					difficulty: 15,
					resourceKey: "ce",
					cost: 1
				},
				effect: {
					conditionKey: "calibrated",
					intensity: 1,
					durationRounds: 1
				}
			}
		});
		if (toCreate.length > 0) await this.actor.createEmbeddedDocuments("Item", toCreate);
		ui.notifications.info("Démonstration 10-C préparée : Action, Équipement et 3 CE de test.");
	}
};
// src/ui/equipment-profile.ts
var GROUPS = {
	sizes: {
		title: "Tailles compatibles",
		labels: {
			tiny: "Très petit",
			small: "Petit",
			medium: "Moyen",
			large: "Grand",
			huge: "Très grand",
			gargantuan: "Gigantesque"
		}
	},
	natures: {
		title: "Natures corporelles compatibles",
		labels: {
			biological: "Biologique",
			synthetic: "Synthétique",
			hybrid: "Hybride",
			energetic: "Énergétique",
			atypical: "Atypique"
		}
	},
	hostTypes: {
		title: "Types d’hôte autorisés pour l’installation",
		labels: Object.fromEntries(PHYSICAL_ITEM_TYPES.map((type) => [type, type]))
	},
	bodySlots: {
		title: "Emplacements corporels occupés simultanément",
		labels: BODY_SLOTS
	}
};
function equipmentProfileGroups(profile, localize = (value) => value, itemType = "armor") {
	return Object.entries(GROUPS).map(([key, { title, labels: groupLabels }]) => {
		const labels = key === "bodySlots" ? allowedBodySlots(itemType) : groupLabels;
		const selected = Array.isArray(profile[key]) ? profile[key] : [];
		return {
			key,
			isBodySlots: key === "bodySlots",
			hiddenAttribute: key === "bodySlots" ? "hidden" : "",
			title,
			count: selected.length,
			emptyLabel: key === "bodySlots" ? "Aucun emplacement corporel déclaré." : "Aucune restriction déclarée.",
			choices: [.../* @__PURE__ */ new Set([...Object.keys(labels), ...key === "bodySlots" ? [] : selected])].map((value) => ({
				value,
				groupKey: key,
				checked: selected.includes(value),
				units: profile.slotCosts?.[value] ?? 1,
				isBodySlot: key === "bodySlots",
				label: key === "hostTypes" && value in labels ? localize(`TYPES.Item.${value}`) : labels[value] ?? value
			}))
		};
	});
}
/** Read live checkbox state, never serialized attributes or truthy form strings. */
function equipmentProfileUpdate(root, itemType) {
	const legacyConfirmation = root.querySelectorAll("[data-legacy-slots-confirm]")[0];
	if (legacyConfirmation && !legacyConfirmation.checked) throw new Error("Confirmez le remplacement de l’ancien emplacement après avoir vérifié les choix corporels et techniques.");
	const patch = { "system.physical.equipmentProfile.slotsConfigured": true };
	for (const key of Object.keys(GROUPS)) patch[`system.physical.equipmentProfile.${key}`] = Array.from(root.querySelectorAll(`[data-profile-list="${key}"]`)).filter((input) => input.checked).map((input) => input.value);
	for (const control of root.querySelectorAll("[data-profile-field]")) {
		if (control.disabled) continue;
		const key = control.dataset.profileField;
		if (![
			"family",
			"duration",
			"installable",
			"ordinaryLiquid",
			"wearForm",
			"functionalCategory",
			"piercingLocation",
			"ornamental",
			"shieldHands",
			"technology",
			"technicalSize",
			"technologyId",
			"technicalSizeId",
			"installationKind",
			"effectSummary",
			"interfaceIds",
			"compatibleFamilies",
			"compatibleSizes",
			"compatibleTechnologies",
			"compatibleInterfaces"
		].includes(key ?? "")) continue;
		const controlValue = control.value;
		patch[`system.physical.equipmentProfile.${key}`] = control.dataset.profileValueType === "string-set" ? Array.from(new Set((controlValue instanceof Set ? Array.from(controlValue) : Array.isArray(controlValue) ? controlValue : []).map(String).filter(Boolean))) : control.dataset.profileValueType === "string-list" ? Array.from(new Set(control.value.split(/[,;\n]/).map((value) => value.trim()).filter(Boolean))) : control.type === "number" ? control.value.trim() === "" ? null : Number(control.value) : control.type === "checkbox" ? control.checked : String(controlValue ?? "").trim();
		if (key === "technologyId") patch["system.physical.equipmentProfile.technology"] = patch[`system.physical.equipmentProfile.${key}`];
		if (key === "technicalSizeId") patch["system.physical.equipmentProfile.technicalSize"] = patch[`system.physical.equipmentProfile.${key}`];
	}
	for (const field of ["requiredSlots", "providedSlots"]) {
		const controls = root.querySelectorAll(`[data-profile-technical="${field}"]`);
		for (const control of controls) {
			const key = control.dataset.slotKey ?? "";
			const value = control.value.trim() === "" ? 0 : Number(control.value);
			if (!Object.hasOwn(TECHNICAL_SLOTS, key) || !Number.isSafeInteger(value) || value < 0) throw new Error("Les capacités et besoins doivent être des entiers positifs ou nuls.");
			patch[`system.physical.equipmentProfile.${field}.${key}`] = value;
		}
	}
	for (const control of root.querySelectorAll("[data-profile-cost]")) {
		if (control.disabled) continue;
		const key = control.dataset.profileCost ?? "";
		const units = Number(control.value);
		if (!Object.hasOwn(BODY_SLOTS, key) || !Number.isSafeInteger(units) || units < 1) throw new Error("Le nombre de places occupées doit être un entier positif.");
		patch[`system.physical.equipmentProfile.slotCosts.${key}`] = units;
	}
	const profile = Object.fromEntries(Object.entries(patch).map(([key, value]) => [key.slice(33), value]));
	if (profile.wearForm && profile.wearForm !== "composite") patch["system.physical.equipmentProfile.bodySlots"] = effectiveBodySlots(profile);
	const errors = slotProfileErrors(profile, itemType);
	if (errors.length) throw new Error(errors.join(" "));
	return patch;
}
function bindEquipmentProfile(root, item, reportError) {
	const section = root.querySelector("[data-equipment-profile]");
	const button = section?.querySelector("[data-save-equipment-profile]");
	if (!section || !button || !item.isOwner) return;
	if (item.system?.physical?.equipmentProfile?.wearForm === "composite" && !game.user?.isGM) {
		section.querySelectorAll("input, select, button").forEach((control) => {
			control.disabled = true;
		});
		return;
	}
	const status = section.querySelector("[data-profile-status]");
	const refresh = () => {
		const selected = section.querySelector("[data-profile-field=\"wearForm\"]")?.value;
		section.querySelectorAll("[data-profile-group=\"bodySlots\"]").forEach((el) => {
			el.hidden = selected !== "composite";
		});
		section.querySelectorAll("[data-piercing-fields]").forEach((el) => {
			el.hidden = selected !== "piercing";
		});
		section.querySelectorAll("[data-shield-fields]").forEach((el) => {
			el.hidden = selected !== "shield";
		});
	};
	refresh();
	section.addEventListener("change", () => {
		refresh();
		if (status) status.textContent = "Modifications non enregistrées.";
	});
	button.addEventListener("click", async () => {
		if (!item.isOwner || button.disabled) return;
		button.disabled = true;
		try {
			await saveEquipmentProfile(item, equipmentProfileUpdate(section, item.type));
			if (status) status.textContent = "Propriétés enregistrées.";
		} catch (error) {
			reportError(error instanceof Error ? error.message : "Les propriétés n’ont pas pu être enregistrées.");
		} finally {
			button.disabled = !item.isOwner;
		}
	});
}
function technicalSlotRows(profile) {
	return Object.entries(TECHNICAL_SLOTS).map(([key, label]) => ({
		key,
		label,
		required: profile.requiredSlots?.[key] ?? 0,
		provided: profile.providedSlots?.[key] ?? 0
	}));
}
function classificationContext(profile, type, isGM) {
	const forms = {
		"": "Ancien profil / à configurer",
		...Object.fromEntries(Object.entries(wearForms(type)).map(([key, value]) => [key, value.label]))
	};
	if (isGM || profile.wearForm === "composite") forms.composite = "Profil composé — définition réservée au MJ";
	return {
		wearFormOptions: forms,
		functionalCategories: EQUIPMENT_CATEGORIES,
		piercingLocations: PIERCING_LOCATIONS,
		profileIsGM: isGM,
		profileLocked: !isGM && profile.wearForm === "composite",
		wearFormLabel: WEAR_FORMS[profile.wearForm]?.label ?? "Profil ancien ou composé"
	};
}
// src/rules/crystal-attunement.ts
var ATTUNEMENT_CONTRACT_URL = "systems/relis/content/personal/crystal-attunement.json";
var cachedContract = null;
function stringSeed(value) {
	let result = 0x811c9dc5;
	for (const character of value) {
		result ^= character.charCodeAt(0);
		result = Math.imul(result, 16777619);
	}
	return result >>> 0;
}
function shuffled(values, seedText) {
	let seed = stringSeed(seedText) || 1;
	const random = () => {
		seed ^= seed << 13;
		seed ^= seed >>> 17;
		seed ^= seed << 5;
		return (seed >>> 0) / 4294967296;
	};
	const output = [...values];
	for (let index = output.length - 1; index > 0; index -= 1) {
		const selected = Math.floor(random() * (index + 1));
		const current = output[index];
		output[index] = output[selected];
		output[selected] = current;
	}
	return output;
}
function selectAttunementQuestions(contract, itemSeed, selectionVersion = contract.contentVersion) {
	const policy = contract.questionSelection;
	if (!policy) return [...contract.questions];
	return shuffled(Object.entries(policy.difficultyCounts).flatMap(([difficulty, count]) => shuffled(contract.questions.filter((question) => question.difficulty === difficulty), `${selectionVersion}:${itemSeed}:${difficulty}`).slice(0, count)), `${selectionVersion}:${itemSeed}:presentation`).slice(0, policy.count);
}
function attunementSessionContract(contract, itemSeed, persistedVersion = "") {
	const questionnaireVersion = persistedVersion || contract.contentVersion;
	return {
		...contract,
		contentVersion: questionnaireVersion,
		questions: selectAttunementQuestions(contract, itemSeed, questionnaireVersion)
	};
}
async function loadAttunementContract() {
	if (cachedContract) return cachedContract;
	const response = await fetch(ATTUNEMENT_CONTRACT_URL);
	if (!response.ok) throw new Error(`Questionnaire d’Écarlithe indisponible (${response.status}).`);
	cachedContract = await response.json();
	return cachedContract;
}
function axesKey(axes) {
	return [...axes].sort().join("+");
}
function resolveAttunement(contract, answers, tieAxis = "") {
	const scores = Object.fromEntries(contract.axes.map(({ id }) => [id, 0]));
	for (const question of contract.questions) {
		const answerId = answers[question.id];
		const option = question.options.find(({ id }) => id === answerId);
		if (!option) throw new Error(`Réponse absente ou invalide : ${question.prompt}`);
		for (const [axis, weight] of Object.entries(option.weights)) {
			if (!Object.hasOwn(scores, axis)) throw new Error(`Axe inconnu dans le questionnaire : ${axis}`);
			scores[axis] = Number(scores[axis]) + Number(weight);
		}
	}
	const maximum = Math.max(...Object.values(scores));
	const topAxes = contract.axes.map(({ id }) => id).filter((axis) => scores[axis] === maximum);
	const mapped = contract.palette.find(({ axes }) => axesKey(axes) === axesKey(topAxes));
	if (mapped) return {
		answers: { ...answers },
		scores,
		topAxes,
		color: mapped,
		needsTieBreaker: false
	};
	const selectedAxis = topAxes.includes(tieAxis) ? tieAxis : "";
	const dominant = selectedAxis ? contract.palette.find(({ kind, axes }) => kind === "dominant" && axes[0] === selectedAxis) : null;
	return {
		answers: { ...answers },
		scores,
		topAxes,
		color: dominant ?? null,
		needsTieBreaker: !dominant
	};
}
function canAnswerAttunement(item, isGM) {
	if (!item.parent) return false;
	if (isGM) return true;
	return Boolean(item.isOwner && item.parent.type === "character");
}
function canManageAttunement(item, isGM) {
	return Boolean(isGM && item.parent);
}
function attunementHistoryEntry(operation, previous, changedAt) {
	return {
		operation,
		changedAt,
		state: String(previous.state ?? "unattuned"),
		questionnaireVersion: String(previous.questionnaireVersion ?? ""),
		answers: { ...previous.answers },
		scores: { ...previous.scores },
		colorId: String(previous.colorId ?? ""),
		axisIds: Array.from(previous.axisIds ?? [], String),
		subjectUuid: String(previous.subjectUuid ?? ""),
		subjectName: String(previous.subjectName ?? ""),
		completedAt: String(previous.completedAt ?? "")
	};
}
// src/sheets/item-sheet.ts
var ItemSheetV2 = foundry.applications.sheets.ItemSheetV2;
var HandlebarsApplicationMixin = foundry.applications.api.HandlebarsApplicationMixin;
var EDITABLE_SURFACE_SELECTOR = "[contenteditable=\"true\"], .ProseMirror[contenteditable]";
var EDITOR_TOOLBAR_SELECTOR = [
	"menu",
	"[role=\"toolbar\"]",
	".editor-menu",
	".prosemirror-menu",
	".ProseMirror-menubar"
].join(", ");
function isElement(value) {
	return Boolean(value && typeof value === "object" && value.nodeType === 1 && value.style?.setProperty);
}
function isEditableSurface(value) {
	if (!isElement(value)) return false;
	return value.isContentEditable || value.getAttribute("contenteditable") === "true";
}
/**
* Find Foundry's live ProseMirror surface even if a future implementation
* places it in a shadow root or an iframe.
*/
function findEditableSurface(root) {
	if (isEditableSurface(root)) return root;
	const direct = root.querySelector(EDITABLE_SURFACE_SELECTOR);
	if (direct) return direct;
	for (const element of root.querySelectorAll("*")) {
		if (element.shadowRoot) {
			const shadowMatch = findEditableSurface(element.shadowRoot);
			if (shadowMatch) return shadowMatch;
		}
		if (element.tagName === "IFRAME") {
			const frameDocument = element.contentDocument;
			if (frameDocument) {
				const frameMatch = findEditableSurface(frameDocument);
				if (frameMatch) return frameMatch;
			}
		}
	}
	return null;
}
function nearestSharedContainer(first, second) {
	let candidate = first.parentElement;
	while (candidate) {
		if (candidate.contains(second)) return candidate;
		candidate = candidate.parentElement;
	}
	return null;
}
function findEditorToolbar(editor, surface) {
	const surfaceRoot = surface.getRootNode();
	const roots = editor.contains(surface) ? [editor] : [surfaceRoot];
	for (const root of roots) for (const toolbar of root.querySelectorAll(EDITOR_TOOLBAR_SELECTOR)) {
		if (toolbar.contains(surface)) continue;
		if (toolbar.querySelectorAll("button, select, a, [role=\"button\"]").length < 3) continue;
		const layout = nearestSharedContainer(toolbar, surface);
		if (layout) return {
			toolbar,
			layout
		};
	}
	return null;
}
function directChildContaining(container, descendant) {
	let child = descendant;
	while (child.parentElement && child.parentElement !== container) child = child.parentElement;
	return child;
}
function arrangeEditorLayout(editor, surface) {
	const editorParts = findEditorToolbar(editor, surface);
	if (!editorParts) return;
	const { toolbar, layout } = editorParts;
	const content = directChildContaining(layout, surface);
	if (layout.dataset.relisEditorLayout === "stacked" && toolbar.dataset.relisEditorToolbar === "true" && content.dataset.relisEditorContent === "true") return;
	layout.dataset.relisEditorLayout = "stacked";
	layout.style.setProperty("display", "flex", "important");
	layout.style.setProperty("flex-direction", "column", "important");
	layout.style.setProperty("align-items", "stretch", "important");
	layout.style.setProperty("gap", "0.45rem", "important");
	layout.style.setProperty("position", "relative", "important");
	layout.style.setProperty("isolation", "isolate", "important");
	layout.style.setProperty("overflow", "visible", "important");
	toolbar.dataset.relisEditorToolbar = "true";
	toolbar.style.setProperty("position", "relative", "important");
	toolbar.style.setProperty("inset", "auto", "important");
	toolbar.style.setProperty("z-index", "20", "important");
	toolbar.style.setProperty("display", "flex", "important");
	toolbar.style.setProperty("flex-wrap", "wrap", "important");
	toolbar.style.setProperty("align-items", "center", "important");
	toolbar.style.setProperty("gap", "0.3rem", "important");
	toolbar.style.setProperty("width", "100%", "important");
	toolbar.style.setProperty("height", "auto", "important");
	toolbar.style.setProperty("min-height", "2.55rem", "important");
	toolbar.style.setProperty("max-height", "none", "important");
	toolbar.style.setProperty("margin", "0", "important");
	toolbar.style.setProperty("padding", "0.35rem", "important");
	toolbar.style.setProperty("box-sizing", "border-box", "important");
	toolbar.style.setProperty("overflow", "visible", "important");
	toolbar.style.setProperty("pointer-events", "auto", "important");
	toolbar.style.setProperty("list-style", "none", "important");
	toolbar.style.setProperty("background", "#123444", "important");
	toolbar.style.setProperty("border", "1px solid #367487", "important");
	toolbar.style.setProperty("border-radius", "4px", "important");
	toolbar.style.setProperty("box-shadow", "none", "important");
	content.dataset.relisEditorContent = "true";
	content.style.setProperty("position", "relative", "important");
	content.style.setProperty("inset", "auto", "important");
	content.style.setProperty("z-index", "1", "important");
	content.style.setProperty("flex", "1 1 auto", "important");
	content.style.setProperty("width", "100%", "important");
	content.style.setProperty("min-height", "12rem", "important");
	content.style.setProperty("box-sizing", "border-box", "important");
	surface.style.setProperty("inset", "auto", "important");
	surface.style.setProperty("width", "100%", "important");
	surface.style.setProperty("min-height", "12rem", "important");
	surface.style.setProperty("margin", "0", "important");
	surface.style.setProperty("padding", "0.55rem 0.65rem", "important");
	surface.style.setProperty("box-sizing", "border-box", "important");
	surface.style.setProperty("pointer-events", "auto", "important");
}
/**
* Foundry's editor surface is created only after the editor opens. Applying
* the contrast directly to that live node avoids relying on private wrapper
* classes or on CSS crossing a shadow-root boundary.
*/
function revealEditableSurface(editor, surface) {
	surface.dataset.relisEditorSurface = "visible";
	surface.classList.add("relis-live-editor-surface");
	arrangeEditorLayout(editor, surface);
	surface.style.setProperty("color", "#e8f7ff", "important");
	surface.style.setProperty("-webkit-text-fill-color", "#e8f7ff", "important");
	surface.style.setProperty("caret-color", "#87f2ff", "important");
	surface.style.setProperty("font-size", "0.9rem", "important");
	surface.style.setProperty("line-height", "1.5", "important");
	surface.style.setProperty("opacity", "1", "important");
	surface.style.setProperty("visibility", "visible", "important");
	surface.style.setProperty("filter", "none", "important");
	surface.style.setProperty("mix-blend-mode", "normal", "important");
	surface.style.setProperty("position", "static", "important");
	surface.style.setProperty("z-index", "auto", "important");
	for (const child of surface.querySelectorAll("*")) {
		child.style.setProperty("color", "inherit", "important");
		child.style.setProperty("-webkit-text-fill-color", "currentColor", "important");
		child.style.setProperty("opacity", "1", "important");
		child.style.setProperty("visibility", "visible", "important");
		child.style.setProperty("filter", "none", "important");
		child.style.setProperty("mix-blend-mode", "normal", "important");
	}
}
function eventEditableSurface(event) {
	return event.composedPath().find(isEditableSurface);
}
function revealEditorSurface(editor, event) {
	const eventSurface = event ? eventEditableSurface(event) : null;
	if (event && !eventSurface) return false;
	const primaryInput = editor._primaryInput;
	const surface = eventSurface || (isEditableSurface(primaryInput) ? primaryInput : isElement(primaryInput) ? findEditableSurface(primaryInput) : null) || findEditableSurface(editor);
	if (!surface) return false;
	revealEditableSurface(editor, surface);
	return true;
}
function scheduleEditorSurfaceReveal(editor) {
	let attempts = 8;
	const reveal = () => {
		if (revealEditorSurface(editor) || --attempts <= 0) return;
		requestAnimationFrame(reveal);
	};
	queueMicrotask(reveal);
}
function optionElements(root) {
	const options = Array.from(root.querySelectorAll("option"));
	for (const element of root.querySelectorAll("*")) if (element.shadowRoot) options.push(...optionElements(element.shadowRoot));
	return [...new Set(options)];
}
function syncSelectedTraitOptions(selector) {
	const value = selector.value;
	const selected = new Set(normalizeTraitIds(value instanceof Set ? Array.from(value) : value));
	for (const option of optionElements(selector)) option.hidden = selected.has(option.value);
}
function fieldValue(target) {
	if (target.dataset.valueType === "boolean") return target.checked;
	if (target.dataset.valueType === "nullable-number") return target.value === "" ? null : Number(target.value);
	if (target.dataset.valueType === "string-list") return Array.from(new Set(target.value.split(/[,;\n]/).map((value) => value.trim()).filter(Boolean)));
	if (target.dataset.valueType === "string-set") {
		const value = target.value;
		return Array.from(new Set((value instanceof Set ? Array.from(value) : Array.isArray(value) ? value : []).map(String).filter(Boolean)));
	}
	return target.dataset.valueType === "number" ? Number(target.value) : target.value;
}
function structuredFieldUpdate(path, value) {
	const update = { [path]: value };
	const alias = {
		"system.weaponProfile.familyId": "system.weaponProfile.family",
		"system.weaponProfile.skillId": "system.weaponProfile.skillKey",
		"system.weaponProfile.attributeId": "system.weaponProfile.attributeKey",
		"system.weaponProfile.cadenceId": "system.weaponProfile.cadence",
		"system.weaponProfile.chamberingId": "system.weaponProfile.chamberId",
		"system.weaponProfile.pressureClassId": "system.weaponProfile.pressureClass",
		"system.weaponProfile.feedInterfaceId": "system.weaponProfile.feedInterface",
		"system.ammunitionProfile.familyId": "system.ammunitionProfile.family",
		"system.ammunitionProfile.chamberingId": "system.ammunitionProfile.chamberId",
		"system.ammunitionProfile.pressureClassId": "system.ammunitionProfile.pressureClass",
		"system.ammunitionProfile.feedInterfaceIds": "system.ammunitionProfile.feedInterfaces",
		"system.energyProfile.formatId": "system.energyProfile.format",
		"system.energyProfile.powerClassId": "system.energyProfile.powerClass",
		"system.energyProfile.technologyId": "system.energyProfile.technology",
		"system.energyProfile.rechargeMethodId": "system.energyProfile.rechargeMethod",
		"system.energyProfile.rechargeDurationId": "system.energyProfile.rechargeDuration",
		"system.energyProfile.signatureId": "system.energyProfile.signature",
		"system.physical.equipmentProfile.technologyId": "system.physical.equipmentProfile.technology",
		"system.physical.equipmentProfile.technicalSizeId": "system.physical.equipmentProfile.technicalSize",
		"system.protectionProfile.equipTimeId": "system.protectionProfile.equipTime",
		"system.consumableProfile.doseId": "system.consumableProfile.dose",
		"system.consumableProfile.treatmentFamilyId": "system.consumableProfile.treatmentFamily",
		"system.consumableProfile.durationId": "system.consumableProfile.duration",
		"system.consumableProfile.activationId": "system.consumableProfile.activation",
		"system.consumableProfile.areaId": "system.consumableProfile.area"
	}[path];
	if (alias) update[alias] = value;
	if (path === "system.weaponProfile.handsMode") {
		const hands = {
			one: [1, false],
			versatile: [1, true],
			two: [2, false],
			natural: [0, false],
			mountedOrTwo: [2, false]
		}[String(value)] ?? [null, false];
		update["system.weaponProfile.handsRequired"] = hands[0];
		update["system.weaponProfile.handsFlexible"] = hands[1];
	}
	if (path === "system.currencyProfile.currencyId") update["system.currencyProfile.currencyLabel"] = value === "credits" ? "Crédits" : "";
	if (path === "system.energyProfile.kind" && String(value) === "pranaCrystal") {
		update["system.energyProfile.interfaceId"] = "crystalSocket";
		update["system.energyProfile.technologyId"] = "pranaCrystal";
		update["system.energyProfile.technology"] = "pranaCrystal";
		update["system.energyProfile.current"] = null;
		update["system.energyProfile.maximum"] = null;
	}
	return update;
}
var LEGALITY_LABELS = {
	"": "Non applicable",
	free: "Libre",
	declared: "Déclaré",
	regulated: "Réglementé",
	reserved: "Réservé",
	military: "Militaire",
	sovereign: "Souverain",
	prohibited: "Interdit",
	unrecognized: "Non reconnu"
};
var EQUIP_STATE_LABELS = {
	stored: "Rangé",
	carried: "Rangé",
	readied: "Préparé",
	equipped: "Équipé",
	installed: "Installé",
	ground: "Au sol"
};
var CONDITION_LABELS = {
	intact: "Intact",
	worn: "Usé",
	damaged: "Endommagé",
	broken: "Brisé",
	destroyed: "Détruit"
};
var OWNERSHIP_LABELS = {
	owned: "Possédé",
	loaned: "Prêté",
	issued: "Attribué",
	held: "Détenu",
	evidence: "Pièce à conviction"
};
var ACCESSIBILITY_LABELS = {
	ready: "Prêt",
	accessible: "Accessible",
	stored: "Rangé",
	distant: "Distant",
	unavailable: "Indisponible"
};
var CONTAINER_ACCESS_LABELS = {
	normal: "Accès normal",
	quick: "Accès rapide",
	restricted: "Accès restreint",
	sealed: "Scellé"
};
function options(values, labels) {
	return values.map((value) => ({
		value,
		label: labels[value] ?? value
	}));
}
function catalogRows(value) {
	return Object.entries(value ?? {}).map(([label, entry]) => ({
		label,
		value: Array.isArray(entry) ? entry.map(String).join(" ; ") || "—" : entry && typeof entry === "object" ? Object.entries(entry).map(([key, nested]) => `${key} : ${String(nested)}`).join(" ; ") || "—" : String(entry ?? "") || "—"
	}));
}
function attunementDialogContent(contract, savedAnswers) {
	const content = document.createElement("div");
	const panel = document.createElement("div");
	panel.className = "relis-attunement-dialog";
	const introduction = document.createElement("p");
	introduction.textContent = "Les réponses décrivent une résonance, pas une morale. Elles n’accordent aucun bonus mécanique dans ce lot.";
	panel.append(introduction);
	for (const [index, question] of contract.questions.entries()) {
		const field = document.createElement("label");
		field.className = "relis-attunement-question";
		const prompt = document.createElement("span");
		prompt.textContent = `${index + 1}. ${question.prompt}`;
		const select = document.createElement("select");
		select.name = `answer__${question.id}`;
		select.required = true;
		const blank = document.createElement("option");
		blank.value = "";
		blank.textContent = "Choisir une réponse";
		select.append(blank);
		for (const answer of question.options) {
			const option = document.createElement("option");
			option.value = answer.id;
			option.textContent = answer.label;
			option.selected = savedAnswers[question.id] === answer.id;
			select.append(option);
		}
		field.append(prompt, select);
		panel.append(field);
	}
	const tieField = document.createElement("label");
	tieField.className = "relis-attunement-question";
	tieField.hidden = true;
	const tiePrompt = document.createElement("span");
	tiePrompt.textContent = contract.tieBreaker.prompt;
	const tieSelect = document.createElement("select");
	tieSelect.name = "tieAxis";
	tieField.append(tiePrompt, tieSelect);
	panel.append(tieField);
	content.append(panel);
	const readAnswers = () => Object.fromEntries(contract.questions.map(({ id }) => [id, panel.querySelector(`[name="answer__${id}"]`)?.value ?? ""]));
	const updateTieBreaker = () => {
		const answers = readAnswers();
		if (Object.values(answers).some((value) => !value)) {
			tieField.hidden = true;
			tieSelect.required = false;
			tieSelect.replaceChildren();
			return;
		}
		const resolution = resolveAttunement(contract, answers);
		tieField.hidden = !resolution.needsTieBreaker;
		tieSelect.required = resolution.needsTieBreaker;
		const previous = tieSelect.value;
		tieSelect.replaceChildren();
		const blank = document.createElement("option");
		blank.value = "";
		blank.textContent = "Choisir la phrase conservée";
		tieSelect.append(blank);
		for (const choice of contract.tieBreaker.options.filter(({ axis }) => resolution.topAxes.includes(axis))) {
			const option = document.createElement("option");
			option.value = choice.axis;
			option.textContent = choice.label;
			option.selected = choice.axis === previous;
			tieSelect.append(option);
		}
	};
	panel.addEventListener("change", updateTieBreaker);
	updateTieBreaker();
	return {
		content,
		readAnswers,
		readTieAxis: () => tieSelect.value
	};
}
async function askAttunement(contract, savedAnswers) {
	const dialog = attunementDialogContent(contract, savedAnswers);
	const result = await foundry.applications.api.DialogV2.input({
		window: { title: contract.name },
		content: dialog.content,
		ok: { label: "Accorder le Cœur" },
		modal: true,
		rejectClose: false
	});
	if (!result) return null;
	const values = result.object ?? result;
	return {
		answers: Object.fromEntries(contract.questions.map(({ id }) => [id, String(values[`answer__${id}`] ?? "")])),
		tieAxis: String(values.tieAxis ?? "")
	};
}
async function askAttunementColor(contract, selected) {
	const content = document.createElement("div");
	const field = document.createElement("label");
	field.className = "relis-inventory-dialog-field";
	field.textContent = "Couleur imposée par le MJ";
	const select = document.createElement("select");
	select.name = "colorId";
	for (const color of contract.palette) {
		const option = document.createElement("option");
		option.value = color.id;
		option.textContent = `${color.label} — ${color.meaning}`;
		option.selected = color.id === selected;
		select.append(option);
	}
	field.append(select);
	content.append(field);
	const result = await foundry.applications.api.DialogV2.input({
		window: { title: "Modifier l’accord du Cœur d’Écarlithe" },
		content,
		ok: { label: "Appliquer" },
		modal: true,
		rejectClose: false
	});
	if (!result) return null;
	const values = result.object ?? result;
	return contract.palette.find(({ id }) => id === String(values.colorId ?? "")) ?? null;
}
function withoutAttunementIdentity(description) {
	return description.replace(/<p class="relis-attunement-identity">[\s\S]*?<\/p>/gu, "");
}
function attunedDescription(description, color, subjectName) {
	const safe = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;");
	return `${withoutAttunementIdentity(description)}<p class="relis-attunement-identity"><strong>Accord :</strong> ${safe(color.label)}${subjectName ? ` — lié à ${safe(subjectName)}` : ""}.</p>`;
}
var RelisItemSheet = class extends HandlebarsApplicationMixin(ItemSheetV2) {
	static DEFAULT_OPTIONS = {
		classes: ["relis", "item-sheet"],
		position: {
			width: 760,
			height: 760
		},
		window: { resizable: true }
	};
	static PARTS = { main: { template: "systems/relis/templates/items/item.hbs" } };
	async answerCrystalAttunement() {
		if (!canAnswerAttunement(this.item, Boolean(game.user?.isGM))) {
			ui.notifications.error("L’accord est réservé au propriétaire d’un PJ ou au MJ ; seul le MJ répond pour un PNJ.");
			return;
		}
		const current = this.item.system.attunement ?? {};
		const contract = attunementSessionContract(await loadAttunementContract(), this.item.uuid || this.item.id || this.item.name, String(current.questionnaireVersion ?? ""));
		const response = await askAttunement(contract, { ...current.answers ?? {} });
		if (!response) return;
		const resolution = resolveAttunement(contract, response.answers, response.tieAxis);
		if (!resolution.color || resolution.needsTieBreaker) {
			ui.notifications.error("Une égalité subsiste : choisir la phrase de départage proposée.");
			return;
		}
		const completedAt = (/* @__PURE__ */ new Date()).toISOString();
		const history = Array.from(current.history ?? []);
		history.push(attunementHistoryEntry("answer", current, completedAt));
		const subjectName = this.item.parent?.name ?? "";
		await this.item.update({
			name: `Cœur d’Écarlithe — ${resolution.color.label}`,
			"system.description": attunedDescription(String(current.description ?? this.item.system.description ?? ""), resolution.color, subjectName),
			"system.attunement": {
				state: "attuned",
				questionnaireVersion: contract.contentVersion,
				answers: resolution.answers,
				scores: resolution.scores,
				colorId: resolution.color.id,
				axisIds: resolution.color.axes,
				subjectUuid: this.item.parent?.uuid ?? "",
				subjectName,
				completedAt,
				history
			}
		});
		ui.notifications.info(`Cœur d’Écarlithe accordé : ${resolution.color.label}.`);
	}
	async overrideCrystalAttunement() {
		if (!canManageAttunement(this.item, Boolean(game.user?.isGM))) return;
		const contract = await loadAttunementContract();
		const current = this.item.system.attunement ?? {};
		const color = await askAttunementColor(contract, String(current.colorId ?? ""));
		if (!color) return;
		const completedAt = (/* @__PURE__ */ new Date()).toISOString();
		const history = Array.from(current.history ?? []);
		history.push(attunementHistoryEntry("override", current, completedAt));
		await this.item.update({
			name: `Cœur d’Écarlithe — ${color.label}`,
			"system.description": attunedDescription(String(this.item.system.description ?? ""), color, this.item.parent?.name ?? ""),
			"system.attunement": {
				...current,
				state: "attuned",
				questionnaireVersion: contract.contentVersion,
				colorId: color.id,
				axisIds: color.axes,
				subjectUuid: this.item.parent?.uuid ?? "",
				subjectName: this.item.parent?.name ?? "",
				completedAt,
				history
			}
		});
	}
	async resetCrystalAttunement() {
		if (!canManageAttunement(this.item, Boolean(game.user?.isGM))) return;
		const current = this.item.system.attunement ?? {};
		const changedAt = (/* @__PURE__ */ new Date()).toISOString();
		const history = Array.from(current.history ?? []);
		history.push(attunementHistoryEntry("reset", current, changedAt));
		await this.item.update({
			name: "Cœur d’Écarlithe incolore",
			"system.description": withoutAttunementIdentity(String(this.item.system.description ?? "")),
			"system.attunement": {
				state: "unattuned",
				questionnaireVersion: "",
				answers: {},
				scores: {},
				colorId: "",
				axisIds: [],
				subjectUuid: "",
				subjectName: "",
				completedAt: "",
				history
			}
		});
	}
	async _prepareContext(optionsValue) {
		const context = await super._prepareContext(optionsValue);
		const system = this.item.system;
		const hasPhysical = isPhysicalItemType(this.item.type);
		const isContainer = this.item.type === "container";
		const isEquipment = this.item.type === "equipment";
		const applicability = itemFieldApplicability(this.item.type);
		const canEditDescription = Boolean(this.item.isOwner && (game.user?.isGM || system.permissions?.playerEditableDescription));
		const canManageDescriptionPermission = Boolean(this.item.isOwner && game.user?.isGM);
		const canEditTraits = Boolean(this.item.isOwner);
		const selectedTraitIds = normalizeTraitIds(system.traits);
		const traitOptions = traitChoices(selectedTraitIds);
		const description = String(system.description ?? "");
		const enrichedDescription = await foundry.applications.ux.TextEditor.implementation.enrichHTML(description, {
			async: true,
			relativeTo: this.item,
			secrets: this.item.isOwner
		});
		const sourceRef = system.meta?.sourceRef ?? {};
		const hasSourceRef = Boolean(sourceRef.relisId || sourceRef.uuid);
		let sourceDocument = null;
		if (sourceRef.uuid) try {
			sourceDocument = await foundry.utils.fromUuid(String(sourceRef.uuid));
		} catch {
			sourceDocument = null;
		}
		if (!sourceDocument && sourceRef.relisId) sourceDocument = [...Array.from(game.items?.contents ?? game.items ?? []), ...Array.from(game.actors?.contents ?? game.actors ?? []).flatMap((actor) => Array.from(actor.items ?? []))].find((candidate) => candidate.system.meta?.relisId === String(sourceRef.relisId)) ?? null;
		const sourceMissing = hasSourceRef && !sourceDocument;
		const updateAvailable = Boolean(sourceDocument && system.meta.sourceVersion && sourceDocument.system.meta?.contentVersion && system.meta.sourceVersion !== sourceDocument.system.meta.contentVersion);
		const manualOverrides = Array.from(system.provenance?.manualOverrides ?? [], String);
		const badges = [{
			label: this.item.parent ? "Exemplaire" : "Source",
			className: this.item.parent ? "" : "relis-state-chip--source"
		}];
		if (manualOverrides.length > 0) badges.push({
			label: "Modifié",
			className: "relis-state-chip--warning"
		});
		if (sourceMissing) badges.push({
			label: "Source absente",
			className: "relis-state-chip--danger"
		});
		else if (updateAvailable) badges.push({
			label: "Mise à jour disponible",
			className: "relis-state-chip--warning"
		});
		const diagnostics = [];
		if (!system.meta?.relisId) diagnostics.push({
			level: "error",
			icon: "fa-circle-exclamation",
			message: "Identifiant RE:LIS absent."
		});
		if (sourceMissing) diagnostics.push({
			level: "warning",
			icon: "fa-link-slash",
			message: "La source n’est plus résoluble. Cet exemplaire demeure autonome et jouable."
		});
		if (updateAvailable) diagnostics.push({
			level: "info",
			icon: "fa-arrow-up-right-dots",
			message: "Une version plus récente de la source existe. Aucune mise à jour automatique n’est appliquée."
		});
		if (hasPhysical && system.physical?.unit === "count") {
			const quantity = Number(system.physical.quantity);
			if (!Number.isInteger(quantity)) diagnostics.push({
				level: "error",
				icon: "fa-circle-exclamation",
				message: "Une quantité en unités doit être entière."
			});
		}
		if (hasPhysical) {
			const source = this.item.toObject?.(true) ?? {};
			for (const diagnostic of materialDiagnostics({
				id: this.item.id,
				name: this.item.name,
				type: this.item.type,
				uuid: this.item.uuid,
				system: source.system ?? system,
				flags: source.flags ?? this.item.flags ?? {}
			})) diagnostics.push({
				level: diagnostic.level,
				icon: diagnostic.level === "error" ? "fa-circle-exclamation" : "fa-triangle-exclamation",
				message: diagnostic.message
			});
		}
		let containerUsage = null;
		if (isContainer && this.item.parent) containerUsage = presentInventory(Array.from(this.item.parent.items ?? []).map((item) => {
			const source = item.toObject?.(true) ?? {};
			return {
				id: item.id,
				name: item.name,
				type: item.type,
				uuid: item.uuid,
				system: source.system ?? item.system ?? {},
				flags: source.flags ?? item.flags ?? {}
			};
		})).rows.find((row) => row.item.id === this.item.id)?.containerUsage ?? null;
		const weaponFeedKind = String(system.weaponProfile?.feedKind ?? "");
		const weaponPhysicalFeedKind = physicalFeedKind(weaponFeedKind, String(system.weaponProfile?.hybridPhysicalFeedKind ?? ""));
		const weaponUsesAmmunition = Array.from(system.weaponProfile?.ammunitionFamilyIds ?? []).length > 0;
		const weaponModeIds = [.../* @__PURE__ */ new Set([...system.catalog?.authorizedModes?.length ? [] : ["single"], ...Array.from(system.weaponProfile?.modeIds ?? [], String)])].filter((value) => Object.hasOwn(FIRE_MODES, value));
		const modeConsumptionRows = (kind) => weaponModeIds.map((mode) => ({
			mode,
			label: FIRE_MODES[mode],
			value: system.weaponProfile?.[`${kind}Consumption`]?.[mode] ?? null,
			path: `system.weaponProfile.${kind}Consumption.${mode}`
		}));
		const isPranaCrystalResource = this.item.type === "resource" && system.energyProfile?.kind === "pranaCrystal";
		const focusProfile = system.catalog?.focusProfile ?? null;
		let attunementContract = null;
		if (isPranaCrystalResource) try {
			attunementContract = await loadAttunementContract();
		} catch (error) {
			diagnostics.push({
				level: "error",
				icon: "fa-circle-exclamation",
				message: error instanceof Error ? error.message : "Questionnaire d’Écarlithe indisponible."
			});
		}
		const attunement = system.attunement ?? {};
		const attunementColor = attunementContract?.palette.find(({ id }) => id === String(attunement.colorId ?? ""));
		const actionHasTest = Boolean(system.test?.configured) || Boolean(system.test?.attributeKey && system.test?.skillKey && system.test?.difficulty !== null && system.test?.difficulty !== void 0);
		return {
			...context,
			item: this.item,
			illustration: illustration(this.item),
			itemTypeLabel: game.i18n.localize(`TYPES.Item.${this.item.type}`),
			system,
			packageVersion: PACKAGE_VERSION,
			editable: this.item.isOwner,
			canEditDescription,
			canManageDescriptionPermission,
			canEditTraits,
			description,
			enrichedDescription,
			traitOptions,
			selectedTraits: selectedTraitIds.map((value) => ({
				value,
				label: traitLabel(value)
			})),
			isAction: this.item.type === "action",
			actionHasTest,
			isWeapon: this.item.type === "weapon",
			isArmor: this.item.type === "armor",
			isAmmunition: this.item.type === "ammunition",
			isConsumable: this.item.type === "consumable",
			isResource: this.item.type === "resource",
			isEquipment,
			showsEquipmentProfile: [
				"weapon",
				"armor",
				"equipment"
			].includes(this.item.type),
			isTechnoBladeFamily: system.weaponProfile?.familyId === "martialTechnoBlade",
			usesProjectileFeed: weaponUsesAmmunition || [
				"chamber",
				"internal",
				"detachable"
			].includes(weaponPhysicalFeedKind),
			usesPhysicalFeedInterface: [
				"chamber",
				"internal",
				"detachable"
			].includes(weaponPhysicalFeedKind),
			usesEnergyFeed: ["energy", "hybrid"].includes(weaponFeedKind),
			usesPranaCrystal: weaponFeedKind === "pranaCrystal",
			usesHybridFeed: weaponFeedKind === "hybrid",
			usesInternalFeed: weaponPhysicalFeedKind === "internal",
			usesChamberFeed: weaponPhysicalFeedKind === "chamber",
			showsWeaponChamber: weaponPhysicalFeedKind === "chamber" || system.weaponProfile?.chamberSeparate,
			usesDetachableFeed: weaponPhysicalFeedKind === "detachable",
			usesReloadProcedure: [
				"chamber",
				"internal",
				"detachable"
			].includes(weaponPhysicalFeedKind) || weaponUsesAmmunition || ["energy", "hybrid"].includes(weaponFeedKind),
			ammunitionConsumptionRows: modeConsumptionRows("ammunition"),
			energyConsumptionRows: modeConsumptionRows("energy"),
			isEnergyTechnoBlade: system.weaponProfile?.familyId === "martialTechnoBlade" && ["vibratoryMaterial", "retractableConductor"].includes(String(system.weaponProfile?.technoBladeVariant ?? "")),
			showsEnergyModeConsumption: ["energy", "hybrid"].includes(weaponFeedKind) && !(system.weaponProfile?.familyId === "martialTechnoBlade" && ["vibratoryMaterial", "retractableConductor"].includes(String(system.weaponProfile?.technoBladeVariant ?? ""))),
			hasProtectionProfile: this.item.type === "armor" || this.item.type === "weapon" && (system.physical?.equipmentProfile?.wearForm === "shield" || Boolean(system.protectionProfile?.kind)),
			hasEnergyProfile: [
				"armor",
				"equipment",
				"consumable",
				"resource"
			].includes(this.item.type),
			isPranaCrystalResource,
			isFocalizer: Boolean(focusProfile),
			focusProfile,
			crystalAttunement: isPranaCrystalResource ? {
				state: String(attunement.state ?? "unattuned"),
				stateLabel: attunement.state === "attuned" ? "Accordé" : "Incolore, non accordé",
				colorLabel: attunementColor?.label ?? "Incolore",
				colorHex: attunementColor?.hex ?? "transparent",
				colorMeaning: attunementColor?.meaning ?? "Aucune résonance enregistrée.",
				subjectName: String(attunement.subjectName ?? ""),
				completedAt: String(attunement.completedAt ?? ""),
				historyCount: Number(attunement.history?.length ?? 0),
				canAnswer: Boolean(attunementContract && canAnswerAttunement(this.item, Boolean(game.user?.isGM))),
				canManage: Boolean(attunementContract && canManageAttunement(this.item, Boolean(game.user?.isGM))),
				hasActor: Boolean(this.item.parent)
			} : null,
			isEnergyResource: this.item.type === "resource" && Boolean(system.energyProfile?.kind),
			hasSupplyProfile: ["armor", "equipment"].includes(this.item.type),
			hasPhysical,
			technicalSlotRows: technicalSlotRows(system.physical?.equipmentProfile ?? {}),
			...classificationContext(system.physical?.equipmentProfile ?? {}, this.item.type, Boolean(game.user?.isGM)),
			equipmentSlotHint: this.item.type === "weapon" ? "Choisir Bouclier uniquement pour un véritable bouclier ; les mains nécessaires viennent de sa source." : this.item.type === "armor" ? "Casques, protections de membres, combinaisons et exo-armures utilisent les emplacements d’armure." : this.item.type === "equipment" ? "Une forme unique par objet. Les ornements décoratifs ne donnent aucun bonus implicite. Les capacités appartiennent au corps." : "Aucun emplacement corporel pour ce type ; l’installation sur un hôte reste distincte.",
			equipmentSlotErrors: slotProfileErrors(system.physical?.equipmentProfile ?? {}, this.item.type),
			legacyEquipmentSlot: legacySlot(system.physical?.equipmentProfile ?? {}),
			equipmentFamilies: {
				"": "Selon le type d’objet",
				manipulable: "Objet manipulable",
				wearable: "Équipement portable",
				resource: "Ressource ou consommable"
			},
			equipmentProfileGroups: hasPhysical ? equipmentProfileGroups(system.physical?.equipmentProfile ?? {}, (value) => game.i18n.localize(value), this.item.type) : [],
			isContainer,
			applicability,
			hasCatalog: hasCatalogFields(applicability),
			hasSourceRef,
			itemRole: this.item.parent ? hasSourceRef ? "Exemplaire lié à une source" : "Exemplaire autonome" : "Source ou modèle de monde",
			isOwnedPhysical: Boolean(this.item.parent && hasPhysical),
			equipmentLabel: EQUIP_STATE_LABELS[system.physical?.equipState] ?? "Rangé",
			badges,
			diagnostics,
			manualOverrides,
			requirementCount: Number(system.requirementRefs?.length ?? 0),
			effectRefCount: Number(system.effectRefs?.length ?? 0),
			physicalTotals: hasPhysical ? physicalTotals(system.physical) : null,
			containerUsage,
			canonicalCatalogRows: catalogRows(system.catalog ?? {}),
			qualityOptions: [{
				value: "",
				label: "Non applicable"
			}, ...QUALITY_GRADE_LABELS.map((label, value) => ({
				value,
				label
			}))],
			rarityOptions: [{
				value: "",
				label: "Non applicable"
			}, ...STRUCTURAL_RARITY_LABELS.map((label, value) => ({
				value,
				label
			}))],
			legalityOptions: options(["", ...LEGALITY_STATES], LEGALITY_LABELS),
			quantityUnitOptions: options(QUANTITY_UNITS, {}),
			equipStateOptions: options(EQUIP_STATES.filter((state) => state !== "carried"), EQUIP_STATE_LABELS),
			selectedEquipState: system.physical?.equipState === "carried" ? "stored" : system.physical?.equipState,
			conditionOptions: options(ITEM_CONDITIONS, CONDITION_LABELS),
			ownershipOptions: options(OWNERSHIP_STATES, OWNERSHIP_LABELS),
			accessibilityOptions: options(ACCESSIBILITY_STATES, ACCESSIBILITY_LABELS),
			containerAccessOptions: options(CONTAINER_ACCESS_RULES, CONTAINER_ACCESS_LABELS),
			attributes: Object.entries(ATTRIBUTE_LABELS).map(([key, label]) => ({
				key,
				label
			})),
			skills: Object.entries(SKILL_DEFINITIONS).map(([key, definition]) => ({
				key,
				label: definition[0]
			})),
			masteryRanks: Object.entries(MASTERY_LABELS).map(([key, label]) => ({
				key,
				label
			})),
			weaponFamilyOptions: labelsWithBlank(WEAPON_FAMILIES),
			weaponSupportOptions: labelsWithBlank(WEAPON_SUPPORTS),
			accessOptions: labelsWithBlank(WEAPON_ACCESS),
			weaponHandsOptions: labelsWithBlank(WEAPON_HANDS),
			weaponSkillOptions: labelsWithBlank(WEAPON_SKILLS),
			weaponAttributeOptions: labelsWithBlank(WEAPON_ATTRIBUTES),
			accuracyOptions: [{
				value: "",
				label: "Non renseignée"
			}, ...ACCURACY_VALUES.map((value) => ({
				value,
				label: value > 0 ? `+${value}` : String(value)
			}))],
			damageDieOptions: labelsWithBlank(Object.fromEntries(DAMAGE_DICE.map((value) => [value, value]))),
			damageAttributeOptions: labelsWithBlank(DAMAGE_ATTRIBUTES),
			damageTypeOptions: DAMAGE_TYPES,
			damageSourceOptions: DAMAGE_SOURCES,
			technoBladeOptions: labelsWithBlank(TECHNO_BLADE_VARIANTS),
			attackModeOptions: {
				"": "Non renseigné",
				melee: "Mêlée",
				ranged: "Distance",
				thrown: "Lancée",
				mounted: "Montée",
				natural: "Naturelle matérielle"
			},
			defenseTargetOptions: labelsWithBlank(DEFENSE_TARGETS, "Non renseignée"),
			rangeKindOptions: {
				"": "Non renseigné",
				contact: "Contact",
				thrown: "Lancée",
				increments: "Portées chiffrées",
				zone: "Zone",
				special: "Spéciale"
			},
			feedKindOptions: Object.fromEntries(["", ...allowedFeedKinds(String(system.weaponProfile?.familyId ?? ""), String(system.weaponProfile?.technoBladeVariant ?? ""))].map((value) => [value, value ? FEED_KINDS[value] : "Non renseignée"])),
			hybridPhysicalFeedOptions: labelsWithBlank(PHYSICAL_FEED_KINDS, "Choisir le côté physique"),
			protectionKindOptions: this.item.type === "weapon" ? labelsWithBlank({ shield: "Bouclier porté" }) : labelsWithBlank(ARMOR_KINDS),
			armorLayerOptions: ARMOR_KINDS,
			barrierKindOptions: labelsWithBlank(BARRIER_KINDS),
			chamberingOptions: labelsWithBlank(CHAMBERINGS),
			pressureClassOptions: labelsWithBlank(PRESSURE_CLASSES),
			feedInterfaceOptions: labelsWithBlank(FEED_INTERFACES),
			cadenceOptions: labelsWithBlank(FIRE_CADENCES),
			recoilOptions: [{
				value: "",
				label: "Non renseigné"
			}, ...[
				0,
				1,
				2,
				3,
				4,
				5
			].map((value) => ({
				value,
				label: String(value)
			}))],
			fireModeOptions: FIRE_MODES,
			acousticSignatureOptions: labelsWithBlank(ACOUSTIC_SIGNATURES),
			signatureTagOptions: SIGNATURE_TAGS,
			technologyOptions: labelsWithBlank(TECHNOLOGIES),
			technicalSizeOptions: labelsWithBlank(TECHNICAL_SIZES),
			technicalInterfaceOptions: FEED_INTERFACES,
			materialFamilyOptions: {
				...WEAPON_FAMILIES,
				...ARMOR_KINDS,
				equipment: "Équipement",
				container: "Conteneur"
			},
			batteryFormatOptions: labelsWithBlank(BATTERY_FORMATS),
			powerClassOptions: labelsWithBlank(POWER_CLASSES),
			rechargeMethodOptions: labelsWithBlank(RECHARGE_METHODS),
			durationOptions: labelsWithBlank(DURATIONS),
			coverageOptions: COVERAGE_ZONES,
			environmentProtectionOptions: ENVIRONMENT_PROTECTIONS,
			supplyFeedKindOptions: labelsWithBlank({
				none: FEED_KINDS.none,
				internal: FEED_KINDS.internal,
				detachable: FEED_KINDS.detachable,
				hybrid: FEED_KINDS.hybrid
			}),
			ammunitionFamilyOptions: labelsWithBlank(AMMUNITION_FAMILIES),
			weaponAmmunitionFamilyOptions: Object.fromEntries(allowedAmmunitionFamilies(String(system.weaponProfile?.familyId ?? ""), String(system.weaponProfile?.technoBladeVariant ?? "")).map((value) => [value, AMMUNITION_FAMILIES[value]])),
			ammunitionVariantOptions: labelsWithBlank(AMMUNITION_VARIANTS),
			consumableDoseOptions: labelsWithBlank(CONSUMABLE_DOSES),
			treatmentFamilyOptions: labelsWithBlank(TREATMENT_FAMILIES),
			activationOptions: labelsWithBlank(ACTIVATION_METHODS),
			areaOptions: labelsWithBlank(AREA_SHAPES),
			sealingOptions: {
				"": "Non renseigné",
				none: "Non scellable",
				partial: "Scellement partiel",
				sealed: "Scellable / scellé selon l’état"
			},
			energyKindOptions: {
				"": "Sans profil énergétique",
				battery: "Batterie",
				internal: "Réserve interne",
				generator: "Générateur",
				singleUse: "Source à usage unique",
				pranaCrystal: "Cristal de Prana — incolore, non accordé"
			},
			energyCycleOptions: {
				"": "Non renseigné",
				rechargeable: "Rechargeable",
				consumable: "Consommable",
				hybrid: "Hybride"
			},
			consumableKindOptions: {
				"": "Non renseignée",
				medical: "Médicament ou soin",
				drug: "Stimulant ou drogue",
				toxin: "Poison ou toxine",
				potion: "Potion ou élixir",
				matrix: "Matrice ou cartouche",
				grenade: "Grenade ou projectile consommable",
				mine: "Mine",
				charge: "Charge de démolition",
				utility: "Consommable utilitaire"
			},
			consumableEnergyOptions: {
				"": "Aucune ou non renseignée",
				mana: "Mana",
				prana: "Prana investi",
				flux: "Flux"
			},
			routeOptions: {
				"": "Non renseignée",
				oral: "Orale",
				inhaled: "Inhalée",
				cutaneous: "Cutanée",
				injected: "Injectée",
				infused: "Perfusée",
				contact: "Contact",
				other: "Autre"
			},
			containerKindOptions: {
				general: "Conteneur général",
				magazine: "Chargeur détachable"
			},
			installationKindOptions: {
				"": "Non renseignée",
				accessory: "Accessoire amovible",
				modification: "Modification intégrée",
				improvement: "Amélioration de grade ou valeur"
			},
			consumableSafetyOptions: labelsWithBlank(SAFETY_STATES),
			currencyOptions: labelsWithBlank(CURRENCIES, "Non renseignée")
		};
	}
	async _onRender(context, optionsValue) {
		await super._onRender(context, optionsValue);
		const root = this.element;
		bindEquipmentProfile(root, this.item, (message) => ui.notifications.error(message));
		const descriptionHost = root.querySelector("[data-description-editor-host]");
		if (descriptionHost) {
			const descriptionEditor = foundry.applications.elements.HTMLProseMirrorElement.create({
				name: "system.description",
				value: String(context.description ?? ""),
				enriched: String(context.enrichedDescription ?? ""),
				toggled: true,
				documentUUID: this.item.uuid,
				collaborate: false,
				height: 260,
				disabled: !context.canEditDescription,
				classes: "relis-description-editor",
				dataset: { descriptionEditor: "true" }
			});
			descriptionHost.replaceChildren(descriptionEditor);
			descriptionEditor.addEventListener("open", () => {
				scheduleEditorSurfaceReveal(descriptionEditor);
			});
			for (const eventName of [
				"focusin",
				"beforeinput",
				"input"
			]) descriptionEditor.addEventListener(eventName, (event) => {
				revealEditorSurface(descriptionEditor, event);
			}, { capture: true });
			descriptionEditor.addEventListener("save", (event) => {
				if (!context.canEditDescription) return;
				const value = String(event.currentTarget.value ?? "");
				this.item.update({ "system.description": value });
			});
		}
		if (!this.item.isOwner) for (const control of root.querySelectorAll("input, select, textarea, button")) control.disabled = true;
		for (const element of root.querySelectorAll("[data-document-field]")) element.addEventListener("change", () => {
			if (!this.item.isOwner) return;
			const path = element.dataset.documentField;
			if (!path) return;
			const value = fieldValue(element);
			const update = structuredFieldUpdate(path, value);
			if (path === "system.weaponProfile.familyId") {
				const family = String(value ?? "");
				const currentFeed = String(this.item.system.weaponProfile?.feedKind ?? "");
				const allowed = allowedFeedKinds(family);
				const allowedAmmunition = allowedAmmunitionFamilies(family);
				const currentAmmunition = Array.from(this.item.system.weaponProfile?.ammunitionFamilyIds ?? [], String).filter((entry) => allowedAmmunition.includes(entry));
				update["system.weaponProfile.ammunitionFamilyIds"] = family === "energyLongGun" ? [...allowedAmmunition] : currentAmmunition;
				if (family === "energyLongGun") update["system.weaponProfile.feedKind"] = "energy";
				else if (currentFeed && !allowed.includes(currentFeed)) update["system.weaponProfile.feedKind"] = "";
			}
			if (path === "system.weaponProfile.technoBladeVariant") {
				const feed = requiredTechnoBladeFeed(String(value ?? ""));
				if (feed) update["system.weaponProfile.feedKind"] = feed;
				update["system.weaponProfile.ammunitionFamilyIds"] = [...allowedAmmunitionFamilies("martialTechnoBlade", String(value ?? ""))];
			}
			this.item.update(update);
		});
		const traitSelector = root.querySelector("[data-trait-selector]");
		if (traitSelector) {
			requestAnimationFrame(() => syncSelectedTraitOptions(traitSelector));
			traitSelector.addEventListener("change", (event) => {
				if (!context.canEditTraits) return;
				const value = event.currentTarget.value;
				syncSelectedTraitOptions(event.currentTarget);
				this.item.update({ "system.traits": normalizeTraitIds(value instanceof Set ? Array.from(value) : value) });
			});
		}
		root.querySelector("[data-action='edit-image']")?.addEventListener("click", () => {
			if (!this.item.isOwner) return;
			new foundry.applications.apps.FilePicker.implementation({
				type: "image",
				current: this.item.img,
				callback: (path) => this.item.update({ img: path })
			}).render({ force: true });
		});
		root.querySelector("[data-action='test-item']")?.addEventListener("click", () => {
			const actor = this.item.parent;
			if (!actor) {
				ui.notifications.warn(game.i18n.localize("RELIS.Error.ActorRequired"));
				return;
			}
			actor.rollAction(this.item);
		});
		root.querySelector("[data-action='answer-attunement']")?.addEventListener("click", () => {
			this.answerCrystalAttunement().catch((error) => ui.notifications.error(error instanceof Error ? error.message : String(error)));
		});
		root.querySelector("[data-action='override-attunement']")?.addEventListener("click", () => {
			this.overrideCrystalAttunement().catch((error) => ui.notifications.error(error instanceof Error ? error.message : String(error)));
		});
		root.querySelector("[data-action='reset-attunement']")?.addEventListener("click", () => {
			this.resetCrystalAttunement().catch((error) => ui.notifications.error(error instanceof Error ? error.message : String(error)));
		});
	}
};
// src/sheets/register.ts
function registerSheets() {
	foundry.documents.collections.Actors.registerSheet("relis", RelisActorSheet, {
		types: ["character", "npc"],
		makeDefault: true
	});
	foundry.documents.collections.Items.registerSheet("relis", RelisItemSheet, {
		types: ITEM_TYPES,
		makeDefault: true
	});
}
// src/type-labels.ts
var DOCUMENT_TYPE_REGISTRY = {
	Actor: ACTOR_TYPES,
	Item: ITEM_TYPES,
	JournalEntryPage: JOURNAL_PAGE_TYPES,
	ActiveEffect: ["relisEffect"],
	Combat: [
		"personal",
		"spatial",
		"crisis"
	],
	Combatant: ["participant"],
	ChatMessage: ["relisCard"]
};
function registerDocumentTypeLabels() {
	for (const [documentName, types] of Object.entries(DOCUMENT_TYPE_REGISTRY)) {
		const documentConfig = CONFIG[documentName];
		documentConfig.typeLabels ??= {};
		for (const type of types) documentConfig.typeLabels[type] = `TYPES.${documentName}.${type}`;
	}
}
// src/relis.ts
Hooks.once("init", () => {
	console.log(`RE:LIS | Initialisation ${PACKAGE_VERSION}`);
	CONFIG.Actor.documentClass = RelisActor;
	CONFIG.Item.documentClass = RelisItem;
	registerDocumentTypeLabels();
	registerDataModels();
	registerSettings();
	registerSheets();
	registerIdentityHooks();
	registerCharacterCreationHooks();
	registerIntegrityHooks();
	registerItemHooks();
});
Hooks.once("ready", async () => {
	const textScale = Number(game.settings.get("relis", "ui.textScale") ?? 1);
	document.documentElement.style.setProperty("--relis-text-scale", String(textScale));
	document.body.classList.toggle("relis-high-contrast", Boolean(game.settings.get(SYSTEM_ID, "ui.highContrast")));
	if (game.user?.isGM) try {
		await migrateItemCore();
		const recovered = await recoverPendingInventoryTransfers();
		if (recovered > 0) console.log(`RE:LIS | ${recovered} Item(s) de transfert récupéré(s).`);
		ui.notifications.info(game.i18n.format("RELIS.Ready", { version: PACKAGE_VERSION }));
	} catch (error) {
		console.error("RE:LIS | Échec de la migration ou récupération", error);
		ui.notifications.error(game.i18n.localize("RELIS.Error.ItemMigration"));
	}
});

//# sourceMappingURL=relis.mjs.map