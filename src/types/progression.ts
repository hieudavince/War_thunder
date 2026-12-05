import type { Id, IsoTimestamp } from './common';

export type Playstyle = 'armor' | 'air' | 'naval' | 'submarine' | 'recon' | 'support';

export interface FactionStanding {
  factionId: Id;
  standing: number;
  contractsCompleted: number;
}

export interface ContractProgress {
  contractId: Id;
  progress: number;
  target: number;
  startedAt: IsoTimestamp;
}

/**
 * Server-owned. Clients may read their own document but can never write it.
 * No tech tree: vehicles are unlocked by objectives, contracts or requisition.
 */
export interface PlayerProgression {
  playerId: Id;
  requisition: number;
  factionStanding: Record<Id, FactionStanding>;
  playstyleXp: Record<Playstyle, number>;
  unlockedVehicleIds: Id[];
  unlockedCosmeticIds: Id[];
  activeContracts: ContractProgress[];
  updatedAt: IsoTimestamp;
}
