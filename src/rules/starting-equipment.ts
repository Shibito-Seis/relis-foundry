import { bundle } from "./creation-loadout";
const definitions = [
  ["civil-prudent", "Civil prudent", "ARM11 WPN32 UTL11 UTL49 UTL43 ALM1"],
  ["securite", "Sécurité", "ARM12 131 ARM56 UTL57 UTL60"],
  ["eclaireur", "Éclaireur", "128 WPN45 UTL52 UTL41 UTL15 UTL24 ALM3"],
  ["technicien", "Technicien", "ARM1 WPN31 UTL1 115 UTL40 45 211 197 224"],
  ["medecin-terrain", "Médecin de terrain", "135 133 UTL11 PHA1 PHA3"],
  ["pilote", "Pilote", "129 223 WPN31 UTL47 ALM4"],
  ["operateur-energetique", "Opérateur énergétique", "ARM3 132 134"],
  ["survie-eva", "Survie EVA", "ARM73 UTL1 WPN31 UTL54 CLN46 ALM4"],
] as const;
export const STARTING_EQUIPMENT_PACKAGES = definitions.map(
  ([id, label, spec], index) => {
    const kit = bundle(spec, id, index < 3 ? 3 : 2);
    const raw = kit.price * 0.93,
      step = raw < 100 ? 1 : raw < 1000 ? 5 : 10,
      cost = Math.round(raw / step) * step;
    const saving = kit.price - cost,
      discount = (100 * saving) / kit.price;
    if (cost > 5000 || discount < 5 || discount > 10 || kit.missing)
      throw Error("Paquet invalide · " + label);
    return {
      id: id as string,
      label,
      cost,
      contents: kit.lines,
      levelOneAvailable: true,
      unavailableReason: "",
      detail: kit.price,
      grams: kit.grams,
      saving,
      discount,
      summary:
        kit.summary +
        " · " +
        kit.grams +
        " g · Détail " +
        kit.price +
        " cr · Économie " +
        saving +
        " cr (" +
        discount.toFixed(2) +
        " %)",
    };
  },
);
export type StartingEquipmentPackage =
  (typeof STARTING_EQUIPMENT_PACKAGES)[number];
export type StartingEquipmentPackageContent =
  StartingEquipmentPackage["contents"][number];
export function startingEquipmentPackage(id: string) {
  return STARTING_EQUIPMENT_PACKAGES.find((row) => row.id === id);
}
