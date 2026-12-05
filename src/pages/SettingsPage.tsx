import type { GameModeId } from '@/types';
import { useGameModes } from '@/hooks/useCatalog';
import { useSettingsStore } from '@/store/settingsStore';
import { PageHeader } from '@/components/ui/PageHeader';
import { Panel } from '@/components/ui/Panel';

export default function SettingsPage() {
  const s = useSettingsStore();
  const { data: modes } = useGameModes();
  return (
    <>
      <PageHeader title="Settings" subtitle="Stored on this device only." />
      <div className="max-w-xl space-y-6">
        <Panel title="Gameplay">
          <label className="block text-sm">Preferred game mode
            <select className="mt-1 w-full" value={s.preferredMode} onChange={(e) => s.set({ preferredMode: e.target.value as GameModeId })}>
              {modes?.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
          </label>
          <label className="mt-4 flex items-center gap-3 text-sm">
            <input type="checkbox" className="h-4 w-4" checked={s.invertPitch} onChange={(e) => s.set({ invertPitch: e.target.checked })} />
            Invert pitch for aircraft
          </label>
        </Panel>
        <Panel title="Audio and interface">
          <label className="block text-sm">Master volume: {Math.round(s.masterVolume * 100)}%
            <input type="range" min={0} max={1} step={0.05} className="mt-1 w-full" value={s.masterVolume} onChange={(e) => s.set({ masterVolume: Number(e.target.value) })} />
          </label>
          <label className="mt-4 block text-sm">Interface scale: {s.uiScale.toFixed(2)}×
            <input type="range" min={0.8} max={1.4} step={0.05} className="mt-1 w-full" value={s.uiScale} onChange={(e) => s.set({ uiScale: Number(e.target.value) })} />
          </label>
        </Panel>
      </div>
    </>
  );
}
