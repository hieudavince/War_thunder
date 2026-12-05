import { Link } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { useFactions } from '@/hooks/useCatalog';
import { usePlayerProfile } from '@/hooks/usePlayer';
import { useSelectionStore } from '@/store/selectionStore';
import { PageHeader } from '@/components/ui/PageHeader';
import { Panel } from '@/components/ui/Panel';

const ENTRIES = [
  { to: ROUTES.hangar, title: 'Vehicle hangar', text: 'Inspect your vehicles, armour and modules.' },
  { to: ROUTES.encyclopedia, title: 'Vehicle encyclopedia', text: 'Every platform across all four powers.' },
  { to: ROUTES.factions, title: 'Faction selection', text: 'Choose the doctrine you will fight under.' },
  { to: ROUTES.profile, title: 'Service record', text: 'Your stats, standing and contracts.' },
  { to: ROUTES.settings, title: 'Settings', text: 'Game mode, audio and interface.' },
];

export default function MainMenuPage() {
  const { data: player } = usePlayerProfile();
  const { data: factions } = useFactions();
  const factionId = useSelectionStore((s) => s.factionId);
  const faction = factions?.find((f) => f.id === factionId);

  return (
    <>
      <PageHeader title="Command" subtitle={`Welcome back, ${player?.callsign ?? 'commander'}.`} />
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Link to={ROUTES.matchmaking} className="group flex min-h-48 flex-col justify-end border border-olive bg-olive/10 p-6 transition-colors hover:bg-olive/20">
          <span className="font-display text-4xl font-bold uppercase tracking-wide text-brass">Deploy to battle</span>
          <span className="mt-1 text-paper-dim">Join the queue for a combined-arms match.</span>
        </Link>
        <Panel title="Current allegiance">
          {faction ? (
            <p><span className="font-display text-2xl font-semibold" style={{ color: faction.visualIdentity.primaryColor }}>{faction.name}</span><br />
              <span className="text-paper-dim">{faction.doctrine.name}</span></p>
          ) : (
            <p className="text-paper-dim">No faction selected. <Link className="text-brass underline" to={ROUTES.factions}>Choose one</Link>.</p>
          )}
        </Panel>
      </div>
      <ul className="mt-6 divide-y divide-line border border-line bg-panel">
        {ENTRIES.map((e) => (
          <li key={e.to}>
            <Link to={e.to} className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 transition-colors hover:bg-panel-2">
              <span className="font-display text-xl font-semibold">{e.title}</span>
              <span className="text-sm text-paper-dim">{e.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
