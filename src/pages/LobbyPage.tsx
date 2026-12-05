import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ROUTES } from '@/config/routes';
import { lobbyService } from '@/services/api';
import { useFactions, useMaps } from '@/hooks/useCatalog';
import { Button } from '@/components/ui/Button';
import { Loading } from '@/components/ui/Loading';
import { Notice } from '@/components/ui/Notice';
import { PageHeader } from '@/components/ui/PageHeader';
import { Panel } from '@/components/ui/Panel';

export default function LobbyPage() {
  const { lobbyId = '' } = useParams();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { data: factions } = useFactions();
  const { data: maps } = useMaps();
  const { data: lobby, isLoading } = useQuery({ queryKey: ['lobby', lobbyId], queryFn: () => lobbyService.getLobby(lobbyId) });
  const ready = useMutation({
    mutationFn: (value: boolean) => lobbyService.setReady(lobbyId, value),
    onSuccess: (updated) => qc.setQueryData(['lobby', lobbyId], updated),
  });

  if (isLoading || !lobby) return <Loading label="Joining lobby" />;
  const me = lobby.members.find((m) => m.playerId === 'offline-preview');
  const allReady = lobby.members.every((m) => m.ready);
  const map = maps?.find((m) => m.id === lobby.mapId);

  return (
    <>
      <PageHeader title="Lobby" subtitle={`${map?.name ?? lobby.mapId} · ${lobby.mode} · ${lobby.members.length}/${lobby.maxPlayers} players`} />
      <div className="mb-4"><Notice>Fabricated lobby with simulated players. No real session exists.</Notice></div>
      <div className="grid gap-6 md:grid-cols-2">
        {[0, 1].map((team) => (
          <Panel key={team} title={`Team ${team + 1}`}>
            <ul className="divide-y divide-line">
              {lobby.members.filter((m) => m.teamIndex === team).map((m) => (
                <li key={m.playerId} className="flex items-center justify-between py-2">
                  <span><span className="font-display text-lg font-semibold">{m.callsign}</span>
                    <span className="ml-2 text-sm text-paper-dim">{factions?.find((f) => f.id === m.factionId)?.shortName ?? 'No faction'}</span></span>
                  <span className={m.ready ? 'text-olive' : 'text-paper-dim'}>{m.ready ? 'Ready' : 'Not ready'}</span>
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="secondary" onClick={() => ready.mutate(!me?.ready)}>{me?.ready ? 'Stand down' : 'Ready up'}</Button>
        <Button disabled={!allReady} onClick={() => navigate(ROUTES.battleLoading)}>Launch battle</Button>
        <Link to={ROUTES.matchmaking}><Button variant="danger" onClick={() => void lobbyService.leave(lobbyId)}>Leave lobby</Button></Link>
      </div>
      {!allReady && <p className="mt-2 text-sm text-paper-dim">Launch unlocks when every player is ready.</p>}
    </>
  );
}
