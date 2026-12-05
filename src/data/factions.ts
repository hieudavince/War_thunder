import type { Faction } from '@/types';

/** PLACEHOLDER factions. Names, doctrine and rosters are fictional drafts. */
export const FACTIONS: Faction[] = [
  {
    id: 'adc', name: 'Atlantic Defence Compact', shortName: 'ADC',
    tagline: 'Fewer platforms, better informed.',
    doctrine: { name: 'Networked Precision', summary: 'Air power and shared targeting data decide fights before armour closes.',
      emphasis: { aircraft: 5, tank: 3, naval: 3, submarine: 2 } },
    strengths: ['Superior radar and spotting range', 'Long-range guided weapons', 'Strong air-to-ground coordination'],
    weaknesses: ['Thin armour on ground vehicles', 'Expensive losses', 'Weak in close-range brawls'],
    visualIdentity: { primaryColor: '#5B7089', secondaryColor: '#C9CFD6', emblemAssetId: null, camoPattern: 'grey-blue disruptive' },
    rosterVehicleIds: ['adc-lrv4-pathfinder', 'adc-fa9-peregrine'], startingVehicleIds: ['adc-lrv4-pathfinder'],
  },
  {
    id: 'vlg', name: 'Volga Pact', shortName: 'VLG',
    tagline: 'Mass has a quality of its own.',
    doctrine: { name: 'Deep Operation', summary: 'Heavy armour columns supported by massed fires break the line in depth.',
      emphasis: { aircraft: 2, tank: 5, naval: 2, submarine: 3 } },
    strengths: ['Heavily armoured, sloped hulls', 'Cheap, plentiful reinforcements', 'Powerful main guns'],
    weaknesses: ['Limited optics and spotting', 'Slow air response', 'Cramped crews, high crew loss'],
    visualIdentity: { primaryColor: '#7A5A3A', secondaryColor: '#B84A3A', emblemAssetId: null, camoPattern: 'olive-brown field' },
    rosterVehicleIds: ['vlg-brm3-zaryad', 'vlg-mbt72-gromoboy'], startingVehicleIds: ['vlg-brm3-zaryad'],
  },
  {
    id: 'brl', name: 'Boreal Union', shortName: 'BRL',
    tagline: 'Hold the strait, hide the fleet.',
    doctrine: { name: 'Layered Denial', summary: 'Coastal terrain and quiet submarines wear down an attacker who cannot see them.',
      emphasis: { aircraft: 2, tank: 3, naval: 3, submarine: 5 } },
    strengths: ['Quiet diesel-electric submarines', 'Excellent cold-weather mobility', 'Strong ambush and mine warfare'],
    weaknesses: ['Few long-range strike options', 'Small air force', 'Slow to concentrate force'],
    visualIdentity: { primaryColor: '#4B6A5E', secondaryColor: '#D6D2C2', emblemAssetId: null, camoPattern: 'winter splinter' },
    rosterVehicleIds: ['brl-svr1-ulv', 'brl-narval'], startingVehicleIds: ['brl-svr1-ulv'],
  },
  {
    id: 'pml', name: 'Pacific Maritime League', shortName: 'PML',
    tagline: 'The sea is the road.',
    doctrine: { name: 'Sea Control', summary: 'Carrier aviation and escorts project force across open water.',
      emphasis: { aircraft: 4, tank: 1, naval: 5, submarine: 3 } },
    strengths: ['Carrier-based air power', 'Fast patrol and escort craft', 'Long operational reach'],
    weaknesses: ['Minimal land armour', 'Carriers are high-value targets', 'Dependent on air cover'],
    visualIdentity: { primaryColor: '#3F6C7A', secondaryColor: '#E0B04A', emblemAssetId: null, camoPattern: 'ocean grey' },
    rosterVehicleIds: ['pml-pb12-shirase', 'pml-cvl2-akatsuki'], startingVehicleIds: ['pml-pb12-shirase'],
  },
];
