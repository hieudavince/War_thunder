import { useNavigate } from 'react-router-dom';
import type { VehicleCategory } from '@/types';
import { ROUTES } from '@/config/routes';
import { useFactions } from '@/hooks/useCatalog';
import { useSelectionStore } from '@/store/selectionStore';
import { CATEGORY_LABEL } from '@/game/vehicles/queries';
import { Button } from '@/components/ui/Button';
import { Loading } from '@/components/ui/Loading';
import { Meter } from '@/components/ui/Meter';
import { PageHeader } from '@/components/ui/PageHeader';
import { Panel } from '@/components/ui/Panel';

export default function FactionSelectionPage() {
  const { data: factions } = useFactions();
  const { factionId, selectFaction } = useSelectionStore();
  const navigate = useNavigate();
  if (!factions) return <Loading label="Loading factions" />;

  return (
    <>
      <PageHeader title="Factions" subtitle="Each power fights differently. Pick the doctrine that suits how you play." />
      <div className="grid gap-6 xl:grid-cols-2">
        {factions.map((f) => (
          <Panel key={f.id} title={f.name} aside={<span className="font-display text-lg" style={{ color: f.visualIdentity.primaryColor }}>{f.shortName}</span>}>
            <p className="font-display text-xl text-brass">{f.doctrine.name}</p>
            <p className="mt-1 max-w-prose text-paper-dim">{f.doctrine.summary}</p>
            <div className="my-4 space-y-1.5">
              {(Object.keys(CATEGORY_LABEL) as VehicleCategory[]).map((c) => <Meter key={c} label={CATEGORY_LABEL[c]} value={f.doctrine.emphasis[c]} />)}
            </div>
            <div className="grid gap-4 text-sm sm:grid-cols-2">
              <div><h3 className="mb-1 font-semibold">Strengths</h3><ul className="list-disc space-y-0.5 pl-4 text-paper-dim">{f.strengths.map((s) => <li key={s}>{s}</li>)}</ul></div>
              <div><h3 className="mb-1 font-semibold">Weaknesses</h3><ul className="list-disc space-y-0.5 pl-4 text-paper-dim">{f.weaknesses.map((s) => <li key={s}>{s}</li>)}</ul></div>
            </div>
            <Button className="mt-5" variant={factionId === f.id ? 'secondary' : 'primary'} disabled={factionId === f.id}
              onClick={() => { selectFaction(f.id); navigate(ROUTES.hangar); }}>
              {factionId === f.id ? 'Current faction' : `Fight for ${f.shortName}`}
            </Button>
          </Panel>
        ))}
      </div>
    </>
  );
}
