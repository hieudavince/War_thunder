import type { Id, Mission, PlayerProgression } from '@/types';

export type ProgressionEvent =
  | { type: 'objective-captured'; zoneId: Id }
  | { type: 'vehicle-destroyed'; victimVehicleId: Id; withVehicleId: Id }
  | { type: 'spot-assist'; targetVehicleId: Id };

/** Phase 9. Runs server-side only; the client displays results. */
export interface ContractEvaluator {
  apply(progression: PlayerProgression, mission: Mission, event: ProgressionEvent): PlayerProgression;
}
