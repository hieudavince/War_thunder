import type { GameModeConfig } from '@/types';

export const GAME_MODES: GameModeConfig[] = [
  {
    id: 'arcade', name: 'Arcade',
    summary: 'Accessible controls, simplified ballistics and full target markers.',
    ballistics: 'simplified', spotting: 'unlimited', hud: 'full', cockpitView: 'optional',
    damageModel: 'simplified-modules',
  },
  {
    id: 'tactical', name: 'Tactical',
    summary: 'Realistic ballistics. Targets must be spotted by you or your team.',
    ballistics: 'full', spotting: 'limited', hud: 'reduced', cockpitView: 'optional',
    damageModel: 'full-modules',
  },
  {
    id: 'simulation', name: 'Simulation',
    summary: 'Cockpit and crew-station play with minimal interface assistance.',
    ballistics: 'full', spotting: 'limited', hud: 'minimal', cockpitView: 'required',
    damageModel: 'full-modules',
  },
];
