import type { Id, Projectile, Vec3, Vehicle } from '@/types';

/** A single projectile strike, as seen by the authoritative simulation. */
export interface ImpactEvent {
  projectileId: Id;
  targetVehicleId: Id;
  point: Vec3;
  direction: Vec3;
  speedMps: number;
  distanceTravelledM: number;
}

export type PenetrationOutcome = 'ricochet' | 'bounce' | 'partial' | 'full';

export interface PenetrationResult {
  outcome: PenetrationOutcome;
  armorZoneId: Id | null;
  effectiveThicknessMm: number;
  residualPenetrationMm: number;
}

export interface ModuleDamage { moduleId: Id; durabilityLost: number; ignited: boolean; detonated: boolean }
export interface CrewDamage { crewId: Id; incapacitated: boolean; killed: boolean }

export interface DamageReport {
  penetration: PenetrationResult;
  moduleDamage: ModuleDamage[];
  crewDamage: CrewDamage[];
  vehicleDestroyed: boolean;
}

export interface ProjectileState { projectileId: Id; position: Vec3; velocity: Vec3; ageSeconds: number }

/** Phase 7. Runs on the dedicated server only. */
export interface PenetrationCalculator {
  resolve(impact: ImpactEvent, projectile: Projectile, target: Vehicle): PenetrationResult;
}

/** Phase 7. Integrates projectile flight (drag, gravity, guidance) per tick. */
export interface BallisticsSolver {
  step(state: ProjectileState, dtSeconds: number): ProjectileState;
}

/** Phase 7. Turns a penetration result into module, crew and vehicle damage. */
export interface DamageResolver {
  resolve(penetration: PenetrationResult, impact: ImpactEvent, target: Vehicle): DamageReport;
}
