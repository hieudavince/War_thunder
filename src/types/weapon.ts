import type { Id } from './common';

export type WeaponType =
  | 'autocannon' | 'tank-gun' | 'naval-gun' | 'machine-gun'
  | 'air-to-air-missile' | 'anti-tank-missile' | 'anti-ship-missile' | 'surface-to-air-missile'
  | 'unguided-rocket' | 'bomb' | 'torpedo' | 'depth-charge';

export type GuidanceType = 'none' | 'wire' | 'semi-active-radar' | 'active-radar' | 'infrared' | 'acoustic' | 'laser';

export interface AmmoType {
  id: Id;
  name: string;
  projectileId: Id;
}

export interface Weapon {
  id: Id;
  name: string;
  type: WeaponType;
  caliberMm: number | null;
  rateOfFireRpm: number;
  reloadSeconds: number;
  effectiveRangeM: number;
  guidance: GuidanceType;
  ammoTypes: AmmoType[];
}
