import type { Account, Player, PlayerProgression } from '@/types';

/** Used ONLY in offline preview mode. Never written to any backend. */
const now = new Date().toISOString();

export const MOCK_ACCOUNT: Account = {
  uid: 'offline-preview', email: 'preview@coldfront.local', emailVerified: true,
  roles: ['player', 'admin'], status: 'active', createdAt: now, lastLoginAt: now,
};

export const MOCK_PLAYER: Player = {
  id: 'offline-preview', callsign: 'Preview-1', selectedFactionId: null, avatarAssetId: null, createdAt: now,
  stats: { matchesPlayed: 42, wins: 23, losses: 19, vehicleKills: 118, objectivesCaptured: 17, secondsInService: 91800 },
  settings: { preferredMode: 'tactical', uiScale: 1, masterVolume: 0.7, invertPitch: false },
};

export const MOCK_PROGRESSION: PlayerProgression = {
  playerId: 'offline-preview', requisition: 1250,
  factionStanding: {}, playstyleXp: { armor: 3200, air: 800, naval: 450, submarine: 0, recon: 2100, support: 300 },
  unlockedVehicleIds: ['adc-lrv4-pathfinder', 'vlg-brm3-zaryad', 'brl-svr1-ulv', 'pml-pb12-shirase'],
  unlockedCosmeticIds: [], activeContracts: [], updatedAt: now,
};
