import type { Projectile, Weapon } from '@/types';

/** PLACEHOLDER values. Not balanced or historically verified. */
export const PROJECTILES: Projectile[] = [
  { id: 'prj-125-apfsds', kind: 'kinetic-ap', massKg: 4.9, diameterMm: 125, muzzleVelocityMps: 1700, dragCoefficient: 0.28,
    penetration: [{ distanceM: 500, penetrationMm: 480 }, { distanceM: 2000, penetrationMm: 430 }], ricochetAngleDeg: 68, explosiveFillKg: 0, fuseSeconds: null },
  { id: 'prj-30-ap', kind: 'bullet', massKg: 0.39, diameterMm: 30, muzzleVelocityMps: 1030, dragCoefficient: 0.32,
    penetration: [{ distanceM: 500, penetrationMm: 55 }, { distanceM: 1500, penetrationMm: 30 }], ricochetAngleDeg: 70, explosiveFillKg: 0, fuseSeconds: null },
  { id: 'prj-aam-ir', kind: 'missile', massKg: 85, diameterMm: 203, muzzleVelocityMps: 600, dragCoefficient: 0.4,
    penetration: [], ricochetAngleDeg: 90, explosiveFillKg: 10, fuseSeconds: 0.002 },
  { id: 'prj-533-torp', kind: 'torpedo', massKg: 1600, diameterMm: 533, muzzleVelocityMps: 24, dragCoefficient: 0.2,
    penetration: [], ricochetAngleDeg: 90, explosiveFillKg: 300, fuseSeconds: null },
  { id: 'prj-76-he', kind: 'high-explosive', massKg: 6.4, diameterMm: 76, muzzleVelocityMps: 900, dragCoefficient: 0.3,
    penetration: [{ distanceM: 500, penetrationMm: 20 }], ricochetAngleDeg: 72, explosiveFillKg: 0.6, fuseSeconds: null },
];

export const WEAPONS: Weapon[] = [
  { id: 'wpn-125-smoothbore', name: '125 mm smoothbore', type: 'tank-gun', caliberMm: 125, rateOfFireRpm: 7, reloadSeconds: 7, effectiveRangeM: 2500, guidance: 'none',
    ammoTypes: [{ id: 'ammo-125-apfsds', name: 'APFSDS', projectileId: 'prj-125-apfsds' }] },
  { id: 'wpn-30-autocannon', name: '30 mm autocannon', type: 'autocannon', caliberMm: 30, rateOfFireRpm: 900, reloadSeconds: 0, effectiveRangeM: 1500, guidance: 'none',
    ammoTypes: [{ id: 'ammo-30-ap', name: 'AP', projectileId: 'prj-30-ap' }] },
  { id: 'wpn-aam-skyshot', name: 'Skyshot IR missile', type: 'air-to-air-missile', caliberMm: 127, rateOfFireRpm: 30, reloadSeconds: 0, effectiveRangeM: 12000, guidance: 'infrared',
    ammoTypes: [{ id: 'ammo-skyshot', name: 'IR', projectileId: 'prj-aam-ir' }] },
  { id: 'wpn-533-torpedo', name: '533 mm torpedo tube', type: 'torpedo', caliberMm: 533, rateOfFireRpm: 2, reloadSeconds: 40, effectiveRangeM: 15000, guidance: 'acoustic',
    ammoTypes: [{ id: 'ammo-533-heavy', name: 'Heavyweight', projectileId: 'prj-533-torp' }] },
  { id: 'wpn-76-naval', name: '76 mm naval gun', type: 'naval-gun', caliberMm: 76, rateOfFireRpm: 60, reloadSeconds: 0, effectiveRangeM: 8000, guidance: 'none',
    ammoTypes: [{ id: 'ammo-76-he', name: 'HE', projectileId: 'prj-76-he' }] },
];
