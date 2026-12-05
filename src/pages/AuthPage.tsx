import { useEffect, useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { isFirebaseConfigured } from '@/config/env';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Notice } from '@/components/ui/Notice';
import { Panel } from '@/components/ui/Panel';

export default function AuthPage() {
  const { status, error, signIn, register, clearError, enterOfflinePreview } = useAuthStore();
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const from = (useLocation().state as { from?: string } | null)?.from ?? ROUTES.menu;

  useEffect(() => clearError, [clearError]);
  if (status === 'authenticated' || status === 'offline-preview') return <Navigate to={from} replace />;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get('email'));
    const password = String(data.get('password'));
    setBusy(true);
    const ok = mode === 'signin' ? await signIn(email, password) : await register(email, password, String(data.get('callsign')));
    setBusy(false);
    if (ok) navigate(from, { replace: true });
  }

  const field = 'mt-1 w-full';
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-4 px-4">
      <Link to={ROUTES.landing} className="font-display text-2xl font-bold uppercase tracking-[0.2em] text-brass">Cold Front</Link>
      <Panel title={mode === 'signin' ? 'Sign in' : 'Create account'}>
        {!isFirebaseConfigured && (
          <div className="mb-4"><Notice>Firebase is not configured, so accounts are disabled. Add values to .env.local (see README), or use the offline preview.</Notice></div>
        )}
        <form onSubmit={onSubmit} className="space-y-4">
          {mode === 'register' && (
            <label className="block text-sm">Callsign
              <input name="callsign" required minLength={3} maxLength={20} autoComplete="nickname" className={field} />
            </label>
          )}
          <label className="block text-sm">Email
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label className="block text-sm">Password
            <input name="password" type="password" required minLength={6} autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} className={field} />
          </label>
          {error && <Notice tone="error">{error}</Notice>}
          <Button type="submit" disabled={busy || !isFirebaseConfigured} className="w-full">{busy ? 'Working…' : mode === 'signin' ? 'Sign in' : 'Create account'}</Button>
        </form>
        <button className="mt-4 text-sm text-paper-dim underline-offset-4 hover:text-paper hover:underline"
          onClick={() => { clearError(); setMode(mode === 'signin' ? 'register' : 'signin'); }}>
          {mode === 'signin' ? 'No account yet? Create one' : 'Already enlisted? Sign in'}
        </button>
      </Panel>
      <Button variant="secondary" onClick={() => { enterOfflinePreview(); navigate(ROUTES.menu); }}>Open offline preview</Button>
    </div>
  );
}
