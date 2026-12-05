import { lazy, Suspense, useMemo } from 'react';
import { useFactions, useVehicles } from '@/hooks/useCatalog';
import { usePlayerProgression } from '@/hooks/usePlayer';
import { useSelectionStore } from '@/store/selectionStore';
import { CATEGORY_LABEL } from '@/game/vehicles/queries';
import { VehicleDetail } from '@/components/VehicleDetail';
import { Loading } from '@/components/ui/Loading';
import { Notice } from '@/components/ui/Notice';
import { PageHeader } from '@/components/ui/PageHeader';
import { cn } from '@/utils/cn';

const ModelViewer = lazy(() => import('@/rendering/ModelViewer'));

export default function HangarPage() {
  const { data: vehicles } = useVehicles();
  const { data: factions } = useFactions();
  const { data: progression } = usePlayerProgression();
  const { factionId, vehicleId, selectVehicle } = useSelectionStore();

  const roster = useMemo(() => (vehicles ?? []).filter((v) => !factionId || v.factionId === factionId), [vehicles, factionId]);
  const selected = roster.find((v) => v.id === vehicleId) ?? roster[0];
  const faction = factions?.find((f) => f.id === selected?.factionId);
  const owned = new Set(progression?.unlockedVehicleIds ?? []);

  if (!vehicles) return <Loading label="Loading hangar" />;
  return (
    <>
      <PageHeader title="Hangar" subtitle={factionId ? 'Showing your faction’s roster.' : 'No faction selected, showing all rosters.'} />
      <div className="mb-4"><Notice>Placeholder vehicles and a stand-in 3D block. Real models arrive in Phase 4.</Notice></div>
      <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
        <ul className="space-y-1" aria-label="Vehicles">
          {roster.map((v) => (
            <li key={v.id}>
              <button onClick={() => selectVehicle(v.id)} aria-pressed={selected?.id === v.id}
                className={cn('flex w-full items-center justify-between border px-3 py-2 text-left transition-colors',
                  selected?.id === v.id ? 'border-brass bg-olive/20' : 'border-line bg-panel hover:border-olive')}>
                <span><span className="font-display text-lg font-semibold">{v.name}</span><br /><span className="text-sm text-paper-dim">{v.designation} · {CATEGORY_LABEL[v.category]}</span></span>
                <span className={cn('text-sm', owned.has(v.id) ? 'text-olive' : 'text-paper-dim')}>{owned.has(v.id) ? 'Owned' : `${v.availability.requisitionCost} req`}</span>
              </button>
            </li>
          ))}
        </ul>
        {selected && (
          <VehicleDetail vehicle={selected} viewer={
            <Suspense fallback={<Loading label="Preparing viewer" />}>
              <ModelViewer assetId={selected.assetId} accentColor={faction?.visualIdentity.primaryColor ?? '#65734D'} />
            </Suspense>
          } />
        )}
      </div>
    </>
  );
}
