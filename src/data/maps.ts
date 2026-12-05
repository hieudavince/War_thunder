import type { GameMap } from '@/types';

export const MAPS: GameMap[] = [
  {
    id: 'map-frostline-strait', name: 'Frostline Strait',
    description: 'A fjord chain with a contested island airfield and open shipping lanes.',
    sizeKm: { width: 40, height: 40 }, layers: ['land', 'sea', 'air', 'littoral', 'subsurface'],
    supportedModes: ['arcade', 'tactical', 'simulation'], maxPlayers: 48,
    objectives: [{ id: 'obj-airfield', name: 'Kestrel Airfield', center: { x: 0, y: 0, z: 0 }, radiusM: 900, layer: 'land' }],
    spawns: [{ id: 'sp-a', teamIndex: 0, center: { x: -15000, y: 0, z: -15000 }, radiusM: 1500, layer: 'littoral' },
      { id: 'sp-b', teamIndex: 1, center: { x: 15000, y: 0, z: 15000 }, radiusM: 1500, layer: 'littoral' }],
    assetId: null,
  },
  {
    id: 'map-kestrel-plateau', name: 'Kestrel Plateau',
    description: 'Open armoured terrain with ridgelines, river crossings and low air corridors.',
    sizeKm: { width: 24, height: 24 }, layers: ['land', 'air'],
    supportedModes: ['arcade', 'tactical'], maxPlayers: 32, objectives: [], spawns: [], assetId: null,
  },
];
