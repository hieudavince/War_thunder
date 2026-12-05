import type { Id } from './common';
import type { VehicleCategory } from './vehicle';

export type MissionType = 'capture' | 'recon' | 'escort' | 'destroy' | 'defend' | 'patrol';

export type MissionReward =
  | { kind: 'requisition'; amount: number }
  | { kind: 'vehicle-unlock'; vehicleId: Id }
  | { kind: 'playstyle-xp'; category: VehicleCategory | 'recon' | 'support'; amount: number }
  | { kind: 'cosmetic'; cosmeticId: Id };

export interface Mission {
  id: Id;
  type: MissionType;
  title: string;
  briefing: string;
  scope: 'match' | 'campaign';
  requiredCategory: VehicleCategory | null;
  rewards: MissionReward[];
}
