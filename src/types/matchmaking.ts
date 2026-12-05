import type { Id, IsoTimestamp, Region } from './common';
import type { GameModeId } from './game-mode';
import type { VehicleCategory } from './vehicle';

export interface MatchmakingTicket {
  id: Id;
  playerId: Id;
  factionId: Id | null;
  mode: GameModeId;
  region: Region;
  preferredCategory: VehicleCategory | null;
  enqueuedAt: IsoTimestamp;
}

export type QueueStatus = 'open' | 'paused';

export interface MatchmakingQueue {
  id: Id;
  mode: GameModeId;
  region: Region;
  status: QueueStatus;
  tickets: MatchmakingTicket[];
  estimatedWaitSeconds: number;
}
