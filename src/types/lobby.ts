import type { Id, IsoTimestamp, Region } from './common';
import type { GameModeId } from './game-mode';

export type LobbyStatus = 'open' | 'locked' | 'launching' | 'closed';

export interface LobbyMember {
  playerId: Id;
  callsign: string;
  factionId: Id | null;
  teamIndex: number;
  ready: boolean;
}

export interface Lobby {
  id: Id;
  hostId: Id;
  mode: GameModeId;
  mapId: Id;
  region: Region;
  status: LobbyStatus;
  maxPlayers: number;
  members: LobbyMember[];
  createdAt: IsoTimestamp;
}
