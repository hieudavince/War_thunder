import type { ReactNode } from 'react';
import type { Vehicle } from '@/types';
import { lineOfSightThicknessMm } from '@/game/combat/armor';
import { CATEGORY_LABEL, formatClass } from '@/game/vehicles/queries';
import { formatMass } from '@/utils/format';
import { Panel } from '@/components/ui/Panel';
import { Stat } from '@/components/ui/Stat';

export function VehicleDetail({ vehicle, viewer }: { vehicle: Vehicle; viewer?: ReactNode }) {
  return (
    <div className="space-y-4">
      <Panel title={`${vehicle.name} (${vehicle.designation})`} aside={<span className="text-sm text-paper-dim">{CATEGORY_LABEL[vehicle.category]} · {formatClass(vehicle.vehicleClass)}</span>}>
        <p className="mb-4 max-w-prose text-paper-dim">{vehicle.description}</p>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Stat label="Entered service" value={String(vehicle.introducedYear)} />
          <Stat label="Mass" value={formatMass(vehicle.massKg)} />
          <Stat label="Top speed" value={`${vehicle.performance.maxSpeedKph} km/h`} />
          <Stat label="Crew" value={String(vehicle.crew.length)} />
        </dl>
      </Panel>
      {viewer}
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Armour zones">
          <table className="w-full text-left text-sm">
            <thead className="text-paper-dim"><tr><th className="pb-2 font-medium">Zone</th><th className="pb-2 font-medium">Plate</th><th className="pb-2 font-medium">Slope</th><th className="pb-2 font-medium">Effective</th></tr></thead>
            <tbody>
              {vehicle.armor.map((z) => (
                <tr key={z.id} className="border-t border-line">
                  <td className="py-1.5">{z.name}</td><td>{z.thicknessMm} mm</td><td>{z.slopeDeg}°</td>
                  <td className="text-brass">{Math.round(lineOfSightThicknessMm(z.thicknessMm, z.slopeDeg))} mm</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-xs text-paper-dim">Effective thickness is line-of-sight at horizontal fire. Placeholder data.</p>
        </Panel>
        <Panel title="Internal modules">
          <ul className="space-y-1.5 text-sm">
            {vehicle.modules.map((m) => (
              <li key={m.id} className="flex items-center justify-between border-t border-line pt-1.5 first:border-0 first:pt-0">
                <span>{m.name}</span>
                <span className="text-paper-dim">{[m.explosive && 'explosive', m.flammable && 'flammable'].filter(Boolean).join(', ') || 'inert'}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
