import type { GameServerEndpoint, GameSession, GameModeId, Id, Lobby, MatchmakingTicket, Region, VehicleCategory } from '@/types';
import type { ClientIntent, ServerMessage } from './protocol';

export type ConnectionState = 'disconnected' | 'connecting' | 'connected' | 'failed';

/** Phase 6: realised by a WebSocket/WebTransport client talking to a dedicated game server. */
export interface GameServerClient {
  readonly state: ConnectionState;
  connect(endpoint: GameServerEndpoint, joinToken: string): Promise<void>;
  disconnect(): void;
  send(intent: ClientIntent): void;
  onMessage(handler: (message: ServerMessage) => void): () => void;
  onStateChange(handler: (state: ConnectionState) => void): () => void;
}

export interface QueueRequest {
  mode: GameModeId;
  region: Region;
  factionId: Id | null;
  preferredCategory: VehicleCategory | null;
}

export type QueueUpdate =
  | { status: 'searching'; elapsedSeconds: number }
  | { status: 'matched'; lobbyId: Id }
  | { status: 'cancelled' }
  | { status: 'error'; message: string };

/** Phase 5. The real implementation calls Cloud Functions that own queue state. */
export interface MatchmakingService {
  enqueue(request: QueueRequest): Promise<MatchmakingTicket>;
  cancel(ticketId: Id): Promise<void>;
  subscribe(ticketId: Id, listener: (update: QueueUpdate) => void): () => void;
}

export interface LobbyService {
  getLobby(lobbyId: Id): Promise<Lobby>;
  setReady(lobbyId: Id, ready: boolean): Promise<Lobby>;
  leave(lobbyId: Id): Promise<void>;
}

/** Phase 6 (trusted backend): provisions a dedicated server for a launching lobby. */
export interface SessionAllocator {
  allocate(lobbyId: Id): Promise<GameSession>;
}

export type { Region };
