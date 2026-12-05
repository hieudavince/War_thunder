import type { Box3, Id } from './common';

export type VehicleCategory = 'aircraft' | 'tank' | 'naval' | 'submarine';

export type VehicleClass =
  | 'fighter' | 'bomber' | 'attack-aircraft' | 'helicopter'
  | 'main-battle-tank' | 'light-tank' | 'tank-destroyer' | 'recon-vehicle'
  | 'warship' | 'patrol-boat' | 'aircraft-carrier'
  | 'attack-submarine' | 'diesel-submarine';

export type VehicleRole =
  | 'recon' | 'assault' | 'air-superiority' | 'strike' | 'anti-armor'
  | 'fleet-defence' | 'sea-control' | 'power-projection' | 'stealth-ambush' | 'support';

export type ArmorMaterial = 'rolled-homogeneous' | 'cast' | 'composite' | 'spaced' | 'aluminium' | 'titanium';

/** A plate/region with physical thickness and orientation used by penetration maths. */
export interface ArmorZone {
  id: Id;
  name: string;
  thicknessMm: number;
  material: ArmorMaterial;
  /** Plate inclination from vertical, in degrees. */
  slopeDeg: number;
  /** Outward unit normal in vehicle-local space. */
  normal: { x: number; y: number; z: number };
  /** Modules directly behind this zone (used to resolve what a penetrator can reach). */
  shieldsModuleIds: Id[];
}

export type ModuleType =
  | 'engine' | 'transmission' | 'fuel-tank' | 'ammo-rack' | 'turret-drive' | 'gun-breech'
  | 'optics' | 'radio' | 'fire-control' | 'radar' | 'ballast' | 'propulsion-shaft'
  | 'rotor-assembly' | 'hydraulics' | 'control-surface' | 'sonar';

export interface VehicleModule {
  id: Id;
  name: string;
  type: ModuleType;
  /** Local-space volume used for internal hit resolution. */
  volume: Box3;
  /** 0..1. Mutated at runtime by the server; this is the nominal tolerance. */
  durability: number;
  flammable: boolean;
  explosive: boolean;
  /** Crew stations whose effectiveness drops if this module is destroyed. */
  affectsCrewIds: Id[];
}

export type CrewRole = 'commander' | 'gunner' | 'driver' | 'loader' | 'pilot' | 'weapons-officer' | 'helmsman' | 'sonar-operator';

export interface CrewPosition {
  id: Id;
  role: CrewRole;
  volume: Box3;
}

export interface WeaponMount {
  id: Id;
  weaponId: Id;
  /** Traverse and elevation limits in degrees. */
  traverseDeg: [number, number];
  elevationDeg: [number, number];
  ammoCapacity: Record<Id, number>; // ammoTypeId -> rounds
}

export interface VehiclePerformance {
  maxSpeedKph: number;
  /** Category-specific figures live here so the shared Vehicle type stays stable. */
  extras: Record<string, number>;
}

/** Progression is objective-driven, not a tech tree: see PlayerProgression. */
export interface VehicleAvailability {
  isStarter: boolean;
  requisitionCost: number;
  /** Optional contract that grants the vehicle directly. */
  unlockContractId: Id | null;
}

export interface Vehicle {
  id: Id;
  name: string;
  designation: string;
  factionId: Id;
  category: VehicleCategory;
  vehicleClass: VehicleClass;
  role: VehicleRole;
  introducedYear: number;
  description: string;
  massKg: number;
  crew: CrewPosition[];
  armor: ArmorZone[];
  modules: VehicleModule[];
  weaponMounts: WeaponMount[];
  performance: VehiclePerformance;
  availability: VehicleAvailability;
  /** Reference into the asset manifest. Null while only a placeholder exists. */
  assetId: Id | null;
}
