import type { Lobby } from '@/types';
import type { LobbyService } from '@/game/multiplayer/interfaces';

/** MOCK ONLY. In-memory lobby with fabricated members. */
let lobby: Lobby = {
  id: 'mock-lobby-1', hostId: 'mock-host', mode: 'tactical', mapId: 'map-frostline-strait', region: 'eu-west',
  status: 'open', maxPlayers: 8, createdAt: new Date().toISOString(),
  members: [
    { playerId: 'mock-host', callsign: 'Ironside', factionId: 'adc', teamIndex: 0, ready: true },
    { playerId: 'mock-2', callsign: 'Vesper', factionId: 'adc', teamIndex: 0, ready: false },
    { playerId: 'mock-3', callsign: 'Kolya', factionId: 'vlg', teamIndex: 1, ready: true },
    { playerId: 'offline-preview', callsign: 'Preview-1', factionId: null, teamIndex: 1, ready: false },
  ],
};

export const mockLobby: LobbyService = {
  async getLobby() { return lobby; },
  async setReady(_id, ready) {
    lobby = { ...lobby, members: lobby.members.map((m) => (m.playerId === 'offline-preview' ? { ...m, ready } : m)) };
    return lobby;
  },
  async leave() { /* no-op in mock */ },
};
