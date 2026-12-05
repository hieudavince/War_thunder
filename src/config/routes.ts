export const ROUTES = {
  landing: '/',
  auth: '/auth',
  menu: '/menu',
  profile: '/profile',
  hangar: '/hangar',
  encyclopedia: '/encyclopedia',
  factions: '/factions',
  matchmaking: '/matchmaking',
  lobby: (id = ':lobbyId') => `/lobby/${id}`,
  battleLoading: '/battle/loading',
  settings: '/settings',
  admin: '/admin',
} as const;
