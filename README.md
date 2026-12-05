# Cold Front: Combined Arms Warfare

An online multiplayer combined-arms game set in an alternate-history Cold War (1980s–1990s).
This repository is the **Phase 1 foundation**: application shell, architecture, interfaces and Firebase scaffolding.
There is no playable combat yet.

## Game overview

Players fly aircraft, drive tanks, sail warships and command submarines in shared battles across land, sea and air.
Four fictional powers each field a distinct roster and doctrine. Matches begin in reconnaissance or patrol vehicles;
objectives and contracts open up heavier platforms.

### Core gameplay philosophy

- **Physical combat, not health bars.** Armour thickness, impact angle, penetration, internal modules and crew determine outcomes.
- **Combined arms.** Every branch matters on the same battlefield. Roles complement each other.
- **Progression through play.** No restrictive tech tree. Objectives, contracts and playstyle unlock vehicles.
- **Three modes.** Arcade (simplified), Tactical (realistic ballistics, limited spotting), Simulation (cockpit-first, minimal HUD).
- **No pay-to-win.** Monetisation is limited to cosmetics (historical skins and decals) and optional PvE content.

## Technology stack

| Area | Choice |
| --- | --- |
| UI | React 18, TypeScript (strict), Vite, React Router, Tailwind CSS 3 |
| State | Zustand (client/UI state), TanStack Query (server data) |
| 3D | three.js via React Three Fiber and drei (lazy-loaded) |
| Backend | Firebase Auth, Cloud Firestore, Cloud Functions, Storage, App Check, Hosting (optional) |
| Tests | Vitest |
| Multiplayer | Dedicated authoritative game server (Phase 6). Firestore is **not** used for real-time combat sync. |

## System architecture

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for layers, trust boundaries and the target multiplayer design.
Short version: the browser sends **intents**, a dedicated server simulates and decides **all** combat results, and
Cloud Functions own matchmaking, session allocation and progression. Authentication, profiles, matchmaking, lobbies,
sessions and simulation are separate modules behind interfaces.

## Project directory structure

```
cold-front/
├── src/
│   ├── app/            App root, providers, router
│   ├── config/         env access (the only reader of import.meta.env), route table
│   ├── pages/          One file per screen. Thin: compose hooks and components
│   ├── components/
│   │   ├── layout/     AppShell, route guards
│   │   └── ui/         Panel, Button, Meter, Notice… reusable primitives
│   ├── game/           Framework-free game logic and interfaces (no React, no Firebase)
│   │   ├── combat/       armour geometry + Penetration/Ballistics/Damage interfaces
│   │   ├── vehicles/     catalogue queries
│   │   ├── factions/     faction doctrine rules (placeholder)
│   │   ├── multiplayer/  network protocol, service interfaces, server contracts
│   │   ├── progression/  contract evaluation interface
│   │   └── modes/        Arcade/Tactical/Simulation rules (placeholder)
│   ├── services/
│   │   ├── firebase/   init, auth, player profile, storage abstraction
│   │   ├── api/        CatalogApi + multiplayer service composition (mocks live in api/mock)
│   │   └── assets/     asset manifest registry and URL resolution
│   ├── store/          Zustand stores (auth, settings, selection)
│   ├── hooks/          TanStack Query hooks
│   ├── data/           PLACEHOLDER game data (factions, vehicles, weapons, maps, missions)
│   ├── rendering/      three.js / R3F components (lazy-loaded)
│   ├── types/          Shared interfaces (the contract between client, server and data)
│   ├── utils/          Pure helpers
│   └── tests/          Vitest tests
├── functions/          Cloud Functions (TypeScript). Placeholders that report "unimplemented"
├── assets/             Asset tree + manifest schema (binaries are not committed)
├── docs/               ARCHITECTURE, FIRESTORE_SCHEMA, ASSET_GUIDELINES, ROADMAP
├── firestore.rules  storage.rules  firestore.indexes.json  firebase.json
└── .env.example
```

## Installation

Requires Node.js 20+.

```bash
npm install
cp .env.example .env.local     # optional for the offline preview, required for real accounts
npm run dev                    # http://localhost:5173
```

Without Firebase configured, use **Open offline preview** on the landing page. It loads fabricated data and is labelled as such throughout the UI.

## Development

| Command | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run typecheck` | Strict TypeScript check |
| `npm test` | Vitest |
| `npm run build` | Typecheck and production build to `dist/` |

## Firebase setup

1. Create a project in the [Firebase console](https://console.firebase.google.com).
2. Add a **Web app** and copy its config into `.env.local` (see below).
3. Enable **Authentication → Email/Password**.
4. Create a **Firestore** database (production mode) and a **Storage** bucket.
5. Enable **App Check** with reCAPTCHA v3 and set `VITE_APP_CHECK_SITE_KEY`. For local work, register a debug token and set `VITE_APP_CHECK_DEBUG_TOKEN`.
6. Install the CLI, link the project and deploy the rules:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase use --add
   firebase deploy --only firestore:rules,firestore:indexes,storage
   ```
