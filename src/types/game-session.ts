import type { Id, IsoTimestamp, Region } from './common';

export type GameSessionStatus = 'allocating' | 'ready' | 'running' | 'finished' | 'failed';

export interface GameServerEndpoint {
  host: string;
  port: number;
  region: Region;
  transport: 'websocket' | 'webtransport' | 'udp-relay';
}

/** Binds a lobby/match to a dedicated server instance. Issued by trusted backend code. */
export interface GameSession {
  id: Id;
  matchId: Id;
  status: GameSessionStatus;
  protocolVersion: number;
  endpoint: GameServerEndpoint | null;
  /** Short-lived, per-player join token minted server-side. Never persisted client-side. */
  joinTokenExpiresAt: IsoTimestamp | null;
  createdAt: IsoTimestamp;
}
