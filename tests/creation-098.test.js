import { it, expect } from "vitest";
import {
  createCharacterDraft,
  ancestryTalentCatalogs,
  eligibleInitialTalent,
  reconcileCreationChoices,
  deriveCharacterCreation,
} from "../src/rules/character-creation";
import { bundle, grants } from "../src/rules/creation-loadout";
import { equipmentPlan } from "../src/rules/creation-plan";
import ancestry from "../src/rules/ancestry-catalogs.json";
const talent = (kind, props) => ({
  type: "talent",
  level: 1,
  catalog: { kind, ...props },
});
it("contrôle les 26 Ascendances et exclut chaque parent étranger", () => {
  const d = createCharacterDraft("familles");
  expect(Object.keys(ancestry)).toHaveLength(26);
  for (const [relisId, cats] of Object.entries(ancestry)) {
    d.body.ancestry = { relisId, catalog: { talentCatalogs: ["Ours"] } };
    const family = ancestryTalentCatalogs(d);
    expect([...family]).toEqual([...cats, "Universel"]);
    for (const name of new Set(Object.values(ancestry).flat()))
      expect(
        eligibleInitialTalent(
          d,
          talent("talent-ascendance", { ancestry: name }),
          "ancestry",
        ),
      ).toBe(cats.includes(name));
    if (relisId.includes("BEASTKIN")) {
      expect(family.has("Beastkin universel")).toBe(true);
      expect(
        [...family].filter((x) => /^Beastkin (?!universel)/.test(x)),
      ).toHaveLength(1);
    }
  }
});
it("refuse Domaine culturel proposé mais non acquis et accepte une autre provenance réelle", () => {
  const d = createCharacterDraft("apprenti");
  d.profile.profile = {
    name: "Apprenti / stagiaire",
    catalog: { skillChoices: ["Ingénierie", "Informatique", "Culture"] },
  };
  d.skills.profileChoices = ["engineering", "computing"];
  const t = talent("talent-competence", {
    skill: "Culture",
    prerequisites: "Culture Qualifié",
  });
  d.talents.profileTalent = t;
  const blocked = () =>
    deriveCharacterCreation(d).diagnostics.some(
      (x) => x.step === "talents" && x.level === "error",
    );
  expect(blocked()).toBe(true);
  d.skills.freeChoices = ["culture"];
  expect(blocked()).toBe(false);
  d.skills.freeChoices = [];
  d.path.path = { catalog: { requiredSkills: ["Culture"] } };
  expect(blocked()).toBe(false);
  d.path.path = null;
  reconcileCreationChoices(d);
  expect(d.talents.profileTalent).toBeNull();
});
it("ne consomme aucun choix encore valide et ne tranche pas un quota réduit", () => {
  const d = createCharacterDraft("retour");
  const s = grants
    .find((g) => g.id.includes("AUTOMATIQUE::secondaire"))
    .id.split("::")[0];
  d.path.secondarySpecializations = [{ relisId: s }];
  d.talents.secondaryTalents = [
    talent("talent-specialization", { specializationRef: { relisId: s } }),
  ];
  d.skills.freeChoices = ["culture", "computing", "engineering"];
  d.resources.purchasedPackageIds = ["civil-prudent"];
  d.resources.grantChoices = { tenue: "136", choix: "WPN31" };
  const copy = JSON.parse(JSON.stringify(d));
  copy.path.path = {
    name: "Nouvelle voie",
    catalog: { requiredSkills: ["Culture"] },
  };
  reconcileCreationChoices(copy);
  expect(copy.skills.freeChoices).toEqual(["computing", "engineering"]);
  expect(copy.talents.secondaryTalents).toHaveLength(1);
  expect(d.skills.freeChoices).toHaveLength(3);
  const plan = equipmentPlan(copy);
  expect(plan.free.some((l) => l.key === "131")).toBe(true);
  copy.path.secondarySpecializations = [];
  reconcileCreationChoices(copy);
  expect(copy.talents.secondaryTalents).toEqual([]);
  expect(equipmentPlan(copy).paid).toEqual(plan.paid);
  expect(equipmentPlan(copy).free.some((l) => l.key === "131")).toBe(false);
});
it("charge un seul carreau sans toucher aux achats individuels", () => {
  const b = bundle("WPN80 UTL1", "voie", 3);
  expect(b.grams).toBe(4220);
  expect(b.price).toBe(665);
  const shots = b.lines.filter((x) => x.key === "BOLT-LIGHT");
  expect(shots).toHaveLength(3);
  expect(shots.filter((x) => x.link)).toHaveLength(1);
  expect(bundle("WPN80", "achat", "article").lines).toHaveLength(1);
});
it("réduit les réserves automatiques et fournit deux doses séparées", () => {
  const b = bundle(
    grants.find((g) => g.id.includes("AUTOMATIQUE::secondaire")).options[0],
    "appoint",
    2,
  );
  expect(b.lines.map((l) => [l.key, l.quantity])).toEqual([
    ["131", 1],
    ["M131", 1],
    ["BAL-9P", 12],
    ["M131", 1],
    ["BAL-9P", 12],
  ]);
  expect([b.grams, b.price]).toEqual([1610, 1464]);
  const c = bundle(
    grants.find((g) => g.id.includes("MEDECINE-DE-TERRAIN::principale"))
      .options[0],
    "terrain",
    3,
  );
  expect(c.lines.map((l) => l.key)).toEqual([
    "UTL11",
    "65",
    "PHA2",
    "PHA14",
    "227",
  ]);
  expect([c.grams, c.price]).toEqual([1625, 293]);
});

it("distingue la formation permanente, la perte de parenté et une aptitude temporaire", () => {
  const d = createCharacterDraft("héritage");
  d.body.ancestry = {
    relisId: Object.keys(ancestry).find((k) => k.endsWith("-DEMI-ELFE")),
    catalog: {},
  };
  d.profile.profile = { catalog: { skillChoices: ["Culture"] } };
  d.talents.ancestryTalent = {
    ...talent("talent-ascendance", { ancestry: "Elfe" }),
    relisId: "PRO-TAL-ANC-ELFE-062",
  };
  d.talents.ancestrySkill = "culture";
  const t = talent("talent-competence", { skill: "Culture" });
  d.talents.profileTalent = t;
  expect(eligibleInitialTalent(d, t, "profile")).toBe(true);
  d.body.ancestry = { relisId: "CRE-ANC-001-HUMAIN", catalog: {} };
  reconcileCreationChoices(d);
  expect(d.talents.profileTalent).toBeNull();
  d.talents.ancestryTalent = {
    ...talent("talent-ascendance", { ancestry: "Humain" }),
    relisId: "PRO-TAL-ANC-HUMAIN-001",
  };
  d.talents.ancestrySkill = "culture";
  expect(eligibleInitialTalent(d, t, "profile")).toBe(false);
});
