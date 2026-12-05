import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface PanelProps { title?: string; aside?: ReactNode; children: ReactNode; className?: string }

/** Bordered instrument panel with a brass corner tick. */
export function Panel({ title, aside, children, className }: PanelProps) {
  return (
    <section className={cn('relative border border-line bg-panel', className)}>
      <span aria-hidden className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-brass" />
      {title && (
        <header className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <h2 className="font-display text-lg font-semibold tracking-wide text-paper">{title}</h2>
          {aside}
        </header>
      )}
      <div className="p-4">{children}</div>
    </section>
  );
}
