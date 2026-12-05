import { useMemo, useState } from 'react';
import type { VehicleCategory } from '@/types';
import { useFactions, useVehicles } from '@/hooks/useCatalog';
import { CATEGORY_LABEL, filterVehicles, formatClass } from '@/game/vehicles/queries';
import { VehicleDetail } from '@/components/VehicleDetail';
import { Loading } from '@/components/ui/Loading';
import { PageHeader } from '@/components/ui/PageHeader';
import { cn } from '@/utils/cn';

export default function EncyclopediaPage() {
  const { data: vehicles } = useVehicles();
  const { data: factions } = useFactions();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<VehicleCategory | 'all'>('all');
  const [factionId, setFactionId] = useState('all');
  const [openId, setOpenId] = useState<string | null>(null);

  const results = useMemo(() => filterVehicles(vehicles ?? [], { search, category, factionId }), [vehicles, search, category, factionId]);
  const open = vehicles?.find((v) => v.id === openId);
  if (!vehicles) return <Loading label="Loading encyclopedia" />;

  return (
    <>
      <PageHeader title="Encyclopedia" subtitle="Every platform in the game, with its armour and internal layout." />
      <div className="mb-4 flex flex-wrap gap-3">
        <input type="search" aria-label="Search vehicles" placeholder="Search name or class" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value as VehicleCategory | 'all')}>
          <option value="all">All categories</option>
          {(Object.keys(CATEGORY_LABEL) as VehicleCategory[]).map((c) => <option key={c} value={c}>{CATEGORY_LABEL[c]}</option>)}
        </select>
        <select aria-label="Faction" value={factionId} onChange={(e) => setFactionId(e.target.value)}>
          <option value="all">All factions</option>
          {factions?.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
        </select>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <table className="h-fit w-full border border-line bg-panel text-left">
          <thead className="text-sm text-paper-dim"><tr><th className="px-3 py-2 font-medium">Vehicle</th><th className="px-3 py-2 font-medium">Class</th><th className="px-3 py-2 font-medium">Faction</th></tr></thead>
          <tbody>
            {results.map((v) => (
              <tr key={v.id} className={cn('cursor-pointer border-t border-line hover:bg-panel-2', openId === v.id && 'bg-olive/20')} onClick={() => setOpenId(v.id)}>
                <td className="px-3 py-2"><button className="font-display text-lg font-semibold" onClick={() => setOpenId(v.id)}>{v.name}</button> <span className="text-sm text-paper-dim">{v.designation}</span></td>
                <td className="px-3 py-2 text-sm">{formatClass(v.vehicleClass)}</td>
                <td className="px-3 py-2 text-sm">{factions?.find((f) => f.id === v.factionId)?.shortName}</td>
              </tr>
            ))}
            {results.length === 0 && <tr><td colSpan={3} className="px-3 py-6 text-paper-dim">No vehicles match these filters. Clear the search or choose another category.</td></tr>}
          </tbody>
        </table>
        {open ? <VehicleDetail vehicle={open} /> : <p className="text-paper-dim">Select a vehicle to see its armour and modules.</p>}
      </div>
    </>
  );
}
