// Les identifiants sont ceux des sources canoniques, jamais le nom de la fiche en jeu.
export const reserved = ["items/weapons/weapon-heavy-revolver.webp"];
const exceptions = {
  "MAT-WPN-034-REVOLVER-DE-CAMPAGNE": "items/weapons/weapon-revolver.webp",
  "MAN-0-01": "spells/mana/spell-mana-trait-de-mana.webp",
  "PRA-0-01": "spells/prana/spell-prana-impact-pranique.webp",
  "FLX-0-01": "spells/flux/spell-flux-cisaillement-de-flux.webp",
};
const slugs =
  "group-beastkin human elman beastkin-fox beastkin-cat beastkin-feline beastkin-dog beastkin-wolf beastkin-lizard beastkin-bear beastkin-mouse group-half-beastkin elf half-elf dwarf half-dwarf gnome half-gnome iaa esman half-beastkin-fox half-beastkin-cat half-beastkin-feline half-beastkin-dog half-beastkin-wolf half-beastkin-lizard half-beastkin-bear half-beastkin-mouse".split(
    " ",
  );
const slug = (s) =>
  String(s)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/gu, "-")
    .replace(/^-|-$/gu, "");
const folders = {
  "Générateurs de champ": "energy",
  "Matériel médical": "medical",
  "Informatique et liaisons": "electronics",
  "Accessoires corporels": "accessories",
  Outillage: "tools",
  Exploration: "survival",
  Ingénierie: "tools",
  "Accessoires de spécialité": "accessories",
  Survie: "survival",
  Alimentation: "food",
  Soins: "medical",
  Réparation: "tools",
  "Réserves électriques": "energy",
};
function materialFolder(e, c) {
  if (e.relisId.startsWith("MAT-EQP-MOD-")) return "modules";
  if (c.facets?.Port?.includes("clothing")) return "clothing";
  return (
    {
      armor: "armor",
      weapon: "weapons",
      container: "containers",
      ammunition: "ammunition",
    }[e.type] ??
    folders[c.facets?.Famille?.[0]] ??
    "miscellaneous"
  );
}
export const pending = "politique graphique à définir";
export function iconSpec(entry, pack) {
  const id = entry.relisId,
    c = entry.system.catalog ?? {},
    type = entry.type;
  let category = pack.name,
    sub = c.facets?.["Sous-famille"]?.[0] ?? "",
    file = null,
    parent = null,
    policy = pending;
  if (type === "ancestry") {
    const number = Number(id.split("-")[2]);
    sub = slugs[number] ?? slug(id);
    if (c.selectable !== false) file = "ancestries/ancestry-" + sub + ".webp";
    else sub = "groupe non sélectionnable";
  } else if (type === "power") {
    const tradition = pack.name.split("-").pop();
    sub = tradition;
    file =
      "spells/" + tradition + "/spell-" + tradition + "-" + slug(id) + ".webp";
  } else if (pack.name.startsWith("material-")) {
    const folder = materialFolder(entry, c);
    file = "items/" + folder + "/" + type + "-" + slug(id) + ".webp";
  } else if (type === "talent") {
    policy = "mutualisée";
    let key;
    switch (c.kind) {
      case "talent-competence":
        sub = c.skill;
        key = sub === "Tir" ? "shooting" : "skill-" + slug(sub);
        break;
      case "talent-specialization": {
        const spec = c.specializationRef?.relisId;
        if (!spec?.startsWith("PRO-SPE-"))
          throw Error("Spécialisation sans référence " + id);
        sub = c.specializationRef.labelSnapshot;
        key = "specialization-" + slug(spec);
        parent = "talents/talent-path-" + spec.split("-")[2] + ".webp";
        break;
      }
      case "talent-ascendance":
        sub = c.ancestry;
        key = "ancestry-" + slug(id.replace(/^PRO-TAL-ANC-|-[0-9]+$/gu, ""));
        break;
      case "talent-general":
        sub = c.family;
        key = "general-" + slug(sub);
        break;
      case "talent-vampirique":
        sub = c.family;
        key = "vampire-" + slug(sub);
        break;
      default:
        throw Error("Famille de Talent à classer " + id);
    }
    if (!sub) throw Error("Classement du Talent absent " + id);
    file = "talents/talent-" + key + ".webp";
  }
  file = exceptions[id] ?? file;
  if (file && type !== "talent") policy = "individuelle";
  const generic = [
    parent,
    sub && type !== "talent" && policy !== pending
      ? "defaults/" + slug(category) + "-" + slug(sub) + ".webp"
      : null,
    "defaults/" + slug(category) + ".webp",
    "defaults/" + type + ".webp",
    "defaults/relis-" + type + ".svg",
  ].filter(Boolean);
  return {
    id,
    name: entry.name,
    type,
    category,
    sub,
    policy,
    key: file?.split("/").pop().replace(".webp", "") ?? null,
    expected: file,
    generic,
  };
}
