import type { Mission } from '@/types';

export const MISSIONS: Mission[] = [
  { id: 'ctr-breakthrough', type: 'capture', title: 'Breakthrough', scope: 'match', requiredCategory: 'tank',
    briefing: 'Capture two ground objectives in a single match.', rewards: [{ kind: 'vehicle-unlock', vehicleId: 'vlg-mbt72-gromoboy' }, { kind: 'requisition', amount: 300 }] },
  { id: 'ctr-air-dominance', type: 'destroy', title: 'Air Dominance', scope: 'match', requiredCategory: 'aircraft',
    briefing: 'Destroy three aircraft while flying any fighter.', rewards: [{ kind: 'vehicle-unlock', vehicleId: 'adc-fa9-peregrine' }] },
  { id: 'ctr-silent-hunt', type: 'patrol', title: 'Silent Hunt', scope: 'campaign', requiredCategory: 'naval',
    briefing: 'Spot enemy submarines for your team from a patrol vessel.', rewards: [{ kind: 'vehicle-unlock', vehicleId: 'brl-narval' }] },
  { id: 'ctr-sea-control', type: 'defend', title: 'Sea Control', scope: 'match', requiredCategory: 'naval',
    briefing: 'Hold a maritime objective for five minutes.', rewards: [{ kind: 'vehicle-unlock', vehicleId: 'pml-cvl2-akatsuki' }] },
];
