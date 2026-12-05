import type { Faction, GameMap, GameModeConfig, Mission, Vehicle, Weapon } from '@/types';
import { FACTIONS } from '@/data/factions';
import { GAME_MODES } from '@/data/gameModes';
import { MAPS } from '@/data/maps';
import { MISSIONS } from '@/data/missions';
import { VEHICLES } from '@/data/vehicles';
import { WEAPONS } from '@/data/weapons';

/** Read-only game data. Phase 3 swaps the implementation for Firestore without touching pages. */
export interface CatalogApi {
  listFactions(): Promise<Faction[]>;
  listVehicles(): Promise<Vehicle[]>;
  listWeapons(): Promise<Weapon[]>;
  listMaps(): Promise<GameMap[]>;
  listMissions(): Promise<Mission[]>;
  listGameModes(): Promise<GameModeConfig[]>;
}

/** MOCK: serves bundled placeholder data. */
export const catalogApi: CatalogApi = {
  listFactions: async () => FACTIONS,
  listVehicles: async () => VEHICLES,
  listWeapons: async () => WEAPONS,
  listMaps: async () => MAPS,
  listMissions: async () => MISSIONS,
  listGameModes: async () => GAME_MODES,
};
