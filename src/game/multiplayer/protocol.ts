import type { Id, Vec3 } from '@/types';

export const NET_PROTOCOL_VERSION = 1;

/**
 * Client -> server messages. These are INTENTS ONLY (controls, requests).
 * A client never reports hits, damage, kills, positions-as-truth or scores.
 */
export type ClientIntent =
  | { type: 'input'; seq: number; controls: Record<string, number> }
  | { type: 'fire-request'; seq: number; mountId: Id; ammoTypeId: Id }
  | { type: 'select-vehicle'; vehicleId: Id }
  | { type: 'ping'; clientTime: number };

export interface EntitySnapshot {
  entityId: Id;
  vehicleId: Id;
  position: Vec3;
  velocity: Vec3;
  orientation: { x: number; y: number; z: number; w: number };
}

/** Server -> client messages. The server is the single source of truth. */
export type ServerMessage =
  | { type: 'snapshot'; tick: number; ackSeq: number; entities: EntitySnapshot[] }
  | { type: 'event'; tick: number; kind: 'hit' | 'destroyed' | 'objective'; payload: Record<string, unknown> }
  | { type: 'match-state'; phase: 'warmup' | 'running' | 'ended'; scores: number[] }
  | { type: 'pong'; clientTime: number; serverTime: number };
