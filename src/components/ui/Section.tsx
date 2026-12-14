import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

export type Tone = 'light' | 'sand' | 'dark' | 'darkest';

const tones: Record<Tone, string> = {
  light: 'bg-sand-50 text-ink',
  sand: 'bg-sand-100 text-ink',
  dark: 'bg-charcoal-900 text-sand-100',
  darkest: 'bg-charcoal-950 text-sand-100',
};

interface Props {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  labelledBy?: string;
  className?: string;
  /** Remove vertical padding (for full-bleed bands). */
  flush?: boolean;
}

export default function Section({ children, tone = 'light', id, labelledBy, className, flush }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('relative', tones[tone], !flush && 'py-section', className)}
    >
      {children}
    </section>
  );
}
