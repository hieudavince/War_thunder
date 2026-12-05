import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

/** Marks anything that is mock data or not yet implemented, so it is never mistaken for real. */
export function Notice({ children, tone = 'placeholder' }: { children: ReactNode; tone?: 'placeholder' | 'error' }) {
  return (
    <p role={tone === 'error' ? 'alert' : undefined}
      className={cn('border-l-2 px-3 py-2 text-sm', tone === 'error' ? 'border-danger bg-danger/10 text-[#e8a49b]' : 'border-brass bg-brass/10 text-brass')}>
      {children}
    </p>
  );
}