7. Optional local emulators: `firebase emulators:start`, then set `VITE_USE_FIREBASE_EMULATORS=true`.
8. Cloud Functions (placeholders): `cd functions && npm install && npm run build`, then `firebase deploy --only functions`.
9. Admin role: set a custom claim `roles: ["admin"]` with the **Admin SDK in a trusted script**, never from client code.

## Environment variables

| Variable | Notes |
| --- | --- |
| `VITE_FIREBASE_API_KEY`, `…AUTH_DOMAIN`, `…PROJECT_ID`, `…STORAGE_BUCKET`, `…MESSAGING_SENDER_ID`, `…APP_ID` | Public web-app identifiers from the Firebase console |
| `VITE_APP_CHECK_SITE_KEY` / `VITE_APP_CHECK_DEBUG_TOKEN` | App Check (optional locally) |
| `VITE_USE_FIREBASE_EMULATORS` | `true` to use local emulators |
| `VITE_ASSET_BASE_URL` | CDN base for models and textures. Falls back to Firebase Storage `game-assets/` |

Everything prefixed `VITE_` is shipped to the browser. **Never** put service-account keys, Admin SDK credentials or signing keys in them.

## Asset import guidelines and licensing

Full rules in [`docs/ASSET_GUIDELINES.md`](docs/ASSET_GUIDELINES.md). In brief:

- Supported: GLB/glTF (preferred), FBX, OBJ, PBR textures (albedo, normal, metallic, roughness, AO), LODs, animations, audio.
- Binaries live in a CDN/Storage bucket, **not** in git or the bundle. Only manifest JSON is committed.
- Every asset has a manifest entry validated by `assets/manifest/asset-manifest.schema.json`: ID, name, category, format, source URL, licence, attribution, polygon count, texture resolution, LODs and optimisation status.
- Licence is mandatory. Non-commercial, no-derivatives or unclear-provenance assets are rejected. Credits go in `assets/LICENSES.md`.

## Coding conventions

- TypeScript `strict`, plus `noUnusedLocals` and `noUnusedParameters`. No `any`.
- Game rules live in `src/game/` as pure functions or interfaces. Do not put them in components.
- Pages compose; they do not fetch from Firebase directly. Go through hooks → services.
- Keep files small and single-purpose. Prefer a new module over a long file.
- Only `src/config/env.ts` reads `import.meta.env`.
- Anything mock or unfinished must be labelled in code (`MOCK`, `PLACEHOLDER`) and in the UI (`Notice`).
- Client code must never decide combat outcomes, stats or unlocks.
- Add a dependency only with a clear reason in the PR description.

## Development roadmap

Ten phases from foundation to content expansion. Details in [`docs/ROADMAP.md`](docs/ROADMAP.md).
Phase 1 foundation → 2 auth/profiles → 3 factions/vehicle DB → 4 hangar/3D → 5 matchmaking/lobby → 6 dedicated server → 7 combat simulation → 8 combined-arms battlefield → 9 progression/economy → 10 maps/optimisation/content.

## Current implementation status

| Area | Status |
| --- | --- |
| Vite + React + TS strict + Tailwind + routing | Working |
| 12 page shells (landing, auth, menu, profile, hangar, encyclopedia, factions, matchmaking, lobby, battle loading, settings, admin) | Working with placeholder data |
| Core interfaces (Player, Account, Faction, Vehicle, VehicleModule, Weapon, Projectile, Match, MatchmakingQueue, Lobby, GameSession, Map, Mission, PlayerProgression) | Defined in `src/types` |
| Firebase init, Auth service, player profile service, storage abstraction | Written, **untested against a live project** |
| Firestore and Storage rules | Starter versions, not yet covered by emulator tests |
| Cloud Functions | `healthCheck` only; others deliberately return `unimplemented` |
| Matchmaking, lobby, battle loading | **Mock** (timers and fabricated data) |
| 3D viewer | Stand-in block; no real models |
| Armour geometry | Two pure functions with tests; penetration, ballistics, damage are interfaces only |
| Multiplayer server | Not started |

## Future multiplayer architecture

Browser clients obtain a short-lived join token from Cloud Functions, then connect over WebSocket or WebTransport to a
dedicated authoritative server. The server runs the simulation (ballistics, armour penetration, module and crew damage),
streams snapshots, and sends a signed result to the backend, which updates stats and progression. Interfaces for each
step already exist in `src/game/multiplayer/`. See `docs/ARCHITECTURE.md`.
