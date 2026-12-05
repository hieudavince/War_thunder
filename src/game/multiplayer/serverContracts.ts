import type { Id, Match } from '@/types';

/**
 * Sent by a dedicated game server (never a client) to the trusted backend when a match ends.
 * The backend verifies `signature` against a per-server key before applying progression.
 */
export interface MatchResultSubmission {
  matchId: Id;
  sessionId: Id;
  match: Pick<Match, 'winningTeamIndex' | 'teams' | 'endedAt'>;
  playerResults: Array<{
    playerId: Id; kills: number; deaths: number; objectivesCaptured: number; secondsPlayed: number;
  }>;
  signature: string;
}
