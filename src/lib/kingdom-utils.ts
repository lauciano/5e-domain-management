import { Kingdom, BUILDINGS } from "@/data/kingdom-data";

export function calculateStats(kingdom: Kingdom) {
  let prosperity = kingdom.baseProsperity;
  let economy = kingdom.baseEconomy;
  let military = kingdom.baseMilitary;

  const hasFarmland = kingdom.buildings.some((b) => b.buildingId === "farmland" && b.count > 0);

  kingdom.buildings.forEach((kb) => {
    const def = BUILDINGS.find((b) => b.id === kb.buildingId);
    if (!def) return;
    prosperity += def.prosperity * kb.count;
    economy += def.economy * kb.count;
    military += def.military * kb.count;

    // Marketplace bonus if farmland exists
    if (kb.buildingId === "marketplace" && hasFarmland) {
      economy += 1 * kb.count; // extra +1 (total becomes +2)
    }
  });

  const influence = Math.ceil((prosperity + economy + military) / 3);

  return { prosperity, economy, military, influence };
}

export function getProsperityModifier(prosperity: number): number {
  return Math.floor(prosperity / 4);
}

export function getEconomyModifier(economy: number): number {
  return Math.floor(economy / 4);
}

export function getMilitaryModifier(military: number): number {
  return Math.floor(military / 4);
}
