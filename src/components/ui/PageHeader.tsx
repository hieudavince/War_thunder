import type { ReactNode } from 'react';

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
      <div>
        <h1 className="font-display text-4xl font-bold uppercase tracking-wider text-paper">{title}</h1>
        {subtitle && <p className="mt-1 max-w-prose text-paper-dim">{subtitle}</p>}
      </div>
      {actions}
    </div>
  );
}
