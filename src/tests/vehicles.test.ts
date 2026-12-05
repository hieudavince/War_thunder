import { describe, expect, it } from 'vitest';
import { FACTIONS } from '@/data/factions';
import { VEHICLES } from '@/data/vehicles';
import { filterVehicles } from '@/game/vehicles/queries';

describe('vehicle catalogue', () => {
  it('filters by faction and category', () => {
    const r = filterVehicles(VEHICLES, { factionId: 'brl', category: 'submarine' });
    expect(r.map((v) => v.id)).toEqual(['brl-narval']);
  });
  it('searches by name', () => {
    expect(filterVehicles(VEHICLES, { search: 'gromo' })).toHaveLength(1);
  });
  it('keeps faction rosters consistent with vehicle data', () => {
    const ids = new Set(VEHICLES.map((v) => v.id));
    for (const f of FACTIONS) {
      for (const id of f.rosterVehicleIds) {
        expect(ids.has(id)).toBe(true);
        expect(VEHICLES.find((v) => v.id === id)?.factionId).toBe(f.id);
      }
      expect(f.startingVehicleIds.every((id) => f.rosterVehicleIds.includes(id))).toBe(true);
    }
  });
});
