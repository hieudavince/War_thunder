import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'secondary' | 'danger';

const styles: Record<Variant, string> = {
  primary: 'bg-brass text-bunker hover:bg-[#d3b87f] disabled:bg-line disabled:text-paper-dim',
  secondary: 'border border-olive text-paper hover:bg-olive/20 disabled:border-line disabled:text-paper-dim',
  danger: 'border border-danger text-[#e08a7f] hover:bg-danger/20',
};

export function Button({ variant = 'primary', className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      {...props}
      className={cn('inline-flex items-center justify-center px-5 py-2 font-display text-lg font-semibold tracking-wide transition-colors disabled:cursor-not-allowed', styles[variant], className)}
    />
  );
}
