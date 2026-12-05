# Firestore data structure proposal

| Path | Contents | Client read | Client write |
| --- | --- | --- | --- |
| `factions/{id}` `vehicles/{id}` `weapons/{id}` `maps/{id}` `missions/{id}` `gameModes/{id}` | Static catalogue, mirrors `src/types` | signed-in | never |
| `players/{uid}` | `callsign`, `selectedFactionId`, `avatarAssetId`, `settings`, `stats`, `createdAt` | signed-in | owner: `callsign`, `selectedFactionId`, `settings` only; create with zeroed stats |
| `players/{uid}/private/progression` | `PlayerProgression` | owner | never |
| `players/{uid}/private/entitlements` | purchased cosmetics (no gameplay power) | owner | never |
| `matchmakingQueues/{queueId}/tickets/{ticketId}` | `MatchmakingTicket` | never | never (via callable) |
| `lobbies/{lobbyId}` | `Lobby` + `memberIds: string[]` | members | never (via callable) |
| `matches/{matchId}` | `Match` + `playerIds: string[]` | participants | never |
| `sessions/{sessionId}` | `GameSession` (no tokens stored) | never | never |
| `admin/{doc}` | Operational data | admins | never |

Notes:

- `memberIds` / `playerIds` are denormalised fields so security rules can authorise reads without extra lookups.
- Account roles live in **custom auth claims** (`roles: ['admin']`), not in a document a client could attempt to edit.
- Stats and progression are updated by Cloud Functions after validating a signed `MatchResultSubmission`.
- Queue state belongs in a server-owned store. If queue churn grows large, move tickets to Redis or the matchmaker of your game-server vendor and keep only results in Firestore.
- Add composite indexes in `firestore.indexes.json` when real queries need them.
