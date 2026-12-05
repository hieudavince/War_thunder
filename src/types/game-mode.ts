export type GameModeId = 'arcade' | 'tactical' | 'simulation';

/** Rule flags consumed by the (future) server simulation and the client HUD. */
export interface GameModeConfig {
  id: GameModeId;
  name: string;
  summary: string;
  ballistics: 'simplified' | 'full';
  spotting: 'unlimited' | 'limited';
  hud: 'full' | 'reduced' | 'minimal';
  cockpitView: 'optional' | 'preferred' | 'required';
  damageModel: 'simplified-modules' | 'full-modules';
}
