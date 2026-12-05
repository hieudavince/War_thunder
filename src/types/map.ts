import type { Id, Vec3 } from './common';
import type { GameModeId } from './game-mode';

export type EnvironmentLayer = 'land' | 'sea' | 'air' | 'littoral' | 'subsurface';

export interface ObjectiveZone {
  id: Id;
  name: string;
  center: Vec3;
  radiusM: number;
  layer: EnvironmentLayer;
}

export interface SpawnZone {
  id: Id;
  teamIndex: number;
  center: Vec3;
  radiusM: number;
  layer: EnvironmentLayer;
}

export interface GameMap {
  id: Id;
  name: string;
  description: string;
  sizeKm: { width: number; height: number };
  layers: EnvironmentLayer[];
  supportedModes: GameModeId[];
  maxPlayers: number;
  objectives: ObjectiveZone[];
  spawns: SpawnZone[];
  assetId: Id | null;
}
