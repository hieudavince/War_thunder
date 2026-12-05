import type { Id } from './common';

export type ProjectileKind = 'kinetic-ap' | 'shaped-charge' | 'high-explosive' | 'missile' | 'torpedo' | 'bomb' | 'bullet';

export interface PenetrationSample {
  distanceM: number;
  /** Penetration of rolled homogeneous armour at 0° obliquity. */
  penetrationMm: number;
}

export interface Projectile {
  id: Id;
  kind: ProjectileKind;
  massKg: number;
  diameterMm: number;
  muzzleVelocityMps: number;
  dragCoefficient: number;
  /** Table interpolated by the server penetration calculator. */
  penetration: PenetrationSample[];
  /** Ricochet becomes likely above this obliquity (degrees from the plate normal). */
  ricochetAngleDeg: number;
  explosiveFillKg: number;
  /** Seconds. Null for impact-fused rounds. */
  fuseSeconds: number | null;
}
