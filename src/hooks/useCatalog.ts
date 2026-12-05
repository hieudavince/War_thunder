import { useQuery } from '@tanstack/react-query';
import { catalogApi } from '@/services/api';

const STATIC = { staleTime: Infinity, gcTime: Infinity } as const;

export const useFactions = () => useQuery({ queryKey: ['catalog', 'factions'], queryFn: catalogApi.listFactions, ...STATIC });
export const useVehicles = () => useQuery({ queryKey: ['catalog', 'vehicles'], queryFn: catalogApi.listVehicles, ...STATIC });
export const useMaps = () => useQuery({ queryKey: ['catalog', 'maps'], queryFn: catalogApi.listMaps, ...STATIC });
export const useMissions = () => useQuery({ queryKey: ['catalog', 'missions'], queryFn: catalogApi.listMissions, ...STATIC });
export const useGameModes = () => useQuery({ queryKey: ['catalog', 'modes'], queryFn: catalogApi.listGameModes, ...STATIC });
