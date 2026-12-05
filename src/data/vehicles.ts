import type { ArmorZone, Box3, CrewPosition, Vehicle, VehicleModule, ModuleType } from '@/types';

// Compact builders so placeholder vehicles stay readable. Values are NOT balanced.
const box = (x: number, y: number, z: number, s = 0.5): Box3 => ({
  min: { x: x - s, y: y - s, z: z - s }, max: { x: x + s, y: y + s, z: z + s },
});
const zone = (id: string, name: string, thicknessMm: number, slopeDeg: number, shields: string[], nz = 1): ArmorZone => ({
  id, name, thicknessMm, slopeDeg, material: 'rolled-homogeneous', normal: { x: 0, y: 0, z: nz }, shieldsModuleIds: shields,
});
const mod = (id: string, name: string, type: ModuleType, x: number, y: number, z: number, o: Partial<VehicleModule> = {}): VehicleModule => ({
  id, name, type, volume: box(x, y, z), durability: 1, flammable: false, explosive: false, affectsCrewIds: [], ...o,
});
const crew = (id: string, role: CrewPosition['role'], x: number, y: number, z: number): CrewPosition => ({ id, role, volume: box(x, y, z, 0.3) });

export const VEHICLES: Vehicle[] = [
  {
    id: 'adc-lrv4-pathfinder', name: 'Pathfinder', designation: 'LRV-4', factionId: 'adc', category: 'tank', vehicleClass: 'recon-vehicle', role: 'recon',
    introducedYear: 1984, description: 'Fast, lightly armoured scout with a long-range sensor mast.', massKg: 9800,
    crew: [crew('c1', 'commander', 0, 1, 0), crew('c2', 'driver', 0, 0.5, 1.5)],
    armor: [zone('front', 'Glacis', 18, 60, ['eng']), zone('side', 'Hull side', 12, 0, ['eng', 'opt'])],
    modules: [mod('eng', 'Diesel engine', 'engine', 0, 0.5, -1.5, { flammable: true }), mod('opt', 'Sensor mast', 'optics', 0, 1.6, 0, { affectsCrewIds: ['c1'] })],
    weaponMounts: [{ id: 'm1', weaponId: 'wpn-30-autocannon', traverseDeg: [-180, 180], elevationDeg: [-8, 50], ammoCapacity: { 'ammo-30-ap': 300 } }],
    performance: { maxSpeedKph: 95, extras: { sensorRangeM: 4000 } },
    availability: { isStarter: true, requisitionCost: 0, unlockContractId: null }, assetId: null,
  },
  {
    id: 'adc-fa9-peregrine', name: 'Peregrine', designation: 'FA-9', factionId: 'adc', category: 'aircraft', vehicleClass: 'fighter', role: 'air-superiority',
    introducedYear: 1986, description: 'Twin-engine air superiority fighter built around radar and IR missiles.', massKg: 14500,
    crew: [crew('c1', 'pilot', 0, 0.5, 4)],
    armor: [zone('canopy', 'Canopy', 25, 30, ['avi'], 1)],
    modules: [mod('eng1', 'Left engine', 'engine', -1, 0, -3, { flammable: true }), mod('eng2', 'Right engine', 'engine', 1, 0, -3, { flammable: true }),
      mod('rad', 'Radar', 'radar', 0, 0, 6), mod('avi', 'Avionics bay', 'fire-control', 0, 0, 3, { affectsCrewIds: ['c1'] })],
    weaponMounts: [{ id: 'm1', weaponId: 'wpn-aam-skyshot', traverseDeg: [0, 0], elevationDeg: [0, 0], ammoCapacity: { 'ammo-skyshot': 6 } }],
    performance: { maxSpeedKph: 2300, extras: { ceilingM: 18000, turnRateDegS: 20 } },
    availability: { isStarter: false, requisitionCost: 1800, unlockContractId: 'ctr-air-dominance' }, assetId: null,
  },
  {
    id: 'vlg-brm3-zaryad', name: 'Zaryad', designation: 'BRM-3', factionId: 'vlg', category: 'tank', vehicleClass: 'recon-vehicle', role: 'recon',
    introducedYear: 1983, description: 'Amphibious tracked scout. Better armoured than it looks, poor optics.', massKg: 13200,
    crew: [crew('c1', 'commander', 0, 1, 0), crew('c2', 'gunner', 0.6, 1, 0), crew('c3', 'driver', 0, 0.5, 1.5)],
    armor: [zone('front', 'Glacis', 40, 68, ['eng']), zone('side', 'Hull side', 20, 0, ['eng', 'opt'])],
    modules: [mod('eng', 'Diesel engine', 'engine', 0, 0.5, -1.5, { flammable: true }), mod('opt', 'Periscope', 'optics', 0, 1.4, 0, { affectsCrewIds: ['c1'] })],
    weaponMounts: [{ id: 'm1', weaponId: 'wpn-30-autocannon', traverseDeg: [-180, 180], elevationDeg: [-4, 60], ammoCapacity: { 'ammo-30-ap': 500 } }],
    performance: { maxSpeedKph: 65, extras: { swimSpeedKph: 10 } },
    availability: { isStarter: true, requisitionCost: 0, unlockContractId: null }, assetId: null,
  },
  {
    id: 'vlg-mbt72-gromoboy', name: 'Gromoboy', designation: 'MBT-72', factionId: 'vlg', category: 'tank', vehicleClass: 'main-battle-tank', role: 'assault',
    introducedYear: 1987, description: 'Low-profile main battle tank with heavy sloped frontal armour and an autoloader.', massKg: 42500,
    crew: [crew('c1', 'commander', 0.5, 1.4, 0), crew('c2', 'gunner', -0.5, 1.4, 0), crew('c3', 'driver', 0, 0.6, 2)],
    armor: [zone('glacis', 'Upper glacis', 205, 68, ['eng', 'drv']), zone('turret', 'Turret face', 450, 0, ['brch', 'rack']), zone('side', 'Hull side', 70, 0, ['rack', 'eng'])],
    modules: [mod('eng', 'Engine', 'engine', 0, 0.5, -2, { flammable: true }), mod('drv', 'Driver station', 'transmission', 0, 0.5, 2),
      mod('brch', 'Gun breech', 'gun-breech', 0, 1.5, 0.4), mod('rack', 'Carousel ammo', 'ammo-rack', 0, 0.7, 0, { explosive: true })],
    weaponMounts: [{ id: 'm1', weaponId: 'wpn-125-smoothbore', traverseDeg: [-180, 180], elevationDeg: [-6, 14], ammoCapacity: { 'ammo-125-apfsds': 22 } }],
    performance: { maxSpeedKph: 60, extras: { reloadSeconds: 7 } },
    availability: { isStarter: false, requisitionCost: 1500, unlockContractId: 'ctr-breakthrough' }, assetId: null,
  },
  {
    id: 'brl-svr1-ulv', name: 'Ulv', designation: 'SVR-1', factionId: 'brl', category: 'tank', vehicleClass: 'recon-vehicle', role: 'recon',
    introducedYear: 1985, description: 'Wheeled snow-capable scout optimised for ambush spotting.', massKg: 8200,
    crew: [crew('c1', 'commander', 0, 1, 0), crew('c2', 'driver', 0, 0.5, 1.5)],
    armor: [zone('front', 'Hull front', 14, 45, ['eng']), zone('side', 'Hull side', 10, 0, ['eng'])],
    modules: [mod('eng', 'Engine', 'engine', 0, 0.5, -1.5, { flammable: true }), mod('rad', 'Radio', 'radio', 0, 0.9, 0.5)],
    weaponMounts: [{ id: 'm1', weaponId: 'wpn-30-autocannon', traverseDeg: [-120, 120], elevationDeg: [-6, 45], ammoCapacity: { 'ammo-30-ap': 250 } }],
    performance: { maxSpeedKph: 110, extras: { snowSpeedPenalty: 0.1 } },
    availability: { isStarter: true, requisitionCost: 0, unlockContractId: null }, assetId: null,
  },
  {
    id: 'brl-narval', name: 'Narval', designation: 'Type 641N', factionId: 'brl', category: 'submarine', vehicleClass: 'diesel-submarine', role: 'stealth-ambush',
    introducedYear: 1988, description: 'Very quiet diesel-electric boat. Slow, but nearly silent on battery.', massKg: 2100000,
    crew: [crew('c1', 'commander', 0, 2, 0), crew('c2', 'sonar-operator', 0, 1, 6), crew('c3', 'helmsman', 0, 1, 2)],
    armor: [zone('hull', 'Pressure hull', 35, 0, ['bal', 'snr'], 0)],
    modules: [mod('bal', 'Ballast tanks', 'ballast', 0, -1, 0), mod('snr', 'Sonar array', 'sonar', 0, 0, 9, { affectsCrewIds: ['c2'] }), mod('shf', 'Propulsion shaft', 'propulsion-shaft', 0, 0, -8)],
    weaponMounts: [{ id: 'm1', weaponId: 'wpn-533-torpedo', traverseDeg: [-5, 5], elevationDeg: [-5, 5], ammoCapacity: { 'ammo-533-heavy': 12 } }],
    performance: { maxSpeedKph: 35, extras: { crushDepthM: 300, submergedNoiseDb: 95 } },
    availability: { isStarter: false, requisitionCost: 1700, unlockContractId: 'ctr-silent-hunt' }, assetId: null,
  },
  {
    id: 'pml-pb12-shirase', name: 'Shirase', designation: 'PB-12', factionId: 'pml', category: 'naval', vehicleClass: 'patrol-boat', role: 'recon',
    introducedYear: 1984, description: 'Fast patrol boat with a single gun. Extends team vision over open water.', massKg: 240000,
    crew: [crew('c1', 'commander', 0, 2, 3), crew('c2', 'helmsman', 0, 1.5, 2)],
    armor: [zone('hull', 'Hull side', 6, 0, ['eng'], 0)],
    modules: [mod('eng', 'Gas turbines', 'engine', 0, 0, -3, { flammable: true }), mod('rad', 'Surface radar', 'radar', 0, 4, 1)],
    weaponMounts: [{ id: 'm1', weaponId: 'wpn-76-naval', traverseDeg: [-170, 170], elevationDeg: [-10, 80], ammoCapacity: { 'ammo-76-he': 180 } }],
    performance: { maxSpeedKph: 78, extras: { radarRangeM: 20000 } },
    availability: { isStarter: true, requisitionCost: 0, unlockContractId: null }, assetId: null,
  },
  {
    id: 'pml-cvl2-akatsuki', name: 'Akatsuki', designation: 'CVL-2', factionId: 'pml', category: 'naval', vehicleClass: 'aircraft-carrier', role: 'power-projection',
    introducedYear: 1990, description: 'Light carrier. Launches and recovers aircraft but is vulnerable without escorts.', massKg: 28000000,
    crew: [crew('c1', 'commander', 0, 20, 20)],
    armor: [zone('belt', 'Waterline belt', 45, 0, ['mag', 'eng'], 0)],
    modules: [mod('eng', 'Boiler room', 'engine', 0, 0, 0, { flammable: true }), mod('mag', 'Aviation fuel and magazine', 'ammo-rack', 0, 2, 30, { explosive: true, flammable: true }),
      mod('hyd', 'Arrestor gear', 'hydraulics', 0, 12, -40)],
    weaponMounts: [],
    performance: { maxSpeedKph: 56, extras: { hangarCapacity: 18 } },
    availability: { isStarter: false, requisitionCost: 4200, unlockContractId: 'ctr-sea-control' }, assetId: null,
  },
];
