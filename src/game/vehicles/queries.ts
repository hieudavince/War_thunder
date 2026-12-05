import type { Vehicle, VehicleCategory, Id } from '@/types';

export interface VehicleFilter {
  factionId?: Id | 'all';
  category?: VehicleCategory | 'all';
  search?: string;
}

export function filterVehicles(vehicles: Vehicle[], filter: VehicleFilter): Vehicle[] {
  const q = filter.search?.trim().toLowerCase() ?? '';
  return vehicles.filter((v) => {
    if (filter.factionId && filter.factionId !== 'all' && v.factionId !== filter.factionId) return false;
    if (filter.category && filter.category !== 'all' && v.category !== filter.category) return false;
    if (q && !`${v.name} ${v.designation} ${v.vehicleClass}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

export const CATEGORY_LABEL: Record<VehicleCategory, string> = {
  aircraft: 'Aircraft', tank: 'Ground', naval: 'Naval', submarine: 'Submarine',
};

export function formatClass(vehicleClass: string): string {
  return vehicleClass.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
}
