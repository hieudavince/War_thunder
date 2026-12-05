import type { Id, MatchmakingTicket } from '@/types';
import type { MatchmakingService, QueueRequest, QueueUpdate } from '@/game/multiplayer/interfaces';

/** MOCK ONLY. Simulates a queue with timers. No server, no real players. */
const listeners = new Map<Id, Set<(u: QueueUpdate) => void>>();
const timers = new Map<Id, number>();

function emit(id: Id, update: QueueUpdate) { listeners.get(id)?.forEach((l) => l(update)); }

export const mockMatchmaking: MatchmakingService = {
  async enqueue(request: QueueRequest): Promise<MatchmakingTicket> {
    const id = `mock-ticket-${Date.now()}`;
    const ticket: MatchmakingTicket = { id, playerId: 'offline-preview', enqueuedAt: new Date().toISOString(), ...request };
    let elapsed = 0;
    const interval = window.setInterval(() => {
      elapsed += 1;
      if (elapsed >= 5) {
        window.clearInterval(interval); timers.delete(id);
        emit(id, { status: 'matched', lobbyId: 'mock-lobby-1' });
      } else emit(id, { status: 'searching', elapsedSeconds: elapsed });
    }, 1000);
    timers.set(id, interval);
    return ticket;
  },
  async cancel(ticketId) {
    const t = timers.get(ticketId);
    if (t) window.clearInterval(t);
    timers.delete(ticketId);
    emit(ticketId, { status: 'cancelled' });
  },
  subscribe(ticketId, listener) {
    const set = listeners.get(ticketId) ?? new Set();
    set.add(listener); listeners.set(ticketId, set);
    return () => { set.delete(listener); };
  },
};
