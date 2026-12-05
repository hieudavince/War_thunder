import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { useAuthStore } from '@/store/authStore';
import { usePlayerProfile } from '@/hooks/usePlayer';
import { cn } from '@/utils/cn';
import { Notice } from '@/components/ui/Notice';

const NAV = [
  { to: ROUTES.menu, label: 'Command' },
  { to: ROUTES.matchmaking, label: 'Deploy' },
  { to: ROUTES.hangar, label: 'Hangar' },
  { to: ROUTES.encyclopedia, label: 'Encyclopedia' },
  { to: ROUTES.factions, label: 'Factions' },
  { to: ROUTES.profile, label: 'Service record' },
  { to: ROUTES.settings, label: 'Settings' },
];

export function AppShell() {
  const { status, account, signOut } = useAuthStore();
  const { data: player } = usePlayerProfile();
  const navigate = useNavigate();
  const isAdmin = account?.roles.includes('admin');

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between border-b border-line bg-panel px-5 py-3">
        <NavLink to={ROUTES.menu} className="font-display text-2xl font-bold uppercase tracking-[0.2em] text-brass">Cold Front</NavLink>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-paper-dim">{player?.callsign ?? account?.email ?? 'Unassigned'}</span>
          <button className="text-paper underline-offset-4 hover:underline"
            onClick={async () => { await signOut(); navigate(ROUTES.landing); }}>
            {status === 'offline-preview' ? 'Exit preview' : 'Sign out'}
          </button>
        </div>
      </header>
      {status === 'offline-preview' && (
        <Notice>Offline preview. All data is fabricated, nothing is saved, and no server is connected.</Notice>
      )}
      <div className="flex flex-1 flex-col md:flex-row">
        <nav aria-label="Primary" className="flex shrink-0 gap-1 overflow-x-auto border-b border-line bg-panel/60 p-2 md:w-52 md:flex-col md:border-b-0 md:border-r md:p-3">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === ROUTES.menu}
              className={({ isActive }) => cn('whitespace-nowrap px-3 py-2 font-display text-lg tracking-wide transition-colors',
                isActive ? 'border-l-2 border-brass bg-olive/20 text-paper' : 'border-l-2 border-transparent text-paper-dim hover:text-paper')}>
              {n.label}
            </NavLink>
          ))}
          {isAdmin && (
            <NavLink to={ROUTES.admin} className={({ isActive }) => cn('mt-auto whitespace-nowrap px-3 py-2 font-display text-lg tracking-wide', isActive ? 'text-brass' : 'text-paper-dim hover:text-paper')}>
              Administration
            </NavLink>
          )}
        </nav>
        <main className="flex-1 p-5 md:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
