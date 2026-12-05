import { cn } from '@/utils/cn';

/** Five-segment gauge for 1..5 doctrine emphasis. */
export function Meter({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex items-center gap-3" role="img" aria-label={`${label}: ${value} of 5`}>
      <span className="w-20 text-sm text-paper-dim">{label}</span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={cn('h-2 w-6', i <= value ? 'bg-olive' : 'bg-line')} />
        ))}
      </div>
    </div>
  );
}
