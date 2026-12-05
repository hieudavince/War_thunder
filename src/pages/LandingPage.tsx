import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { useAuthStore } from '@/store/authStore';
import { useFactions } from '@/hooks/useCatalog';
import { TacticalMap } from '@/components/TacticalMap';
import { Button } from '@/components/ui/Button';

export default function LandingPage() {
  const navigate = useNavigate();
  const enterOfflinePreview = useAuthStore((s) => s.enterOfflinePreview);
  const { data: factions } = useFactions();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <TacticalMap className="absolute inset-0 h-full w-full object-cover opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-r from-bunker via-bunker/80 to-transparent" aria-hidden />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-6 py-8">
        <p className="font-display text-xl font-bold uppercase tracking-[0.25em] text-brass">Cold Front</p>

        <div className="max-w-2xl py-16">
          <h1 className="font-display text-6xl font-bold uppercase leading-[0.95] tracking-wide sm:text-8xl">
            One strait.<br />Four powers.
          </h1>
          <p className="mt-6 max-w-md text-lg text-paper-dim">
            Combined-arms warfare in an alternate 1980s. Fly, drive and sail into the same battle, and win it with armour that is measured in millimetres.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={ROUTES.auth}><Button>Sign in to enlist</Button></Link>
            <Button variant="secondary" onClick={() => { enterOfflinePreview(); navigate(ROUTES.menu); }}>Open offline preview</Button>
          </div>
        </div>

        <ul className="grid gap-x-8 gap-y-3 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {factions?.map((f) => (
            <li key={f.id}>
              <p className="font-display text-xl font-semibold" style={{ color: f.visualIdentity.primaryColor }}>{f.name}</p>
              <p className="text-sm text-paper-dim">{f.tagline}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
