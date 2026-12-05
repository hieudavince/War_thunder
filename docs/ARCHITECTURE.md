# Architecture

## Principles

1. **The server decides combat.** The browser sends intents ("turn left", "fire mount 1"). It never
   reports hits, damage, kills or scores. See `src/game/multiplayer/protocol.ts`.
2. **Firebase is the platform backend, not the game server.** Firestore is good for profiles, catalogue
   data, lobbies and results. It is not suited to tick-rate combat sync (latency, per-document write limits,
   per-operation cost), so battles run on a dedicated server added in Phase 6.
3. **Pages are thin.** Logic lives in `game/`, data access in `services/`, state in `store/`.
4. **Depend on interfaces.** Pages call `MatchmakingService`, `LobbyService` and `CatalogApi`. Today those are
   mocks; later they are swapped in `services/api/index.ts` without touching pages.
5. **Mock data is labelled.** Every mock path shows a `Notice` in the UI and is documented below.

## Layers

```
pages/ ─► hooks/ ─► services/api ─► (mock now | Cloud Functions / Firestore later)
   │         │
   │         └──► store/ (Zustand: auth, settings, selection)
   └──► components/ ─► game/ (pure rules + interfaces) ─► types/
rendering/ (three.js, lazy) ─► services/assets ─► services/firebase/storageService
```

| Layer | Allowed to import | Must not import |
| --- | --- | --- |
| `types/` | nothing | everything else |
| `game/` | `types/` | React, Firebase, `services/` |
| `data/` | `types/` | React, Firebase |
| `services/` | `types/`, `game/` interfaces, `config/`, `data/` (mocks only) | `pages/`, `components/` |
| `hooks/`, `store/` | above layers | `pages/` |
| `components/`, `pages/` | everything above | — |

## Multiplayer architecture (target)

```
 Browser ──HTTPS callable──► Cloud Functions ──► Firestore (queues, lobbies, matches)
    │                              │
    │                              └─ allocateGameSession ─► Game server fleet (Phase 6)
    │                                                          (Agones/Fly/GameLift/own hosts)
    └──────── WebSocket / WebTransport, short-lived join token ───────►  Dedicated game server
                                                                          └─ authoritative simulation
                                                                          └─ signed MatchResultSubmission ─► Cloud Functions
```

Stages, each with its own interface so they can be built and replaced independently:

| Concern | Interface | Owner |
| --- | --- | --- |
| Authentication | `authService` | Firebase Auth (+ custom claims for roles) |
| Player profile | `playerService` | Firestore `players/{uid}` |
| Matchmaking | `MatchmakingService` | Cloud Functions + server-owned queue |
| Lobby | `LobbyService` | Cloud Functions + Firestore |
| Session allocation | `SessionAllocator` | Trusted backend |
| Live simulation | `GameServerClient` (client side) | Dedicated server |
| Combat maths | `PenetrationCalculator`, `BallisticsSolver`, `DamageResolver` | Dedicated server |
| Results and progression | `MatchResultSubmission`, `ContractEvaluator` | Trusted backend |

### Trust boundaries

- Join tokens are minted per player, short-lived, and never stored in client persistence.
- Game servers authenticate to the backend with a per-server key. Result payloads are signed.
- Firestore rules block client writes to stats, progression, lobbies, matches and queues.
- Admin roles are custom claims set only by the Admin SDK. UI route guards are convenience, not security.
- App Check is enabled on callable functions to cut abuse from non-genuine clients. It is not a substitute for server validation.

## Combat design hooks

`Vehicle` carries `ArmorZone[]` (thickness, slope, normal, which modules each plate shields),
`VehicleModule[]` (volume, durability, flammable, explosive) and `CrewPosition[]`. `Projectile` carries
a penetration table and ricochet angle. A hit resolves as: ballistics → armour zone → effective thickness
(`game/combat/armor.ts`) → internal module/crew intersection → `DamageReport`. No hit-point bar exists in the model.

## Progression without a tech tree

`PlayerProgression` tracks requisition, faction standing, playstyle XP and unlocked vehicles. Vehicles unlock via
`VehicleAvailability` (starter, requisition cost, or a contract). Matches begin with a faction's `startingVehicleIds`
(recon/patrol); objectives and contracts widen what the player can field.

## What is mocked today

| Area | Mock | Real replacement |
| --- | --- | --- |
| Catalogue (factions, vehicles, maps…) | `services/api/catalogApi.ts` + `data/` | Firestore (Phase 3) |
| Matchmaking | `services/api/mock/mockMatchmaking.ts` | Cloud Functions (Phase 5) |
| Lobby | `services/api/mock/mockLobby.ts` | Cloud Functions + Firestore (Phase 5) |
| Battle loading | timer in `BattleLoadingPage` | Game server handshake (Phase 6) |
| Offline preview player | `data/mockPlayer.ts` | Real Firebase account |
| 3D vehicle | block in `rendering/ModelViewer.tsx` | GLB via `resolveAssetUrl` (Phase 4) |

Auth, profile reads/writes and storage are real Firebase code. They only run once `.env.local` is filled in.
