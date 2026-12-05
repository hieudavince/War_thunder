import type { Playstyle } from '@/types';
import { usePlayerProfile, usePlayerProgression } from '@/hooks/usePlayer';
import { formatDuration, formatNumber } from '@/utils/format';
import { Loading } from '@/components/ui/Loading';
import { PageHeader } from '@/components/ui/PageHeader';
import { Panel } from '@/components/ui/Panel';
import { Stat } from '@/components/ui/Stat';

const LABEL: Record<Playstyle, string> = { armor: 'Armour', air: 'Air', naval: 'Naval', submarine: 'Submarine', recon: 'Reconnaissance', support: 'Support' };

export default function ProfilePage() {
  const { data: player, isLoading } = usePlayerProfile();
  const { data: progression } = usePlayerProgression();
  if (isLoading || !player) return <Loading label="Loading service record" />;
  const { stats } = player;
  const max = progression ? Math.max(1, ...Object.values(progression.playstyleXp)) : 1;

  return (
    <>
      <PageHeader title={player.callsign} subtitle="Service record" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Combat record">
          <dl className="grid grid-cols-2 gap-4">
            <Stat label="Matches" value={formatNumber(stats.matchesPlayed)} />
            <Stat label="Win / loss" value={`${stats.wins} / ${stats.losses}`} />
            <Stat label="Vehicles destroyed" value={formatNumber(stats.vehicleKills)} />
            <Stat label="Objectives captured" value={formatNumber(stats.objectivesCaptured)} />
            <Stat label="Time in service" value={formatDuration(stats.secondsInService)} />
          </dl>
        </Panel>
        <Panel title="Playstyle experience">
          {progression ? (
            <ul className="space-y-3">
              {(Object.keys(LABEL) as Playstyle[]).map((k) => (
                <li key={k}>
                  <div className="flex justify-between text-sm"><span>{LABEL[k]}</span><span className="text-paper-dim">{formatNumber(progression.playstyleXp[k])}</span></div>
                  <div className="mt-1 h-1.5 bg-line"><div className="h-full bg-olive" style={{ width: `${(progression.playstyleXp[k] / max) * 100}%` }} /></div>
                </li>
              ))}
            </ul>
          ) : <p className="text-paper-dim">No progression record yet. It is created by the server after your first match.</p>}
        </Panel>
      </div>
    </>
  );
}
