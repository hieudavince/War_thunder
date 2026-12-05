import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { Button } from '@/components/ui/Button';
import { Notice } from '@/components/ui/Notice';
import { cn } from '@/utils/cn';

const STEPS = ['Requesting a game server', 'Downloading map data', 'Streaming vehicle models', 'Joining the session'];

export default function BattleLoadingPage() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (step >= STEPS.length) return;
    const t = window.setTimeout(() => setStep((s) => s + 1), 900);
    return () => window.clearTimeout(t);
  }, [step]);
  const done = step >= STEPS.length;

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-lg space-y-6">
        <h1 className="font-display text-5xl font-bold uppercase tracking-wide text-brass">Frostline Strait</h1>
        <Notice>Simulated loading. Phase 6 connects this screen to a dedicated game server.</Notice>
        <ol className="space-y-2">
          {STEPS.map((s, i) => (
            <li key={s} className={cn('flex items-center gap-3', i < step ? 'text-paper' : i === step ? 'text-brass' : 'text-paper-dim')}>
              <span aria-hidden className={cn('h-2 w-2', i < step ? 'bg-olive' : i === step ? 'bg-brass' : 'bg-line')} />{s}
            </li>
          ))}
        </ol>
        <div className="h-1.5 bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={STEPS.length} aria-valuenow={step}>
          <div className="h-full bg-brass transition-all duration-700" style={{ width: `${(step / STEPS.length) * 100}%` }} />
        </div>
        {done && (
          <div className="space-y-3">
            <p className="text-paper-dim">No battle server exists yet, so there is nothing to join.</p>
            <Link to={ROUTES.menu}><Button>Return to command</Button></Link>
          </div>
        )}
      </div>
    </div>
  );
}
