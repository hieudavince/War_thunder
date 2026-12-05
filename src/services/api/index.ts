import type { LobbyService, MatchmakingService } from '@/game/multiplayer/interfaces';
import { mockLobby } from './mock/mockLobby';
import { mockMatchmaking } from './mock/mockMatchmaking';

export { catalogApi } from './catalogApi';

/**
 * Composition root for multiplayer services. Phase 5 replaces these with
 * Cloud Functions-backed implementations; pages depend only on the interfaces.
 */
export const matchmakingService: MatchmakingService = mockMatchmaking;
export const lobbyService: LobbyService = mockLobby;
