import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';
import Eyebrow from './Eyebrow';
import Heading from './Heading';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  onDark?: boolean;
  align?: 'left' | 'center' | 'split';
  className?: string;
}

/** Eyebrow + H2 + optional lead, in the three layouts used across the company sites. */
export default function SectionHeading({ eyebrow, title, lead, id, onDark, align = 'left', className }: Props) {
  const leadEl = lead ? (
    <p className={cn('max-w-xl text-base sm:text-lg', onDark ? 'text-sand-300' : 'text-ink-soft')}>{lead}</p>
  ) : null;

  if (align === 'split') {
    return (
      <div className={cn('grid gap-6 md:grid-cols-[1.15fr_1fr] md:items-end md:gap-12', className)}>
        <div className="space-y-4">
          {eyebrow && <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>}
          <Heading id={id} onDark={onDark}>
            {title}
          </Heading>
        </div>
        {leadEl}
      </div>
    );
  }
  return (
    <div className={cn('space-y-4', align === 'center' && 'mx-auto max-w-2xl text-center [&>p]:mx-auto', className)}>
      {eyebrow && <Eyebrow onDark={onDark} className={align === 'center' ? 'justify-center' : ''}>{eyebrow}</Eyebrow>}
      <Heading id={id} onDark={onDark}>
        {title}
      </Heading>
      {leadEl}
    </div>
  );
}
