import type { Id, ThemeBounds1to5 } from './common';
import type { VehicleCategory } from './vehicle';

export interface Doctrine {
  name: string;
  summary: string;
  /** How strongly the faction leans on each branch (1 weak … 5 dominant). */
  emphasis: Record<VehicleCategory, ThemeBounds1to5>;
}

export interface FactionVisualIdentity {
  primaryColor: string;
  secondaryColor: string;
  emblemAssetId: Id | null;
  camoPattern: string;
}

export interface Faction {
  id: Id;
  name: string;
  shortName: string;
  tagline: string;
  doctrine: Doctrine;
  strengths: string[];
  weaknesses: string[];
  visualIdentity: FactionVisualIdentity;
  /** Vehicles the faction can field. Every roster entry must be a distinct design. */
  rosterVehicleIds: Id[];
  /** Recon / patrol vehicles every player starts a match with. */
  startingVehicleIds: Id[];
}
