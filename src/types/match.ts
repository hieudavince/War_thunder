import type { Id, IsoTimestamp, Region } from './common';
import type { GameModeId } from './game-mode';

export type MatchStatus = 'forming' | 'loading' | 'in-progress' | 'completed' | 'aborted';

export interface MatchTeam {
  index: number;
  factionId: Id;
  playerIds: Id[];
  score: number;
}

/** Final record. Written only by trusted server code after validating the session. */
export interface Match {
  id: Id;
  mapId: Id;
  mode: GameModeId;
  status: MatchStatus;
  region: Region;
  teams: MatchTeam[];
  createdAt: IsoTimestamp;
  startedAt: IsoTimestamp | null;
  endedAt: IsoTimestamp | null;
  winningTeamIndex: number | null;
}
