import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GameModeId } from '@/types';

interface SettingsState {
  preferredMode: GameModeId;
  uiScale: number;
  masterVolume: number;
  invertPitch: boolean;
  set: (patch: Partial<Omit<SettingsState, 'set'>>) => void;
}

/** Device-local preferences. Account-level settings sync arrives with Phase 2. */
export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      preferredMode: 'arcade', uiScale: 1, masterVolume: 0.7, invertPitch: false,
      set: (patch) => set(patch),
    }),
    { name: 'cold-front-settings' },
  ),
);
