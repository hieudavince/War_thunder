import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Id } from '@/types';

interface SelectionState {
  factionId: Id | null;
  vehicleId: Id | null;
  selectFaction: (id: Id) => void;
  selectVehicle: (id: Id | null) => void;
}

/** Client-side UI selection only. Phase 2 persists the faction choice to the player profile. */
export const useSelectionStore = create<SelectionState>()(
  persist(
    (set) => ({
      factionId: null, vehicleId: null,
      selectFaction: (id) => set({ factionId: id, vehicleId: null }),
      selectVehicle: (id) => set({ vehicleId: id }),
    }),
    { name: 'cold-front-selection' },
  ),
);
