import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

interface Props {
  children: ReactNode;
  onDark?: boolean;
  className?: string;
}

/** Small uppercase label with a leading rule, shared across the company sites. */
export default function Eyebrow({ children, onDark, className }: Props) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em]',
        onDark ? 'text-ochre-400' : 'text-ochre-700',
        className,
      )}
    >
      <span aria-hidden="true" className={cn('h-px w-7', onDark ? 'bg-ochre-400' : 'bg-ochre-600')} />
      {children}
    </p>
  );
}
