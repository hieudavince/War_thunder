import type { Id, IsoTimestamp } from './common';
import type { GameModeId } from './game-mode';

export type AccountRole = 'player' | 'moderator' | 'admin';
export type AccountStatus = 'active' | 'suspended' | 'banned';

/** Identity + access data. Owned by the auth system; roles are set server-side only. */
export interface Account {
  uid: Id;
  email: string | null;
  emailVerified: boolean;
  roles: AccountRole[];
  status: AccountStatus;
  createdAt: IsoTimestamp;
  lastLoginAt: IsoTimestamp;
}

export interface PlayerStats {
  matchesPlayed: number;
  wins: number;
  losses: number;
  vehicleKills: number;
  objectivesCaptured: number;
  secondsInService: number;
}

export interface PlayerSettings {
  preferredMode: GameModeId;
  uiScale: number;
  masterVolume: number;
  invertPitch: boolean;
}

/** Public-facing profile. Stats are written by trusted server code only. */
export interface Player {
  id: Id; // equals Account.uid
  callsign: string;
  selectedFactionId: Id | null;
  avatarAssetId: Id | null;
  stats: PlayerStats;
  settings: PlayerSettings;
  createdAt: IsoTimestamp;
}
