import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { GameModeId, Region } from '@/types';
import { ROUTES } from '@/config/routes';
import { matchmakingService } from '@/services/api';
import { useGameModes } from '@/hooks/useCatalog';
import { useSelectionStore } from '@/store/selectionStore';
import { Button } from '@/components/ui/Button';
import { Notice } from '@/components/ui/Notice';
import { PageHeader } from '@/components/ui/PageHeader';
import { Panel } from '@/components/ui/Panel';
import { cn } from '@/utils/cn';

const REGIONS: Array<{ id: Region; label: string }> = [
  { id: 'eu-west', label: 'Europe West' }, { id: 'us-east', label: 'US East' }, { id: 'asia-southeast', label: 'Asia Southeast' },
];

export default function MatchmakingPage() {
  const { data: modes } = useGameModes();
  const factionId = useSelectionStore((s) => s.factionId);
  const navigate = useNavigate();
  const [mode, setMode] = useState<GameModeId>('tactical');
  const [region, setRegion] = useState<Region>('eu-west');
  const [elapsed, setElapsed] = useState<number | null>(null);
  const ticketId = useRef<string | null>(null);
  const unsubscribe = useRef<(() => void) | null>(null);

  useEffect(() => () => {
    unsubscribe.current?.();
    if (ticketId.current) void matchmakingService.cancel(ticketId.current);
  }, []);

  async function enqueue() {
    setElapsed(0);
    const ticket = await matchmakingService.enqueue({ mode, region, factionId, preferredCategory: null });
    ticketId.current = ticket.id;
    unsubscribe.current = matchmakingService.subscribe(ticket.id, (u) => {
      if (u.status === 'searching') setElapsed(u.elapsedSeconds);
      if (u.status === 'matched') { ticketId.current = null; navigate(ROUTES.lobby(u.lobbyId)); }
      if (u.status === 'cancelled' || u.status === 'error') setElapsed(null);
    });
  }

  async function cancel() {
    if (ticketId.current) await matchmakingService.cancel(ticketId.current);
    ticketId.current = null; setElapsed(null);
  }

  const searching = elapsed !== null;
  return (
    <>
      <PageHeader title="Deploy" subtitle="Choose how you want to fight, then join the queue." />
      <div className="mb-4"><Notice>Simulated queue. There is no matchmaking server yet; a fabricated lobby is returned after five seconds.</Notice></div>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Panel title="Game mode">
          <div role="radiogroup" aria-label="Game mode" className="space-y-2">
            {modes?.map((m) => (
              <button key={m.id} role="radio" aria-checked={mode === m.id} disabled={searching} onClick={() => setMode(m.id)}
                className={cn('block w-full border px-4 py-3 text-left transition-colors', mode === m.id ? 'border-brass bg-olive/20' : 'border-line hover:border-olive')}>
                <span className="font-display text-xl font-semibold">{m.name}</span>
                <span className="block text-sm text-paper-dim">{m.summary}</span>
              </button>
            ))}
          </div>
        </Panel>
        <Panel title="Queue">
          <label className="mb-4 block text-sm">Region
            <select className="mt-1 w-full" value={region} disabled={searching} onChange={(e) => setRegion(e.target.value as Region)}>
              {REGIONS.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
            </select>
          </label>
          {searching ? (
            <>
              <p role="status" className="mb-3 font-display text-2xl text-brass">Searching… {elapsed}s</p>
              <Button variant="danger" className="w-full" onClick={cancel}>Cancel search</Button>
            </>
          ) : (
            <Button className="w-full" onClick={enqueue}>Join queue</Button>
          )}
        </Panel>
      </div>
    </>
  );
}
